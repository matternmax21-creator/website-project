# Wedding Signage Pipeline (MVP)

One command takes a couple's names, wedding date, and a color palette, and produces:
1. A filled-in SVG design (from a hardcoded "wedding welcome sign" template)
2. A print-ready PNG (18x24in @ 300dpi = 5400x7200px)
3. Etsy-ready listing copy (title, description, tags) via the Anthropic API
4. A **draft** product on Printify (never published/live)

## Setup

```bash
cd wedding-signage-pipeline
npm install
cp .env.example .env
# then fill in .env: ANTHROPIC_API_KEY, PRINTIFY_API_KEY, and the Printify IDs below
```

### Finding your Printify IDs

You don't need to know these up front — helper commands are built in:

```bash
node generate.js shops                                    # -> PRINTIFY_SHOP_ID
node generate.js blueprints                                # -> find your product, get PRINTIFY_BLUEPRINT_ID
node generate.js print-providers <blueprintId>              # -> PRINTIFY_PRINT_PROVIDER_ID
node generate.js variants <blueprintId> <printProviderId>    # -> PRINTIFY_VARIANT_IDS (comma-separated)
```

Put the results in `.env`.

## Run the pipeline

```bash
node generate.js run
```

You'll be prompted for couple names/wording, wedding date, colors (hex), font, and a style descriptor. It then runs the full pipeline end to end and prints a summary with the generated file paths, listing title/tags, and the Printify draft product ID.

If the Printify env vars aren't set yet, the script still generates the SVG/PNG/listing copy and skips the Printify push (prints what's missing).

## Project structure

```
generate.js          CLI entry point (the "run" pipeline + Printify discovery commands)
templates/            Hardcoded design templates (SVG string builders)
src/svgGenerator.js   Dispatches to the active template
src/svgToPng.js       SVG -> PNG via sharp
src/listingGenerator.js  Anthropic API call -> { title, description, tags } JSON
src/printify.js       Printify API calls: upload image, create draft product, discovery
output/                Generated .svg/.png land here (gitignored)
```

## Known MVP limitations (by design, per scope)

- **One template only**: the 18x24in wedding welcome sign. Layout constants live at the top of `templates/weddingWelcomeSign.js` — tweak border insets / text sizes / copy there.
- **Fonts are not embedded.** `font` is one of `elegant-serif` / `classic-serif` / `script`, mapped to CSS font-family fallback stacks. Actual rendering depends on fonts installed on the machine running `sharp` (which uses librsvg/fontconfig) — if e.g. Playfair Display isn't installed, it'll fall back to a generic serif. Fine for MVP; embedding real font files as base64 in the SVG is the next step if exact typography matters.
- **No Etsy API integration, no batch mode, no UI/database** — single-item CLI only, as scoped.
- **Pricing** for the Printify product variants is read from `PRINTIFY_PRICE_CENTS` (flat, applied to every enabled variant) — adjust per-variant pricing manually in Printify after the draft is created if needed.
- The end-of-run summary points you to `https://printify.com/app/products` to find the new draft by title, rather than guessing an exact deep-link URL.
