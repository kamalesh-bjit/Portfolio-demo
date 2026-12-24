# Kamalesh, UI/UX Designer

Portfolio website built from my Figma design, with React and Vite.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer. In this folder:

```
npm install      # once
npm run dev      # opens a local site that updates as you edit
```

`npm run build` makes the finished site in `dist/`; `npm run preview` shows that build.

## Pages

| Address | Page |
| --- | --- |
| `/` | Homepage |
| `/works` | All Works, with filters |
| `/works/darc-dmp` | DARC DMP case study |
| `/works/template` | Empty case study to copy |

## Edit it

| What | Where |
| --- | --- |
| Email, booking and social links | `LINKS` in `src/config.js` |
| Contact form delivery | `form` in `LINKS`: paste a free [Formspree](https://formspree.io) form URL to get messages by email. Left empty, the form opens the visitor's email app addressed to `email` |
| Homepage text: stats, jobs, tools, services, prices, reviews | `src/data/home.js` |
| Projects on All Works and the homepage | `src/data/works.js`; its top comment explains the fields |
| Case studies | One file each in `src/data/cases/`. Every file there becomes a page at `/works/<file name>`. For a new one, copy `template.js`; its top comment lists the steps |
| Layout and behaviour | `src/pages/` (one file per page) and `src/components/` |
| Colors, type and layout | `src/styles/style.css` (colors are at the top, in `:root`) |
| Embedded fonts and hero ring artwork | `src/styles/fonts.css` |
| Images and icons | `public/assets/` |

## Put it online with GitHub Pages

The site needs a build step, so GitHub builds it for you on every push to `main` (`.github/workflows/deploy.yml`).

1. In the repository, open Settings, then Pages.
2. Under "Build and deployment", set Source to **GitHub Actions**.
3. Push to `main`. The Actions tab shows the build; the site is live a minute later.

The site expects to live at `https://<user>.github.io/Portfolio-demo/`. If the repository is renamed or you use your own domain, change `BASE` in `vite.config.js`.
