import io
import json
import pathlib
import stat
import tempfile
import unittest
import zipfile
from tools.image_inbox import archive_mode, unpack_archive

class InboxTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = pathlib.Path(self.temp.name)
        self.batch = {"schemaVersion": 1, "items": [{"kind": "job", "id": "teacher"}]}
    def tearDown(self):
        self.temp.cleanup()
    def make(self, extras=(), batch=None, include_image=True):
        archive = self.root / "batch.zip"
        with zipfile.ZipFile(archive, "w", compression=zipfile.ZIP_DEFLATED) as z:
            z.writestr("batch.json", json.dumps(self.batch if batch is None else batch))
            if include_image:
                z.writestr("images/job/teacher.webp", b"unit-test placeholder")
            for name, content in extras:
                z.writestr(name, content)
        return archive
    def test_modes(self):
        self.assertEqual(archive_mode("incoming-images/reviewed/phase7D.zip"), "reviewed")
        self.assertEqual(archive_mode("incoming-images/staged/phase7D.zip"), "staged")
        for x in ("../../a.zip", "incoming-images/reviewed/../a.zip", "incoming-images/reviewed/x.sh", "incoming-images/reviewed/x/y.zip"):
            with self.assertRaises(ValueError):
                archive_mode(x)
    def test_valid_zip_only_extracts_manifest_and_images(self):
        archive = self.make([("README_登録手順.md", b"instructions"), ("images/visual/", b"")])
        out = self.root / "out"
        self.assertEqual(unpack_archive(archive, out), 1)
        self.assertEqual((out / "images/job/teacher.webp").read_bytes(), b"unit-test placeholder")
        self.assertFalse((out / "README_登録手順.md").exists())
    def test_reject_traversal_executable_unlisted_and_oversize(self):
        for name, content in [("../escape", b"bad"), ("images/job/../../sw.js", b"bad"), ("script.js", b"bad"), ("images/visual/unknown.webp", b"extra"), ("README.md", b"x" * (512 * 1024 + 1))]:
            out = self.root / "out"
            with self.assertRaises(ValueError):
                unpack_archive(self.make([(name, content)]), out)
            self.assertFalse(out.exists())
    def test_reject_symlinks(self):
        info = zipfile.ZipInfo("images/job/teacher.webp")
        info.create_system = 3
        info.external_attr = (stat.S_IFLNK | 0o777) << 16
        with self.assertRaises(ValueError):
            unpack_archive(self.make([(info, b"../../sw.js")], include_image=False), self.root / "out")
    def test_reject_duplicate_ids_and_missing_images(self):
        for batch, include in [({"schemaVersion":1,"items":self.batch["items"]*2}, True), (self.batch, False), ({"schemaVersion":1,"items":[{"kind":"job","id":"../teacher"}]}, False)]:
            with self.assertRaises(ValueError):
                unpack_archive(self.make(batch=batch, include_image=include), self.root / "out")

if __name__ == "__main__":
    unittest.main()
