from __future__ import annotations

import argparse
import base64
import copy
from dataclasses import replace
from datetime import datetime, timezone
import hashlib
import hmac
import http.client
import json
import logging
from logging.handlers import RotatingFileHandler
import os
import platform
from pathlib import Path
import re
import secrets
import shlex
import shutil
import socket
import subprocess
import sys
import threading
import time
import webbrowser
from typing import Any, Callable

from .usage_monitor import CodexUsageMonitor
from .providers import PROVIDERS, SESSION_CONSENT_IDS, ProviderMonitor, normalize_selection
from .usage_surface import CodexUsageSurface

from .connectors import (
    PASSWORD_FALLBACK_AUTH_CODES,
    ConnectorFailure,
    resolve_identity_path,
    resolve_ssh_config_path,
    run_remote,
    ssh_copy_details,
    ssh_login_argv,
)
from .models import (
    ConfigError,
    MAX_FAVORITE_SERVER_IDS,
    MAX_PINNED_SERVER_IDS,
    MAX_FAVORITE_GPUS,
    normalize_favorite_gpu,
    MAX_IGNORED_SSH_ALIASES,
    MAX_TASK_COMPLETION_WATCHES,
    Profile,
    ServerProfile,
    alias_choice_group_key,
    normalize_pending_alias_choice,
    normalize_task_completion_watch,
    normalize_saved_view,
    require_bounded_text,
    require_id,
    require_optional_ssh_token,
    require_optional_remote_directory,
)
from .build_info import current_build_commit, current_release_tag
from .server_catalog import (
    canonical_local_path,
    profile_from_server_config,
    profile_from_server_configs,
    import_server_config,
    resolve_server_config,
    resolve_server_configs,
    _server_id_from_alias,
)
from .openssh_resolution import format_openssh_connection_summary
from .migrate import (
    assert_bundle_usable,
    build_bundle,
    bundle_to_token,
    encode_bundle_text,
    get_lan_transfer,
    list_export_targets,
    materialize_profile,
    merge_profiles,
    parse_migrate_text,
    post_import_check,
    preview_bundle,
    rebind_secrets_to_profile,
    restore_private_keys,
    secrets_for_import,
    token_fits_qr,
)
from .secrets import SecretStore
from .service import DashboardService, favorite_resource_matches
from .ssh_recovery import HostSshRecovery
from .ssh_transport import HostSshTransport
from .acp_transport import HostAcpTransport
from .ssh_keys import (
    INSTALL_AUTHORIZED_KEY_SCRIPT,
    VERIFY_SSH_KEY_SCRIPT,
    PreparedSshKey,
    SshKeySetupError,
    prepare_existing_key,
    prepare_generated_key,
    remove_generated_key,
)
from .housekeeping import (
    HealthWatchdog,
    Housekeeper,
    idle_seconds,
    prune_webview_sessions,
    run_maintenance,
    start_tracing_if_requested,
    summarize_cleanup,
    trim_memory,
    webview_storage_path,
    write_diagnostics,
)
from .storage import (
    prune_orphan_temporaries,
    system_ui_language,
    NotificationStateStore,
    ProfileStore,
    SnapshotCache,
    StoragePaths,
    WindowStateStore,
    atomic_write_text,
    storage_paths,
)
from .tray import (
    WindowsTrayController,
    configure_windows_native_chrome,
    configure_windows_webview_zoom,
    hide_window,
    refresh_windows_taskbar,
    native_window_is_normal,
    restore_window,
    show_macos_notification,
)
from .updates import check_latest_release
from .whats_new import WhatsNewStore
from .updater import download_verified_asset, schedule_windows_update, windows_update_capability
from .window_state import MIN_WINDOW_HEIGHT, MIN_WINDOW_WIDTH, WindowGeometry, WindowStateController


def resource_path(relative: str) -> Path:
    frozen_root = getattr(sys, "_MEIPASS", None)
    base = Path(frozen_root) / "vram_radar" if frozen_root else Path(__file__).resolve().parent
    return base / relative


def _powershell_join(argv: list[str]) -> str:
    """Render one argv for PowerShell without exposing shell metacharacters."""

    if not argv:
        return ""
    # The executable is an application-owned constant (``ssh``). Every user-
    # influenced argument is single-quoted; PowerShell escapes an embedded
    # quote by doubling it and performs no variable or command expansion.
    quoted = ["'" + str(value).replace("'", "''") + "'" for value in argv[1:]]
    return " ".join([argv[0], *quoted])


def _openssh_config_value(value: object) -> str:
    """Quote one bounded Profile value for an OpenSSH configuration line."""

    text = str(value)
    if re.fullmatch(r"[A-Za-z0-9_@%+=:,./~\\-]+", text):
        return text
    return '"' + text.replace("\\", "\\\\").replace('"', '\\"') + '"'


def _ssh_config_block(server: Any, details: Any) -> str:
    """Build a paste-ready Host block only from statically verified fields."""

    if not details.endpoint_complete:
        return ""
    resolution = details.resolution
    alias = server.ssh_alias or server.id
    lines = [
        f"Host {_openssh_config_value(alias)}",
        f"  HostName {_openssh_config_value(resolution.hostname)}",
        f"  User {_openssh_config_value(resolution.user)}",
        f"  Port {int(resolution.port)}",
    ]
    if server.identity_file:
        lines.append(f"  IdentityFile {_openssh_config_value(server.identity_file)}")
    lines.extend(
        (
            "  IdentitiesOnly yes",
            "  BatchMode yes",
            "  ClearAllForwardings yes",
        )
    )
    return "\n".join(lines)


HEALTH_RESTART_IDLE_SECONDS = 600.0


def prune_missing_markers(markers: dict[tuple[str, str], str], server_id: str, current: dict[str, Any]) -> int:
    """Drop a server's task-absence markers for tasks no longer tracked."""
    stale = [key for key in markers if key[0] == server_id and key[1] not in current]
    for key in stale:
        markers.pop(key, None)
    return len(stale)


def configure_logging(paths: StoragePaths) -> logging.Logger:
    paths.logs.mkdir(parents=True, exist_ok=True)
    logger = logging.getLogger("vram_radar")
    logger.setLevel(logging.INFO)
    if not logger.handlers:
        handler = RotatingFileHandler(paths.logs / "app.log", maxBytes=1_000_000, backupCount=3, encoding="utf-8")
        handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
        logger.addHandler(handler)
    return logger


def _existing_file(path: str | Path) -> bool:
    try:
        candidate = Path(path).expanduser()
        if sys.platform == "win32":
            candidate = canonical_local_path(candidate)
        return candidate.is_file()
    except (OSError, RuntimeError, TypeError, ValueError):
        return False


def _authentication_endpoint_identity(server: Any) -> tuple[Any, ...]:
    """Return the non-secret endpoint identity to which a saved password applies."""

    alias = str(server.ssh_alias or "")
    effective_port = server.port if not alias or server.port_override else None
    config_path = resolve_ssh_config_path(server) if server.ssh_config_file else ""
    return (
        alias.casefold(),
        str(server.host or "").casefold(),
        str(server.username or ""),
        effective_port,
        bool(server.port_override),
        os.path.normcase(config_path),
    )


def _ssh_support_diagnostics(servers: tuple[Any, ...]) -> dict[str, Any]:
    """Return local SSH readiness facts without paths, aliases, fingerprints, or key data."""

    home = Path.home()
    default_key_candidates = tuple(
        home / ".ssh" / name
        for name in ("id_ed25519", "id_ecdsa", "id_rsa", "id_dsa")
    )
    agent_state = "tool_missing"
    loaded_key_count: int | None = None
    ssh_add = shutil.which("ssh-add")
    if ssh_add:
        try:
            completed = subprocess.run(
                [ssh_add, "-l"],
                stdin=subprocess.DEVNULL,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                timeout=3,
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0) if os.name == "nt" else 0,
                close_fds=os.name != "nt",
                check=False,
            )
            if completed.returncode == 0:
                agent_state = "ready"
                loaded_key_count = len([line for line in completed.stdout.splitlines() if line.strip()])
            elif completed.returncode == 1:
                agent_state = "empty"
                loaded_key_count = 0
            else:
                agent_state = "unavailable"
        except (OSError, subprocess.SubprocessError):
            agent_state = "unavailable"

    explicit_identity_servers = [server for server in servers if server.identity_file]
    explicit_config_servers = [server for server in servers if server.ssh_config_file]
    return {
        "client_available": shutil.which("ssh") is not None,
        "default_config_present": _existing_file(home / ".ssh" / "config"),
        "default_private_key_count": sum(_existing_file(path) for path in default_key_candidates),
        "ssh_auth_sock_present": bool(os.environ.get("SSH_AUTH_SOCK")),
        "agent_state": agent_state,
        "agent_loaded_key_count": loaded_key_count,
        "explicit_identity_server_count": len(explicit_identity_servers),
        "explicit_identity_file_present_count": sum(
            _existing_file(server.identity_file) for server in explicit_identity_servers
        ),
        "explicit_config_server_count": len(explicit_config_servers),
        "explicit_config_file_present_count": sum(
            _existing_file(server.ssh_config_file) for server in explicit_config_servers
        ),
    }


def _recent_connection_error_diagnostics(
    log_path: str | Path,
    selected_server_ids: set[str],
) -> dict[str, Any]:
    """Aggregate a bounded log tail by internal error code without returning identities or messages."""

    maximum_bytes = 262_144
    maximum_events = 500
    counts: dict[str, int] = {}
    scanned_bytes = 0
    try:
        with Path(log_path).open("rb") as handle:
            handle.seek(0, os.SEEK_END)
            size = handle.tell()
            scanned_bytes = min(size, maximum_bytes)
            handle.seek(max(0, size - scanned_bytes))
            content = handle.read(scanned_bytes).decode("utf-8", errors="replace")
    except (OSError, TypeError, ValueError):
        return {"log_present": False, "event_count": 0, "by_code": {}, "scanned_bytes": 0}

    pattern = re.compile(r"\bserver=([^\s]+)\s+code=([a-z0-9_]{1,64})\b")
    matched = 0
    for line in reversed(content.splitlines()):
        found = pattern.search(line)
        if not found or found.group(1) not in selected_server_ids:
            continue
        code = found.group(2)
        counts[code] = counts.get(code, 0) + 1
        matched += 1
        if matched >= maximum_events:
            break
    return {
        "log_present": True,
        "event_count": matched,
        "by_code": dict(sorted(counts.items())),
        "scanned_bytes": scanned_bytes,
    }


def _copy_text_to_system_clipboard(text: str) -> bool:
    """Copy text without placing it in argv, the environment, or a temporary file."""

    if not isinstance(text, str) or not text:
        return False
    if sys.platform == "darwin":
        try:
            completed = subprocess.run(
                ["/usr/bin/pbcopy"],
                input=text.encode("utf-8"),
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=3,
                close_fds=True,
                check=False,
            )
            return completed.returncode == 0
        except (OSError, subprocess.SubprocessError):
            return False
    if sys.platform != "win32":
        return False

    try:
        import ctypes
        from ctypes import wintypes

        user32 = ctypes.WinDLL("user32", use_last_error=True)
        kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
        user32.OpenClipboard.argtypes = [wintypes.HWND]
        user32.OpenClipboard.restype = wintypes.BOOL
        user32.EmptyClipboard.argtypes = []
        user32.EmptyClipboard.restype = wintypes.BOOL
        user32.SetClipboardData.argtypes = [wintypes.UINT, wintypes.HANDLE]
        user32.SetClipboardData.restype = wintypes.HANDLE
        user32.CloseClipboard.argtypes = []
        user32.CloseClipboard.restype = wintypes.BOOL
        kernel32.GlobalAlloc.argtypes = [wintypes.UINT, ctypes.c_size_t]
        kernel32.GlobalAlloc.restype = wintypes.HGLOBAL
        kernel32.GlobalLock.argtypes = [wintypes.HGLOBAL]
        kernel32.GlobalLock.restype = wintypes.LPVOID
        kernel32.GlobalUnlock.argtypes = [wintypes.HGLOBAL]
        kernel32.GlobalUnlock.restype = wintypes.BOOL
        kernel32.GlobalFree.argtypes = [wintypes.HGLOBAL]
        kernel32.GlobalFree.restype = wintypes.HGLOBAL

        data = ctypes.create_unicode_buffer(text)
        handle = kernel32.GlobalAlloc(0x0002, ctypes.sizeof(data))  # GMEM_MOVEABLE
        if not handle:
            return False
        pointer = kernel32.GlobalLock(handle)
        if not pointer:
            kernel32.GlobalFree(handle)
            return False
        try:
            ctypes.memmove(pointer, ctypes.addressof(data), ctypes.sizeof(data))
        finally:
            kernel32.GlobalUnlock(handle)

        opened = False
        for _attempt in range(5):
            if user32.OpenClipboard(None):
                opened = True
                break
            time.sleep(0.04)
        if not opened:
            kernel32.GlobalFree(handle)
            return False
        transferred = False
        try:
            if not user32.EmptyClipboard():
                return False
            transferred = bool(user32.SetClipboardData(13, handle))  # CF_UNICODETEXT
            return transferred
        finally:
            user32.CloseClipboard()
            if not transferred:
                kernel32.GlobalFree(handle)
    except (AttributeError, OSError, TypeError, ValueError):
        return False


class InstanceAlreadyRunning(RuntimeError):
    pass


class InstanceLockUnavailable(RuntimeError):
    pass


class InstanceLock:
    def __init__(self, path: Path) -> None:
        self.path = path
        self.handle: Any = None

    def __enter__(self) -> "InstanceLock":
        if self.handle is not None:
            return self
        try:
            self.path.parent.mkdir(parents=True, exist_ok=True)
            self.handle = self.path.open("a+b")
            self.handle.seek(0, os.SEEK_END)
            if self.handle.tell() == 0:
                self.handle.write(b"0")
                self.handle.flush()
        except OSError as exc:
            if self.handle is not None:
                self.handle.close()
                self.handle = None
            raise InstanceLockUnavailable("无法创建应用运行锁，请检查本地数据目录权限") from exc
        try:
            if os.name == "nt":
                import msvcrt

                self.handle.seek(0)
                msvcrt.locking(self.handle.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                import fcntl

                fcntl.flock(self.handle.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError as exc:
            if self.handle is not None:
                self.handle.close()
                self.handle = None
            raise InstanceAlreadyRunning("这个 Profile 已经有一个运行实例") from exc
        return self

    def __exit__(self, exc_type: Any, exc: Any, traceback: Any) -> None:
        if self.handle is not None:
            handle = self.handle
            self.handle = None
            handle.close()


class ActivationServer:
    def __init__(
        self,
        path: Path,
        on_activate: Callable[[], None],
        on_exit: Callable[[], None] | None = None,
        *,
        on_probe: Callable[[], bool] | None = None,
    ) -> None:
        self.path = path
        self.on_activate = on_activate
        self.on_exit = on_exit
        self.on_probe = on_probe
        self.nonce = secrets.token_urlsafe(24)
        self.socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        self.socket.bind(("127.0.0.1", 0))
        self.socket.listen(4)
        self.socket.settimeout(0.25)
        self.port = int(self.socket.getsockname()[1])
        self.stopped = threading.Event()
        self.thread = threading.Thread(target=self._serve, name="vram-radar-activation", daemon=True)

    def __enter__(self) -> "ActivationServer":
        document = json.dumps(
            {"schema_version": 1, "port": self.port, "nonce": self.nonce, "pid": os.getpid()},
            ensure_ascii=True,
        )
        atomic_write_text(self.path, document + "\n")
        self.thread.start()
        return self

    def _serve(self) -> None:
        while not self.stopped.is_set():
            try:
                connection, _address = self.socket.accept()
            except socket.timeout:
                continue
            except OSError:
                break
            with connection:
                connection.settimeout(1)
                try:
                    message = connection.recv(512).decode("utf-8", errors="strict").strip()
                    supplied_nonce, separator, requested_action = message.partition(" ")
                    action = requested_action.upper() if separator else "SHOW"
                    if hmac.compare_digest(supplied_nonce, self.nonce) and action == "SHOW":
                        self.on_activate()
                        connection.sendall(b"OK\n")
                    elif hmac.compare_digest(supplied_nonce, self.nonce) and action == "EXIT" and self.on_exit:
                        self.on_exit()
                        connection.sendall(b"OK\n")
                    elif (
                        hmac.compare_digest(supplied_nonce, self.nonce)
                        and action == "PROBE"
                        and self.on_probe is not None
                    ):
                        try:
                            ready = bool(self.on_probe())
                        except Exception:
                            logging.getLogger("vram_radar").exception(
                                "authenticated frontend readiness probe failed"
                            )
                            ready = False
                        connection.sendall(b"READY\n" if ready else b"NOT_READY\n")
                    else:
                        connection.sendall(b"DENIED\n")
                except (OSError, UnicodeError):
                    continue

    def __exit__(self, exc_type: Any, exc: Any, traceback: Any) -> None:
        self.stopped.set()
        self.socket.close()
        self.thread.join(timeout=1)
        try:
            self.path.unlink(missing_ok=True)
        except OSError:
            pass


def _request_existing_instance_process(
    path: Path,
    *,
    action: str = "show",
    timeout_seconds: float = 3.0,
) -> int | None:
    normalized_action = action.strip().lower()
    if normalized_action not in {"show", "exit"}:
        raise ValueError("existing-instance action must be show or exit")
    deadline = time.monotonic() + max(0.1, timeout_seconds)
    while time.monotonic() < deadline:
        try:
            document = json.loads(path.read_text(encoding="utf-8"))
            if document.get("schema_version") != 1:
                raise ValueError("unsupported activation schema")
            port = int(document["port"])
            nonce = str(document["nonce"])
            pid = int(document["pid"])
            if not 1 <= port <= 65535 or len(nonce) < 16 or pid <= 0:
                raise ValueError("invalid activation endpoint")
            with socket.create_connection(("127.0.0.1", port), timeout=0.5) as connection:
                message = nonce if normalized_action == "show" else f"{nonce} EXIT"
                connection.sendall(message.encode("utf-8") + b"\n")
                connection.settimeout(1)
                if connection.recv(32).strip() == b"OK":
                    return pid
        except (KeyError, OSError, TypeError, ValueError, json.JSONDecodeError):
            time.sleep(0.1)
    return None


def request_existing_instance(
    path: Path,
    *,
    action: str = "show",
    timeout_seconds: float = 3.0,
) -> bool:
    return _request_existing_instance_process(
        path,
        action=action,
        timeout_seconds=timeout_seconds,
    ) is not None


def _wait_for_process_exit(pid: int, timeout_seconds: float = 15.0) -> bool:
    """Wait for the exact authenticated desktop process to release its image.

    Installer-driven replacement must not infer shutdown from the activation
    endpoint disappearing: native WebView and tray teardown can continue after
    that file is removed, leaving the executable locked and a same-version
    reinstall only partially applied.
    """

    if pid <= 0 or pid == os.getpid():
        return False
    if sys.platform == "win32":
        import ctypes
        from ctypes import wintypes

        synchronize = 0x00100000
        wait_object_0 = 0
        wait_timeout = 258
        error_invalid_parameter = 87
        kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
        kernel32.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
        kernel32.OpenProcess.restype = wintypes.HANDLE
        kernel32.WaitForSingleObject.argtypes = [wintypes.HANDLE, wintypes.DWORD]
        kernel32.WaitForSingleObject.restype = wintypes.DWORD
        kernel32.CloseHandle.argtypes = [wintypes.HANDLE]
        kernel32.CloseHandle.restype = wintypes.BOOL
        handle = kernel32.OpenProcess(synchronize, False, pid)
        if not handle:
            # ERROR_INVALID_PARAMETER means the PID no longer exists. Access
            # denial or any other failure cannot prove shutdown, so Setup must
            # stop rather than replace a possibly locked executable.
            return ctypes.get_last_error() == error_invalid_parameter
        try:
            result = kernel32.WaitForSingleObject(
                handle,
                max(1, int(max(0.1, timeout_seconds) * 1000)),
            )
            if result == wait_object_0:
                return True
            if result == wait_timeout:
                return False
            return False
        finally:
            kernel32.CloseHandle(handle)
    deadline = time.monotonic() + max(0.1, timeout_seconds)
    while time.monotonic() < deadline:
        # A test/launcher may own the target as a direct child. On POSIX an
        # exited child remains addressable by kill(pid, 0) until it is reaped,
        # so observe that terminal state first. For the normal unrelated
        # desktop process, waitpid raises ChildProcessError and polling remains
        # read-only.
        try:
            exited_pid, _status = os.waitpid(pid, getattr(os, "WNOHANG", 1))
            if exited_pid == pid:
                return True
        except ChildProcessError:
            pass
        try:
            os.kill(pid, 0)
        except OSError:
            return True
        time.sleep(0.1)
    return False


# One local page: no extensions, sync, component updates, background
# networking or spare renderer is ever needed, and each costs RAM.
WEBVIEW2_LEAN_ARGUMENTS = " ".join((
    "--disk-cache-size=16777216",
    "--disable-gpu-shader-disk-cache",
    "--renderer-process-limit=1",
    "--disable-extensions",
    "--disable-background-networking",
    "--disable-component-update",
    "--disable-sync",
    "--no-pings",
    "--disable-features=SpareRendererForSitePerProcess,msSmartScreenProtection,msWebOOUI,msPdfOOUI",
))


def webview_start_options(debug: bool, icon_path: Path, storage_path: Path | None = None) -> dict[str, Any]:
    options: dict[str, Any] = {"debug": debug}
    if sys.platform == "win32" and storage_path is not None:
        # pywebview's private mode otherwise puts each run's WebView2 profile
        # in a random %TEMP%\tmpXXXX folder that is only deleted on a clean
        # exit; every crash or forced stop leaked ~20 MB there.  Keep it in our
        # own cache (still private, still deleted on exit) so housekeeping can
        # remove the folders of runs that ended abnormally.
        options["private_mode"] = True
        options["storage_path"] = str(storage_path)
        # Cap WebView2's HTTP disk cache: the UI is local files, so a big
        # cache only grows on disk during weeks-long runs.
        os.environ.setdefault("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS", WEBVIEW2_LEAN_ARGUMENTS)
    # Windows and macOS obtain their application icon from the packaged
    # executable/.app bundle. pywebview's runtime icon option is only supported
    # by its GTK/Qt backends.
    if sys.platform not in {"win32", "darwin"}:
        options["icon"] = str(icon_path)
    return options


def window_smoke_worker(
    window: Any,
    result: dict[str, Any],
    timeout_seconds: float = 20.0,
    request_shutdown: Callable[[], None] | None = None,
    verify_update_bridge: bool = False,
    update_check_completed: threading.Event | None = None,
    update_check_result: dict[str, Any] | None = None,
) -> None:
    deadline = time.monotonic() + max(0.0, timeout_seconds)

    def remaining_seconds() -> float:
        return max(0.0, deadline - time.monotonic())

    try:
        result["shown"] = bool(window.events.shown.wait(remaining_seconds()))
        if not result["shown"]:
            result["error"] = "desktop window did not become visible before the smoke timeout"
        else:
            # `shown` precedes WebView2 navigation and Python bridge setup.
            # Closing there can abort navigation with E_ABORT while falsely
            # reporting a successful smoke. Wait for the actual dashboard.
            ready = False
            if window.events.loaded.wait(remaining_seconds()):
                while remaining_seconds() > 0:
                    try:
                        ready = window_frontend_is_ready(window) and window.evaluate_js(
                            "typeof currentProfile !== 'undefined' && currentProfile !== null && "
                            "typeof currentSnapshot !== 'undefined' && currentSnapshot !== null"
                        ) is True
                    except Exception:
                        # The bridge can briefly be unavailable during navigation.
                        ready = False
                    if ready:
                        break
                    time.sleep(min(0.05, remaining_seconds()))
            result["frontend_ready"] = ready
            if not ready:
                result["shown"] = False
                result["error"] = "desktop frontend did not become ready before the smoke timeout"
        if result["shown"] and verify_update_bridge:
            completed = bool(
                update_check_completed is not None
                and update_check_completed.wait(remaining_seconds())
            )
            bridge_result = dict(update_check_result or {}) if completed else None
            result["update_bridge"] = bridge_result
            rate_limited_with_sibling_proof = bool(
                isinstance(bridge_result, dict)
                and bridge_result.get("code") == "update_rate_limited"
                and os.environ.get("VRAM_RADAR_ALLOW_RATE_LIMIT_WITH_SIBLING_PROOF") == "1"
            )
            if rate_limited_with_sibling_proof:
                result["update_bridge_status"] = "rate-limited-requires-sibling-proof"
            elif not isinstance(bridge_result, dict) or not bridge_result.get("ok"):
                result["shown"] = False
                code = bridge_result.get("code") if isinstance(bridge_result, dict) else None
                result["error"] = f"desktop update bridge smoke failed: {code or 'timeout'}"
            else:
                result["update_bridge_status"] = "passed"
    except Exception as exc:
        result["shown"] = False
        result["error"] = f"desktop window smoke failed: {exc}"
    finally:
        try:
            if request_shutdown is None:
                window.destroy()
            else:
                request_shutdown()
        except Exception as exc:
            result["shown"] = False
            result["error"] = f"desktop window could not close after the smoke: {exc}"


def window_frontend_is_ready(window: Any) -> bool:
    """Probe fixed DOM and bridge invariants without reading user content."""

    if window is None or not window.events.loaded.is_set():
        return False
    result = window.evaluate_js(
        """(() => {
          const shell = document.querySelector('.app-shell');
          const bounds = shell?.getBoundingClientRect();
          return Boolean(
            document.readyState === 'complete' &&
            document.body && document.body.childElementCount > 0 &&
            shell && bounds && bounds.width >= 320 && bounds.height > 0 &&
            window.pywebview && window.pywebview.api
          );
        })()"""
    )
    return result is True


def main_window_visible(window: Any) -> bool:
    try:
        import ctypes
        return bool(ctypes.windll.user32.IsWindowVisible(int(window.native.Handle.ToInt64())))
    except Exception:
        return True  # unknown: showing the window again is the safe side


def start_housekeeping(api: Any, paths: StoragePaths, profile_id: str, window: Any,
                       exit_requested: threading.Event, surface: Callable[[], Any]) -> Housekeeper:
    """Daily light maintenance plus a conservative self-health watchdog."""

    def maintenance() -> dict[str, Any]:
        return run_maintenance(paths, profile_id, [server.id for server in api.profile.servers])

    def idle() -> bool:
        seconds = idle_seconds()
        if seconds is None or seconds < HEALTH_RESTART_IDLE_SECONDS:
            return False
        worker = getattr(api, "_update_worker", None)
        if worker is not None and worker.is_alive():
            return False
        try:
            menu = getattr(surface(), "_menu", None)
            return not (menu is not None and bool(menu.Visible))
        except Exception:
            return False

    def restart(reason: str) -> bool:
        if sys.platform != "win32" or not getattr(sys, "frozen", False):
            logging.getLogger("vram_radar").info("health: self-restart only runs in the installed Windows app")
            return False
        arguments = [sys.executable, *api._restart_arguments, "--wait-pid", str(os.getpid())]
        if not main_window_visible(window):
            arguments.append("--start-hidden")
        subprocess.Popen(arguments, close_fds=True, creationflags=0x00000008 | 0x00000200)
        exit_requested.set()
        return True

    # Diagnostics stay off unless runtime/diagnostics.on exists ("trace" in
    # it also turns on tracemalloc); see housekeeping.write_diagnostics.
    start_tracing_if_requested(paths.runtime)
    profile = api.profile
    keeper = Housekeeper(
        maintenance,
        watchdog=HealthWatchdog(paths.runtime / f"{profile_id}.health.json"),
        restart=restart,
        is_idle=idle,
        trim=trim_memory,
        diagnostics=lambda: write_diagnostics(paths.runtime, paths.logs),
        maintenance_enabled=bool(getattr(profile, "cache_cleanup_enabled", True)),
        maintenance_interval=max(3600.0, float(getattr(profile, "cache_cleanup_interval_hours", 24)) * 3600.0),
    )
    api._housekeeper = keeper
    keeper.start()
    return keeper


def activation_worker(
    window: Any,
    requested: threading.Event,
    exit_requested: threading.Event,
    stopped: threading.Event,
    exit_application: Callable[[], None],
    restore_application: Callable[[], object] | None = None,
) -> None:
    def window_is_ready(timeout_seconds: float = 15.0) -> bool:
        """Wait for native visibility and DOM readiness inside one deadline.

        ``shown`` alone is too early on WinForms/WebView2: a second process can
        request activation after the Form exists but while CoreWebView2 is
        still being created. Calling restore/show in that interval enters the
        native message loop from a competing lifecycle operation. That is the
        same lifecycle boundary implicated by the field CoreMessaging crash.
        Polling also lets shutdown wake the worker immediately instead of
        waiting the whole startup timeout.
        """

        deadline = time.monotonic() + max(0.0, timeout_seconds)
        for ready_event in (window.events.shown, window.events.loaded):
            while not ready_event.is_set():
                if stopped.is_set():
                    return False
                remaining = deadline - time.monotonic()
                if remaining <= 0:
                    return False
                ready_event.wait(min(0.1, remaining))
        return not stopped.is_set()

    while not stopped.is_set():
        if exit_requested.is_set():
            if window_is_ready():
                try:
                    exit_application()
                except Exception:
                    logging.getLogger("vram_radar").exception("failed to exit the existing application")
            return
        if not requested.wait(0.25):
            continue
        # Shutdown wakes the same Event so the worker can join promptly. Do not
        # interpret that wake-up as a user activation after WebView has already
        # disposed its native form.
        if stopped.is_set():
            return
        requested.clear()
        if not window_is_ready():
            continue
        # Coalesce every shortcut launch received during native/WebView startup
        # into this one restore. A later request that races after this clear is
        # still preserved by Event semantics for the next loop.
        requested.clear()
        # WebView teardown may start after the wake-up check but before the
        # native form is restored. Recheck at the final mutation boundary.
        if stopped.is_set():
            return
        try:
            if restore_application is None:
                restore_window(window)
            else:
                restore_application()
        except Exception:
            logging.getLogger("vram_radar").exception("failed to restore the existing window")


class WindowShutdownCoordinator:
    """Stop the activation worker before native WebView disposal begins.

    A close callback runs on the native UI thread. Joining the activation
    worker there can deadlock because ``restore_window`` may synchronously
    invoke that same UI thread. The first close is therefore cancelled while a
    small background coordinator wakes and joins the worker. Only after the
    join does it issue the final, permitted ``window.destroy()`` call.
    """

    def __init__(
        self,
        window: Any,
        activation_requested: threading.Event,
        activation_stopped: threading.Event,
        *,
        preferred_geometry: Callable[[], WindowGeometry] | None = None,
        before_destroy: Callable[[], None] | None = None,
    ) -> None:
        self.window = window
        self.activation_requested = activation_requested
        self.activation_stopped = activation_stopped
        self.preferred_geometry = preferred_geometry
        self.before_destroy = before_destroy
        self.shutdown_ready = threading.Event()
        self.finished = threading.Event()
        self._lock = threading.Lock()
        self._window_operation_lock = threading.Lock()
        self._bridge_lock = threading.Lock()
        self._bridge_closing = False
        if sys.platform == "darwin":
            # Cocoa evaluate_js waits for a native callback. RPC return threads
            # must never submit one after the event loop has been destroyed.
            evaluate_js = window.evaluate_js

            def evaluate_while_open(*args: Any, **kwargs: Any) -> Any:
                with self._bridge_lock:
                    if self._bridge_closing:
                        return None
                    return evaluate_js(*args, **kwargs)

            window.evaluate_js = evaluate_while_open
        self._worker: threading.Thread | None = None
        self._tray_controller: WindowsTrayController | None = None
        self._thread: threading.Thread | None = None

    def bind_worker(self, worker: threading.Thread) -> None:
        with self._lock:
            if self._thread is not None:
                raise RuntimeError("window shutdown has already started")
            self._worker = worker

    def bind_tray_controller(self, tray_controller: WindowsTrayController) -> None:
        with self._lock:
            if self._thread is not None:
                raise RuntimeError("window shutdown has already started")
            self._tray_controller = tray_controller

    def request(self) -> None:
        with self._lock:
            if self._thread is not None:
                return
            self.activation_stopped.set()
            self.activation_requested.set()
            self._thread = threading.Thread(
                target=self._finish,
                name="vram-radar-window-shutdown",
                daemon=True,
            )
            self._thread.start()

    def run_window_operation(self, operation: Callable[[], None]) -> bool:
        with self._window_operation_lock:
            if self.activation_stopped.is_set():
                return False
            operation()
            return True

    def restore(self, after_restore: Callable[[], None] | None = None) -> bool:
        def operation() -> None:
            geometry = self.preferred_geometry() if self.preferred_geometry is not None else None
            if geometry is None:
                restore_window(self.window)
            else:
                restore_window(self.window, geometry)
            if after_restore is not None:
                after_restore()

        return self.run_window_operation(operation)

    def hide(self) -> bool:
        return self.run_window_operation(lambda: hide_window(self.window))

    def frontend_is_ready(self) -> bool:
        """Serialize WebView readiness probes with restore/hide/destroy."""

        with self._window_operation_lock:
            if self.activation_stopped.is_set():
                return False
            return window_frontend_is_ready(self.window)

    def _finish(self) -> None:
        try:
            worker = self._worker
            if worker is not None and worker is not threading.current_thread():
                worker.join()
            with self._window_operation_lock:
                tray_controller = self._tray_controller
                if tray_controller is not None:
                    tray_controller.prepare_exit()
                if self.before_destroy is not None:
                    try:
                        self.before_destroy()
                    except Exception:
                        logging.getLogger("vram_radar").exception(
                            "failed to flush desktop window state before shutdown"
                        )
                # Drain native evaluations while the Cocoa loop is still alive,
                # then reject late RPC replies before destroying the window.
                with self._bridge_lock:
                    self._bridge_closing = True
                self.shutdown_ready.set()
            self.window.destroy()
        except Exception:
            logging.getLogger("vram_radar").exception("failed to shut down the desktop window")
        finally:
            self.finished.set()

    def on_closing(self) -> bool:
        if self.shutdown_ready.is_set():
            return True
        self.request()
        return False

    def wait(self, timeout: float | None = None) -> bool:
        with self._lock:
            thread = self._thread
        if thread is not None and thread is not threading.current_thread():
            thread.join(timeout)
        return self.finished.is_set()


class AppApi:
    def __init__(
        self,
        profile: Profile,
        store: ProfileStore,
        paths: StoragePaths,
        service: DashboardService,
        secret_store: object | None = None,
        *,
        automatic_import_enabled: bool = True,
        restart_arguments: list[str] | None = None,
    ) -> None:
        self.profile = profile
        self.store = store
        self.paths = paths
        self.service = service
        self.secret_store = secret_store if secret_store is not None else (getattr(service, "secret_store", None) or SecretStore())
        self.latest_release_url: str | None = None
        self._latest_release: dict[str, Any] | None = None
        self._notification_callback: Callable[[str, str], bool] | None = None
        self._update_check_observer: Callable[[dict[str, Any]], None] | None = None
        self._tray_controller: WindowsTrayController | None = None
        self._favorite_alert_state_lock = threading.Lock()
        self._favorite_alert_active_ids: set[str] = set()
        self._favorite_alert_monitor_running = False
        self._task_alert_state_lock = threading.Lock()
        self._notification_persist_lock = threading.Lock()
        self._native_delivery_lock = threading.Lock()
        self._native_retry_failures = 0
        self._native_retry_not_before = 0.0
        self._task_alert_active: dict[str, dict[str, dict[str, str]]] = {}
        self._task_alert_process_missing_once: dict[tuple[str, str], str] = {}
        self._notification_events: list[dict[str, Any]] = []
        self._notification_sequence = 0
        self._notification_read_sequence = 0
        self._notification_store = (
            NotificationStateStore(paths, profile.id)
            if isinstance(paths, StoragePaths)
            else None
        )
        self._whats_new_store = (
            WhatsNewStore(paths, profile.id)
            if isinstance(paths, StoragePaths)
            else None
        )
        self._restore_notification_state()
        self._key_setup_lock = threading.Lock()
        self._host_key_trust_lock = threading.Lock()
        self._profile_mutation_lock = threading.RLock()
        if isinstance(service, DashboardService):
            self._profile_mutation_lock = service.profile_mutation_lock
        self._profile_revision = 0
        self._codex_usage = CodexUsageMonitor(getattr(paths, "runtime", None))
        self._usage_providers = ProviderMonitor()
        self._configure_usage(profile)
        self._automatic_import_enabled = bool(automatic_import_enabled)
        self._restart_arguments = list(restart_arguments or ["--profile", profile.id])
        self._update_progress_lock = threading.Lock()
        self._update_progress: dict[str, Any] = {
            "state": "idle",
            "phase": "idle",
            "downloaded_bytes": 0,
            "total_bytes": 0,
            "percent": None,
            "message": "",
        }
        self._update_worker: threading.Thread | None = None
        # Runtime GPU-UUID dedupe mutates the in-memory service profile first;
        # this callback persists it under the same mutation lock as editor saves.
        if hasattr(self.service, "profile_persist"):
            self.service.profile_persist = self._persist_runtime_profile_mutation

    def _persist_runtime_profile_mutation(self, profile: Profile) -> bool:
        """Persist a service-initiated profile change without replace_profile."""

        with self._profile_mutation_lock:
            try:
                self.store.save(profile)
                self.profile = profile
                self._profile_revision += 1
                return True
            except Exception:
                logging.getLogger("vram_radar").exception(
                    "could not persist runtime profile mutation"
                )
                return False

    @staticmethod
    def _normalize_persisted_task(raw: object) -> dict[str, str] | None:
        if not isinstance(raw, dict):
            return None
        try:
            task = normalize_task_completion_watch({
                key: raw.get(key)
                for key in (
                    "server_id", "task_key", "task_kind", "task_id", "label", "owner", "owner_scope"
                )
            })
            fingerprint = raw.get("fingerprint")
            if isinstance(fingerprint, str) and 0 < len(fingerprint.encode("utf-8")) <= 128:
                task["fingerprint"] = fingerprint
            return task
        except ConfigError:
            return None

    def _restore_notification_state(self) -> None:
        if self._notification_store is None:
            return
        raw = self._notification_store.load()
        sequence = raw.get("sequence", 0)
        read_sequence = raw.get("read_sequence", 0)
        if isinstance(sequence, int) and not isinstance(sequence, bool) and 0 <= sequence <= 9_007_199_254_740_991:
            self._notification_sequence = sequence
        if isinstance(read_sequence, int) and not isinstance(read_sequence, bool):
            self._notification_read_sequence = min(max(0, read_sequence), self._notification_sequence)

        events: list[dict[str, Any]] = []
        for raw_event in (raw.get("events") if isinstance(raw.get("events"), list) else [])[-128:]:
            if not isinstance(raw_event, dict):
                continue
            event_sequence = raw_event.get("sequence")
            if not isinstance(event_sequence, int) or isinstance(event_sequence, bool) or event_sequence <= 0:
                continue
            try:
                kind = require_bounded_text(raw_event.get("kind"), "notification kind", maximum_bytes=64)
                title = require_bounded_text(raw_event.get("title"), "notification title", maximum_bytes=256)
                message = require_bounded_text(raw_event.get("message"), "notification message", maximum_bytes=2_048)
                created_at = require_bounded_text(raw_event.get("created_at"), "notification created at", maximum_bytes=64)
            except ConfigError:
                continue
            event: dict[str, Any] = {
                "sequence": event_sequence,
                "kind": kind,
                "title": title,
                "message": message,
                "created_at": created_at,
            }
            for key in (
                "server_id", "task_key", "task_kind", "task_id", "label", "owner",
                "owner_scope", "terminal_state", "completed_at", "language",
                "native_delivery", "event_key", "latest_version", "latest_build",
                "release_url", "match_scope", "display_name",
            ):
                value = raw_event.get(key)
                if isinstance(value, str) and len(value.encode("utf-8")) <= 512:
                    event[key] = value
            indices = raw_event.get("matched_gpu_indices")
            if isinstance(indices, list):
                cleaned_indices: list[int | str] = []
                for item in indices[:64]:
                    if isinstance(item, bool):
                        continue
                    if isinstance(item, int):
                        cleaned_indices.append(item)
                    elif isinstance(item, float) and item.is_integer():
                        cleaned_indices.append(int(item))
                    elif isinstance(item, str) and 0 < len(item.encode("utf-8")) <= 32:
                        cleaned_indices.append(item)
                event["matched_gpu_indices"] = cleaned_indices
            if isinstance(raw_event.get("watched"), bool):
                event["watched"] = raw_event["watched"]
            events.append(event)
        self._notification_events = sorted(events, key=lambda item: item["sequence"])[-128:]
        if self._notification_events:
            self._notification_sequence = max(
                self._notification_sequence,
                int(self._notification_events[-1]["sequence"]),
            )

        active: dict[str, dict[str, dict[str, str]]] = {}
        total = 0
        raw_active = raw.get("active_tasks")
        if isinstance(raw_active, dict):
            for server_id, raw_tasks in list(raw_active.items())[:128]:
                if not isinstance(server_id, str) or not isinstance(raw_tasks, dict):
                    continue
                normalized: dict[str, dict[str, str]] = {}
                for task_key, raw_task in raw_tasks.items():
                    if total >= 4_096 or not isinstance(task_key, str):
                        break
                    task = self._normalize_persisted_task(raw_task)
                    if task is None or task["server_id"] != server_id:
                        continue
                    if task["task_kind"] != "process" and task["task_key"] != task_key:
                        continue
                    normalized[task["task_key"]] = task
                    total += 1
                active[server_id] = normalized
        self._task_alert_active = active
        favorite_ids = raw.get("favorite_active_ids")
        if isinstance(favorite_ids, list):
            for value in favorite_ids[:256]:
                try:
                    self._favorite_alert_active_ids.add(require_id(value, "favorite notification server id"))
                except ConfigError:
                    continue

    def _persist_notification_state(self) -> None:
        if self._notification_store is None:
            return
        with self._notification_persist_lock:
            with self._task_alert_state_lock:
                active = {
                    server_id: {task_key: dict(task) for task_key, task in tasks.items()}
                    for server_id, tasks in self._task_alert_active.items()
                }
                events = [dict(event) for event in self._notification_events]
                sequence = self._notification_sequence
                read_sequence = self._notification_read_sequence
            with self._favorite_alert_state_lock:
                favorite_ids = sorted(self._favorite_alert_active_ids)
            try:
                self._notification_store.save({
                    "sequence": sequence,
                    "read_sequence": read_sequence,
                    "events": events,
                    "active_tasks": active,
                    "favorite_active_ids": favorite_ids,
                })
            except OSError:
                logging.getLogger("vram_radar").exception("failed to persist notification state")

    def _record_notifications(self, rows: list[dict[str, Any]]) -> list[dict[str, Any]]:
        if not rows:
            return []
        created: list[dict[str, Any]] = []
        now = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
        with self._task_alert_state_lock:
            for row in rows:
                self._notification_sequence += 1
                event = {
                    **row,
                    "sequence": self._notification_sequence,
                    "created_at": str(row.get("created_at") or now),
                }
                self._notification_events.append(event)
                created.append(dict(event))
            self._notification_events = self._notification_events[-128:]
        self._persist_notification_state()
        return created

    def _mark_native_notifications_shown(self, sequences: list[int]) -> None:
        if not sequences:
            return
        targets = set(sequences)
        changed = False
        with self._task_alert_state_lock:
            for event in self._notification_events:
                if event.get("sequence") in targets and event.get("native_delivery") != "shown":
                    event["native_delivery"] = "shown"
                    changed = True
        if changed:
            self._persist_notification_state()

    def _deliver_notifications(
        self,
        events: list[dict[str, Any]],
        *,
        title: str | None = None,
        message: str | None = None,
        respect_retry_deadline: bool = False,
    ) -> bool:
        pending = [
            event for event in events
            if event.get("native_delivery") == "pending"
            and isinstance(event.get("sequence"), int)
        ]
        if not pending:
            return False
        with self._native_delivery_lock:
            if respect_retry_deadline and time.monotonic() < self._native_retry_not_before:
                return False
            shown = self._show_native_notification(
                title or str(pending[-1].get("title") or "VRAM Radar"),
                message or str(pending[-1].get("message") or ""),
            )
            if shown:
                self._native_retry_failures = 0
                self._native_retry_not_before = 0.0
                self._mark_native_notifications_shown([int(event["sequence"]) for event in pending])
                return True
            self._native_retry_failures += 1
            delays = (15.0, 60.0, 300.0, 1_800.0)
            delay = delays[min(self._native_retry_failures - 1, len(delays) - 1)]
            self._native_retry_not_before = time.monotonic() + delay
            return False

    def _retry_pending_native_notifications(self, *, force: bool = False) -> None:
        with self._task_alert_state_lock:
            pending = [
                dict(event) for event in self._notification_events
                if event.get("native_delivery") == "pending"
            ]
        if not pending:
            return
        if len(pending) == 1:
            self._deliver_notifications(pending, respect_retry_deadline=not force)
            return
        english = self.profile.ui_language == "en"
        self._deliver_notifications(
            pending,
            title="VRAM Radar",
            message=(
                f"{len(pending)} pending notifications."
                if english else f"共有 {len(pending)} 条待处理通知。"
            ),
            respect_retry_deadline=not force,
        )

    def _show_native_notification(self, title: str, message: str) -> bool:
        callback = self._notification_callback
        if callback is None:
            return False
        try:
            shown = bool(callback(title, message))
        except Exception:
            logging.getLogger("vram_radar").exception("failed to show a desktop notification")
            return False
        if not shown:
            logging.getLogger("vram_radar").warning("desktop notification was not shown")
        return shown

    def get_profile(self) -> dict[str, Any]:
        with self._profile_mutation_lock:
            return self._desktop_profile(self.profile)

    def get_codex_usage(self, force: bool = False) -> dict[str, Any]:
        with self._profile_mutation_lock:
            self._configure_usage(self.profile)
            return self._codex_usage.snapshot(force=force is True)

    def save_codex_usage_settings(self, enabled: bool, executable: str, revision: int) -> dict[str, Any]:
        """Save this extension independently without discovering/connecting servers."""
        with self._profile_mutation_lock:
            if type(revision) is not int or revision != self._profile_revision:
                return {"ok": False, "error": "设置已被其他操作更新，请重新打开后再保存", "code": "profile_changed"}
            try:
                raw = self.profile.to_dict()
                raw.update(codex_usage_enabled=enabled, codex_executable=executable)
                updated = Profile.from_dict(raw)
            except ConfigError:
                return {"ok": False, "error": "Codex 设置无效，请检查程序路径", "code": "invalid_codex_settings"}
            result = self._persist_local_preferences(updated, replace_service=True)
            if result["ok"]:
                result["usage"] = self.get_codex_usage()
            return result

    def _configure_usage(self, profile: Profile) -> None:
        """``codex_usage_enabled`` stays the master switch of the usage strip;
        ``usage_providers`` selects which apps it shows (default: Codex)."""
        selected = getattr(profile, "usage_providers", ("codex",))
        self._codex_usage.configure(bool(profile.codex_usage_enabled and "codex" in selected),
                                    profile.codex_executable)
        monitor = getattr(self, "_usage_providers", None)
        if monitor is not None:
            monitor.configure(bool(profile.codex_usage_enabled), profile.codex_executable, selected)
            if hasattr(monitor, "set_session_consent"):
                monitor.set_session_consent(getattr(profile, "usage_session_consent", ()))

    def get_usage_providers(self, force: bool = False) -> dict[str, Any]:
        """Lock-free read for the native strip's 1 s timer (never probes inline)."""
        profile = self.profile
        if force is True:
            self._usage_providers.refresh()
        return {
            "enabled": bool(profile.codex_usage_enabled),
            "selected": list(profile.usage_providers),
            "registry": [{"id": spec.id, "name": spec.name, "short": spec.short,
                          "needs_session_consent": spec.needs_session_consent} for spec in PROVIDERS],
            "session_consent": list(getattr(profile, "usage_session_consent", ())),
            "providers": self._usage_providers.snapshot(),
        }

    def save_usage_providers(self, provider_ids: Any) -> dict[str, Any]:
        if not isinstance(provider_ids, (list, tuple)) or not all(isinstance(item, str) for item in provider_ids):
            return {"ok": False, "code": "invalid_usage_providers"}
        selected = normalize_selection(list(provider_ids))
        with self._profile_mutation_lock:
            raw = self.profile.to_dict()
            raw["usage_providers"] = list(selected)
            try:
                updated = Profile.from_dict(raw)
            except ConfigError:
                return {"ok": False, "code": "invalid_usage_providers"}
            return self._persist_local_preferences(updated)

    def save_usage_session_consent(self, provider_id: Any, granted: Any) -> dict[str, Any]:
        """Grant (True) or revoke (False) one provider's session-based quota
        reading; only providers with ``needs_session_consent`` qualify."""
        if (not isinstance(provider_id, str) or provider_id not in SESSION_CONSENT_IDS
                or not isinstance(granted, bool)):
            return {"ok": False, "code": "invalid_usage_session_consent"}
        with self._profile_mutation_lock:
            raw = self.profile.to_dict()
            consented = [item for item in self.profile.usage_session_consent if item != provider_id]
            if granted:
                consented.append(provider_id)
            raw["usage_session_consent"] = {item: True for item in consented}
            try:
                updated = Profile.from_dict(raw)
            except ConfigError:
                return {"ok": False, "code": "invalid_usage_session_consent"}
            result = self._persist_local_preferences(updated)
        monitor = getattr(self, "_usage_providers", None)
        if granted and result.get("ok") and hasattr(monitor, "fetch_now"):
            monitor.fetch_now(provider_id)   # show the value within seconds, not at the next 60 s round
        return result

    def save_codex_display(self, key: str, value: Any) -> dict[str, Any]:
        if key not in {"codex_time_format", "usage_background", "usage_labels", "usage_sort_urgency", "usage_show_trend"}:
            return {"ok": False, "code": "invalid_codex_display"}
        if key == "usage_labels" and value not in ("text", "icons"):
            return {"ok": False, "code": "invalid_codex_display"}
        if key == "usage_sort_urgency" and not isinstance(value, bool):
            return {"ok": False, "code": "invalid_codex_display"}
        if key == "usage_show_trend" and not isinstance(value, bool):
            return {"ok": False, "code": "invalid_codex_display"}
        with self._profile_mutation_lock:
            raw = self.profile.to_dict()
            raw[key] = value
            try:
                updated = Profile.from_dict(raw)
            except ConfigError:
                return {"ok": False, "code": "invalid_codex_display"}
            return self._persist_local_preferences(updated)

    @staticmethod
    def _auth_ref(profile_id: str, server_id: str) -> str:
        return f"server:{profile_id}:{server_id}:login-password"

    @staticmethod
    def _validate_password(password: object) -> str:
        if not isinstance(password, str) or not password:
            raise ConfigError("服务器密码不能为空")
        if len(password.encode("utf-8")) > 16_384:
            raise ConfigError("服务器密码过长")
        if any(character in password for character in ("\x00", "\r", "\n")):
            raise ConfigError("服务器密码不能包含换行或 NUL 字符")
        return password

    def _desktop_profile(self, profile: Profile) -> dict[str, Any]:
        result = profile.to_dict()
        result["profile_revision"] = self._profile_revision
        for server in result.get("servers", []):
            server["has_password"] = bool(server.pop("auth_ref", ""))
        return result

    def _persist_local_preferences(
        self,
        updated_profile: Profile,
        *,
        replace_service: bool = False,
        expected_profile: Profile | None = None,
    ) -> dict[str, Any]:
        if not self._profile_mutation_lock.acquire(blocking=False):
            return {"ok": False, "error": "另一项设置正在保存，请稍后重试", "code": "profile_mutation_busy"}
        committed_profile: dict[str, Any] | None = None
        try:
            if expected_profile is not None and self.profile is not expected_profile:
                return {
                    "ok": False,
                    "error": "设置已被其他操作更新，请重新打开后再保存",
                    "code": "profile_changed",
                }
            old_profile = self.profile
            self.store.save(updated_profile)
            try:
                if replace_service:
                    self.service.replace_profile(
                        updated_profile,
                        SnapshotCache(self.paths, updated_profile.id),
                    )
            except Exception as exc:
                try:
                    self.store.save(old_profile)
                    if replace_service:
                        self.service.replace_profile(
                            old_profile,
                            SnapshotCache(self.paths, old_profile.id),
                        )
                except Exception as rollback_exc:
                    raise RuntimeError("profile_rollback_failed") from rollback_exc
                raise RuntimeError("profile_commit_failed") from exc
            self.profile = updated_profile
            self._configure_usage(updated_profile)
            self._profile_revision += 1
            self._reset_favorite_alerts_if_changed(old_profile, updated_profile)
            self._reset_task_alerts_if_servers_changed(old_profile, updated_profile)
            committed_profile = self._desktop_profile(updated_profile)
        except (OSError, ValueError, RuntimeError) as exc:
            if str(exc) == "profile_rollback_failed":
                return {
                    "ok": False,
                    "error": "设置提交失败且原配置恢复未完成；请停止操作并重启应用检查配置",
                    "code": "profile_rollback_failed",
                    "recovery_required": True,
                }
            return {"ok": False, "error": str(exc), "code": "profile_save_failed"}
        except Exception:
            logging.getLogger("vram_radar").exception("could not commit local profile preference")
            return {"ok": False, "error": "本地配置保存失败", "code": "profile_save_failed"}
        finally:
            self._profile_mutation_lock.release()
        return {"ok": True, "profile": committed_profile}

    def get_ssh_command(self, server_id: str) -> dict[str, Any]:
        try:
            normalized_id = require_id(
                server_id.strip() if isinstance(server_id, str) else server_id,
                "server id",
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_server_id"}
        with self._profile_mutation_lock:
            server = next((item for item in self.profile.servers if item.id == normalized_id), None)
        if server is None:
            return {"ok": False, "error": "找不到这台服务器", "code": "server_not_found"}
        if server.backend == "local":
            return {"ok": False, "error": "本地 GPU 监控不使用 SSH", "code": "local_ssh_unavailable"}
        if server.backend == "sensecore_acp":
            return {"ok": False, "error": "云任务不使用 SSH", "code": "platform_ssh_unavailable"}
        details = ssh_copy_details(server)
        argv = list(details.argv)
        command = _powershell_join(argv) if sys.platform == "win32" else shlex.join(argv)
        config_block = _ssh_config_block(server, details)
        endpoint = {
            "hostname": details.resolution.hostname,
            "user": details.resolution.user,
            "port": details.resolution.port,
        }
        return {
            "ok": True,
            "server_id": normalized_id,
            "command": command,
            "shell": "powershell" if sys.platform == "win32" else "posix",
            "copy_text": config_block or command,
            "copy_format": "openssh-config" if config_block else "ssh-command",
            "endpoint_complete": details.endpoint_complete,
            "endpoint": endpoint,
            "resolution_status": details.resolution.status,
            "resolution_reason": details.resolution.reason,
            "warning": details.warning,
        }

    def open_terminal(self, server_id: str) -> dict[str, Any]:
        """Open one interactive SSH session without interpolating a shell command."""

        try:
            normalized_id = require_id(
                server_id.strip() if isinstance(server_id, str) else server_id,
                "server id",
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_server_id"}
        with self._profile_mutation_lock:
            server = next((item for item in self.profile.servers if item.id == normalized_id), None)
        if server is None:
            return {"ok": False, "error": "找不到这台服务器", "code": "server_not_found"}
        if server.backend == "local":
            return {"ok": False, "error": "本地 GPU 监控不使用 SSH", "code": "local_ssh_unavailable"}
        if server.backend == "sensecore_acp":
            return {"ok": False, "error": "云任务不使用 SSH", "code": "platform_ssh_unavailable"}
        argv = ssh_login_argv(server)
        try:
            if sys.platform == "win32":
                powershell = shutil.which("powershell.exe")
                if not powershell:
                    return {
                        "ok": False,
                        "error": "找不到 Windows PowerShell，请先复制 SSH 命令",
                        "code": "terminal_missing",
                    }
                encoded_argv = base64.b64encode(
                    json.dumps(argv, ensure_ascii=True).encode("utf-8")
                ).decode("ascii")
                # Windows PowerShell 5 treats tokens after ``-Command`` as
                # more script text rather than positional argv. Embed only the
                # ASCII base64 envelope; no user-controlled command text reaches
                # the PowerShell grammar or Windows Terminal's subcommand parser.
                fixed_script = (
                    f"$encoded='{encoded_argv}';"
                    "$commandArgs=[Text.Encoding]::UTF8.GetString("
                    "[Convert]::FromBase64String($encoded))|ConvertFrom-Json;"
                    "if(-not $commandArgs -or $commandArgs.Count -lt 1){throw 'Missing command'};"
                    "& ([string]$commandArgs[0]) @($commandArgs|Select-Object -Skip 1)"
                )
                launch_argv = [
                    powershell,
                    "-NoLogo",
                    "-NoProfile",
                    "-NoExit",
                    "-Command",
                    fixed_script,
                ]
                subprocess.Popen(
                    launch_argv,
                    close_fds=True,
                    creationflags=(
                        getattr(subprocess, "CREATE_NEW_CONSOLE", 0)
                        | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0)
                    ),
                )
            elif sys.platform == "darwin":
                command = shlex.join(argv)
                apple_command = command.replace("\\", "\\\\").replace('"', '\\"')
                script = (
                    'tell application "Terminal"\n'
                    "activate\n"
                    f'do script "{apple_command}"\n'
                    "end tell"
                )
                completed = subprocess.run(
                    ["/usr/bin/osascript", "-e", script],
                    close_fds=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    timeout=8,
                    check=False,
                )
                if completed.returncode != 0:
                    raise OSError(f"osascript exited with {completed.returncode}")
            else:
                return {
                    "ok": False,
                    "error": "当前桌面平台暂不支持自动打开终端，请复制 SSH 命令",
                    "code": "terminal_unsupported",
                }
            return {"ok": True, "message": "已打开服务器终端"}
        except (OSError, subprocess.SubprocessError, TypeError, ValueError) as exc:
            logging.getLogger("vram_radar").warning("could not open server terminal: %s", exc)
            return {
                "ok": False,
                "error": "无法打开服务器终端，请复制 SSH 命令后手动运行",
                "code": "open_terminal_failed",
            }

    def open_setup_terminal(self, platform_name: str) -> dict[str, Any]:
        """Open the platform's local command window without executing a command."""

        requested = platform_name.strip().lower() if isinstance(platform_name, str) else ""
        if requested not in {"windows", "macos"}:
            return {"ok": False, "error": "未知的命令窗口类型", "code": "invalid_platform"}
        if requested == "windows" and sys.platform != "win32":
            return {
                "ok": False,
                "error": "请在 Windows 电脑上使用“一键打开 PowerShell”",
                "code": "platform_mismatch",
            }
        if requested == "macos" and sys.platform != "darwin":
            return {
                "ok": False,
                "error": "请在 Mac 上使用“一键打开终端”",
                "code": "platform_mismatch",
            }
        try:
            if requested == "windows":
                executable = shutil.which("powershell.exe") or shutil.which("pwsh.exe")
                if not executable:
                    return {
                        "ok": False,
                        "error": "未找到 PowerShell。请按 Windows 键，搜索并打开 PowerShell",
                        "code": "terminal_missing",
                    }
                subprocess.Popen(
                    [executable, "-NoLogo", "-NoProfile", "-NoExit"],
                    close_fds=True,
                    creationflags=(
                        getattr(subprocess, "CREATE_NEW_CONSOLE", 0)
                        | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0)
                    ),
                )
                return {"ok": True, "message": "PowerShell 已打开；复制命令、粘贴后按 Enter"}

            completed = subprocess.run(
                ["/usr/bin/open", "-a", "Terminal"],
                close_fds=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=8,
                check=False,
            )
            if completed.returncode != 0:
                raise OSError(f"open exited with {completed.returncode}")
            return {"ok": True, "message": "终端已打开；复制命令、粘贴后按 Return"}
        except (OSError, subprocess.SubprocessError, TypeError, ValueError) as exc:
            logging.getLogger("vram_radar").warning("could not open setup terminal: %s", exc)
            return {
                "ok": False,
                "error": "无法打开命令窗口，请按教程中的搜索步骤手动打开",
                "code": "open_terminal_failed",
            }

    def get_status(self, force: bool = False, server_id: str | None = None) -> dict[str, Any]:
        snapshot = self.service.request_refresh(force=bool(force), server_id=server_id or None)
        self._evaluate_favorite_alerts(snapshot)
        self._evaluate_task_completion_alerts(snapshot)
        self._retry_pending_native_notifications()
        self._attach_notification_state(snapshot)
        return snapshot

    def get_snapshot(self) -> dict[str, Any]:
        """Return the current in-memory state for cheap UI completion polling."""

        snapshot = self.service.snapshot()
        self._evaluate_favorite_alerts(snapshot)
        self._evaluate_task_completion_alerts(snapshot)
        self._retry_pending_native_notifications()
        self._attach_notification_state(snapshot)
        return snapshot

    def dismiss_notice(self, code: str) -> dict[str, Any]:
        """Dismiss one bounded runtime notice without changing saved configuration."""

        normalized = code.strip() if isinstance(code, str) else ""
        if not re.fullmatch(r"[a-z][a-z0-9_]{0,63}", normalized):
            return {"ok": False, "error": "提示标识无效", "code": "invalid_notice_code"}
        self.service.clear_notice(normalized)
        return {"ok": True, "notices": self.service.snapshot().get("notices", [])}

    def request_background_refresh(self) -> dict[str, Any]:
        """Keep collection active while the WebView is hidden without sending its payload."""

        snapshot = self.service.request_refresh(force=False)
        self._evaluate_favorite_alerts(snapshot)
        self._evaluate_task_completion_alerts(snapshot)
        self._retry_pending_native_notifications()
        monitoring = snapshot.get("monitoring") or {}
        if monitoring.get("in_flight"):
            self._monitor_background_refresh_for_favorite_alerts()
        return {
            "ok": True,
            "revision": monitoring.get("revision"),
            "in_flight": bool(monitoring.get("in_flight")),
        }

    def bind_notification_callback(
        self,
        callback: Callable[[str, str], bool] | None,
    ) -> None:
        """Bind the platform notification surface without exposing it to Profile data."""

        self._notification_callback = callback
        if callback is not None:
            self._retry_pending_native_notifications(force=True)
            snapshot = self.service.snapshot()
            self._evaluate_favorite_alerts(snapshot)
            self._evaluate_task_completion_alerts(snapshot)

    def _bind_update_check_observer(
        self,
        callback: Callable[[dict[str, Any]], None] | None,
    ) -> None:
        """Bind the packaged GUI smoke observer outside the public WebView API."""

        self._update_check_observer = callback

    @staticmethod
    def _task_alert_server_signature(profile: Profile) -> tuple[tuple[str, str, bool], ...]:
        return tuple((server.id, server.backend, server.enabled) for server in profile.servers)

    def _reset_task_alerts_if_servers_changed(
        self,
        old_profile: Profile,
        new_profile: Profile,
    ) -> None:
        if self._task_alert_server_signature(old_profile) == self._task_alert_server_signature(new_profile):
            return
        retained = {server.id for server in new_profile.servers if server.enabled}
        with self._task_alert_state_lock:
            self._task_alert_active = {
                server_id: tasks
                for server_id, tasks in self._task_alert_active.items()
                if server_id in retained
            }
            self._task_alert_process_missing_once = {
                key: sample_marker
                for key, sample_marker in self._task_alert_process_missing_once.items()
                if key[0] in retained
            }
        self._persist_notification_state()

    @staticmethod
    def _active_tasks(server: dict[str, Any]) -> dict[str, dict[str, str]]:
        result: dict[str, dict[str, str]] = {}
        if server.get("backend") == "sensecore_acp" or server.get("view_kind") == "platform":
            # A bounded workspace page cannot prove ownership or completion
            # when a job disappears from that page. Keep Slurm watches separate.
            return result
        server_id = str(server.get("server_id") or "")
        tasks = server.get("tasks") or {}
        current_user = str(tasks.get("current_user") or "")
        for task in tasks.get("active") or []:
            if not isinstance(task, dict):
                continue
            task_id = str(task.get("job_id") or "").strip()
            if not task_id:
                continue
            owner = str(task.get("user") or "").strip()
            owner_scope = "mine" if current_user and owner == current_user else ("other" if owner else "unknown")
            submitted_at = str(task.get("submitted_at") or "").strip()
            task_key = f"slurm:{task_id}:{submitted_at}" if submitted_at else f"slurm:{task_id}"
            result[task_key] = {
                "server_id": server_id,
                "task_key": task_key,
                "task_kind": "slurm",
                "task_id": task_id,
                "label": str(task.get("name") or task_id).strip() or task_id,
                "owner": owner,
                "owner_scope": owner_scope,
            }
        processes = server.get("processes") or {}
        process_user = str(processes.get("current_user") or "")
        for process in processes.get("active") or []:
            if not isinstance(process, dict):
                continue
            task_id = str(process.get("pid") or "").strip()
            if not task_id:
                continue
            owner = str(process.get("user") or "").strip()
            raw_scope = str(process.get("owner_scope") or "").strip().lower()
            owner_scope = raw_scope if raw_scope in {"mine", "other"} else (
                "mine" if process_user and owner == process_user else ("other" if owner else "unknown")
            )
            task_key = f"process:{task_id}"
            fingerprint_payload = {
                "name": str(process.get("name") or "").strip(),
                "command": str(process.get("command_preview") or "").strip(),
            }
            fingerprint = hashlib.sha256(
                json.dumps(fingerprint_payload, ensure_ascii=False, sort_keys=True).encode("utf-8")
            ).hexdigest()
            result[task_key] = {
                "server_id": server_id,
                "task_key": task_key,
                "task_kind": "process",
                "task_id": task_id,
                "label": str(process.get("name") or process.get("command_preview") or f"PID {task_id}").strip(),
                "owner": owner,
                "owner_scope": owner_scope,
                "fingerprint": fingerprint,
            }
        for process in processes.get("local_gpu_access") or []:
            if not isinstance(process, dict) or process.get("owner_scope") != "mine":
                continue
            task_id = str(process.get("pid") or "").strip()
            identity = str(process.get("process_identity") or "")
            if not re.fullmatch(r"[1-9][0-9]{0,9}", task_id) or not re.fullmatch(r"[0-9a-f]{64}", identity):
                continue
            task_key = f"local_process:{task_id}:{identity}"
            result[task_key] = {
                "server_id": server_id, "task_key": task_key, "task_kind": "local_process",
                "task_id": task_id, "label": str(process.get("name") or f"PID {task_id}"),
                "owner": str(process.get("user") or process_user), "owner_scope": "mine",
                "fingerprint": identity,
            }
        return result

    @staticmethod
    def _task_generation_changed(
        previous: dict[str, str],
        current: dict[str, str] | None,
    ) -> bool:
        if current is None or previous.get("task_kind") != "process":
            return False
        previous_fingerprint = str(previous.get("fingerprint") or "")
        current_fingerprint = str(current.get("fingerprint") or "")
        return bool(
            previous_fingerprint
            and current_fingerprint
            and previous_fingerprint != current_fingerprint
        )

    @staticmethod
    def _task_watch_matches(
        watch: dict[str, str] | None,
        task: dict[str, str],
    ) -> bool:
        if watch is None:
            return False
        watched_owner = str(watch.get("owner") or "")
        if watched_owner:
            return watched_owner == str(task.get("owner") or "")
        watched_scope = str(watch.get("owner_scope") or "unknown")
        if watched_scope == "mine":
            return task.get("owner_scope") == "mine"
        if watched_scope != "unknown":
            return False
        # Some direct-SSH collectors cannot expose process ownership. Those
        # tasks may still be watched explicitly by their exact, user-selected
        # identity; they must never become part of automatic owner alerts.
        return all(
            str(watch.get(key) or "") == str(task.get(key) or "")
            for key in ("task_key", "task_kind", "task_id")
        )

    @staticmethod
    def _task_watch_for_task(
        watched: dict[tuple[str, str], dict[str, str]],
        server_id: str,
        task: dict[str, str],
    ) -> dict[str, str] | None:
        exact = watched.get((server_id, task["task_key"]))
        if exact is not None:
            return exact
        # v0.8.3 stored Slurm watches before submission time became part of the
        # task generation. Preserve those current-account watches while every
        # new watch uses the stable submitted-at identity.
        if task.get("task_kind") == "slurm":
            return watched.get((server_id, f"slurm:{task['task_id']}"))
        return None

    def _attach_notification_state(self, snapshot: dict[str, Any]) -> None:
        with self._task_alert_state_lock:
            unread = sum(
                1
                for event in self._notification_events
                if int(event.get("sequence") or 0) > self._notification_read_sequence
            )
            events = [dict(event) for event in self._notification_events[-50:]]
            snapshot["notifications"] = {
                "unread_count": unread,
                "latest_sequence": self._notification_sequence,
                "read_sequence": self._notification_read_sequence,
                "events": events,
            }
            task_events = [event for event in events if event.get("kind") == "task_completed"]
            snapshot["task_completion_alerts"] = {
                "unread_count": sum(
                    1
                    for event in task_events
                    if int(event.get("sequence") or 0) > self._notification_read_sequence
                ),
                "latest_sequence": self._notification_sequence,
                "events": task_events[-20:],
            }

    @staticmethod
    def _task_completion_evidence(server: dict[str, Any], task: dict[str, str]) -> dict[str, str]:
        if task.get("task_kind") != "slurm":
            return {}
        for recent in (server.get("tasks") or {}).get("recent") or []:
            if not isinstance(recent, dict) or str(recent.get("job_id") or "") != task.get("task_id"):
                continue
            evidence: dict[str, str] = {}
            state = str(recent.get("state") or "").strip()
            ended_at = str(recent.get("ended_at") or "").strip()
            if state:
                evidence["terminal_state"] = state
            if ended_at:
                evidence["completed_at"] = ended_at
            return evidence
        return {}

    def _remove_completed_task_watches(
        self,
        completed_watch_keys: set[tuple[str, str]],
    ) -> dict[str, Any] | None:
        if not completed_watch_keys:
            return None
        with self._profile_mutation_lock:
            current_profile = self.profile
            retained = tuple(
                watch
                for watch in current_profile.task_completion_watches
                if (watch["server_id"], watch["task_key"]) not in completed_watch_keys
            )
            if retained == current_profile.task_completion_watches:
                return None
            result = self._persist_local_preferences(
                replace(current_profile, task_completion_watches=retained),
                expected_profile=current_profile,
            )
        if not result.get("ok"):
            logging.getLogger("vram_radar").warning(
                "could not remove completed task watches: %s",
                result.get("code") or "profile_save_failed",
            )
            return None
        profile = result.get("profile")
        return profile if isinstance(profile, dict) else None

    def _evaluate_task_completion_alerts(self, snapshot: dict[str, Any]) -> None:
        if not isinstance(snapshot, dict):
            return
        with self._profile_mutation_lock:
            profile = self.profile
        monitoring = snapshot.get("monitoring") or {}
        if monitoring.get("paused") is True or monitoring.get("in_flight") is True:
            self._attach_notification_state(snapshot)
            return
        watched = {
            (watch["server_id"], watch["task_key"]): watch
            for watch in profile.task_completion_watches
        }
        completed: list[dict[str, str]] = []
        completed_watch_keys: set[tuple[str, str]] = set()
        events: list[dict[str, Any]] = []
        state_changed = False
        with self._task_alert_state_lock:
            for server in snapshot.get("servers") or []:
                if not isinstance(server, dict):
                    continue
                connection = server.get("connection") or {}
                if connection.get("state") != "online" or connection.get("data_origin") not in {None, "live"}:
                    continue
                server_id = str(server.get("server_id") or "")
                previous = self._task_alert_active.get(server_id)
                all_current = self._active_tasks(server)
                processes = server.get("processes")
                process_sample_supported = (
                    isinstance(processes, dict) and processes.get("supported") is True
                )
                process_sample_marker = str(connection.get("last_success_at") or "").strip()
                if not process_sample_marker:
                    revision = monitoring.get("revision")
                    if isinstance(revision, int) and not isinstance(revision, bool):
                        process_sample_marker = f"revision:{revision}"
                local_sample_supported = (
                    isinstance(processes, dict) and processes.get("local_processes_complete") is True
                )
                local_identities = (processes or {}).get("local_process_identities") or {}
                if previous:
                    for task_key, task in previous.items():
                        kind = task.get("task_kind")
                        if kind not in {"process", "local_process"}:
                            continue
                        missing_key = (server_id, task_key)
                        supported = process_sample_supported if kind == "process" else local_sample_supported
                        if kind == "local_process" and task["task_id"] in local_identities:
                            identity = local_identities[task["task_id"]]
                            if identity is None or task_key == f"local_process:{task['task_id']}:{identity}":
                                # Closing a GPU descriptor is not process exit.
                                # An unreadable stat is unknown, not absence.
                                all_current.setdefault(task_key, task)
                        if not supported:
                            all_current.setdefault(task_key, task)
                            if kind == "local_process":
                                self._task_alert_process_missing_once.pop(missing_key, None)
                            continue
                        if task_key in all_current:
                            self._task_alert_process_missing_once.pop(missing_key, None)
                            continue
                        previous_missing_marker = self._task_alert_process_missing_once.get(missing_key)
                        if (
                            not process_sample_marker
                            or previous_missing_marker is None
                            or previous_missing_marker == process_sample_marker
                        ):
                            # Re-reading a snapshot is not another absence.
                            if process_sample_marker:
                                self._task_alert_process_missing_once[missing_key] = process_sample_marker
                            all_current[task_key] = task
                        else:
                            self._task_alert_process_missing_once.pop(missing_key, None)
                current = {
                    task_key: task
                    for task_key, task in all_current.items()
                    if (
                        (profile.task_completion_alert_enabled and task.get("owner_scope") == "mine"
                         and task.get("task_kind") != "local_process")
                        or self._task_watch_matches(
                            self._task_watch_for_task(watched, server_id, task), task
                        )
                    )
                }
                self._task_alert_active[server_id] = current
                # Absence markers of tasks that are no longer tracked (filter
                # changed, server removed) were kept forever.
                prune_missing_markers(self._task_alert_process_missing_once, server_id, current)
                if previous != current:
                    state_changed = True
                if previous is None:
                    continue
                for task_key, task in previous.items():
                    current_task = current.get(task_key)
                    if current_task is not None and not self._task_generation_changed(task, current_task):
                        continue
                    matching_watch = self._task_watch_for_task(watched, server_id, task)
                    explicitly_watched = self._task_watch_matches(matching_watch, task)
                    if not explicitly_watched and not (
                        profile.task_completion_alert_enabled and task.get("owner_scope") == "mine"
                        and task.get("task_kind") != "local_process"
                    ):
                        continue
                    evidence = self._task_completion_evidence(server, task)
                    completed_at = evidence.get("completed_at") or datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
                    english = profile.ui_language == "en"
                    title = "Task completed" if english else "任务已完成"
                    message = f"{task['label']} finished." if english else f"{task['label']} 已结束。"
                    events.append({
                        **task,
                        **evidence,
                        "kind": "task_completed",
                        "title": title,
                        "message": message,
                        "completed_at": completed_at,
                        "watched": explicitly_watched,
                        "language": profile.ui_language,
                        "native_delivery": "pending",
                    })
                    completed.append(task)
                    if explicitly_watched and matching_watch is not None:
                        completed_watch_keys.add((
                            matching_watch["server_id"],
                            matching_watch["task_key"],
                        ))
                retained_missing = {
                    (server_id, task_key)
                    for task_key, task in current.items()
                    if task.get("task_kind") in {"process", "local_process"}
                }
                self._task_alert_process_missing_once = {
                    key: sample_marker
                    for key, sample_marker in self._task_alert_process_missing_once.items()
                    if key[0] != server_id or key in retained_missing
                }
        profile_update = self._remove_completed_task_watches(completed_watch_keys)
        if profile_update is not None:
            snapshot["profile_update"] = profile_update
        created = self._record_notifications(events)
        if state_changed and not events:
            self._persist_notification_state()
        if not completed:
            self._attach_notification_state(snapshot)
            return
        english = profile.ui_language == "en"
        names = (", " if english else "、").join(task["label"] for task in completed[:3])
        remaining = len(completed) - 3
        if remaining > 0:
            names += f" and {remaining} more" if english else f" 等 {len(completed)} 个任务"
        title = "Task completed" if english else "任务已完成"
        message = (
            f"{names} finished." if english else f"{names} 已结束。"
        )
        self._deliver_notifications(created, title=title, message=message)
        self._attach_notification_state(snapshot)

    def mark_notifications_read(self) -> dict[str, Any]:
        with self._task_alert_state_lock:
            self._notification_read_sequence = self._notification_sequence
        self._persist_notification_state()
        return {"ok": True, "unread_count": 0}

    def clear_notifications(self) -> dict[str, Any]:
        """Clear notification history while preserving lifecycle baselines."""

        with self._task_alert_state_lock:
            self._notification_events.clear()
            latest_sequence = self._notification_sequence
            self._notification_read_sequence = latest_sequence
        self._persist_notification_state()
        return {
            "ok": True,
            "unread_count": 0,
            "event_count": 0,
            "latest_sequence": latest_sequence,
        }

    def mark_task_completion_alerts_read(self) -> dict[str, Any]:
        """Compatibility bridge for v0.8.3 web assets."""

        return self.mark_notifications_read()

    def set_task_completion_watch(
        self,
        server_id: str,
        task_key: str,
        task_kind: str,
        task_id: str,
        label: str,
        watched: bool,
        owner: str = "",
        owner_scope: str = "unknown",
    ) -> dict[str, Any]:
        base_profile = self.profile
        try:
            watch = normalize_task_completion_watch(
                {
                    "server_id": server_id,
                    "task_key": task_key,
                    "task_kind": task_kind,
                    "task_id": task_id,
                    "label": label,
                    "owner": owner,
                    "owner_scope": owner_scope,
                }
            )
            if not isinstance(watched, bool):
                raise ConfigError("watched must be true or false")
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_task_watch"}
        retained = [
            dict(item)
            for item in base_profile.task_completion_watches
            if (item["server_id"], item["task_key"])
            != (watch["server_id"], watch["task_key"])
        ]
        if watched:
            retained.append(watch)
        if len(retained) > MAX_TASK_COMPLETION_WATCHES:
            return {
                "ok": False,
                "error": f"最多可单独关注 {MAX_TASK_COMPLETION_WATCHES} 个任务",
                "code": "task_watch_limit",
            }
        result = self._persist_local_preferences(
            replace(base_profile, task_completion_watches=tuple(retained)),
            expected_profile=base_profile,
        )
        if result.get("ok"):
            if watched and watch["task_kind"] == "local_process":
                # Seed the exact generation selected in the displayed snapshot,
                # including a process that exits before the next refresh.
                with self._task_alert_state_lock:
                    self._task_alert_active.setdefault(watch["server_id"], {}).setdefault(
                        watch["task_key"], {**watch, "fingerprint": watch["task_key"].rsplit(":", 1)[1]},
                    )
                self._persist_notification_state()
            self._evaluate_task_completion_alerts(self.service.snapshot())
        return result

    def clear_task_completion_watches(self) -> dict[str, Any]:
        base_profile = self.profile
        result = self._persist_local_preferences(
            replace(base_profile, task_completion_watches=()),
            expected_profile=base_profile,
        )
        if result.get("ok"):
            self._evaluate_task_completion_alerts(self.service.snapshot())
        return result

    @staticmethod
    def _favorite_alert_policy(profile: Profile) -> tuple[bool, float, tuple[str, ...], tuple[tuple[str, int], ...]]:
        return (
            profile.favorite_alert_enabled,
            profile.favorite_alert_min_memory_gib,
            profile.favorite_server_ids,
            tuple((entry["server_id"], int(entry["gpu_index"])) for entry in profile.favorite_gpus),
        )

    def _reset_favorite_alerts_if_changed(
        self,
        old_profile: Profile,
        new_profile: Profile,
    ) -> None:
        if self._favorite_alert_policy(old_profile) == self._favorite_alert_policy(new_profile):
            return
        with self._favorite_alert_state_lock:
            self._favorite_alert_active_ids.clear()
        self._persist_notification_state()

    @staticmethod
    def _favorite_alert_copy(
        matches: list[dict[str, Any]],
        *,
        language: str,
        minimum_memory_gib: float,
    ) -> tuple[str, str]:
        english = language == "en"
        scopes = {str(match.get("match_scope") or "server") for match in matches}
        if scopes == {"server"}:
            title = "A favorited server has free GPUs" if english else "收藏的服务器有空闲 GPU"
        elif scopes == {"gpu"}:
            title = "A favorited GPU is free" if english else "收藏的 GPU 已空闲"
        else:
            title = "Favorited resources are free" if english else "收藏的资源已空闲"

        rows: list[str] = []
        for match in matches[:3]:
            name = str(match.get("display_name") or match.get("server_id") or "GPU")
            idle_units = max(0, int(match.get("idle_units") or 0))
            available = max(0.0, float(match.get("available_memory_gib") or 0))
            available_text = f"{available:.2f}".rstrip("0").rstrip(".")
            scope = str(match.get("match_scope") or "server")
            indices = [str(index) for index in (match.get("matched_gpu_indices") or [])]
            if scope == "gpu":
                index_text = (", ".join(indices) if english else "、".join(indices)) or "?"
                if english:
                    verb = "is" if len(indices) == 1 else "are"
                    rows.append(
                        f"{name}: favorited GPU {index_text} {verb} free, "
                        f"up to {available_text} GiB available"
                    )
                else:
                    rows.append(
                        f"{name}：收藏的 GPU {index_text} 已空闲，最多可用 {available_text} GiB"
                    )
            elif idle_units:
                if english:
                    unit = "GPU" if idle_units == 1 else "GPUs"
                    rows.append(
                        f"{name}: {idle_units} {unit} free, up to {available_text} GiB available"
                    )
                else:
                    rows.append(
                        f"{name}：有 {idle_units} 张卡空闲，最多可用 {available_text} GiB"
                    )
            else:
                threshold_text = f"{minimum_memory_gib:.2f}".rstrip("0").rstrip(".")
                if english:
                    rows.append(f"{name}: free VRAM reached {threshold_text} GiB")
                else:
                    rows.append(f"{name}：有 GPU 空闲显存已达到 {threshold_text} GiB")
        remaining = len(matches) - len(rows)
        if remaining > 0:
            rows.append(
                f"Plus {remaining} more that also qualify"
                if english
                else f"另外还有 {remaining} 处也符合条件"
            )
        return (
            title,
            ("; ".join(rows) if english else "；".join(rows)),
        )

    def _evaluate_favorite_alerts(self, snapshot: dict[str, Any]) -> None:
        with self._profile_mutation_lock:
            profile = self.profile
        monitoring = snapshot.get("monitoring") or {}
        if not profile.favorite_alert_enabled or monitoring.get("paused") is True:
            changed = False
            with self._favorite_alert_state_lock:
                changed = bool(self._favorite_alert_active_ids)
                self._favorite_alert_active_ids.clear()
            if changed:
                self._persist_notification_state()
            return
        matches = favorite_resource_matches(
            snapshot,
            profile.favorite_server_ids,
            profile.favorite_alert_min_memory_gib,
            profile.favorite_gpus,
        )
        current_ids = {str(match["server_id"]) for match in matches}
        with self._favorite_alert_state_lock:
            newly_available = [
                match
                for match in matches
                if str(match["server_id"]) not in self._favorite_alert_active_ids
            ]
            changed = current_ids != self._favorite_alert_active_ids
            self._favorite_alert_active_ids = current_ids
        if not newly_available:
            if changed:
                self._persist_notification_state()
            return
        title, message = self._favorite_alert_copy(
            newly_available,
            language=profile.ui_language,
            minimum_memory_gib=profile.favorite_alert_min_memory_gib,
        )
        primary = newly_available[0]
        created = self._record_notifications([{
            "kind": "favorite_gpu_available",
            "title": title,
            "message": message,
            "language": profile.ui_language,
            "native_delivery": "pending",
            "server_id": str(primary.get("server_id") or ""),
            "display_name": str(primary.get("display_name") or ""),
            "match_scope": str(primary.get("match_scope") or "server"),
            "matched_gpu_indices": list(primary.get("matched_gpu_indices") or []),
        }])
        self._deliver_notifications(created, title=title, message=message)

    def _monitor_background_refresh_for_favorite_alerts(self) -> None:
        with self._favorite_alert_state_lock:
            if self._favorite_alert_monitor_running:
                return
            self._favorite_alert_monitor_running = True

        def monitor() -> None:
            try:
                deadline = time.monotonic() + 3_600
                while time.monotonic() < deadline:
                    snapshot = self.service.snapshot()
                    if not isinstance(snapshot, dict):
                        return
                    if not snapshot.get("monitoring", {}).get("in_flight"):
                        self._evaluate_favorite_alerts(snapshot)
                        self._evaluate_task_completion_alerts(snapshot)
                        return
                    time.sleep(0.25)
            finally:
                with self._favorite_alert_state_lock:
                    self._favorite_alert_monitor_running = False

        threading.Thread(
            target=monitor,
            name="vram-radar-favorite-alert",
            daemon=True,
        ).start()

    def bind_tray_controller(
        self,
        controller: WindowsTrayController | None,
    ) -> None:
        """Refresh native menu labels after a saved interface-language change."""

        self._tray_controller = controller

    def set_monitoring_paused(self, paused: bool) -> dict[str, Any]:
        if not isinstance(paused, bool):
            return {
                "ok": False,
                "error": "监控暂停状态必须是布尔值",
                "code": "invalid_monitoring_state",
            }
        snapshot = self.service.pause() if paused else self.service.resume()
        return {"ok": True, **snapshot}

    def recommend_resources(
        self,
        criteria: dict[str, Any] | int | None = None,
        min_memory_gib: float = 0,
        gpu_type: str = "",
        partition: str = "",
        same_node: bool = True,
        limit: int = 10,
    ) -> dict[str, Any]:
        try:
            if isinstance(criteria, dict):
                options = criteria
                gpu_count = options.get("gpu_count", 1)
                min_memory_gib = options.get("min_memory_gib", 0)
                gpu_type = options.get("gpu_type", "")
                partition = options.get("partition", "")
                same_node = options.get("same_node", True)
                limit = options.get("limit", 10)
            else:
                gpu_count = 1 if criteria is None else criteria
            return self.service.recommend_many(
                gpu_count=gpu_count,
                min_memory_gib=min_memory_gib,
                gpu_type=gpu_type,
                partition=partition,
                same_node=same_node,
                limit=limit,
            )
        except (TypeError, ValueError) as exc:
            return {
                "ok": False,
                "recommendation_only": True,
                "reason": str(exc),
                "candidates": [],
            }

    def get_cluster_nodes(
        self,
        server_id: str,
        cursor: int | dict[str, Any] = 0,
        limit: int = 100,
        query: str = "",
        gpu_type: str = "",
        partition: str = "",
        only_available: bool = False,
        only_issues: bool = False,
        revision: int | None = None,
    ) -> dict[str, Any]:
        try:
            if isinstance(cursor, dict):
                options = cursor
                cursor = options.get("cursor", options.get("offset", 0))
                limit = options.get("limit", 100)
                query = options.get("query", "")
                gpu_type = options.get("gpu_type", "")
                partition = options.get("partition", "")
                only_available = options.get("only_available", False)
                only_issues = options.get("only_issues", options.get("issues_only", False))
                revision = options.get("revision")
            return self.service.get_cluster_nodes(
                server_id,
                cursor=cursor,
                limit=limit,
                query=query,
                gpu_type=gpu_type,
                partition=partition,
                only_available=only_available,
                only_issues=only_issues,
                revision=revision,
            )
        except (TypeError, ValueError) as exc:
            return {
                "ok": False,
                "code": "invalid_cluster_query",
                "error": str(exc),
                "server_id": str(server_id),
                "nodes": [],
            }

    def show_notification(
        self,
        title: object,
        message: object,
        category: object = "resource_available",
    ) -> dict[str, Any]:
        try:
            normalized_title = require_bounded_text(
                title,
                "notification title",
                maximum_bytes=256,
            )
            normalized_message = require_bounded_text(
                message,
                "notification message",
                maximum_bytes=2_048,
            )
            normalized_category = require_bounded_text(
                category,
                "notification category",
                maximum_bytes=64,
            )
            if normalized_category not in {
                "resource_available", "favorite_gpu_available", "general"
            }:
                raise ConfigError("notification category is unsupported")
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_notification"}
        created = self._record_notifications([{
            "kind": normalized_category,
            "title": normalized_title,
            "message": normalized_message,
            "language": self.profile.ui_language,
            "native_delivery": "pending",
        }])
        shown = self._deliver_notifications(
            created,
            title=normalized_title,
            message=normalized_message,
        )
        return {
            "ok": True,
            "shown": shown,
            "queued": not shown,
        }

    def inspect_account_directory(
        self,
        server_id: str,
        root_path: str | None = None,
        force: bool = False,
    ) -> dict[str, Any]:
        if not isinstance(server_id, str) or not server_id.strip():
            return {"ok": False, "error": "缺少服务器标识", "code": "server_not_found"}
        if not isinstance(force, bool):
            return {"ok": False, "error": "刷新目录参数必须是布尔值", "code": "invalid_directory"}
        try:
            selected_root = (
                None
                if root_path is None
                else require_optional_remote_directory(root_path, "展开目录")
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_directory"}
        if selected_root == "":
            return {"ok": False, "error": "展开目录不能为空", "code": "invalid_directory"}
        return self.service.inspect_account_directory(
            server_id.strip(),
            selected_root,
            force=force,
        )

    def set_default_directory(self, server_id: str, root_path: str) -> dict[str, Any]:
        if not isinstance(server_id, str) or not server_id.strip():
            return {"ok": False, "error": "缺少服务器标识", "code": "server_not_found"}
        server_id = server_id.strip()
        base_profile = self.profile
        server = next((item for item in base_profile.servers if item.id == server_id), None)
        if server is None:
            return {"ok": False, "error": "找不到这台服务器", "code": "server_not_found"}
        try:
            selected_root = require_optional_remote_directory(root_path, "默认展开目录")
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_directory"}

        account = None
        canonical_root = ""
        if selected_root:
            # Pinning is an explicit persistent action: require a fresh full
            # tree response instead of accepting a compact `unchanged`
            # freshness acknowledgment that intentionally omits `account`.
            inspected = self.service.inspect_account_directory(
                server_id,
                selected_root,
                force=True,
            )
            if not inspected.get("ok"):
                return inspected
            account = inspected.get("account")
            tree = account.get("directory_tree", {}) if isinstance(account, dict) else {}
            if not tree.get("supported") or not isinstance(tree.get("root"), str):
                return {
                    "ok": False,
                    "error": tree.get("warning") or "无法读取这个目录",
                    "code": "directory_unavailable",
                }
            canonical_root = require_optional_remote_directory(tree["root"], "默认展开目录")

        updated_servers = tuple(
            replace(item, default_work_directory=canonical_root) if item.id == server_id else item
            for item in base_profile.servers
        )
        updated_profile = replace(base_profile, servers=updated_servers)
        result = self._persist_local_preferences(
            updated_profile,
            replace_service=True,
            expected_profile=base_profile,
        )
        if result.get("ok"):
            result["account"] = account
        return result

    def set_navigator_side(self, side: str) -> dict[str, Any]:
        if not isinstance(side, str) or side.strip().lower() not in {"left", "right"}:
            return {
                "ok": False,
                "error": "服务器目录位置只能是左侧或右侧",
                "code": "invalid_navigator_side",
            }
        base_profile = self.profile
        updated_profile = replace(base_profile, navigator_side=side.strip().lower())
        return self._persist_local_preferences(updated_profile, expected_profile=base_profile)

    def set_navigator_size(self, width: int, height: int) -> dict[str, Any]:
        with self._profile_mutation_lock:
            try:
                raw = self.profile.to_dict()
                raw.update(navigator_width=width, navigator_height=height)
                updated = Profile.from_dict(raw)
            except ConfigError:
                return {"ok": False, "code": "invalid_navigator_size", "error": "侧栏尺寸无效"}
            return self._persist_local_preferences(updated)

    def set_close_behavior(self, behavior: str) -> dict[str, Any]:
        if not isinstance(behavior, str) or behavior.strip().lower() not in {"tray", "exit"}:
            return {
                "ok": False,
                "error": "关闭窗口时只能选择收起到通知区域或退出",
                "code": "invalid_close_behavior",
            }
        base_profile = self.profile
        return self._persist_local_preferences(
            replace(base_profile, close_behavior=behavior.strip().lower()),
            expected_profile=base_profile,
        )

    def set_server_enabled(self, server_id: str, enabled: bool) -> dict[str, Any]:
        try:
            normalized_id = require_id(
                server_id.strip() if isinstance(server_id, str) else server_id,
                "server id",
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_server_id"}
        if not isinstance(enabled, bool):
            return {
                "ok": False,
                "error": "服务器启用状态必须是布尔值",
                "code": "invalid_enabled_state",
            }
        base_profile = self.profile
        if not any(server.id == normalized_id for server in base_profile.servers):
            return {"ok": False, "error": "找不到这台服务器", "code": "server_not_found"}
        updated_servers = tuple(
            replace(server, enabled=enabled) if server.id == normalized_id else server
            for server in base_profile.servers
        )
        return self._persist_local_preferences(
            replace(base_profile, servers=updated_servers),
            replace_service=True,
            expected_profile=base_profile,
        )

    def set_favorite_server(self, server_id: str, favorite: bool) -> dict[str, Any]:
        try:
            normalized_id = require_id(
                server_id.strip() if isinstance(server_id, str) else server_id,
                "favorite server id",
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_server_id"}
        if not isinstance(favorite, bool):
            return {
                "ok": False,
                "error": "收藏状态必须是布尔值",
                "code": "invalid_favorite_state",
            }
        base_profile = self.profile
        favorites = list(base_profile.favorite_server_ids)
        if favorite and normalized_id not in favorites:
            if len(favorites) >= MAX_FAVORITE_SERVER_IDS:
                return {
                    "ok": False,
                    "error": "收藏服务器数量已达到上限",
                    "code": "favorite_limit_reached",
                }
            favorites.append(normalized_id)
        elif not favorite:
            favorites = [candidate for candidate in favorites if candidate != normalized_id]
        return self._persist_local_preferences(
            replace(base_profile, favorite_server_ids=tuple(favorites)),
            expected_profile=base_profile,
        )

    def set_pinned_server(self, server_id: str, pinned: bool) -> dict[str, Any]:
        try:
            normalized_id = require_id(
                server_id.strip() if isinstance(server_id, str) else server_id,
                "pinned server id",
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_server_id"}
        if not isinstance(pinned, bool):
            return {
                "ok": False,
                "error": "置顶状态必须是布尔值",
                "code": "invalid_pinned_state",
            }
        base_profile = self.profile
        pins = list(base_profile.pinned_server_ids)
        if pinned and normalized_id not in pins:
            if len(pins) >= MAX_PINNED_SERVER_IDS:
                return {
                    "ok": False,
                    "error": "置顶服务器数量已达到上限",
                    "code": "pinned_limit_reached",
                }
            pins.append(normalized_id)
        elif not pinned:
            pins = [candidate for candidate in pins if candidate != normalized_id]
        return self._persist_local_preferences(
            replace(base_profile, pinned_server_ids=tuple(pins)),
            expected_profile=base_profile,
        )

    def set_favorite_gpu(self, server_id: str, gpu_index: Any, favorite: bool) -> dict[str, Any]:
        try:
            entry = normalize_favorite_gpu(
                {
                    "server_id": server_id.strip() if isinstance(server_id, str) else server_id,
                    "gpu_index": gpu_index,
                }
            )
        except ConfigError as exc:
            message = str(exc)
            code = "invalid_gpu_index" if "index" in message else "invalid_server_id"
            return {"ok": False, "error": message, "code": code}
        if not isinstance(favorite, bool):
            return {
                "ok": False,
                "error": "收藏状态必须是布尔值",
                "code": "invalid_favorite_state",
            }
        base_profile = self.profile
        favorites = [dict(item) for item in base_profile.favorite_gpus]
        key = (entry["server_id"], entry["gpu_index"])
        existing_keys = {(item["server_id"], item["gpu_index"]) for item in favorites}
        if favorite and key not in existing_keys:
            if len(favorites) >= MAX_FAVORITE_GPUS:
                return {
                    "ok": False,
                    "error": "收藏 GPU 数量已达到上限",
                    "code": "favorite_limit_reached",
                }
            favorites.append(entry)
        elif not favorite:
            favorites = [
                item
                for item in favorites
                if (item["server_id"], item["gpu_index"]) != key
            ]
        return self._persist_local_preferences(
            replace(base_profile, favorite_gpus=tuple(favorites)),
            expected_profile=base_profile,
        )

    @staticmethod
    def _saved_view_id(name: str) -> str:
        return f"view-{hashlib.sha256(name.casefold().encode('utf-8')).hexdigest()[:16]}"

    def save_saved_view(
        self,
        name: object,
        criteria: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        base_profile = self.profile
        try:
            if isinstance(name, dict) and criteria is None:
                candidate = copy.deepcopy(name)
                requested_name = candidate.get("name")
            else:
                if criteria is not None and not isinstance(criteria, dict):
                    raise ConfigError("saved view criteria must be a table")
                candidate = copy.deepcopy(criteria or {})
                requested_name = name
                candidate["name"] = name
            normalized_name = require_bounded_text(
                requested_name,
                "saved view name",
                maximum_bytes=128,
            )
            existing_by_name = next(
                (
                    view
                    for view in base_profile.saved_views
                    if str(view.get("name", "")).casefold() == normalized_name.casefold()
                ),
                None,
            )
            candidate["name"] = normalized_name
            candidate.setdefault(
                "id",
                existing_by_name["id"] if existing_by_name else self._saved_view_id(normalized_name),
            )
            saved_view = normalize_saved_view(candidate)
            views = [dict(view) for view in base_profile.saved_views]
            replacement_index = next(
                (index for index, view in enumerate(views) if view["id"] == saved_view["id"]),
                None,
            )
            if replacement_index is None:
                views.append(saved_view)
            else:
                views[replacement_index] = saved_view
            # Re-enter the Profile parser so list bounds and ID uniqueness stay
            # owned by the persistent profile schema.
            updated_profile = Profile.from_dict(
                {**base_profile.to_dict(), "saved_views": views},
                expected_id=base_profile.id,
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_saved_view"}
        result = self._persist_local_preferences(updated_profile, expected_profile=base_profile)
        if result.get("ok"):
            result["saved_view"] = saved_view
        return result

    def delete_saved_view(self, name_or_id: str) -> dict[str, Any]:
        base_profile = self.profile
        try:
            target = require_bounded_text(
                name_or_id,
                "saved view name or id",
                maximum_bytes=128,
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_saved_view"}
        retained = tuple(
            dict(view)
            for view in base_profile.saved_views
            if view["id"] != target and str(view["name"]).casefold() != target.casefold()
        )
        if len(retained) == len(base_profile.saved_views):
            return {"ok": False, "error": "找不到这个保存视图", "code": "saved_view_not_found"}
        return self._persist_local_preferences(
            replace(base_profile, saved_views=retained),
            expected_profile=base_profile,
        )

    def test_connection(self, server_id: str) -> dict[str, Any]:
        try:
            normalized_id = require_id(
                server_id.strip() if isinstance(server_id, str) else server_id,
                "server id",
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_server_id", "stages": []}
        server = next((item for item in self.profile.servers if item.id == normalized_id), None)
        if server is None:
            return {"ok": False, "error": "找不到这台服务器", "code": "server_not_found", "stages": []}
        stages = [
            {
                "id": "configuration",
                "label": "本地配置",
                "state": "passed",
                "message": "已读取服务器配置",
            }
        ]
        if not server.enabled:
            stages.append(
                {
                    "id": "connection",
                    "label": "SSH 连接",
                    "state": "blocked",
                    "message": "这台服务器已暂停监控",
                }
            )
            return {
                "ok": False,
                "server_id": normalized_id,
                "code": "server_disabled",
                "error": "这台服务器已暂停监控，请先恢复监控",
                "stages": stages,
            }
        try:
            # The exact monitoring collector is the validation boundary. Its
            # result is committed to the same runtime state shown on the main
            # dashboard, so a successful test cannot leave a stale error card.
            payload = self.service.probe_server(normalized_id)
        except ConnectorFailure as exc:
            collection_failure = server.backend != "local" and exc.code in {
                "command_missing",
                "parse_failed",
                "config_invalid",
                "gpu_inventory_empty",
                "remote_permission_denied",
                "remote_command_failed",
                "response_too_large",
                "node_list_too_large",
                "interactive_gateway_required",
                "remote_shell_incompatible",
            } or exc.code.startswith("slurm_")
            if collection_failure and server.auto_detect_backend:
                detected_backend = (
                    "slurm_ssh" if server.backend == "direct_ssh" else "direct_ssh"
                )
                try:
                    payload = self.service.probe_server_backend(
                        normalized_id,
                        detected_backend,
                    )
                except ConnectorFailure:
                    payload = None
                if payload is not None:
                    updated_servers = tuple(
                        replace(item, backend=detected_backend, auto_detect_backend=False)
                        if item.id == normalized_id
                        else item
                        for item in self.profile.servers
                    )
                    persisted = self._persist_local_preferences(
                        replace(self.profile, servers=updated_servers),
                        replace_service=True,
                        expected_profile=self.profile,
                    )
                    if not persisted.get("ok"):
                        return {
                            "ok": False,
                            "server_id": normalized_id,
                            "code": persisted.get("code", "profile_save_failed"),
                            "error": persisted.get("error", "已识别连接类型，但保存失败"),
                            "stages": stages,
                        }
                    stages.extend(
                        [
                            {
                                "id": "connection",
                                "label": "SSH 连接",
                                "state": "passed",
                                "message": "SSH 连接和身份验证成功",
                            },
                            {
                                "id": "detection",
                                "label": "连接类型",
                                "state": "passed",
                                "message": (
                                    "已自动识别为 Slurm"
                                    if detected_backend == "slurm_ssh"
                                    else "已自动识别为 SSH 直连"
                                ),
                            },
                            {
                                "id": "collection",
                                "label": "资源读取",
                                "state": "passed",
                                "message": "GPU 或调度信息读取成功",
                            },
                        ]
                    )
                    return {
                        "ok": True,
                        "server_id": normalized_id,
                        "code": "connection_type_detected",
                        "message": "连接类型已自动识别并保存",
                        "detected_backend": detected_backend,
                        "profile": persisted.get("profile"),
                        "stages": stages,
                    }
            if collection_failure:
                stages.append(
                    {
                        "id": "connection",
                        "label": "SSH 连接",
                        "state": "passed",
                        "message": "SSH 连接和身份验证成功",
                    }
                )
            stages.append(
                {
                    "id": "collection" if collection_failure else "connection",
                    "label": "云任务" if server.backend == "sensecore_acp" else ("本地 GPU" if server.backend == "local" else ("资源读取" if collection_failure else "SSH 连接")),
                    "state": "failed",
                    "message": str(exc),
                }
            )
            return {
                "ok": False,
                "server_id": normalized_id,
                "code": exc.code,
                "error": str(exc),
                "retryable": exc.retryable,
                "stages": stages,
            }
        except Exception:
            logging.getLogger("vram_radar").exception(
                "unexpected connection-test failure for %s", normalized_id
            )
            stages.append(
                {
                    "id": "connection",
                    "label": "SSH 连接",
                    "state": "failed",
                    "message": "连接测试发生未知错误",
                }
            )
            return {
                "ok": False,
                "server_id": normalized_id,
                "code": "unknown",
                "error": "连接测试发生未知错误",
                "retryable": True,
                "stages": stages,
            }
        persisted_profile: dict[str, Any] | None = None
        detected_backend = server.backend
        if server.auto_detect_backend:
            # Imported OpenSSH aliases start with the direct collector because
            # it is the least assumptive probe. A login node can still expose
            # nvidia-smi while being governed by Slurm, so a successful direct
            # probe is not enough to classify it: prefer the Slurm collector
            # when that exact collector also succeeds.
            if server.backend == "direct_ssh":
                try:
                    slurm_payload = self.service.probe_server_backend(
                        normalized_id,
                        "slurm_ssh",
                    )
                except ConnectorFailure:
                    slurm_payload = None
                if isinstance(slurm_payload, dict):
                    detected_backend = "slurm_ssh"
                    payload = slurm_payload
            updated_servers = tuple(
                replace(
                    item,
                    backend=detected_backend,
                    auto_detect_backend=False,
                )
                if item.id == normalized_id
                else item
                for item in self.profile.servers
            )
            persisted = self._persist_local_preferences(
                replace(self.profile, servers=updated_servers),
                replace_service=detected_backend != server.backend,
                expected_profile=self.profile,
            )
            if not persisted.get("ok"):
                return {
                    "ok": False,
                    "server_id": normalized_id,
                    "code": persisted.get("code", "profile_save_failed"),
                    "error": persisted.get("error", "已验证连接类型，但保存失败"),
                    "stages": stages,
                }
            persisted_profile = persisted.get("profile")
            stages.append(
                {
                    "id": "detection",
                    "label": "连接类型",
                    "state": "passed",
                    "message": (
                        "已自动识别为 Slurm"
                        if detected_backend == "slurm_ssh"
                        else "已自动识别为 SSH 直连"
                    ),
                }
            )
        stages.extend(
            [
                {
                    "id": "connection",
                    "label": "云任务" if server.backend == "sensecore_acp" else ("本地 GPU" if server.backend == "local" else "SSH 连接"),
                    "state": "passed",
                    "message": "云任务读取成功" if server.backend == "sensecore_acp" else ("本地 GPU 读取成功" if server.backend == "local" else "SSH 连接和身份验证成功"),
                },
                {
                    "id": "collection",
                    "label": "资源读取",
                    "state": "passed",
                    "message": "GPU 或调度信息读取成功",
                },
            ]
        )
        return {
            "ok": True,
            "server_id": normalized_id,
            "code": "connection_ok",
            "message": "连接测试成功",
            "profile": persisted_profile,
            "summary": {
                "backend": detected_backend,
                "total_gpus": None if server.backend == "sensecore_acp" else max(0, int(payload.get("total_gpus") or 0)),
            },
            "stages": stages,
        }

    def trust_host_key(self, server_id: str) -> dict[str, Any]:
        """Record one previously unknown Host Key, then run the real collector.

        The web UI must obtain an explicit confirmation before calling this
        method. ``accept-new`` is deliberately scoped to this single attempt:
        it never accepts a changed key, and all ordinary background refreshes
        continue to use the user's normal OpenSSH trust policy.
        """

        try:
            normalized_id = require_id(
                server_id.strip() if isinstance(server_id, str) else server_id,
                "server id",
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_server_id"}
        with self._profile_mutation_lock:
            server = next((item for item in self.profile.servers if item.id == normalized_id), None)
        if server is None:
            return {"ok": False, "error": "找不到这台服务器", "code": "server_not_found"}
        if server.backend == "sensecore_acp":
            return {"ok": False, "error": "云任务不使用 SSH", "code": "platform_ssh_unavailable"}
        if not server.enabled:
            return {
                "ok": False,
                "error": "这台服务器已暂停监控，请先恢复监控",
                "code": "server_disabled",
            }
        if not self._host_key_trust_lock.acquire(blocking=False):
            return {
                "ok": False,
                "error": "另一台服务器正在核验 Host Key，请稍后再试",
                "code": "host_key_trust_busy",
            }
        try:
            try:
                # The first bounded command lets OpenSSH write only an unknown
                # key to the configured known_hosts file. Authentication may
                # still fail after the key has been recorded; the monitored
                # probe below owns password fallback and the final result.
                run_remote(server, "true", accept_new_host_key=True)
            except ConnectorFailure as exc:
                if exc.code not in PASSWORD_FALLBACK_AUTH_CODES:
                    return {
                        "ok": False,
                        "server_id": normalized_id,
                        "code": exc.code,
                        "error": str(exc),
                        "retryable": exc.retryable,
                    }
            try:
                payload = self.service.probe_server(normalized_id)
            except ConnectorFailure as exc:
                return {
                    "ok": False,
                    "server_id": normalized_id,
                    "code": exc.code,
                    "error": str(exc),
                    "retryable": exc.retryable,
                    "host_key_recorded": exc.code != "host_key_untrusted",
                }
            return {
                "ok": True,
                "server_id": normalized_id,
                "code": "host_key_trusted",
                "message": "Host Key 已保存，服务器连接和资源读取成功",
                "summary": {
                    "backend": server.backend,
                    "total_gpus": max(0, int(payload.get("total_gpus") or 0)),
                },
            }
        finally:
            self._host_key_trust_lock.release()

    def _saved_server_password(self, server: Any) -> str:
        if not server.auth_ref:
            raise SshKeySetupError(
                "ssh_key_initial_auth_required",
                "当前 SSH Key 无法登录，且没有已保存的服务器密码；请先保存一次登录密码，或请管理员添加公钥",
            )
        getter = getattr(self.secret_store, "get", None)
        if getter is None:
            raise SshKeySetupError(
                "password_unavailable",
                "系统凭据存储不可用，无法完成首次公钥部署",
            )
        try:
            password = getter(server.auth_ref)
        except Exception as exc:
            raise SshKeySetupError(
                "password_unavailable",
                "无法从系统凭据存储读取服务器密码",
            ) from exc
        if not password:
            raise SshKeySetupError(
                "password_unavailable",
                "已保存的服务器密码不存在，请先在登录与高级设置中重新保存",
            )
        return password

    @staticmethod
    def _key_setup_stage(
        stage_id: str,
        label: str,
        state: str,
        message: str,
    ) -> dict[str, str]:
        return {"id": stage_id, "label": label, "state": state, "message": message}

    def configure_ssh_key(
        self,
        server_id: str,
        options: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        if not self._key_setup_lock.acquire(blocking=False):
            return {
                "ok": False,
                "code": "ssh_key_setup_busy",
                "error": "另一台服务器正在配置 SSH Key，请等待完成后再试",
                "stages": [],
            }
        if not self._profile_mutation_lock.acquire(blocking=False):
            self._key_setup_lock.release()
            return {
                "ok": False,
                "code": "profile_mutation_busy",
                "error": "另一项设置正在保存，请等待完成后再配置 SSH Key",
                "stages": [],
            }
        try:
            return self._configure_ssh_key(server_id, options)
        finally:
            self._profile_mutation_lock.release()
            self._key_setup_lock.release()

    def _configure_ssh_key(
        self,
        server_id: str,
        options: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Configure one server identity without ever returning key material."""

        stages: list[dict[str, str]] = []
        try:
            normalized_id = require_id(
                server_id.strip() if isinstance(server_id, str) else server_id,
                "server id",
            )
        except ConfigError as exc:
            return {"ok": False, "code": "invalid_server_id", "error": str(exc), "stages": stages}
        server = next((item for item in self.profile.servers if item.id == normalized_id), None)
        if server is None:
            return {
                "ok": False,
                "code": "server_not_found",
                "error": "找不到这台已保存的服务器",
                "stages": stages,
            }
        if server.backend == "sensecore_acp":
            return {"ok": False, "error": "云任务不使用 SSH", "code": "platform_ssh_unavailable", "stages": stages}
        if options is None:
            options = {}
        if not isinstance(options, dict):
            return {
                "ok": False,
                "code": "invalid_key_setup",
                "error": "SSH Key 配置参数无效",
                "stages": stages,
            }
        mode = str(options.get("mode") or "existing").strip().lower()
        prepared: PreparedSshKey | None = None
        try:
            if mode == "existing":
                prepared = prepare_existing_key(
                    options.get("private_key_path", ""),
                    options.get("public_key_path", ""),
                )
                local_message = "已核对本地私钥和公钥；私钥不会离开这台电脑"
            elif mode == "generate":
                prepared = prepare_generated_key(
                    self.paths.config / "ssh_keys",
                    self.profile.id,
                    normalized_id,
                )
                local_message = (
                    "已生成并保护 VRAM Radar 专用 Ed25519 密钥"
                    if prepared.generated
                    else "已安全复用此前生成的 VRAM Radar 专用密钥"
                )
            else:
                raise SshKeySetupError("invalid_key_setup_mode", "请选择使用现有密钥或生成专用密钥")
            stages.append(self._key_setup_stage("local_key", "本地密钥", "passed", local_message))
        except SshKeySetupError as exc:
            stages.append(self._key_setup_stage("local_key", "本地密钥", "failed", str(exc)))
            return {"ok": False, "code": exc.code, "error": str(exc), "stages": stages}
        except Exception:
            stages.append(
                self._key_setup_stage("local_key", "本地密钥", "failed", "处理本地 SSH Key 时发生未知错误")
            )
            return {
                "ok": False,
                "code": "ssh_key_local_failed",
                "error": "处理本地 SSH Key 时发生未知错误",
                "stages": stages,
            }

        key_input = (prepared.public_line + "\n").encode("ascii")
        deploy_auth: str | None = None
        remote_added = False

        def cleanup_generated_key(*, safe_to_remove: bool) -> tuple[bool, bool]:
            """Return (local_key_retained, cleanup_succeeded).

            Retaining a generated key is intentional while the remote result is
            uncertain. When deletion is safe and attempted before any remote
            append, the helper result is authoritative: an unlink failure must
            never be reported as completed cleanup.
            """

            if not prepared.generated:
                return False, True
            if not safe_to_remove:
                return True, True
            removed = bool(remove_generated_key(prepared))
            return not removed, removed

        try:
            try:
                install_output = run_remote(
                    server,
                    INSTALL_AUTHORIZED_KEY_SCRIPT,
                    stdin_data=key_input,
                )
            except ConnectorFailure as exc:
                if exc.code not in PASSWORD_FALLBACK_AUTH_CODES:
                    raise
                deploy_auth = self._saved_server_password(server)
                install_output = run_remote(
                    server,
                    INSTALL_AUTHORIZED_KEY_SCRIPT,
                    **{"password": deploy_auth},
                    stdin_data=key_input,
                )
            marker = next(
                (line for line in install_output.splitlines() if line.startswith("VRAM_RADAR_KEY_SETUP|")),
                "",
            )
            parts = marker.split("|")
            if (
                len(parts) != 5
                or parts[1] not in {"installed", "already_present"}
                or parts[2] not in {"0", "1"}
                or parts[3] not in {"0", "1"}
                or not re.fullmatch(r"[0-7]{3,4}", parts[4])
            ):
                raise SshKeySetupError(
                    "ssh_key_remote_protocol",
                    "服务器没有返回可验证的公钥安装结果，未更新本地配置",
                )
            remote_added = parts[1] == "installed"
            stages.append(
                self._key_setup_stage(
                    "public_key",
                    "部署公钥",
                    "passed",
                    "服务器已存在同一公钥，未重复写入"
                    if not remote_added
                    else "公钥已仅追加写入 authorized_keys，未替换现有内容；私钥未传输",
                )
            )
        except SshKeySetupError as exc:
            safe_to_remove_local = exc.code in {
                "ssh_key_initial_auth_required",
                "password_unavailable",
            }
            local_retained, cleanup_succeeded = cleanup_generated_key(
                safe_to_remove=safe_to_remove_local
            )
            recovery_required = not safe_to_remove_local or not cleanup_succeeded
            message = str(exc) + (
                "；本地专用密钥清理失败，密钥已保留，请在设置中重试或人工删除"
                if not cleanup_succeeded
                else "；服务器结果不确定，本地专用密钥已保留，便于重试或人工恢复"
                if local_retained and not safe_to_remove_local
                else ""
            )
            stages.append(self._key_setup_stage("public_key", "部署公钥", "failed", message))
            return {
                "ok": False,
                "code": exc.code if cleanup_succeeded else "ssh_key_local_cleanup_failed",
                "error": message,
                "stages": stages,
                "local_key_retained": local_retained,
                "recovery_required": recovery_required,
            }
        except ConnectorFailure as exc:
            safe_no_remote_change = exc.code in {
                "auth_failed",
                "dns_failed",
                "ssh_refused",
                "host_key_changed",
                "host_key_untrusted",
                "ssh_missing",
                "ssh_key_invalid",
                "ssh_key_remote_home_unsafe",
                "ssh_key_remote_permissions",
            }
            local_retained, cleanup_succeeded = cleanup_generated_key(
                safe_to_remove=safe_no_remote_change
            )
            recovery_required = not safe_no_remote_change or not cleanup_succeeded
            message = str(exc)
            if exc.code == "auth_failed" and not server.auth_ref:
                message = "无法使用当前 SSH 配置登录；请先保存一次服务器密码，或请管理员添加公钥"
            if not cleanup_succeeded:
                message += "；本地专用密钥清理失败，密钥已保留，请人工检查"
            elif local_retained:
                message += "；服务器结果不确定，本地专用密钥已保留，便于重试或人工恢复"
            stages.append(self._key_setup_stage("public_key", "部署公钥", "failed", message))
            return {
                "ok": False,
                "code": exc.code if cleanup_succeeded else "ssh_key_local_cleanup_failed",
                "error": message,
                "stages": stages,
                "local_key_retained": local_retained,
                "recovery_required": recovery_required,
            }
        except Exception:
            message = "部署 SSH 公钥时发生未知错误；为避免丢失可能已部署密钥，本地专用密钥已保留"
            stages.append(self._key_setup_stage("public_key", "部署公钥", "failed", message))
            return {
                "ok": False,
                "code": "ssh_key_deploy_failed",
                "error": message,
                "stages": stages,
                "local_key_retained": bool(prepared.generated),
            }

        updated_server = replace(
            server,
            identity_file=str(prepared.private_path),
            prefer_identity_auth=True,
        )
        try:
            verify_output = run_remote(
                updated_server,
                VERIFY_SSH_KEY_SCRIPT,
                identities_only=True,
            )
            if "VRAM_RADAR_KEY_VERIFY|ok" not in verify_output.splitlines():
                raise SshKeySetupError("ssh_key_verify_protocol", "服务器没有返回可验证的 SSH Key 结果")
            stages.append(
                self._key_setup_stage(
                    "verification",
                    "免密验证",
                    "passed",
                    "已强制使用所选私钥完成一次独立 SSH 登录",
                )
            )
        except (ConnectorFailure, SshKeySetupError) as exc:
            local_retained, cleanup_succeeded = cleanup_generated_key(
                safe_to_remove=False
            )
            recovery_required = remote_added or not cleanup_succeeded
            message = (
                "公钥已写入，但所选私钥验证失败；如私钥带口令，请先加载 ssh-agent"
                if isinstance(exc, ConnectorFailure) and exc.code == "auth_failed"
                else str(exc)
            )
            if remote_added:
                message += (
                    "；为避免误删 authorized_keys 中其他程序的并发修改，"
                    "新增公钥和本地密钥已保留，请修复认证后重试或人工删除该公钥"
                )
            stages.append(self._key_setup_stage("verification", "免密验证", "failed", message))
            stages.append(
                self._key_setup_stage(
                    "recovery",
                    "安全恢复",
                    "failed" if recovery_required else "passed",
                    "未自动重写 authorized_keys；新增公钥和本地密钥已保留，需重试或人工处理"
                    if remote_added
                    else "服务器原本已有同一公钥，未改动远端内容；本地密钥已保留便于重试",
                )
            )
            return {
                "ok": False,
                "code": "ssh_key_recovery_required" if recovery_required else "ssh_key_verify_failed",
                "error": message,
                "stages": stages,
                "local_key_retained": local_retained,
                "recovery_required": recovery_required,
            }
        except Exception:
            local_retained, cleanup_succeeded = cleanup_generated_key(
                safe_to_remove=False
            )
            recovery_required = remote_added or not cleanup_succeeded
            message = "验证 SSH Key 时发生未知错误"
            if remote_added:
                message += "；为避免覆盖 authorized_keys 的并发修改，新增公钥和本地密钥已保留"
            stages.append(self._key_setup_stage("verification", "免密验证", "failed", message))
            stages.append(
                self._key_setup_stage(
                    "recovery",
                    "安全恢复",
                    "failed" if recovery_required else "passed",
                    "未自动重写 authorized_keys；请重试或人工检查新增公钥"
                    if remote_added
                    else "远端原有内容未改变；本地密钥已保留便于重试",
                )
            )
            return {
                "ok": False,
                "code": "ssh_key_recovery_required" if recovery_required else "ssh_key_verify_failed",
                "error": message,
                "stages": stages,
                "local_key_retained": local_retained,
                "recovery_required": recovery_required,
            }

        old_profile = self.profile
        updated_profile = replace(
            self.profile,
            servers=tuple(updated_server if item.id == normalized_id else item for item in self.profile.servers),
        )
        profile_saved = False
        try:
            self.store.save(updated_profile)
            profile_saved = True
            self.service.replace_profile(updated_profile, SnapshotCache(self.paths, updated_profile.id))
            self.profile = updated_profile
            self._profile_revision += 1
        except Exception:
            profile_rolled_back = True
            if profile_saved:
                try:
                    self.store.save(old_profile)
                    self.service.replace_profile(old_profile, SnapshotCache(self.paths, old_profile.id))
                except Exception:
                    profile_rolled_back = False
            local_retained, cleanup_succeeded = cleanup_generated_key(
                safe_to_remove=False
            )
            recovery_required = (
                not profile_rolled_back or remote_added or not cleanup_succeeded
            )
            stages.append(
                self._key_setup_stage(
                    "profile",
                    "保存配置",
                    "failed",
                    "本地配置保存失败；已撤销本次配置修改"
                    if profile_rolled_back
                    else "本地配置恢复未完成，当前状态需要人工确认",
                )
            )
            stages.append(
                self._key_setup_stage(
                    "recovery",
                    "安全恢复",
                    "passed" if not recovery_required else "failed",
                    "本地配置已恢复，服务器原有公钥内容未改变"
                    if not recovery_required
                    else (
                        "本地配置已恢复；为避免覆盖 authorized_keys 的并发修改，"
                        "已验证的新增公钥和本地密钥被保留，请重试保存或人工处理"
                    )
                    if profile_rolled_back and remote_added
                    else "本地配置恢复未完成；密钥已保留，请按诊断信息人工检查",
                )
            )
            return {
                "ok": False,
                "code": "profile_save_failed" if not recovery_required else "ssh_key_setup_recovery_required",
                "error": (
                    "无法保存 SSH Key 配置；本地配置已恢复，远端原有内容未改变"
                    if not recovery_required
                    else "SSH Key 配置未完成；为保护 authorized_keys，密钥已安全保留，请重试或复制诊断后人工检查"
                ),
                "stages": stages,
                "local_key_retained": local_retained,
                "recovery_required": recovery_required,
            }

        stages.append(
            self._key_setup_stage(
                "profile",
                "保存配置",
                "passed",
                "已切换为 SSH Key 优先；仅在密钥被拒绝时改用已保存的密码",
            )
        )
        return {
            "ok": True,
            "code": "ssh_key_configured",
            "message": "SSH 免密登录已配置并验证",
            "stages": stages,
            "profile": self._desktop_profile(updated_profile),
        }

    @staticmethod
    def _auto_imported_user_edited(previous: ServerProfile, current: ServerProfile) -> bool:
        """Return True when the editor changed fields beyond sync bookkeeping."""

        return (
            previous.display_name != current.display_name
            or previous.backend != current.backend
            or previous.enabled != current.enabled
            or previous.ssh_alias != current.ssh_alias
            or previous.host != current.host
            or previous.port != current.port
            or previous.port_override != current.port_override
            or previous.username != current.username
            or previous.identity_file != current.identity_file
            or previous.ssh_config_file != current.ssh_config_file
            or previous.default_work_directory != current.default_work_directory
            or previous.slurm_module != current.slurm_module
            or previous.slurm_bin_directory != current.slurm_bin_directory
            or previous.slurm_init_script != current.slurm_init_script
            or previous.connect_timeout_seconds != current.connect_timeout_seconds
            or previous.show_other_user_commands != current.show_other_user_commands
            or previous.prefer_identity_auth != current.prefer_identity_auth
            or previous.auto_detect_backend != current.auto_detect_backend
        )

    def save_profile(
        self,
        raw: dict[str, Any],
        password_updates: dict[str, object] | None = None,
        renamed_server_ids: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        if not self._profile_mutation_lock.acquire(blocking=False):
            return {"ok": False, "error": "另一项设置正在保存，请稍后重试", "code": "profile_mutation_busy"}
        try:
            requested_revision = raw.get("profile_revision") if isinstance(raw, dict) else None
            if (
                not isinstance(requested_revision, int)
                or isinstance(requested_revision, bool)
                or requested_revision != self._profile_revision
            ):
                return {
                    "ok": False,
                    "error": "服务器配置版本缺失或已经变化，请重新打开设置",
                    "code": "profile_changed",
                    "profile": self._desktop_profile(self.profile),
                }
            return self._save_profile_locked(raw, password_updates, renamed_server_ids)
        finally:
            self._profile_mutation_lock.release()

    def _save_profile_locked(
        self,
        raw: dict[str, Any],
        password_updates: dict[str, object] | None = None,
        renamed_server_ids: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        changed: list[tuple[str, str | None]] = []
        sync_warnings: list[str] = []

        def rollback_secrets() -> bool:
            restored = True
            for ref, previous in reversed(changed):
                try:
                    if previous is None:
                        self.secret_store.delete(ref)
                    else:
                        self.secret_store.set(ref, previous)
                except Exception:
                    restored = False
            return restored

        def failure_after_secret_rollback(error: str, code: str) -> dict[str, Any]:
            if rollback_secrets():
                return {"ok": False, "error": error, "code": code}
            return {
                "ok": False,
                "error": (
                    "配置未保存，但系统凭据回滚失败，登录密码状态可能已变化。"
                    "请立即在服务器设置中重新输入或删除该密码。"
                ),
                "code": "credential_rollback_failed",
                "recovery_required": True,
            }

        try:
            candidate = copy.deepcopy(raw)
            if not isinstance(candidate, dict):
                raise ConfigError("profile must be a table")
            # Older/current UI collectors may submit only editable connection
            # fields. Local usability preferences have their own endpoints and
            # must not disappear when that profile form is saved.
            persisted_profile = self.profile.to_dict()
            for preference in (
                "close_behavior",
                "ui_language",
                "navigator_width",
                "navigator_height",
                "codex_usage_enabled",
                "codex_executable",
                "codex_time_format",
                "usage_providers",
                "usage_session_consent",
                "usage_background",
                "usage_labels",
                "favorite_server_ids",
                "pinned_server_ids",
                "favorite_gpus",
                "favorite_alert_enabled",
                "favorite_alert_min_memory_gib",
                "task_completion_alert_enabled",
                "task_completion_watches",
                "cache_cleanup_enabled",
                "cache_cleanup_interval_hours",
                "saved_views",
                "pending_alias_choices",
                "resolved_alias_choice_keys",
            ):
                if preference not in candidate:
                    if preference in persisted_profile:
                        candidate[preference] = copy.deepcopy(
                            persisted_profile[preference]
                        )
                    elif preference == "pending_alias_choices":
                        candidate[preference] = []
                    elif preference == "resolved_alias_choice_keys":
                        candidate[preference] = []
            updates = password_updates or {}
            if not isinstance(updates, dict):
                raise ConfigError("password updates must be a table")
            renames = renamed_server_ids or {}
            if not isinstance(renames, dict) or not all(
                isinstance(new_id, str) and isinstance(old_id, str)
                for new_id, old_id in renames.items()
            ):
                raise ConfigError("server renames must map new IDs to old IDs")
            old_by_id = {server.id: server for server in self.profile.servers}
            server_rows = candidate.get("servers", [])
            if not isinstance(server_rows, list):
                raise ConfigError("profile servers must be an array")
            candidate_ids = [row.get("id") for row in server_rows if isinstance(row, dict)]
            if any(server_id not in candidate_ids for server_id in updates):
                raise ConfigError("密码更新引用了不存在的服务器")
            if any(new_id not in candidate_ids for new_id in renames):
                raise ConfigError("服务器重命名引用了不存在的新 ID")
            if len(set(renames.values())) != len(renames):
                raise ConfigError("同一服务器不能同时重命名为多个 ID")
            for new_id, old_id in renames.items():
                if new_id == old_id or old_id not in old_by_id:
                    raise ConfigError("服务器重命名引用了不存在的旧 ID")
                if old_id in candidate_ids:
                    raise ConfigError("服务器重命名后不能继续保留旧 ID")

            # A form save (including older clients and renames) cannot silently
            # downgrade a host-bound ACP connection to generic SCO credentials.
            for row in server_rows:
                if not isinstance(row, dict) or row.get("backend") != "sensecore_acp":
                    continue
                previous = old_by_id.get(renames.get(row.get("id"), row.get("id")))
                if previous is not None and previous.acp_protected_auth:
                    row["acp_protected_auth"] = True

            # Persist deletion intent before applying automatic synchronization.
            # Otherwise a Host removed from the editor is immediately appended
            # again from the still-valid SSH Config (and again after restart).
            requested_ignored = candidate.get("ignored_ssh_aliases", [])
            if not isinstance(requested_ignored, (list, tuple)):
                raise ConfigError("profile ignored_ssh_aliases must be an array")
            ignored_by_key: dict[str, str] = {}
            for raw_alias in [
                *persisted_profile.get("ignored_ssh_aliases", []),
                *requested_ignored,
            ]:
                alias = require_optional_ssh_token(raw_alias, "ignored SSH alias")
                if not alias:
                    raise ConfigError("ignored SSH alias must be a non-empty SSH token")
                ignored_by_key.setdefault(alias.casefold(), alias)

            # An alias explicitly present in the submitted list is a deliberate
            # restore/manual re-add and therefore clears its old tombstone.
            active_alias_keys: set[str] = set()
            for row in server_rows:
                if not isinstance(row, dict):
                    continue
                alias = require_optional_ssh_token(
                    row.get("ssh_alias", ""),
                    "server ssh_alias",
                )
                if alias:
                    active_alias_keys.add(alias.casefold())
            for alias_key in active_alias_keys:
                ignored_by_key.pop(alias_key, None)
            if len(ignored_by_key) > MAX_IGNORED_SSH_ALIASES:
                raise ConfigError(
                    "profile ignored_ssh_aliases cannot contain more than "
                    f"{MAX_IGNORED_SSH_ALIASES} entries"
                )
            candidate["ignored_ssh_aliases"] = list(ignored_by_key.values())

            if renames:
                candidate["favorite_server_ids"] = [
                    next(
                        (new_id for new_id, old_id in renames.items() if old_id == favorite_id),
                        favorite_id,
                    )
                    for favorite_id in candidate.get("favorite_server_ids", [])
                ]
                candidate["pinned_server_ids"] = [
                    next(
                        (new_id for new_id, old_id in renames.items() if old_id == pinned_id),
                        pinned_id,
                    )
                    for pinned_id in candidate.get("pinned_server_ids", [])
                ]
                remapped_gpus = []
                for entry in candidate.get("favorite_gpus", []) or []:
                    if not isinstance(entry, dict):
                        continue
                    old_id = entry.get("server_id")
                    new_id = next(
                        (candidate_id for candidate_id, previous in renames.items() if previous == old_id),
                        old_id,
                    )
                    remapped = dict(entry)
                    remapped["server_id"] = new_id
                    remapped_gpus.append(remapped)
                if remapped_gpus or "favorite_gpus" in candidate:
                    candidate["favorite_gpus"] = remapped_gpus
                candidate["task_completion_watches"] = [
                    {
                        **watch,
                        "server_id": next(
                            (
                                new_id
                                for new_id, old_id in renames.items()
                                if old_id == watch.get("server_id")
                            ),
                            watch.get("server_id"),
                        ),
                    }
                    for watch in candidate.get("task_completion_watches", [])
                    if isinstance(watch, dict)
                ]
            for row in server_rows:
                if not isinstance(row, dict):
                    continue
                server_id = row.get("id")
                row.pop("auth_ref", None)
                old_server = old_by_id.get(renames.get(server_id, server_id))
                if row.get("backend") == "sensecore_acp":
                    if updates.get(server_id) is not None:
                        raise ConfigError("云任务使用本机已登录的 sco 配置")
                    continue
                if server_id in updates:
                    new_value = updates[server_id]
                    if new_value is not None:
                        self._validate_password(new_value)
                        row["auth_ref"] = self._auth_ref(self.profile.id, server_id)
                elif old_server is not None and old_server.auth_ref:
                    row["auth_ref"] = old_server.auth_ref
            sync_source: Path | None = None
            if candidate.get("auto_sync_servers"):
                source = resolve_server_config(candidate.get("server_config_path"))
                if source is None:
                    raise ConfigError("启用自动同步前必须选择有效的服务器设置文件")
                sync_source = source
                candidate["server_config_path"] = str(source)
            profile = Profile.from_dict(candidate, expected_id=self.profile.id)
            # The editor may omit auto_imported. Preserve it for untouched
            # auto-synced rows and clear it once the user edits that server.
            restored_servers = []
            for server in profile.servers:
                previous = old_by_id.get(renames.get(server.id, server.id))
                if previous is None or not previous.auto_imported:
                    restored_servers.append(server)
                    continue
                if server.auth_ref or self._auto_imported_user_edited(previous, server):
                    restored_servers.append(replace(server, auto_imported=False))
                else:
                    restored_servers.append(replace(server, auto_imported=True))
            profile = replace(profile, servers=tuple(restored_servers))
            if sync_source is not None:
                # Apply the same conservative synchronization now that startup
                # would apply later. A successful save must never expose one
                # server set now and a different set after restart.
                sync_sources = _server_sync_sources(sync_source)
                if len(sync_sources) > 1:
                    # The selected catalog is authoritative. Secondary
                    # OpenSSH discovery may be skipped with a warning, but an
                    # invalid primary must fail this save rather than appear
                    # synchronized because a different source happened to work.
                    import_server_config(sync_source)
                profile, sync_warnings = profile_from_server_configs(profile, sync_sources)
                if len(sync_sources) > 1:
                    profile = replace(
                        profile,
                        server_config_path=str(sync_source),
                        auto_sync_servers=True,
                    )

            # A saved password belongs to the endpoint the user reviewed. Do
            # not silently carry it to a different Host/User/Port/config after
            # a manual edit or catalog synchronization. Supplying a password
            # in this same save explicitly binds it to the new endpoint.
            endpoint_changed_ids: list[str] = []
            rebound_servers = []
            for new_server in profile.servers:
                old_server = old_by_id.get(renames.get(new_server.id, new_server.id))
                endpoint_changed = bool(
                    old_server is not None
                    and old_server.auth_ref
                    and new_server.id not in updates
                    and _authentication_endpoint_identity(old_server)
                    != _authentication_endpoint_identity(new_server)
                )
                if endpoint_changed:
                    endpoint_changed_ids.append(new_server.id)
                    rebound_servers.append(replace(new_server, auth_ref=""))
                else:
                    rebound_servers.append(new_server)
            if endpoint_changed_ids:
                profile = replace(profile, servers=tuple(rebound_servers))
                # The settings UI presents the first warning in its compact
                # success toast.  Put credential invalidation first so a less
                # important catalog warning cannot hide a required user action.
                sync_warnings.insert(
                    0,
                    "连接地址或账号已变化；为避免向新端点发送旧密码，已移除 "
                    f"{len(endpoint_changed_ids)} 台服务器的已保存密码，请重新确认后输入"
                )

            secret_operations: dict[str, str | None] = {}
            for server_id, new_value in updates.items():
                old_server = old_by_id.get(renames.get(server_id, server_id))
                old_ref = old_server.auth_ref if old_server else ""
                new_server = next(server for server in profile.servers if server.id == server_id)
                ref = new_server.auth_ref or old_ref
                if not ref:
                    continue
                secret_operations[ref] = (
                    None if new_value is None else self._validate_password(new_value)
                )

            retained_refs = {server.auth_ref for server in profile.servers if server.auth_ref}
            for old_server in self.profile.servers:
                if old_server.auth_ref and old_server.auth_ref not in retained_refs:
                    secret_operations[old_server.auth_ref] = None

            try:
                # Delete obsolete references first. If the OS credential store
                # refuses a deletion, no replacement secret has been created.
                ordered_operations = sorted(
                    secret_operations.items(),
                    key=lambda item: item[1] is not None,
                )
                for ref, new_value in ordered_operations:
                    previous = self.secret_store.get(ref)
                    changed.append((ref, previous))
                    if new_value is None:
                        self.secret_store.delete(ref)
                    else:
                        self.secret_store.set(ref, new_value)
            except Exception as exc:
                raise RuntimeError("credential_store_unavailable") from exc

            old_profile = self.profile
            self.store.save(profile)
            try:
                self.service.replace_profile(profile, SnapshotCache(self.paths, profile.id))
                clear_notice = getattr(self.service, "clear_notice", None)
                if callable(clear_notice):
                    clear_notice("server_catalog_sync_failed")
            except Exception as exc:
                try:
                    self.store.save(old_profile)
                    self.service.replace_profile(old_profile, SnapshotCache(self.paths, old_profile.id))
                except Exception as rollback_exc:
                    raise RuntimeError("profile_rollback_failed") from rollback_exc
                raise RuntimeError("profile_commit_failed") from exc
            self.profile = profile
            self._configure_usage(profile)
            self._apply_cache_cleanup_schedule()
            self._profile_revision += 1
            self._reset_favorite_alerts_if_changed(old_profile, profile)
            self._reset_task_alerts_if_servers_changed(old_profile, profile)
            tray_controller = self._tray_controller
            if tray_controller is not None:
                tray_controller.refresh_menu()
            return {
                "ok": True,
                "profile": self._desktop_profile(profile),
                "warnings": sync_warnings,
            }
        except (ConfigError, OSError, ValueError) as exc:
            return failure_after_secret_rollback(str(exc), "profile_invalid")
        except RuntimeError as exc:
            if str(exc) == "credential_store_unavailable":
                return failure_after_secret_rollback(
                    "无法访问系统凭据存储，请检查钥匙串或凭据管理器",
                    "credential_store_unavailable",
                )
            if str(exc) == "profile_rollback_failed":
                result = failure_after_secret_rollback(
                    "配置提交失败，且原配置恢复未完成；请停止操作并重启应用检查配置",
                    "profile_rollback_failed",
                )
                result["recovery_required"] = True
                return result
            return failure_after_secret_rollback(
                "服务器配置未能完整保存，已恢复原配置",
                "profile_save_failed",
            )
        except Exception:
            return failure_after_secret_rollback(
                "服务器配置保存失败",
                "profile_save_failed",
            )

    def get_redacted_diagnostics(self, server_id: str | None = None) -> dict[str, Any]:
        """Return bounded support evidence without remote or local identities."""

        if server_id is not None and (not isinstance(server_id, str) or not server_id.strip()):
            return {"ok": False, "error": "诊断范围无效"}
        with self._profile_mutation_lock:
            profile = self.profile
        selected_servers = profile.servers
        if server_id is not None:
            selected_servers = tuple(server for server in profile.servers if server.id == server_id)
            if not selected_servers:
                return {"ok": False, "error": "服务器不存在"}

        known_states = (
            "connecting",
            "online",
            "stale",
            "offline",
            "disabled",
            "auth_required",
            "security_blocked",
            "misconfigured",
        )
        state_counts = {state: 0 for state in known_states}
        state_counts["other"] = 0
        total_gpus = 0
        free_vram_gib = 0.0
        selected_rows: dict[str, dict[str, Any]] = {}
        try:
            snapshot = self.service.snapshot()
            rows = snapshot.get("servers", []) if isinstance(snapshot, dict) else []
            if not isinstance(rows, list):
                rows = []
            for row in rows:
                if server_id is not None and (
                    not isinstance(row, dict) or row.get("server_id") != server_id
                ):
                    continue
                if not isinstance(row, dict):
                    state_counts["other"] += 1
                    continue
                row_server_id = row.get("server_id")
                if isinstance(row_server_id, str):
                    selected_rows[row_server_id] = row
                connection = row.get("connection", {})
                state = connection.get("state") if isinstance(connection, dict) else None
                state_counts[state if state in state_counts else "other"] += 1
                try:
                    total_gpus += max(0, int(row.get("total_gpus") or 0))
                except (TypeError, ValueError):
                    pass
                try:
                    free_vram_gib += max(0.0, float(row.get("free_vram_gib") or 0))
                except (TypeError, ValueError):
                    pass
        except Exception:
            logging.getLogger("vram_radar").exception("could not build redacted diagnostics")
            state_counts["other"] += 1

        backend_counts = {
            backend: sum(server.backend == backend for server in selected_servers)
            for backend in ("direct_ssh", "slurm_ssh")
        }
        server_diagnostics: list[dict[str, Any]] = []
        default_ssh_config = Path.home() / ".ssh" / "config"
        for index, server in enumerate(selected_servers, start=1):
            row = selected_rows.get(server.id, {})
            connection = row.get("connection", {}) if isinstance(row, dict) else {}
            if not isinstance(connection, dict):
                connection = {}
            error = connection.get("error")
            if not isinstance(error, dict):
                error = {}
            config_path = (
                resolve_ssh_config_path(server)
                if server.ssh_config_file
                else default_ssh_config
            )
            try:
                row_total_gpus = max(0, int(row.get("total_gpus") or 0))
            except (TypeError, ValueError):
                row_total_gpus = 0
            try:
                row_free_vram_gib = round(max(0.0, float(row.get("free_vram_gib") or 0)), 2)
            except (TypeError, ValueError):
                row_free_vram_gib = 0.0
            slurm_capabilities = row.get("slurm_capabilities", {}) if isinstance(row, dict) else {}
            if not isinstance(slurm_capabilities, dict):
                slurm_capabilities = {}
            server_diagnostics.append(
                {
                    "label": f"server_{index}",
                    "backend": server.backend,
                    "enabled": server.enabled,
                    "endpoint_mode": "openssh_alias" if server.ssh_alias else "direct_host",
                    "username_configured": bool(server.username),
                    "identity_file_configured": bool(server.identity_file),
                    "identity_file_present": (
                        _existing_file(resolve_identity_path(server)) if server.identity_file else None
                    ),
                    "ssh_config_mode": "explicit" if server.ssh_config_file else "default",
                    "ssh_config_present": _existing_file(config_path),
                    "saved_password_configured": bool(server.auth_ref),
                    "host_key_policy": "openssh_known_hosts",
                    "connect_timeout_seconds": server.connect_timeout_seconds,
                    "connection_state": connection.get("state") or "not_observed",
                    "data_origin": connection.get("data_origin") or "none",
                    "error_code": error.get("code"),
                    "error_retryable": error.get("retryable"),
                    "error_stage": error.get("stage"),
                    "remote_exit_code": error.get("remote_exit_code"),
                    "error_reason": error.get("reason"),
                    "environment_attempts": error.get("environment_attempts") or [],
                    "slurm_node_allocation_detail": slurm_capabilities.get("node_allocation_detail"),
                    "slurm_node_allocation_exit_code": slurm_capabilities.get("node_allocation_exit_code"),
                    "slurm_task_gpu_request_detail": slurm_capabilities.get("task_gpu_request_detail"),
                    "slurm_queue_scope": slurm_capabilities.get("queue_scope"),
                    "slurm_queue_scope_limited": slurm_capabilities.get("queue_scope_limited"),
                    "slurm_inventory_mode": slurm_capabilities.get("inventory_mode"),
                    "slurm_environment_mode": slurm_capabilities.get("environment_mode"),
                    "slurm_custom_module_configured": bool(server.slurm_module),
                    "slurm_custom_bin_directory_configured": bool(server.slurm_bin_directory),
                    "slurm_custom_init_script_configured": bool(server.slurm_init_script),
                    "last_attempt_at": connection.get("last_attempt_at"),
                    "last_success_at": connection.get("last_success_at"),
                    "total_gpus": row_total_gpus,
                    "free_vram_gib": row_free_vram_gib,
                }
            )
        diagnostics = {
            "schema_version": 2,
            "generated_at": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
            "scope": "server" if server_id is not None else "profile",
            "release": current_release_tag(),
            "build_commit": current_build_commit(),
            "platform": "windows" if sys.platform == "win32" else (
                "macos" if sys.platform == "darwin" else "other"
            ),
            "architecture": platform.machine().lower() or "unknown",
            "packaged": bool(getattr(sys, "frozen", False)),
            "profile_schema_version": profile.schema_version,
            "server_count": len(selected_servers),
            "enabled_server_count": sum(server.enabled for server in selected_servers),
            "backend_counts": backend_counts,
            "connection_state_counts": state_counts,
            "total_gpus": total_gpus,
            "free_vram_gib": round(free_vram_gib, 2),
            "favorite_count": sum(server.id in profile.favorite_server_ids for server in selected_servers),
            "saved_view_count": len(profile.saved_views),
            "close_behavior": profile.close_behavior,
            "catalog": {
                "configured": bool(profile.server_config_path),
                "source_present": (
                    _existing_file(profile.server_config_path)
                    if profile.server_config_path
                    else None
                ),
                "auto_sync": profile.auto_sync_servers,
            },
            "local_ssh": _ssh_support_diagnostics(tuple(selected_servers)),
            "recent_connection_errors": _recent_connection_error_diagnostics(
                Path(self.paths.logs) / "app.log",
                {server.id for server in selected_servers},
            ) if isinstance(self.paths, StoragePaths) else {
                "log_present": False,
                "event_count": 0,
                "by_code": {},
                "scanned_bytes": 0,
            },
            "servers": server_diagnostics,
        }
        return {
            "ok": True,
            "diagnostics": diagnostics,
            "text": json.dumps(diagnostics, ensure_ascii=False, indent=2),
        }

    def copy_redacted_diagnostics(self, server_id: str | None = None) -> dict[str, Any]:
        result = self.get_redacted_diagnostics(server_id)
        if result.get("ok") is False:
            return result
        text = str(result.get("text") or "")
        return {
            **result,
            "copied": _copy_text_to_system_clipboard(text),
        }

    def get_diagnostics(self) -> str:
        # Preserve the old bridge method while removing its former raw-snapshot
        # disclosure. New clients should use get_redacted_diagnostics().
        return str(self.get_redacted_diagnostics()["text"])

    def open_logs_directory(self) -> dict[str, Any]:
        try:
            logs_path = Path(self.paths.logs)
            logs_path.mkdir(parents=True, exist_ok=True)
            if sys.platform == "win32":
                startfile = getattr(os, "startfile", None)
                if startfile is None:
                    raise OSError("Windows file manager is unavailable")
                startfile(str(logs_path))
            elif sys.platform == "darwin":
                subprocess.Popen(
                    ["open", str(logs_path)],
                    close_fds=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            else:
                subprocess.Popen(
                    ["xdg-open", str(logs_path)],
                    close_fds=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            return {"ok": True, "message": "已打开日志目录"}
        except (OSError, TypeError, ValueError) as exc:
            logging.getLogger("vram_radar").warning("could not open logs directory: %s", exc)
            return {
                "ok": False,
                "error": "无法打开日志目录",
                "code": "open_logs_failed",
            }

    def check_for_updates(self) -> dict[str, Any]:
        result = check_latest_release()
        self.latest_release_url = (
            str(result["release_url"])
            if result.get("ok") and result.get("update_available") and result.get("release_url")
            else None
        )
        self._latest_release = dict(result) if result.get("ok") and result.get("update_available") else None
        asset = result.get("asset")
        if not isinstance(asset, dict):
            result["update_action"] = "browser"
            result["update_action_reason"] = "当前发布没有可用的自动更新包"
        elif sys.platform == "win32":
            capable, reason = windows_update_capability()
            result["update_action"] = "one_click" if capable else "browser"
            if reason:
                result["update_action_reason"] = reason
        elif sys.platform == "darwin":
            result["update_action"] = "verified_download"
        else:
            result["update_action"] = "browser"
        whats_new = result.get("whats_new") if isinstance(result.get("whats_new"), dict) else None
        store = getattr(self, "_whats_new_store", None)
        offer = bool(
            result.get("ok")
            and result.get("update_available")
            and store is not None
            and store.should_offer(whats_new)
        )
        result["whats_new_offer"] = offer
        if offer and whats_new is not None and store is not None:
            # Remember for after install; the web UI shows the card.
            store.set_pending(whats_new)
        try:
            if result.get("ok") and result.get("update_available"):
                latest_version = str(result.get("latest_version") or "").strip()
                latest_build = str(result.get("latest_build") or "").strip()
                event_key = f"update_available:{latest_version}:{latest_build}"
                with self._task_alert_state_lock:
                    already_recorded = any(
                        event.get("event_key") == event_key
                        for event in self._notification_events
                    )
                if not already_recorded:
                    english = self.profile.ui_language == "en"
                    label = latest_version or latest_build or "latest"
                    title = "Update available" if english else "发现新版本"
                    message = (
                        f"VRAM Radar {label} is ready to download."
                        if english else f"VRAM Radar {label} 已可下载。"
                    )
                    created = self._record_notifications([{
                        "kind": "update_available",
                        "event_key": event_key,
                        "latest_version": latest_version,
                        "latest_build": latest_build,
                        "release_url": str(result.get("release_url") or ""),
                        "title": title,
                        "message": message,
                        "language": self.profile.ui_language,
                        "native_delivery": "pending",
                    }])
                    self._deliver_notifications(created, title=title, message=message)
            self._attach_notification_state(result)
        except Exception:
            # Update availability is authoritative. Notification history and
            # native delivery are auxiliary and must not turn a successful
            # GitHub check into a GUI-visible update failure.
            logging.getLogger("vram_radar").exception(
                "could not attach auxiliary notification state to update result"
            )
        observer = self._update_check_observer
        if observer is not None:
            observed_result = dict(result)

            def notify_observer_after_bridge_return() -> None:
                try:
                    observer(observed_result)
                except Exception:
                    logging.getLogger("vram_radar").exception(
                        "packaged GUI update-check observer failed"
                    )

            # The observer requests native window shutdown.  Running it inside
            # this pywebview RPC would destroy Cocoa while the result is still
            # being marshalled back to JavaScript and can deadlock the app.
            observer_timer = threading.Timer(0.25, notify_observer_after_bridge_return)
            observer_timer.daemon = True
            observer_timer.start()
        return result

    def _set_update_progress(self, **changes: Any) -> dict[str, Any]:
        with self._update_progress_lock:
            self._update_progress.update(changes)
            return dict(self._update_progress)

    def get_update_progress(self) -> dict[str, Any]:
        with self._update_progress_lock:
            return {"ok": True, **self._update_progress}

    def start_latest_update(self) -> dict[str, Any]:
        with self._update_progress_lock:
            if self._update_worker is not None and self._update_worker.is_alive():
                return {"ok": True, "accepted": False, **self._update_progress}
            self._update_progress = {
                "state": "running",
                "phase": "checking",
                "downloaded_bytes": 0,
                "total_bytes": 0,
                "percent": None,
                "message": "正在确认官方更新文件…",
            }
            worker = threading.Thread(target=self._run_latest_update, name="vram-radar-update", daemon=True)
            self._update_worker = worker
            worker.start()
            return {"ok": True, "accepted": True, **self._update_progress}

    def _run_latest_update(self) -> None:
        def phase_callback(phase: str, total_bytes: int = 0) -> None:
            total = max(0, int(total_bytes))
            changes: dict[str, Any] = {
                "state": "running",
                "phase": phase,
                "total_bytes": total,
            }
            if phase == "checking":
                changes.update(downloaded_bytes=0, percent=None, message="正在确认官方更新文件…")
            elif phase == "downloading":
                changes.update(downloaded_bytes=0, percent=0.0, message="正在下载并校验更新…")
            elif phase == "preparing":
                changes.update(
                    downloaded_bytes=total,
                    percent=100.0,
                    message="下载完成，正在准备安装…",
                )
            self._set_update_progress(**changes)

        def progress_callback(downloaded_bytes: int, total_bytes: int) -> None:
            total = max(0, int(total_bytes))
            downloaded = max(0, min(int(downloaded_bytes), total)) if total else 0
            percent = round(downloaded * 100 / total, 1) if total else None
            self._set_update_progress(
                state="running",
                phase="downloading",
                downloaded_bytes=downloaded,
                total_bytes=total,
                percent=percent,
                message="正在下载并校验更新…",
            )

        try:
            result = self._perform_latest_update(
                progress_callback=progress_callback,
                phase_callback=phase_callback,
            )
        except Exception as exc:
            logging.getLogger("vram_radar").exception("unexpected background update failure")
            result = {"ok": False, "error": str(exc) or "更新失败，当前版本未被修改"}
        if result.get("ok"):
            self._set_update_progress(
                state="completed",
                phase="scheduled" if result.get("scheduled") else "completed",
                percent=100.0,
                message=result.get("message") or "更新已准备完成",
            )
        else:
            self._set_update_progress(
                state="failed",
                phase="failed",
                message=result.get("error") or "更新失败，当前版本未被修改",
            )

    def install_latest_update(self) -> dict[str, Any]:
        return self._perform_latest_update()

    def _perform_latest_update(
        self,
        *,
        progress_callback: Callable[[int, int], None] | None = None,
        phase_callback: Callable[[str, int], None] | None = None,
    ) -> dict[str, Any]:
        # Re-read authoritative GitHub metadata at the action boundary. The UI
        # cache is presentation state and must never authorize code execution.
        if phase_callback is not None:
            phase_callback("checking", 0)
        result = check_latest_release()
        if not result.get("ok") or not result.get("update_available"):
            return {"ok": False, "error": result.get("error") or "当前没有可安装的新版本"}
        whats_new = result.get("whats_new") if isinstance(result.get("whats_new"), dict) else None
        store = getattr(self, "_whats_new_store", None)
        if store is not None and whats_new:
            store.set_pending(whats_new)
        asset = result.get("asset")
        release_url = result.get("release_url")
        if not isinstance(asset, dict):
            if isinstance(release_url, str):
                try:
                    webbrowser.open(release_url)
                except (OSError, webbrowser.Error):
                    pass
            return {"ok": False, "error": "Release 缺少可验证的安装资产，已打开下载页面"}
        try:
            expected_size = int(asset.get("size") or 0)
            if phase_callback is not None:
                phase_callback("downloading", expected_size)
            download_arguments: dict[str, Any] = {}
            if progress_callback is not None:
                download_arguments["progress_callback"] = progress_callback
            installer = download_verified_asset(
                asset,
                Path(self.paths.cache) / "updates",
                **download_arguments,
            )
            if phase_callback is not None:
                phase_callback("preparing", expected_size)
            if sys.platform == "win32":
                capable, reason = windows_update_capability()
                if not capable:
                    if isinstance(release_url, str):
                        webbrowser.open(release_url)
                    return {"ok": False, "error": reason or "当前版本不支持一键更新"}
                schedule_windows_update(
                    installer,
                    sha256=str(asset["sha256"]),
                    version=str(result["latest_version"]),
                    activation_path=Path(self.paths.runtime) / f"{self.profile.id}.activation.json",
                    restart_arguments=self._restart_arguments,
                )
                return {"ok": True, "scheduled": True, "message": "更新已校验，应用即将关闭并自动重启"}
            if sys.platform == "darwin":
                subprocess.Popen(
                    ["open", "-R", str(installer)],
                    close_fds=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
                return {
                    "ok": True,
                    "scheduled": False,
                    "message": "更新包已通过 SHA-256 校验，并已在 Finder 中显示",
                }
            return {"ok": False, "error": "当前平台暂不支持应用内安装"}
        except (OSError, RuntimeError, ValueError, TimeoutError, http.client.HTTPException) as exc:
            logging.getLogger("vram_radar").warning("safe update failed: %s", type(exc).__name__ if isinstance(exc, http.client.HTTPException) else exc)
            # A truncated download (IncompleteRead) has no user-meaningful text.
            message = "" if isinstance(exc, http.client.HTTPException) else str(exc)
            return {"ok": False, "error": message or "更新失败，当前版本未被修改"}



    def _apply_cache_cleanup_schedule(self) -> None:
        """Push profile cleanup schedule into the running housekeeper."""
        keeper = getattr(self, "_housekeeper", None)
        if keeper is None:
            return
        profile = self.profile
        enabled = bool(getattr(profile, "cache_cleanup_enabled", True))
        hours = int(getattr(profile, "cache_cleanup_interval_hours", 24) or 24)
        hours = min(168, max(1, hours))
        keeper.configure_maintenance(enabled=enabled, interval_seconds=float(hours) * 3600.0)

    def run_cache_cleanup(self) -> dict[str, Any]:
        """One-shot safe disk cleanup plus a light memory trim."""
        try:
            summary = run_maintenance(
                self.paths,
                self.profile.id,
                [server.id for server in self.profile.servers],
            )
            totals = summarize_cleanup(summary)
            trim = trim_memory()
            logging.getLogger("vram_radar").info(
                "manual cleanup removed=%s freed=%s trim=%s",
                totals.get("removed_items"),
                totals.get("bytes_freed"),
                {key: trim.get(key) for key in ("gc", "private_mb", "working_set_mb")},
            )
            freed = int(totals.get("bytes_freed") or 0)
            items = int(totals.get("removed_items") or 0)
            freed_mb = round(freed / (1024 * 1024), 1) if freed else 0.0
            message = f"已清理 {items} 项，约释放 {freed_mb} MB"
            return {
                "ok": True,
                "removed_items": items,
                "bytes_freed": freed,
                "freed_mb": freed_mb,
                "details": totals.get("details") or {},
                "memory_trim": trim,
                "message": message,
            }
        except Exception as exc:
            logging.getLogger("vram_radar").info(
                "manual cleanup failed (%s)", type(exc).__name__
            )
            return {"ok": False, "error": "清理未能完成", "code": "cleanup_failed"}

    def dismiss_whats_new(self, version: str = "") -> dict[str, Any]:
        """Remember that the user closed the what's-new card for ``version``."""
        store = getattr(self, "_whats_new_store", None)
        if store is None:
            return {"ok": False, "error": "what's-new state is unavailable"}
        ver = str(version or "").removeprefix("v").strip()
        if not ver:
            return {"ok": False, "error": "version is required"}
        store.dismiss(ver)
        return {"ok": True, "version": ver}

    def pending_whats_new(self) -> dict[str, Any]:
        """Notes to show once after a feature update install (empty when none)."""
        store = getattr(self, "_whats_new_store", None)
        if store is None:
            return {"ok": True, "whats_new": None, "offer": False}
        notes = store.take_pending_for(current_release_tag())
        offer = bool(notes) and store.should_offer(notes)
        return {"ok": True, "whats_new": notes if offer else None, "offer": offer}

    def open_latest_release(self) -> dict[str, Any]:
        if self.latest_release_url is None:
            return {"ok": False, "error": "尚未检测到可下载的新版本"}
        try:
            return {"ok": bool(webbrowser.open(self.latest_release_url))}
        except (OSError, webbrowser.Error):
            return {"ok": False, "error": "无法打开 GitHub Release 页面"}

    def discover_server_config(self) -> dict[str, Any]:
        if not self._automatic_import_enabled:
            return {
                "ok": False,
                "code": "automatic_import_disabled",
                "path": "",
                "paths": [],
                "message": (
                    "本次运行已通过 --no-auto-import 禁用本机服务器配置自动发现；"
                    "如需导入，请手动输入明确的 SSH Config 或 servers.toml 路径"
                ),
            }
        sources = resolve_server_configs(include_openssh=True)
        if not sources:
            return {
                "ok": False,
                "path": "",
                "paths": [],
                "message": "未发现 servers.toml 或 OpenSSH config；请按下方教程查找后手动输入路径",
            }
        return {
            "ok": True,
            "path": str(sources[0]),
            "paths": [str(source) for source in sources],
            "message": f"已发现 {len(sources)} 个服务器设置来源",
        }


    def apply_alias_choice(self, choice_id: str, selection: str) -> dict[str, Any]:
        """Apply one pending SSH-alias duplicate choice under the mutation lock."""

        if not self._profile_mutation_lock.acquire(blocking=False):
            return {
                "ok": False,
                "error": "另一项设置正在保存，请稍后重试",
                "code": "profile_mutation_busy",
            }
        try:
            return self._apply_alias_choice_locked(choice_id, selection)
        finally:
            self._profile_mutation_lock.release()

    def _apply_alias_choice_locked(self, choice_id: str, selection: str) -> dict[str, Any]:
        try:
            normalized_id = require_id(
                choice_id.strip() if isinstance(choice_id, str) else choice_id,
                "alias choice id",
            )
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "invalid_alias_choice_id"}
        if not isinstance(selection, str) or not selection.strip():
            return {"ok": False, "error": "请选择一个 SSH 别名或全部保留", "code": "invalid_alias_choice"}
        selection = selection.strip()
        choice = next(
            (
                item
                for item in self.profile.pending_alias_choices
                if item["id"].casefold() == normalized_id.casefold()
            ),
            None,
        )
        if choice is None:
            return {"ok": False, "error": "找不到这项别名选择", "code": "alias_choice_not_found"}
        routes = list(choice.get("routes") or [])
        if not routes:
            routes = [
                {"primary_alias": alias, "aliases": [alias], "summary": alias}
                for alias in choice.get("aliases") or []
            ]
        primary_keys = {
            str(route["primary_alias"]).casefold(): route for route in routes if route.get("primary_alias")
        }
        kept_server = next(
            (server for server in self.profile.servers if server.id == choice["kept_server_id"]),
            None,
        )
        if selection.casefold() == "keep_all":
            return self._apply_alias_choice_keep_all_locked(choice, kept_server)
        if selection.casefold() not in primary_keys:
            return {
                "ok": False,
                "error": "所选 SSH 别名不在候选项中",
                "code": "invalid_alias_choice",
            }
        chosen_route = primary_keys[selection.casefold()]
        chosen_alias = str(chosen_route["primary_alias"])
        if kept_server is None:
            return {"ok": False, "error": "找不到对应的服务器", "code": "server_not_found"}
        ignored_by_key = {
            alias.casefold(): alias for alias in self.profile.ignored_ssh_aliases
        }
        # Keep only the chosen route's primary; siblings on that Host line and
        # every alias on other routes are ignored so auto-sync stays quiet.
        for route in routes:
            primary = str(route["primary_alias"])
            for alias in route.get("aliases") or [primary]:
                alias = str(alias)
                if (
                    route is chosen_route
                    and alias.casefold() == chosen_alias.casefold()
                ):
                    ignored_by_key.pop(alias.casefold(), None)
                else:
                    ignored_by_key.setdefault(alias.casefold(), alias)
        updated_servers = tuple(
            replace(
                server,
                ssh_alias=chosen_alias,
                ssh_config_file=chosen_route.get("ssh_config_file") or server.ssh_config_file,
                # Switching the monitored alias is a deliberate user choice.
                auto_imported=False,
            )
            if server.id == kept_server.id
            else server
            for server in self.profile.servers
        )
        remaining_pending = tuple(
            item
            for item in self.profile.pending_alias_choices
            if item["id"].casefold() != choice["id"].casefold()
        )
        resolved_keys = list(self.profile.resolved_alias_choice_keys)
        if choice["group_key"] not in resolved_keys:
            resolved_keys.append(choice["group_key"])
        updated_profile = replace(
            self.profile,
            servers=updated_servers,
            ignored_ssh_aliases=tuple(ignored_by_key.values()),
            pending_alias_choices=remaining_pending,
            resolved_alias_choice_keys=tuple(resolved_keys),
        )
        # Alias/source changes must pass the same credential-binding and
        # rollback checks as editing a connection in Settings.
        candidate = updated_profile.to_dict()
        candidate["pending_alias_choices"] = list(remaining_pending)
        persisted = self._save_profile_locked(candidate)
        if not persisted.get("ok"):
            return persisted
        return {
            "ok": True,
            "choice_id": choice["id"],
            "selection": chosen_alias,
            "profile": persisted.get("profile"),
        }

    def _apply_alias_choice_keep_all_locked(
        self,
        choice: dict[str, Any],
        kept_server: ServerProfile | None,
    ) -> dict[str, Any]:
        routes = list(choice.get("routes") or [])
        if not routes:
            routes = [
                {"primary_alias": alias, "aliases": [alias], "summary": alias}
                for alias in choice.get("aliases") or []
            ]
        ignored_by_key = {
            alias.casefold(): alias for alias in self.profile.ignored_ssh_aliases
        }
        # One server per route: un-ignore each primary, keep Host-line siblings ignored.
        for route in routes:
            primary = str(route["primary_alias"])
            for alias in route.get("aliases") or [primary]:
                alias = str(alias)
                if alias.casefold() == primary.casefold():
                    ignored_by_key.pop(alias.casefold(), None)
                else:
                    ignored_by_key.setdefault(alias.casefold(), alias)
        existing_alias_keys = {
            server.ssh_alias.casefold()
            for server in self.profile.servers
            if server.ssh_alias
        }
        used_ids = {server.id.casefold() for server in self.profile.servers}
        config_path = ""
        if kept_server is not None and kept_server.ssh_config_file:
            config_path = kept_server.ssh_config_file
        elif self.profile.server_config_path:
            config_path = self.profile.server_config_path
        primary_keys = {str(route["primary_alias"]).casefold() for route in routes}
        new_servers: list[ServerProfile] = [
            replace(server, auto_imported=False)
            if server.ssh_alias and server.ssh_alias.casefold() in primary_keys
            else server
            for server in self.profile.servers
        ]
        for route in routes:
            alias = str(route["primary_alias"])
            if alias.casefold() in existing_alias_keys:
                continue
            server_id = _server_id_from_alias(alias, used_ids)
            used_ids.add(server_id.casefold())
            new_servers.append(
                ServerProfile.from_dict(
                    {
                        "id": server_id,
                        "display_name": alias,
                        "backend": (
                            kept_server.backend if kept_server is not None else "direct_ssh"
                        ),
                        "enabled": True,
                        "ssh_alias": alias,
                        "ssh_config_file": route.get("ssh_config_file") or config_path,
                        "auto_detect_backend": True,
                        "auto_imported": False,
                    }
                )
            )
            existing_alias_keys.add(alias.casefold())
        remaining_pending = tuple(
            item
            for item in self.profile.pending_alias_choices
            if item["id"].casefold() != choice["id"].casefold()
        )
        resolved_keys = list(self.profile.resolved_alias_choice_keys)
        if choice["group_key"] not in resolved_keys:
            resolved_keys.append(choice["group_key"])
        updated_profile = replace(
            self.profile,
            servers=tuple(new_servers),
            ignored_ssh_aliases=tuple(ignored_by_key.values()),
            pending_alias_choices=remaining_pending,
            resolved_alias_choice_keys=tuple(resolved_keys),
        )
        persisted = self._persist_local_preferences(
            updated_profile,
            replace_service=True,
            expected_profile=self.profile,
        )
        if not persisted.get("ok"):
            return persisted
        return {
            "ok": True,
            "choice_id": choice["id"],
            "selection": "keep_all",
            "profile": persisted.get("profile"),
        }


    def _consumed_migrate_ids_path(self):
        return self.paths.config / "consumed-migrate-ids.json"

    def _load_consumed_migrate_ids(self) -> set[str]:
        path = self._consumed_migrate_ids_path()
        try:
            raw = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            return set()
        if not isinstance(raw, list):
            return set()
        return {str(item).strip() for item in raw if str(item).strip()}

    def _remember_consumed_migrate_id(self, package_id: str) -> None:
        pid = str(package_id or "").strip()
        if not pid:
            return
        ids = self._load_consumed_migrate_ids()
        ids.add(pid)
        # Keep the list bounded.
        ordered = sorted(ids)[-200:]
        path = self._consumed_migrate_ids_path()
        try:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(json.dumps(ordered, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        except Exception:
            pass

    def list_migrate_export_targets(self) -> dict[str, Any]:
        try:
            return {"ok": True, "servers": list_export_targets(self.profile)}
        except Exception:
            return {"ok": False, "error": "无法列出可带走的服务器", "code": "migrate_targets_failed", "servers": []}

    def export_migrate_bundle(
        self,
        include_secrets: bool = False,
        passphrase: str = "",
        include_private_keys: bool = False,
        server_ids: list[str] | None = None,
        include_preferences: bool = True,
        ttl_seconds: int | None = None,
    ) -> dict[str, Any]:
        """Build a migrate package for QR / file / LAN transfer."""
        try:
            selected = server_ids if server_ids else None
            bundle = build_bundle(
                self.profile,
                secret_store=self.secret_store,
                passphrase=passphrase or None,
                include_secrets=bool(include_secrets),
                include_private_keys=bool(include_private_keys),
                server_ids=selected,
                include_preferences=bool(include_preferences),
                ttl_seconds=ttl_seconds,
            )
            payload = bundle_to_token(bundle)
            file_text = encode_bundle_text(bundle)
            preview = preview_bundle(bundle)
            return {
                "ok": True,
                "preview": preview,
                "token": payload,
                "qr_eligible": token_fits_qr(payload),
                "file_text": file_text,
                "file_name": f"vramradar-migrate-{self.profile.id}.vramradar-migrate",
                "includes_secrets": bool(bundle.get("includes_secrets")),
                "includes_private_keys": bool(bundle.get("includes_private_keys")),
                "includes_preferences": bool(bundle.get("includes_preferences", True)),
                "expires_at": bundle.get("expires_at"),
                "package_id": bundle.get("package_id"),
            }
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "migrate_export_invalid"}
        except Exception:
            return {"ok": False, "error": "无法生成迁移文件", "code": "migrate_export_failed"}

    def preview_migrate_payload(self, text: str = "") -> dict[str, Any]:
        try:
            bundle = parse_migrate_text(text)
            assert_bundle_usable(bundle, consumed_ids=self._load_consumed_migrate_ids())
            return {
                "ok": True,
                "preview": preview_bundle(bundle),
                "needs_passphrase": bool(bundle.get("includes_secrets")),
            }
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "migrate_preview_invalid"}
        except Exception:
            return {"ok": False, "error": "无法读取迁移内容", "code": "migrate_preview_failed"}

    def import_migrate_bundle(
        self,
        text: str = "",
        passphrase: str = "",
        mode: str = "overwrite",
        apply_preferences: bool = True,
    ) -> dict[str, Any]:
        """Import a migrate token or file body (overwrite or merge)."""
        mode_text = str(mode or "overwrite").strip().lower()
        if mode_text not in {"overwrite", "merge"}:
            return {"ok": False, "error": "导入方式无效", "code": "migrate_import_invalid"}
        if not self._profile_mutation_lock.acquire(blocking=False):
            return {
                "ok": False,
                "error": "设置正在保存，请稍后再导入",
                "code": "profile_mutation_busy",
            }
        changed: list[tuple[str, str | None]] = []
        key_warnings: list[str] = []
        try:
            try:
                bundle = parse_migrate_text(text)
                assert_bundle_usable(bundle, consumed_ids=self._load_consumed_migrate_ids())
                incoming = materialize_profile(bundle, target_profile_id=self.profile.id)
                raw_secrets = secrets_for_import(bundle, passphrase or None)
                profile, secrets = rebind_secrets_to_profile(
                    incoming,
                    raw_secrets,
                    target_profile_id=self.profile.id,
                )
                key_warnings = []
                if bundle.get("includes_private_keys"):
                    profile, key_warnings = restore_private_keys(
                        profile,
                        raw_secrets,
                        keys_root=self.paths.config / "migrated-keys",
                    )
                if mode_text == "merge":
                    profile = merge_profiles(
                        self.profile,
                        profile,
                        apply_preferences=bool(apply_preferences) and bool(bundle.get("includes_preferences", True)),
                    )
                    # Keep secrets only for servers present after merge; rebinding already
                    # targeted incoming servers. Existing local secrets for other servers stay.
                elif not bool(apply_preferences) and bool(bundle.get("includes_preferences", True)):
                    # Overwrite servers/secrets but keep local preferences.
                    profile = merge_profiles(self.profile, profile, apply_preferences=False)

            except ConfigError as exc:
                return {"ok": False, "error": str(exc), "code": "migrate_import_invalid"}

            retained_refs = {server.auth_ref for server in profile.servers if server.auth_ref}
            secret_operations: dict[str, str | None] = {ref: value for ref, value in secrets.items()}
            if mode_text == "overwrite":
                for old_server in self.profile.servers:
                    if old_server.auth_ref and old_server.auth_ref not in retained_refs:
                        secret_operations[old_server.auth_ref] = None

            try:
                ordered = sorted(secret_operations.items(), key=lambda item: item[1] is not None)
                for ref, new_value in ordered:
                    previous = self.secret_store.get(ref)
                    changed.append((ref, previous))
                    if new_value is None:
                        self.secret_store.delete(ref)
                    else:
                        self.secret_store.set(ref, new_value)
            except Exception:
                for ref, previous in reversed(changed):
                    try:
                        if previous is None:
                            self.secret_store.delete(ref)
                        else:
                            self.secret_store.set(ref, previous)
                    except Exception:
                        pass
                return {
                    "ok": False,
                    "error": "无法保存密码到系统，迁移未生效",
                    "code": "credential_store_unavailable",
                }

            old_profile = self.profile
            try:
                self.store.save(profile)
                self.service.replace_profile(profile, SnapshotCache(self.paths, profile.id))
                clear_notice = getattr(self.service, "clear_notice", None)
                if callable(clear_notice):
                    clear_notice("server_catalog_sync_failed")
            except Exception:
                try:
                    self.store.save(old_profile)
                    self.service.replace_profile(old_profile, SnapshotCache(self.paths, old_profile.id))
                except Exception:
                    pass
                for ref, previous in reversed(changed):
                    try:
                        if previous is None:
                            self.secret_store.delete(ref)
                        else:
                            self.secret_store.set(ref, previous)
                    except Exception:
                        pass
                return {
                    "ok": False,
                    "error": "迁移未能保存，已恢复原配置",
                    "code": "migrate_import_failed",
                }

            self.profile = profile
            self._configure_usage(profile)
            self._apply_cache_cleanup_schedule()
            self._profile_revision += 1
            self._reset_favorite_alerts_if_changed(old_profile, profile)
            self._reset_task_alerts_if_servers_changed(old_profile, profile)
            tray_controller = self._tray_controller
            if tray_controller is not None:
                tray_controller.refresh_menu()
            if bundle.get("includes_secrets"):
                self._remember_consumed_migrate_id(str(bundle.get("package_id") or ""))
            warnings: list[str] = []
            warnings.extend(key_warnings)
            if bundle.get("includes_secrets"):
                warnings.append(f"已写入 {len(secrets)} 条登录密码到系统凭据库")
            else:
                slots = int(bundle.get("password_slots") or 0)
                if slots:
                    warnings.append(f"原配置有 {slots} 个已保存密码未包含在迁移包中；请在新电脑重新输入")
                warnings.append("SSH 私钥文件不会随迁移复制；请确认本地路径仍可用")
            check = post_import_check(profile, self.secret_store)
            if check.get("missing_pw_count"):
                warnings.append(f"检查：{check['missing_pw_count']} 台服务器缺少登录密码")
            if check.get("missing_key_count"):
                warnings.append(f"检查：{check['missing_key_count']} 台服务器的私钥文件不存在")
            return {
                "ok": True,
                "profile": self._desktop_profile(profile),
                "preview": preview_bundle(bundle),
                "warnings": warnings,
                "mode": mode_text,
                "check": check,
            }
        finally:
            self._profile_mutation_lock.release()

    def start_lan_migrate_transfer(
        self,
        include_secrets: bool = False,
        passphrase: str = "",
        include_private_keys: bool = False,
        server_ids: list[str] | None = None,
        include_preferences: bool = True,
        ttl_seconds: int | None = None,
    ) -> dict[str, Any]:
        """Start a short-lived same-LAN one-shot transfer (no public cloud)."""
        exported = self.export_migrate_bundle(
            include_secrets=include_secrets,
            passphrase=passphrase,
            include_private_keys=include_private_keys,
            server_ids=server_ids,
            include_preferences=include_preferences,
            ttl_seconds=ttl_seconds,
        )
        if not exported.get("ok"):
            return exported
        try:
            payload = str(exported.get("file_text") or "")
            status = get_lan_transfer().start(payload, ttl_seconds=min(int(ttl_seconds or 600), 1800))
            return {
                "ok": True,
                "transfer": status,
                "preview": exported.get("preview"),
                "includes_secrets": exported.get("includes_secrets"),
                "qr_eligible": exported.get("qr_eligible"),
                "token": exported.get("token"),
                "file_text": exported.get("file_text"),
                "file_name": exported.get("file_name"),
            }
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "migrate_lan_invalid"}
        except Exception:
            return {"ok": False, "error": "无法启动同一 Wi‑Fi 传送", "code": "migrate_lan_failed"}

    def lan_migrate_transfer_status(self) -> dict[str, Any]:
        try:
            return {"ok": True, "transfer": get_lan_transfer().status()}
        except Exception:
            return {"ok": False, "error": "无法读取传送状态", "code": "migrate_lan_status_failed", "transfer": {"active": False}}

    def stop_lan_migrate_transfer(self) -> dict[str, Any]:
        try:
            get_lan_transfer().stop()
            return {"ok": True, "transfer": get_lan_transfer().status()}
        except Exception:
            return {"ok": False, "error": "无法停止传送", "code": "migrate_lan_stop_failed"}

    def fetch_lan_migrate_payload(self, url: str = "") -> dict[str, Any]:
        try:
            text = get_lan_transfer().fetch(url)
            bundle = parse_migrate_text(text)
            return {
                "ok": True,
                "text": text,
                "preview": preview_bundle(bundle),
                "needs_passphrase": bool(bundle.get("includes_secrets")),
            }
        except ConfigError as exc:
            return {"ok": False, "error": str(exc), "code": "migrate_lan_fetch_invalid"}
        except Exception:
            return {"ok": False, "error": "无法获取同一 Wi‑Fi 迁移内容", "code": "migrate_lan_fetch_failed"}

    def import_server_config(self, path: str | list[str] = "") -> dict[str, Any]:
        if (
            not self._automatic_import_enabled
            and isinstance(path, str)
            and not path.strip()
        ):
            return {
                "ok": False,
                "error": (
                    "本次运行已通过 --no-auto-import 禁用默认配置查找；"
                    "请手动输入明确的 SSH Config 或 servers.toml 路径"
                ),
                "code": "automatic_import_disabled",
            }
        if not self._profile_mutation_lock.acquire(blocking=False):
            return {
                "ok": False,
                "error": "另一项设置正在保存，请稍后再导入服务器",
                "code": "profile_mutation_busy",
            }
        try:
            return self._import_server_config_locked(path)
        finally:
            self._profile_mutation_lock.release()

    def _import_server_config_locked(self, path: str | list[str] = "") -> dict[str, Any]:
        try:
            removed_candidates: list[ServerProfile] = []
            if isinstance(path, list):
                if not path or not all(isinstance(value, str) and value.strip() for value in path):
                    raise ConfigError("没有可导入的服务器设置文件")
                sources = [resolve_server_config(value) for value in path]
                synchronized, warnings = profile_from_server_configs(
                    self.profile,
                    [source for source in sources if source is not None],
                    removed_candidates=removed_candidates,
                )
                desktop = self._desktop_profile(synchronized)
                return {
                    "ok": True,
                    "path": "",
                    "paths": [str(source) for source in sources],
                    "auto_sync": False,
                    "persisted": False,
                    "validated": False,
                    "servers": desktop["servers"],
                    "removed_servers": self._desktop_profile(replace(synchronized, servers=tuple(removed_candidates)))["servers"],
                    "pending_alias_choices": desktop.get("pending_alias_choices") or [],
                    "warnings": warnings,
                }
            source = resolve_server_config(path or None)
            if source is None:
                raise ConfigError("未发现默认 servers.toml，可手动输入文件地址")
            synchronized, warnings = profile_from_server_configs(
                self.profile, [source], removed_candidates=removed_candidates,
            )
            desktop = self._desktop_profile(synchronized)
            return {
                "ok": True,
                "path": str(source),
                "paths": [str(source)],
                "auto_sync": True,
                "persisted": False,
                "validated": False,
                "servers": desktop["servers"],
                "removed_servers": self._desktop_profile(replace(synchronized, servers=tuple(removed_candidates)))["servers"],
                "pending_alias_choices": desktop.get("pending_alias_choices") or [],
                "warnings": warnings,
            }
        except (ConfigError, OSError) as exc:
            return {"ok": False, "error": str(exc)}

def _server_sync_sources(primary: Path | None) -> list[Path]:
    """Return the exact source set shared by save-time and startup synchronization."""

    if primary is None:
        return resolve_server_configs(include_openssh=True)
    if primary.suffix.casefold() != ".toml":
        return [primary]
    discovered = resolve_server_configs(include_openssh=True)
    return [
        primary,
        *[
            source
            for source in discovered
            if source != primary and source.suffix.casefold() != ".toml"
        ],
    ]


def _recover_matching_openssh_source(
    profile: Profile,
    sources: list[Path],
) -> tuple[Profile, list[str], Path] | None:
    """Recover a legacy/broken catalog only when one SSH source covers it all."""

    active_aliases = {
        server.ssh_alias.casefold()
        for server in profile.servers
        if server.ssh_alias
    }
    if not active_aliases:
        return None
    for source in sources:
        if source.suffix.casefold() == ".toml":
            continue
        try:
            imported, _warnings = import_server_config(source)
        except (ConfigError, OSError):
            continue
        imported_aliases = {
            server.ssh_alias.casefold()
            for server in imported
            if server.ssh_alias
        }
        if not active_aliases.issubset(imported_aliases):
            continue
        synchronized, warnings = profile_from_server_config(profile, source)
        return synchronized, warnings, source
    return None


def profile_recovery_notice(recovery: dict[str, Any], language: str = "zh-CN") -> dict[str, str]:
    """Startup notice for a profile that had to be repaired (see
    ``ProfileStore.load_or_recover``); English UI gets no CJK text."""
    backup = recovery.get("backup") or ""
    dropped = ", ".join(recovery.get("dropped") or [])
    if language == "en":
        message = ("The saved settings file was damaged and has been repaired"
                   + (f" (reset: {dropped})" if dropped and recovery.get("salvaged") else
                      "" if recovery.get("salvaged") else " (defaults restored)")
                   + (f". The original is kept at {backup}" if backup else "") + ".")
    else:
        message = ("\u8bbe\u7f6e\u6587\u4ef6\u5df2\u635f\u574f\uff0c\u5df2\u81ea\u52a8\u4fee\u590d"
                   + (f"\uff08\u5df2\u91cd\u7f6e\uff1a{dropped}\uff09" if dropped and recovery.get("salvaged") else
                      "" if recovery.get("salvaged") else "\uff08\u5df2\u6062\u590d\u9ed8\u8ba4\u8bbe\u7f6e\uff09")
                   + (f"\u3002\u539f\u6587\u4ef6\u4fdd\u5b58\u5728 {backup}" if backup else "") + "\u3002")
    return {"code": "profile_recovered", "severity": "warning", "message": message}


def tray_summary_text(online: int, total: int, total_gpus: int, english: bool) -> str:
    """Tray tooltip line: online servers and GPU count, singular for one GPU."""
    if english:
        return f"{online}/{total} online · {total_gpus} {'GPU' if total_gpus == 1 else 'GPUs'}"
    return f"{online}/{total} 台在线 · {total_gpus} 张 GPU"


def build_runtime(
    profile_id: str,
    home: Path | None,
    *,
    servers_config: Path | None = None,
    automatic_import_enabled: bool = True,
) -> tuple[StoragePaths, ProfileStore, Profile, DashboardService]:
    paths = storage_paths(home)
    logger = configure_logging(paths)
    store = ProfileStore(paths)
    for folder in (paths.config, paths.cache):
        prune_orphan_temporaries(folder)
    first_run = not store.profile_path(profile_id).exists()
    profile, recovery = store.load_or_recover(profile_id)
    if first_run:
        # A fresh profile follows the system UI language (an English Windows
        # or macOS used to start in Chinese); an existing choice is kept.
        profile = replace(profile, ui_language=system_ui_language())
    explicit_source = servers_config is not None
    sources: list[Path] = []
    primary_source: Path | None = None
    startup_notices: list[dict[str, str]] = []
    if recovery is not None:
        logger.warning("profile %s was invalid (%s); kept %s, dropped %s, original copied to %s",
                       profile_id, recovery["error"], "valid settings" if recovery["salvaged"] else "defaults",
                       ",".join(recovery["dropped"]) or "-", recovery["backup"] or "(copy failed)")
        startup_notices.append(profile_recovery_notice(recovery, profile.ui_language))

    try:
        if explicit_source:
            primary_source = resolve_server_config(servers_config)
            sources = _server_sync_sources(primary_source)
        elif automatic_import_enabled and profile.auto_sync_servers and profile.server_config_path:
            primary_source = resolve_server_config(profile.server_config_path)
            sources = _server_sync_sources(primary_source)
        if sources:
            if primary_source is not None and len(sources) > 1:
                import_server_config(primary_source)
            synchronized, warnings = profile_from_server_configs(profile, sources)
            if primary_source is not None and len(sources) > 1:
                # Keep catalog auto-sync while retaining the local OpenSSH
                # source attached during this first multi-source import.
                synchronized = replace(
                    synchronized,
                    server_config_path=str(primary_source),
                    auto_sync_servers=True,
                )
            if synchronized != profile:
                store.save(synchronized)
                profile = synchronized
            for warning in warnings:
                logger.warning("server catalog import: %s", warning)
    except (ConfigError, OSError) as exc:
        if explicit_source:
            raise
        logger.warning("server catalog auto-sync failed: %s", exc)
        recovery_sources = sources
        if not recovery_sources:
            try:
                recovery_sources = resolve_server_configs(include_openssh=True)
            except (ConfigError, OSError):
                recovery_sources = []
        recovered = _recover_matching_openssh_source(profile, recovery_sources)
        if recovered is not None:
            synchronized, warnings, recovered_source = recovered
            store.save(synchronized)
            profile = synchronized
            for warning in warnings:
                logger.warning("server catalog recovery: %s", warning)
            startup_notices.append(
                {
                    "code": "server_catalog_sync_recovered",
                    "severity": "warning",
                    "message": (
                        "原服务器同步文件已失效；已自动改用能够覆盖当前全部服务器的 "
                        f"OpenSSH 配置：{recovered_source}。"
                    ),
                }
            )
        else:
            startup_notices.append(
                {
                    "code": "server_catalog_sync_failed",
                    "severity": "error",
                    "message": (
                        "服务器自动同步失败，当前列表未按本地配置更新："
                        f"{exc}。请在设置中检查服务器配置文件路径和内容。"
                    ),
                }
            )
    secret_store = SecretStore()
    service = DashboardService(
        profile,
        SnapshotCache(paths, profile.id),
        logger=logger,
        secret_store=secret_store,
        startup_notices=startup_notices,
        ssh_recovery=HostSshRecovery(paths.config / "ssh-recovery.json", profile.id),
        ssh_transport=HostSshTransport(paths.config / "ssh-transport.json", profile.id),
        acp_transport=HostAcpTransport(paths.config / "acp-transport.json", profile.id),
    )
    return paths, store, profile, service


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="VRAM Radar: local-first desktop monitor for SSH and Slurm GPU memory")
    parser.add_argument("--profile", default="default", help="local Profile ID")
    parser.add_argument("--home", type=Path, help="override per-user storage root (development and portable testing)")
    parser.add_argument("--servers-config", type=Path, help="import and auto-sync a servers.toml from this address")
    parser.add_argument(
        "--no-auto-import",
        action="store_true",
        help=(
            "disable local server-config discovery and stored startup auto-sync; "
            "an explicit --servers-config path remains available"
        ),
    )
    parser.add_argument("--once", action="store_true", help="print one live JSON snapshot without starting the GUI")
    parser.add_argument("--show-paths", action="store_true", help="print resolved per-user storage paths and exit")
    parser.add_argument("--show-release", action="store_true", help=argparse.SUPPRESS)
    parser.add_argument("--check-updates-json", action="store_true", help=argparse.SUPPRESS)
    parser.add_argument("--download-update-smoke-json", action="store_true", help=argparse.SUPPRESS)
    parser.add_argument("--download-published-update-smoke-json", action="store_true", help=argparse.SUPPRESS)
    parser.add_argument("--debug", action="store_true", help="enable the embedded webview developer tools")
    parser.add_argument("--gui-smoke", action="store_true", help=argparse.SUPPRESS)
    parser.add_argument("--gui-update-smoke", action="store_true", help=argparse.SUPPRESS)
    parser.add_argument("--quit-existing", action="store_true", help=argparse.SUPPRESS)
    parser.add_argument("--wait-pid", type=int, default=0, help=argparse.SUPPRESS)
    parser.add_argument("--start-hidden", action="store_true", help=argparse.SUPPRESS)
    args = parser.parse_args(argv)
    if args.wait_pid > 0:
        # Health self-restart: the previous process is still shutting down.
        _wait_for_process_exit(args.wait_pid, timeout_seconds=60.0)

    if args.show_release:
        print(current_release_tag())
        return 0

    if args.check_updates_json:
        result = check_latest_release()
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0 if result.get("ok") else 1

    if args.download_update_smoke_json or args.download_published_update_smoke_json:
        result = (
            check_latest_release(current_tag="v0.0.0", current_commit="0" * 40)
            if args.download_published_update_smoke_json
            else check_latest_release()
        )
        asset = result.get("asset") if isinstance(result, dict) else None
        if not result.get("ok") or not isinstance(asset, dict):
            print(json.dumps(result, ensure_ascii=False, indent=2))
            return 1
        try:
            destination = download_verified_asset(
                asset,
                storage_paths(args.home).cache / "update-download-smoke",
            )
        except (OSError, RuntimeError, ValueError, TimeoutError, http.client.HTTPException) as exc:
            print(json.dumps({
                "ok": False,
                "code": "update_download_failed",
                "error": str(exc) or "更新下载验证失败",
            }, ensure_ascii=False, indent=2))
            return 1
        print(json.dumps({
            "ok": True,
            "current_version": result.get("current_version"),
            "latest_version": result.get("latest_version"),
            "name": destination.name,
            "size": destination.stat().st_size,
            "sha256": hashlib.sha256(destination.read_bytes()).hexdigest(),
        }, ensure_ascii=False, indent=2))
        return 0

    if args.quit_existing:
        try:
            profile = Profile.empty(args.profile)
        except ConfigError as exc:
            parser.error(str(exc))
        activation_path = storage_paths(args.home).runtime / f"{profile.id}.activation.json"
        existing_pid = _request_existing_instance_process(
            activation_path,
            action="exit",
            timeout_seconds=1,
        )
        if existing_pid is None:
            return 0
        return 0 if _wait_for_process_exit(existing_pid) else 1

    try:
        requested_profile = Profile.empty(args.profile)
    except ConfigError as exc:
        parser.error(str(exc))
    preliminary_paths = storage_paths(args.home)
    activation_path = preliminary_paths.runtime / f"{requested_profile.id}.activation.json"
    instance_lock = InstanceLock(preliminary_paths.runtime / f"{requested_profile.id}.lock")
    try:
        instance_lock.__enter__()
    except InstanceLockUnavailable as exc:
        parser.error(str(exc))
    except InstanceAlreadyRunning:
        if not request_existing_instance(activation_path):
            logging.getLogger("vram_radar").warning(
                "existing instance is still starting or could not be activated"
            )
        return 0

    try:
        paths, store, profile, service = build_runtime(
            args.profile,
            args.home,
            servers_config=args.servers_config,
            automatic_import_enabled=not args.no_auto_import,
        )
    except (ConfigError, OSError) as exc:
        instance_lock.__exit__(None, None, None)
        parser.error(str(exc))

    if args.show_paths:
        print(json.dumps({key: str(getattr(paths, key)) for key in ("config", "cache", "logs", "runtime")}, indent=2))
        instance_lock.__exit__(None, None, None)
        return 0
    if args.once:
        print(json.dumps(service.refresh(force=True), ensure_ascii=False, indent=2))
        instance_lock.__exit__(None, None, None)
        return 0

    try:
        import webview
    except ImportError as exc:
        instance_lock.__exit__(None, None, None)
        parser.error("pywebview is not installed; run the maintained uv environment or install the packaged App")
        raise AssertionError from exc

    api = AppApi(
        profile,
        store,
        paths,
        service,
        automatic_import_enabled=not args.no_auto_import,
        restart_arguments=[
            "--profile",
            profile.id,
            *(["--home", str(args.home.resolve())] if args.home is not None else []),
            *(["--no-auto-import"] if args.no_auto_import else []),
        ],
    )
    update_smoke_completed = threading.Event()
    update_smoke_result: dict[str, Any] = {}
    if args.gui_update_smoke:
        # Only the disposable packaged smoke enables this diagnostic timer.
        # Capture native bridge/shutdown stalls before the outer validator kills it.
        import faulthandler
        smoke_trace = (paths.logs / "gui-update-smoke-trace.log").open("w", encoding="utf-8")
        faulthandler.enable(file=smoke_trace)
        faulthandler.dump_traceback_later(40.0, file=smoke_trace)

        def observe_update_smoke(value: dict[str, Any]) -> None:
            update_smoke_result.clear()
            update_smoke_result.update(value)
            update_smoke_completed.set()

        api._bind_update_check_observer(observe_update_smoke)
    index_path = resource_path("web/index.html")
    icon_path = resource_path("assets/app-icon.png")
    activation_path = paths.runtime / f"{profile.id}.activation.json"
    try:
        with instance_lock:
            activation_requested = threading.Event()
            exit_requested = threading.Event()
            activation_stopped = threading.Event()
            window: Any = None
            shutdown: WindowShutdownCoordinator | None = None
            with ActivationServer(
                activation_path,
                activation_requested.set,
                exit_requested.set,
                # The endpoint is published before the native window finishes
                # starting so a second launch can be coalesced. Until the
                # lifecycle coordinator exists the only safe probe result is
                # NOT_READY; afterwards every JS probe shares its operation
                # lock with restore, hide and destroy.
                on_probe=lambda: (
                    shutdown.frontend_is_ready() if shutdown is not None else False
                ),
            ):
                state_store = WindowStateStore(paths)
                window_state = WindowStateController(
                    state_store,
                    normal_state=lambda: native_window_is_normal(window),
                    # AppKit NSWindow state must only be queried from the UI
                    # event path.  The debounce callback runs on a
                    # ``threading.Timer`` worker, so macOS trusts the normal
                    # state already validated by ``on_resized`` plus explicit
                    # minimized/maximized suspension events.  Windows keeps
                    # the second probe to defeat WinForms event reordering.
                    recheck_normal_state_on_commit=sys.platform != "darwin",
                )
                initial_geometry = window_state.geometry
                window = webview.create_window(
                    "VRAM Radar",
                    url=index_path.as_uri(),
                    js_api=api,
                    width=initial_geometry.width,
                    height=initial_geometry.height,
                    resizable=True,
                    min_size=(MIN_WINDOW_WIDTH, MIN_WINDOW_HEIGHT),
                    background_color="#071017",
                    hidden=bool(args.start_hidden),
                )
                window_state.attach(window)
                # ``before_show`` is a synchronous pywebview lifecycle event;
                # WinForms caption properties must be set on its native UI
                # thread rather than from the asynchronous ``shown`` event.
                window.events.before_show += lambda: configure_windows_native_chrome(window)
                def _on_windows_shown() -> None:
                    refresh_windows_taskbar(window)
                    configure_windows_webview_zoom(window)
                window.events.shown += _on_windows_shown
                shutdown = WindowShutdownCoordinator(
                    window,
                    activation_requested,
                    activation_stopped,
                    preferred_geometry=lambda: window_state.geometry,
                    before_destroy=window_state.close,
                )
                worker = threading.Thread(
                    target=activation_worker,
                    args=(
                        window,
                        activation_requested,
                        exit_requested,
                        activation_stopped,
                        shutdown.request,
                        shutdown.restore,
                    ),
                    name="vram-radar-window-activation",
                    daemon=True,
                )
                shutdown.bind_worker(worker)
                tray_controller: WindowsTrayController | None = None
                usage_surface: CodexUsageSurface | None = None
                macos_notification_bound = False
                gui_smoke = args.gui_smoke or args.gui_update_smoke
                if not gui_smoke and sys.platform in {"win32", "darwin"}:
                    def show_usage_settings() -> None:
                        shutdown.restore(lambda: window.evaluate_js(
                            "api.get_profile().then(profile => { acceptProfile(profile);"
                            "openSettings({forceNormal:true}); ui.extensionsSettings.open=true;"
                            "ui.extensionsSettings.scrollIntoView({block:'nearest'}); });"
                        ))

                    def disable_usage_surface() -> None:
                        with api._profile_mutation_lock:
                            api.save_codex_usage_settings(False, api.profile.codex_executable, api._profile_revision)

                    usage_surface = CodexUsageSurface(
                        window, api._codex_usage.snapshot, language=lambda: api.profile.ui_language,
                        open_settings=show_usage_settings,
                        display_options=lambda: {"codex_time_format": api.profile.codex_time_format,
                                                 "usage_background": api.profile.usage_background,
                                                 "usage_labels": api.profile.usage_labels,
                                                 "usage_sort_urgency": bool(api.profile.usage_sort_urgency),
                                                 "usage_show_trend": bool(api.profile.usage_show_trend),
                                                 "profile_id": api.profile.id},
                        save_display=api.save_codex_display,
                        open_home=lambda: shutdown.restore(lambda: window.evaluate_js(
                            "document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());"
                        )),
                        refresh=lambda: (api.get_codex_usage(True), api.get_usage_providers(True)),
                        disable=disable_usage_surface,
                        providers=api.get_usage_providers, save_providers=api.save_usage_providers,
                        save_consent=api.save_usage_session_consent,
                        rescan=lambda: api.get_usage_providers(True),
                        quit_application=shutdown.request,
                    )
                    window.events.loaded += usage_surface.start

                    def close_native_surfaces() -> None:
                        usage_surface.stop()
                        window_state.close()

                    shutdown.before_destroy = close_native_surfaces
                if sys.platform == "win32" and not gui_smoke:
                    candidate: WindowsTrayController | None = None

                    def notification_status() -> str:
                        snapshot = service.snapshot()
                        summary = snapshot.get("summary", {})
                        if service.is_paused():
                            return (
                                "Automatic monitoring paused"
                                if api.profile.ui_language == "en"
                                else "自动监控已暂停"
                            )
                        online = int(summary.get("online_servers") or 0)
                        total = int(summary.get("total_servers") or 0)
                        total_gpus = int(summary.get("total_gpus") or 0)
                        return tray_summary_text(online, total, total_gpus, api.profile.ui_language == "en")

                    def toggle_monitoring() -> None:
                        if service.is_paused():
                            service.resume()
                            service.request_refresh(force=True)
                        else:
                            service.pause()
                        if candidate is not None:
                            candidate.refresh_menu()

                    def show_settings() -> None:
                        shutdown.restore(
                            lambda: window.evaluate_js(
                                "document.getElementById('settings-button')?.click()"
                            )
                        )

                    candidate = WindowsTrayController(
                        window,
                        icon_path,
                        refresh_application=lambda: service.request_refresh(force=True),
                        open_settings=show_settings,
                        toggle_pause=toggle_monitoring,
                        is_paused=service.is_paused,
                        status_text=notification_status,
                        language=lambda: api.profile.ui_language,
                        close_behavior=lambda: (
                            "exit" if api.profile.close_behavior == "exit" else "hide"
                        ),
                        before_exit=shutdown.request,
                        restore_application=shutdown.restore,
                        hide_application=shutdown.hide,
                    )
                    try:
                        candidate.start()
                        tray_controller = candidate
                        shutdown.bind_tray_controller(candidate)
                        api.bind_tray_controller(candidate)
                        api.bind_notification_callback(candidate.notify)
                    except Exception:
                        logging.getLogger("vram_radar").exception("failed to start the Windows notification icon")
                elif sys.platform == "darwin" and not gui_smoke:
                    api.bind_notification_callback(show_macos_notification)
                    macos_notification_bound = True
                non_tray_closing_handler: Callable[[], bool] | None = None
                if tray_controller is None:
                    def non_tray_closing_handler() -> bool:
                        if (sys.platform == "darwin" and usage_surface is not None
                                and usage_surface.active and api.profile.close_behavior == "tray"
                                and not shutdown.shutdown_ready.is_set()):
                            shutdown.hide()
                            return False
                        return shutdown.on_closing()
                    window.events.closing += non_tray_closing_handler
                worker.start()
                housekeeper = None if gui_smoke else start_housekeeping(
                    api, paths, profile.id, window, exit_requested, lambda: usage_surface)
                smoke_result: dict[str, Any] = {}
                smoke_worker: threading.Thread | None = None
                if gui_smoke:
                    smoke_worker = threading.Thread(
                        target=window_smoke_worker,
                        args=(
                            window,
                            smoke_result,
                            30.0 if args.gui_update_smoke else 20.0,
                            shutdown.request,
                            args.gui_update_smoke,
                            update_smoke_completed,
                            update_smoke_result,
                        ),
                        name="vram-radar-gui-smoke",
                        daemon=True,
                    )
                    smoke_worker.start()
                webview_storage = None
                if sys.platform == "win32":
                    prune_webview_sessions(paths.cache)
                    webview_storage = webview_storage_path(paths.cache)
                start_options = webview_start_options(args.debug, icon_path, webview_storage)
                try:
                    webview.start(**start_options)
                finally:
                    if housekeeper is not None:
                        housekeeper.stop()
                    shutdown.request()
                    api._codex_usage.close()
                    api._usage_providers.close()
                    api._bind_update_check_observer(None)
                    # Keep the smoke-only timer armed through interpreter shutdown:
                    # native bridge threads can outlive webview.start().
                    if not shutdown.wait(timeout=15):
                        logging.getLogger("vram_radar").error(
                            "desktop shutdown did not finish within 15 seconds"
                        )
                    if tray_controller is not None:
                        api.bind_notification_callback(None)
                        api.bind_tray_controller(None)
                        tray_controller.stop()
                    else:
                        if macos_notification_bound:
                            api.bind_notification_callback(None)
                        if non_tray_closing_handler is not None:
                            try:
                                window.events.closing -= non_tray_closing_handler
                            except (ValueError, AttributeError):
                                pass
                    if smoke_worker is not None:
                        smoke_worker.join(timeout=1)
                if gui_smoke and not smoke_result.get("shown"):
                    smoke_error = smoke_result.get("error") or "desktop window smoke failed"
                    logging.getLogger("vram_radar").error("%s", smoke_error)
                    print(smoke_error, file=sys.stderr)
                    return 1
    except InstanceAlreadyRunning:
        if not request_existing_instance(activation_path):
            logging.getLogger("vram_radar").warning("existing instance is still starting or could not be activated")
        return 0
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
