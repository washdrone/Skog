import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-gotland'

export const metadata = createMetadata({
  title: "Skogsinventering på Gotland: tall, torka och volym",
  description:
    "Skogsinventering på Gotland, där 72 procent är tallskog. Se virkesförråd, torkskador på tall och vad du bör kontrollera innan du avverkar eller gallrar.",
  path: PATH,
})

const FACTS = [
  { value: "115 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "82 %", label: "ägs av enskilda skogsägare" },
  { value: "128 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "72 %", label: "av skogsmarken är tallskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket virke per hektar är normalt på Gotland?",
    answer:
      "I snitt 128 skogskubikmeter per hektar, enligt SLU. Landets snitt är 142.",
  },
  {
    question: "Måste jag anmäla en avverkning på Gotland?",
    answer:
      "Ja, slutavverkning på minst 0,5 hektar ska anmälas till Skogsstyrelsen, precis som på fastlandet. Kontrollera också om marken är skyddad.",
  },
  {
    question: "Kan flera grannar beställa tillsammans?",
    answer:
      "Ja. Då delar ni på resan. Var och en får karta och siffror för sin egen fastighet.",
  },
]

export default function GotlandPage() {
  return (
    <LanSida
      region="gotland"
      path={PATH}
      name="Gotland"
      lead="Gotlands skog växer på egna villkor: tunt jordtäcke, kalk och torra somrar. Därför går det inte att använda siffror från fastlandet rakt av."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Tallen har det torrt</h2>
      <p>72 procent av skogsmarken på Gotland är tallskog. Granskog finns på bara 3 procent. När tallen får problem berörs därför nästan alla skogsägare.</p>
      <p>Skogsstyrelsen rapporterar om <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">torkastressade medelålders tallar på mager mark</a>. Flera hundra hektar kan vara berörda. Kontrollera din skog efter torra somrar och leta efter glesa, gulnande eller bruna kronor. En <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skogsskadeinventering</Link> visar om skadorna ligger samlade eller utspridda.</p>
      <h2>Almsjukan ökade kraftigt</h2>
      <p>Gotland har ett av norra Europas största bestånd av alm, och almsjukan ökade kraftigt 2025. Spara inte almved med bark, eftersom den kan sprida sjukdomen. Misstänker du smitta ska du kontakta Skogsstyrelsen, som samordnar arbetet på ön.</p>
      <h2>Gammal skog med låg volym</h2>
      <p>46 procent är slutavverkningsskog, högst andel i landet. Ändå är virkesförrådet bara 128 skogskubikmeter per hektar, eftersom träden växer långsamt. Åldern säger alltså lite om volymen här. Mät innan du räknar på en avverkning.</p>
      <p>Med snittet ger 50 hektar 6 400 skogskubikmeter. På hällmark kan det vara en bråkdel av det. Så här <Link href="/kunskap/virkesforrad" className="text-forest-600 underline hover:text-forest-800">räknar du ut volymen själv</Link>.</p>
      <h2>Följ upp den nya skogen</h2>
      <p>Tunn jord och torra somrar gör det svårare för plantor att klara sig. Vänta inte med kontrollen. En <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">planträkning</Link> visar var plantorna lever och var du behöver komplettera medan det fortfarande hjälper.</p>
      <h2>Uppdrag på ön</h2>
      <p>Vi tar uppdrag på hela Gotland. Resan med färja räknas in i offerten, så det kan löna sig att gå ihop med en granne. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Se priser</Link>.</p>
    </LanSida>
  )
}
