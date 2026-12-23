import { createMetadata } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'
import Breadcrumbs from '@/components/Breadcrumbs'
import CTABand from '@/components/CTABand'
import Link from 'next/link'

export const metadata = createMetadata({
  title: 'Skogsinventering i hela Sverige: hitta ditt län',
  description:
    'Skogsinventering i hela Sverige. Se hur mycket skog och virke som finns i ditt län, vem som äger den och vad du bör kontrollera i din egen skog.',
  path: '/platser',
})

/**
 * SLU, Riksskogstaxeringen, femårsmedelvärde med mittår 2023 (hämtat 2026-12-23).
 * Produktiv skogsmark utanför formellt skyddade områden, tabell 3.3 och 3.19.
 */
const LAN = [
  { name: 'Norrbotten', slug: 'norrbotten', areal: '3 280 000', enskilda: '38 %', volym: '97' },
  { name: 'Västerbotten', slug: 'vasterbotten', areal: '2 995 000', enskilda: '46 %', volym: '115' },
  { name: 'Jämtland', slug: 'jamtland', areal: '2 595 000', enskilda: '44 %', volym: '131' },
  { name: 'Dalarna', slug: 'dalarna', areal: '1 896 000', enskilda: '42 %', volym: '132' },
  { name: 'Västernorrland', slug: 'vasternorrland', areal: '1 635 000', enskilda: '41 %', volym: '145' },
  { name: 'Gävleborg', slug: 'gavleborg', areal: '1 469 000', enskilda: '43 %', volym: '149' },
  { name: 'Värmland', slug: 'varmland', areal: '1 305 000', enskilda: '59 %', volym: '166' },
  { name: 'Västra Götaland', slug: 'vastra-gotaland', areal: '1 263 000', enskilda: '82 %', volym: '184' },
  { name: 'Kalmar', slug: 'kalmar', areal: '703 000', enskilda: '81 %', volym: '172' },
  { name: 'Jönköping', slug: 'jonkoping', areal: '686 000', enskilda: '79 %', volym: '182' },
  { name: 'Kronoberg', slug: 'kronoberg', areal: '635 000', enskilda: '80 %', volym: '153' },
  { name: 'Östergötland', slug: 'ostergotland', areal: '605 000', enskilda: '58 %', volym: '175' },
  { name: 'Örebro', slug: 'orebro', areal: '589 000', enskilda: '49 %', volym: '170' },
  { name: 'Uppsala', slug: 'uppsala', areal: '491 000', enskilda: '45 %', volym: '174' },
  { name: 'Skåne', slug: 'skane', areal: '406 000', enskilda: '76 %', volym: '197' },
  { name: 'Södermanland', slug: 'sodermanland', areal: '326 000', enskilda: '64 %', volym: '157' },
  { name: 'Västmanland', slug: 'vastmanland', areal: '302 000', enskilda: '53 %', volym: '159' },
  { name: 'Stockholm', slug: 'stockholm', areal: '292 000', enskilda: '57 %', volym: '185' },
  { name: 'Halland', slug: 'halland', areal: '287 000', enskilda: '87 %', volym: '187' },
  { name: 'Blekinge', slug: 'blekinge', areal: '179 000', enskilda: '89 %', volym: '190' },
  { name: 'Gotland', slug: 'gotland', areal: '115 000', enskilda: '82 %', volym: '128' },
]

const REGIONS = [
  {
    name: 'Norrland',
    href: '/platser/skogsinventering-norrland',
    counties: 'Norrbotten, Västerbotten, Jämtland, Västernorrland, Gävleborg',
    description: 'Stora arealer och långa avstånd. Här finns mer än hälften av landets produktiva skogsmark.',
  },
  {
    name: 'Svealand',
    href: '/platser/skogsinventering-svealand',
    counties: 'Dalarna, Värmland, Örebro, Västmanland, Uppsala, Södermanland, Stockholm',
    description: 'Från fjällnära skog i Dalarna till blandskog i Mälardalen.',
  },
  {
    name: 'Småland & Götaland',
    href: '/platser/skogsinventering-smaland',
    counties: 'Jönköping, Kronoberg, Kalmar samt övriga Götaland',
    description: 'Mest virke per hektar i landet, och de flesta äger skogen privat.',
  },
]

export default function PlatserPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Hem', url: '/' },
              { name: 'Platser', url: '/platser' },
            ])
          ),
        }}
      />

      <Breadcrumbs items={[{ label: 'Platser' }]} />

      <header className="relative overflow-hidden gradient-hero py-14 sm:py-20">
        <div className="absolute inset-0 bg-grid" />
        <div className="relative container-page max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Skogsinventering i hela Sverige
          </h1>
          <p className="mt-4 mx-auto max-w-2xl text-lg leading-relaxed text-white/60">
            Välj ditt län och se hur mycket virke som är normalt där, vem som äger skogen och vad du bör kontrollera på din egen mark.
          </p>
        </div>
      </header>

      <section className="section-padding">
        <div className="container-page max-w-4xl mx-auto">
          <h2 className="text-heading-xl text-slate-900">Så mycket skog finns i ditt län</h2>
          <p className="mt-4 text-slate-600">
            Alla 21 län, från mest till minst skog. De åtta första har tre fjärdedelar av landets produktiva skogsmark. Virkesförrådet är ett snitt för all skog, från
            nyplanterat till gammalt.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 text-slate-900">
                  <th className="py-3 pr-3 font-semibold">Län</th>
                  <th className="py-3 pr-3 text-right font-semibold">Skog, hektar</th>
                  <th className="py-3 pr-3 text-right font-semibold">Enskilda ägare</th>
                  <th className="py-3 text-right font-semibold">m³sk/ha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {LAN.map((l) => (
                  <tr key={l.slug}>
                    <td className="py-3 pr-3">
                      <Link href={`/platser/skogsinventering-${l.slug}`} className="font-semibold text-forest-600 underline hover:text-forest-800">
                        {l.name}
                      </Link>
                    </td>
                    <td className="py-3 pr-3 text-right">{l.areal}</td>
                    <td className="py-3 pr-3 text-right">{l.enskilda}</td>
                    <td className="py-3 text-right">{l.volym}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Källa:{' '}
            <a href="https://skogsstatistik.slu.se/" className="underline hover:text-forest-700">
              SLU, Riksskogstaxeringen
            </a>
            , mittår 2023. Produktiv skogsmark utanför formellt skyddade områden.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="text-center">
            <span className="badge">Regioner</span>
            <h2 className="mt-4 text-heading-xl text-slate-900 sm:text-display">Landsdelar</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Vi tar uppdrag i hela landet. Har du skog i flera län kan du börja med landsdelen.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {REGIONS.map((region) => (
              <Link
                key={region.href}
                href={region.href}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-forest-200 hover:shadow-xl hover:shadow-forest-500/[0.06] hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-forest-700 transition-colors">
                  {region.name}
                </h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-forest-600">
                  {region.counties}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-500">
                  {region.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-600 group-hover:text-forest-700 transition-colors">
                  Läs mer
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand ctaHref="/offert" />
    </>
  )
}
