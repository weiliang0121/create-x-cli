# {{projectName}}

A basic monorepo setup using pnpm workspaces.

## Getting Started

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

### Build

```bash
pnpm build
```

## Project Structure

```
.
├── apps/          # Applications
├── packages/      # Shared packages
└── package.json   # Root package.json
```

## Workspaces

This monorepo uses pnpm workspaces. All packages are located in:
- `apps/*` - Applications
- `packages/*` - Shared packages
