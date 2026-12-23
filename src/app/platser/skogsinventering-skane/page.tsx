import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-skane'

export const metadata = createMetadata({
  title: "Skogsinventering i Skåne: gran, bok och ek",
  description:
    "Skogsinventering i Skåne, länet med mest virke per hektar. Se hur mycket som är gran, bok och ek, vilka regler som gäller och vad en mätning kostar.",
  path: PATH,
})

const FACTS = [
  { value: "406 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "76 %", label: "ägs av enskilda skogsägare" },
  { value: "197 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "19 %", label: "är ädellövskog, landet 1" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket av Skånes skog är bok och ek?",
    answer:
      "19 procent av den produktiva skogsmarken är ädellövskog, dit bok och ek räknas. I hela landet är det 1 procent, enligt SLU.",
  },
  {
    question: "När på året ska lövskog mätas?",
    answer:
      "Det beror på frågan. Med löv syns kronornas täckning och hälsa. Utan löv syns marken och stammarna bättre.",
  },
  {
    question: "Behövs tillstånd för att avverka bokskog?",
    answer:
      "Ja, för slutavverkning av ädellövskog krävs Skogsstyrelsens tillstånd. Gallring som gynnar skogen räknas inte dit.",
  },
]

export default function SkanePage() {
  return (
    <LanSida
      region="skane"
      path={PATH}
      name="Skåne"
      lead="Ingenstans i Sverige står det mer virke per hektar. Och ingenstans är skogen mer blandad. Vi hjälper dig att hålla isär vad som är vad."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Sveriges tätaste virkesförråd</h2>
      <p>Skånes skog har i snitt 197 skogskubikmeter per hektar, 39 procent mer än landet. 41 procent är slutavverkningsskog. På en gård med 20 hektar skog blir det ungefär 3 900 skogskubikmeter. Även en liten skog kan alltså vara värd att mäta ordentligt innan den säljs eller avverkas.</p>
      <h2>Löv och ädellöv på fyra av tio hektar</h2>
      <p>Lövskog täcker 23 procent av skogsmarken och ädellövskog 19 procent. Granskog har 32 procent och tallskog bara 10. Det påverkar mätningen på två sätt:</p>
      <ul>
        <li>Trädslaget avgör värdet. Bok, ek och gran betalas olika, så volymen måste delas upp.</li>
        <li>Årstiden spelar roll. Kronorna syns bäst när löven är utslagna, marken syns bäst när de har fallit.</li>
      </ul>
      <p>För att slutavverka ädellövskog krävs <a href="https://www.skogsstyrelsen.se/globalassets/statistik/statistikfaktablad/JO0314-statistikfaktablad-avverkningsanmalningar-2021.pdf" className="text-forest-600 underline hover:text-forest-800">tillstånd från Skogsstyrelsen</a>, och ny ädellövskog ska komma tillbaka. Ha gränserna för ädellövet klara på kartan före ansökan.</p>
      <h2>Hjort, torka och almsjuka</h2>
      <p>Skogsstyrelsens <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">rapport om skogsskador 2025</a> beskriver flera problem i Skåne. Kronhjort skalar bark, dovhjort förstör bokföryngringar och frostfjäril kaläter ek. Östra Skåne fick ungefär hälften av sin normala sommarnederbörd.</p>
      <p>Skador av hjort finns ofta på flera ställen samtidigt. En <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skadeinventering</Link> visar var kronorna glesnat, medan barkskador nere på stammen måste kontrolleras på marken.</p>
      <h2>Vad kostar det?</h2>
      <p>Från 11 900 kronor för upp till 50 hektar, exklusive moms och resa. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Så räknas priset</Link>.</p>
      <h2>Hela Skåne</h2>
      <p>Vi tar uppdrag i alla 33 kommuner, från Örkelljunga och Osby i norr till Österlen och Söderslätt.</p>
    </LanSida>
  )
}
