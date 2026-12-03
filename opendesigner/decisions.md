# Decisions

Append-only, ADR-style (spec 7.9): one entry per decision, newest last. A later entry for the same path supersedes an earlier one; nothing is edited or deleted. set_by is chosen, confirmed_default, auto_default, assumed, delegated, reference, asset or standard.

## D-0001 · init with defaults
- set_by: auto_default · locked: no · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: Start of the design system; every default traces to references/levers.json.

## D-0002 · context.product = "Bütün ana sayfa tek ve büyük bir teknik çizim paftası."
- set_by: assumed · locked: no · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: read from the first paragraph of README.md; say if that's wrong
- previous value: ""

## D-0003 · answers.Q-plat-01 = ["web"]
- set_by: assumed · locked: no · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: read from the files (HTML pages); say if that's wrong
- also set: raw.platforms = ["web"] (from Q-plat-01)

## D-0004 · raw.brandColor = "#f5c26b"
- set_by: assumed · locked: no · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: read from the code: the colour the CSS uses most on buttonBorder, buttonText, focus (3 uses, high confidence); say if that's wrong

## D-0005 · raw.textFace = "Barlow"
- set_by: assumed · locked: no · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: read from a Google Fonts link in index.html; say if that's wrong
- previous value: "system"

## D-0006 · answers.Q-scope-07 = "building"
- set_by: assumed · locked: no · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: read from the repo: code, but no deploy settings yet; say if that's wrong

## D-0007 · references.site.tag = "our-product"
- set_by: chosen · locked: no · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: the site is the owner's own product
- previous value: "inspiration"

## D-0008 · dials.roundness = 42
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: measured: 6 px on HUD buttons and tooltips

## D-0009 · dials.density = 60
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: measured: 15 px body text on project pages

## D-0010 · dials.colorfulness = 57
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: measured: whole page is blueprint navy, amber accent

## D-0011 · dials.warmth = 13
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: measured: cool blue neutrals, hue 250

## D-0012 · raw.baseSize = 15
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: measured: body text 15 px

## D-0013 · raw.spaceUnit = 4
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: measured: 4 divides most spacing values
- previous value: 4

## D-0014 · dials.depth = 10
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: read from CSS: flat sheet, depth only from 1 px lines and borders; the scanner counted the glow on the transition scan beams as elevation shadows

## D-0015 · dials.energy = 40
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: read from CSS: UI transitions are 200-250 ms colour fades; the 0.6-1.8 s values are one-shot draw-in entrances, not UI motion

## D-0016 · raw.brandColor = "#f5c26b"
- set_by: reference · locked: yes · date: 2026-12-01 · supersedes: D-0004 · source_ref: site
- reason: the site's own amber (--amber): links, focus, highlights, TODO marks
- previous value: "#f5c26b"

## D-0017 · raw.textFace = "Barlow"
- set_by: reference · locked: yes · date: 2026-12-01 · supersedes: D-0005 · source_ref: site
- reason: reading text on project pages (--text)
- previous value: "Barlow"

## D-0018 · raw.displayFace = "Barlow Condensed"
- set_by: reference · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: technical lettering on the sheet (--mono)
- previous value: "=textFace"

## D-0019 · raw.fontLicence.web = "OFL"
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: Barlow is SIL Open Font License via Google Fonts

## D-0020 · raw.defaultTheme = "dark"
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: the site is a single dark blueprint sheet
- previous value: "system"

## D-0021 · raw.darkBase = "#0b3a6e"
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: sheet paper colour (--paper); page ground #082a50

## D-0022 · raw.gradients = "none"
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: no gradient fills on cards or surfaces (owner feedback 2026-11-30)

## D-0023 · raw.borderWidths = [1, 2]
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: 1 px lines, 2 px for outlines and title rules
- previous value: [1, 2, 4]

## D-0024 · raw.tableRows = "lines"
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: ruled tables like a parts list
- previous value: "lines"

## D-0025 · removed.R-01 = "IBM Plex Mono typeface"
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet
- instead: Barlow Condensed
- review pattern: IBM Plex Mono

## D-0026 · removed.R-02 = "Caveat handwriting typeface"
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet
- instead: Barlow Condensed italic
- review pattern: Caveat

## D-0027 · removed.R-03 = "pill-shaped badges (e.g. Qualification tags)"
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet
- instead: plain text in ruled table cells
- review pattern: border-radius:\s*(99|999|9999)px

## D-0028 · removed.R-04 = "gradient-filled cards in the awards section"
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet
- instead: flat ruled record with amber title rules
- review cannot see it: check each screen by hand

## D-0029 · removed.R-05 = "trophy and other decorative icons"
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet
- instead: emphasis by size and rules
- review pattern: 🏆|trophy

## D-0030 · removed.R-06 = "corner-bracket ornaments on boxes"
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet
- instead: plain 1 px frames
- review cannot see it: check each screen by hand

## D-0031 · removed.R-07 = "skills / software section"
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: owner does not want one
- instead: projects speak for themselves
- review cannot see it: check each screen by hand

## D-0032 · lock dials.depth
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: D-0014 · source_ref: none
- reason: locked: change only with the owner's consent
- value: 10

## D-0033 · lock raw.gradients
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: D-0022 · source_ref: none
- reason: locked: change only with the owner's consent
- value: "none"

## D-0034 · summary = "University-application portfolio: the whole homepage is one large engineering drawing sheet of the owner's builds (rocket, UAVs, VEX robot); clicking a drawing opens its project page."
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: README.md and the built site
- previous value: ""

## D-0035 · principles = ["The site is a drawing sheet: thin lines, ruled tables, title block; nothing a drafter would not draw.", "Emphasis comes from size and rules, never ornament: no pills, gradients, glow cards or decorative icons.", "Two typefaces only: Barlow Condensed for technical lettering, Barlow for reading text.", "Amber marks what is interactive, highlighted or still TODO; everything else is line-white or soft blue on navy.", "An admissions reader gets the point in 30 seconds: a no-animation quick view always exists."]
- set_by: reference · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: owner feedback 2026-11-29/30 and the built site
- previous value: []

## D-0036 · raw.darkBase = null
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: D-0021 · source_ref: site
- reason: darkBase only takes black/near-black/charcoal/dimmed; the navy ground is carried by neutralBase instead
- previous value: "#0b3a6e"

## D-0037 · raw.neutralBase = "#0b3a6e"
- set_by: reference · locked: no · date: 2026-12-01 · supersedes: none · source_ref: site
- reason: sheet paper navy (--paper); engine caps neutral chroma at 0.05, so tokens get the hue, not the full saturation

## D-0038 · dials.brandPresence = 20
- set_by: chosen · locked: yes · date: 2026-12-01 · supersedes: none · source_ref: none
- reason: owner: the name stays in the background, the builds speak for themselves
- quote: "Geri planda"
