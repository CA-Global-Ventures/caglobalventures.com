# CA Global Ventures — independent deployment

This branch builds the independently hosted website from CA_Global_Ventures_Cloudflare.zip, which contains all source code, local images, public pages, the admin dashboard and the Worker API. The original source tree and other branches are preserved.

Cloudflare Workers Free configuration:
- Production branch: cloudflare-independent
- Worker name: ca-global-ventures
- Root directory: repository root
- Build command: npm run build
- Deploy command: npx wrangler deploy
- Node 22.12+ or later
- D1 binding DB: automatically provisioned from wrangler.jsonc
- Add ADMIN_PASSWORD as a Cloudflare encrypted secret (unique 24+ character private passphrase). Do not commit credentials.
- No charge for hosting within Cloudflare Free plan limits; custom domains may incur registration charges.

Your public site uses the Workers URL. Visit /admin for password-protected editing of main text, partners, gallery, documents and viewing enquiry records. Operational data starts empty; old Emergent data requires separate migration. New contact and quote enquiries are stored in D1 and send a notification to the verified business Gmail using the ENQUIRY_EMAIL binding. Newsletter subscriptions are stored only. The sending domain must be onboarded in Cloudflare Email Service and info.caglobalventures@gmail.com must be verified; if sending fails the enquiry remains in the admin dashboard. Previously stored enquiries are not emailed retroactively.

To make source-code changes, extract the archive, edit the contents, run npm ci / npm run build within frontend, then re-zip the folder and replace the archive in this branch. Normal website edits are performed directly in /admin. The root worker-email.mjs entry point wraps the archived Worker and delivers enquiry notifications after successful submissions; preserve it and the send_email binding when making changes.
Cloudflare production deployment initiated.
