/**
 * Brand pieces. The association has no logo, so this is a CONCEPT wordmark (customer approval
 * needed before production use – docs/PROJECT_STATUS.md "Brand kit"): the avanto stairs stepping
 * down into the water, the blue hour and the pier lamp.
 */
import { asset } from '../core/runtime'

/** The mark as an <img> of an SVG file: cached once, repeated in the header and footer. */
export function Mark({ className = 'h-11 w-11' }: { className?: string }) {
  return <img src={asset('brand/merkki.svg')} alt="" width={64} height={64} className={className} />
}

export function Wordmark({ tone = 'light', size = 'md' }: { tone?: 'light' | 'dark'; size?: 'md' | 'lg' }) {
  const lg = size === 'lg'
  return (
    <span className="flex items-center gap-3">
      <Mark className={lg ? 'h-14 w-14' : 'h-11 w-11'} />
      <span className="flex flex-col leading-none">
        <span className={`eyebrow ${lg ? 'text-[0.78rem]' : 'text-[0.68rem]'} ${tone === 'light' ? 'text-sini-vaalea' : 'text-sini'}`}>{'Outokummun '}</span>
        <span className={`font-display font-semibold tracking-[-0.01em] ${lg ? 'text-[1.7rem]' : 'text-[1.32rem]'} ${tone === 'light' ? 'text-white' : 'text-yo'}`}>
          Avantouimarit
        </span>
      </span>
    </span>
  )
}

/**
 * The recurring motif: a line that steps down three stairs and runs out as a waterline – the
 * avanto ladder of the mark. `draw` lets the home hero draw it once (html.intro).
 */
export function StepLine({ className = '', draw = false, width = 220 }: { className?: string; draw?: boolean; width?: number }) {
  return (
    <svg
      viewBox="0 0 220 40"
      width={width}
      height={(width / 220) * 40}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`${draw ? 'step-draw' : ''} ${className}`}
    >
      <path
        pathLength={1}
        d="M1 5H52V15H78V25H104V35H126c5.5-4.6 11-4.6 16.5 0s11 4.6 16.5 0 11-4.6 16.5 0 11 4.6 16.5 0 11-4.6 16.5 0"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Band / section edge: the three steps cut into the bottom edge of a photo band. */
export function StepEdge({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 36" preserveAspectRatio="none" height="36" aria-hidden="true" focusable="false" className={className}>
      <path d="M0 36H1440V0H1350V12H1260V24H1170V36Z" fill="currentColor" />
    </svg>
  )
}
