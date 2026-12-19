# SPlayer for Android 文档站（旧版）

[SPlayer for Android](https://github.com/SPlayer-Dev/SPlayer-for-Android)（旧版 Android 移植）的官方文档站点，基于 [VitePress](https://vitepress.dev/) 构建，结构与视觉仿照上游桌面版文档站 [splayer.imsyy.top](https://splayer.imsyy.top/)。

- 线上地址：[legacy.sfa.kuromo.dev](https://legacy.sfa.kuromo.dev)；
- 下一代 Android 版（SPlayer for Android Next）的文档站位于本工作区根目录，线上地址 [next.sfa.kuromo.dev](https://next.sfa.kuromo.dev)。

## 快速开始

```bash
pnpm install

pnpm docs:dev       # 本地开发服务器
pnpm docs:build     # 生产构建 → docs/.vitepress/dist
pnpm docs:preview   # 预览生产构建
```

环境要求：Node.js >= 20、pnpm >= 10（pnpm 11 的构建脚本白名单见 `pnpm-workspace.yaml` 的 `allowBuilds`）。

## 目录结构

```
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts            # 站点配置（导航 / 侧边栏 / 搜索 / 页脚）
│   │   ├── components/
│   │   │   └── DownloadPage.vue  # 下载页：动态拉取 GitHub Release 并按 ABI 分组
│   │   └── theme/                # 品牌色与主题扩展
│   ├── public/
│   │   └── screenshots/          # 应用实机截图
│   ├── troubleshooting/          # 故障排查
│   └── *.md                      # 各页面
├── package.json
└── pnpm-workspace.yaml
```

## 内容约定

- 文档事实以应用仓库源码为准（设置项名称、端口、ABI、最低系统版本等均经核对）；
- 措辞约定：品牌称谓写作「云音乐」；对应 App 内真实设置项名称的「网易云」（如「网易云 API 地址」）保留原样；
- 下载页通过 GitHub API 实时获取 Release 资产（`SFA-{build_type}-{version}-{abi}.apk`），无需手动更新版本号。

## 官方域名与防骗声明

本项目的首要分发渠道为 GitHub 仓库；`legacy.sfa.kuromo.dev` 与 `next.sfa.kuromo.dev` 为开发组自主运营的**官方站点域名**，用于文档访问与下载分发。**任何其他以本项目名义分发安装包或提供付费、「客服」服务的网站与渠道（包括仿冒域名）均与本项目及其开发组无关**，亦从未获得授权。请谨防仿冒站点与二次打包安装包；因使用非官方渠道产生的一切损失由当事人自行承担，本项目及其开发组概不负责。

## 许可证

基于 [AGPL-3.0](./LICENSE) 许可发布，与上游项目保持一致。
