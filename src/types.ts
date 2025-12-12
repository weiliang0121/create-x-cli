export interface Template {
  name: string;
  value: string;
  description: string;
}

export interface CreateOptions {
  projectName: string;
  template: string;
  targetDir: string;
}

export interface TemplateConfig {
  name: string;
  description: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  scripts?: Record<string, string>;
  packageManager?: string;
}
