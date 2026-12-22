import { randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { z } from 'zod'

export const runtime = 'nodejs'

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().regex(/^[0-9]{10}$/),
  location: z.string().trim().min(2).max(160),
  propertyType: z.enum(['residential', 'commercial', 'industrial', 'institutional', 'other']),
  customerType: z.enum(['homeowner', 'contractor', 'architect', 'builder', 'industrial']),
  requirement: z.string().trim().min(10).max(1500),
  consent: z.literal(true),
  website: z.string().max(100).optional(),
})

// Best-effort abuse control. For multi-instance Vercel production, add shared
// rate limiting (e.g. Vercel Firewall rules) before promoting.
const attempts = new Map<string, { count: number; until: number }>()
function rateLimited(ip: string): boolean {
  const now = Date.now()
  if (attempts.size > 2000) {
    for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key)
  }
  const entry = attempts.get(ip)
  if (!entry || entry.until <= now) {
    attempts.set(ip, { count: 1, until: now + 10 * 60_000 })
    return false
  }
  entry.count += 1
  return entry.count > 5
}

function reply(data: Record<string, unknown>, status: number) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-vercel-forwarded-for') || 'unknown'
  if (rateLimited(ip)) return reply({ ok: false, error: 'TOO_MANY_REQUESTS' }, 429)

  let raw: string
  try { raw = await request.text() } catch { return reply({ ok: false, error: 'INVALID_REQUEST' }, 400) }
  if (raw.length > 6000) return reply({ ok: false, error: 'PAYLOAD_TOO_LARGE' }, 413)

  let parsed: unknown
  try { parsed = JSON.parse(raw) } catch { return reply({ ok: false, error: 'INVALID_JSON' }, 400) }
  const validated = leadSchema.safeParse(parsed)
  if (!validated.success) return reply({ ok: false, error: 'INVALID_LEAD' }, 400)

  // Invisible honeypot to discard obvious automated submissions. Never store it.
  if (validated.data.website) return reply({ ok: true }, 200)

  const erpUrl = process.env.ERP_WEBSITE_LEAD_URL
  const sharedSecret = process.env.ERP_WEBSITE_LEAD_SECRET
  if (!erpUrl || !sharedSecret || sharedSecret.length < 32) {
    return reply({ ok: false, error: 'LEAD_SERVICE_NOT_CONFIGURED' }, 503)
  }

  const { name, phone, location, propertyType, customerType, requirement } = validated.data
  const requestId = randomUUID()
  try {
    const upstream = await fetch(erpUrl, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-bharat-website-secret': sharedSecret,
      },
      body: JSON.stringify({ requestId, name, phone, location, propertyType, customerType, requirement }),
      cache: 'no-store',
      signal: AbortSignal.timeout(12_000),
    })
    if (!upstream.ok) return reply({ ok: false, error: 'LEAD_SERVICE_UNAVAILABLE' }, 503)
    const result = (await upstream.json()) as { ok?: boolean; leadId?: string }
    if (!result.ok || result.leadId !== requestId) return reply({ ok: false, error: 'LEAD_SERVICE_UNAVAILABLE' }, 503)
    return reply({ ok: true, leadId: requestId }, 201)
  } catch {
    // Do not expose ERP internal URLs, errors or credentials.
    return reply({ ok: false, error: 'LEAD_SERVICE_UNAVAILABLE' }, 503)
  }
}
