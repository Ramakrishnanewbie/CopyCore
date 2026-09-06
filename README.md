# CopyCore

An AI SaaS for managing video production workflows.

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Clerk](https://img.shields.io/badge/Clerk-6C47FF?logo=clerk&logoColor=white)](https://clerk.com/)
[![Status](https://img.shields.io/badge/status-early_scaffold-F59E0B)](https://github.com/rk-chavali/CopyCore)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E.svg)](LICENSE)

> **Status: early scaffold.** Authentication is wired and nothing else is built
> yet. Read this as a project skeleton, not a working product.

## What exists today

| Piece | State |
|-------|-------|
| Next.js 16 App Router + React 19 | Scaffolded |
| Clerk authentication | `ClerkProvider` wired via `components/Clientwrapper.tsx` |
| Tailwind + ESLint | Configured |
| UI | Placeholder page only |
| Billing, entitlements, video features | Not started |

## Planned

Stripe for billing and Schematic for feature entitlements, neither installed yet.

## Run it

```bash
cd copycore
npm install
npm run dev
```

Clerk needs keys before the app will boot. Create `.env.local`:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
```

Then open http://localhost:3000.

## Layout

The Next.js app lives in the `copycore/` subdirectory, not the repository root.

## License

MIT, see [LICENSE](LICENSE).
