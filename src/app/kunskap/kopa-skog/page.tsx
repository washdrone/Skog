import { createMetadata } from '@/lib/metadata'
import { breadcrumbSchema, faqSchema, articleSchema } from '@/lib/schema'
import Breadcrumbs from '@/components/Breadcrumbs'
import FAQ from '@/components/FAQ'
import CTABand from '@/components/CTABand'
import Link from 'next/link'

const TITLE = 'Köpa skog: pris per hektar och checklista'
const DESCRIPTION =
  'Ska du köpa skog? Se vad skogsmark kostar per skogskubikmeter och hektar 2026, vad du bör kontrollera före budet och när du behöver förvärvstillstånd.'

export const metadata = createMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/kunskap/kopa-skog',
})

const ARTICLE_DATES = {
  published: '2026-12-23',
  modified: '2026-12-23',
  modifiedDisplay: '23 december 2026',
}

const faqItems = [
  {
    question: "Vad kostar skogsmark per hektar?",
    answer:
      "Det beror på hur mycket virke som står där. Under första halvåret 2026 betalade köpare i snitt 329 kronor per skogskubikmeter i norra Sverige, 561 i mellersta och 930 i södra. Med länens snittvolym blir det ungefär 38 000 kronor per hektar i Västerbotten och 142 000 i Kronoberg.",
  },
  {
    question: "Behöver jag förvärvstillstånd för att köpa skog?",
    answer:
      "Som privatperson behöver du det om fastigheten ligger i glesbygd eller i ett omarronderingsområde. Undantag finns, till exempel om du bott minst ett år i glesbygd i samma kommun. För bolag gäller andra regler. Länsstyrelsen ger besked.",
  },
  {
    question: "Får jag avverka direkt efter köpet?",
    answer:
      "Inte om köpet kräver förvärvstillstånd. Då får avverkningen börja först när tillståndet är klart. Slutavverkning på minst 0,5 hektar ska dessutom anmälas till Skogsstyrelsen.",
  },
  {
    question: "Kan jag lita på skogsbruksplanen?",
    answer:
      "Se den som en bra utgångspunkt, inte ett facit. Kontrollera vilket år den gjordes, om volymen är framräknad och om något har avverkats eller blåst ner sedan dess.",
  },
  {
    question: "Hjälper ni till med själva köpet?",
    answer:
      "Nej. Vi mäter skogen och visar vad som finns där. Värdering, kontrakt och lån tar du med en värderare, mäklare, jurist och bank.",
  },
]

export default function KopaSkogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Hem', url: '/' },
              { name: 'Kunskap', url: '/kunskap' },
              { name: 'Köpa skog', url: '/kunskap/kopa-skog' },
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
              url: '/kunskap/kopa-skog',
              datePublished: ARTICLE_DATES.published,
              dateModified: ARTICLE_DATES.modified,
            })
          ),
        }}
      />

      <Breadcrumbs items={[{ label: 'Kunskap', href: '/kunskap' }, { label: 'Köpa skog' }]} />

      <section className="gradient-hero section-padding">
        <div className="container-page max-w-3xl">
          <h1 className="text-[2.5rem] font-bold leading-tight tracking-tight text-white font-display sm:text-display-lg">Köpa skog: pris per hektar och checklista</h1>
          <p className="mt-5 text-lg text-white/60 leading-relaxed">Vad skogen kostar i olika delar av landet, och vad du bör kontrollera innan du lägger bud.</p>
          <p className="mt-4 text-sm font-mono text-white/40">Senast uppdaterad: {ARTICLE_DATES.modifiedDisplay}</p>
        </div>
      </section>

      <article className="section-padding bg-white">
        <div className="container-page max-w-3xl prose-forest">
          {/* Priser: mäklarstatistik första halvåret 2026, kontrollerad i två medier 2026-12-23. Volymer: SLU tabell 3.19 */}
          <p>Skog prissätts efter hur mycket virke som står på marken, inte bara efter areal. I snitt betalade köpare 329 kronor per skogskubikmeter i norra Sverige, 561 i mellersta och 930 i södra under första halvåret 2026. Ett fel i volymen blir därför ett fel i priset.</p>
          <h2>Vad kostar skog per hektar?</h2>
          <p>Så här blir priset per hektar om man räknar med länets genomsnittliga virkesförråd:</p>
          <table className="w-full text-sm border-collapse my-6"><thead><tr className="border-b-2 border-slate-200"><th className="py-3 pr-4 text-left font-semibold text-slate-900">Exempel</th><th className="py-3 pr-4 text-left font-semibold text-slate-900">Snittvolym</th><th className="py-3 pr-4 text-left font-semibold text-slate-900">Pris per m³sk</th><th className="py-3 pr-4 text-left font-semibold text-slate-900">Ungefär per hektar</th></tr></thead><tbody className="divide-y divide-slate-100"><tr><td className="py-3 pr-4 font-medium text-slate-700">Västerbotten</td><td className="py-3 pr-4 text-slate-600">115 m³sk/ha</td><td className="py-3 pr-4 text-slate-600">329 kr</td><td className="py-3 pr-4 text-slate-600">38 000 kr</td></tr><tr><td className="py-3 pr-4 font-medium text-slate-700">Dalarna</td><td className="py-3 pr-4 text-slate-600">132 m³sk/ha</td><td className="py-3 pr-4 text-slate-600">561 kr</td><td className="py-3 pr-4 text-slate-600">74 000 kr</td></tr><tr><td className="py-3 pr-4 font-medium text-slate-700">Kronoberg</td><td className="py-3 pr-4 text-slate-600">153 m³sk/ha</td><td className="py-3 pr-4 text-slate-600">930 kr</td><td className="py-3 pr-4 text-slate-600">142 000 kr</td></tr></tbody></table>
          <p>Priserna är <a href="https://www.dagensps.se/bors-finans/ravaror/skog-till-salu-stora-skillnader-pa-priset-i-olika-delar-av-sverige/" className="text-forest-600 underline hover:text-forest-800">mäklarstatistik för första halvåret 2026</a> och volymerna kommer från SLU. Det är räkneexempel, inte en värdering. Läge, ålder, trädslag, vägar, jakt och skiftets form påverkar priset mycket. Hitta snittet för <Link href="/platser" className="text-forest-600 underline hover:text-forest-800">ditt län</Link>.</p>
          <h2>Vad kostar ett fel i volymen?</h2>
          <p>Anta att planen säger 8 000 skogskubikmeter men att det bara står 7 000. I mellersta Sverige motsvarar skillnaden omkring 560 000 kronor med snittpriset ovan. I södra Sverige är den 930 000 kronor. Det är därför volymen är det första du bör kontrollera.</p>
          <h2>Checklista innan du lägger bud</h2>
          <ol><li>Be om hela skogsbruksplanen och se vilket år den gjordes.</li><li>Fråga om volymen är mätt i skogen eller framräknad från en äldre plan.</li><li>Kontrollera avverkningar. Skogsstyrelsens kartor visar utförda och anmälda avverkningar.</li><li>Jämför volym och höjd med Skogsstyrelsens gratiskartor.</li><li>Leta efter stormskador, granbarkborre och glesa planteringar.</li><li>Gå rågångarna och kontrollera att gränserna stämmer.</li><li>Fråga om naturvärden, fornlämningar, servitut, vägföreningar och jakträtt.</li><li>Ta reda på om det finns hygge där du som ny ägare måste plantera.</li><li>Kontrollera om du behöver förvärvstillstånd.</li></ol>
          <p>Som köpare har du ett stort ansvar att undersöka fastigheten före köpet. Det du kunde ha upptäckt är svårt att klaga på i efterhand. Ta hjälp av en jurist om något är oklart.</p>
          <h2>Så kan du mäta före köpet</h2>
          <ul><li><strong>Gratiskartor</strong> räcker för att välja vilka objekt du vill titta närmare på.</li><li><strong>Provytor på marken</strong> passar för de bestånd som är värda mest. Så här <Link href="/kunskap/virkesforrad" className="text-forest-600 underline hover:text-forest-800">räknar du ut virkesförrådet</Link>.</li><li><strong>Mätning från luften</strong> visar hela fastigheten på en gång: hyggen, luckor, höjder och synliga skador. Så går en <Link href="/for/fastighet" className="text-forest-600 underline hover:text-forest-800">kontroll före skogsköp</Link> till.</li></ul>
          <p>Fråga alltid säljaren om lov innan någon mäter eller flyger. En inventering kostar <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">från 11 900 kronor</Link> för upp till 50 hektar, exklusive moms och resa.</p>
          <h2>Förvärvstillstånd: när behövs det?</h2>
          <p>Köper du som privatperson i glesbygd eller i ett omarronderingsområde ska du <a href="https://www.lansstyrelsen.se/vasternorrland/lantbruk-och-landsbygd/jordbruk-och-djurhallning/fastigheter-och-kulturmiljo/forvarv-av-lantbruksfastigheter.html" className="text-forest-600 underline hover:text-forest-800">söka tillstånd hos länsstyrelsen</a> inom tre månader från att köpekontraktet skrevs under. Får du nej blir köpet ogiltigt. Bolag behöver ofta tillstånd även på andra platser, till exempel när säljaren är en privatperson.</p>
          <p>Krävs tillstånd får du inte börja avverka förrän det är beviljat. Räkna in det i planen om du tänkt betala en del av köpet med virke.</p>
          <h2>Efter köpet</h2>
          <p>Uppdatera <Link href="/kunskap/skogsbruksplan-kostnad" className="text-forest-600 underline hover:text-forest-800">skogsbruksplanen</Link> om den är gammal. Börja sedan med det som har en tid att passa: skadad gran, planteringar och gallringar som dragit ut på tiden.</p>
        </div>
      </article>

      <FAQ items={faqItems} />
      <CTABand headline="Vill du kontrollera skogen innan du köper?" description="Skicka fastighetsbeteckning eller karta och när budet ska lämnas, så får du ett förslag och pris." ctaHref="/offert" />
    </>
  )
}
