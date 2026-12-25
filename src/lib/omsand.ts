import { createHash, timingSafeEqual } from 'node:crypto'

/**
 * Omsändning: lagringen skickar tillbaka en sparad förfrågan som aldrig blev mejlad.
 * Avsändaren bevisar sig med kontrollsumman av sajtens egen nyckel. Sajten kan
 * fortfarande bara skriva till lagringen, aldrig läsa.
 */
export function authorized(given: string | null): boolean {
  const key = process.env.LEAD_STORE_KEY?.trim()
  if (!key || !given) return false
  const expected = Buffer.from(createHash('sha256').update(key).digest('hex'))
  const actual = Buffer.from(given)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export interface StoredMail { id: string; subject: string; replyTo?: string; html: string; text: string }

export function storedMail(raw: unknown): StoredMail | null {
  const b = raw as { id?: unknown; skapad?: unknown; uppgifter?: unknown } | null
  if (!b || typeof b.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(b.id)) return null
  if (!b.uppgifter || typeof b.uppgifter !== 'object' || Array.isArray(b.uppgifter)) return null
  const { amne, ...data } = b.uppgifter as Record<string, unknown>
  const rows = Object.entries(data)
    .map(([k, v]) => [k, Array.isArray(v) ? v.join(', ') : String(v ?? '')] as const)
    .filter(([, v]) => v)
  const email = rows.find(([k]) => ['epost', 'e-post', 'email'].includes(k.toLowerCase()))?.[1]
  const date = new Date(String(b.skapad ?? ''))
  const when = Number.isNaN(date.getTime()) ? '' : date.toLocaleString('sv-SE', { timeZone: 'Europe/Stockholm' })
  const note = `Förfrågan kom in ${when} men kunde inte mejlas då. Den har sparats och skickas nu automatiskt.`.replace('  ', ' ')
  return {
    id: b.id,
    subject: String(amne ?? 'Ny förfrågan').replace(/[\r\n]+/g, ' ').slice(0, 250),
    replyTo: email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined,
    text: [note, '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n'),
    html: `<p>${esc(note)}</p><table>${rows.map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600;vertical-align:top">${esc(k)}</td><td style="padding:6px 12px">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`,
  }
}
