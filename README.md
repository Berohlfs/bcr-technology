# BCR Technology

Public website for **BCR TECHNOLOGY LTDA ME**, a Brazilian software company founded in 2024 by Bernardo Cruz Rohlfs.

This repository exists to give the company a simple, verifiable public presence — one place where the legal name, CNPJ, location, and contact information live together, published as a static site.

Built with plain HTML, CSS, and JavaScript. There is no build step.

## Structure

| Path | Purpose |
|---|---|
| `index.html` | Home page, in English and Portuguese |
| `apps/index.html` | List of apps, in English and Portuguese |
| `<app>/privacy/index.html` | Privacy policy of each app, in English |
| `styles.css` | Styles for every page |
| `logo.svg` | The "bcr" letters of the wordmark; "technology" is set in text beside it |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | The "b" in white on pine, for browser tabs and home screens |
| `fonts/` | Familjen Grotesk and its licence (SIL OFL) |
| `script.js` | Language switch and footer year |
| `vercel.json` | URL format and redirects |

Bilingual text is written twice, once with `data-lang="en"` and once with `data-lang="pt"`. The `lang` attribute on `<html>` decides which one is shown.

Links and assets use paths from the site root, without a trailing slash (`/apps`, `/styles.css`).

## Run locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The rules in `vercel.json` only apply on Vercel.

## Add an app

1. Copy an existing policy page to `<app>/privacy/index.html`.
2. Update its title, description, canonical URL and text. The header and footer are repeated in every page.
3. Add the app to the list in `apps/index.html`, in both languages.

[bcr.tec.br](https://bcr.tec.br)

## Contact

bernardo@bcr.tec.br
