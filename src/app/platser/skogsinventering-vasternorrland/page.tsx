import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-vasternorrland'

export const metadata = createMetadata({
  title: "Skogsinventering i Västernorrland: virke och gallring",
  description:
    "Skogsinventering i Västernorrland: 45 procent är gallringsskog. Se virkesförråd, ägare och vad du bör kontrollera efter storm och skyfall.",
  path: PATH,
})

const FACTS = [
  { value: "1,6 milj. ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "41 %", label: "ägs av enskilda skogsägare" },
  { value: "145 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "45 %", label: "är gallringsskog" },
]

const FAQ_ITEMS = [
  {
    question: "Vem äger mest skog i Västernorrland?",
    answer:
      "Privata aktiebolag, med 55 procent av den produktiva skogsmarken utanför skyddade områden. Enskilda ägare har 41 procent, enligt SLU.",
  },
  {
    question: "Hur vet jag om det är dags att gallra?",
    answer:
      "Titta på höjd, grundyta och hur trånga kronorna är. Gallringsmallar använder höjd och grundyta för att visa om beståndet är för tätt.",
  },
  {
    question: "Kan jag använda mätningen när jag säljer virke?",
    answer:
      "Ja, som jämförelse med köparens uppgifter. Den slutliga volymen bestäms av hur virket mäts in enligt avtalet.",
  },
]

export default function VasternorrlandPage() {
  return (
    <LanSida
      region="vasternorrland"
      path={PATH}
      name="Västernorrland"
      lead="I Västernorrland är nästan hälften av skogen i gallringsålder. Vi visar var det är tätt, var det är glest och hur mycket som står på din fastighet."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Bolagens län, men 670 000 hektar är privata</h2>
      <p>Privata aktiebolag äger 55 procent av skogen i Västernorrland. Ingen annanstans i landet är andelen så hög. Enskilda skogsägare har 41 procent, vilket motsvarar 670 000 hektar.</p>
      <p>Äger du ett skifte mellan bolagsmarker är det bra att ha egna siffror. När du får ett bud på en avverkningsrätt kan du jämföra köparens volym med din egen.</p>
      <h2>Gallringen avgör</h2>
      <p>45 procent av arealen är gallringsskog och bara 24 procent är slutavverkningsskog. I landet som helhet är 32 procent slutavverkningsskog. För många ägare är nästa beslut alltså en gallring.</p>
      <p>Fråga dig tre saker: Vilka bestånd är tätast? Var är träden högst? Finns det skador som gör att något måste gå före? Svaren finns i en <Link href="/tjanster/bestandsinventering" className="text-forest-600 underline hover:text-forest-800">beståndsinventering</Link> med höjd och täthet för varje bestånd.</p>
      <h2>Efter skyfall och storm</h2>
      <p>Den 6–7 september 2025 föll drygt 140 millimeter regn på mindre än ett dygn i delar av länet. Skadorna på det privata skogsbilvägnätet uppskattades till <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">omkring 20 miljoner kronor</a>. Stormen Johannes några månader senare fällde träd även i Västernorrland, och i maj 2026 låg det <a href="https://via.tt.se/pressmeddelande/4400959/nu-svarmar-granbarkborren-bland-stormfallda-granar?lang=sv" className="text-forest-600 underline hover:text-forest-800">fortfarande mycket virke kvar</a> i skogen.</p>
      <p>Kontrollera därför både skogen och vägen dit innan du planerar en avverkning. <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">Så går en skadeinventering till</Link>.</p>
      <h2>En ljuspunkt i ungskogen</h2>
      <p>Bara <a href="https://via.tt.se/pressmeddelande/4494337/fortsatt-stora-skador-pa-skog-i-norr-av-hjortdjurens-bete?publisherId=415163" className="text-forest-600 underline hover:text-forest-800">3 procent av de unga tallarna</a> hade färska betesskador 2026. Det är den lägsta nivån som uppmätts i länet. 2023 var den 13 procent.</p>
      <h2>Länets snitt på din mark</h2>
      <p>50 hektar gånger 145 skogskubikmeter blir 7 250 skogskubikmeter. Jämför med vad din plan säger. Skiljer det mycket är det värt att ta reda på varför. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Se vad det kostar att mäta</Link>.</p>
      <h2>Kommuner i Västernorrland</h2>
      <p>Härnösand, Kramfors, Sollefteå, Sundsvall, Timrå, Ånge och Örnsköldsvik.</p>
    </LanSida>
  )
}
