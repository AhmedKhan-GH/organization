#!/usr/bin/env python3
# /// script
# requires-python = ">=3.10"
# dependencies = ["fonttools>=4.50", "uharfbuzz>=0.39"]
# ///
"""Build outlined SVG brand assets for the Sternbild wordmark and lockup.

Generates:
  - packages/sternbild-docs/sternbild_docs/assets/brand/sternbild-wordmark.svg
  - packages/sternbild-docs/sternbild_docs/assets/brand/sternbild-lockup.svg

Both files outline "STERNBILD" from Sternbild Display Bold into SVG paths
with zero runtime font dependency and tight-to-ink viewBox bounds.

Also generates:
  - packages/sternbild-docs/sternbild_docs/assets/brand/atlas-wordmark.svg

It outlines "ATLAS" from Atlas Display, shaped with HarfBuzz so that the
face's joined lockup (its `liga` feature) is used.
"""

from __future__ import annotations

import argparse
import re
import xml.etree.ElementTree as ET
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_FONT = (
    REPO_ROOT
    / "packages"
    / "sternbild-docs"
    / "sternbild_docs"
    / "assets"
    / "brand"
    / "fonts"
    / "SternbildDisplay-Bold.otf"
)
DEFAULT_LOGO = REPO_ROOT / "public" / "assets" / "sternbild-logo.svg"
DEFAULT_ATLAS_FONT = DEFAULT_FONT.with_name("AtlasDisplay-Regular.otf")
DEFAULT_OUT_DIR = (
    REPO_ROOT / "packages" / "sternbild-docs" / "sternbild_docs" / "assets" / "brand"
)

WORD = "STERNBILD"
PARCHMENT_FILL = "#e8e0d0"

# Medium spacing specification (thousandths of an em, 1000 units per em):
# 0.12 em base tracking plus 4x the identity optical corrections.
BASE_TRACKING_THOUSANDTHS = 120
OPTICAL_MULTIPLIER = 4
OPTICAL_CORRECTIONS_THOUSANDTHS: dict[str, int] = {
    "S": -8,
    "T": -2,
    "E": 4,
    "R": 2,
    "N": 4,
    "B": 8,
    "I": 8,
    "L": 6,
    "D": 0,
}

# Lockup proportions matching the site navigation bar (44px logo, 18px type, 9px gap).
LOCKUP_LOGO_PX = 44.0
LOCKUP_FONT_PX = 18.0
LOCKUP_GAP_PX = 9.0

SVG_NS = "http://www.w3.org/2000/svg"


def fmt(value: float, decimals: int = 3) -> str:
    """Format a coordinate with up to `decimals` places and no trailing zeros."""
    rounded = round(float(value), decimals)
    if rounded == 0:
        return "0"
    return f"{rounded:.{decimals}f}".rstrip("0").rstrip(".")


def extract_gpos_pair_kerning(font: TTFont) -> dict[tuple[str, str], int]:
    """Read horizontal advance adjustments from GPOS PairPos lookups."""
    kerning: dict[tuple[str, str], int] = {}
    if "GPOS" not in font:
        return kerning

    gpos = font["GPOS"].table
    if not gpos.LookupList:
        return kerning

    for lookup in gpos.LookupList.Lookup:
        if lookup.LookupType == 2:
            subtables = lookup.SubTable
        elif lookup.LookupType == 9:
            subtables = [
                st.ExtSubTable
                for st in lookup.SubTable
                if st.ExtensionLookupType == 2
            ]
        else:
            continue

        for subtable in subtables:
            if subtable.Format == 1:
                for first_glyph, pair_set in zip(
                    subtable.Coverage.glyphs, subtable.PairSet
                ):
                    for record in pair_set.PairValueRecord:
                        x_adv = (
                            getattr(record.Value1, "XAdvance", 0)
                            if record.Value1
                            else 0
                        )
                        if x_adv:
                            key = (first_glyph, record.SecondGlyph)
                            kerning[key] = kerning.get(key, 0) + x_adv
            elif subtable.Format == 2:
                class1_map = subtable.ClassDef1.classDefs
                class2_map = subtable.ClassDef2.classDefs
                all_second = set(font.getGlyphOrder())
                for first_glyph in subtable.Coverage.glyphs:
                    cls1 = class1_map.get(first_glyph, 0)
                    class1_rec = subtable.Class1Record[cls1]
                    for second_glyph in all_second:
                        cls2 = class2_map.get(second_glyph, 0)
                        record = class1_rec.Class2Record[cls2]
                        x_adv = (
                            getattr(record.Value1, "XAdvance", 0)
                            if record.Value1
                            else 0
                        )
                        if x_adv:
                            key = (first_glyph, second_glyph)
                            kerning[key] = kerning.get(key, 0) + x_adv

    return kerning


def layout_word(
    font: TTFont, word: str
) -> tuple[list[tuple[str, float]], tuple[float, float, float, float]]:
    """Compute glyph x-origins and raw ink bounds in font units."""
    upm = font["head"].unitsPerEm
    scale_thousandths = upm / 1000.0
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    glyph_set = font.getGlyphSet()
    kerning = extract_gpos_pair_kerning(font)

    positions: list[tuple[str, float]] = []
    xmin = float("inf")
    ymin = float("inf")
    xmax = float("-inf")
    ymax = float("-inf")

    cursor_x = 0.0
    for idx, ch in enumerate(word):
        glyph_name = cmap[ord(ch)]
        positions.append((glyph_name, cursor_x))

        bounds_pen = BoundsPen(glyph_set)
        glyph_set[glyph_name].draw(bounds_pen)
        if bounds_pen.bounds is None:
            raise ValueError(f"Glyph {glyph_name!r} has no outline bounds")
        bx0, by0, bx1, by1 = bounds_pen.bounds
        xmin = min(xmin, cursor_x + bx0)
        ymin = min(ymin, by0)
        xmax = max(xmax, cursor_x + bx1)
        ymax = max(ymax, by1)

        advance, _ = hmtx[glyph_name]
        spacing_thousandths = (
            BASE_TRACKING_THOUSANDTHS
            + OPTICAL_MULTIPLIER * OPTICAL_CORRECTIONS_THOUSANDTHS[ch]
        )
        spacing = spacing_thousandths * scale_thousandths
        kern = 0
        if idx + 1 < len(word):
            next_glyph = cmap[ord(word[idx + 1])]
            kern = kerning.get((glyph_name, next_glyph), 0)
        cursor_x += advance + spacing + kern

    return positions, (xmin, ymin, xmax, ymax)


def outline_glyph(
    glyph_set, glyph_name: str, matrix: tuple[float, float, float, float, float, float]
) -> str:
    """Draw a glyph outline into an SVG path `d` string under an affine transform."""
    svg_pen = SVGPathPen(glyph_set, ntos=fmt)
    transform_pen = TransformPen(svg_pen, matrix)
    glyph_set[glyph_name].draw(transform_pen)
    return svg_pen.getCommands()


def parse_logo_svg(logo_path: Path) -> tuple[str, str, float, tuple[float, float, float, float]]:
    """Extract filter-free <defs>, <g id="Sternbild_seal">, canvas size, and Diamond bounds."""
    raw = logo_path.read_text(encoding="utf-8")

    # Strip <filter> definitions and filter="url(#...)" references, matching web copies.
    clean = re.sub(r"[ \t]*<filter\b[\s\S]*?</filter>[ \t]*\r?\n?", "", raw)
    clean = re.sub(r'\s*filter="url\(#[^)]*\)"', "", clean)

    root = ET.fromstring(clean)
    view_box_parts = [float(v) for v in root.attrib["viewBox"].split()]
    if len(view_box_parts) != 4:
        raise ValueError(f"Unexpected logo viewBox: {root.attrib['viewBox']!r}")
    logo_canvas = view_box_parts[2]

    diamond = root.find(f".//{{{SVG_NS}}}path[@id='Diamond']")
    if diamond is None:
        raise ValueError(f"Diamond path not found in {logo_path}")
    nums = [float(n) for n in re.findall(r"-?\d+(?:\.\d+)?", diamond.attrib["d"])]
    xs = nums[0::2]
    ys = nums[1::2]
    diamond_bounds = (min(xs), min(ys), max(xs), max(ys))

    defs_match = re.search(r"([ \t]*<defs>[\s\S]*?</defs>)", clean)
    if defs_match is None:
        raise ValueError(f"<defs> block not found in {logo_path}")
    defs_block = defs_match.group(1)

    seal_match = re.search(r'([ \t]*<g id="Sternbild_seal"[\s\S]*</g>)\s*</svg>', clean)
    if seal_match is None:
        raise ValueError(f"Sternbild_seal group not found in {logo_path}")
    seal_block = seal_match.group(1).rstrip()

    return defs_block, seal_block, logo_canvas, diamond_bounds


def indent_block(text: str, spaces: int) -> str:
    """Re-indent a multi-line XML block so its top-level line starts at `spaces`."""
    lines = text.splitlines()
    non_empty = [line for line in lines if line.strip()]
    min_indent = min(len(line) - len(line.lstrip(" ")) for line in non_empty)
    prefix = " " * spaces
    return "\n".join(
        f"{prefix}{line[min_indent:]}" if line.strip() else "" for line in lines
    )


def build_wordmark_svg(
    font: TTFont,
    positions: list[tuple[str, float]],
    bounds: tuple[float, float, float, float],
) -> str:
    """Render the tight-to-ink standalone STERNBILD wordmark SVG."""
    xmin, ymin, xmax, ymax = bounds
    width = xmax - xmin
    height = ymax - ymin
    glyph_set = font.getGlyphSet()

    paths = [
        outline_glyph(glyph_set, glyph_name, (1.0, 0.0, 0.0, -1.0, x_i - xmin, ymax))
        for glyph_name, x_i in positions
    ]
    path_lines = "\n".join(f'    <path d="{d}"/>' for d in paths)

    w_str = fmt(width)
    h_str = fmt(height)
    svg = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w_str}" height="{h_str}" viewBox="0 0 {w_str} {h_str}">\n'
        "  <title>Sternbild</title>\n"
        f'  <g id="Wordmark" fill="{PARCHMENT_FILL}">\n'
        f"{path_lines}\n"
        "  </g>\n"
        "</svg>\n"
    )
    ET.fromstring(svg)
    return svg


def build_lockup_svg(
    font: TTFont,
    positions: list[tuple[str, float]],
    bounds: tuple[float, float, float, float],
    logo_path: Path,
) -> str:
    """Render the tight-to-ink horizontal Sternbild logo + wordmark lockup SVG."""
    defs_block, seal_block, logo_canvas, (lxmin, lymin, lxmax, lymax) = parse_logo_svg(
        logo_path
    )
    upm = font["head"].unitsPerEm
    xmin, ymin, xmax, ymax = bounds

    logo_width = lxmax - lxmin
    logo_height = lymax - lymin
    y_mid = logo_height / 2.0

    scale = (LOCKUP_FONT_PX / LOCKUP_LOGO_PX) * (logo_canvas / upm)
    y_font_center = (ymin + ymax) / 2.0
    ty = y_mid + y_font_center * scale
    tx_base = logo_canvas + (LOCKUP_GAP_PX / LOCKUP_LOGO_PX) * logo_canvas - lxmin

    word_top = ty - ymax * scale
    word_bottom = ty - ymin * scale
    word_right = tx_base + xmax * scale
    if word_top < 0:
        raise ValueError(f"Wordmark extends above logo top: {word_top}")

    total_width = max(logo_width, word_right)
    total_height = max(logo_height, word_bottom)

    glyph_set = font.getGlyphSet()
    paths = [
        outline_glyph(
            glyph_set,
            glyph_name,
            (scale, 0.0, 0.0, -scale, tx_base + x_i * scale, ty),
        )
        for glyph_name, x_i in positions
    ]
    path_lines = "\n".join(f'    <path d="{d}"/>' for d in paths)

    defs_indented = indent_block(defs_block, 2)
    seal_indented = indent_block(seal_block, 4)

    w_str = fmt(total_width)
    h_str = fmt(total_height)
    tx_logo = fmt(-lxmin)
    ty_logo = fmt(-lymin)

    svg = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w_str}" height="{h_str}" viewBox="0 0 {w_str} {h_str}">\n'
        f"{defs_indented}\n"
        "  <title>Sternbild</title>\n"
        f'  <g transform="translate({tx_logo} {ty_logo})">\n'
        f"{seal_indented}\n"
        "  </g>\n"
        f'  <g id="Wordmark" fill="{PARCHMENT_FILL}">\n'
        f"{path_lines}\n"
        "  </g>\n"
        "</svg>\n"
    )
    ET.fromstring(svg)
    return svg


def build_atlas_wordmark_svg(font_path: Path) -> str:
    """Render the tight-to-ink ATLAS wordmark, shaped with the face's joined lockup."""
    import uharfbuzz as hb

    blob = hb.Blob.from_file_path(str(font_path))
    hb_font = hb.Font(hb.Face(blob))
    buf = hb.Buffer()
    buf.add_str("ATLAS")
    buf.guess_segment_properties()
    hb.shape(hb_font, buf, {"liga": True, "kern": True})

    font = TTFont(font_path)
    order = font.getGlyphOrder()
    glyph_set = font.getGlyphSet()

    placed: list[tuple[str, float, float]] = []
    xmin = ymin = float("inf")
    xmax = ymax = float("-inf")
    cursor = 0.0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        name = order[info.codepoint]
        gx, gy = cursor + pos.x_offset, pos.y_offset
        bounds_pen = BoundsPen(glyph_set)
        glyph_set[name].draw(bounds_pen)
        if bounds_pen.bounds is not None:
            bx0, by0, bx1, by1 = bounds_pen.bounds
            xmin, ymin = min(xmin, gx + bx0), min(ymin, gy + by0)
            xmax, ymax = max(xmax, gx + bx1), max(ymax, gy + by1)
            placed.append((name, gx, gy))
        cursor += pos.x_advance

    paths = [
        outline_glyph(glyph_set, name, (1.0, 0.0, 0.0, -1.0, gx - xmin, ymax - gy))
        for name, gx, gy in placed
    ]
    path_lines = "\n".join(f'    <path d="{d}"/>' for d in paths)
    w_str, h_str = fmt(xmax - xmin), fmt(ymax - ymin)
    svg = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w_str}" height="{h_str}" viewBox="0 0 {w_str} {h_str}">\n'
        "  <title>Atlas</title>\n"
        f'  <g id="Wordmark" fill="{PARCHMENT_FILL}">\n'
        f"{path_lines}\n"
        "  </g>\n"
        "</svg>\n"
    )
    ET.fromstring(svg)
    return svg


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Build outlined Sternbild wordmark and lockup SVGs."
    )
    parser.add_argument(
        "--font",
        type=Path,
        default=DEFAULT_FONT,
        help="Path to SternbildDisplay-Bold.otf.",
    )
    parser.add_argument(
        "--logo",
        type=Path,
        default=DEFAULT_LOGO,
        help="Path to source sternbild-logo.svg.",
    )
    parser.add_argument(
        "--atlas-font",
        type=Path,
        default=DEFAULT_ATLAS_FONT,
        help="Path to AtlasDisplay-Regular.otf.",
    )
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=DEFAULT_OUT_DIR,
        help="Directory for generated SVG files.",
    )
    args = parser.parse_args()

    font = TTFont(args.font)
    positions, bounds = layout_word(font, WORD)

    wordmark_svg = build_wordmark_svg(font, positions, bounds)
    lockup_svg = build_lockup_svg(font, positions, bounds, args.logo)

    args.out_dir.mkdir(parents=True, exist_ok=True)
    wordmark_path = args.out_dir / "sternbild-wordmark.svg"
    lockup_path = args.out_dir / "sternbild-lockup.svg"

    wordmark_path.write_text(wordmark_svg, encoding="utf-8")
    lockup_path.write_text(lockup_svg, encoding="utf-8")

    atlas_path = args.out_dir / "atlas-wordmark.svg"
    atlas_path.write_text(build_atlas_wordmark_svg(args.atlas_font), encoding="utf-8")

    print(f"Wrote {wordmark_path}")
    print(f"Wrote {atlas_path}")
    print(f"Wrote {lockup_path}")


if __name__ == "__main__":
    main()
