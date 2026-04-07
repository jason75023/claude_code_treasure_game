Deploy the frontend of this project to GitHub Pages at https://jason75023.github.io/claude_code_treasure_game/ by following these steps:

## Important limitation

GitHub Pages only serves **static files** — the Express backend will NOT run there. This means auth (signup/signin) and score saving will not work on GitHub Pages. Only the game UI itself will be playable. Inform the user of this before proceeding.

## Step 1 — Check prerequisites

Run these checks in parallel:
- `git --version` to confirm git is installed
- `node --version` to confirm Node is available
- Check if `gh-pages` is installed: run `npx gh-pages --version 2>&1`

If `gh-pages` is not installed, install it: `npm install --save-dev gh-pages`

## Step 2 — Initialize git repository if needed

Check if `.git` directory exists by running `git status 2>&1`.

If the project is NOT a git repo:
1. Run `git init`
2. Run `git add .`
3. Run `git commit -m "Initial commit"`
4. Add the GitHub remote: `git remote add origin https://github.com/jason75023/claude_code_treasure_game.git`

If it IS already a git repo, check if the remote `origin` is set with `git remote -v`. If not set, add it:
`git remote add origin https://github.com/jason75023/claude_code_treasure_game.git`

## Step 3 — Build with the correct base path

GitHub Pages serves the site under `/claude_code_treasure_game/`, so Vite must know the base path or assets (JS, CSS, images) will 404.

Run the build with the base flag — do NOT permanently modify `vite.config.ts`:
```bash
npx vite build --base=/claude_code_treasure_game/
```

The output goes to the `build/` directory (as configured in `vite.config.ts`).

## Step 4 — Deploy to gh-pages branch

Run:
```bash
npx gh-pages -d build -b gh-pages
```

This pushes the contents of `build/` to the `gh-pages` branch on the `origin` remote. GitHub Pages must be configured to serve from this branch (see Step 5).

If the push fails due to authentication, instruct the user to run the deploy command themselves in their terminal: `! npx gh-pages -d build -b gh-pages`

## Step 5 — Enable GitHub Pages (first-time setup)

If this is the first deployment, remind the user to:
1. Go to https://github.com/jason75023/claude_code_treasure_game/settings/pages
2. Under **Source**, select **Deploy from a branch**
3. Set branch to `gh-pages`, folder to `/ (root)`
4. Click **Save**

GitHub Pages will then be live at: **https://jason75023.github.io/claude_code_treasure_game/**

## Step 6 — Verify

After deployment (allow ~1–2 minutes for GitHub to publish):
- The game should load at https://jason75023.github.io/claude_code_treasure_game/
- Chest images, audio, and animations should all work
- Auth/score features will not function (static-only limitation)

Report the live URL to the user when done.
