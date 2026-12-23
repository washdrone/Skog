import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-stockholm'

export const metadata = createMetadata({
  title: "Skogsinventering i Stockholms län",
  description:
    "Skogsinventering i Stockholms län för skogsägare, kommuner och föreningar. 44 procent är gammal nog att avverkas. Se virkesförråd, ägare och tillstånd.",
  path: PATH,
})

const FACTS = [
  { value: "292 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "57 %", label: "ägs av enskilda skogsägare" },
  { value: "185 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "44 %", label: "är slutavverkningsskog" },
]

const FAQ_ITEMS = [
  {
    question: "Får man flyga drönare i hela Stockholms län?",
    answer:
      "Nej, inte utan vidare. Runt Arlanda, Bromma och skyddsobjekt finns begränsningar. Vi kontrollerar området och söker de tillstånd som krävs.",
  },
  {
    question: "Kan ni bedöma om ett träd är farligt?",
    answer:
      "Vi kan visa höjd, läge och om kronan ser skadad ut. Själva riskbedömningen ska göras av en arborist vid trädet.",
  },
  {
    question: "Arbetar ni åt kommuner?",
    answer:
      "Ja. Kommuner använder underlaget till skötselplaner, dialog med boende och uppföljning av skador.",
  },
]

export default function StockholmPage() {
  return (
    <LanSida
      region="stockholm"
      path={PATH}
      name="Stockholms län"
      lead="Skog i Stockholms län ska ofta räcka till både virke, friluftsliv och grannar. Vi ger dig kartor som alla kan utgå från."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Gammal skog nära många människor</h2>
      <p>44 procent av skogen i Stockholms län är slutavverkningsskog. Det är mer än i något annat län på fastlandet, och virkesförrådet är högt: 185 skogskubikmeter per hektar. Samtidigt går det människor i skogen nästan överallt.</p>
      <p>Det gör planeringen svårare än på andra håll. Grannar, kommunen och skogsägaren kan ha olika bild av samma skogsdunge. En aktuell karta med höjder och beståndsgränser är en bra början när ni ska prata om vad som kan tas bort och vad som ska stå kvar.</p>
      <h2>Kommuner, föreningar och privata ägare</h2>
      <p>Enskilda ägare har 57 procent av skogen. Privata aktiebolag och övriga ägare har drygt en femtedel var. Vi arbetar med alla tre grupperna. Läs mer för <Link href="/for/kommuner" className="text-forest-600 underline hover:text-forest-800">kommuner</Link> och <Link href="/for/skogsagare" className="text-forest-600 underline hover:text-forest-800">privata skogsägare</Link>.</p>
      <p>Vanliga frågor vi kan svara på med en mätning:</p>
      <ul>
        <li>Var står de högsta träden nära bebyggelse?</li>
        <li>Vilka bestånd är tätast och behöver gallras?</li>
        <li>Var finns döda träd eller stora luckor?</li>
      </ul>
      <p>Om ett enskilt träd är farligt behöver däremot bedömas av en arborist på plats.</p>
      <h2>Flyga nära stad och flygplats</h2>
      <p>Arlanda, Bromma och skyddsobjekt påverkar var och hur vi får flyga. Vi flyger enligt EASA:s drönarregler och Transportstyrelsens föreskrifter och sköter de tillstånd som behövs. Skicka med platsen tidigt i kontakten, eftersom tillstånd kan ta tid.</p>
      <h2>Skogstyper och volym</h2>
      <p>Tallskog är vanligast med 27 procent, följt av granskog 20, barrblandskog 19 och lövskog 16 procent. På 20 hektar ger länets snitt 3 700 skogskubikmeter. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Vad kostar en inventering?</Link></p>
      <h2>Hela länet</h2>
      <p>Vi tar uppdrag i alla 26 kommuner, från Norrtälje och Roslagen till Nynäshamn och Södertälje, även på öar.</p>
    </LanSida>
  )
}
