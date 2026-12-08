"""Validate an offline career learning-pack workspace before generating previews.
Never grants publication, rights, specialist review, or sales approval.
"""
from pathlib import Path
import argparse
import hashlib
import json
import re


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def validate(workspace, job, complete=False, decode=False):
    require(re.fullmatch(r"[a-z][a-z0-9-]*", job) is not None, "Invalid occupation ID")
    root = Path(workspace).resolve()
    data = read_json(root / (job + ".json"))
    require(isinstance(data, dict) and data.get("id") == job, "Occupation ID mismatch")
    text_fields = ("number", "name", "theme", "color", "subtitle", "overview", "observe", "flow_title", "flow_intro", "flow_tip", "connection_intro", "source_url", "source_title", "source_scope", "safety", "activity")
    require(all(isinstance(data.get(k), str) and data[k].strip() for k in text_fields), "Missing or invalid required text")
    require(re.fullmatch(r"#[0-9a-fA-F]{6}", data["color"]) is not None, "Invalid theme color")
    require(data["source_url"].startswith("https://"), "Source must be HTTPS")
    def rows(key, count, width):
        v = data.get(key)
        require(isinstance(v, list) and len(v) == count, f"{key}: expected {count} rows")
        require(all(isinstance(row, list) and len(row) == width for row in v), f"{key}: wrong row shape")
        return v
    for key, count, width in (("scenes", 4, 2), ("tools", 3, 3)):
        require(all(isinstance(v, str) and v.strip() for row in rows(key, count, width) for v in row), f"{key}: missing text")
    questions = rows("questions", 8, 4)
    require(all(all(isinstance(v, str) and v.strip() for v in row[:3]) and type(row[3]) is int and 1 <= row[3] <= 4 for row in questions), "Invalid question, answer, or writing-space size")
    require(isinstance(data.get("connection"), list) and len(data["connection"]) == 3 and all(isinstance(v, str) and v.strip() for v in data["connection"]), "Invalid career connections")
    ids = [f"deep-place-{job}"] + [f"deep-scene-{job}-{i}" for i in range(1, 5)] + [f"deep-tool-{job}-{i}" for i in range(1, 4)]
    directory = root / "assets" / job
    manifest = read_json(directory / "manifest.json")
    require(isinstance(manifest, dict) and manifest.get("schemaVersion") == 1 and isinstance(manifest.get("items"), list), "Invalid image manifest")
    seen = set()
    for item in manifest["items"]:
        require(isinstance(item, dict), "Invalid image record")
        key = item.get("id")
        require(isinstance(key, str) and key in ids and key not in seen, "Duplicate or unexpected image ID")
        require(item.get("generator") == "GPT Images" and isinstance(item.get("generationId"), str) and item["generationId"].strip(), f"{key}: missing generation provenance")
        original = item.get("original")
        require(isinstance(original, dict), f"{key}: missing original metadata")
        w, h, size = (original.get(k) for k in ("width", "height", "bytes"))
        require(all(type(x) is int and x > 0 for x in (w, h, size)), f"{key}: invalid original metadata")
        require(re.fullmatch(r"[0-9a-f]{64}", str(original.get("sha256"))) is not None, f"{key}: invalid SHA-256")
        target = 1.5 if key.startswith("deep-place-") else 4/3
        require(abs(w/h-target)<0.01 and w>=(1200 if target==1.5 else 960) and h>=(800 if target==1.5 else 720), f"{key}: wrong aspect ratio or dimensions")
        path = directory / (key + ".png")
        require(path.is_file() and path.stat().st_size == size and digest(path) == original["sha256"], f"{key}: missing or altered PNG")
        if decode:
            from PIL import Image
            with Image.open(path) as image:
                require(image.format == "PNG" and image.size == (w, h), f"{key}: unexpected decoded format or dimensions")
                image.load()
        seen.add(key)
    missing = [key for key in ids if key not in seen]
    require(not complete or not missing, f"Incomplete image set: {len(seen)}/8; missing: {', '.join(missing)}")
    return {"job": job, "image_count": len(seen), "missing": missing, "image_complete": not missing, "decoded": decode, "release_approved": False, "review_status": "unverified; publication and sales require separate approval"}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("workspace", type=Path)
    parser.add_argument("job")
    parser.add_argument("--require-complete", action="store_true")
    parser.add_argument("--decode", action="store_true", help="Decode PNGs using Pillow")
    args = parser.parse_args()
    try:
        print(json.dumps(validate(args.workspace, args.job, args.require_complete, args.decode), ensure_ascii=False, indent=2))
    except (ValueError, OSError, KeyError, TypeError) as exc:
        parser.exit(1, f"Preflight failed: {exc}\n")
