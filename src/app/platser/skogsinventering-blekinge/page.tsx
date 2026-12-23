import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-blekinge'

export const metadata = createMetadata({
  title: "Skogsinventering i Blekinge: volym på små skiften",
  description:
    "Skogsinventering i Blekinge, där 89 procent av skogen ägs av enskilda, mest i landet. Se virkesförråd, trädslag och när en mätning lönar sig.",
  path: PATH,
})

const FACTS = [
  { value: "179 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "89 %", label: "ägs av enskilda skogsägare" },
  { value: "190 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "14 %", label: "är ädellövskog, landet 1" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket skog i Blekinge är privatägd?",
    answer:
      "89 procent av den produktiva skogsmarken utanför skyddade områden ägs av enskilda. Det är högst andel i landet, enligt SLU.",
  },
  {
    question: "Är en liten skog värd att mäta?",
    answer:
      "Vid försäljning, köp eller arvskifte är den ofta det. För löpande skötsel av en liten skog räcker gratiskartor och egna provytor långt.",
  },
  {
    question: "Vad är skillnaden mellan lövskog och ädellövskog?",
    answer:
      "Till ädellöv räknas bland annat bok, ek, ask, alm, lind och lönn. Björk och al är vanligt löv. För ädellövskog finns särskilda regler vid slutavverkning.",
  },
]

export default function BlekingePage() {
  return (
    <LanSida
      region="blekinge"
      path={PATH}
      name="Blekinge"
      lead="Nio av tio hektar skog i Blekinge ägs av enskilda. Många skiften är små men virkesrika, och det gör rätt siffror värdefulla."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Mest privatägd skog i Sverige</h2>
      <p>89 procent av skogen i Blekinge ägs av enskilda. Högre andel finns inte i något län. Privata aktiebolag och övriga ägare har 5 till 6 procent vardera.</p>
      <p>Små skiften och stort virkesförråd är en speciell kombination. Med 190 skogskubikmeter per hektar innehåller 15 hektar i snitt 2 850 skogskubikmeter. Ett fel på tio procent är 285 skogskubikmeter, vilket märks när du säljer.</p>
      <h2>När lönar det sig att mäta?</h2>
      <p>Det beror på vad du ska göra:</p>
      <ul>
        <li><strong>Sälja eller köpa:</strong> ja, volymen styr priset.</li>
        <li><strong>Dela mellan syskon:</strong> ja, alla får samma underlag.</li>
        <li><strong>Slutavverka ett enda bestånd:</strong> ofta räcker en stämpling på marken.</li>
        <li><strong>Löpande skötsel:</strong> använd Skogsstyrelsens gratiskartor först.</li>
      </ul>
      <p>Är du osäker kan du beskriva läget i en <Link href="/offert" className="text-forest-600 underline hover:text-forest-800">förfrågan</Link>, så säger vi om det finns ett enklare sätt.</p>
      <h2>Gran, bok och ek på samma gård</h2>
      <p>Granskog täcker 45 procent av skogsmarken, ädellövskog 14 procent och lövskog 12. Tallen har bara 8 procent. Gränsen mellan gran och ädellöv är viktig, eftersom ädellövskog inte får slutavverkas utan tillstånd.</p>
      <h2>Hjort och rådjur</h2>
      <p>Barkskador av kronhjort är <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">ett allvarligt problem på sina håll i Blekinge</a>, och rådjuren gör mer skada på vissa platser. Ögonviveln, som äter på plantor, minskade däremot i länet under 2025. Har du planterat nyligen kan du ändå behöva <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">räkna plantorna</Link> efter ett par år.</p>
      <h2>Kostnad</h2>
      <p><Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Här ser du priserna</Link> och vad som styr dem.</p>
      <h2>Kommuner i Blekinge</h2>
      <p>Karlshamn, Karlskrona, Olofström, Ronneby och Sölvesborg.</p>
    </LanSida>
  )
}
