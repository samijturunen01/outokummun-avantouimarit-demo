# Conversion measurement – Outokummun Avantouimarit ry

No analytics, pixels or cookies are active in the demo. The starter's `track()` calls are no-ops
until an approved, consent-based analytics solution is enabled in production.

## Primary metric

- **Directions clicks + "Tule kokeilemaan" clicks** per week during the season (proxy for first visits).
  The real outcome – first visits and new members – is counted by the association (swim list, member register).

## Secondary metrics

- Form submissions by topic: `jasenyys` (membership notices), `lammitys` (heater volunteers), `uintivuorot`, `muu`.
- Facebook group clicks (`cta_click` label `facebook`).
- Visits to /kokeile-avantoa and /jaseneksi#laskuri.

## Events (already wired in the code)

| Event | Where | Parameters (no personal data) |
|---|---|---|
| `cta_click` | Hero, bands, mobile bar, contact | `location`, `label` |
| `directions_click` | Mobile bar, footer, home closing, /kokeile-avantoa, /avantosauna, /yhteystiedot | `location` |
| `form_start` | Form (starter) | `form` |
| `form_submit_success` | Form (starter, production only) | `form` |
| `map_load` | Click-to-load map | – |

Do not classify form starts or clicks as members or visits.

## Implementation requirements

- Choose a privacy-friendly tool (e.g. Plausible or GA4 with consent); add a consent UI if cookies are used.
- Production form: Google Apps Script + Cloudflare Turnstile (invisible), `apps-script/Site.js` already mirrors the form.

## Baseline

- No previous website, so no web baseline. No lab speed baseline was measured for the demo.
- Facebook group: 326 members on 18.12.2026; about 13 posts in the last month.
- Ask the association for last season's numbers: members, single visits (cash box / MobilePay), heating shifts.

## Optimisation ideas after launch

- Hero headline and CTA wording ("Tule kokeilemaan" vs. "Katso seuraava uinti-ilta").
- Whether the calculator increases membership notices.
- Mobile bar usage (directions vs. schedule).
