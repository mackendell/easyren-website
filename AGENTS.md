# Easyren website: guide for agents

Plain HTML, CSS and JavaScript. No build step, no framework, no packages. The files in this repo are the files the server sends.

## Run it

```
python3 -m http.server 8000
```

Open http://localhost:8000. Links start with `/`, so opening a file directly will not work.

## Where things are

| Path | What |
| --- | --- |
| `index.html` | Home, with how it works and case studies |
| `properties/` | List of properties |
| `properties/<slug>/` | One page per property |
| `property-investment-malaysia/` | Investor guide, with inline SVG charts |
| `about/`, `contact/` | Company and contact pages |
| `terms-of-service/`, `privacy-policy/`, `notis-privasi/` | Legal pages. `notis-privasi` is the privacy notice in Malay |
| `css/style.css` | All styles. Colours are variables in `:root` |
| `.htaccess` | 404 page, and redirects from old addresses. Not used by the test copy |
| `js/main.js` | Header, photo viewer, rent estimate form |
| `js/analytics.js` | Tracking. Runs on easyren.com.my only |
| `img/homes/` | Main photo of each property, `<slug>-<width>.webp` |
| `img/properties/<slug>/` | Gallery: `01.jpg` is the photo, `01-small.webp` its 480x360 thumbnail |
| `img/social/` | 1200x630 share pictures |
| `llms.txt` | Plain-text summary of the business for AI agents |

## Text that is repeated

There are no templates, so shared parts are copied into each page. Change every copy together.

| Shared part | Where |
| --- | --- |
| Header, phone menu, footer | Every page |
| Phone `+60 16-329 3899`, email, address | Every page (footer, structured data), `llms.txt` |
| WhatsApp number `60163293899` | Every page |
| Estimate form | Every page except about, 404 and the legal pages |
| Totals (rooms, investors, tenants) | Estimate section, `about/` |
| Property name and summary | Its own page, `properties/`, `index.html`, `llms.txt`, and the previous/next links of its neighbours |

Find every copy first: `grep -rn "text to change" --include='*.html' --include='*.txt' .`

## Add a property

1. Copy an existing `properties/<slug>/` folder and edit the text, title, description, canonical link and structured data.
2. Add its photos: `img/homes/<slug>-{400,480,700,800,1000,1200}.webp`, `img/social/<slug>.jpg` and `img/properties/<slug>/`.
3. Add a card in `properties/index.html`.
4. Fix the previous/next links on the pages beside it.
5. Add it to `sitemap.xml` and `llms.txt`.

## Rules

- No inline CSS: no `style=""` and no `<style>`. Everything goes in `css/style.css`.
- No new libraries or build tools.
- Every image needs `width`, `height` and `alt` (empty `alt` if it is decoration).
- Do not invent numbers, reviews or results. They describe real customers.
- Easyren does not offer renovation services. Do not add them.

## Publishing

Each push to `main` updates the test copy at https://mackendell.github.io/easyren/. The workflow adds the `/easyren` prefix to links and hides the copy from search engines. Do not do either in the source files.
