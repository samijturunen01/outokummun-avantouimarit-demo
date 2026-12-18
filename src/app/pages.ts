/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 */
import type { ComponentType } from 'react'
import { SiteLayout } from '../layout/SiteLayout'
import { AvantosaunaPage } from '../pages/Avantosauna'
import { HomePage } from '../pages/Home'
import { JaseneksiPage } from '../pages/Jaseneksi'
import { KokeilePage } from '../pages/Kokeile'
import { NotFoundPage as NotFound, PrivacyPage } from '../pages/Utility'
import { YhdistysPage } from '../pages/Yhdistys'
import { YhteystiedotPage } from '../pages/Yhteystiedot'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
export const pages: Record<string, ComponentType> = {
  home: HomePage,
  kokeile: KokeilePage,
  avantosauna: AvantosaunaPage,
  jaseneksi: JaseneksiPage,
  yhdistys: YhdistysPage,
  yhteystiedot: YhteystiedotPage,
  privacy: PrivacyPage,
}
