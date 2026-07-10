# Edimond Morara Portfolio

This portfolio is a static website built with HTML, CSS, and JavaScript. It includes hosting-ready features such as:

- SEO metadata and Open Graph tags
- PWA support with `manifest.json` and `service-worker.js`
- Contact form integration using a static form API endpoint
- `robots.txt`, `sitemap.xml`, and `favicon.svg`
- Responsive, accessible profile layout

## Hosting

### GitHub Pages
1. Push the repository to GitHub.
2. In repository Settings → Pages, set the source to `main` branch and `/ (root)`.
3. Visit the provided GitHub Pages URL.

### Netlify
1. Drag the repository folder into the Netlify dashboard or connect the GitHub repo.
2. Set the publish directory to `/`.
3. Deploy the site.

## Contact Form Setup

1. Register at [Formspree](https://formspree.io) or a similar static form service.
2. Create a form and copy the endpoint URL.
3. Open `contact.html` and replace the placeholder `data-form-endpoint="https://formspree.io/f/yourFormId"` with your actual endpoint.

## Customization

- Replace `https://yourdomain.com/` in the meta tags with your real site URL.
- Update text, project details, and image files as needed.

## Files

- `index.html`, `about.html`, `skills.html`, `contact.html`, `certificate.html`, `404.html`
- `style.css`
- `script.js`
- `manifest.json`
- `service-worker.js`
- `robots.txt`
- `sitemap.xml`
- `favicon.svg`

## Notes

- Service Worker caching improves load speed on repeat visits.
- If you host on GitHub Pages, `404.html` will show when a path is not found.
