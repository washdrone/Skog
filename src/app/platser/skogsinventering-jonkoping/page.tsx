import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-jonkoping'

export const metadata = createMetadata({
  title: "Skogsinventering i Jönköpings län efter stormen Dave",
  description:
    "Skogsinventering i Jönköpings län. Stormen Dave fällde nästan en halv miljon kubikmeter 2026. Se vad som är normalt virkesförråd och hur du följer upp.",
  path: PATH,
})

const FACTS = [
  { value: "686 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "79 %", label: "ägs av enskilda skogsägare" },
  { value: "182 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "44 %", label: "av skogsmarken är granskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket skog fällde stormen Dave i Jönköpings län?",
    answer:
      "Knappt 500 000 kubikmeter, enligt Skogsstyrelsens och skogsbrukets bedömning. Det var näst mest av alla län.",
  },
  {
    question: "När måste vindfälld gran vara borta?",
    answer:
      "Innan de nya granbarkborrarna lämnar träden på sommaren. Hör med Skogsstyrelsen vilka datum och volymer som gäller där du har skog.",
  },
  {
    question: "Kan man se enstaka vindfällen från luften?",
    answer:
      "Oftast i gles eller nygallrad skog. I tät granskog kan liggande träd döljas av kronorna, och då behövs även en kontroll på marken.",
  },
]

export default function JonkopingPage() {
  return (
    <LanSida
      region="jonkoping"
      path={PATH}
      name="Jönköpings län"
      lead="Granen dominerar på höglandet och runt Vättern. Efter vårens storm är det läge att kontrollera vad som ligger, vad som lutar och vad som står kvar."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Näst värst drabbat av stormen Dave</h2>
      <p>Stormen Dave drog in över södra Sverige i påsk 2026. I Jönköpings län uppskattades skadorna till <a href="https://www.svt.se/nyheter/lokalt/jonkoping/sa-mycket-skog-foll-under-stormen-dave" className="text-forest-600 underline hover:text-forest-800">knappt 500 000 kubikmeter</a>. Bara Västra Götaland drabbades hårdare.</p>
      <p>En stor del var enstaka träd och små grupper, och sådana är lätta att missa. Ligger gran kvar till våren kan den bli yngelplats för granbarkborren. Gå därför igenom granbestånden innan vårvärmen kommer:</p>
      <ul>
        <li>Börja med skog som gallrats de senaste åren.</li>
        <li>Fortsätt med kanter mot hyggen, åkrar och vägar.</li>
        <li>Markera fynden på karta så att maskinlaget hittar rätt.</li>
      </ul>
      <p>Vår <Link href="/kunskap/stormskada-checklista" className="text-forest-600 underline hover:text-forest-800">checklista efter storm</Link> tar resten av stegen. Är fastigheten stor kan en <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skadeinventering</Link> visa var ni ska börja.</p>
      <h2>Granens län, men tallen får en chans</h2>
      <p>Granskog täcker 44 procent av skogsmarken och tallskog 24 procent. Betet från älg och rådjur har länge gjort det svårt att få upp tall. Nu ser det bättre ut: andelen skadade ungtallar <a href="https://via.tt.se/pressmeddelande/4404147/rekordfa-skador-av-betande-hjortdjur-pa-skogen-i-jonkopings-lan?lang=sv" className="text-forest-600 underline hover:text-forest-800">halverades från 14 till 7 procent</a> i 2026 års inventering. Målet är högst 5 procent.</p>
      <p>Planterar du tall på mager mark är det klokt att <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">räkna plantorna</Link> efter ett par år och se att de klarat sig.</p>
      <h2>Mycket virke per hektar</h2>
      <p>Länet har 182 skogskubikmeter per hektar, 40 fler än landet i snitt. 37 procent av skogen är slutavverkningsskog. På 50 hektar motsvarar snittet 9 100 skogskubikmeter. Är din plan gjord före stormen kan den visa för mycket. Se <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">vad en ny mätning kostar</Link>.</p>
      <h2>Kommuner i Jönköpings län</h2>
      <p>Aneby, Eksjö, Gislaved, Gnosjö, Habo, Jönköping, Mullsjö, Nässjö, Sävsjö, Tranås, Vaggeryd, Vetlanda och Värnamo.</p>
    </LanSida>
  )
}
