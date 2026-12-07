"""Read only the designated ZIP from the image inbox and safely unpack it."""
import argparse
import json
import os
import pathlib
import re
import stat
import subprocess
import zipfile

MAX_ZIP = 20 * 1024 * 1024
MAX_TOTAL = 60 * 1024 * 1024
MAX_IMAGE = 550000
MAX_META = 512 * 1024
ID = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*\Z")
ARCHIVE = re.compile(r"incoming-images/(reviewed|staged)/[A-Za-z0-9][A-Za-z0-9_.-]{0,110}\.zip\Z")
IMAGE = re.compile(r"images/(job|visual)/([a-z0-9]+(?:-[a-z0-9]+)*)\.webp\Z")
DOCS = {"README.md", "README_登録手順.md", "README.txt"}
DIRS = {"images/", "images/job/", "images/visual/"}

def archive_mode(name):
    match = ARCHIVE.fullmatch(name) if isinstance(name, str) else None
    if not match:
        raise ValueError("Archive must be incoming-images/reviewed/<name>.zip or incoming-images/staged/<name>.zip")
    return match.group(1)

def git(*args):
    return subprocess.check_output(["git", *args])

def select_archive(event, event_name, branch_sha):
    if event_name == "workflow_dispatch":
        name = event.get("inputs", {}).get("archive", "")
        return branch_sha, name, archive_mode(name)
    if event_name != "push" or event.get("ref") != "refs/heads/image-inbox":
        raise ValueError("Only image-inbox pushes or manual dispatch are supported")
    before, after = event.get("before", ""), event.get("after", "")
    if not all(re.fullmatch(r"[0-9a-f]{40}", x) and x != "0"*40 for x in (before, after)):
        raise ValueError("Cannot determine uploaded commit; use manual dispatch")
    subprocess.run(["git", "merge-base", "--is-ancestor", after, branch_sha], check=True)
    changed = git("diff", "--no-renames", "--diff-filter=AM", "--name-only", "-z", before, after, "--", "incoming-images/").decode("utf-8").split("\0")
    archives = [x for x in changed if ARCHIVE.fullmatch(x)]
    if len(archives) != 1:
        raise ValueError("Upload exactly one new or changed ZIP per commit; use manual dispatch to retry")
    return after, archives[0], archive_mode(archives[0])

def unpack_archive(archive, output):
    archive, output = pathlib.Path(archive), pathlib.Path(output)
    if archive.stat().st_size > MAX_ZIP:
        raise ValueError("ZIP exceeds 20 MiB")
    with zipfile.ZipFile(archive) as z:
        entries = {}
        if len(z.infolist()) > 110:
            raise ValueError("Too many ZIP entries")
        for info in z.infolist():
            name = info.filename
            if name in entries or "\\" in name or "\x00" in name or info.flag_bits & 1:
                raise ValueError("Duplicate, invalid or encrypted ZIP entry")
            mode = stat.S_IFMT(info.external_attr >> 16)
            if info.is_dir():
                if name not in DIRS or mode not in (0, stat.S_IFDIR):
                    raise ValueError("Unexpected directory: " + name)
            elif mode not in (0, stat.S_IFREG) or not (name == "batch.json" or name in DOCS or IMAGE.fullmatch(name)):
                raise ValueError("Unexpected file or symlink: " + name)
            limit = MAX_IMAGE if IMAGE.fullmatch(name) else MAX_META
            if info.file_size > limit:
                raise ValueError("Entry exceeds size limit: " + name)
            entries[name] = info
        if sum(i.file_size for i in entries.values()) > MAX_TOTAL:
            raise ValueError("Expanded ZIP too large")
        if "batch.json" not in entries:
            raise ValueError("Missing batch.json")
        def read(name, limit):
            with z.open(entries[name]) as stream:
                content = stream.read(limit + 1)
            if len(content) > limit or len(content) != entries[name].file_size:
                raise ValueError("Invalid expanded size: " + name)
            return content
        metadata = read("batch.json", MAX_META)
        batch = json.loads(metadata)
        items = batch.get("items") if isinstance(batch, dict) else None
        if not isinstance(batch, dict) or batch.get("schemaVersion") != 1 or not isinstance(items, list) or not 1 <= len(items) <= 100:
            raise ValueError("Invalid batch schema or item count")
        expected = set()
        for item in items:
            if not isinstance(item, dict) or item.get("kind") not in ("job", "visual") or not isinstance(item.get("id"), str) or not ID.fullmatch(item["id"]):
                raise ValueError("Invalid batch item")
            name = f"images/{item['kind']}/{item['id']}.webp"
            if name in expected:
                raise ValueError("Duplicate manifest item: " + name)
            expected.add(name)
        if expected != {name for name in entries if IMAGE.fullmatch(name)}:
            raise ValueError("ZIP images do not match the manifest")
        # Never extract executable files or use archive-controlled paths outside this allowlist.
        content = {name: read(name, MAX_IMAGE) for name in sorted(expected)}
        output.mkdir(parents=True, exist_ok=False)
        (output / "batch.json").write_bytes(metadata)
        for name, data in content.items():
            dest = output / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
    return len(expected)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True)
    args = parser.parse_args()
    event = json.loads(pathlib.Path(os.environ["GITHUB_EVENT_PATH"]).read_text(encoding="utf-8"))
    branch_sha = git("rev-parse", "refs/remotes/origin/image-inbox").decode().strip()
    commit, name, mode = select_archive(event, os.environ["GITHUB_EVENT_NAME"], branch_sha)
    obj = commit + ":" + name
    if git("cat-file", "-t", obj).decode().strip() != "blob" or int(git("cat-file", "-s", obj)) > MAX_ZIP:
        raise ValueError("Archive must be a regular ZIP blob no larger than 20 MiB")
    archive = pathlib.Path(args.output).with_suffix(".zip")
    archive.write_bytes(git("show", obj))
    count = unpack_archive(archive, args.output)
    archive.unlink()
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
        out.write(f"mode={mode}\ncount={count}\n")
    print(f"Validated {count} images from {name}; mode={mode}")

if __name__ == "__main__":
    main()
