import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-uppsala'

export const metadata = createMetadata({
  title: "Skogsinventering i Uppsala län: virke och avverkning",
  description:
    "Skogsinventering i Uppsala län: 174 skogskubikmeter per hektar i snitt och mycket slutavverkningsskog. Se vem som äger skogen och vad en mätning kostar.",
  path: PATH,
})

const FACTS = [
  { value: "491 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "45 %", label: "ägs av enskilda skogsägare" },
  { value: "174 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "37 %", label: "är slutavverkningsskog" },
]

const FAQ_ITEMS = [
  {
    question: "Vem äger skogen i Uppsala län?",
    answer:
      "Enskilda äger 45 procent, privata aktiebolag 37 procent och övriga 18 procent av den produktiva skogsmarken utanför skyddade områden, enligt SLU.",
  },
  {
    question: "Ska jag mäta skogen innan jag säljer virke?",
    answer:
      "Ja, om affären är stor. Med egna siffror per bestånd kan du jämföra buden och se om de räknar på samma volym.",
  },
  {
    question: "Kan ni flyga nära Arlanda?",
    answer:
      "Luftrummet runt flygplatser är reglerat och kan kräva särskilt tillstånd. Vi tar reda på vad som gäller för din fastighet och sköter ansökan.",
  },
]

export default function UppsalaPage() {
  return (
    <LanSida
      region="uppsala"
      path={PATH}
      name="Uppsala län"
      lead="I Uppland är mycket av skogen mogen. Se vad som finns på din mark innan du förhandlar om avverkning, köp eller försäljning."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Bolag och enskilda sida vid sida</h2>
      <p>Enskilda ägare har 45 procent av skogen i Uppsala län och privata aktiebolag 37 procent. Ingen annanstans i Svealand har bolagen så stor andel. Köparen av ditt virke kan alltså vara samma företag som äger skogen intill, och har då goda kunskaper om området.</p>
      <p>Med en egen mätning förhandlar du på samma villkor. Jämför köparens volym med din egen, bestånd för bestånd, och fråga om skillnader innan du skriver på.</p>
      <h2>Mogen skog kräver bra ordning</h2>
      <p>37 procent av arealen är slutavverkningsskog, jämfört med 32 procent i landet. Har du flera mogna bestånd kan du inte ta allt på en gång. Det finns regler för hur mycket som får avverkas på större fastigheter, och skatten blir ofta lägre om inkomsterna sprids. Prata med din rådgivare om skatten och använd <Link href="/tjanster/bestandsinventering" className="text-forest-600 underline hover:text-forest-800">volym per bestånd</Link> som underlag.</p>
      <h2>Barrskog med inslag av löv</h2>
      <p>Tallskog är vanligast med 32 procent. Granskog har 24, barrblandskog 15 och lövskog 11 procent. Stormen Johannes drabbade främst länen norrut, men skador rapporterades längs kusten <a href="https://www.borskollen.se/nyheter/27/stormen-johannes-orsakar-rekordstora-skogsskador-varsta-pa-ett-decennium" className="text-forest-600 underline hover:text-forest-800">ända ner till Uppland</a>. Har du skog i de norra och östra delarna är det klokt att kontrollera den om det inte redan är gjort.</p>
      <ul>
        <li><Link href="/kunskap/stormskada-checklista" className="text-forest-600 underline hover:text-forest-800">Checklista efter storm</Link></li>
        <li><Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">Så görs en skadeinventering</Link></li>
      </ul>
      <h2>Exempel på volym</h2>
      <p>50 hektar med länets snitt ger 8 700 skogskubikmeter. Ett moget bestånd har mer och ett hygge nästan inget. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Vad kostar det att få veta?</Link></p>
      <h2>Kommuner i Uppsala län</h2>
      <p>Enköping, Heby, Håbo, Knivsta, Tierp, Uppsala, Älvkarleby och Östhammar.</p>
    </LanSida>
  )
}
