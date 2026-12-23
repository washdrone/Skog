import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-vastmanland'

export const metadata = createMetadata({
  title: "Skogsinventering i Västmanland för skogsägare",
  description:
    "Skogsinventering i Västmanland. Se virkesförråd, andel ungskog, vem som äger skogen och varför tallen behöver kontrolleras. Aktuella siffror från SLU.",
  path: PATH,
})

const FACTS = [
  { value: "302 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "53 %", label: "ägs av enskilda skogsägare" },
  { value: "159 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "26 %", label: "är plant- och ungskog" },
]

const FAQ_ITEMS = [
  {
    question: "Vad är blå praktbagge?",
    answer:
      "En skalbagge som angriper försvagad tall. Den har konstaterats på stående skog i bland annat Västmanland och Dalarna, enligt Skogsstyrelsen.",
  },
  {
    question: "Vilken skog är vanligast i Västmanland?",
    answer:
      "Tallskog med 32 procent av den produktiva skogsmarken, följt av granskog med 22 procent och barrblandskog med 15 procent.",
  },
  {
    question: "Vad ska jag skriva i en förfrågan?",
    answer:
      "Fastighetsbeteckning eller karta, ungefärlig areal och vad du ska använda siffrorna till.",
  },
]

export default function VastmanlandPage() {
  return (
    <LanSida
      region="vastmanland"
      path={PATH}
      name="Västmanland"
      lead="Vi mäter skog i hela Västmanland, från Mälaren till Skinnskatteberg och Norberg. Du får karta och siffror för varje bestånd."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Håll ett öga på gamla tallar</h2>
      <p>Blå praktbagge har konstaterats på <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">stående skog i Västmanland</a>. Det är en skalbagge som angriper försvagad tall. Tallskog är länets vanligaste skogstyp med 32 procent av arealen, så det är värt att titta extra på glesa och brunfärgade kronor, särskilt på torra hällar och i kanter mot hyggen.</p>
      <p>Ett fåtal döda tallar är sällan bråttom. Blir det fler från ett år till nästa är det en signal. Med <Link href="/tjanster/arsavtal" className="text-forest-600 underline hover:text-forest-800">återkommande flygningar</Link> kan samma bestånd jämföras över tid.</p>
      <h2>Mer ung skog, mindre gammal</h2>
      <p>26 procent är plant- och ungskog och 41 procent gallringsskog. Bara 26 procent är slutavverkningsskog, klart under landets 32 procent. För den som äger skog här handlar det därför oftare om röjning och gallring än om en stor avverkning.</p>
      <p>Det påverkar vad du ska mäta. I ungskog: antal stammar och luckor. I gallringsskog: höjd och täthet. I äldre skog: volym. Säg i förfrågan vilken fråga du vill ha svar på, så slipper du betala för mer än du behöver.</p>
      <h2>Lövet syns mer här</h2>
      <p>Lövskog täcker 13 procent av skogsmarken, dubbelt så mycket som i landet i snitt. Gran har 22 procent och barrblandskog 15. Med många blandade bestånd blir trädslagsfördelningen viktig när virket ska prissättas.</p>
      <h2>Ägare och volym</h2>
      <p>Enskilda ägare har 53 procent, övriga 30 och privata aktiebolag 17. Snittet på 159 skogskubikmeter per hektar motsvarar 7 950 på 50 hektar. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Se priser</Link>.</p>
      <h2>Kommuner i Västmanland</h2>
      <p>Arboga, Fagersta, Hallstahammar, Kungsör, Köping, Norberg, Sala, Skinnskatteberg, Surahammar och Västerås.</p>
    </LanSida>
  )
}
