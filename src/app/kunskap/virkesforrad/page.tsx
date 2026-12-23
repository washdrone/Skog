import { createMetadata } from '@/lib/metadata'
import { breadcrumbSchema, faqSchema, articleSchema } from '@/lib/schema'
import Breadcrumbs from '@/components/Breadcrumbs'
import FAQ from '@/components/FAQ'
import CTABand from '@/components/CTABand'
import Link from 'next/link'

const TITLE = 'Virkesförråd: så räknar du ut hur mycket du har'
const DESCRIPTION =
  'Virkesförråd är hur mycket stamved som står i skogen. Räkna ut det med grundyta och höjd, jämför med snittet i din landsdel och välj rätt mätmetod.'

export const metadata = createMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/kunskap/virkesforrad',
})

const ARTICLE_DATES = {
  published: '2026-12-23',
  modified: '2026-12-23',
  modifiedDisplay: '23 december 2026',
}

const faqItems = [
  {
    question: 'Hur räknar man ut virkesförråd?',
    answer:
      'Mät grundyta och medelhöjd i flera stickprov. Virkesförrådet per hektar är ungefär 0,5 gånger grundytan gånger medelhöjden. Grundyta 25 kvadratmeter per hektar och höjd 20 meter ger ungefär 250 skogskubikmeter per hektar.',
  },
  {
    question: 'Vad är normalt virkesförråd per hektar?',
    answer:
      'Snittet på produktiv skogsmark i Sverige är 142 skogskubikmeter per hektar, enligt SLU:s Riksskogstaxering. Det varierar från 105 i norra Norrland till 177 i Götaland. Skog som är redo att avverkas har betydligt mer.',
  },
  {
    question: 'Var kan jag hitta en tabell för virkesförråd?',
    answer:
      'Skogskunskap har räkneverktyg på sin webbplats. Skogsstyrelsens kartor visar uppskattad volym per hektar för hela landet.',
  },
  {
    question: 'Hur ofta behöver virkesförrådet mätas?',
    answer:
      'Mät om när ett större beslut ska fattas, till exempel avverkning, försäljning eller ny skogsbruksplan, och efter storm eller andra stora skador.',
  },
]

export default function VirkesforradPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Hem', url: '/' },
              { name: 'Kunskap', url: '/kunskap' },
              { name: 'Virkesförråd', url: '/kunskap/virkesforrad' },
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
              url: '/kunskap/virkesforrad',
              datePublished: ARTICLE_DATES.published,
              dateModified: ARTICLE_DATES.modified,
            })
          ),
        }}
      />

      <Breadcrumbs items={[{ label: 'Kunskap', href: '/kunskap' }, { label: 'Virkesförråd' }]} />

      <section className="gradient-hero section-padding">
        <div className="container-page max-w-3xl">
          <h1 className="text-display text-white sm:text-display-lg">Virkesförråd: så räknar du ut hur mycket du har</h1>
          <p className="mt-5 text-lg text-white/60 leading-relaxed">Tre sätt att mäta, ett räkneexempel och vad som är normalt i din del av landet.</p>
          <p className="mt-4 text-sm font-mono text-white/40">Senast uppdaterad: {ARTICLE_DATES.modifiedDisplay}</p>
        </div>
      </section>

      <article className="section-padding bg-white">
        <div className="container-page max-w-3xl prose-forest">
          <p>
            Virkesförrådet är hur mycket stamved som står i skogen, oftast angivet i
            skogskubikmeter per hektar. Du kan uppskatta det gratis i Skogsstyrelsens karta, mäta
            stickprov själv eller beställa en inventering. Välj metod efter hur stort beslutet är.
          </p>

          <h2>Räkna ut virkesförrådet själv</h2>
          <ol>
            <li><strong>Mät grundytan</strong> med relaskop på flera platser i beståndet. Grundytan är stammarnas sammanlagda tvärsnitt i brösthöjd, i kvadratmeter per hektar.</li>
            <li><strong>Mät medelhöjden</strong> på några typiska träd. Så här <Link href="/tjanster/tradhojdsmatning" className="text-forest-600 underline hover:text-forest-800">mäter du höjden på ett träd</Link>.</li>
            <li><strong>Räkna:</strong> virkesförråd ≈ 0,5 × grundyta × medelhöjd.</li>
          </ol>
          <p>
            <strong>Exempel:</strong> 25 m² per hektar × 20 meter × 0,5 = 250 skogskubikmeter per hektar.
            På 10 hektar blir det 2 500 skogskubikmeter. Formeln är en grov tumregel från{' '}
            <a href="https://www.slu.se/contentassets/4e2242ba2b5d4f5b82c1dda8e212933c/studieavsnitt3.pdf" className="text-forest-600 underline hover:text-forest-800">SLU:s kursmaterial</a>. Trädslag och stamform påverkar det verkliga värdet.
          </p>

          <h2>Vad är normalt virkesförråd per hektar?</h2>
          <table className="w-full text-sm border-collapse my-6">
            <thead>
              <tr className="border-b-2 border-slate-200"><th className="py-3 pr-4 text-left font-semibold text-slate-900">Del av landet</th><th className="py-3 pr-4 text-left font-semibold text-slate-900">Snitt, m³sk per hektar</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-3 pr-4 font-medium text-slate-700">Norra Norrland</td><td className="py-3 pr-4 text-slate-600">105</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-slate-700">Södra Norrland</td><td className="py-3 pr-4 text-slate-600">140</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-slate-700">Svealand</td><td className="py-3 pr-4 text-slate-600">155</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-slate-700">Götaland</td><td className="py-3 pr-4 text-slate-600">177</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-slate-700">Hela Sverige</td><td className="py-3 pr-4 text-slate-600">142</td></tr>
            </tbody>
          </table>
          <p>
            Siffrorna gäller produktiv skogsmark utanför formellt skyddade områden, femårsmedelvärde med mittår 2023, enligt{' '}
            <a href="https://skogsstatistik.slu.se/" className="text-forest-600 underline hover:text-forest-800">SLU:s Riksskogstaxering</a>. De är snitt för all skog, från nyplanterat till gammalt. Jämför
            därför inte ett enskilt bestånd med snittet utan att ta hänsyn till åldern. Snitt per län finns på våra <Link href="/platser" className="text-forest-600 underline hover:text-forest-800">länssidor</Link>.
          </p>

          <h2>Tre sätt att ta reda på hur mycket du har</h2>
          <table className="w-full text-sm border-collapse my-6">
            <thead>
              <tr className="border-b-2 border-slate-200"><th className="py-3 pr-4 text-left font-semibold text-slate-900">Metod</th><th className="py-3 pr-4 text-left font-semibold text-slate-900">Passar när</th><th className="py-3 pr-4 text-left font-semibold text-slate-900">Begränsning</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-3 pr-4 font-medium text-slate-700">Skogsstyrelsens karta</td><td className="py-3 pr-4 text-slate-600">Du vill ha en första uppskattning gratis</td><td className="py-3 pr-4 text-slate-600">Bygger på laserskanning från ett visst år. Senare avverkning och skador syns inte</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-slate-700">Egna stickprov</td><td className="py-3 pr-4 text-slate-600">Du ska kontrollera ett bestånd</td><td className="py-3 pr-4 text-slate-600">Tar tid, och provytorna måste vara typiska för beståndet</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-slate-700">Flygning och provytor</td><td className="py-3 pr-4 text-slate-600">Beslutet gäller många bestånd eller stora värden</td><td className="py-3 pr-4 text-slate-600">Kostar mer. Volymen behöver stämmas av mot mätningar i fält</td></tr>
            </tbody>
          </table>
          <p>
            Kartorna heter <a href="https://skogsstyrelsen.se/en/sjalvservice/karttjanster/forest-attribute-maps-and-laser-scanning" className="text-forest-600 underline hover:text-forest-800">Skogliga grunddata</a> och visar bland annat volym, grundyta och höjd.
          </p>

          <h2>När är en uppskattning för osäker?</h2>
          <ul>
            <li>När du ska köpa eller sälja skog. Läs om att <Link href="/for/fastighet" className="text-forest-600 underline hover:text-forest-800">kontrollera virkesförrådet före skogsköp</Link></li>
            <li>När du ska sälja en större avverkning</li>
            <li>När skogen har blåst ner, angripits av insekter eller gallrats sedan senaste mätningen</li>
            <li>När <Link href="/kunskap/skogsbruksplan-kostnad" className="text-forest-600 underline hover:text-forest-800">skogsbruksplanen</Link> är gammal</li>
          </ul>
          <p>
            Då kan en <Link href="/tjanster/skogsinventering" className="text-forest-600 underline hover:text-forest-800">skogsinventering</Link> visa vilka bestånd som avviker och
            var det lönar sig att mäta på marken. Förklaringar till orden finns i <Link href="/kunskap/ordlista" className="text-forest-600 underline hover:text-forest-800">ordlistan</Link>.
          </p>
        </div>
      </article>

      <FAQ items={faqItems} />
      <CTABand headline="Osäker på hur mycket skog du har?" description="Berätta om areal, läge och vilket beslut du står inför, så får du ett förslag på mätning och pris." ctaHref="/offert" />
    </>
  )
}
