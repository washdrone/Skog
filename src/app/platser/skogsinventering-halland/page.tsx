import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-halland'

export const metadata = createMetadata({
  title: "Skogsinventering i Halland: mätning av granskog",
  description:
    "Skogsinventering i Halland, där hälften av skogen är gran och 87 procent ägs av enskilda. Se virkesförråd, skaderisker och vad en mätning kostar.",
  path: PATH,
})

const FACTS = [
  { value: "287 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "87 %", label: "ägs av enskilda skogsägare" },
  { value: "187 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "50 %", label: "av skogsmarken är granskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur stor del av Hallands skog är gran?",
    answer:
      "50 procent av den produktiva skogsmarken är granskog. Tallskog har 16 procent och ädellövskog 8 till 9 procent, enligt SLU.",
  },
  {
    question: "Hur minskar jag risken för stormskador?",
    answer:
      "Gallra i tid, undvik att gallra hög gran hårt och ta de mest utsatta bestånden först. En rådgivare kan hjälpa till med vad som passar just din skog.",
  },
  {
    question: "Hur mycket virke är normalt i Halland?",
    answer:
      "187 skogskubikmeter per hektar i snitt för all skog. Mogen granskog har betydligt mer.",
  },
]

export default function HallandPage() {
  return (
    <LanSida
      region="halland"
      path={PATH}
      name="Halland"
      lead="Hallands skog är grandominerad, virkesrik och nästan helt privatägd. Med en färsk mätning vet du vad den innehåller innan nästa storm eller affär."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Hälften gran, mycket av den gammal</h2>
      <p>Granskog täcker 50 procent av skogsmarken i Halland, mest i landet. 40 procent av all skog i länet är slutavverkningsskog. Kombinationen gammal gran och västkustväder innebär en risk som är värd att planera för.</p>
      <p>Ställ dessa frågor för varje granbestånd:</p>
      <ul>
        <li>Hur högt är det? Risken att träd blåser ner ökar med höjden.</li>
        <li>Är det nyligen gallrat? De första åren står träden sämre.</li>
        <li>Ligger det en öppen kant mot väster?</li>
      </ul>
      <p>Med <Link href="/tjanster/tradhojdsmatning" className="text-forest-600 underline hover:text-forest-800">trädhöjd per bestånd</Link> kan du rangordna dem och ta de mest utsatta först.</p>
      <h2>Nästan bara privata ägare</h2>
      <p>Enskilda ägare har 87 procent. Bara Blekinge ligger högre. Privata aktiebolag och övriga ägare har 6 till 7 procent vardera. Fastigheter går ofta i arv, och då behövs en värdering som alla syskon litar på. Läs om att <Link href="/kunskap/kopa-skog" className="text-forest-600 underline hover:text-forest-800">köpa eller värdera skog</Link>.</p>
      <h2>Ädellöv och ek under tryck</h2>
      <p>Åtta till nio procent är ädellövskog. Under 2025 kaläts ek av frostfjäril i Halland, och länet nämns också bland dem där <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">kronhjorten blir fler</a>. Slutavverkning av ädellövskog kräver tillstånd.</p>
      <p>Den största oplanerade skogsbranden 2025 var också här: 34 hektar i Hylte.</p>
      <h2>Siffror att jämföra med</h2>
      <p>187 skogskubikmeter per hektar blir 9 350 på 50 hektar. Skiljer sig din plan mycket från det finns det ofta en bra förklaring, som mycket ungskog. Finns ingen förklaring är det dags att <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">mäta om</Link>.</p>
      <h2>Kommuner i Halland</h2>
      <p>Falkenberg, Halmstad, Hylte, Kungsbacka, Laholm och Varberg.</p>
    </LanSida>
  )
}
