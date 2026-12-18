/**
 * PROJECT FORM REGISTRY – the one form of the site. It serves both the contact page and the
 * membership page (topic preselected), so one Apps Script deployment covers everything.
 * apps-script/Site.js mirrors these fields (apps-script/site-sync.test.ts).
 *
 * Membership: the association asks new members for their name, postal address and phone number
 * (admin post 17.11.2025) and bills the swims in spring – so the address is asked only then.
 */
import type { FormSpec } from './core/forms/types'

export const topics = [
  { value: 'jasenyys', label: 'Haluan liittyä jäseneksi' },
  { value: 'uintivuorot', label: 'Kysymys uintivuoroista tai kokeilusta' },
  { value: 'lammitys', label: 'Voisin lämmittää saunaa' },
  { value: 'muu', label: 'Muu asia' },
] as const

export type Topic = (typeof topics)[number]['value']

const isJoin = (v: Record<string, string>) => v.aihe === 'jasenyys'

export const yhteydenottoForm: FormSpec = {
  id: 'contact',
  fields: [
    {
      name: 'aihe',
      label: 'Mitä asiasi koskee?',
      type: 'radio',
      required: true,
      options: topics,
      messages: { required: 'Valitse, mitä asiasi koskee.' },
    },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'email', label: 'Sähköposti', type: 'email', required: true, maxLength: 120, autoComplete: 'email' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: false, maxLength: 30, autoComplete: 'tel' },
    {
      name: 'address',
      label: 'Postiosoite (uintien laskua varten)',
      type: 'text',
      required: true,
      minLength: 5,
      maxLength: 160,
      autoComplete: 'street-address',
      showWhen: isJoin,
      messages: { required: 'Kirjoita postiosoitteesi – uinnit laskutetaan keväällä.' },
    },
    {
      name: 'lammittaja',
      label: 'Voin ottaa myös saunan lämmitysvuoroja',
      type: 'checkbox',
      showWhen: isJoin,
    },
    {
      name: 'message',
      label: 'Viesti',
      type: 'textarea',
      required: true,
      minLength: 10,
      maxLength: 2000,
      showWhen: (v) => !isJoin(v),
    },
    {
      name: 'lisatiedot',
      label: 'Lisätiedot',
      type: 'textarea',
      maxLength: 1000,
      showWhen: isJoin,
    },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: yhteydenottoForm,
}
