# Hogar Sabio Confortable

Build a polished, responsive Spanish-language editorial website called "Hogar Eficiente" for readers in Spain. It is a practical content site about saving energy, improving home comfort and solving common household problems without major renovations. Long-term business model: organic search traffic and display advertising (Google AdSense later). Prioritize excellent editorial UX, accessibility, fast loading, technical SEO, and trust. Create the project and preview only; DO NOT publish it publicly, connect paid services, buy a domain, or enable paid infrastructure.

Brand:
- Name: Hogar Eficiente
- Tagline: "Ahorra energía. Vive mejor."
- Editorial voice: clear, trustworthy, practical Spanish from Spain; simple language, no exaggerated promises, no fabricated savings figures or unsupported claims.
- Visual identity: forest green (#244B3C), muted sage (#6E967B), warm off-white (#F4F2EA), white, dark charcoal (#303832). Modern editorial/magazine aesthetic, premium but approachable.
- Typography: highly legible sans-serif, generous spacing, restrained cards, strong hierarchy. Responsive and mobile-first.

Build a complete first version:
1. Homepage with elegant header/wordmark, navigation, hero explaining the site's value, featured article, latest articles grid, category sections, newsletter signup UI (front-end only; clearly no backend integration), and footer.
2. Navigation categories: Ahorro energético; Humedad y ventilación; Aislamiento; Calefacción y climatización; Mejoras del hogar.
3. Category listing pages with filter/tag presentation and article cards.
4. Article detail template with breadcrumb, category, title, standfirst, author "Equipo Hogar Eficiente", publication/update dates, reading time, table of contents, well-formatted sections, related articles, share links, and clearly reserved ad placements that are labelled "Espacio publicitario" and do not display fake ads.
5. About page ("Sobre nosotros"), contact page with honest contact form UI (no fake submission; explain backend/email setup is required), privacy policy, cookie policy and legal notice pages as editable starter drafts with clear placeholders for owner identity/contact details. Do not invent legal entity, address, tax ID, or contact email.
6. Article search UI and accessible mobile navigation.
7. SEO: unique page titles/meta descriptions, semantic headings, canonical URL placeholder, Open Graph metadata, Article structured data where appropriate, Organization/WebSite structured data, robots.txt and sitemap support or clear implementation if framework requires. Use clean readable routes/slugs, internal linking, descriptive alt text. Avoid thin/duplicate content.
8. Write at least 6 genuinely useful, original starter articles in Spanish (Spain):
   - Cómo reducir el consumo eléctrico en casa sin perder comodidad
   - Qué electrodomésticos consumen más electricidad y cómo comprobarlo
   - Cómo evitar la condensación en las ventanas
   - Cómo reducir la humedad en una habitación y cuándo buscar ayuda
   - Cómo aislar una ventana del frío sin hacer obras
   - A qué temperatura poner la calefacción para mantener el confort
Do not invent exact savings, energy prices or regulatory claims. Explain that consumption depends on appliance, use, tariff and dwelling. Include practical checklists and internal links between articles, and sensible safety caveats.

9. Make the homepage feel like a real, finished editorial publication, not a generic SaaS landing page. Use tasteful relevant home/energy imagery; avoid stock-photo overload.

Implementation:
- No paid APIs, no external database required for initial site.
- Use local structured content/data for articles so it can be expanded easily.
- Keep content/design editable through project code.
- Do not claim AdSense approval or insert real ad code. Add clearly marked future ad slots and a concise README/setup note explaining domain, hosting/deployment, analytics, cookie consent and AdSense integration are later steps.
- Ensure all visible links work and no buttons pretend to perform actions.
- Make the site feel complete and coherent, with polished desktop and mobile layouts.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://hogar-sabio-confortable.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/196c61b0-e43b-477f-b7f8-729762c2642a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

<!-- Trigger a production rebuild so Netlify picks up the latest verified fixes. -->
