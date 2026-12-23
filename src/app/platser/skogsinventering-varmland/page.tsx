import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-varmland'

export const metadata = createMetadata({
  title: "Skogsinventering i Värmland: virke, höjd och plantor",
  description:
    "Skogsinventering i Värmland, där 59 procent av skogen ägs av enskilda. Se virkesförråd, vad som är normalt i länet och hur du kontrollerar nyplantering.",
  path: PATH,
})

const FACTS = [
  { value: "1,3 milj. ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "59 %", label: "ägs av enskilda skogsägare" },
  { value: "166 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "35 %", label: "av skogsmarken är granskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket virke finns det per hektar i Värmland?",
    answer:
      "I snitt 166 skogskubikmeter per hektar på produktiv skogsmark utanför skyddade områden, enligt SLU. Mogen skog har betydligt mer och ungskog betydligt mindre.",
  },
  {
    question: "Vad behövs inför ett generationsskifte?",
    answer:
      "En aktuell karta, areal och volym per bestånd och en värdering. Mätningen är underlaget. Själva värderingen och de juridiska delarna gör en värderare och en jurist.",
  },
  {
    question: "När ska jag kontrollera en nyplantering?",
    answer:
      "Första hösten efter planteringen och sedan igen efter ett par år. Då hinner du hjälpplantera medan de nya plantorna fortfarande kan komma ikapp.",
  },
]

export default function VarmlandPage() {
  return (
    <LanSida
      region="varmland"
      path={PATH}
      name="Värmland"
      lead="I Värmland är det oftast en privatperson som äger skogen. Vi tar fram siffrorna du behöver inför gallring, avverkning, generationsskifte eller försäljning."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Tätare skog än i norr</h2>
      <p>Snittet i Värmland är 166 skogskubikmeter per hektar. Det är 24 mer än i landet som helhet och 69 mer än i Norrbotten. En fastighet på 50 hektar innehåller i snitt 8 300 skogskubikmeter. Några procents fel i volymen blir därför snabbt mycket virke.</p>
      <p>Gran- och tallskog är nästan lika vanliga, 35 och 33 procent. Barrblandskog står för 16 procent.</p>
      <h2>Många ägare och många skiften att hålla ordning på</h2>
      <p>Enskilda skogsägare har 770 000 hektar i länet. Privata aktiebolag har 31 procent och övriga 10 procent. När en gård ska gå vidare till nästa generation behöver alla utgå från samma siffror. En färsk mätning ger areal, höjd och volym för varje bestånd, så att syskon, bank och värderare diskuterar samma underlag.</p>
      <p>Det här brukar vara bra att ta fram:</p>
      <ul>
        <li>Karta med aktuella beståndsgränser</li>
        <li>Virkesförråd och <Link href="/tjanster/tradhojdsmatning" className="text-forest-600 underline hover:text-forest-800">trädhöjd</Link> per bestånd</li>
        <li>Skador och luckor som påverkar värdet</li>
        <li><Link href="/tjanster/skogsbruksplan-underlag" className="text-forest-600 underline hover:text-forest-800">Underlag till en ny skogsbruksplan</Link></li>
      </ul>
      <h2>Håll koll på plantorna</h2>
      <p>Snytbaggen upplevs öka i Värmland, och i väster beskrivs svart granbastborre som <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">ett lika stort problem</a>, enligt Skogsstyrelsens rapport om skogsskador 2025. Båda gnager på nyplanterade barrplantor.</p>
      <p>Vänta inte tills luckorna syns från vägen. Räkna plantorna så tidigt att det går att hjälpplantera. Så fungerar <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">planträkning från luften</Link>.</p>
      <h2>Det mesta ska gallras</h2>
      <p>44 procent av skogen är gallringsskog, 23 procent plant- och ungskog och 28 procent slutavverkningsskog. Återstoden är kalmark. Vet du hur din egen skog fördelar sig är det enklare att planera inkomster och utgifter flera år framåt.</p>
      <p>Vill du ha ett pris? Se <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">vad skogsinventering kostar per areal</Link>.</p>
      <h2>Kommuner i Värmland</h2>
      <p>Arvika, Eda, Filipstad, Forshaga, Grums, Hagfors, Hammarö, Karlstad, Kil, Kristinehamn, Munkfors, Storfors, Sunne, Säffle, Torsby och Årjäng.</p>
    </LanSida>
  )
}
