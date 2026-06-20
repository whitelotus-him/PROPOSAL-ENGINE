# Proposal Engine

Monorepo for the Proposal Engine platform.

![CI](https://github.com/whitelotus-him/PROPOSAL-ENGINE/actions/workflows/ci.yml/badge.svg)

## Structure

| Path | Description |
|------|-------------|
| `apps/web` | Frontend (Vite + React) |
| `apps/api` | Node/TypeScript API |
| `packages/schema` | Shared Zod schemas |
| `services/render` | Gotenberg + measurement render service (Docker) |

## Development

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
```

## Requirements

- Node.js >= 20
- pnpm 9
