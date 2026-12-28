# Crost for Agencies

The crost.agency site: a paid pilot where an agency brings one client brief and gets three creative routes and a concept pack. Built on the Crost Handoff design tokens (`public/brand/tokens.css`).

- `public/` is the static site (from The Shortlist, Sites edition 1), served as is. No build step.
- `api/enquiry.js` takes the pilot enquiry form and saves it to the "Crost for Agencies Enquiries" Google Sheet through the sheet's Apps Script web app. Set `SHEET_WEBHOOK_URL` in the Vercel project to switch it on. Until then the form says it didn't send and points to joy@crosthq.com.

The previous Next.js site is in the history of `main`.
