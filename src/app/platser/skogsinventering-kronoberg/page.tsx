import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-kronoberg'

export const metadata = createMetadata({
  title: "Skogsinventering i Kronoberg: ungskog och gran",
  description:
    "Skogsinventering i Kronobergs län, där 28 procent är plant- och ungskog. Se virkesförråd, betesskador och hur du kontrollerar att föryngringen lyckats.",
  path: PATH,
})

const FACTS = [
  { value: "635 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "80 %", label: "ägs av enskilda skogsägare" },
  { value: "153 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "28 %", label: "är plant- och ungskog, landet 23" },
]

const FAQ_ITEMS = [
  {
    question: "Varför är virkesförrådet lägre i Kronoberg än i Jönköping?",
    answer:
      "Kronoberg har mer ung skog. 28 procent är plant- och ungskog, mot 21 procent i Jönköpings län. Unga träd har liten volym.",
  },
  {
    question: "Hur många plantor per hektar ska det vara?",
    answer:
      "Det beror på trädslag och hur bra marken är. Skogsstyrelsen har lägsta nivåer för godkänd föryngring som du kan jämföra med.",
  },
  {
    question: "Kan jag själv räkna plantor?",
    answer:
      "Ja, med provytor. En cirkel med 2,82 meters radie är 25 kvadratmeter. Räkna plantorna i cirkeln och multiplicera med 400, så får du antal per hektar.",
  },
]

export default function KronobergPage() {
  return (
    <LanSida
      region="kronoberg"
      path={PATH}
      name="Kronoberg"
      lead="Kronoberg har mer ung skog än något annat län. Här lönar det sig att veta hur den mår innan det är dags att röja och gallra."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Den unga skogen avgör framtiden</h2>
      <p>Drygt en fjärdedel av skogen i Kronoberg är plant- och ungskog. Det är högst andel i landet, och det förklarar varför virkesförrådet är lägre än i grannlänen Kalmar och Jönköping.</p>
      <p>Virket finns alltså inte än, men besluten som styr det tas nu. För ung skog behöver du veta tre saker:</p>
      <ul>
        <li>Hur många stammar per hektar som lever</li>
        <li>Var det finns luckor</li>
        <li>Vilka trädslag som har tagit över</li>
      </ul>
      <p>Det får du med en <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">planträkning</Link>. Resultatet visar var det räcker att röja och var det behövs nya plantor.</p>
      <h2>Torka, snytbagge och bete</h2>
      <p>Snytbaggen gjorde större skada under 2025, och Skogsstyrelsen pekar på <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">torkan som en orsak</a>. Kronhjorten blir också fler i länet.</p>
      <p>Samtidigt minskar betet på tall. <a href="https://via.tt.se/pressmeddelande/4404328/kraftigt-minskade-skador-av-betande-hjortdjur-pa-skogen-i-kronoberg?lang=sv" className="text-forest-600 underline hover:text-forest-800">11 procent av ungtallarna</a> hade färska skador 2026, jämfört med 15 procent i den tidigare mätningen. Det är fortfarande dubbelt så mycket som målet på högst 5 procent.</p>
      <h2>Gran på nästan halva arealen</h2>
      <p>Granskog täcker 46 procent av skogsmarken. Tallskog har 20 procent och ädellövskog 2. Enskilda ägare har 80 procent av skogen och privata aktiebolag 4.</p>
      <p>Äger du medelålders gran är <Link href="/tjanster/tradhojdsmatning" className="text-forest-600 underline hover:text-forest-800">höjd och täthet</Link> det som visar när det är dags att gallra. 39 procent av länets skog är i den åldern.</p>
      <h2>Räkna med rätt siffra</h2>
      <p>Snittet ger 7 650 skogskubikmeter på 50 hektar. Har du mest ungskog är det betydligt mindre, och då är volymen fel sak att betala för. Läs om <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">vilken mätning som passar och vad den kostar</Link>.</p>
      <h2>Kommuner i Kronoberg</h2>
      <p>Alvesta, Lessebo, Ljungby, Markaryd, Tingsryd, Uppvidinge, Växjö och Älmhult.</p>
    </LanSida>
  )
}
