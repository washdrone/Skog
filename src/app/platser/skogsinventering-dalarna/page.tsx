import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-dalarna'

export const metadata = createMetadata({
  title: "Skogsinventering i Dalarna efter stormen Johannes",
  description:
    "Skogsinventering i Dalarna: se vad som står kvar efter stormen Johannes, hur mycket virke som är normalt i länet och vad en ny mätning kostar.",
  path: PATH,
})

const FACTS = [
  { value: "1,9 milj. ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "42 %", label: "ägs av enskilda skogsägare" },
  { value: "132 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "58 %", label: "av skogsmarken är tallskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket skog fällde stormen Johannes i Dalarna?",
    answer:
      "Hela stormen fällde omkring 11 miljoner skogskubikmeter. Dalarna och Gävleborg stod tillsammans för 95 procent, enligt Skogsstyrelsen.",
  },
  {
    question: "Behöver jag en ny skogsbruksplan efter stormen?",
    answer:
      "Inte alltid. Är skadorna små räcker det ofta att uppdatera de bestånd som drabbats. Har mycket virke försvunnit stämmer varken volym eller åtgärdsförslag, och då bör planen göras om.",
  },
  {
    question: "Kan ni mäta där det ligger stormfällda träd?",
    answer:
      "Ja. Mätning från luften kräver inte att någon går in bland träden, vilket är den farligaste delen.",
  },
]

export default function DalarnaPage() {
  return (
    <LanSida
      region="dalarna"
      path={PATH}
      name="Dalarna"
      lead="Stormen Johannes ändrade förutsättningarna för många skogsägare i Dalarna. En ny mätning visar vad som står kvar, vad som ligger och vad planen bör utgå från."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Stämmer din skogsbruksplan fortfarande?</h2>
      <p>Stormen Johannes fällde i slutet av december 2025 omkring 11 miljoner skogskubikmeter. <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">Dalarna och Gävleborg stod för 95 procent av volymen</a>. En skogsbruksplan som gjordes före stormen kan därför visa virke som inte längre finns.</p>
      <p>Det påverkar mer än avverkningen. Volymen används också när skog ska värderas, belånas, delas i ett arvskifte eller säljas. Börja med de bestånd där du vet att det blåst ner träd och uppdatera sedan resten.</p>
      <h2>Kontrollera kanterna och granen</h2>
      <p>Efter en storm står ofta nya, oskyddade kanter kvar mot luckorna. Granar som skadats men fortfarande står är yngelplats för granbarkborren. Skogsstyrelsen har även konstaterat blå praktbagge på stående skog i Dalarna.</p>
      <ul>
        <li>Läs <Link href="/kunskap/stormskada-checklista" className="text-forest-600 underline hover:text-forest-800">checklistan för stormfälld skog</Link> innan du beställer arbete.</li>
        <li>Lär dig <Link href="/kunskap/barkborre-tidigt" className="text-forest-600 underline hover:text-forest-800">tecknen på granbarkborre</Link>.</li>
        <li>Få skadorna på karta med en <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skogsskadeinventering</Link>.</li>
      </ul>
      <p>Är området som blåst ner större än 0,5 hektar ska avverkningen <a href="https://www.lansstyrelsen.se/dalarna/natur-och-landsbygd/stormskadad-skog.html" className="text-forest-600 underline hover:text-forest-800">anmälas till Skogsstyrelsen</a>.</p>
      <h2>Tallens län</h2>
      <p>Tallskog täcker 58 procent av skogsmarken i Dalarna, granskog bara 18 procent. Enskilda ägare har 42 procent, privata aktiebolag 33 procent och övriga 25 procent. Snittet på 132 skogskubikmeter per hektar motsvarar 6 600 på en fastighet med 50 hektar skog. Siffran bygger på fem års mätningar och visar inte fullt ut vad stormen tog.</p>
      <p>I nordvästra Dalarna finns också fjällnära skog, där slutavverkning kräver tillstånd.</p>
      <h2>Vad kostar det att mäta om?</h2>
      <p>Pris och vad som ingår hittar du på sidan om <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">skogsinventeringens kostnad</Link>. Ska planen göras om, jämför med <Link href="/kunskap/skogsbruksplan-kostnad" className="text-forest-600 underline hover:text-forest-800">vad en skogsbruksplan kostar</Link>.</p>
      <h2>Kommuner i Dalarna</h2>
      <p>Avesta, Borlänge, Falun, Gagnef, Hedemora, Leksand, Ludvika, Malung-Sälen, Mora, Orsa, Rättvik, Smedjebacken, Säter, Vansbro och Älvdalen.</p>
    </LanSida>
  )
}
