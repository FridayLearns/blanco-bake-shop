# 🥐 Blanco Bake Shop — Local Setup Guide

A premium, multi-page artisan bakery website built with **Next.js 16**, **React 19**,
**TypeScript**, **Tailwind CSS 4**, **shadcn/ui**, **Framer Motion**, and **Prisma**.

This bundle contains the **complete source code** and everything you need to run
the website on your own computer — no internet-required services, no API keys,
no cloud accounts. Just install Node.js, run two commands, and the site is live
in your browser.

---

## 📦 What's Inside

```
blanco-bake-shop/
├── src/                    ← All React/TypeScript source code
│   ├── app/                ← Next.js App Router pages & API routes
│   ├── components/         ← UI components (navbar, hero, footer, etc.)
│   ├── lib/                ← State stores, data, utilities
│   └── hooks/              ← Custom React hooks
├── public/                 ← Images, logo, product photos (all bundled)
├── prisma/                 ← Database schema (SQLite)
├── package.json            ← Dependencies & scripts
├── next.config.ts          ← Next.js configuration
├── tailwind.config.ts      ← Tailwind theme (gold/cream/brown palette)
├── tsconfig.json           ← TypeScript config
├── .env                    ← Database URL (SQLite, local file)
└── README.md               ← You are here
```

---

## ✅ Prerequisites (install once)

You only need **one** of these runtimes. Pick whichever you prefer.

### Option A — Node.js (recommended for most users)

1. Go to <https://nodejs.org>
2. Download the **LTS version** (v20 or newer).
3. Run the installer — accept all defaults.
4. Verify by opening a terminal and typing:
   ```bash
   node --version    # should print v20.x or higher
   npm --version     # should print 10.x or higher
   ```

### Option B — Bun (faster, optional)

1. Go to <https://bun.sh>
2. Follow the one-line install for your OS.
3. Verify:
   ```bash
   bun --version
   ```

---

## 🚀 Quick Start (3 commands)

Open a terminal **inside the unzipped `blanco-bake-shop` folder** and run:

```bash
# 1. Install all dependencies (first time only — takes ~2 minutes)
npm install

# 2. Initialize the local SQLite database
npm run db:push

# 3. Start the dev server
npm run dev
```

Then open your browser to **<http://localhost:3000>** 🎉

> Using Bun instead? Replace `npm install` with `bun install` and `npm run dev` with `bun run dev`.

---

## 🪟 Platform-Specific Notes

### Windows

- Use **PowerShell** or **Command Prompt** as Administrator (only for the install step, to avoid permission prompts).
- If you see `"'next' is not recognized"` after install, run `npx next dev` instead of `npm run dev` the first time.
- If `npm install` fails with `EPERM` errors, delete the `node_modules` folder and the `package-lock.json`, then retry.

### macOS

- Open **Terminal** (Cmd + Space → type "Terminal").
- If `node` is not found after install, restart your terminal so the PATH refreshes.
- If you get `EACCES` permission errors, do **not** use `sudo`. Instead fix npm prefix:
  ```bash
  mkdir ~/.npm-global
  npm config set prefix '~/.npm-global'
  echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
  source ~/.zshrc
  ```

### Linux

- Use your distro's package manager or the NodeSource PPA (recommended over apt's old version):
  ```bash
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt install -y nodejs
  ```
- If `sharp` (image optimizer) fails to install on ARM, run `npm install --include=optional sharp`.

---

## 🌐 How to View the Site

Once `npm run dev` is running, you'll see something like:

```
▲ Next.js 16.1.1
- Local:        http://localhost:3000
- Network:      http://192.168.1.42:3000
✓ Ready in 1.2s
```

- **On the same computer**: open <http://localhost:3000>
- **On another device on your Wi-Fi** (phone, tablet): use the Network URL above
- Press **Ctrl + C** in the terminal to stop the server

---

## 📜 Available Scripts

Run these from the project root with `npm run <script>` (or `bun run <script>`):

| Script             | What it does                                                          |
| ------------------ | -------------------------------------------------------------------- |
| `dev`              | Start the dev server with hot-reload at <http://localhost:3000>      |
| `build`            | Create an optimized production build in `.next/`                    |
| `start`            | Run the production build (run `build` first)                         |
| `lint`             | Check code quality with ESLint                                       |
| `db:push`          | Create / update the SQLite database from `prisma/schema.prisma`     |
| `db:generate`      | Regenerate the Prisma Client (after schema changes)                 |
| `db:reset`         | Drop & recreate the database (⚠️ destructive)                       |

---

## 🏗️ Production Build (optional)

For a faster, smaller, production-ready version:

```bash
npm run build
npm start
```

Then visit <http://localhost:3000>.

---

## 🧠 How the Site Is Organized

This is a **single-page app** with hash-based routing:

| URL hash            | Page              |
| ------------------- | ----------------- |
| `/#/` (or `/`)      | 🏠 Home           |
| `/#/shop`           | 🛒 Shop           |
| `/#/product?id=...` | 🎂 Product detail |
| `/#/story`          | 📖 Our Story      |
| `/#/custom`         | 🎨 Custom Cake    |
| `/#/journal`        | 📰 Journal        |
| `/#/classes`        | 👩‍🍳 Baking Classes |
| `/#/contact`        | ✉️ Contact        |

All navigation happens client-side — no full page reloads.

---

## 🛠️ Common Issues & Fixes

**`Error: Cannot find module 'next'`**
→ You haven't installed dependencies. Run `npm install` first.

**Port 3000 is already in use**
→ Either stop the other process, or start on a different port: `npx next dev -p 3001`

**`prisma: command not found` after install**
→ Run `npx prisma db push` instead, or reinstall: `npm install prisma --save-dev`

**Images not loading / broken image icons**
→ Make sure you're running from the project root (where `package.json` lives), not from a subfolder.

**Changes not showing up**
→ Hard-refresh the browser: **Ctrl + Shift + R** (Win/Linux) or **Cmd + Shift + R** (Mac).

**White blank screen**
→ Check the terminal where `npm run dev` is running for errors. Most commonly it's a missing dependency — re-run `npm install`.

---

## 🎨 Customizing the Bakery

- **Products, categories & reviews**: edit `src/lib/data/products.ts`
- **Journal articles**: edit `src/lib/data/journal.ts`
- **Baking classes**: edit `src/lib/data/classes.ts`
- **Brand name, phone, address**: edit `src/lib/data/site.ts`
- **Home page sections**: edit `src/lib/data/home.ts`
- **Colors & theme**: edit `src/app/globals.css` (look for the `:root` block)
- **Logo**: edit `src/components/blanco/logo.tsx` or replace `public/logo.svg`

After editing, just save the file — the dev server auto-reloads.

---

## 📤 Sharing With Friends / Deploying Online

Once you're happy with the site, you can deploy it for free to:

- **Vercel** (recommended, made by the Next.js team): <https://vercel.com>
  - Push the folder to a GitHub repo, then import on Vercel.
  - Vercel auto-detects Next.js — zero config needed.
- **Netlify**: <https://netlify.com> (use the Next.js plugin)
- **Your own server**: run `npm run build` then `npm start` behind nginx/caddy

---

## 📞 Brand Information

- **Name**: Blanco Bake Shop
- **Location**: Wah Cantt
- **Specialties**: Breads, cakes, croissants, buns, rusks, biscuits, jams
- **Custom cakes & event catering available**

---

## 📄 License

This source code is provided to you for personal/commercial use of the Blanco Bake
Shop brand. The shadcn/ui components are MIT-licensed. Next.js, React, Tailwind,
and all other dependencies retain their original licenses.

Enjoy baking! 🥖✨
