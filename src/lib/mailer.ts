import nodemailer from 'nodemailer'

/**
 * Formulärmejl via sajtens egen brevlåda (SMTP).
 *
 * Ordning: 1) förfrågan sparas, 2) mejlet skickas, 3) resultatet noteras.
 * Misslyckas mejlet finns förfrågan kvar i lagringen, och larmet säger till.
 * Går det inte att ansluta görs ett nytt försök, och därefter provas Resend om nyckeln finns kvar.
 * Loggarna får aldrig innehålla kundens uppgifter.
 */
export interface Lead {
  /** Tekniskt avsändarnamn, t.ex. sajtens namn. */
  siteName: string
  to: string
  replyTo?: string
  subject: string
  html: string
  text: string
  /** Formulärets fält, sparas som reserv. */
  data: Record<string, unknown>
  /** Avsändaradress för reservkanalen Resend. */
  resendFrom: string
}

export interface LeadResult {
  /** True när förfrågan har mejlats eller sparats, alltså inte är förlorad. */
  ok: boolean
  mailed: boolean
  saved: boolean
}

const env = (name: string) => process.env[name]?.trim() || undefined

async function store(fn: string, args: Record<string, unknown>): Promise<boolean> {
  // Ett omförsök: lagringen är det som gör att en förfrågan inte kan försvinna.
  for (let attempt = 0; attempt < 2; attempt++) if (await storeOnce(fn, args)) return true
  return false
}

async function storeOnce(fn: string, args: Record<string, unknown>): Promise<boolean> {
  const url = env('LEAD_STORE_URL'), apikey = env('LEAD_STORE_APIKEY'), key = env('LEAD_STORE_KEY')
  if (!url || !apikey || !key) return false
  try {
    const res = await fetch(`${url}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey },
      body: JSON.stringify({ p_nyckel: key, ...args }),
      signal: AbortSignal.timeout(5000),
    })
    if (res.ok && (await res.json()) === true) return true
    console.error('Lead store rejected', { status: res.status })
  } catch {
    console.error('Lead store unavailable')
  }
  return false
}

async function sendSmtp(lead: Lead, user: string, pass: string): Promise<void> {
  const port = Number(env('SMTP_PORT') || 587)
  const secure = port === 465
  await nodemailer.createTransport({
    host: env('SMTP_HOST'), port, secure,
    requireTLS: !secure, // lösenord och kunduppgifter får aldrig gå i klartext
    auth: { user, pass },
    connectionTimeout: 7000, greetingTimeout: 7000, socketTimeout: 10000,
  }).sendMail({
    from: { name: lead.siteName, address: user },
    to: lead.to, replyTo: lead.replyTo,
    subject: lead.subject, html: lead.html, text: lead.text,
  })
}

async function sendResend(lead: Lead, key: string): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST', signal: AbortSignal.timeout(10000),
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ from: lead.resendFrom, to: [lead.to], reply_to: lead.replyTo, subject: lead.subject, html: lead.html, text: lead.text }),
  })
  if (!res.ok) throw Object.assign(new Error('Resend'), { code: `HTTP_${res.status}` })
}

/** Bara felkoden, aldrig serverns svarstext: den kan innehålla adresser. */
const errorCode = (err: unknown) => String((err as { code?: unknown })?.code ?? 'UNKNOWN').slice(0, 40)

/** Provar SMTP två gånger och därefter Resend, om nyckeln finns. */
async function send(lead: Lead): Promise<{ mailed: boolean; error: string }> {
  const host = env('SMTP_HOST'), user = env('SMTP_USER'), pass = env('SMTP_PASS'), resend = env('RESEND_API_KEY')
  let error = 'NOT_CONFIGURED'
  if (host && user && pass) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try { await sendSmtp(lead, user, pass); return { mailed: true, error } }
      catch (err) { error = errorCode(err); if (error === 'EAUTH') break }
    }
  }
  if (resend) {
    try { await sendResend(lead, resend); return { mailed: true, error } }
    catch (err) { error = `${error}/${errorCode(err)}`.slice(0, 80) }
  }
  return { mailed: false, error }
}

const setStatus = (id: string, mailed: boolean, error: string) =>
  store('sajt_forfragan_status', { p_id: id, p_mejlad: mailed, p_fel: mailed ? null : error })

export async function deliverLead(lead: Lead): Promise<LeadResult> {
  const id = crypto.randomUUID()
  const saved = await store('sajt_forfragan_spara', { p_id: id, p_uppgifter: { amne: lead.subject, ...lead.data } })
  const { mailed, error } = await send(lead)
  if (!mailed) console.error('Lead delivery failed', { code: error, saved })
  if (saved) await setStatus(id, mailed, error)
  return { ok: mailed || saved, mailed, saved }
}

/** Skickar en förfrågan som redan är sparad. */
export async function redeliverLead(id: string, lead: Lead): Promise<boolean> {
  const { mailed, error } = await send(lead)
  if (!mailed) console.error('Lead redelivery failed', { code: error })
  await setStatus(id, mailed, error)
  return mailed
}
