import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { PageBand, type PageBandProps } from '../core/media/PageBand'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { StepEdge, StepLine } from './Brand'

export function Arrow() {
  return <ArrowRight size={18} aria-hidden="true" className="arrow" />
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  id,
  tone = 'light',
  className = '',
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  id?: string
  tone?: 'light' | 'dark'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow flex items-center gap-3 ${dark ? 'text-hehku' : 'text-kupari'}`}>
          <StepLine width={44} className="flex-none" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`mt-4 text-[clamp(1.9rem,1.2rem+2.6vw,3.1rem)] ${dark ? 'text-white' : 'text-yo'}`}>
        {title}
      </h2>
      {lead && <p className={`mt-5 text-lg ${dark ? 'text-white/80' : 'text-harmaa'}`}>{lead}</p>}
    </div>
  )
}

/** Photo in a sized frame, revealed with a clip-path on scroll. */
export function Photo({
  name,
  alt,
  sizes,
  ratio = 'aspect-[4/3]',
  className = '',
  focus,
  caption,
}: {
  name: ImageName
  alt: string
  sizes: string
  ratio?: string
  className?: string
  focus?: string
  caption?: ReactNode
}) {
  return (
    <figure className={className}>
      <div className={`reveal-img relative overflow-hidden rounded-xl bg-yo-2 ${ratio}`}>
        <ResponsiveImage name={name} alt={alt} sizes={sizes} fill imgClassName="h-full w-full object-cover" imgStyle={focus ? { objectPosition: focus } : undefined} />
      </div>
      {caption && <figcaption className="mt-2.5 text-sm text-harmaa">{caption}</figcaption>}
    </figure>
  )
}

/** The subpage header band in the Iltavuoro look: night-blue scrim and the step edge motif. */
export function Band(props: PageBandProps) {
  return (
    <PageBand
      scrimStrength={0.82}
      className="[--band-bg:var(--color-yo)] [--band-scrim-color:var(--color-yo)] [--band-content-max:76rem] [--band-pad-x:1.25rem] sm:[--band-pad-x:2rem] [--band-motif-color:var(--color-lumi)] [--band-text-max:44rem] [--band-pad-y:clamp(1.25rem,5svh,3.25rem)]"
      classNames={{
        title: 'text-[clamp(2.1rem,1.3rem+3.4vw,3.9rem)] text-white',
        lead: 'text-lg text-white/90 sm:text-xl',
        eyebrow: 'eyebrow text-hehku',
        actions: 'pt-2',
      }}
      breadcrumbs={{
        className: 'text-sm text-white/80',
        linkClassName: 'underline underline-offset-4 hover:text-white',
        currentClassName: 'text-white',
      }}
      motif={<StepEdge className="h-6 sm:h-9" />}
      {...props}
    />
  )
}
