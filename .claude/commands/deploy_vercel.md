Deploy this full-stack project to Vercel by following these steps:

## Step 1 — Check Vercel CLI

Run `vercel --version` to check if the CLI is installed. If not, run `npm install -g vercel` and then `vercel login` to authenticate.

## Step 2 — Warn about SQLite limitation

Inform the user that **SQLite (`better-sqlite3`) will NOT persist data on Vercel** because Vercel's serverless functions use an ephemeral filesystem. Each cold start creates a fresh `treasure.db`. For a production deployment with persistent scores, the user should migrate to a hosted database (e.g., Vercel Postgres, PlanetScale, Turso). Ask the user if they want to proceed anyway (scores will reset on each cold start) or if they'd like to migrate the database first.

## Step 3 — Create `vercel.json`

Check if `vercel.json` exists. If not, create it at the project root:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/index.ts",
      "use": "@vercel/node"
    },
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server/index.ts"
    },
    {
      "src": "/(.*)",
      "dest": "/build/$1"
    }
  ]
}
```

## Step 4 — Update `server/index.ts` for serverless

Read `server/index.ts`. The file must export the Express `app` for Vercel's serverless runtime. Check if it already has `module.exports = app` or `export default app` at the bottom. If it only has `app.listen(...)`, add the export after the listen call (keep listen for local dev):

```ts
// For Vercel serverless
export default app;
```

## Step 5 — Set environment variables on Vercel

Run `vercel env add JWT_SECRET` and prompt the user to enter their JWT secret value. Alternatively, instruct the user to go to the Vercel dashboard → Project Settings → Environment Variables and add `JWT_SECRET`.

## Step 6 — Update `package.json` build script

Check that the `build` script in `package.json` only builds the frontend (Vite). It should be `"build": "vite build"`. Do NOT include the server build here — Vercel handles TypeScript server files via `@vercel/node` automatically.

## Step 7 — Deploy

Run `vercel` (preview deployment) or `vercel --prod` (production deployment) from the project root. Stream the output and report the deployment URL when complete.

## Step 8 — Verify

After deployment, test the live URL by opening it in the browser. Check that:
- The game loads correctly
- Auth (signup/signin) works
- Score saving works (keeping in mind the SQLite caveat from Step 2)
