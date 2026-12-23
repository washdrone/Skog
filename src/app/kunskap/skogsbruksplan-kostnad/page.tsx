import { createMetadata } from '@/lib/metadata'
import { breadcrumbSchema, faqSchema, articleSchema } from '@/lib/schema'
import Breadcrumbs from '@/components/Breadcrumbs'
import FAQ from '@/components/FAQ'
import CTABand from '@/components/CTABand'
import Link from 'next/link'

const TITLE = 'Vad kostar en skogsbruksplan?'
const DESCRIPTION =
  'En skogsbruksplan kostar oftast 120–180 kr per hektar plus en startavgift på cirka 4 000 kr. Räkneexempel för 20, 50 och 100 hektar och gratis alternativ.'

export const metadata = createMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/kunskap/skogsbruksplan-kostnad',
})

const ARTICLE_DATES = {
  published: '2026-12-23',
  modified: '2026-12-23',
  modifiedDisplay: '23 december 2026',
}

const faqItems = [
  {
    question: 'Vad kostar det att göra en skogsbruksplan?',
    answer:
      'Oftast 120–180 kr per hektar plus en startavgift på cirka 4 000 kr. För 50 hektar motsvarar det ungefär 11 500–16 000 kr hos de tre leverantörer vi jämförde i december 2026.',
  },
  {
    question: 'Vem upprättar en skogsbruksplan?',
    answer:
      'En planläggare, ofta från en skogsägarförening, ett skogsbolag eller en fristående konsult. För en plan som ska användas vid certifiering ställs särskilda krav på planläggarens kompetens.',
  },
  {
    question: 'Var kan jag få en gratis skogsbruksplan?',
    answer:
      'En komplett plan med fältbesök är sällan gratis. Skogsstyrelsens kostnadsfria kartor visar volym, höjd och grundyta och räcker långt för en egen överblick, men de ersätter inte en planläggares bedömning i skogen.',
  },
  {
    question: 'Gör TimberDrone skogsbruksplaner?',
    answer:
      'Nej, vi tar fram underlag till planen: aktuella kartor, höjddata och förslag på beståndsgränser. Planläggaren gör bedömningen i fält och ansvarar för den färdiga planen.',
  },
]

export default function SkogsbruksplanKostnadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Hem', url: '/' },
              { name: 'Kunskap', url: '/kunskap' },
              { name: 'Skogsbruksplan kostnad', url: '/kunskap/skogsbruksplan-kostnad' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqItems)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              headline: TITLE,
              description: DESCRIPTION,
              url: '/kunskap/skogsbruksplan-kostnad',
              datePublished: ARTICLE_DATES.published,
              dateModified: ARTICLE_DATES.modified,
            })
          ),
        }}
      />

      <Breadcrumbs items={[{ label: 'Kunskap', href: '/kunskap' }, { label: 'Skogsbruksplan kostnad' }]} />

      <section className="gradient-hero section-padding">
        <div className="container-page max-w-3xl">
          <h1 className="text-[2.5rem] font-bold leading-tight tracking-tight text-white font-display sm:text-display-lg">Vad kostar en skogsbruksplan?</h1>
          <p className="mt-5 text-lg text-white/60 leading-relaxed">Räkneexempel för 20, 50 och 100 hektar, och vad du kan göra gratis.</p>
          <p className="mt-4 text-sm font-mono text-white/40">Senast uppdaterad: {ARTICLE_DATES.modifiedDisplay}</p>
        </div>
      </section>

      <article className="section-padding bg-white">
        <div className="container-page max-w-3xl prose-forest">
          {/* Prisuppgifter: tre leverantörers öppna sidor 2026-12-23, se CONTENT-VERIFICATION A8 */}
          <p>
            En skogsbruksplan kostar oftast 120–180 kr per hektar plus en startavgift på cirka
            4 000 kr. För 50 hektar motsvarar det ungefär 11 500–16 000 kr. Priset beror på areal, om planen
            är ny eller ska uppdateras och om den ska användas för certifiering.
          </p>

          <h2>Räkneexempel för 20, 50 och 100 hektar</h2>
          <table className="w-full text-sm border-collapse my-6">
            <thead>
              <tr className="border-b-2 border-slate-200"><th className="py-3 pr-4 text-left font-semibold text-slate-900">Produktiv skogsmark</th><th className="py-3 pr-4 text-left font-semibold text-slate-900">Lägst</th><th className="py-3 pr-4 text-left font-semibold text-slate-900">Högst</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-3 pr-4 font-medium text-slate-700">20 hektar</td><td className="py-3 pr-4 text-slate-600">cirka 7 300 kr</td><td className="py-3 pr-4 text-slate-600">cirka 16 000 kr</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-slate-700">50 hektar</td><td className="py-3 pr-4 text-slate-600">cirka 11 500 kr</td><td className="py-3 pr-4 text-slate-600">cirka 16 000 kr</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-slate-700">100 hektar</td><td className="py-3 pr-4 text-slate-600">cirka 16 000 kr</td><td className="py-3 pr-4 text-slate-600">cirka 22 000 kr</td></tr>
            </tbody>
          </table>
          <p>
            Exemplen är uträknade från tre svenska leverantörers öppna priser i december 2026. En av dem har ett
            fast pris för små fastigheter och en tar betalt för minst 100 hektar. Därför skiljer det mest på små
            arealer. Fråga alltid om momsen ingår.
          </p>

          <h2>Det här påverkar priset</h2>
          <ul>
            <li><strong>Areal</strong> — startavgiften gör att små fastigheter kostar mer per hektar</li>
            <li><strong>Ny plan eller uppdatering</strong> — en uppdatering är ofta något billigare</li>
            <li><strong>Snabb leverans</strong> — ger ofta ett tillägg per hektar</li>
            <li><strong>Utskrifter</strong> — kartor och pärm kan kosta extra</li>
            <li><strong>Certifiering</strong> — kräver en grön plan, där även naturvärden bedöms i fält</li>
          </ul>

          <h2>Vad kan du göra själv?</h2>
          <p>
            Med Skogsstyrelsens kostnadsfria <a href="https://skogsstyrelsen.se/en/sjalvservice/karttjanster/forest-attribute-maps-and-laser-scanning" className="text-forest-600 underline hover:text-forest-800">kartor över volym, höjd och grundyta</a> får du en
            överblick utan att betala något. Det räcker ofta för att förstå hur skogen är fördelad och för att
            {' '}<Link href="/kunskap/virkesforrad" className="text-forest-600 underline hover:text-forest-800">uppskatta virkesförrådet</Link>. Det räcker inte för certifiering eller
            för beslut som kräver bedömning av naturvärden.
          </p>

          <h2>Behöver planen göras om?</h2>
          <p>
            En skogsbruksplan brukar gälla i tio år. Överväg en uppdatering tidigare om skogen har
            avverkats, blåst ner eller skadats, eller om du ska köpa, sälja eller dela fastigheten.
          </p>

          <h2>Aktuella kartor som underlag</h2>
          <p>
            Vi gör inte den färdiga planen, men vi tar fram <Link href="/tjanster/skogsbruksplan-underlag" className="text-forest-600 underline hover:text-forest-800">underlag till skogsbruksplanen</Link>:
            aktuell flygbild, höjddata och förslag på beståndsgränser. Det passar när planen är gammal eller när mycket har
            hänt i skogen. Se <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">vad en inventering kostar</Link>.
          </p>
        </div>
      </article>

      <FAQ items={faqItems} />
      <CTABand headline="Behöver du aktuellt underlag till planen?" description="Berätta om areal, läge och vem som gör planen, så får du ett förslag på underlag och pris." ctaHref="/offert" />
    </>
  )
}
