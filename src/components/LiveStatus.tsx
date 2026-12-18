/**
 * Live swim status in Finnish time (Master Prompt §7 "Live open status"). Rendered only in the
 * browser: the prerendered HTML cannot know the visitor's moment, so the server snapshot is null
 * and the reserved space stays empty until hydration. Re-evaluated on every full minute and when
 * the tab becomes visible again (background tabs throttle timers).
 */
import { useSyncExternalStore } from 'react'
import { swimStatus, type SwimStatus } from '../data/uinti-status'

function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>
  const tick = () => {
    onChange()
    timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  }
  timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  const onVisible = () => {
    if (document.visibilityState === 'visible') onChange()
  }
  document.addEventListener('visibilitychange', onVisible)
  return () => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', onVisible)
  }
}

/** The current minute (stable between ticks), or null during prerendering and hydration. */
function useMinute(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 60_000),
    () => null,
  )
}

export function useSwimStatus(): SwimStatus | null {
  const minute = useMinute()
  return minute === null ? null : swimStatus(new Date(minute * 60_000))
}

const dot = (s: SwimStatus) => (s.live ? 'bg-[#5fd39a] shadow-[0_0_0_4px_rgb(95_211_154/0.22)]' : s.kind === 'offseason' ? 'bg-jaa' : 'bg-hehku')

/** Compact one-line status (hero, header, mobile menu). */
export function LiveStatusChip({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const s = useSwimStatus()
  return (
    <p className={`min-h-[1.6em] ${className}`} data-live-status={s?.kind ?? ''} aria-live="polite">
      {s && (
        <span className={`inline-flex items-center gap-2.5 font-semibold ${tone === 'dark' ? 'text-white' : 'text-yo'}`}>
          <span className={`relative inline-block h-2.5 w-2.5 flex-none rounded-full ${dot(s)}`} aria-hidden="true" />
          {s.headline}
        </span>
      )}
    </p>
  )
}

/** Larger status with the detail line (schedule sections, contact page). */
export function LiveStatusCard({ className = '', tone = 'light' }: { className?: string; tone?: 'dark' | 'light' }) {
  const s = useSwimStatus()
  return (
    <div className={`min-h-[4.25rem] ${className}`} data-live-status={s?.kind ?? ''} aria-live="polite">
      {s && (
        <>
          <p className={`flex items-center gap-3 text-lg font-bold ${tone === 'dark' ? 'text-white' : 'text-yo'}`}>
            <span className={`inline-block h-3 w-3 flex-none rounded-full ${dot(s)}`} aria-hidden="true" />
            {s.headline}
          </p>
          <p className={`mt-1 pl-6 ${tone === 'dark' ? 'text-white/80' : 'text-harmaa'}`}>{s.detail}</p>
        </>
      )}
    </div>
  )
}
