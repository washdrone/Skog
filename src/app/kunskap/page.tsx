import { createMetadata, SITE_URL } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'
import Breadcrumbs from '@/components/Breadcrumbs'
import Link from 'next/link'

export const metadata = createMetadata({
  title: 'Kunskap om drönare i skogsbruket',
  description:
    'Guider om skogsinventering, trädhöjdsmätning, planträkning och skogsskadeinventering med drönare. Barkborre, stormskada, satellitdata, säsong och kostnader.',
  path: '/kunskap',
})

const articles = [
  {
    href: '/kunskap/skogsinventering-kostnad',
    title: 'Vad kostar skogsinventering?',
    description:
      'Pris per areal, vad som ingår och vad som påverkar priset.',
  },
  {
    href: '/kunskap/skogsbruksplan-kostnad',
    title: 'Vad kostar en skogsbruksplan?',
    description:
      'Räkneexempel för 20, 50 och 100 hektar, och vad du kan göra gratis.',
  },
  {
    href: '/kunskap/kopa-skog',
    title: 'Köpa skog: pris per hektar och checklista',
    description:
      'Vad skogen kostar i olika delar av landet och vad du bör kontrollera före budet.',
  },
  {
    href: '/kunskap/virkesforrad',
    title: 'Virkesförråd: så räknar du ut hur mycket du har',
    description:
      'Tre sätt att mäta, ett räkneexempel och vad som är normalt i din del av landet.',
  },
  {
    href: '/kunskap/barkborre-tidigt',
    title: 'Granbarkborre: tecken på angrepp och kontroll',
    description:
      'Så känner du igen ett angrepp, och vad en flygning kan och inte kan visa.',
  },
  {
    href: '/kunskap/stormskada-checklista',
    title: 'Stormfälld skog: checklista för skogsägare',
    description:
      'Säkerhet, försäkring, dokumentation och när virket måste ut ur skogen.',
  },
  {
    href: '/kunskap/dronare-vs-satellitdata',
    title: 'Drönare vs satellitdata',
    description:
      'Upplösning, kostnad, täckning och frekvens — en detaljerad jämförelse för skogsbruk.',
  },
  {
    href: '/kunskap/lidar-vs-dronare',
    title: 'LiDAR vs fotogrammetri',
    description:
      'Teknisk jämförelse av två metoder för att skapa höjdmodeller av skog.',
  },
  {
    href: '/kunskap/sasongsguide-skogsinventering',
    title: 'Bästa tid för skogsinventering — säsongsguide',
    description:
      'Månad-för-månad-guide till optimal tidpunkt för varje typ av drönarbaserad skogsanalys.',
  },
  {
    href: '/kunskap/ordlista',
    title: 'Ordlista — begrepp inom drönarbaserad skogsdata',
    description:
      'Definitioner av ortofoto, punktmoln, DSM, DTM, CHM, GSD, RTK, GNSS och andra centrala begrepp.',
  },
]

export default function KunskapPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Hem', url: '/' },
              { name: 'Kunskap', url: '/kunskap' },
            ])
          ),
        }}
      />
      {/* ItemList över hubbens artiklar — hjälper sökmotorer att förstå
          kunskapsbanken som en samling och koppla artiklarna till den */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Kunskap om drönarbaserad skogsanalys',
            itemListElement: articles.map((article, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: article.title,
              url: `${SITE_URL}${article.href}`,
            })),
          }),
        }}
      />

      <Breadcrumbs items={[{ label: 'Kunskap' }]} />

      <section className="gradient-hero section-padding">
        <div className="container-page max-w-3xl text-center">
          <h1 className="text-display text-white sm:text-display-lg">
            Kunskap om drönarbaserad skogsanalys
          </h1>
          <p className="mt-5 text-lg text-white/60 leading-relaxed">
            Guider, jämförelser och förklaringar som hjälper dig att förstå hur drönarteknik
            kan effektivisera och förbättra skogsbruket.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-forest-300 hover:shadow-md"
              >
                <h2 className="text-heading text-slate-900 group-hover:text-forest-700 transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {article.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-forest-600 group-hover:text-forest-700">
                  Läs mer
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
