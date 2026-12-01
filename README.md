# sandalanka — 3D portfolio

A Next.js portfolio with a playable 3D keyboard: every keycap is a skill. Hover or click a key, or press the matching letter (Q, W, E, R…) on your own keyboard.

Design inspired by [Naresh Khatri's 3D portfolio](https://github.com/Naresh-Khatri/3d-portfolio) (MIT).

## Stack
Next.js 16 · React 19 · TypeScript · Tailwind CSS · React Three Fiber / Three.js · Motion · Lenis

## Run
```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Make it yours
| File | What to change |
|---|---|
| `src/data/config.ts` | Name, tagline, email, résumé link, social links |
| `src/data/skills.ts` | Keycaps: label, abbreviation, colours, description, icon |
| `src/data/experience.ts` | Work history |
| `src/data/projects.ts` | Projects (add `image: "/projects/x.png"` for real screenshots) |

The keyboard lays out 6 keys per row (`COLS` in `src/components/keyboard/keyboard-scene.tsx`); rows grow with the number of skills.
The contact form opens the visitor's mail app (`mailto:`), so no backend or API key is needed.
