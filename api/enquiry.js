// Crost for Agencies pilot enquiry.
// Saves a validated enquiry to the "Crost for Agencies Enquiries" Google Sheet
// through its Apps Script web app. Set SHEET_WEBHOOK_URL in the Vercel project.
const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max)

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }) }
  const b = typeof req.body === 'string' ? safeParse(req.body) : (req.body || {})
  if (clean(b.website, 200)) return res.status(200).json({ ok: true }) // bot trap
  const entry = {
    name: clean(b.name, 120), email: clean(b.email, 160), agency: clean(b.agency, 120),
    role: clean(b.role, 120), phone: clean(b.phone, 40), client: clean(b.client, 160),
    brief: clean(b.brief, 2000), review: clean(b.review, 20), decider: clean(b.decider, 160),
    source: 'crost.agency'
  }
  if (!entry.name || !entry.agency || !entry.brief || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email) || b.consent !== true) {
    return res.status(400).json({ ok: false, error: 'invalid' })
  }
  const hook = process.env.SHEET_WEBHOOK_URL
  if (!hook || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(hook)) {
    return res.status(503).json({ ok: false, error: 'not_connected' })
  }
  try {
    const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(entry), redirect: 'follow' })
    const out = await r.json().catch(() => ({}))
    if (!r.ok || !out.ok) { console.error('sheet', r.status); return res.status(502).json({ ok: false }) }
    return res.status(200).json({ ok: true })
  } catch (e) {
    console.error('sheet', e && e.message)
    return res.status(502).json({ ok: false })
  }
}

function safeParse (s) { try { return JSON.parse(s) } catch { return {} } }
