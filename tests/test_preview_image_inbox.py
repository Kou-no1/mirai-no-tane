import json
import pathlib
import subprocess
import tempfile
import unittest
import zipfile
from tools.preview_image_inbox import archive_path, select_upload, BRANCH
from tools.image_inbox import unpack_archive

class PreviewInboxTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = pathlib.Path(self.tmp.name)
        self.git("init", "-q")
        self.git("config", "user.email", "fixture@example.invalid")
        self.git("config", "user.name", "fixture")
        (self.root / "base.txt").write_text("base")
        self.git("add", "base.txt")
        self.git("commit", "-qm", "base")
        self.before = self.git("rev-parse", "HEAD")
    def tearDown(self):
        self.tmp.cleanup()
    def git(self, *args):
        return subprocess.check_output(["git", *args], cwd=self.root).decode().strip()
    def upload(self, name="incoming-preview-images/staged/baker.zip", extra=False):
        p = self.root / name
        p.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(p, "w") as z:
            z.writestr("batch.json", json.dumps({"schemaVersion":1,"items":[{"kind":"visual","id":"deep-place-baker"}]}))
            z.writestr("images/visual/deep-place-baker.webp", b"test fixture; decoding is a separate gate")
        self.git("add", name)
        if extra:
            (self.root / "base.txt").write_text("changed")
            self.git("add", "base.txt")
        self.git("commit", "-qm", "upload")
        return {"ref":"refs/heads/"+BRANCH,"before":self.before,"after":self.git("rev-parse","HEAD")}
    def test_exact_preview_upload(self):
        event=self.upload()
        obj,name=select_upload(event,cwd=self.root)
        self.assertEqual(obj,event["after"]+":"+name)
        self.assertEqual(unpack_archive(self.root/name,self.root/"out"),1)
        self.assertTrue((self.root/"out/images/visual/deep-place-baker.webp").is_file())
    def test_wrong_branch_or_reviewed_path_rejected(self):
        for name in ["../test.zip","incoming-images/reviewed/x.zip","incoming-preview-images/reviewed/x.zip","incoming-preview-images/staged/../x.zip","incoming-preview-images/staged/x.js"]:
            with self.assertRaises(ValueError):
                archive_path(name)
        event=self.upload()
        event["ref"]="refs/heads/main"
        with self.assertRaises(ValueError):
            select_upload(event,cwd=self.root)
    def test_zip_with_other_changes_rejected(self):
        with self.assertRaises(ValueError):
            select_upload(self.upload(extra=True),cwd=self.root)
    def test_stale_checkout_rejected(self):
        event=self.upload()
        self.git("checkout","-q",self.before)
        with self.assertRaises(ValueError):
            select_upload(event,cwd=self.root)

if __name__ == "__main__":
    unittest.main()
