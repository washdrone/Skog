import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-jamtland'

export const metadata = createMetadata({
  title: "Skogsinventering i Jämtland och Härjedalen",
  description:
    "Skogsinventering i Jämtlands län: gran, tall och landets största contortaarealer. Se virkesförråd, ägare och vad du bör kontrollera efter storm och snö.",
  path: PATH,
})

const FACTS = [
  { value: "2,6 milj. ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "44 %", label: "ägs av enskilda skogsägare" },
  { value: "131 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "35 %", label: "är slutavverkningsskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket contorta finns det i Jämtland?",
    answer:
      "Omkring 189 000 hektar contortaskog, enligt SLU:s Riksskogstaxering. Det är mest av alla län och ungefär 40 procent av landets contortaskog.",
  },
  {
    question: "Arbetar ni även i Härjedalen?",
    answer:
      "Ja, vi tar uppdrag i hela Sverige. Resan räknas in i offerten så att du ser hela kostnaden innan du beställer.",
  },
  {
    question: "När bör jag kontrollera skogen efter storm?",
    answer:
      "Så snart det är säkert att vara där. Gå aldrig ensam in bland stormfällda träd. Från luften går det att se omfattningen utan att gå in i skadeområdet.",
  },
]

export default function JamtlandPage() {
  return (
    <LanSida
      region="jamtland"
      path={PATH}
      name="Jämtland"
      lead="Jämtland och Härjedalen har 2,6 miljoner hektar brukad skog. Vi hjälper dig att se vad som är moget, vad som är skadat och var gränserna går."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Gran, tall och mycket contorta</h2>
      <p>Skogen i Jämtlands län delas ganska jämnt mellan granskog, 35 procent, och tallskog, 32 procent. Det som sticker ut är contortan. Här finns 189 000 hektar contortaskog, vilket är omkring 40 procent av all contortaskog i Sverige.</p>
      <p>Privata aktiebolag äger 46 procent av skogen, något mer än de enskilda ägarna. Det är alltså vanligt att ha ett skogsbolag som granne. Tydliga beståndsgränser och en aktuell karta gör det lättare att komma överens om vägar, avverkning och rågångar.</p>
      <h2>Storm och snö tar contortan först</h2>
      <p>I januari 2025 skadade en storm <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">omkring 350 000 skogskubikmeter i norra Jämtland</a>. Contortan drabbades hårdast, enligt Skogsstyrelsen. Samma rapport beskriver barkskador från kronhjort som ett allvarligt lokalt problem i länet och mer törskate i Härjedalen.</p>
      <p>Har du contorta eller nygallrad skog är det klokt att kontrollera den efter hårt väder. En <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skogsskadeinventering</Link> visar var träd ligger eller lutar, så att du slipper gå igenom hela fastigheten till fots.</p>
      <h2>En tredjedel är redo för avverkning</h2>
      <p>35 procent av skogen är slutavverkningsskog. I hela landet är andelen 32 procent. Äger du äldre skog är frågan ofta i vilken ordning bestånden ska tas. Då behöver du volym, höjd och areal för varje <Link href="/tjanster/bestandsinventering" className="text-forest-600 underline hover:text-forest-800">bestånd</Link>, inte bara ett snitt för fastigheten.</p>
      <p>Ligger skogen ovanför gränsen för fjällnära skog krävs <a href="https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/tydligare-bestammelser-om-ersattning-vid-avslag-pa_h903207/html/" className="text-forest-600 underline hover:text-forest-800">tillstånd från Skogsstyrelsen</a> före slutavverkning.</p>
      <h2>Vad kan 50 hektar innehålla?</h2>
      <p>Räknat på länets snitt: 6 550 skogskubikmeter. Skillnaden mellan ett hygge och ett moget granbestånd är stor, så använd siffran bara som jämförelse. Se också <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">priser för inventering</Link>.</p>
      <h2>Kommuner i länet</h2>
      <p>Berg, Bräcke, Härjedalen, Krokom, Ragunda, Strömsund, Åre och Östersund.</p>
    </LanSida>
  )
}
