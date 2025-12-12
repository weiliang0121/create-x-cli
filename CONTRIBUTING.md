# Contributing to create-x-cli

感谢你考虑为 create-x-cli 做贡献！

## 开发流程

1. Fork 这个仓库
2. 创建你的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交你的更改 (`git commit -m 'feat: add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启一个 Pull Request

## 本地开发

```bash
# 安装依赖
pnpm install

# 构建项目
pnpm build

# 测试 CLI
pnpm dev my-test-project
```

## 添加新模板

1. 在 `templates/` 目录创建新的模板文件夹
2. 添加所有必要的配置文件
3. 在 `src/lib/templates.ts` 中注册模板
4. 更新 README.md 文档

## 提交规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` 修复 bug
- `docs:` 文档更新
- `style:` 代码格式化
- `refactor:` 重构
- `test:` 测试相关
- `chore:` 构建或辅助工具变动

## 代码规范

- 使用 TypeScript
- 遵循 ESLint 和 Prettier 配置
- 添加适当的注释
- 保持代码简洁清晰
