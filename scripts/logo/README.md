# Logo assets

`build_logo.py` regenerates the Velsa marks in `public/logo/`. Nothing in the
app imports those files yet — the Navbar and Footer still render the lockup as
live text. They exist for places that need a picture: social previews, slide
decks, invoices, third-party profiles.

```sh
python -m pip install fonttools pillow uharfbuzz
python scripts/logo/build_logo.py
```

The script fetches Fraunces Regular into `scripts/logo/.cache` on the first run
(set `FRAUNCES_TTF` to use a local copy instead). The font is not committed.

Two marks, three variants each:

| Prefix | Mark | PNG size |
| --- | --- | --- |
| `velsa-wordmark-*` | the full `Velsa.` lockup | 1640x570 |
| `velsa-monogram-*` | a `V.` monogram, for square and small uses | 590x545 |

| Suffix | Use |
| --- | --- |
| `-light` | dark backgrounds, transparent |
| `-dark` | light backgrounds, transparent |
| `-on-ink` | the ink plate baked in |

Each file ships as SVG (outlines, so the font is not needed to render it) and
PNG. Colours track the design tokens in `app/globals.css`: `--color-parchment`,
`--color-ink`, and `--color-amber` for the full stop. Edit those tokens and
rerun the script so the assets do not drift from the site.
