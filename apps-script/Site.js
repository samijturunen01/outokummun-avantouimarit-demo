/**
 * Site-specific settings for the contact form backend (Code.js) – Outokummun Avantouimarit ry.
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties. The unit test apps-script/site-sync.test.ts fails if these fields drift from
 * the frontend form registered under `formId` in src/forms.ts.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'Outokummun Avantouimarit ry',
  senderName: 'Avantouimareiden verkkosivujen lomake',
  subjectPrefix: 'Uusi viesti avantouimareiden sivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`). Production domain: not decided.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email (night blue). */
  accentColor: '#2B4C99',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * Conditional fields (address, lammittaja, message, lisatiedot) are optional here.
   */
  fields: [
    {
      key: 'aihe',
      label: 'Aihe',
      required: true,
      max: 200,
      options: {
        jasenyys: 'Haluan liittyä jäseneksi',
        uintivuorot: 'Kysymys uintivuoroista tai kokeilusta',
        lammitys: 'Voisin lämmittää saunaa',
        muu: 'Muu asia',
      },
    },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'email', label: 'Sähköposti', required: true, max: 120, type: 'email' },
    { key: 'phone', label: 'Puhelinnumero', max: 30, type: 'phone' },
    { key: 'address', label: 'Postiosoite', min: 5, max: 160 },
    { key: 'lammittaja', label: 'Voi ottaa lämmitysvuoroja', max: 10 },
    { key: 'message', label: 'Viesti', min: 10, max: 2000, type: 'long' },
    { key: 'lisatiedot', label: 'Lisätiedot', max: 1000, type: 'long' },
  ],
}
