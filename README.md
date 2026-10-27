# SOULDATE — One-page website

A responsive, static brand landing page designed for GitHub Pages. No framework, build process, or package installation is required.

## Files

- `index.html` — page content and SEO metadata
- `styles.css` — layout, typography, responsive styles, colors
- `script.js` — mobile navigation and dynamic copyright year
- `favicon.svg` — browser tab icon
- `robots.txt` — crawler guidance
- `sitemap.xml` — basic sitemap for the custom domain

## Preview locally

Open `index.html` in a modern browser. The Google Fonts will load when online; fallback fonts are included.

## Publish with GitHub Pages

1. Create a **public** GitHub repository.
2. Upload all files in this folder to the repository root (not a nested folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Wait for GitHub Pages to publish the site. Open the URL shown in the Pages settings.

## Connect `souldate.io`

1. In **Settings → Pages → Custom domain**, enter `souldate.io` and save.
2. At your domain registrar's DNS settings, configure the records recommended by the current GitHub Pages custom-domain documentation. For a root domain, GitHub currently documents A/AAAA records; for `www`, use a CNAME pointing to your GitHub Pages hostname.
3. Keep any MX records and other records used for email. Do not delete existing records unless you understand what they do.
4. Wait for DNS propagation. Return to Pages and enable **Enforce HTTPS** when available.
5. Consider adding `www.souldate.io` as a redirect or configuring it as an additional hostname according to your preferred canonical domain and GitHub's current instructions.

Official guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Before launch

- Check the page on mobile and desktop.
- Confirm the final brand copy and claims are accurate.
- Add a real contact method or waitlist only when you have a working destination/service.
- If you add analytics, tracking, forms, or embedded third-party services, review privacy and consent requirements.
- Check social sharing previews and replace the Open Graph metadata if needed.

## Editing

- Change the copy in `index.html`.
- Change the color variables at the top of `styles.css` under `:root`.
- After editing locally, upload the changed files to GitHub and commit the changes. GitHub Pages will redeploy automatically.
