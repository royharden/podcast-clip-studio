# Podcast Clip Studio

Podcast Clip Studio helps a podcast creator turn an episode into candidate short clips. Its React interface accepts MP3, M4A, and WAV files up to 25 MB, or a bundled transcript demo. The studio presents a timestamped transcript, waveform, suggested clips, chapters, captions, and individual clip pages.

For example, choose the demo episode to send its bundled transcript through the same processing stages as an upload. The app scores segments, ranks clip candidates in TypeScript, generates titles and captions, and saves the result for the studio view. The demo uses mock scoring and writing; it still needs the configured Supabase backend and deployed functions described below.

## How it works

1. Audio uploads go to Supabase Storage; the `transcribe` Edge Function transcribes audio and merges transcript segments.
2. The `jev-score` function scores segments for hooks, context, type, and risk. The client ranks candidates and selects clips with spacing and duration rules.
3. The `writer` function supplies titles, captions, and chapters. Episodes, segments, clips, and chapters are stored in Supabase and shown in the studio and `/clip/:id` pages.

The demo supplies transcript data and uses mock function paths. Actual uploads require configured provider credentials and incur provider usage. Clip selection is a suggestion: review the content and context before sharing.

## Local setup

The frontend is a Vite, React, and TypeScript app. Install dependencies and start it with:

```bash
npm ci
npm run dev
```

Provide `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to the frontend through your local Vite environment. Configure a Supabase project with the migrations in `supabase/migrations` and deploy the `transcribe`, `jev-score`, and `writer` functions in `supabase/functions`. The functions need their Supabase server configuration; live processing also uses server-side `OPENAI_API_KEY` and `TYPESAFE_API_KEY` as applicable. Keep server secrets out of the browser and repository.

The app has no standalone local database fallback in this version. Without a configured backend and functions, even the bundled demo cannot complete its persistence flow. The repository includes mock function paths, but this does not establish that a particular deployment is configured or working.

## Checks

```bash
npm run build
npm run typecheck
npm run lint
```

These commands check the frontend build, TypeScript, and lint rules. They do not verify provider calls, deployed functions, storage permissions, or database persistence. No automated test script is defined in this version.
