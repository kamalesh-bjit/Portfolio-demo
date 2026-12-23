# Kamalesh, UI/UX Designer

Portfolio website built from my Figma design. Plain HTML, CSS and JavaScript, with no build step.

## Run it

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Edit it

| What | Where |
| --- | --- |
| Email, booking and social links | `LINKS` at the top of `js/main.js` |
| Contact form delivery | `form` in `LINKS`: paste a free [Formspree](https://formspree.io) form URL to get messages by email. Left empty, the form opens the visitor's email app addressed to `email` |
| Text, jobs, projects, prices, reviews | `index.html` |
| All Works page (every case study, with filters) | `works.html`: one `<article class="card">` per project; the comment above the cards explains the fields |
| Case study pages | `case-darc-dmp.html` is a finished example. For a new one, copy `case-study-template.html`; its top comment lists the steps |
| Colors, type and layout | `css/style.css` (colors are at the top, in `:root`) |
| Embedded fonts and hero ring artwork | `css/fonts.css` |
| Images and icons | `assets/` |

## Put it online with GitHub Pages

In the repository, open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
