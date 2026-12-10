# PRG & Co. logo kit: usage guide

**Status: for approval. Not used on the website.** Two directions are prepared in full: **A · Hinge** (`hinge/`) and **C · Contrast** (`contrast/`). Choose one before use. Have the proprietor confirm the ICAI rules on firm logos, and get a trademark search, before adopting either.

## The two marks
| | A · Hinge | C · Contrast |
|---|---|---|
| Idea | Classical serif capitals; the italic ampersand is the one expressive detail ("and company") | Bold initials, light "& Co."; the firm's initials carry the weight |
| Typeface (outlined) | Libre Baskerville Regular + Italic | Inter Bold + Inter Light |
| Colour | Navy, with the ampersand in gold | Navy only |
| Character | Traditional, formal, established | Modern, clear, matches the website text |

All letters are converted to paths: the SVG files need no fonts installed. Fonts: SIL Open Font License 1.1 (`fonts/OFL-*.txt`), which permits use in logos.

## Colours
| Name | HEX | RGB | Use |
|---|---|---|---|
| Navy | #10243D | 16, 36, 61 | Primary: wordmark, backgrounds for reversed use |
| Gold | #B49A65 | 180, 154, 101 | Hinge ampersand only; never for small text on white (contrast too low) |
| White | #FFFFFF | 255, 255, 255 | Reversed wordmark |

CMYK/Pantone values must be matched by the printer from proofs; screen HEX values do not convert exactly.

## Files (in each folder)
| File | Use |
|---|---|
| `prgco-*-wordmark-navy.svg` | **Primary** on white or light backgrounds |
| `prgco-*-wordmark-reversed.svg` | On navy (navy panel included) |
| `prgco-*-wordmark-white.svg` | White only, transparent, for dark photos/backgrounds |
| `prgco-*-wordmark-mono-navy.svg` | One colour navy (Hinge without gold), e.g. embossing, single-colour print |
| `prgco-*-wordmark-black.svg` | Black only: fax, newspaper, stamps, photocopies |
| `prgco-*-initials-*.svg` | "PRG" alone where the full name will not fit (social avatar) |
| `prgco-*-favicon-p-navy.svg` | Single "P" for very small sizes |
| `web-icons/` | favicon.ico, favicon.svg, 16/32/48 px, apple-touch-icon, 192/512, maskable icon, `site.webmanifest`, `head-snippet.html` |
| `png/` | PNG versions (1200–1600 px wide, transparent) for Word, email signatures, presentations |

## Rules
- **Clear space:** keep empty space around the wordmark at least the height of the "P" on all sides.
- **Minimum size:** full wordmark at least 24 px tall on screen / 8 mm wide in print. Below that, use the initials or the single P.
- **Backgrounds:** white, light grey (#F2F4F7) or navy. On photos, only the white version over a dark, calm area.
- **Do not:** stretch or squash · change the colours or the typeface · add shadows, outlines or gradients · rearrange the words · put the gold ampersand on light grey or white text · place the navy version on dark backgrounds · add "CA" emblems or the ICAI logo to the wordmark.
- "Chartered Accountants" may be set beneath in Inter, small caps spacing, as on the website; it is not part of the logo file.

## Rebuilding
`build_logo.py` regenerates every SVG from the fonts (`pip install fonttools`, then `python build_logo.py`). Spacing and sizes are set at the top of each section of the script. Icon sets are produced with the logo-design skill's `export_variants.py`.

## Tests done
Rendered and inspected: primary, reversed, one-colour navy and black, initials, single-P favicon at 16/32/48 px, app icon, website header, letterhead, business card and browser tab mockups (`preview.png`). Not done: print proofs, trademark search, ICAI review.
