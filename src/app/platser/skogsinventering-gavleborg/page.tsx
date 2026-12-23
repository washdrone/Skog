import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-gavleborg'

export const metadata = createMetadata({
  title: "Skogsinventering i Gävleborg och Hälsingland",
  description:
    "Skogsinventering i Gävleborg, ett av länen som stormen Johannes drabbade hårdast. Få koll på vad som står kvar, granbarkborre och värdet på din skog.",
  path: PATH,
})

const FACTS = [
  { value: "1,5 milj. ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "43 %", label: "ägs av enskilda skogsägare" },
  { value: "149 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "46 %", label: "av skogsmarken är tallskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket skog finns det i Gävleborgs län?",
    answer:
      "1,5 miljoner hektar produktiv skogsmark. Enskilda äger 43 procent, privata aktiebolag 36 procent och övriga 21 procent av skogen utanför skyddade områden, enligt SLU.",
  },
  {
    question: "Måste stormfälld skog anmälas innan den avverkas?",
    answer:
      "Ja, om området som blåst ner är större än 0,5 hektar. Anmälan görs till Skogsstyrelsen, precis som vid en vanlig avverkning.",
  },
  {
    question: "Hur ser jag vad som är skadat utan att gå in i skogen?",
    answer:
      "Från luften syns liggande träd och luckor. Enstaka skadade träd som fortfarande står kan behöva kontrolleras från marken.",
  },
]

export default function GavleborgPage() {
  return (
    <LanSida
      region="gavleborg"
      path={PATH}
      name="Gävleborg"
      lead="För dig med skog i Gästrikland och Hälsingland. Se vad som står kvar efter stormen, var granen är utsatt och hur stor volymen är i dag."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Börja med att skilja stående från liggande</h2>
      <p>Gävleborg och Dalarna stod för <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">95 procent av de 11 miljoner skogskubikmeter</a> som stormen Johannes fällde i december 2025. Stormen följdes av kraftigt snöfall. Under försommaren 2026 låg mycket virke fortfarande kvar.</p>
      <p>Den som ska fatta beslut nu behöver två listor: vad som står kvar och kan växa vidare, och vad som är skadat och måste tas om hand. Med flygbilder i samma koordinatsystem som din plan går det att rita om beståndsgränserna och räkna bort luckorna.</p>
      <h2>Granen behöver extra uppsikt</h2>
      <p>Nästan var femte hektar i länet är granskog, och gran finns även i barrblandskogen som täcker lika mycket mark. Skadade och nyligen fällda granar är yngelplats för granbarkborren. Risken för nya angrepp finns kvar även sedan de flesta vindfällena är borta.</p>
      <p>Så här kan du gå till väga:</p>
      <ul>
        <li>Märk ut på kartan var gran har blåst ner.</li>
        <li>Kontrollera träden runt luckorna, särskilt i soliga kanter. Här är <Link href="/kunskap/barkborre-tidigt" className="text-forest-600 underline hover:text-forest-800">tecknen att leta efter</Link>.</li>
        <li>Ta hjälp av en <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skadeinventering</Link> när ytan är för stor att gå över.</li>
      </ul>
      <h2>Kontrollera även tallen</h2>
      <p>I oktober 2026 rapporterade Skogsstyrelsen ett större utbrott av svampsjukdomen knäckesjuka på tall i Norrland, främst i Gävleborg. Den har även angripit större träd än normalt. Tall är länets vanligaste trädslag, så ta med tallbestånden när du kontrollerar skogen.</p>
      <h2>Hyggen och ny skog</h2>
      <p>Där skogen blåst ner ska det planteras på nytt. Räkna med att betet är ett problem: <a href="https://via.tt.se/pressmeddelande/4494337/fortsatt-stora-skador-pa-skog-i-norr-av-hjortdjurens-bete?publisherId=415163" className="text-forest-600 underline hover:text-forest-800">10 procent av de unga tallarna</a> hade färska skador 2026, upp från 7 procent året före. En <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">planträkning</Link> efter ett par säsonger visar om föryngringen har lyckats.</p>
      <h2>Volym och värde</h2>
      <p>Före stormen låg snittet runt 149 skogskubikmeter per hektar, alltså 7 450 på 50 hektar. Ska skogen säljas eller belånas bör värderingen bygga på nya siffror. Läs mer för dig som <Link href="/for/fastighet" className="text-forest-600 underline hover:text-forest-800">köper eller säljer skogsfastighet</Link> och se <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">prisexempel för mätning</Link>.</p>
      <h2>Kommuner i Gävleborg</h2>
      <p>Bollnäs, Gävle, Hofors, Hudiksvall, Ljusdal, Nordanstig, Ockelbo, Ovanåker, Sandviken och Söderhamn.</p>
    </LanSida>
  )
}
