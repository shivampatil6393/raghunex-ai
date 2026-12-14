# Raghunex AI
Standalone static website inspired by the founder's portfolio at commit ee8c218d1b8a393c5d8ae6bca5bd6f2fbc651e0e. No build step or dependencies. Original portfolio stays untouched.

## Preview
Open `index.html` or run `python -m http.server 8000` in this folder and open http://localhost:8000.

## Publish free using GitHub Pages
1. Create a new public GitHub repository named `raghunex-ai` under `shivampatil6393`.
2. Upload the contents of this directory (not the enclosing folder) to `main`.
3. In Settings > Pages, select Deploy from a branch, `main`, `/ (root)`, then save.
4. After deployment, verify the actual site URL. The included SEO URLs assume `https://shivampatil6393.github.io/raghunex-ai/`. If you choose another URL, update every occurrence of the assumed URL in `index.html`, `sitemap.xml`, and `robots.txt` before submission. For a project Pages site, the domain-wide robots.txt is served from the root portfolio site, not this subdirectory; update that root file separately only if needed.
5. Add the deployed URL-prefix property in Google Search Console, verify ownership using its provided method, submit the sitemap and request indexing for the homepage. Add a reciprocal link from the founder portfolio to the startup site.

## Contact
The form prepares a mailto draft using the public founder email in the supplied portfolio source. It does not send from a server or store submissions. Replace with a verified company email and hosted form endpoint if desired.

## Content
The brand is described as an early-stage initiative rather than an incorporated business. Project illustrations are original schematic mockups, not actual screenshots. Founder panel uses initials until an approved portrait is available. No fake testimonials, clients, funding, or registrations. The website is a static HTML/CSS/JS implementation of the reference design language, not a direct copy of the React code. Google Fonts are optional; local fallback fonts are included. Google indexing and ranking are not guaranteed.

## Mobile update
Responsive navigation up to 900px, narrow-screen layout, 44px touch targets, keyboard-friendly form fields, reduced mobile effects, and scrollable project dialogs. Local preview: `python -m http.server 5500 --bind 127.0.0.1` in this directory.
