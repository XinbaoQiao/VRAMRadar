"""Execute the real editor and transfer functions with synthetic form controls."""
import json
from pathlib import Path
import shutil
import subprocess
import unittest


@unittest.skipUnless(shutil.which("node"), "Node required")
class EditorTests(unittest.TestCase):
    def evaluate(self, names, script):
        source = (Path(__file__).parents[1] / "src/vram_radar/web/app.js").read_text(encoding="utf8")
        functions = []
        for name in names:
            start = source.index("function " + name + "(")
            start = source.rfind("\n", 0, start) + 1
            functions.append(source[start:source.index("\n}\n", start) + 3])
        result = subprocess.run([shutil.which("node"), "-e", "\n".join(functions) + script],
                                capture_output=True, encoding="utf8", timeout=20)
        self.assertEqual(result.returncode, 0, result.stderr)
        return json.loads(result.stdout)

    def test_timeout_roundtrip_and_clear_slurm(self):
        result = self.evaluate(["invalidServerDraft", "collectProfile", "collectPasswordUpdates"], """
const saved = {id:'x', display_name:'X', backend:'slurm_ssh', host:'x.test',
  slurm_module:'old', connect_timeout_seconds:10};
const draft = {...saved, slurm_module:''};
const settingsServerDrafts=[draft], currentProfile={servers:[saved]}, serverNavigatorSide='left';
const ui = new Proxy({}, {get:()=>({value:'',checked:false})});
const pendingIgnoredSshAliases=[], importAliasChoiceDrafts=[], sshAliasKey=x=>x;
function syncVisibleServerDrafts(){}
const checks = ['',0,2,3,5.5,60,61].map(value=>{
  draft.connect_timeout_seconds=String(value);
  return invalidServerDraft()?.field || collectProfile().servers[0].connect_timeout_seconds;
});
draft.port=0;
draft.connect_timeout_seconds='60';
const portField=invalidServerDraft().field;
const cleared=!collectProfile().servers[0].slurm_module;
draft.backend='local'; draft._password='synthetic';
console.log(JSON.stringify([checks,portField,cleared,collectPasswordUpdates()]));
""")
        bad = "connect_timeout_seconds"
        self.assertEqual(result, [[bad, bad, bad, 3, bad, 60, bad], "port", True, {}])

    def test_auto_backend_and_unsaved_settings(self):
        result = self.evaluate(["serverEditorHasUnsavedConnectionChanges"], """
const saved={id:'x',backend:'slurm_ssh',auto_detect_backend:true,port:22,connect_timeout_seconds:10};
const fields={...saved,backend:'auto'};
const editor={querySelector:s=>({value:String(fields[s.split('"')[1]]??''),checked:false})};
const changed=()=>serverEditorHasUnsavedConnectionChanges(editor,saved);
const first=changed(); fields.connect_timeout_seconds=60; const second=changed();
fields.connect_timeout_seconds=10; fields.slurm_module='slurm';
console.log(JSON.stringify([first,second,changed()]));
""")
        self.assertEqual(result, [False, True, True])

    def test_late_poll_cannot_overwrite_new_transfer(self):
        result = self.evaluate(["refreshLanTransferStatus"], """
let migrateLanPollTimer=1,migrateLanPollPending=false,calls=0,updates=0,resolve;
const api={lan_migrate_transfer_status:()=>{calls++;return new Promise(r=>resolve=r)}};
function renderLanTransferStatus(){updates++}
(async()=>{
  const old=refreshLanTransferStatus(); await refreshLanTransferStatus();
  migrateLanPollTimer=2; resolve({transfer:{active:false}}); await old;
  console.log(JSON.stringify([calls,updates,migrateLanPollTimer,migrateLanPollPending]));
})();
""")
        self.assertEqual(result, [1, 0, 2, False])

    def test_edit_during_connection_check_discards_late_result(self):
        result = self.evaluate(["testServerEditorConnection", "clearConnectionTestResult"], """
let resolve;
const api={test_connection:()=>new Promise(r=>resolve=r)};
const currentProfile={servers:[{id:'x'}]};
const serverEditorHasUnsavedConnectionChanges=()=>false;
const output={replaceChildren(){this.innerHTML='';}},button={};
const editor={dataset:{originalId:'x'},querySelector:s=>s==='.connection-test-result'?output:button};
(async()=>{
  const test=testServerEditorConnection(editor);
  clearConnectionTestResult(editor);
  resolve({ok:true}); await test;
  console.log(JSON.stringify([output.hidden,output.innerHTML,button.disabled]));
})();
""")
        self.assertEqual(result, [True, "", False])
