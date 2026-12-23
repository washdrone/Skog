import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-ostergotland'

export const metadata = createMetadata({
  title: "Skogsinventering i Östergötland: gallring och skador",
  description:
    "Skogsinventering i Östergötland. 44 procent är gallringsskog och granbarkborren är fortfarande aktiv i norr och öster. Se virkesförråd, ägare och pris.",
  path: PATH,
})

const FACTS = [
  { value: "605 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "58 %", label: "ägs av enskilda skogsägare" },
  { value: "175 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "44 %", label: "är gallringsskog" },
]

const FAQ_ITEMS = [
  {
    question: "Var i Östergötland är granbarkborren värst?",
    answer:
      "Skogsstyrelsen rapporterade skador över det normala i norra och östra delen av länet under 2025.",
  },
  {
    question: "Hur mycket skog finns i Östergötland?",
    answer:
      "Omkring 605 000 hektar produktiv skogsmark utanför skyddade områden, med i snitt 175 skogskubikmeter per hektar enligt SLU.",
  },
  {
    question: "Kan man se döende ekar från luften?",
    answer:
      "Man kan se glesa kronor och döda grenar. Vad som ligger bakom behöver någon bedöma vid trädet.",
  },
]

export default function OstergotlandPage() {
  return (
    <LanSida
      region="ostergotland"
      path={PATH}
      name="Östergötland"
      lead="Mellan Kolmården och Ydre finns allt från mager tallskog till ek och tät gran. Vi hjälper dig att se vad du har och var det behövs en åtgärd."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Granbarkborren är inte borta här</h2>
      <p>Östergötland pekas ut som ett av områdena där granbarkborren gjorde <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">mer skada än normalt under 2025</a>. Det gäller främst norra och östra delen av länet. Samma rapport tar upp ekar som dör norr om Linköping, där torkan 2018 tros ha satt igång förloppet, och mer törskate på tall.</p>
      <p>Det innebär att en kontroll av bara granen kan vara för snäv. Be om att få alla avvikande kronor markerade när du beställer en <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skogsskadeinventering</Link>, och kontrollera sedan orsaken på plats. Från luften syns att ett träd mår dåligt, men inte alltid varför.</p>
      <h2>Nästa beslut är ofta en gallring</h2>
      <p>44 procent av skogen är i gallringsålder och 30 procent är slutavverkningsskog. Innan du bokar gallring är det bra att veta i vilken ordning bestånden ska tas. En <Link href="/tjanster/bestandsinventering" className="text-forest-600 underline hover:text-forest-800">beståndsinventering</Link> ger höjd, täthet och areal för vart och ett.</p>
      <h2>Större blandning av ägare än i Småland</h2>
      <p>Enskilda ägare har 58 procent, privata aktiebolag 23 procent och övriga 19 procent. Tallskog är något vanligare än granskog, 35 mot 31 procent.</p>
      <h2>Vad kan en fastighet innehålla?</h2>
      <p>På 50 hektar ger länets snitt 8 750 skogskubikmeter. En tallhed i norr och en granplantering i söder hamnar på helt olika nivåer, så låt siffran vara en första jämförelse. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Se vad det kostar att mäta</Link> eller läs <Link href="/kunskap/virkesforrad" className="text-forest-600 underline hover:text-forest-800">hur du räknar själv</Link>.</p>
      <h2>Kommuner i Östergötland</h2>
      <p>Boxholm, Finspång, Kinda, Linköping, Mjölby, Motala, Norrköping, Söderköping, Vadstena, Valdemarsvik, Ydre, Åtvidaberg och Ödeshög.</p>
    </LanSida>
  )
}
