import { NextResponse } from 'next/server'
import { redeliverLead } from '@/lib/mailer'
import { authorized, storedMail } from '@/lib/omsand'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request: Request) {
  if (!authorized(request.headers.get('x-omsand'))) return NextResponse.json({ ok: false }, { status: 401 })
  const mail = storedMail(await request.json().catch(() => null))
  if (!mail) return NextResponse.json({ ok: false }, { status: 400 })
  const { id, ...rest } = mail
  const ok = await redeliverLead(id, { ...rest, siteName: 'TimberDrone', to: 'info@timberdrone.se', data: {}, resendFrom: 'TimberDrone Formulär <formular@timberdrone.se>' })
  return NextResponse.json({ ok }, { status: ok ? 200 : 502 })
}
