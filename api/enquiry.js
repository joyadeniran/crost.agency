// Crost for Agencies pilot enquiry.
// Forwards a validated enquiry to a HubSpot form (Forms API v3, no secret needed).
// Set HUBSPOT_PORTAL_ID and HUBSPOT_FORM_ID in the Vercel project to switch it on.
const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max)

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }) }
  const b = typeof req.body === 'string' ? safeParse(req.body) : (req.body || {})
  if (clean(b.website, 200)) return res.status(200).json({ ok: true }) // bot trap
  const name = clean(b.name, 120), email = clean(b.email, 160), agency = clean(b.agency, 120), brief = clean(b.brief, 2000)
  if (!name || !agency || !brief || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || b.consent !== true) {
    return res.status(400).json({ ok: false, error: 'invalid' })
  }
  const portal = process.env.HUBSPOT_PORTAL_ID, formId = process.env.HUBSPOT_FORM_ID
  if (!portal || !formId) return res.status(503).json({ ok: false, error: 'not_connected' })

  const [first, ...rest] = name.split(/\s+/)
  const message = [
    'Crost for Agencies pilot enquiry',
    'Client type: ' + (clean(b.client, 160) || 'not given'),
    'First review: ' + (clean(b.review, 20) || 'not given'),
    'Final call: ' + (clean(b.decider, 160) || 'not given'),
    '',
    'Brief:',
    brief
  ].join('\n')
  const fields = [
    ['firstname', first], ['lastname', rest.join(' ')], ['email', email], ['company', agency],
    ['jobtitle', clean(b.role, 120)], ['phone', clean(b.phone, 40)], ['message', message]
  ].filter(([, v]) => v).map(([name, value]) => ({ objectTypeId: '0-1', name, value }))

  try {
    const r = await fetch('https://api.hsforms.com/submissions/v3/integration/submit/' + encodeURIComponent(portal) + '/' + encodeURIComponent(formId), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields, context: { pageUri: 'https://crost.agency/#pilot', pageName: 'Crost for Agencies' } })
    })
    if (!r.ok) { console.error('hubspot', r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ ok: false }) }
    return res.status(200).json({ ok: true })
  } catch (e) {
    console.error('hubspot', e && e.message)
    return res.status(502).json({ ok: false })
  }
}

function safeParse (s) { try { return JSON.parse(s) } catch { return {} } }
