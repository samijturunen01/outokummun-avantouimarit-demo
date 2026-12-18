# Asset provenance – Outokummun Avantouimarit ry

Collected 18.12.2026. The user has confirmed permission to use and publish the association's
logo, branding and authorised photos for this demo (Prompt.md §8).

## Photo source and rights

- Source platform: the association's **public Facebook group** "Outokummun avantouimarit"
  (`https://www.facebook.com/groups/507866165962075`, media → photos). The association has no
  Facebook page, website or Google listing.
- **Only photos posted by the group's three admins** (Marko Kaasinen, Eija Koistinen, Minna
  Tuupanen os. Kalteinen – the people who run the association's communication) are treated as
  the association's own photos. 84 of the 105 group photos; 83 collected (one is a 360° panorama
  that the viewer does not expose as an image). Photos by other members (21) were skipped and
  are listed in `IMAGE_REPLACEMENT_LIST.md` as photos to request if wanted.
- Collected with the starter's bundle format (`scripts/browser/facebook-photo-collector.js`
  logic, run in a signed-in Chrome; a filter kept admin posts only) → `npm run photos:unpack`
  → raw files in the git-ignored `source-assets/facebook-raw/` (`photos.json` lists the source
  URL, size and poster of every photo).
- Excluded although posted by admins: two paintings (okau-fb-005, -023, third-party artworks),
  a clip-art illustration (-021), photos from Kiilopää in Lapland (-015, -016 – not Kolmikanta),
  photos with identifiable faces as the main subject (season-end group photos -031…-039, except the
  sausage close-up -038), text-only notices (used only as research sources).
- No licence plates or other personal data are visible in the chosen photos; nothing was blurred.

## Files used on the site (`source-assets/original/facebook/` → `npm run images`)

| Local file | Raw file | Posted by / date | Size | Description | Used |
|---|---|---|---|---|---|
| laituri-yovalaistus.jpg | okau-fb-006 → **006-2x** | Marko K., 15.11.2026 | 2048×1152 → 4096×2304 | Lit pier at night, birches | Home hero (`hero-laituri-yo`, phone crop), share image |
| laituri-sininen-hetki.jpg | okau-fb-019 | Marko K., 15.10.2024 | 2048×1152 | Pier at blue hour, lamp at the end | Band /kokeile-avantoa |
| saunarakennus-talvella.jpg | okau-fb-070 | Marko K., 2.3.2018 | 1836×1224 | Log sauna in winter sun | Band /avantosauna, home |
| kiuas-ja-puut.jpg | okau-fb-063 | Marko K., 2.3.2018 | 1836×1224 | Wood stove and firewood | Band /jaseneksi, home, sauna route |
| laituri-kevatilta.jpg | okau-fb-011 | Marko K., 30.4.2026 | 1914×1074 | Pier at spring evening | Band /yhdistys |
| laituri-syyspaiva.jpg | okau-fb-009 | Eija K., 11.10.2026 | 2048×1536 | Pier on season opening day | /avantosauna seasons |
| avantoportaat-jaassa.jpg | okau-fb-054 | Marko K., 27.9.2021 | 2048×1364 | Icy steps into the avanto | Home hero thumbnail |
| avantoportaat-huurre.jpg | okau-fb-008 | Marko K., 18.10.2026 | 1320×892 | Frosted steps | /kokeile-avantoa |
| pukuhuone.jpg | okau-fb-068 | Marko K., 2.3.2018 | 1836×1224 | Changing room | Home, sauna route |
| pesuhuone.jpg | okau-fb-067 | Marko K., 2.3.2018 | 1836×1224 | Washroom | Sauna route |
| polku-saunalta-avannolle.jpg | okau-fb-071 | Marko K., 2.3.2018 | 1836×1224 | Path from sauna to pier | Sauna route |
| avanto-ja-pelastusrengas.jpg | okau-fb-059 | Marko K., 29.4.2018 | 1836×1224 | Avanto, lifebuoy, sauna | Sauna route |
| avanto-pumpun-pyorre.jpg | okau-fb-072 | Marko K., 2.3.2018 | 1836×1224 | Open water and ice edge | Home |
| sauna-avannon-takana.jpg | okau-fb-062 | Marko K., 2.3.2018 | 1662×1015 | Snowy shore, avanto, sauna | /avantosauna location |
| avanto-iltahamarissa.jpg | okau-fb-077 | Eija K., 14.1.2016 | 2048×1536 | Avanto at blue dusk | Home closing CTA, seasons |
| avanto-ja-siniristilippu.jpg | okau-fb-003 | Marko K., 6.12.2026 | 960×544 | Finnish flag by the lit avanto | Seasons |
| jaiden-lahto-kevaalla.jpg | okau-fb-035 | Marko K., 1.5.2023 | 2048×1152 | Ice melting, spring | Seasons |
| kauden-paattajaismakkarat.jpg | okau-fb-038 | Marko K., 1.5.2023 | 2048×1152 | Sausages on the grill | Home, /yhdistys |
| tulipesan-hehku.jpg | okau-fb-047 | Marko K., 26.12.2021 | 2048×1150 | Stove fire glow | /yhdistys |
| saunapolku-talviyo.jpg | okau-fb-017 | Minna T., 26.12.2024 | 1536×2048 | Sauna path at winter night | prepared, not shown yet |

### Enlargement

- `laituri-yovalaistus.jpg`: **enlarged 2× with Real-ESRGAN (realesrgan-x4plus), no content
  changes**, original 2048×1152 → 4096×2304. Checked at 100 % side by side with the original
  stretched: sharper branches, rails and deck boards; the lifebuoy and post details unchanged; the
  black sky shows no invented texture; no text, plates or faces in the photo. Passed.
- `laituri-sininen-hetki.jpg` was also enlarged as a test (okau-fb-019-2x); the foliage became
  smeared and patterned, so **the original is used** instead.

## Brand assets (created for the demo)

| File | Description | Status |
|---|---|---|
| `public/brand/merkki.svg`, `public/favicon.svg` | Concept mark: avanto stairs stepping into the water, blue-hour tile, amber lamp. Drawn by Hades Design – **the association has no logo**. | Concept, needs customer approval |
| `public/og.jpg` | Share image: hero photo (006-2x crop), concept mark and wordmark, slogan line | Generated with sharp from the above |

Third-party brand logos: none used.

## Research-only material (not published)

Annual-meeting notices and newspaper clippings in the group (okau-fb-010, -014, -018, -020, -022, -029, -053, -055, -057, -058, -074) were read as sources only.
