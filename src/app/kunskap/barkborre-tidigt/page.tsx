import { createMetadata } from '@/lib/metadata'
import { breadcrumbSchema, faqSchema, articleSchema } from '@/lib/schema'
import Breadcrumbs from '@/components/Breadcrumbs'
import FAQ from '@/components/FAQ'
import CTABand from '@/components/CTABand'
import Link from 'next/link'

export const metadata = createMetadata({
  title: 'Granbarkborre: tecken på angrepp och kontroll',
  description:
    'Rödbrunt borrmjöl på stammen är det tidigaste tecknet på granbarkborre. Checklista för kontroll på plats och vad en drönarflygning kan och inte kan visa.',
  path: '/kunskap/barkborre-tidigt',
})

/* Från git-historik — uppdatera vid faktisk innehållsändring (synligt datum + Article-schema) */
const ARTICLE_DATES = {
  published: '2026-03-05',
  modified: '2026-12-23',
  modifiedDisplay: '23 december 2026',
}

const faqItems = [
  {
    question: 'Hur ser man om en gran är angripen av granbarkborre?',
    answer:
      'Leta efter rödbrunt borrmjöl på stammen och vid stambasen. Små ingångshål, kådflöden och bortknackad bark är andra tecken. En brun krona är ett sent tecken.',
  },
  {
    question: 'Hur blir man av med granbarkborren?',
    answer:
      'Ta ut de angripna träden ur skogen eller ta bort barken innan de nya baggarna lämnar trädet. Enligt Skogsstyrelsen tar det ungefär åtta till tio veckor från angreppet. Ta även hand om vindfällen av gran.',
  },
  {
    question: 'Vilka träd angriper granbarkborren?',
    answer:
      'Främst gran. Den angriper i första hand försvagade träd och vindfällen. Blir baggarna många angriper de även friska stående granar.',
  },
  {
    question: 'Hur tidigt kan drönare upptäcka barkborre?',
    answer:
      'Drönarbilder kan visa synliga förändringar i trädkronorna. Tidiga angrepp kan sakna sådana förändringar och behöver kontrolleras på marken, till exempel genom att leta efter borrmjöl på stammen.',
  },
  {
    question: 'Vad är skillnaden mellan green attack och red attack?',
    answer:
      'Green attack är det tidiga stadiet då barken angrips men kronan fortfarande är grön. Red attack är det sena stadiet då kronan gulnar och rodnar. Kontrollera därför stammen på plats, även när kronan ser frisk ut.',
  },
  {
    question: 'Vilken tid på året bör man flyga för barkborredetektion?',
    answer:
      'Primärsvärmningen sker i maj–juni. Första kontrollflyg bör göras några veckor efter svärmning. Uppföljningsflyg rekommenderas regelbundet under juni–september.',
  },
  {
    question: 'Fungerar detektion i alla typer av barrskog?',
    answer:
      'Metoden fungerar bäst i gran (Picea abies) som är värdträd för granbarkborren. Andra barkborrar finns i tall och andra trädslag, men granbarkborren orsakar störst skada i Sverige.',
  },
  {
    question: 'Hur stor areal kan övervakas per flygning?',
    answer:
      'Arealen som kan kartläggas per dag varierar beroende på utrustning, terräng och flyghöjd. Vid ren screening kan högre flyghöjd ge snabbare täckning med något lägre upplösning.',
  },
]

export default function BarkborreTidigtPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Hem', url: '/' },
              { name: 'Kunskap', url: '/kunskap' },
              { name: 'Granbarkborre', url: '/kunskap/barkborre-tidigt' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(faqItems)),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              headline: 'Granbarkborre: tecken på angrepp och kontroll',
              description:
                'Rödbrunt borrmjöl på stammen är det tidigaste tecknet på granbarkborre. Checklista för kontroll på plats och vad en drönarflygning kan och inte kan visa.',
              url: '/kunskap/barkborre-tidigt',
              datePublished: ARTICLE_DATES.published,
              dateModified: ARTICLE_DATES.modified,
            })
          ),
        }}
      />

      <Breadcrumbs
        items={[
          { label: 'Kunskap', href: '/kunskap' },
          { label: 'Granbarkborre' },
        ]}
      />

      <section className="gradient-hero section-padding">
        <div className="container-page max-w-3xl">
          <h1 className="text-display text-white sm:text-display-lg">
            Granbarkborre: tecken på angrepp och kontroll
          </h1>
          <p className="mt-5 text-lg text-white/60 leading-relaxed">
            Så känner du igen ett angrepp, och så vet du var du ska leta.
          </p>
          <p className="mt-4 text-sm font-mono text-white/40">Senast uppdaterad: {ARTICLE_DATES.modifiedDisplay}</p>
        </div>
      </section>

      <article className="section-padding bg-white">
        <div className="container-page max-w-3xl prose-forest">
          <p>
            Leta efter rödbrunt borrmjöl på stammen. Det är det tidigaste tecknet på angrepp
            av granbarkborre (<em>Ips typographus</em>), och det syns bara på plats. Från luften
            ser vi träd som börjat skifta färg eller tappa barr. Vi kan också flyga med
            multispektral kamera, som mäter ljus som ögat inte ser. En flygning visar var du ska
            leta, men ersätter inte kontrollen i skogen.
          </p>

          <h2>Checklista: kontrollera granarna på plats</h2>
          <ul>
            <li><strong>Borrmjöl</strong> — små rödbruna högar på stammen och vid stambasen. Regn kan skölja bort dem</li>
            <li><strong>Ingångshål</strong> — små runda hål i barken</li>
            <li><strong>Kåda</strong> — kådflöden och kådproppar där trädet försvarar sig</li>
            <li><strong>Hackspettar</strong> — bark som är bortknackad</li>
            <li><strong>Kronan</strong> — gulnar och blir brun sent. Då kan baggarna redan ha lämnat trädet</li>
          </ul>
          <p>
            Börja i solbelysta hyggeskanter, vid vindfällen och där det fanns angrepp förra året.
            Enligt <a href="https://via.tt.se/pressmeddelande/4400959/nu-svarmar-granbarkborren-bland-stormfallda-granar?lang=sv" className="text-forest-600 underline hover:text-forest-800">Skogsstyrelsen</a> tar det ungefär åtta till tio veckor från angrepp tills de
            nya baggarna lämnar trädet. Det är den tiden du har på dig att få ut virket eller ta bort barken.
            Mer finns i <a href="https://www.skogsstyrelsen.se/bruka-skog/skogsskador/insektsskador/" className="text-forest-600 underline hover:text-forest-800">Skogsstyrelsens information om insektsskador</a>.
          </p>

          <h2>När hjälper en flygning?</h2>
          <table className="w-full text-sm border-collapse my-6">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 text-left font-semibold text-slate-900">Metod</th>
                <th className="py-3 pr-4 text-left font-semibold text-slate-900">Visar</th>
                <th className="py-3 text-left font-semibold text-slate-900">Begränsning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-700">Kontroll på marken</td>
                <td className="py-3 pr-4 text-slate-600">Borrmjöl och ingångshål, redan i början av angreppet</td>
                <td className="py-3 text-slate-600">Tar tid på stora ytor</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-700">Vanlig drönarkamera</td>
                <td className="py-3 pr-4 text-slate-600">Bruna, gula och avbarrade kronor över hela fastigheten</td>
                <td className="py-3 text-slate-600">Ser inte angrepp medan kronan är grön</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-700">Multispektral kamera</td>
                <td className="py-3 pr-4 text-slate-600">Skillnader i ljus som kan tyda på stressade träd</td>
                <td className="py-3 text-slate-600">Visar inte orsaken. Träden måste kontrolleras på plats</td>
              </tr>
            </tbody>
          </table>
          {/* Källa: SLU 2026-06-15. MÅSTE VERIFIERAS: vår kameramodell och dess våglängder innan tidig upptäckt får nämnas som tjänst */}
          <p>
            <a href="https://www.slu.se/nyheter/2026/06/upptackt-av-angrepp-i-tidigt-skede--bekraftad-i-test-over-europa/" className="text-forest-600 underline hover:text-forest-800">Forskning från SLU</a> visar att drönare med rätt våglängder kan hitta angrepp innan
            träden får synliga symptom. Resultatet beror på vilka våglängder kameran mäter, så vi
            lovar inte tidig upptäckt.
          </p>

          <h2>Green attack, red attack och grey attack</h2>
          <p>
            Barkborrens angrepp genomgår flera visuellt distinkta faser. Att förstå skillnaden är
            avgörande för att tolka vad man ser i fält och i drönarbilder:
          </p>
          <table className="w-full text-sm border-collapse my-6">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-3 pr-4 text-left font-semibold text-slate-900">Fas</th>
                <th className="py-3 pr-4 text-left font-semibold text-slate-900">Kännetecken</th>
                <th className="py-3 text-left font-semibold text-slate-900">Tidsram</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-700">Green attack</td>
                <td className="py-3 pr-4 text-slate-600">Kronan grön, inga tydliga symptom från marken</td>
                <td className="py-3 text-slate-600">Veckor efter angrepp (varierar)</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-700">Red attack</td>
                <td className="py-3 pr-4 text-slate-600">Kronan gulnar, sedan rodnar</td>
                <td className="py-3 text-slate-600">Längre tid efter angrepp</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-700">Grey attack</td>
                <td className="py-3 pr-4 text-slate-600">Barr faller, grått skelett</td>
                <td className="py-3 text-slate-600">Månader till år</td>
              </tr>
            </tbody>
          </table>

          <h2>Följ förändringen över tid</h2>
          <p>
            Med flera flygningar under samma säsong går det att jämföra kartorna och se var nya
            bruna kronor dyker upp. Underlaget används för att rikta fältkontroll och åtgärder dit
            de behövs. Se <Link href="/kunskap/sasongsguide-skogsinventering" className="text-forest-600 underline hover:text-forest-800">när på året olika inventeringar passar</Link>.
          </p>

          <h2>Rekommenderade flygintervall</h2>
          <p>
            Granbarkborren (<em>Ips
            typographus</em>) svärmar typiskt i maj–juni vid tillräckligt höga temperaturer.
          </p>
          <ul>
            <li>
              <strong>Första flyg</strong> — Några veckor efter primärsvärmning (vanligen
              slutet av maj eller början av juni)
            </li>
            <li>
              <strong>Uppföljningsflyg</strong> — Regelbundet under
              juni–september, med intervall anpassat efter riskbedömning
            </li>
            <li>
              <strong>Riskbestånd</strong> — Prioritera bestånd nära föregående års angrepp,
              vindfällen och solexponerade sydsluttningar
            </li>
            <li>
              <strong>Avslutande flyg</strong> — September–oktober för att dokumentera
              totalt angreppsomfång under säsongen
            </li>
          </ul>

          <h2>Från detektion till åtgärd</h2>
          <p>
            Data från drönarflyg levereras som georefererade kartor med markerade
            riskområden. Dessa kan importeras direkt i GIS-system och används som underlag
            för{' '}
            <Link href="/tjanster/skogsskadeinventering" className="text-forest-600 underline hover:text-forest-800">
              skogsskadeinventering
            </Link>{' '}
            och saneringsplanering. Tjänsten är utformad för denna typ av bevakning av
            granbarkborreangrepp.
          </p>
        </div>
      </article>

      <FAQ items={faqItems} />
      <CTABand ctaHref="/offert" />
    </>
  )
}
