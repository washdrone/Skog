import Link from 'next/link'

/**
 * Hierarkisk länkning mellan platssidorna.
 *
 * Alla 21 län har en egen sida under sin landsdel. Utan explicita länkar ser
 * Google fristående sidor som tävlar om samma sökordsmönster, och samtliga nås bara
 * via /platser-hubben.
 *
 * Den här komponenten gör hierarkin explicit: varje sida länkar uppåt till sin
 * region, nedåt till sina län och i sidled till angränsande områden. Det är den
 * faktor Google beskriver som "perceived inventory" — den du påverkar mest.
 * https://developers.google.com/crawling/docs/crawl-budget
 */

export type RegionKey =
  | 'norrland'
  | 'svealand'
  | 'smaland'
  | 'stockholm'
  | 'dalarna'
  | 'vasternorrland'
  | 'jamtland'
  | 'norrbotten'
  | 'vasterbotten'
  | 'gavleborg'
  | 'varmland'
  | 'vastra-gotaland'
  | 'kalmar'
  | 'jonkoping'
  | 'kronoberg'
  | 'ostergotland'
  | 'orebro'
  | 'vastmanland'
  | 'uppsala'
  | 'sodermanland'
  | 'skane'
  | 'halland'
  | 'blekinge'
  | 'gotland'

interface RegionNode {
  label: string
  href: string
  /** Överordnad region, om sidan är ett län inom en större region. */
  parent?: RegionKey
  /** Län som ligger inom regionen. */
  children?: RegionKey[]
  /** Sidoordnade områden på samma nivå. */
  siblings?: RegionKey[]
}

export const REGIONS: Record<RegionKey, RegionNode> = {
  norrland: {
    label: 'Norrland',
    href: '/platser/skogsinventering-norrland',
    children: ['norrbotten', 'vasterbotten', 'jamtland', 'vasternorrland', 'gavleborg'],
    siblings: ['svealand', 'smaland'],
  },
  svealand: {
    label: 'Svealand',
    href: '/platser/skogsinventering-svealand',
    children: ['dalarna', 'varmland', 'orebro', 'uppsala', 'sodermanland', 'vastmanland', 'stockholm'],
    siblings: ['norrland', 'smaland'],
  },
  smaland: {
    label: 'Småland & Götaland',
    href: '/platser/skogsinventering-smaland',
    children: ['vastra-gotaland', 'kalmar', 'jonkoping', 'kronoberg', 'ostergotland', 'skane', 'halland', 'blekinge', 'gotland'],
    siblings: ['svealand', 'norrland'],
  },
  jamtland: {
    label: 'Jämtland',
    href: '/platser/skogsinventering-jamtland',
    parent: 'norrland',
    siblings: ['vasternorrland', 'vasterbotten', 'dalarna'],
  },
  vasternorrland: {
    label: 'Västernorrland',
    href: '/platser/skogsinventering-vasternorrland',
    parent: 'norrland',
    siblings: ['jamtland', 'vasterbotten', 'gavleborg'],
  },
  dalarna: {
    label: 'Dalarna',
    href: '/platser/skogsinventering-dalarna',
    parent: 'svealand',
    siblings: ['gavleborg', 'varmland', 'jamtland'],
  },
  stockholm: {
    label: 'Stockholms län',
    href: '/platser/skogsinventering-stockholm',
    parent: 'svealand',
    siblings: ['uppsala', 'sodermanland', 'gotland'],
  },
  norrbotten: {
    label: 'Norrbotten',
    href: '/platser/skogsinventering-norrbotten',
    parent: 'norrland',
    siblings: ['vasterbotten'],
  },
  vasterbotten: {
    label: 'Västerbotten',
    href: '/platser/skogsinventering-vasterbotten',
    parent: 'norrland',
    siblings: ['norrbotten', 'jamtland', 'vasternorrland'],
  },
  gavleborg: {
    label: 'Gävleborg',
    href: '/platser/skogsinventering-gavleborg',
    parent: 'norrland',
    siblings: ['dalarna', 'vasternorrland', 'jamtland'],
  },
  varmland: {
    label: 'Värmland',
    href: '/platser/skogsinventering-varmland',
    parent: 'svealand',
    siblings: ['dalarna', 'orebro', 'vastra-gotaland'],
  },
  'vastra-gotaland': {
    label: 'Västra Götaland',
    href: '/platser/skogsinventering-vastra-gotaland',
    parent: 'smaland',
    siblings: ['varmland', 'jonkoping', 'halland', 'orebro'],
  },
  kalmar: {
    label: 'Kalmar län',
    href: '/platser/skogsinventering-kalmar',
    parent: 'smaland',
    siblings: ['kronoberg', 'jonkoping', 'ostergotland', 'blekinge'],
  },
  jonkoping: {
    label: 'Jönköpings län',
    href: '/platser/skogsinventering-jonkoping',
    parent: 'smaland',
    siblings: ['vastra-gotaland', 'ostergotland', 'kronoberg', 'kalmar'],
  },
  kronoberg: {
    label: 'Kronoberg',
    href: '/platser/skogsinventering-kronoberg',
    parent: 'smaland',
    siblings: ['jonkoping', 'kalmar', 'blekinge', 'halland'],
  },
  ostergotland: {
    label: 'Östergötland',
    href: '/platser/skogsinventering-ostergotland',
    parent: 'smaland',
    siblings: ['jonkoping', 'kalmar', 'orebro', 'sodermanland'],
  },
  orebro: {
    label: 'Örebro län',
    href: '/platser/skogsinventering-orebro',
    parent: 'svealand',
    siblings: ['varmland', 'vastmanland', 'vastra-gotaland', 'ostergotland'],
  },
  vastmanland: {
    label: 'Västmanland',
    href: '/platser/skogsinventering-vastmanland',
    parent: 'svealand',
    siblings: ['orebro', 'dalarna', 'uppsala', 'sodermanland'],
  },
  uppsala: {
    label: 'Uppsala län',
    href: '/platser/skogsinventering-uppsala',
    parent: 'svealand',
    siblings: ['stockholm', 'vastmanland', 'gavleborg'],
  },
  sodermanland: {
    label: 'Södermanland',
    href: '/platser/skogsinventering-sodermanland',
    parent: 'svealand',
    siblings: ['stockholm', 'ostergotland', 'orebro', 'vastmanland'],
  },
  skane: {
    label: 'Skåne',
    href: '/platser/skogsinventering-skane',
    parent: 'smaland',
    siblings: ['blekinge', 'halland', 'kronoberg'],
  },
  halland: {
    label: 'Halland',
    href: '/platser/skogsinventering-halland',
    parent: 'smaland',
    siblings: ['vastra-gotaland', 'skane', 'kronoberg'],
  },
  blekinge: {
    label: 'Blekinge',
    href: '/platser/skogsinventering-blekinge',
    parent: 'smaland',
    siblings: ['skane', 'kronoberg', 'kalmar'],
  },
  gotland: {
    label: 'Gotland',
    href: '/platser/skogsinventering-gotland',
    parent: 'smaland',
    siblings: ['kalmar', 'stockholm'],
  },
}

/** Länen med mest produktiv skogsmark, i storleksordning (SLU, mittår 2023). */
export const SKOGSLAN: RegionKey[] = [
  'norrbotten',
  'vasterbotten',
  'jamtland',
  'dalarna',
  'vasternorrland',
  'gavleborg',
  'varmland',
  'vastra-gotaland',
]

export function SkogslanLinks() {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {SKOGSLAN.map((key) => (
        <li key={key}>
          <Link
            href={REGIONS[key].href}
            className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-forest-400 hover:text-forest-700"
          >
            {REGIONS[key].label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function RegionCard({ node, prefix }: { node: RegionNode; prefix: string }) {
  return (
    <Link
      href={node.href}
      className="group rounded-2xl border border-slate-200/80 bg-white px-5 py-4 transition-all duration-300 hover:border-forest-200 hover:shadow-lg hover:shadow-forest-500/[0.05] hover:-translate-y-0.5"
    >
      <span className="block text-xs font-medium uppercase tracking-wider text-forest-600">
        {prefix}
      </span>
      <span className="mt-1 block text-sm font-semibold text-slate-800 group-hover:text-forest-700 transition-colors">
        Skogsinventering i {node.label}
      </span>
    </Link>
  )
}

export default function RegionLinks({ current }: { current: RegionKey }) {
  const node = REGIONS[current]
  const parent = node.parent ? REGIONS[node.parent] : undefined
  const children = (node.children ?? []).map((key) => REGIONS[key])
  const siblings = (node.siblings ?? []).map((key) => REGIONS[key])

  return (
    <section className="bg-white section-padding-sm border-t border-slate-200">
      <div className="container-page">
        <h2 className="text-center text-heading text-slate-900">Angränsande områden</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-slate-500">
          Vi arbetar rikstäckande. Ligger er fastighet i ett angränsande område hittar ni
          rätt sida här.
        </p>

        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {parent && <RegionCard node={parent} prefix="Överordnad region" />}
          {children.map((child) => (
            <RegionCard key={child.href} node={child} prefix="Län inom regionen" />
          ))}
          {siblings.map((sibling) => (
            <RegionCard key={sibling.href} node={sibling} prefix="Angränsande" />
          ))}
        </div>

        <p className="mt-8 text-center text-sm">
          <Link
            href="/platser"
            className="font-semibold text-forest-600 underline hover:text-forest-800"
          >
            Se samtliga regioner
          </Link>
        </p>
      </div>
    </section>
  )
}
