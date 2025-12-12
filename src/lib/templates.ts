import type { Template } from '../types.js';

export function getTemplates(): Template[] {
  return [
    {
      name: 'Turbo Monorepo (pnpm + Turbo + Changesets)',
      value: 'turbo-monorepo',
      description: 'Full-featured monorepo with Turbo, Changesets, ESLint, Prettier, and Husky',
    },
    {
      name: 'Basic Monorepo (pnpm workspaces)',
      value: 'basic-monorepo',
      description: 'Simple monorepo setup with pnpm workspaces',
    },
    // 后续可以添加更多模板
  ];
}

export function getTemplateConfig(template: string) {
  const configs: Record<string, any> = {
    'turbo-monorepo': {
      name: 'Turbo Monorepo',
      description: 'A full-featured monorepo with Turbo, Changesets, and more',
      packageManager: 'pnpm',
    },
    'basic-monorepo': {
      name: 'Basic Monorepo',
      description: 'A simple monorepo setup',
      packageManager: 'pnpm',
    },
  };

  return configs[template] || configs['turbo-monorepo'];
}
