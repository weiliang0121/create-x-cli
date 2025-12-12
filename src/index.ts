#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';
import { createProject } from './lib/create.js';
import { getTemplates } from './lib/templates.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const program = new Command();

// 读取 package.json 获取版本号
const packageJson = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../package.json'), 'utf-8')
);

program
  .name('create-x-cli')
  .description('CLI tool to create monorepo projects')
  .version(packageJson.version)
  .argument('[project-name]', 'Project name')
  .option('-t, --template <template>', 'Template to use')
  .action(async (projectName, options) => {
    try {
      console.log(chalk.bold.cyan('\n🚀 Welcome to create-x-cli!\n'));

      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'projectName',
          message: 'What is your project name?',
          default: projectName || 'my-monorepo',
          when: !projectName,
          validate: (input: string) => {
            if (!input) {
              return 'Project name is required';
            }
            if (!/^[a-z0-9-_]+$/i.test(input)) {
              return 'Project name can only contain letters, numbers, hyphens and underscores';
            }
            return true;
          },
        },
        {
          type: 'list',
          name: 'template',
          message: 'Which template would you like to use?',
          choices: getTemplates(),
          when: !options.template,
        },
      ]);

      const finalProjectName = projectName || answers.projectName;
      const finalTemplate = options.template || answers.template;

      // 确认信息
      console.log(chalk.cyan('\n📋 Project Configuration:'));
      console.log(chalk.gray(`  Name: ${finalProjectName}`));
      console.log(chalk.gray(`  Template: ${finalTemplate}`));
      console.log();

      const spinner = ora('Creating project...').start();

      await createProject({
        projectName: finalProjectName,
        template: finalTemplate,
        targetDir: path.join(process.cwd(), finalProjectName),
      });

      spinner.succeed(chalk.green('Project created successfully!'));

      console.log(chalk.bold.green('\n✨ Done! Next steps:\n'));
      console.log(chalk.cyan(`  cd ${finalProjectName}`));
      console.log(chalk.cyan('  pnpm install'));
      console.log(chalk.cyan('  pnpm dev'));
      console.log();
    } catch (error) {
      console.error(chalk.red('\n❌ Error:'), error);
      process.exit(1);
    }
  });

program.parse();
