/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Every photo is the association's own: posted by the admins (board members) of the public
 * Facebook group "Outokummun avantouimarit" – sources in docs/ASSET_PROVENANCE.md.
 * crop = [left, top, width, height] in source pixels.
 */
const F = 'source-assets/original/facebook/'

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** Phone photos from Facebook: a slightly higher quality keeps the night skies clean. */
  quality: 82,
  images: {
    // Home hero (full-bleed, priority) – enlarged 2× with Real-ESRGAN, see ASSET_PROVENANCE.
    'hero-laituri-yo': { file: `${F}laituri-yovalaistus.jpg`, widths: [960, 1280, 1600, 1920, 2560, 3200] },
    'hero-laituri-yo-puhelin': { file: `${F}laituri-yovalaistus.jpg`, widths: [480, 720, 960, 1200], crop: [1180, 0, 1640, 2304] },

    // Hero strip thumbnails + home sections
    'avantoportaat-jaassa': { file: `${F}avantoportaat-jaassa.jpg`, widths: [320, 480, 720, 960, 1280] },
    'kiuas-ja-puut': { file: `${F}kiuas-ja-puut.jpg`, widths: [320, 480, 720, 960, 1280] },
    'saunarakennus-talvella': { file: `${F}saunarakennus-talvella.jpg`, widths: [320, 480, 720, 960, 1280, 1836] },
    'avanto-iltahamarissa': { file: `${F}avanto-iltahamarissa.jpg`, widths: [320, 480, 720, 960, 1280, 1600] },
    'avanto-pumpun-pyorre': { file: `${F}avanto-pumpun-pyorre.jpg`, widths: [320, 480, 720, 960, 1280] },
    'avanto-ja-pelastusrengas': { file: `${F}avanto-ja-pelastusrengas.jpg`, widths: [480, 720, 960, 1280] },
    'avantoportaat-huurre': { file: `${F}avantoportaat-huurre.jpg`, widths: [480, 720, 960, 1320] },
    'pukuhuone': { file: `${F}pukuhuone.jpg`, widths: [480, 720, 960, 1280] },
    'pesuhuone': { file: `${F}pesuhuone.jpg`, widths: [480, 720, 960, 1280] },
    'sauna-avannon-takana': { file: `${F}sauna-avannon-takana.jpg`, widths: [480, 720, 960, 1280, 1662] },
    'polku-saunalta-avannolle': { file: `${F}polku-saunalta-avannolle.jpg`, widths: [480, 720, 960, 1280] },
    'saunapolku-talviyo': { file: `${F}saunapolku-talviyo.jpg`, widths: [360, 480, 720, 960] },
    'kauden-paattajaismakkarat': { file: `${F}kauden-paattajaismakkarat.jpg`, widths: [480, 720, 960, 1280] },
    'tulipesan-hehku': { file: `${F}tulipesan-hehku.jpg`, widths: [480, 720, 960, 1280, 1920] },
    'avanto-ja-siniristilippu': { file: `${F}avanto-ja-siniristilippu.jpg`, widths: [480, 720, 960] },
    'jaiden-lahto-kevaalla': { file: `${F}jaiden-lahto-kevaalla.jpg`, widths: [480, 720, 960, 1280, 1920] },
    'laituri-syyspaiva': { file: `${F}laituri-syyspaiva.jpg`, widths: [480, 720, 960, 1280, 1600] },

    // Subpage header bands (one photo per page, never the hero photo)
    'band-sininen-hetki': { file: `${F}laituri-sininen-hetki.jpg`, widths: [960, 1280, 1600, 2048] },
    'band-sininen-hetki-puhelin': { file: `${F}laituri-sininen-hetki.jpg`, widths: [480, 720, 960], crop: [560, 0, 1000, 1152] },
    'band-saunarakennus': { file: `${F}saunarakennus-talvella.jpg`, widths: [960, 1280, 1600, 1836] },
    'band-saunarakennus-puhelin': { file: `${F}saunarakennus-talvella.jpg`, widths: [480, 720, 960], crop: [180, 0, 1100, 1224] },
    'band-kiuas': { file: `${F}kiuas-ja-puut.jpg`, widths: [960, 1280, 1600, 1836] },
    'band-kiuas-puhelin': { file: `${F}kiuas-ja-puut.jpg`, widths: [480, 720, 960], crop: [300, 0, 1000, 1224] },
    'band-kevatilta': { file: `${F}laituri-kevatilta.jpg`, widths: [960, 1280, 1600, 1914] },
    'band-kevatilta-puhelin': { file: `${F}laituri-kevatilta.jpg`, widths: [480, 720, 960], crop: [700, 0, 900, 1074] },
  },
}
