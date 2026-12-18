/**
 * Questions newcomers actually ask in the association's Facebook group (2022–2026), answered only
 * with verified facts (docs/CONTENT_SOURCES.md). Pure data: also used for FAQPage structured data.
 */
export interface FaqItem {
  question: string
  answer: string
}

export const faq: readonly FaqItem[] = [
  {
    question: 'Pitääkö kokeilusta ilmoittaa etukäteen?',
    answer:
      'Ei tarvitse. Tule tiistaina, torstaina tai sunnuntaina kaikille avoimelle vuorolle klo 19–21. Kertamaksu on 4\u00a0€ ja opiskelijoille 2\u00a0€.',
  },
  {
    question: 'Miten kertamaksu maksetaan?',
    answer: 'Kertamaksun voi maksaa saunalla käteisellä lippaaseen tai MobilePaylla.',
  },
  {
    question: 'Onko saunassa erilliset naisten ja miesten vuorot?',
    answer: 'Ei ole. Avantosauna on sekasauna, ja saunassa ollaan uima-asu päällä. Naisilla ja miehillä on omat pukuhuoneet.',
  },
  {
    question: 'Mihin aikaan jäsenet uivat?',
    answer: 'Kello 17–19 on jäsenten vuoro. Kertakävijät, opiskelijat ja muut kävijät ovat tervetulleita kello 19–21.',
  },
  {
    question: 'Milloin uintikausi alkaa ja päättyy?',
    answer:
      'Kausi alkaa lokakuussa ja jatkuu huhtikuun loppuun. Kausi 2026–2027 alkoi sunnuntaina 11.10.2026. Poikkeuksista, kuten pyhien vuoroista, kerrotaan yhdistyksen Facebook-ryhmässä.',
  },
  {
    question: 'Voinko mennä avantoon yksin?',
    answer: 'Et. Yhteinen sääntö on, että yksin ei mennä avantoon. Pulahda vasta, kun paikalla on muitakin uimareita.',
  },
  {
    question: 'Missä avantosauna on?',
    answer:
      'Kolmikannan leirikeskuksen vanhalla saunalla, Rikkarannantie, 83500 Outokumpu – noin kuuden kilometrin päässä Outokummun keskustasta.',
  },
  {
    question: 'Voiko saunan varata yksityiskäyttöön?',
    answer:
      'Yhdistys ei vuokraa saunaa. Kolmikannan leirikeskuksen tiloja ja saunavuoroja voi kysyä leirikeskuksen yrittäjältä.',
  },
]
