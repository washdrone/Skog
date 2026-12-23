import { createMetadata } from '@/lib/metadata'
import LanSida from '@/components/LanSida'
import Link from 'next/link'

const PATH = '/platser/skogsinventering-kalmar'

export const metadata = createMetadata({
  title: "Skogsinventering i Kalmar län: virke och barkborre",
  description:
    "Skogsinventering i Kalmar län. Se virkesförråd och ägare, varför kusten behöver extra uppsikt för granbarkborre och vad en mätning av din skog kostar.",
  path: PATH,
})

const FACTS = [
  { value: "703 000 ha", label: "produktiv skogsmark utanför skyddade områden" },
  { value: "81 %", label: "ägs av enskilda skogsägare" },
  { value: "172 m³sk/ha", label: "virkesförråd i snitt, landet 142" },
  { value: "5 %", label: "är ädellövskog, landet 1" },
]

const FAQ_ITEMS = [
  {
    question: "Är granbarkborren fortfarande ett problem i Kalmar län?",
    answer:
      "Ja, lokalt. I landet är skadorna tillbaka på nivån före 2018, men i länets kustområde var de större än normalt under 2025, enligt Skogsstyrelsen.",
  },
  {
    question: "Tar ni uppdrag på Öland?",
    answer:
      "Ja, vi tar uppdrag i hela landet. Resan räknas in i offerten.",
  },
  {
    question: "Vem äger skogen i Kalmar län?",
    answer:
      "Enskilda äger 81 procent, privata aktiebolag 4 procent och övriga 15 procent av skogen utanför skyddade områden, enligt SLU.",
  },
]

export default function KalmarPage() {
  return (
    <LanSida
      region="kalmar"
      path={PATH}
      name="Kalmar län"
      lead="Från Västervik till Torsås, och på Öland. Vi mäter volym, höjd och skador så att du kan planera skogen med egna siffror."
      facts={FACTS}
      faq={FAQ_ITEMS}
    >
      <h2>Kusten behöver tätare kontroll</h2>
      <p>Granbarkborren har gått tillbaka i landet, men inte överallt. I kustområdet i Kalmar län var skadorna <a href="https://www.skogsstyrelsen.se/globalassets/om-oss/rapporter/rapporter-2026/rapport-2026-05-skogsskador-i-sverige-2025.pdf" className="text-forest-600 underline hover:text-forest-800">större än normalt under 2025</a>, enligt Skogsstyrelsen. Har du gran nära kusten är det värt att gå igenom bestånden både på försommaren och efter sommaren.</p>
      <p>Börja där träden redan är pressade: i soliga kanter, på torr mark och intill gamla angrepp. Här är <Link href="/kunskap/barkborre-tidigt" className="text-forest-600 underline hover:text-forest-800">tecknen på granbarkborre</Link>. På större ytor kan en <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">skadeinventering från luften</Link> visa var döda och skadade träd står samlade.</p>
      <h2>Tall, gran och ovanligt mycket ädellöv</h2>
      <p>Tallskog täcker 33 procent av skogsmarken och granskog 29 procent. Fem procent är ädellövskog, fem gånger så mycket som i landet i snitt. Det är ett av länen där trädslaget varierar mest från skifte till skifte.</p>
      <p>Ädellövskog har egna regler. Ska du slutavverka den krävs tillstånd från Skogsstyrelsen. Se till att kartan visar var ädellövet står innan du beställer en avverkning.</p>
      <h2>Åtta av tio hektar är privata</h2>
      <p>Enskilda ägare har 568 000 hektar, mest av de tre smålandslänen. Privata aktiebolag har bara 4 procent. 38 procent av skogen är gallringsskog och 35 procent slutavverkningsskog, så många ägare har både gallring och avverkning att planera de närmaste åren.</p>
      <h2>Så mycket virke kan det vara</h2>
      <p>172 skogskubikmeter per hektar blir 8 600 på 50 hektar. Jämför med din plan och kontrollera de bestånd som är värda mest. <Link href="/kunskap/skogsinventering-kostnad" className="text-forest-600 underline hover:text-forest-800">Priser och vad som ingår</Link>.</p>
      <h2>Kommuner i Kalmar län</h2>
      <p>Borgholm, Emmaboda, Hultsfred, Högsby, Kalmar, Mönsterås, Mörbylånga, Nybro, Oskarshamn, Torsås, Vimmerby och Västervik.</p>
    </LanSida>
  )
}
