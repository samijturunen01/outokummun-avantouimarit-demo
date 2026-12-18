# PROJECT STATUS – Outokummun Avantouimarit ry

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Outokummun Avantouimarit ry (winter-swimming association, Kolmikannan leirikeskus, Outokumpu) |
| Original website | **None** (Facebook group only – new website, not a redesign) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | `samijturunen01/outokummun-avantouimarit-demo` |
| Live demo | https://samijturunen01.github.io/outokummun-avantouimarit-demo/ |
| Starter | Hades Design Technical Starter v2.6.0 (`package.json` → `hadesStarter`), initialised 2026-12-18 |

## Project-specific requirements and user instructions

- Master Prompt `C:\VERKKOSIVUT\Prompt.md`, Apollo package, no extra module. Target given: "Outokummun avantouimarit ry, Kolmikannan leirikeskus (Kolmikannan rantasauna), Outokumpu, existing website: none".
- Private persons' contact details (the membership contact's email/phone in the group) are **not** published; the form is the contact channel. The association must provide an official address.

## Conversion strategy

Primary goal: first visit on the open turn (ti/to/su 19–21) → directions + "Tule kokeilemaan".
Secondary: membership notice, heater volunteers, Facebook group, questions. Details: `CONVERSION_STRATEGY.md`.

## Brand kit

- **Logo:** none exists (searched Facebook group, Google, web). A **concept mark** was drawn: `public/brand/merkki.svg` – blue-hour tile, white avanto stairs stepping down into a light-blue waterline, amber lamp dot. Needs customer approval. Signature moment is therefore built from the brand's world, not from the concept mark.
- **Colours** (no logo to measure – taken from the association's own photos with sharp, region means):
  - `--color-sini #2b4c99` – measured, blue-hour sky of okau-fb-019.
  - `--color-yo #0b1628` (+ `yo-2 #13233d`, `yo-3 #1d3356`) – night: 006 night sky (#0b0908) tinted toward the 019 hue (derived).
  - `--color-hehku #eba556`, `hehku-2 #f6cf9b` – pier lamp / stove fire, derived lighter from the measured fire glow #954f18 (okau-fb-047).
  - `--color-kupari #8a4613` – the fire glow #954f18 darkened for text on snow (derived; 5.6:1 on lumi).
  - `--color-lumi #f4f6f9`, `lumi-2 #e9eef4`, `jaa #d3dce6` – snow / ice, from the measured snow shadow #d3d6db (okau-fb-070).
  - `--color-hirsi #2e2119` – log walls of the sauna (063/070).
  - `--color-pelastus #c4372c` – lifebuoy red (070/059), safety note only.
  - `--color-sini-vaalea #a9c1ee` – light variant of sini for text on night (derived).
- **Fonts:** Fraunces Variable (display, warm soft serif with optical sizes – echoes the old log sauna and the community's warmth; no wordmark to echo) + Figtree Variable (body, friendly geometric sans, excellent Finnish glyphs).
- **Motif:** the avanto stairs – a line that steps down three stairs and runs out as a waterline (`StepLine`), the stepped band edge (`StepEdge`), step-shaped bullets, the descending "Neljä askelta avantoon" cards. From the stairs into the water in the association's photos (008, 054) and the concept mark.
- **Brand in the wild:** lit pier and pole lamps at night, wooden stairs into the avanto, the dark log sauna with white door frames, red lifebuoys, Finnish flag on Independence Day, firewood stacks, snow; season-end sausage grilling.
- **Voice:** relaxed, warm, practical, *sinä*-form; admins write "me"/"meillä", sign with first names, light Savo/Karelian dialect ("mie", "immeiset", "Okku"). Existing phrase used as slogan: **"Avantosauna – hyvän mielen paikka."** Rules phrased as in the group ("Yksin ei ole asiaa avantoon").

## Creative direction – "Iltavuoro" (the evening turn)

The site lives in the blue hour and night of the swim evenings: deep night blue, the warm lamp and stove light as the action colour, snow-white reading surfaces.

- **Hero composition** (decided before building):
  - Material: ~80 authentic admin photos, 1836–2048 px phone photos, showpieces = the lit pier at night (006) and blue hour (019); variety = stairs, stove, sauna, changing room.
  - Candidates: (A) full-bleed night pier 006 with text over the dark sky; (B) **full-bleed hybrid** – 006 + strip of 3 thumbnails (icy stairs, stove, log sauna); (C) text left / blue-hour photo 019 right.
  - Chosen: **B**. The proof is the whole place (avanto + wood sauna + old log building), so the hybrid shows variety while keeping the strongest night photo full-bleed. A lost because it shows only the pier, not the sauna; C lost because a framed photo weakens the night atmosphere and is the non-preferred split layout.
  - 006 enlarged 2× (Real-ESRGAN) → 4096×2304; passed the 100 % check (sharper, no invented detail). 019 enlargement smeared foliage → 019 used at original size in a band.
- **Signature moment "Laiturin valo syttyy":** on a fresh home load the night closes over the photo, the pier lamp blooms (amber radial glow) and the light spreads out from it until the photo is revealed (radial mask, `@property --lamp-r`), while the stair line draws under the eyebrow. 1.4 s, CSS only, decorative layers; H1/CTAs never move or fade; `endIntro()` after 1.6 s; reduced motion → final state.
- **Subpage bands** (`components/ui.tsx → Band`, PageBand): night-blue scrim, stepped bottom edge motif. Photos: /kokeile-avantoa 019 blue hour, /avantosauna 070 log sauna, /jaseneksi 063 stove, /yhdistys 011 spring pier. Contact, privacy, 404: compact dark header, no band.
- **Custom interactions:** live swim status (Finnish time, minute tick, exceptions), membership calculator (break-even), "Saunalta avantoon" tab walk (same-height panels, no hover preview), click-to-load map, phone action bar (Uintiajat / Reittiohje).

## Current development phase

Phase 13–14: deployed; handover.

## Completed features

- Pages: Etusivu, Kokeile avantoa (Tule uimaan), Avantosauna, Jäseneksi, Yhdistys, Yhteystiedot, Tietosuojaseloste, 404.
- One shared form (topics jäsenyys / uintivuorot / lämmitys / muu; address + heater checkbox for membership), demo transport, Apps Script `Site.js` mirrored.
- FAQ with FAQPage JSON-LD; SportsClub JSON-LD (no ratings).
- Docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY, CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (.md + .pdf, visual QA passed).

## Remaining tasks / known issues

- Customer confirmations: address 51 vs 52, evening hours (17–20 proposal), season end 2027, official contact email, MobilePay number, Y-tunnus/kotipaikka, logo, quote permission, privacy retention.
- `src/data/uinti.ts`: update `season`, `noSwimDates` when the association announces changes.

## Asset permissions

User confirmed rights to the association's photos/branding for the demo. Only admin-posted photos are used (ASSET_PROVENANCE.md).

## Testing status

`npm run validate` green (lint, typecheck, 179+ unit tests, build, check-dist, secrets, Playwright desktop/mobile/production-preview). Site tests: home hero first screen (6 sizes) and intro, sauna-route tabs, live status (New York time zone), contact form-first + demo form, word breaks/overflow at 320–1366.

## Next recommended action

Present the demo and the PDF report to the association; collect the confirmations above.
