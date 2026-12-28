{
  const form = document.getElementById('enquiry')
  const status = document.getElementById('enquiryStatus')
  const say = (text, bad) => { status.textContent = text; status.classList.toggle('error', !!bad) }
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    data.consent = form.elements.consent.checked
    const missing = [['name', 'your name'], ['email', 'your work email'], ['agency', 'your agency'], ['brief', 'the brief']]
      .filter(([k]) => !String(data[k] || '').trim()).map(([, t]) => t)
    if (missing.length) return say('Please add ' + (missing.length > 1 ? missing.slice(0, -1).join(', ') + ' and ' + missing[missing.length - 1] : missing[0]) + '.', true)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return say('Please check your work email.', true)
    if (!data.consent) return say('Please tick the box so we can reply to you.', true)
    const button = form.querySelector('button[type=submit]')
    button.disabled = true
    say('Sending…')
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      say('Thanks. We’ll email you to agree scope, timing and the fee.')
    } catch (err) {
      say('That didn’t send. Please try again, or email joy@crosthq.com.', true)
    } finally {
      button.disabled = false
    }
  })
}
