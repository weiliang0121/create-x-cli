import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import type { CreateOptions } from '../types.js';
import { getTemplateConfig } from './templates.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function createProject(options: CreateOptions) {
  const { projectName, template, targetDir } = options;

  // 检查目标目录是否已存在
  if (fs.existsSync(targetDir)) {
    throw new Error(`Directory ${projectName} already exists`);
  }

  // 创建项目目录
  fs.mkdirpSync(targetDir);

  // 复制模板文件
  const templateDir = path.join(__dirname, '../../templates', template);
  if (!fs.existsSync(templateDir)) {
    throw new Error(`Template "${template}" not found`);
  }
  
  fs.copySync(templateDir, targetDir);

  // 处理模板变量（替换 {{projectName}} 等）
  await processTemplateFiles(targetDir, { projectName });

  return true;
}

async function processTemplateFiles(targetDir: string, vars: Record<string, string>) {
  const files = fs.readdirSync(targetDir, { recursive: true }) as string[];

  for (const file of files) {
    const filePath = path.join(targetDir, file);
    if (fs.statSync(filePath).isFile()) {
      let content = fs.readFileSync(filePath, 'utf-8');
      
      // 替换模板变量
      Object.entries(vars).forEach(([key, value]) => {
        content = content.replace(new RegExp(`{{${key}}}`, 'g'), value);
      });
      
      // 移除模板文件中的 @ts-nocheck 注释（仅在生成的项目中移除）
      content = content.replace(/^\/\/ @ts-nocheck\n/gm, '');
      
      fs.writeFileSync(filePath, content);
    }
  }
}
