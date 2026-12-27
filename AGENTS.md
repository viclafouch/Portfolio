# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Portfolio of Victor de la Fouchardiere, senior front-end developer. Static site built with Next.js 16 (App Router, Cache Components) in TypeScript, and deployed on Vercel. Uses SCSS modules for styling, FontAwesome for icons, and Vercel Web Analytics, which sets no cookie, to count the visits.

The source lives in `src/`: routes in `src/app`, each with its own SCSS module, and `~/` points at `src/`. Every page is prerendered. The blog reads dev.to through `src/utils/devto.ts`, and refreshes in the background once its copy is a second old.

A new page goes into `PAGES` in `src/constants/site.ts`, which feeds the menu and the sitemap.

The site is in **English** only. Hosted on **Vercel**.

## Commands

```bash
pnpm build             # Production build (runs the type check first)
pnpm dev               # Start dev server
pnpm typecheck         # Route types of Next.js, then tsrs (TypeScript in Rust)
pnpm lint              # Lint with oxlint
pnpm lint:fix          # Auto-fix lint issues + format with oxfmt
pnpm format            # Format with oxfmt
pnpm format:check      # Check formatting (CI)
```

The `typescript` package stays because Next.js refuses to start without it. Nothing else runs it.

**Never start the dev server (`pnpm dev`)** — this is always done by the user.

## Post-Task Checklist — MANDATORY, NO EXCEPTIONS

**After EVERY task that writes or modifies code, execute ALL steps IN ORDER before reporting completion to the user.**

1. Run `pnpm lint:fix`
2. **Run `/simplify` only for significant features or multi-file changes.** Skip for small fixes (one-liner, single class change, minor tweaks). `/simplify` runs three parallel review agents (reuse, quality, efficiency) and fixes issues automatically.

**A task is NOT complete until these steps are done.** Never say "done" or summarize changes before finishing the checklist.
