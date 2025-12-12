# {{projectName}}

A modern monorepo setup powered by:
- 📦 [pnpm](https://pnpm.io/) - Fast, disk space efficient package manager
- 🏎️ [Turbo](https://turbo.build/) - High-performance build system
- 📝 [Changesets](https://github.com/changesets/changesets) - Version and changelog management
- 🎨 [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) - Code quality and formatting
- 🐶 [Husky](https://typicode.github.io/husky/) + [lint-staged](https://github.com/okonet/lint-staged) - Git hooks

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

### Lint

```bash
pnpm lint
```

### Format

```bash
pnpm format
```

## Project Structure

```
.
├── apps/                # Applications
│   └── web/            # Example web app
├── packages/           # Shared packages
│   ├── ui/            # Shared UI components
│   └── config/        # Shared configurations
├── turbo.json         # Turbo configuration
└── package.json       # Root package.json
```

## Workspaces

This monorepo uses pnpm workspaces. All packages are located in:
- `apps/*` - Applications
- `packages/*` - Shared packages

## Versioning

This project uses [Changesets](https://github.com/changesets/changesets) for version management.

### Creating a changeset

```bash
pnpm changeset
```

### Versioning packages

```bash
pnpm version
```

### Publishing

```bash
pnpm release
```

## Git Hooks

- **pre-commit**: Runs lint-staged to lint and format staged files
- **commit-msg**: Validates commit messages using commitlint

## Contributing

1. Create a new branch
2. Make your changes
3. Run `pnpm changeset` to create a changeset
4. Commit your changes (following conventional commits)
5. Create a pull request
