/**
 * Visible breadcrumbs of the current page (home → parent pages → this page), built from the same
 * trail and labels as the page's BreadcrumbList structured data (core/seo/head.ts), so the two
 * always match. Labels come from the route registry: breadcrumbLabel, nav label, title.
 *
 * Unstyled apart from the list layout in the base styles ([data-breadcrumbs] ol); style it with
 * class names. Renders nothing on the home page and the 404 page (a trail of one is no trail).
 * <PageBand> shows it by default; it also works on its own, anywhere on a page.
 *
 * Test hook: data-breadcrumbs. The current page is the last item, marked aria-current="page".
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useBreadcrumbTrail, useStrings } from './hooks'
import { breadcrumbLabelOf } from './routes'

export interface BreadcrumbsProps {
  className?: string
  /** Class of the <ol>. */
  listClassName?: string
  /** Class of each <li>. */
  itemClassName?: string
  /** Class of the links to parent pages. */
  linkClassName?: string
  /** Class of the current page's label. */
  currentClassName?: string
  /** Class of the separator. */
  separatorClassName?: string
  /** Separator between items: text or an icon. Hidden from screen readers. Default "›". */
  separator?: ReactNode
  /** Accessible name of the <nav> landmark. Default "Murupolku" / "Breadcrumb". */
  label?: string
}

export function Breadcrumbs({
  className,
  listClassName,
  itemClassName,
  linkClassName,
  currentClassName,
  separatorClassName,
  separator = '›',
  label,
}: BreadcrumbsProps) {
  const trail = useBreadcrumbTrail()
  const t = useStrings()
  if (trail.length < 2) return null
  return (
    <nav aria-label={label ?? t('breadcrumbs')} data-breadcrumbs="" className={className}>
      <ol className={listClassName}>
        {trail.map((route, i) => {
          const last = i === trail.length - 1
          return (
            <li key={route.id} className={itemClassName}>
              {i > 0 ? (
                <span aria-hidden="true" data-breadcrumb-separator="" className={separatorClassName}>
                  {separator}
                </span>
              ) : null}
              {last ? (
                <span aria-current="page" className={currentClassName}>
                  {breadcrumbLabelOf(route)}
                </span>
              ) : (
                <Link to={route.path} className={linkClassName}>
                  {breadcrumbLabelOf(route)}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
