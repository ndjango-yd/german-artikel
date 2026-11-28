# Aria & Léon – Deutsch lernen (`der`, `die`, `das`) 🇩🇪

An interactive, mobile-friendly German vocabulary & grammatical article learning web app built with **React**, **Vite**, and **Tailwind CSS**.

🔗 **Live App**: [https://german-words-quiz-uauys23aja-ew.a.run.app](https://german-words-quiz-uauys23aja-ew.a.run.app)

## Features
- **100 Duden-Verified German Nouns** across **9 categories** (*Klassenzimmer*, *Büro*, *Früchte*, *Tiere*, *Essen & Trinken*, *Technik & Schule*, *Haushalt & Küche*, *Kleidung & Sport*, *Fahrzeuge*) — every category has 10–15 words.
- **100 Studio Product/Nature Photos** generated from scratch with Gemini (`gemini-3-pro-image`) and verified 100/100 via two-step blind-test AI vision QA (`512×512` JPEGs, zero text/spoilers).
- **Configurable Randomized Quizzes (`10`, `20`, `50`, or `Alle / 100`)**: Uses an unbiased `crypto.getRandomValues` Fisher–Yates shuffle with a smart no-repeat deck so consecutive rounds prioritize unseen words.
- **Family Profiles & Per-Profile Progress**: Separate progress, stars, achievements, and category/length preferences for Léon, Aria, Yves, and Adele (`localStorage`).
- **German Pronunciation (Web Speech API)**: Pre-submit audio hint speaks the German word without giving away the article; post-submit pronunciation and the *Wörterbuch* speak `article + word`.
- **Interactive *Wörterbuch* & *Erfolge***: Flippable study flashcards with search and article/category filters, plus percentage-based badges and proportional marathon bonus stars (`2×` / `5×` / `10×`).
- **Mobile-First Zero-Scroll Quiz UI**: Designed to fit cleanly on iPhone screens (including iPhone 17 Pro Max) without vertical scrolling during active quiz play, with smooth native scrolling on *Wörterbuch*, *Erfolge*, and *Round Summary*.

## Local Development
```bash
npm install
npm run dev
```

## Lint & Production Build
```bash
npm run lint
npm run build
```

## Docker / Google Cloud Run
The repository includes a multi-stage [Dockerfile](Dockerfile) (`node:20-alpine` build → `nginx:alpine` static runtime on `$PORT=8080`).
