# Templates Directory

此目录包含项目模板文件，这些文件**不应该被 TypeScript 检查**。

## 重要说明

- ⚠️ 模板文件中的代码在 CLI 项目中不会运行
- ⚠️ 模板文件的依赖（如 React）不会安装在 CLI 项目中
- ✅ 这些文件只在生成的项目中使用
- ✅ TypeScript 检查已通过 tsconfig.json 排除

## 编辑模板文件

如果编辑器显示类型错误（如找不到 React），这是正常的。
这些错误只存在于 CLI 项目中，在生成的项目中会正常工作。

## 测试模板

要测试模板代码是否正确，请：

```bash
# 1. 生成测试项目
pnpm dev test-project

# 2. 进入测试项目
cd test-project

# 3. 安装依赖
pnpm install

# 4. 运行类型检查
pnpm lint
```
