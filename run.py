"""Run the OSS website locally.

    python run.py

The first run downloads the packages. After that it starts right away, and only
downloads again when package.json or package-lock.json changes.
Extra options go to Vite, for example: python run.py --host
"""

import hashlib
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MODULES = ROOT / "node_modules"
STAMP = MODULES / ".run-stamp"
VITE = MODULES / "vite" / "bin" / "vite.js"


def fingerprint():
    digest = hashlib.sha256()
    for name in ("package.json", "package-lock.json"):
        path = ROOT / name
        if path.exists():
            digest.update(path.read_bytes())
    return digest.hexdigest()


def installed():
    return VITE.exists() and STAMP.exists() and STAMP.read_text() == fingerprint()


def main():
    node, npm = shutil.which("node"), shutil.which("npm")
    if not node or not npm:
        sys.exit("Node.js is not installed. Get the LTS version at https://nodejs.org, then run this again.")

    if installed():
        print("Packages are ready. Starting the website...", flush=True)
    else:
        print("Downloading packages. This can take a few minutes...", flush=True)
        # No stamp means an earlier download was cut off, so start clean ("ci").
        cut_off = MODULES.exists() and not STAMP.exists()
        STAMP.unlink(missing_ok=True)
        command = [npm, "ci" if cut_off else "install", "--no-audit", "--no-fund"]
        try:
            failed = subprocess.run(command, cwd=ROOT).returncode
        except KeyboardInterrupt:
            sys.exit("\nDownload stopped. Run this again to restart it.")
        if failed:
            sys.exit("The download failed. Check your internet connection, then run this again.")
        STAMP.write_text(fingerprint())

    print("Press Ctrl+C to stop.", flush=True)
    try:
        return subprocess.run([node, str(VITE), "--open", *sys.argv[1:]], cwd=ROOT).returncode
    except KeyboardInterrupt:
        print("\nStopped.")
        return 0


if __name__ == "__main__":
    sys.exit(main())
