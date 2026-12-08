"""Synthetic fixtures only; no private manuscript or production image."""
import importlib.util
import hashlib
import json
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("pack_preflight", Path(__file__).resolve().parents[1] / "tools" / "learning-pack-preflight.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class TestPackPreflight(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.assets = self.root / "assets" / "fixture"
        self.assets.mkdir(parents=True)
        keys = "number name theme color subtitle overview observe flow_title flow_intro flow_tip connection_intro source_url source_title source_scope safety activity".split()
        self.data = dict.fromkeys(keys, "Fixture")
        self.data.update(id="fixture", color="#123456", source_url="https://example.invalid", scenes=[["a", "b"]]*4, tools=[["a","b","c"]]*3, questions=[["q", "prompt", "answer", 2]]*8, connection=["x","y","z"])
        self.write_data()
        self.write_manifest([])

    def write_data(self):
        (self.root / "fixture.json").write_text(json.dumps(self.data), encoding="utf-8")

    def write_manifest(self, items):
        (self.assets / "manifest.json").write_text(json.dumps({"schemaVersion": 1, "items": items}), encoding="utf-8")

    def item(self):
        # A byte fixture for metadata/hash tests. Not a valid or generated image.
        payload = b"test fixture, not a PNG"
        key = "deep-place-fixture"
        (self.assets / (key+".png")).write_bytes(payload)
        return {"id": key, "generator": "GPT Images", "generationId": "synthetic-fixture", "original": {"width": 1200, "height": 800, "bytes": len(payload), "sha256": hashlib.sha256(payload).hexdigest()}}

    def test_draft_has_eight_missing_and_no_approval(self):
        report = module.validate(self.root, "fixture")
        self.assertEqual(len(report["missing"]), 8)
        self.assertFalse(report["release_approved"])
        self.assertFalse(report["decoded"])
        with self.assertRaisesRegex(ValueError, "Incomplete image set"):
            module.validate(self.root, "fixture", complete=True)

    def test_bad_questions_and_color_rejected(self):
        self.data["questions"][0] = ["q","p","a",True]
        self.write_data()
        with self.assertRaisesRegex(ValueError, "Invalid question"):
            module.validate(self.root,"fixture")
        self.data["questions"][0] = ["q","p","a",2]
        self.data["color"] = "not a color"
        self.write_data()
        with self.assertRaisesRegex(ValueError, "Invalid theme color"):
            module.validate(self.root,"fixture")

    def test_hash_and_duplicate_rejected(self):
        item = self.item()
        self.write_manifest([item])
        self.assertEqual(module.validate(self.root,"fixture")["image_count"], 1)
        self.write_manifest([item,item])
        with self.assertRaisesRegex(ValueError,"Duplicate"):
            module.validate(self.root,"fixture")
        self.write_manifest([item])
        (self.assets / (item["id"]+".png")).write_bytes(b"altered")
        with self.assertRaisesRegex(ValueError,"altered PNG"):
            module.validate(self.root,"fixture")

    def test_path_traversal_rejected(self):
        with self.assertRaisesRegex(ValueError, "Invalid occupation ID"):
            module.validate(self.root, "../fixture")
