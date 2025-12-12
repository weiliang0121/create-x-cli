# create-x-cli

一个用于创建 monorepo 项目的 CLI 脚手架工具，类似于 create-react-app。

## 特性

✨ **交互式命令行** - 通过友好的交互式界面创建项目  
📦 **多模板支持** - 内置多种 monorepo 模板可选  
🚀 **开箱即用** - 包含完整的工具链配置  
🎨 **最佳实践** - 遵循现代化的开发规范  
🔒 **版本锁定** - 所有依赖使用固定版本，确保构建一致性

## 快速开始

### 安装

```bash
npm install -g create-x-cli
# 或
pnpm add -g create-x-cli
```

### 创建项目

```bash
create-x-cli my-monorepo
```

或者直接使用 npx（无需安装）：

```bash
npx create-x-cli my-monorepo
```

### 交互式创建

```bash
create-x-cli
```

然后按照提示选择模板和配置项目。

## 可用模板

### 1. Turbo Monorepo (推荐)

完整的 monorepo 解决方案，包含：
- 📦 **pnpm** - 快速、节省磁盘空间的包管理器
- 🏎️ **Turbo** - 高性能构建系统
- 📝 **Changesets** - 版本和变更日志管理
- 🎨 **ESLint + Prettier** - 代码质量和格式化
- 🐶 **Husky + lint-staged** - Git hooks
- ⚡ **Vite + React** - 示例 Web 应用

```bash
create-x-cli my-app --template turbo-monorepo
```

### 2. Basic Monorepo

基础的 monorepo 设置：
- 📦 **pnpm workspaces** - 工作区管理
- 🎨 **ESLint + Prettier** - 基础代码规范

```bash
create-x-cli my-app --template basic-monorepo
```

## 命令行选项

```bash
create-x-cli [project-name] [options]
```

### 选项

- `-t, --template <template>` - 指定要使用的模板
- `-V, --version` - 显示版本号
- `-h, --help` - 显示帮助信息

### 示例

```bash
# 交互式创建
create-x-cli

# 指定项目名称
create-x-cli my-monorepo

# 指定项目名称和模板
create-x-cli my-monorepo --template turbo-monorepo
```

## 项目结构

使用 Turbo Monorepo 模板创建的项目结构：

```
my-monorepo/
├── apps/
│   └── web/                 # React + Vite 应用
│       ├── src/
│       ├── package.json
│       └── vite.config.ts
├── packages/
│   ├── ui/                  # 共享 UI 组件库
│   │   ├── src/
│   │   └── package.json
│   └── config/              # 共享配置
│       └── package.json
├── .changeset/              # Changesets 配置
├── .husky/                  # Git hooks
├── turbo.json               # Turbo 配置
├── package.json             # 根 package.json
└── pnpm-workspace.yaml      # pnpm 工作区配置
```

## 开发

### 本地开发此 CLI 工具

```bash
# 克隆仓库
git clone <your-repo-url>
cd create-x-cli

# 安装依赖
pnpm install

# 构建
pnpm build

# 测试
pnpm dev my-test-project
```

### 添加新模板

1. 在 `templates/` 目录下创建新模板文件夹
2. 在 [src/lib/templates.ts](src/lib/templates.ts) 中注册新模板
3. 添加模板配置和文件

## 技术栈

- **TypeScript** - 类型安全
- **Commander** - 命令行参数解析
- **Inquirer** - 交互式命令行
- **Chalk** - 终端颜色输出
- **Ora** - 终端加载动画
- **fs-extra** - 文件系统操作增强

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！

## 相关链接

- [Turbo](https://turbo.build/)
- [pnpm](https://pnpm.io/)
- [Changesets](https://github.com/changesets/changesets)
- [create-react-app](https://create-react-app.dev/)
