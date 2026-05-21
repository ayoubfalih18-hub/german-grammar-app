# DeutschTube

YouTube-styled web app for practicing German reading, with TTS audio,
vocabulary and comprehension exercises at A1–B2 levels.

Inspired by [Lingua.com](https://lingua.com/german/reading/),
[DW Top-Thema](https://learngerman.dw.com/en/top-thema/s-55695830) and
[Nachrichtenleicht](https://www.nachrichtenleicht.de/). All reading lessons on
this site are **original**; the [Resources page](src/pages/ResourcesPage.tsx)
links out to other free German-learning sites.

## Stack

- Vite + React 19 + TypeScript
- React Router 7
- Web Speech API (`SpeechSynthesis`) for audio — no backend required
- `localStorage` for progress tracking

## Run locally

```bash
cd web
npm install
npm run dev
```

Then open <http://127.0.0.1:5173/>.

## Scripts

- `npm run dev` — start the dev server.
- `npm run build` — type-check and produce a production build in `dist/`.
- `npm run lint` — run ESLint on the project.
- `npm run preview` — serve the production build locally.

## Project structure

```
src/
├── App.tsx              # router setup
├── main.tsx             # React entry
├── index.css            # YouTube-inspired design tokens + global styles
├── types.ts             # CEFR levels, Lesson, Exercise, Resource types
├── data/
│   ├── lessons.ts       # original A1–B2 reading lessons
│   └── resources.ts     # curated external German-learning links
├── lib/
│   ├── tts.ts           # browser SpeechSynthesis wrapper
│   ├── progress.ts      # localStorage progress tracking
│   └── format.ts        # duration, word count, stable shuffle
├── components/
│   ├── Layout.tsx           # top bar + sidebar shell
│   ├── Icons.tsx            # inline SVG icons
│   ├── LessonCard.tsx       # video-thumbnail-style lesson card
│   ├── AudioPlayer.tsx      # play / pause / speed / sentence-by-sentence
│   └── ExerciseRunner.tsx   # MCQ / true-false / fill-in-blank quiz
└── pages/
    ├── HomePage.tsx     # lesson grid with level chips + search
    ├── LessonPage.tsx   # "watch page": player + text + vocab + exercises
    ├── ResourcesPage.tsx
    └── AboutPage.tsx
```

## Notes on audio

Audio is generated live in the browser via the Web Speech API
(`SpeechSynthesis`). Voice quality depends on the German voices your browser
ships — Chrome and Edge typically have a "Google Deutsch" voice that sounds
quite natural. If you don't hear any audio, your browser may not have a German
voice installed.
