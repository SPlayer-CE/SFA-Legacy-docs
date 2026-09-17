import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "SPlayer for Android",
  description: "一个能装进口袋的 SPlayer",
  lang: "zh-CN",
  ignoreDeadLinks: true,
  head: [
    ["link", { rel: "icon", href: "/favicon.png" }],
    ["meta", { name: "author", content: "SPlayer-Dev" }],
    [
      "meta",
      {
        name: "keywords",
        content: "SPlayer,SPlayer for Android,音乐播放器,云音乐,Capacitor,Vue3,Android",
      },
    ],
    ["meta", { name: "theme-color", content: "#3f9d54" }],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/favicon.png",
    siteTitle: "SPlayer for Android",
    nav: [
      { text: "首页", link: "/" },
      { text: "下载", link: "/download" },
      { text: "使用指南", link: "/guide" },
      { text: "API", link: "/api" },
      {
        text: "Next 版",
        link: "https://github.com/SPlayer-CE/SPlayer-for-Android-Next",
      },
      { text: "GitHub", link: "https://github.com/SPlayer-Dev/SPlayer-for-Android" },
    ],

    sidebar: [
      {
        text: "指南",
        items: [
          { text: "下载", link: "/download" },
          { text: "使用指南", link: "/guide" },
          { text: "流媒体服务", link: "/streaming" },
        ],
      },
      {
        text: "开发指南",
        items: [
          { text: "API 接口文档", link: "/api" },
          { text: "原生插件", link: "/native" },
          { text: "构建与发布", link: "/build" },
          { text: "贡献指南", link: "/contributing" },
        ],
      },
      {
        text: "故障排查",
        items: [
          { text: "安装与更新", link: "/troubleshooting/install" },
          { text: "权限与授权", link: "/troubleshooting/permissions" },
          { text: "播放与后台", link: "/troubleshooting/playback" },
          { text: "歌词问题", link: "/troubleshooting/lyrics" },
          { text: "调试与日志", link: "/troubleshooting/debug" },
        ],
      },
    ],

    outline: {
      level: [2, 3],
      label: "文章目录",
    },

    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索文档", keySelector: "Ctrl+K" },
          modal: {
            noResultsText: "没有找到相关结果",
            resetButtonTitle: "清除查询条件",
            footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
          },
        },
      },
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/SPlayer-Dev/SPlayer-for-Android" },
    ],

    footer: {
      message: "基于 AGPL-3.0 许可发布",
      copyright: "Copyright © 2025-present SPlayer-Dev",
    },

    docFooter: {
      prev: "上一页",
      next: "下一页",
    },

    darkModeSwitchLabel: "外观",
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "回到顶部",
    lastUpdatedText: "最后更新于",
  },
});
