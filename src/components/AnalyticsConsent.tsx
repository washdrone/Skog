'use client'

import { useState, useEffect } from 'react'
import { events } from '@/lib/analytics'

const id = process.env.NEXT_PUBLIC_GA_ID || 'G-D0DFLHDVJM'
const key = 'timberdrone-analytics-v1'
type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  [k: `ga-disable-${string}`]: boolean
}

function applyChoice(allowed: boolean) {
  if (!id) return
  const w = window as unknown as AnalyticsWindow
  w[('ga-disable-' + id) as `ga-disable-${string}`] = !allowed
  const settings = { analytics_storage: allowed ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }
  if (w.gtag) w.gtag('consent', 'update', settings)
  if (!allowed) {
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0].trim()
      if (name !== '_ga' && !name.startsWith('_ga_')) continue
      for (const domain of ['', location.hostname, location.hostname.replace(/^www\./, '')]) {
        document.cookie = name + '=; Max-Age=0; Path=/' + (domain ? '; Domain=' + domain : '')
      }
    }
    return
  }
  if (w.gtag) return
  w.dataLayer = w.dataLayer || []
  w.gtag = function () { w.dataLayer?.push(arguments) }
  w.gtag('consent', 'default', settings)
  w.gtag('js', new Date())
  w.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const tag = document.createElement('script')
  tag.async = true
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)
  document.head.appendChild(tag)
}

export function GoogleAnalytics() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!id) return
    let choice = null
    try { choice = localStorage.getItem(key) } catch { /* session only */ }
    if (choice === 'yes') applyChoice(true)
    else if (choice !== 'no') setOpen(true)
  }, [])
  // E-post är enda kontaktvägen utöver formuläret. En lyssnare fångar alla mailto-länkar.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('a[href^="mailto:"]')) events.clickEmail()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  if (!id) return null
  function choose(ok: boolean) {
    try { localStorage.setItem(key, ok ? 'yes' : 'no') } catch { /* session only */ }
    setOpen(false)
    applyChoice(ok)
  }
  return <div style={{ textAlign: 'center', background: 'white', color: '#15263a', padding: 8 }}>
    <button type="button" className="underline p-2 text-sm" onClick={() => setOpen(true)}>Cookieinställningar</button>
    {open && <section role="dialog" aria-label="Val för webbanalys" style={{position:'fixed', zIndex:9999, bottom:12, left:12, right:12, maxWidth:480, maxHeight:'70vh', overflow:'auto', background:'white', border:'1px solid #cbd5e1', borderRadius:14, padding:18, boxShadow:'0 4px 24px #0002'}}>
      <p className="text-sm">Vill du tillåta cookies från Google Analytics för att mäta besök och förfrågningar? Formuläret fungerar även om du avstår. Du kan ändra ditt val längst ned på sidan.</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <button type="button" className="rounded border px-4 py-2" onClick={() => choose(false)}>Avstå</button>
        <button type="button" className="rounded border px-4 py-2" onClick={() => choose(true)}>Tillåt analys</button>
      </div>
    </section>}
  </div>
}
