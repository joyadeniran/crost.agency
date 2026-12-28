# Crost for Agencies

The crost.agency site: a paid pilot where an agency brings one client brief and gets three creative routes and a concept pack. Built on the Crost Handoff design tokens (`public/brand/tokens.css`).

- `public/` is the static site (from The Shortlist, Sites edition 1), served as is. No build step.
- `api/enquiry.js` takes the pilot enquiry form and forwards it to a HubSpot form. Set `HUBSPOT_PORTAL_ID` and `HUBSPOT_FORM_ID` in the Vercel project to switch it on. Until then the form says it didn't send and points to joy@crosthq.com.
- The HubSpot form needs these fields: First name, Last name, Email, Company name, Job title, Phone number, Message.

The previous Next.js site is in the history of `main`.
