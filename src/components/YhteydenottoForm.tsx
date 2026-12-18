/**
 * The site's one form (src/forms.ts), styled for the Iltavuoro look. Used on the contact page and,
 * with the topic preselected, on the membership page. In the demo nothing is sent or stored:
 * the starter's demo transport answers "Demoversio – viestiä ei lähetetty."
 */
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { ExternalLink } from '../core/media/links'
import { facebookGroup } from '../data/uinti'
import { yhteydenottoForm, type Topic } from '../forms'

function TextField({ form, field }: { form: FormController; field: FieldSpec }) {
  const mark = field.required ? <span aria-hidden="true"> *</span> : <span className="font-normal text-harmaa"> (vapaaehtoinen)</span>
  return (
    <div data-field-wrap={field.name}>
      <label htmlFor={form.ids[field.name]} className="field-label text-yo">
        {field.label}
        {mark}
      </label>
      {field.type === 'textarea' ? (
        <textarea {...form.input(field.name)} rows={field.name === 'lisatiedot' ? 3 : 5} className="field-input" />
      ) : (
        <input {...form.input(field.name)} className="field-input" />
      )}
      <FieldError form={form} name={field.name} className="field-error" />
    </div>
  )
}

export function YhteydenottoForm({ topic, submitLabel = 'Lähetä viesti', compactTopics = false }: { topic?: Topic; submitLabel?: string; compactTopics?: boolean }) {
  const form = useForm(yhteydenottoForm, { initialValues: topic ? { aihe: topic } : undefined })
  const fields = Object.fromEntries(yhteydenottoForm.fields.map((f) => [f.name, f]))
  const visible = new Set(form.visibleFields.map((f) => f.name))
  const join = form.values.aihe === 'jasenyys'
  const aihe = fields.aihe

  return (
    <form {...form.formProps} className="space-y-6">
      <ErrorSummary form={form} className="rounded-xl border-2 border-[#b42318] bg-white p-5 text-[#7a1a12] [&_a]:font-semibold [&_a]:underline [&_h2]:font-sans [&_h2]:text-lg [&_h2]:font-bold" />
      <p className="text-sm text-harmaa">Tähdellä (*) merkityt kentät ovat pakollisia.</p>

      <fieldset id={form.ids.aihe} tabIndex={-1} className={compactTopics ? "sr-only" : undefined}>
        <legend className="field-label text-yo">
          {aihe.label}
          <span aria-hidden="true"> *</span>
        </legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {aihe.options?.map((o) => (
            <label
              key={o.value}
              className="flex cursor-pointer items-center gap-3 rounded-lg border-[1.5px] border-[#8b98ab] bg-white px-4 py-3 font-semibold text-yo transition-colors hover:border-sini has-[:checked]:border-sini has-[:checked]:bg-[#eef3fc] has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-sini/40"
            >
              <input {...form.option('aihe', o.value)} className="h-5 w-5 flex-none accent-sini" />
              {o.label}
            </label>
          ))}
        </div>
        <FieldError form={form} name="aihe" className="field-error" />
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextField form={form} field={fields.name} />
        </div>
        <TextField form={form} field={fields.email} />
        <TextField form={form} field={fields.phone} />
      </div>

      {visible.has('address') && <TextField form={form} field={fields.address} />}

      {visible.has('lammittaja') && (
        <div data-field-wrap="lammittaja">
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border-[1.5px] border-jaa bg-white px-4 py-3.5 text-yo">
            <input {...form.input('lammittaja')} className="mt-1 h-5 w-5 flex-none accent-sini" />
            <span>
              <span className="font-semibold">{fields.lammittaja.label}</span>
              <span className="text-harmaa"> (vapaaehtoinen)</span>
              <span className="block text-sm text-harmaa">Jokaisesta lämmitysvuorosta hyvitetään 10 uintia.</span>
            </span>
          </label>
          <FieldError form={form} name="lammittaja" className="field-error" />
        </div>
      )}

      {visible.has('message') && <TextField form={form} field={fields.message} />}
      {visible.has('lisatiedot') && <TextField form={form} field={fields.lisatiedot} />}

      {join && (
        <p className="rounded-lg bg-lumi-2 p-4 text-sm text-harmaa">
          Jäsenenä merkitset uintisi saunalla olevaan uintilistaan, ja uinnit laskutetaan keväällä postiosoitteeseesi.
        </p>
      )}

      <Honeypot form={form} />
      <div className="flex flex-wrap items-center gap-4">
        <button {...form.submitProps} className="btn btn-yo disabled:cursor-not-allowed disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : submitLabel}
        </button>
      </div>
      <FormStatusMessage form={form} className="rounded-lg border border-jaa bg-white p-4 font-semibold text-yo empty:hidden" />
      <p className="text-sm text-harmaa">
        Voit kysyä myös yhdistyksen{' '}
        <ExternalLink href={facebookGroup.url} className="link">
          Facebook-ryhmässä
        </ExternalLink>{' '}
        tai suoraan saunalla uinti-iltoina.
      </p>
    </form>
  )
}
