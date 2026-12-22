# anshulwagh.vercel.app: portfolio

My PM portfolio, built with React (Vite), Motion and Lenis. Every project card opens an animated explainer of what I built.

## Editing content
Most text lives in one file: `src/data/projects.js`
- `PROJECTS`: the nine builds (name, problem, what I did, result, tags and the four explainer captions)
- `EXPERIENCE`, `TICKER`, `CONTACT`

Each project's animation is in `src/components/explainer/scenes/`.

## Deploy
Vercel builds the site on every push to `main` (`vercel.json` sets the Vite framework, `npm run build`, output `dist`). Nothing needs to be installed locally.

## Credits
- Copy and design review: [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0)
- Scroll motion (sliding titles, circle reveal, rising domes) inspired by edenred.com; built from scratch with Motion
- Fonts: Jost, Archivo and JetBrains Mono (SIL Open Font License), via Fontsource
