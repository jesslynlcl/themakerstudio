# The Maker Studio — website refresh

A simplified, one-page portfolio direction for The Maker Studio. The public website is served from `site/`.

## Deploy
This repository is connected to the existing Cloudflare Worker `themakerstudio`. The root `wrangler.toml` declares a static-assets-only Worker and serves the `site/` directory. Cloudflare's deploy command should be `npx wrangler deploy`; there is no build command.

## Important preview notes
- All project and studio photos are temporary remote image placeholders from Unsplash. Replace them with approved portfolio photographs before launch.
- The preview has `noindex,nofollow` and a disallow-all `robots.txt`. Update both when the final domain is connected and the site is ready for search indexing.
- Update the canonical URL and sitemap to the final domain before launch.
- The contact action currently uses email and WhatsApp links. It does not collect or store form submissions.
- Legacy files (`projects.html`, `services.html`, `about.html`, `contact.html`) redirect to the corresponding section on the new one-page site.

## Design direction
- Minimal navigation: Projects, Services, About, Contact.
- Warm neutral canvas, strong typography, restrained rules and a high-contrast black footer.
- Services are separated into Design & Art and Production & Experiences.
