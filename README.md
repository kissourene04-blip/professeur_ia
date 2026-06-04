# professeur_ia

Frontend mobile app (Expo + React Native + TypeScript) for the Professeur IA project.

Quick start

1. Install dependencies

```bash
npm install
```

2. Start Expo

```bash
npx expo start
```

3. Start Expo for web

```bash
npm run web
```

Open the web app in your browser at:

```text
http://localhost:19006/
```

Notes

- API base URL is configured in `src/constants/config.ts` (default: `http://localhost:8000`).
- For auth, tokens are stored in `AsyncStorage` under the key `authToken`.
- The repository contains scaffolding for navigation, screens, components, services, and a simple SQLite local DB.

Contributing

Create PRs into `main` and follow coding conventions. Tests are not yet implemented.
