"""Export the social carousels in src/ to 1080x1350 images in out/.

Each HTML file stacks its slides as full-height sections, so one screenshot of the
whole page cuts cleanly into the individual images.
"""
from __future__ import annotations

import os
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC, OUT = ROOT / "src", ROOT / "out"
WIDTH, HEIGHT = 1080, 1350  # the 4:5 feed format

# Slide count per carousel; keep in step with the sections in each HTML file.
POSTS = {
    "post-1-quem-somos": 5,
    "post-2-servicos": 9,
    "post-3-processo": 8,
    "post-4-problemas": 7,
}

CHROME_CANDIDATES = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
]


def chrome() -> str:
    override = os.environ.get("CHROME_PATH")
    if override:
        return override
    for path in CHROME_CANDIDATES:
        if Path(path).exists():
            return path
    sys.exit("Chrome not found. Set CHROME_PATH to its executable.")


def shoot(name: str, slides: int, profile: Path, shots: Path) -> Path:
    target = shots / f"{name}.png"
    subprocess.run(
        [
            chrome(),
            "--headless=new",
            "--disable-gpu",
            "--hide-scrollbars",
            "--no-first-run",
            f"--user-data-dir={profile}",
            f"--window-size={WIDTH},{HEIGHT * slides}",
            # Google Fonts and the layout need a moment before the frame is grabbed.
            "--virtual-time-budget=15000",
            f"--screenshot={target}",
            (SRC / f"{name}.html").as_uri(),
        ],
        check=True,
        capture_output=True,
    )
    return target


def main() -> None:
    OUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        for name, slides in POSTS.items():
            sheet = Image.open(shoot(name, slides, tmp_path / "profile", tmp_path))
            if sheet.size != (WIDTH, HEIGHT * slides):
                sys.exit(f"{name}: expected {WIDTH}x{HEIGHT * slides}, got {sheet.size}")
            sheet = sheet.convert("RGB")
            for i in range(slides):
                box = (0, HEIGHT * i, WIDTH, HEIGHT * (i + 1))
                sheet.crop(box).save(OUT / f"{name}-{i + 1:02d}.png")
            print(f"{name}: {slides} slides")


if __name__ == "__main__":
    main()
