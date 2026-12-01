"""Verify that building a wheel includes all templates, brand assets, and schemas."""

from __future__ import annotations

import re
import subprocess
import sys
import zipfile
from pathlib import Path

PACKAGE_ROOT = Path(__file__).resolve().parent.parent


def _package_version() -> str:
    text = (PACKAGE_ROOT / "pyproject.toml").read_text(encoding="utf-8")
    match = re.search(r'^version\s*=\s*"([^"]+)"', text, re.MULTILINE)
    assert match is not None, "version not found in pyproject.toml"
    return match.group(1)


def test_wheel_contains_all_package_data(tmp_path: Path):
    wheel_dir = tmp_path / "dist"
    wheel_dir.mkdir()

    result = subprocess.run(
        [
            sys.executable,
            "-m",
            "pip",
            "wheel",
            "--no-deps",
            "--no-build-isolation",
            "--wheel-dir",
            str(wheel_dir),
            str(PACKAGE_ROOT),
        ],
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0, result.stdout + result.stderr

    version = _package_version()
    wheels = list(wheel_dir.glob(f"sternbild_docs-{version}-*.whl"))
    assert len(wheels) == 1, list(wheel_dir.iterdir())

    with zipfile.ZipFile(wheels[0]) as archive:
        names = set(archive.namelist())

    expected = [
        # Brand SVGs and fonts
        "sternbild_docs/assets/brand/alidade-icon-minerals.svg",
        "sternbild_docs/assets/brand/astrolabe-icon-minerals.svg",
        "sternbild_docs/assets/brand/atlas-icon-minerals.svg",
        "sternbild_docs/assets/brand/caliper-icon-minerals.svg",
        "sternbild_docs/assets/brand/compass-icon-minerals.svg",
        "sternbild_docs/assets/brand/sternbild-lockup.svg",
        "sternbild_docs/assets/brand/sternbild-seal.svg",
        "sternbild_docs/assets/brand/sternbild-wordmark.svg",
        "sternbild_docs/assets/brand/fonts/IBMPlexSansCondensed-Regular.ttf",
        "sternbild_docs/assets/brand/fonts/OFL-ibmplexsanscondensed.txt",
        "sternbild_docs/assets/brand/fonts/SourceCodePro-Regular.ttf",
        "sternbild_docs/assets/brand/fonts/OFL-sourcecodepro.txt",
        "sternbild_docs/assets/brand/fonts/SternbildDisplay-Regular.otf",
        "sternbild_docs/assets/brand/fonts/SternbildDisplay-Regular.woff2",
        "sternbild_docs/assets/brand/fonts/SternbildDisplay-Bold.otf",
        "sternbild_docs/assets/brand/fonts/SternbildDisplay-Bold.woff2",
        "sternbild_docs/assets/brand/fonts/AtlasDisplay-Regular.otf",
        "sternbild_docs/assets/brand/fonts/AtlasDisplay-Regular.woff2",
        "sternbild_docs/assets/brand/fonts/COPYRIGHT-atlasdisplay.txt",
        "sternbild_docs/assets/brand/fonts/AlidadeDisplay-Regular.otf",
        "sternbild_docs/assets/brand/fonts/AlidadeDisplay-Regular.woff2",
        "sternbild_docs/assets/brand/fonts/COPYRIGHT-alidadedisplay.txt",
        "sternbild_docs/assets/brand/fonts/AstrolabeDisplay-Regular.otf",
        "sternbild_docs/assets/brand/fonts/AstrolabeDisplay-Regular.woff2",
        "sternbild_docs/assets/brand/fonts/COPYRIGHT-astrolabedisplay.txt",
        "sternbild_docs/assets/brand/fonts/CompassDisplay-Regular.otf",
        "sternbild_docs/assets/brand/fonts/CompassDisplay-Regular.woff2",
        "sternbild_docs/assets/brand/fonts/COPYRIGHT-compassdisplay.txt",
        "sternbild_docs/assets/brand/fonts/CaliperDisplay-Regular.otf",
        "sternbild_docs/assets/brand/fonts/CaliperDisplay-Regular.woff2",
        "sternbild_docs/assets/brand/fonts/COPYRIGHT-caliperdisplay.txt",
        # Optional candidate assets
        "sternbild_docs/assets/candidates/candidates.css",
        "sternbild_docs/assets/candidates/candidates.js",
        "sternbild_docs/assets/candidates/navigator.css",
        "sternbild_docs/assets/candidates/navigator.js",
        # Theme templates and assets
        "sternbild_docs/theme/main.html",
        "sternbild_docs/theme/roadmap.html",
        "sternbild_docs/theme/partials/toc.html",
        "sternbild_docs/theme/partials/sb-toc.html",
        "sternbild_docs/theme/assets/sternbild.css",
        "sternbild_docs/theme/assets/vendor/mermaid-11.17.2/mermaid.min.js",
        "sternbild_docs/theme/assets/vendor/mermaid-11.17.2/LICENSE",
        "sternbild_docs/theme/assets/roadmap/roadmap.css",
        "sternbild_docs/theme/assets/roadmap/roadmap.js",
        "sternbild_docs/theme/assets/roadmap/window.js",
        "sternbild_docs/theme/assets/roadmap/vendor/elkjs-0.12.1/elk.bundled.js",
        "sternbild_docs/theme/assets/roadmap/vendor/elkjs-0.12.1/LICENSE.md",
        # Schemas
        "sternbild_docs/schemas/roadmap.schema.json",
        "sternbild_docs/schemas/candidates.schema.json",
        "sternbild_docs/schemas/coverage.schema.json",
    ]
    missing = [item for item in expected if item not in names]
    assert missing == [], f"missing files in wheel: {missing}"

    # Verify brand fonts and SVGs were not duplicated into theme/assets/.
    duplicated = [
        name
        for name in names
        if name.startswith("sternbild_docs/theme/assets/fonts/")
        or name.startswith("sternbild_docs/theme/assets/brand/")
    ]
    assert duplicated == [], f"duplicated brand assets in theme: {duplicated}"
