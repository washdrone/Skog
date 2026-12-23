import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-sodermanland'

export const metadata = createMetadata({
  title: "Skogsinventering i Södermanland: aktuell volym",
  description:
    "Skogsinventering i Södermanland. Tio procent av skogsmarken är kalmark, mest i landet. Se virkesförråd, ägare och hur du följer upp ny skog efter hygget.",
  path: PATH,
})

const FACTS = [
  { value: "326 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "64 %", label: "ägs av enskilda skogsägare" },
  { value: "157 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "10 %", label: "är kalmark, landet 4,5" },
]

const FAQ_ITEMS = [
  {
    question: "Varför finns det så mycket kalmark i Södermanland?",
    answer:
      "En trolig förklaring är granbarkborren. Skogsstyrelsen pekade ut länet som centrum för angreppen 2021, och skadad gran har avverkats. Statistiken anger inte orsaken till varje hygge.",
  },
  {
    question: "När måste ny skog finnas på ett hygge?",
    answer:
      "Plantering eller sådd ska vara gjord senast det tredje året efter avverkningen. Skogsstyrelsen kan ge besked om vad som gäller för ditt hygge.",
  },
  {
    question: "Hur mycket skog är privatägd i Södermanland?",
    answer:
      "Enskilda ägare har 64 procent, eller omkring 208 000 hektar, enligt SLU.",
  },
]

export default function SodermanlandPage() {
  return (
    <LanSida
      region="sodermanland"
      path={PATH}
      name="Södermanland"
      lead="Sörmland drabbades hårt av granbarkborren för några år sedan. Se vad som står kvar i dag och hur den nya skogen klarar sig."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Många hyggen att följa upp</h2>
      <p>Tio procent av skogsmarken i Södermanland är kalmark. Det är mer än dubbelt så mycket som i landet och högst av alla län. Bakgrunden är inte svår att gissa sig till: 2021 låg granbarkborrens <a href="https://skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-20222021202020192018/rapport-2022-06-skogsskador-i-sverige-2021.pdf" className="text-forest-600 underline hover:text-forest-800">tyngdpunkt just i Södermanland</a>, enligt Skogsstyrelsen.</p>
      <p>Har du hyggen från de åren ska de nu ha ny skog. Kontrollera att det verkligen blev så. Plantor kan ha dött av torka, bete eller snytbagge utan att det syns från vägen. En <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">planträkning</Link> visar hur många som lever och var luckorna finns.</p>
      <h2>Stämmer volymen i planen?</h2>
      <p>Är din skogsbruksplan från före 2020 kan den innehålla granskog som inte finns längre. Uppdatera den innan den används vid en värdering, ett lån eller ett arvskifte. Börja med att rita bort det som avverkats och mät sedan om de bestånd som är kvar.</p>
      <h2>Så är skogen fördelad</h2>
      <p>Tallskog har 33 procent och granskog 28. 33 procent är gallringsskog och 34 procent slutavverkningsskog. Enskilda ägare har 64 procent av arealen, privata aktiebolag 16 och övriga 20.</p>
      <h2>Ett räkneexempel</h2>
      <p>Snittet i länet är 157 skogskubikmeter per hektar, alltså 7 850 på 50 hektar. Drar du bort fem hektar hygge återstår 45 hektar med skog, och då kan snittet på dem vara högre. Det är därför rätt areal är lika viktig som rätt volym. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Priser</Link> och <Link href="/kunskap/virkesforrad" className="text-forest-600 underline hover:text-forest-800">så räknar du själv</Link>.</p>
      <h2>Kommuner i Södermanland</h2>
      <p>Eskilstuna, Flen, Gnesta, Katrineholm, Nyköping, Oxelösund, Strängnäs, Trosa och Vingåker.</p>
    </LanSida>
  )
}
