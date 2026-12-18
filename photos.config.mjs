/**
 * Photos to prepare (npm run photos:prepare): copies the chosen raw photos from the git-ignored
 * source-assets/facebook-raw/ to source-assets/original/ with descriptive names (Prompt.md §2, §8).
 * Source: the public Facebook group "Outokummun avantouimarit" – only photos posted by the group's
 * admins (the association's board members) are used; see docs/ASSET_PROVENANCE.md.
 * None of the chosen photos shows licence plates or identifiable faces, so no regions are blurred.
 */
export default {
  from: 'source-assets/facebook-raw',
  to: 'source-assets/original',
  photos: [
    { from: 'okau-fb-006-2x.jpg', to: 'facebook/laituri-yovalaistus.jpg' },
    { from: 'okau-fb-019.jpg', to: 'facebook/laituri-sininen-hetki.jpg' },
    { from: 'okau-fb-011.jpg', to: 'facebook/laituri-kevatilta.jpg' },
    { from: 'okau-fb-009.jpg', to: 'facebook/laituri-syyspaiva.jpg' },
    { from: 'okau-fb-054.jpg', to: 'facebook/avantoportaat-jaassa.jpg' },
    { from: 'okau-fb-008.jpg', to: 'facebook/avantoportaat-huurre.jpg' },
    { from: 'okau-fb-063.jpg', to: 'facebook/kiuas-ja-puut.jpg' },
    { from: 'okau-fb-068.jpg', to: 'facebook/pukuhuone.jpg' },
    { from: 'okau-fb-067.jpg', to: 'facebook/pesuhuone.jpg' },
    { from: 'okau-fb-070.jpg', to: 'facebook/saunarakennus-talvella.jpg' },
    { from: 'okau-fb-062.jpg', to: 'facebook/sauna-avannon-takana.jpg' },
    { from: 'okau-fb-071.jpg', to: 'facebook/polku-saunalta-avannolle.jpg' },
    { from: 'okau-fb-072.jpg', to: 'facebook/avanto-pumpun-pyorre.jpg' },
    { from: 'okau-fb-059.jpg', to: 'facebook/avanto-ja-pelastusrengas.jpg' },
    { from: 'okau-fb-077.jpg', to: 'facebook/avanto-iltahamarissa.jpg' },
    { from: 'okau-fb-017.jpg', to: 'facebook/saunapolku-talviyo.jpg' },
    { from: 'okau-fb-038.jpg', to: 'facebook/kauden-paattajaismakkarat.jpg' },
    { from: 'okau-fb-047.jpg', to: 'facebook/tulipesan-hehku.jpg' },
    { from: 'okau-fb-003.jpg', to: 'facebook/avanto-ja-siniristilippu.jpg' },
    { from: 'okau-fb-035.jpg', to: 'facebook/jaiden-lahto-kevaalla.jpg' },
  ],
}
