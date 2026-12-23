import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-vasterbotten'

export const metadata = createMetadata({
  title: "Skogsinventering i Västerbotten för skogsägare",
  description:
    "Skogsinventering i Västerbotten, länet med mest privatägd skog i Sverige. Se virkesförråd, andel ungskog och vad du bör mäta före röjning och gallring.",
  path: PATH,
})

const FACTS = [
  { value: "3,0 milj. ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "1,4 milj. ha", label: "ägs av enskilda, mest i landet" },
  { value: "115 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "26 %", label: "är plant- och ungskog" },
]

const FAQ_ITEMS = [
  {
    question: "Vem äger skogen i Västerbotten?",
    answer:
      "Enskilda skogsägare har 46 procent, privata aktiebolag 24 procent och övriga ägare 30 procent av den produktiva skogsmarken utanför skyddade områden, enligt SLU.",
  },
  {
    question: "Vad ska jag mäta i ungskog?",
    answer:
      "Antal plantor eller stammar per hektar, höjd och luckor. Volymen säger lite så länge träden är små.",
  },
  {
    question: "Behövs tillstånd för att avverka i fjällkommunerna?",
    answer:
      "Ja, om skogen ligger ovanför gränsen för fjällnära skog. Då krävs Skogsstyrelsens tillstånd för slutavverkning, men inte för röjning eller gallring som gynnar skogen.",
  },
]

export default function VasterbottenPage() {
  return (
    <LanSida
      region="vasterbotten"
      path={PATH}
      name="Västerbotten"
      lead="Inget län har mer privatägd skog än Västerbotten. Här får du veta vad som är normalt i länet och vad som är värt att mäta hos dig."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Sveriges största län för privata skogsägare</h2>
      <p>Enskilda ägare har 46 procent av skogen i Västerbotten. Det motsvarar 1,4 miljoner hektar, eller ungefär 12 procent av all enskilt ägd skog i Sverige. Privata aktiebolag har 24 procent och övriga ägare 30 procent.</p>
      <p>Tallskog täcker 46 procent av arealen och granskog 24 procent. Resten är mest barrblandskog, blandskog och lövskog. På ett blandat skifte är det därför viktigt att veta vilket trädslag som står var innan du begär in bud på virket.</p>
      <h2>Mycket skog står inför röjning och gallring</h2>
      <p>Västerbotten har 765 000 hektar plant- och ungskog, mer än något annat län. Ytterligare 1,25 miljoner hektar är gallringsskog. Det är i de åldrarna du kan påverka mest: rätt antal stammar nu avgör vad som går att avverka om några decennier.</p>
      <p>SLU inventerade ungskogen i norr 2022. <a href="https://pub.epsilon.slu.se/id/document/20461479" className="text-forest-600 underline hover:text-forest-800">Knappt 40 procent av huvudstammarna hade någon skada</a> i de fyra nordligaste länen tillsammans. Västerbotten hade minst andel riktigt gles ungskog, 3 procent av arealen, mot 12 procent i Norrbotten.</p>
      <p>Betesskadorna går åt rätt håll. Andelen skadade unga tallar var <a href="https://via.tt.se/pressmeddelande/4494337/fortsatt-stora-skador-pa-skog-i-norr-av-hjortdjurens-bete?publisherId=415163" className="text-forest-600 underline hover:text-forest-800">9 procent 2026, ner från 13 procent 2024</a>.</p>
      <h2>Så kan mätningen användas</h2>
      <ul>
        <li>Före röjning: <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">planträkning</Link> visar täta partier och luckor.</li>
        <li>Före gallring: <Link href="/tjanster/tradhojdsmatning" className="text-forest-600 underline hover:text-forest-800">trädhöjd</Link> och beståndsgränser visar var behovet är störst.</li>
        <li>Inför ny plan: färska kartor blir <Link href="/tjanster/skogsbruksplan-underlag" className="text-forest-600 underline hover:text-forest-800">underlag till skogsbruksplanen</Link>.</li>
      </ul>
      <h2>Exempel för 50 hektar</h2>
      <p>Snittet i länet ger ungefär 5 750 skogskubikmeter på 50 hektar. Består skiftet mest av ungskog är siffran betydligt lägre, och då är det plantantal och höjd du behöver mäta, inte volym. Priserna hittar du på sidan om <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">vad skogsinventering kostar</Link>.</p>
      <h2>Kommuner i Västerbotten</h2>
      <p>Bjurholm, Dorotea, Lycksele, Malå, Nordmaling, Norsjö, Robertsfors, Skellefteå, Sorsele, Storuman, Umeå, Vilhelmina, Vindeln, Vännäs och Åsele.</p>
    </LanSida>
  )
}
