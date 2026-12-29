"""Read one ZIP uploaded to the development branch; never import or push itself."""
import argparse
import json
import os
import pathlib
import re
import subprocess
try:
    from .image_inbox import MAX_ZIP, unpack_archive
except ImportError:
    from image_inbox import MAX_ZIP, unpack_archive

BRANCH = "phase10h-career-tour-expansion"
PREFIX = "incoming-preview-images/staged/"
ARCHIVE = re.compile(r"incoming-preview-images/staged/[A-Za-z0-9][A-Za-z0-9_.-]{0,110}\.zip\Z")
SHA = re.compile(r"[0-9a-f]{40}\Z")

def archive_path(name):
    if not isinstance(name, str) or not ARCHIVE.fullmatch(name):
        raise ValueError("Upload one ZIP to incoming-preview-images/staged/")
    return name

def git(*args, cwd=None):
    return subprocess.check_output(["git", *args], cwd=cwd)

def select_upload(event, *, cwd=None):
    if event.get("ref") != "refs/heads/" + BRANCH:
        raise ValueError("Preview intake only accepts the development branch")
    before, after = event.get("before"), event.get("after")
    if not all(isinstance(x, str) and SHA.fullmatch(x) and x != "0"*40 for x in (before, after)):
        raise ValueError("Invalid upload commit")
    if git("rev-parse", "HEAD", cwd=cwd).decode().strip() != after:
        raise ValueError("Checkout does not match upload commit")
    subprocess.run(["git", "merge-base", "--is-ancestor", before, after], cwd=cwd, check=True)
    changed = git("diff", "--no-renames", "--name-status", "-z", before, after, cwd=cwd).decode("utf-8").rstrip("\0").split("\0")
    if len(changed) != 2 or changed[0] not in ("A", "M"):
        raise ValueError("Upload exactly one ZIP without changing any other file")
    name = archive_path(changed[1])
    obj = after + ":" + name
    mode = git("ls-tree", after, "--", name, cwd=cwd).decode("utf-8").split(" ", 1)[0]
    if mode != "100644" or git("cat-file", "-t", obj, cwd=cwd).decode().strip() != "blob":
        raise ValueError("Archive must be a regular non-executable ZIP blob")
    if int(git("cat-file", "-s", obj, cwd=cwd)) > MAX_ZIP:
        raise ValueError("ZIP exceeds 20 MiB")
    return obj, name

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True)
    parser.add_argument("--archive", help="Local ZIP for extraction-only validation")
    args = parser.parse_args()
    dest = pathlib.Path(args.output)
    if args.archive:
        count = unpack_archive(pathlib.Path(args.archive), dest)
        print(f"Validated local archive: {count} images (no repository writes)")
        return
    if os.environ.get("GITHUB_EVENT_NAME") != "push":
        raise ValueError("Only an explicit preview branch ZIP push is accepted")
    event = json.loads(pathlib.Path(os.environ["GITHUB_EVENT_PATH"]).read_text(encoding="utf-8"))
    obj, name = select_upload(event)
    archive = dest.with_suffix(".zip")
    with archive.open("xb") as out:
        out.write(git("show", obj))
    try:
        count = unpack_archive(archive, dest)
    finally:
        archive.unlink()
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
        out.write(f"count={count}\n")
    print(f"Validated {count} images from {name}; staging only")

if __name__ == "__main__":
    main()
