import { Link } from 'react-router'
import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { StepLine } from '../components/Brand'
import { LiveStatusChip } from '../components/LiveStatus'
import { Arrow } from '../components/ui'
import { forms } from '../forms'

const allForms = Object.values(forms)

export function PrivacyPage() {
  const notice = usePrivacyNotice(allForms)
  return (
    <>
      <section aria-labelledby="tietosuoja-title" className="on-dark bg-yo pt-12 pb-12 text-white md:pt-16">
        <div className="wrap">
          <p className="eyebrow flex items-center gap-3 text-hehku">
            <StepLine width={44} className="flex-none" />
            Outokummun Avantouimarit ry
          </p>
          <h1 id="tietosuoja-title" className="mt-4 text-[clamp(1.9rem,1.2rem+3vw,3.4rem)] text-white">
            {notice.title}
          </h1>
        </div>
      </section>
      <div className="on-light py-12 md:py-16">
        <div className="wrap">
          <PrivacyNotice
            forms={allForms}
            className="max-w-3xl space-y-4 text-lg text-muste [&_p]:text-harmaa"
            headingClassName="mt-10 font-display text-2xl text-yo"
            listClassName="list-disc space-y-1 pl-6 text-harmaa"
            linkClassName="link"
          />
        </div>
      </div>
    </>
  )
}

export function NotFoundPage() {
  return (
    <section aria-labelledby="nf-title" className="on-dark relative overflow-hidden bg-yo py-24 text-white md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/3 left-[60%] h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(235_165_86/0.22),transparent_60%)]" />
      <div className="wrap relative">
        <p className="eyebrow text-hehku">Virhe 404</p>
        <h1 id="nf-title" className="mt-4 max-w-2xl text-[clamp(2.2rem,1.3rem+3.6vw,4rem)] text-white">
          Tämä polku ei vie avantoon
        </h1>
        <StepLine className="mt-6 text-hehku" width={200} />
        <p className="mt-6 max-w-xl text-lg text-white/85">Hakemaasi sivua ei löytynyt. Ehkä se on siirretty – tai kirjoitusvirhe vei harhaan lumihankeen.</p>
        <LiveStatusChip className="mt-6" />
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-hehku">
            Etusivulle
            <Arrow />
          </Link>
          <Link to="/kokeile-avantoa" className="btn btn-line-light">
            Uintiajat ja hinnat
          </Link>
        </div>
      </div>
    </section>
  )
}
