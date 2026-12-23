import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-vastra-gotaland'

export const metadata = createMetadata({
  title: "Skogsinventering i Västra Götaland",
  description:
    "Skogsinventering i Västra Götaland, länet där flest skogsägare bor. Se virkesförråd, vad stormen Dave fällde och vad en mätning av din skog kostar.",
  path: PATH,
})

const FACTS = [
  { value: "1,3 milj. ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "82 %", label: "ägs av enskilda skogsägare" },
  { value: "184 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "42 %", label: "av skogsmarken är granskog" },
]

const FAQ_ITEMS = [
  {
    question: "Lönar det sig att inventera en liten skogsfastighet?",
    answer:
      "Det beror på vad du ska besluta. Inför försäljning, arvskifte eller en större avverkning kan rätt volym vara värd mer än mätningen kostar. För löpande skötsel av några få hektar räcker ofta Skogsstyrelsens kartor och en egen kontroll.",
  },
  {
    question: "Hur mycket skog fällde stormen Dave i Västra Götaland?",
    answer:
      "Omkring 1 miljon kubikmeter, enligt Skogsstyrelsens och skogsbrukets gemensamma bedömning. Hela stormen fällde drygt 2 miljoner kubikmeter.",
  },
  {
    question: "Jag har ärvt skog. Var börjar jag?",
    answer:
      "Ta reda på gränserna, leta upp den senaste skogsbruksplanen och kontrollera hur gammal den är. Är den äldre än tio år eller gjord före en storm bör volymen mätas om.",
  },
]

export default function VastraGotalandPage() {
  return (
    <LanSida
      region="vastra-gotaland"
      path={PATH}
      name="Västra Götaland"
      lead="Fler skogsägare bor i Västra Götaland än i något annat län, och de flesta äger skogen privat. Vi mäter även mindre fastigheter i Västergötland, Dalsland och Bohuslän."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Privat skog, mindre fastigheter</h2>
      <p>Ungefär <a href="https://www.skogskunskap.se/aga-skog/fakta-om-skogen/fakta-om-skogen/vem-ager-skogen/" className="text-forest-600 underline hover:text-forest-800">44 000 skogsägare bor i länet</a>. Åtta av tio hektar är privatägda, och privata skogsbolag har bara 4 procent. Det skiljer Västra Götaland från Norrland, där bolag och staten äger en stor del.</p>
      <p>Många ärver skog eller bor en bit från den. Då är det svårt att veta vad som hänt sedan förra planen. En mätning ger en karta och siffror som du kan läsa hemma innan du bestämmer något.</p>
      <h2>Mycket virke per hektar</h2>
      <p>Med 184 skogskubikmeter per hektar ligger länet 30 procent över landets snitt. På 20 hektar motsvarar det 3 680 skogskubikmeter och på 50 hektar 9 200. Granskog täcker 42 procent av skogsmarken och tallskog 20 procent. 34 procent av arealen är slutavverkningsskog.</p>
      <p>Har du gammal gran är det därför stora värden som står och väntar, men också störst risk vid storm och torka.</p>
      <h2>Stormen Dave slog hårdast här</h2>
      <p>I påsk 2026 fällde stormen Dave drygt 2 miljoner kubikmeter i södra Sverige. <a href="https://www.svt.se/nyheter/lokalt/jonkoping/sa-mycket-skog-foll-under-stormen-dave" className="text-forest-600 underline hover:text-forest-800">Ungefär 1 miljon av dem föll i Västra Götaland</a>, mer än i något annat län. Mycket var spridda vindfällen, som är svårare att hitta än ett helt område som blåst ner.</p>
      <p>Spridda vindfällen av gran är just det granbarkborren söker. Använd vår <Link href="/kunskap/stormskada-checklista" className="text-forest-600 underline hover:text-forest-800">checklista efter storm</Link>, och be om en <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skogsskadeinventering</Link> om du inte hinner gå igenom allt själv.</p>
      <h2>Bättre läge för ungtallen</h2>
      <p>Andelen betesskadade unga tallar i länet minskade från 20 till 9 procent, enligt Skogsstyrelsens inventering våren 2026. Det kan vara ett skäl att våga satsa på tall där marken är mager, i stället för att plantera gran överallt.</p>
      <h2>Kostnad</h2>
      <p>Från 11 900 kronor för upp till 50 hektar, exklusive moms och resa. Har du mindre skog kan det räcka med en enklare lösning. På sidan om <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">priser</Link> ser du när en mätning lönar sig och när den inte gör det. Mer för <Link href="/for/skogsagare" className="text-forest-600 underline hover:text-forest-800">privata skogsägare</Link>.</p>
      <h2>Områden</h2>
      <p>Vi tar uppdrag i hela länet, från Dalsland och Bohuslän till Sjuhärad och Skaraborg. Länet har 49 kommuner.</p>
    </LanSida>
  )
}
