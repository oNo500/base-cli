# base-cli

交互式 CLI 启动模版，展示如何用 **Citty** + **@clack/prompts** + **TypeScript** + **tsdown** 构建现代 Node.js CLI 工具。

## 技术栈

| 工具 | 用途 |
|------|------|
| [citty](https://github.com/unjs/citty) | 命令解析、子命令注册、`--help` 生成 |
| [@clack/prompts](https://github.com/bombshell-dev/clack) | 交互式 prompt（text / select / confirm / spinner）|
| [tsdown](https://github.com/sxzz/tsdown) | TypeScript 打包，注入 shebang，输出 ESM |

## 目录结构

```
src/
├── index.ts              # 根命令入口，注册子命令
├── commands/
│   ├── init.ts           # init 子命令：完整交互流程示例
│   └── add.ts            # add 子命令：positional 参数 + prompt fallback
└── utils/
    └── prompt.ts         # handleCancel 守卫（统一 Ctrl+C 处理）
```

## 快速开始

```bash
pnpm install
pnpm build

# 查看帮助
node dist/index.mjs --help
node dist/index.mjs init --help
```

## 使用示例

### `init` — 初始化新项目

```bash
# 交互式：依次询问项目名、模版类型、是否安装依赖
node dist/index.mjs init

# CI 友好：通过参数跳过名称输入
node dist/index.mjs init --name my-app
```

### `add` — 添加插件

```bash
# 交互式：列出可用插件供选择
node dist/index.mjs add

# 直接指定插件，跳过 select prompt
node dist/index.mjs add eslint
```

## 关键设计

**双轨输入（args + prompt fallback）**
CLI 参数优先，未提供时进入交互式 prompt，兼顾 CI 自动化和本地开发体验。

**`handleCancel` 守卫**
统一处理用户 Ctrl+C 取消，消除每个 prompt 的样板代码。

**shebang 由 tsdown banner 注入**
产物 `dist/index.mjs` 直接可执行，无需额外 wrapper 脚本。

**NodeNext 模块解析**
导入路径使用 `.js` 扩展名，TypeScript 编译时正确映射到 `.ts` 源文件。

## 开发

```bash
pnpm dev      # 直接运行 src/index.ts（tsx，无需构建）
pnpm build    # 生产构建，输出 dist/index.mjs
```
