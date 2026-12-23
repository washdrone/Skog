import type { ReactNode } from 'react'
import Link from 'next/link'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import Breadcrumbs from '@/components/Breadcrumbs'
import FAQ from '@/components/FAQ'
import CTABand from '@/components/CTABand'
import RegionLinks, { type RegionKey } from '@/components/RegionLinks'

/**
 * Ram för länssidorna. Ramen hålls medvetet kort: all löptext skrivs per län i
 * respektive page.tsx så att sidorna inte blir kopior av varandra.
 *
 * Skogssiffrorna kommer från SLU, Riksskogstaxeringen (skogsstatistik.slu.se),
 * femårsmedelvärde med mittår 2023, hämtade 2026-12-23:
 * tabell 3.3 (areal, ägare, huggningsklass), 3.19 (virkesförråd), 3.1a (beståndstyp).
 */
export interface LanSidaProps {
  region: RegionKey
  path: string
  name: string
  lead: string
  facts: { value: string; label: string }[]
  faq: { question: string; answer: string }[]
  children: ReactNode
}

export default function LanSida({ region, path, name, lead, facts, faq, children }: LanSidaProps) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Hem', url: '/' },
              { name: 'Platser', url: '/platser' },
              { name, url: path },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faq)) }}
      />

      <Breadcrumbs items={[{ label: 'Platser', href: '/platser' }, { label: name }]} />

      <header className="relative overflow-hidden gradient-hero py-14 sm:py-20">
        <div className="absolute inset-0 bg-grid" />
        <div className="relative container-page max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Skogsinventering i {name}
          </h1>
          <p className="mt-4 mx-auto max-w-2xl text-lg leading-relaxed text-white/70">{lead}</p>
          <Link href="/offert" className="btn-primary mt-8">
            Begär offert
          </Link>
        </div>
      </header>

      <section className="section-padding">
        <div className="container-page max-w-3xl mx-auto">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end rounded-2xl border border-slate-200 bg-white p-4 text-center">
                <dt className="mt-1 text-xs leading-snug text-slate-600">{f.label}</dt>
                <dd className="text-xl font-bold text-forest-700">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-slate-500">
            Källa:{' '}
            <a href="https://skogsstatistik.slu.se/" className="underline hover:text-forest-700">
              SLU, Riksskogstaxeringen
            </a>
            , mittår 2023.
          </p>
          <div className="prose-forest mt-10">{children}</div>
        </div>
      </section>

      <FAQ items={faq} />
      <RegionLinks current={region} />
      <CTABand ctaHref="/offert" />
    </>
  )
}
