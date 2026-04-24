# MomentumOS

MomentumOS is a polished Next.js productivity SaaS starter with:

- a landing page
- a dashboard with KPI cards and a weekly productivity chart
- a drag-and-drop task manager
- local persistence out of the box
- optional Firebase Auth + Firestore sync when real environment variables are configured

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment setup

The project currently falls back to local storage if Firebase keys are missing or placeholder values. To enable Firebase sync, replace the values in `.env` with real `NEXT_PUBLIC_FIREBASE_*` credentials.

## Main routes

- `/` landing page
- `/dashboard` analytics overview
- `/task` task management board
