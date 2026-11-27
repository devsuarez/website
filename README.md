# devinsuarez.com

A static site (built with Eleventy) with a content editor (Pages CMS), hosted on Cloudflare Pages.

## One-time setup
1. **GitHub:** create a free account and a new repository (private is fine). Upload everything in this folder, including hidden files like `.pages.yml` and `.node-version`.
2. **Cloudflare Pages:** in the Cloudflare dashboard, create a Pages project and connect it to your GitHub repository. Build command: `npm run build`. Output directory: `_site`.
3. **Domain:** in the Pages project, open Custom domains and add devinsuarez.com. Follow Cloudflare's prompts for DNS.
4. **Editor:** go to https://pagescms.org, sign in with GitHub, and add your repository. You will see Writing, Art, and Games.

## Adding things (no code)
Open the editor, choose a section, click New, fill in the form, and save. The site rebuilds in about a minute.

- **Writing:** title, type, date, short description, and the text.
- **Art:** upload an image, add title, medium, and year.
- **Games:** title, description, cover image, and a playable link. Use an itch.io embed link, or put the game build in `src/play/<game-name>/` and use `/play/<game-name>/index.html` as the link. Each file must be under 25 MB on Cloudflare Pages.

## Changing the look
All design lives in `src/index.njk`.
