<picture>
    <source srcset="./.github/logo-dark.png" media="(prefers-color-scheme: light)">
    <source srcset="./.github/logo-white.png" media="(prefers-color-scheme: dark)">
    <img src="./.github/logo-dark.png" alt="logo">
</picture>

<p align="center">
  <a href="README.md">English</a> | <a href="README-zh.md">简体中文</a> 
</p>

<p align="center">
为开发人员和 IT 从业人员打造的实用工具箱。 <a href="https://tools.devmanapp.com">立即体验！</a>
</p>

## 功能特性与路线图

请查看 [Issues](https://github.com/westhack/devmanapp-tools/issues) 以了解有哪些功能已被列入开发计划。

有新工具的想法？欢迎提交 [功能请求 (Feature request)](https://github.com/westhack/devmanapp-tools/issues/new/choose)！

## 私有化部署 (Self host)

适用于你家庭实验室 (Homelab) 的私有化部署方案：

**通过 Docker Hub 部署：**

```sh
docker run -d --name it-tools --restart unless-stopped -p 8080:80 corentinth/it-tools:latest

```

**通过 GitHub Packages 部署：**

```sh
docker run -d --name it-tools --restart unless-stopped -p 8080:80 ghcr.io/corentinth/it-tools:latest

```

**其他部署方案：**

* [Cloudron](https://www.cloudron.io/store/tech.ittools.cloudron.html)
* [Tipi](https://www.runtipi.io/docs/apps-available)
* [Unraid](https://unraid.net/community/apps?q=it-tools)

## 参与贡献

### 推荐的 IDE 设置

推荐使用 [VSCode](https://code.visualstudio.com/) 并安装以下扩展：

* [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (并禁用 Vetur)
* [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).
* [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
* [i18n Ally](https://marketplace.visualstudio.com/items?itemName=lokalise.i18n-ally)

同时建议配置以下设置 (Settings)：

```json
{
  "editor.formatOnSave": false,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "i18n-ally.localesPaths": ["locales", "src/tools/*/locales"],
  "i18n-ally.keystyle": "nested"
}

```

### TypeScript 对 `.vue` 导入的类型支持

默认情况下，TypeScript 无法处理 `.vue` 导入的类型信息，因此我们使用 `vue-tsc` 代替 `tsc` CLI 进行类型检查。在编辑器中，我们需要使用 [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) 来让 TypeScript 语言服务识别 `.vue` 类型。

如果觉得独立的 TypeScript 插件速度不够快，Volar 还实现了一种性能更好的 [接管模式 (Take Over Mode)](https://github.com/johnsoncodehk/volar/discussions/471#discussioncomment-1361669)。你可以通过以下步骤开启：

1. 禁用内置的 TypeScript 扩展：
1. 在 VSCode 的命令面板中运行 `Extensions: Show Built-in Extensions`（显示内置扩展）。
2. 找到 `TypeScript and JavaScript Language Features`，右键选择 `Disable (Workspace)`（禁用工作区）。


2. 在命令面板中运行 `Developer: Reload Window`（开发人员: 重新加载窗口）来重启 VSCode。

### 项目初始化

```sh
pnpm install

```

### 编译并启动开发环境（热重载）

```sh
pnpm dev

```

### 生产环境类型检查、编译与代码压缩

```sh
pnpm build

```

### 使用 [Vitest](https://vitest.dev/) 运行单元测试

```sh
pnpm test

```

### 使用 [ESLint](https://eslint.org/) 进行代码检查

```sh
pnpm lint

```

### 创建新工具

项目内置了一个脚本来生成新工具的模板，只需运行：

```sh
pnpm run script:create:tool 你的工具名称

```

这将在 `src/tools` 目录下创建一个包含正确文件的目录，并在 `src/tools/index.ts` 中自动引入。你只需要将引入的工具归类到合适的分类中，然后开始开发即可。

## 贡献者

非常感谢所有已经参与贡献的朋友们！

## 鸣谢

由 [Corentin Thomasset](https://www.google.com/search?q=https://corentin.tech%3Futm_source%3Dit-tools%26utm_medium%3Dreadme) 用 ❤️ 编写。

本项目使用 [vercel.com](https://vercel.com) 进行持续集成与部署。

贡献者图表由 [contrib.rocks](https://contrib.rocks/preview?repo=corentinth/it-tools) 生成。

## 开源协议

本工具箱基于开源项目 [it-tools](https://github.com/CorentinTh/it-tools) 修改/部署，基于 [GNU GPLv3](LICENSE) 协议开源。
