/**
 * PROJECT ROUTE REGISTRY – every URL of the Outokummun Avantouimarit ry website (Apollo).
 * Pure data: router, prerendering, <head>, navigation and the tests read it.
 */
import { site } from '../site.config'
import { defineRoutes } from './core/routing/routes'
import { faqJsonLd } from './core/seo/jsonld'
import { faq } from './data/faq'

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Avantouinti ja puusauna Kolmikannassa, Outokumpu',
      description:
        'Avanto ja puusauna Kolmikannassa ti, to ja su lokakuusta huhtikuuhun. Kokeile ilman ilmoittautumista: kertamaksu 4 €, opiskelijat 2 €.',
      nav: { label: 'Etusivu', order: 0 },
    },
    {
      id: 'kokeile',
      path: '/kokeile-avantoa',
      title: 'Kokeile avantouintia Outokummussa – ajat, hinnat ja ohjeet',
      description:
        'Avoin vuoro ti, to ja su klo 19–21 Kolmikannan vanhalla saunalla, ei ilmoittautumista. Kertamaksu 4 €, opiskelijat 2 €. Ensikertalaisen ohjeet.',
      nav: { label: 'Tule uimaan', order: 10 },
      breadcrumbLabel: 'Kokeile avantoa',
      jsonLd: () => [faqJsonLd(faq)],
      sections: [
        { id: 'uintiajat', label: 'Uintiajat' },
        { id: 'hinnat', label: 'Hinnat' },
        { id: 'ensikertalaiselle', label: 'Ensikertalaiselle' },
        { id: 'kysymykset', label: 'Kysymykset' },
      ],
    },
    {
      id: 'avantosauna',
      path: '/avantosauna',
      title: 'Kolmikannan avantosauna – puusauna, avanto ja laituri',
      description:
        'Hirsinen puusauna, pumpulla auki pidetty avanto, valaistu laituri ja erilliset pukuhuoneet Kolmikannan leirikeskuksessa, noin 6 km Outokummun keskustasta.',
      nav: { label: 'Avantosauna', order: 20 },
      sections: [{ id: 'sijainti', label: 'Sijainti ja saapuminen' }],
    },
    {
      id: 'jaseneksi',
      path: '/jaseneksi',
      title: 'Liity Outokummun Avantouimareiden jäseneksi',
      description:
        'Jäsenmaksu 50 € vuodessa ja uinti 1 € kerralta. Jäsenillä on oma vuoro klo 17–19, ja saunan lämmitysvuorosta hyvitetään 10 uintia. Laske, milloin jäsenyys kannattaa.',
      nav: { label: 'Jäseneksi', order: 30 },
      sections: [
        { id: 'laskuri', label: 'Jäsenyyslaskuri' },
        { id: 'liity', label: 'Liity jäseneksi' },
      ],
    },
    {
      id: 'yhdistys',
      path: '/yhdistys',
      title: 'Yhdistys – talkoovoimin lämpiävä avantosauna',
      description:
        'Outokummun Avantouimarit ry: hallitus, sääntömääräinen vuosikokous lokakuussa, talkoolämmittäjät ja yhteiset pelisäännöt. Avantosauna – hyvän mielen paikka.',
      nav: { label: 'Yhdistys', order: 40 },
      sections: [
        { id: 'pelisaannot', label: 'Pelisäännöt' },
        { id: 'muistilista', label: 'Lämmittäjän muistilista' },
      ],
    },
    {
      id: 'yhteystiedot',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja reittiohjeet Kolmikannan avantosaunalle',
      description:
        'Kysy uintivuoroista, jäsenyydestä tai lämmitysvuoroista lomakkeella tai Facebook-ryhmässä. Avantosauna on Kolmikannan leirikeskuksessa, Rikkarannantie, Outokumpu.',
      nav: { label: 'Yhteystiedot', order: 50 },
      sections: [{ id: 'lomake', label: 'Lomake' }],
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      title: 'Tietosuojaseloste',
      description: 'Miten Outokummun Avantouimarit ry:n verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot ja oikeutesi.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle tai katso seuraavan uinti-illan aika.',
    },
  ],
  site,
)
