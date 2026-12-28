## VRAM Radar 1.0.9 更新说明

- 在「设置 → 服务器 → 登录与高级设置」中为每台 SSH 服务器设置 3–60 秒的连接超时。经过中转时可以适当延长。升级会保留已有设置。
- 连接测试按阶段显示结果。修改连接参数后，旧结果会自动清除。修复自动识别模式误报未保存修改、清空 Slurm 设置后旧值再次出现的问题。
- 改善侧栏跳转、窗口恢复、Windows 任务栏定位及云任务列表显示。修复部分大页云任务响应读取失败的问题。
- 改进异常缓存处理和局域网迁移进度刷新。服务器恢复后再次断线时，日志会记录新的故障。

下载 Windows x64 安装程序 `VRAMRadar-Setup-1.0.9.exe` 或包含 Apple Silicon 与 Intel 版本的 `VRAMRadar-1.0.9-macos.zip`。Windows 安装程序未签名，macOS 应用未签名、未经公证。首次启动时可能出现 SmartScreen 或 Gatekeeper 提示。请核验来源，Mac 用户可在 Finder 中右键选择「打开」。请勿全局关闭系统保护。

<!-- vram-radar:whats-new
{"show_whats_new":true,
 "zh":["每台 SSH 服务器可单独设置 3–60 秒连接超时。","连接测试按阶段显示，编辑参数会清除旧结果。","改善侧栏跳转、窗口恢复和云任务列表显示。"],
 "en":["Adjust the SSH connection timeout per server from 3 to 60 seconds.","See connection results by stage. Editing settings clears stale results.","Improved sidebar navigation, window restoration and cloud job lists."]}
-->

---

## VRAM Radar 1.0.9 release notes

- Set a 3–60 second timeout for each SSH server under Settings → Servers. Allow more time for jump hosts if needed. Existing settings are preserved.
- See connection results by stage. Editing connection details clears stale results. Fixed false unsaved changes in automatic mode and problems clearing Slurm settings.
- Improved sidebar navigation, window restoration, Windows taskbar placement and cloud job lists. Fixed rejection of valid larger job pages.
- Improved handling of damaged caches and overlapping LAN transfer checks. New outages are logged after a server recovers.

Download `VRAMRadar-Setup-1.0.9.exe` for Windows x64 or `VRAMRadar-1.0.9-macos.zip` for Apple Silicon and Intel. The Windows installer is unsigned. The macOS apps are unsigned and unnotarized. SmartScreen or Gatekeeper may prompt on first launch. Verify the source and use Finder’s Open action on Mac. Keep system protections enabled.
