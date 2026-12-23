import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-norrbotten'

export const metadata = createMetadata({
  title: "Skogsinventering i Norrbotten: areal, virke och ungskog",
  description:
    "Skogsinventering i Norrbotten, länet med mest skog i Sverige. Se virkesförråd, vem som äger skogen och vad du bör kontrollera i ungskogen före beslut.",
  path: PATH,
})

const FACTS = [
  { value: "3,3 milj. ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "38 %", label: "ägs av enskilda skogsägare" },
  { value: "97 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "60 %", label: "av skogsmarken är tallskog" },
]

const FAQ_ITEMS = [
  {
    question: "Hur mycket skog finns det i Norrbotten?",
    answer:
      "Norrbotten har 3,3 miljoner hektar produktiv skogsmark utanför formellt skyddade områden. Räknar man med de skyddade områdena är det 3,9 miljoner hektar. Det är mest av alla län, enligt SLU:s Riksskogstaxering.",
  },
  {
    question: "Varför är virkesförrådet lägre i Norrbotten?",
    answer:
      "Växtsäsongen är kort och skogen växer långsammare än i söder. Snittet är 97 skogskubikmeter per hektar, jämfört med 142 i hela landet.",
  },
  {
    question: "Hur ser jag om ungskogen är för gles?",
    answer:
      "Räkna plantorna på flera provytor eller låt oss räkna dem från luften. Resultatet blir en karta som visar var det finns luckor.",
  },
]

export default function NorrbottenPage() {
  return (
    <LanSida
      region="norrbotten"
      path={PATH}
      name="Norrbotten"
      lead="Norrbotten har mest skog av alla län. Vi mäter areal, höjd, virke och skador så att du vet vad som står på din mark."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Mest skog i landet, men glesare än i söder</h2>
      <p>Ungefär 15 procent av Sveriges produktiva skogsmark ligger i Norrbotten. Samtidigt är virkesförrådet per hektar lägst av alla län. Därför säger arealen ensam ganska lite om vad en fastighet är värd. Två skiften på samma antal hektar kan ha helt olika mycket virke.</p>
      <p>Nästan hälften av skogen, 49 procent, ägs av andra än enskilda och privata bolag. Där ingår staten. Enskilda ägare har 1,2 miljoner hektar, vilket ändå är den näst största privatägda arealen i något län.</p>
      <h2>Kontrollera ungskogen först</h2>
      <p>Ungskogen är länets svaga punkt. När Skogsstyrelsen analyserade satellitbilder 2022 var <a href="https://via.tt.se/pressmeddelande/3319676/satellitbilder-avslojar-ju-langre-norrut-desto-samre-ungskogar?publisherId=415163" className="text-forest-600 underline hover:text-forest-800">42 000 hektar, 19 procent av ungskogen, mycket gles</a>. Det var dubbelt så stor andel som i Västerbotten och Jämtland, och inlandet hade sämre utveckling än kusten.</p>
      <p>Älg och andra hjortdjur skadade <a href="https://via.tt.se/pressmeddelande/4494337/fortsatt-stora-skador-pa-skog-i-norr-av-hjortdjurens-bete?publisherId=415163" className="text-forest-600 underline hover:text-forest-800">10 procent av de unga tallarna</a> det senaste året enligt 2026 års inventering. Målet är högst 5 procent.</p>
      <p>Med en <Link href="/tjanster/plantrakning" className="text-forest-600 underline hover:text-forest-800">planträkning</Link> ser du var plantorna står glest. Då kan du hjälpplantera eller röja där det behövs, i stället för att behandla hela skiftet lika.</p>
      <h2>Äger du skog nära fjällen?</h2>
      <p>Ovanför gränsen för fjällnära skog får du inte slutavverka utan <a href="https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/tydligare-bestammelser-om-ersattning-vid-avslag-pa_h903207/html/" className="text-forest-600 underline hover:text-forest-800">Skogsstyrelsens tillstånd</a>. Röjning och gallring som gynnar skogen kräver inget tillstånd. En karta med aktuella beståndsgränser är ett bra underlag när du planerar vad du ska söka för.</p>
      <h2>Räkna på ditt skifte</h2>
      <p>Med länets snitt blir 50 hektar ungefär 4 850 skogskubikmeter. Din skog kan ligga långt ifrån det, eftersom 45 procent av länets skog är gallringsskog och 21 procent är plant- och ungskog. Läs hur du <Link href="/kunskap/virkesforrad" className="text-forest-600 underline hover:text-forest-800">räknar ut virkesförrådet</Link> eller se <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">vad en inventering kostar</Link>.</p>
      <h2>Kommuner i Norrbotten</h2>
      <p>Arjeplog, Arvidsjaur, Boden, Gällivare, Haparanda, Jokkmokk, Kalix, Kiruna, Luleå, Pajala, Piteå, Älvsbyn, Överkalix och Övertorneå.</p>
    </LanSida>
  )
}
