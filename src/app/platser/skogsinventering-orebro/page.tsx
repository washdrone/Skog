import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-orebro'

export const metadata = createMetadata({
  title: "Skogsinventering i Örebro län och Bergslagen",
  description:
    "Skogsinventering i Örebro län: 170 skogskubikmeter per hektar i snitt och mycket gallringsskog. Se ägare, trädslag och vad en mätning av skogen kostar.",
  path: PATH,
})

const FACTS = [
  { value: "589 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "49 %", label: "ägs av enskilda skogsägare" },
  { value: "170 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "43 %", label: "är gallringsskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket virke finns det per hektar i Örebro län?",
    answer:
      "I snitt 170 skogskubikmeter per hektar, enligt SLU. Det är 28 mer än i landet som helhet.",
  },
  {
    question: "Hur gammal får en skogsbruksplan vara?",
    answer:
      "Det finns ingen gräns för när den blir ogiltig för din egen planering. En plan brukar göras för tio år. Efter storm, skador eller stora avverkningar behöver den uppdateras tidigare.",
  },
  {
    question: "Kan ni mäta flera utspridda skiften?",
    answer:
      "Ja. Skicka fastighetsbeteckning eller karta när du begär offert, så ser vi hur skiftena ligger.",
  },
]

export default function OrebroPage() {
  return (
    <LanSida
      region="orebro"
      path={PATH}
      name="Örebro län"
      lead="För dig med skog i Bergslagen, Kilsbergen, Tiveden eller på slätten. Få aktuella siffror innan du gallrar, säljer eller gör en ny plan."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Hälften enskilt, en stor del offentligt</h2>
      <p>Enskilda ägare har 49 procent av skogen i Örebro län. Övriga ägare, där staten ingår, har 37 procent. Det är en ovanligt stor andel så långt söderut. Privata aktiebolag har resten, 15 procent.</p>
      <p>Gränsar du till en stor markägare finns ofta fina kartor på andra sidan rågången. Med egna, aktuella kartor blir det lättare att prata om vägar, diken och var gränsen går.</p>
      <h2>Från slätt till Bergslag</h2>
      <p>Tallskog täcker 35 procent av skogsmarken, granskog 28 och barrblandskog 15. Bördig skog nära slätten och mager skog i norr kan ligga på samma fastighet, om skiftena är utspridda. Då säger ett snitt för hela fastigheten lite. Begär siffror för varje bestånd.</p>
      <h2>Gallra i rätt ordning</h2>
      <p>43 procent av arealen är gallringsskog och 24 procent plant- och ungskog. Slutavverkningsskogen är 28 procent, lägre än i landet som helhet.</p>
      <p>Så kan du prioritera:</p>
      <ul>
        <li>Ta fram <Link href="/tjanster/tradhojdsmatning" className="text-forest-600 underline hover:text-forest-800">höjden</Link> i varje gallringsbestånd.</li>
        <li>Markera de tätaste partierna.</li>
        <li>Kontrollera om det finns skador som gör att något behöver tas först.</li>
      </ul>
      <h2>När planen är gammal</h2>
      <p>Många planer räknas fram år för år utan att någon varit i skogen. Efter tio år kan skillnaden mot verkligheten vara stor. Så här tar vi fram <Link href="/tjanster/skogsbruksplan-underlag" className="text-forest-600 underline hover:text-forest-800">underlag till en ny skogsbruksplan</Link>, och så här mycket <Link href="/kunskap/skogsbruksplan-kostnad" className="text-forest-600 underline hover:text-forest-800">kostar själva planen</Link>.</p>
      <p>Länets snitt motsvarar 8 500 skogskubikmeter på 50 hektar. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Priser för inventering</Link>.</p>
      <h2>Kommuner i Örebro län</h2>
      <p>Askersund, Degerfors, Hallsberg, Hällefors, Karlskoga, Kumla, Laxå, Lekeberg, Lindesberg, Ljusnarsberg, Nora och Örebro.</p>
    </LanSida>
  )
}
