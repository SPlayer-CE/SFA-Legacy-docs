---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "SPlayer for Android"
  text: "一个能装进口袋的 SPlayer"
  tagline: 基于 Vue 3 + TypeScript + Capacitor 构建 · 保留原版精华，针对手机与平板彻底重构交互
  image:
    src: /favicon.png
    alt: SPlayer for Android
  actions:
    - theme: brand
      text: 立即获取
      link: /download
    - theme: alt
      text: 使用指南
      link: /guide
    - theme: alt
      text: API
      link: /api

features:
  - title: 📱 双端自适应 UI
    details: 手机 / 平板两套布局，全宽贴底底栏 + 圆角浮岛播放栏，50%–150% 全局页面缩放，横屏沉浸式播放模式
  - title: 🎵 双播放引擎
    details: 原生 ExoPlayer + WebView 双引擎，长时间后台稳定播放，seek / gapless 切歌进度条同步，10 段均衡器与音频频谱
  - title: 📝 逐字歌词
    details: 毫秒级插值高亮，翻译 / 罗马音双行显示，拖动吸附最近行，全局歌词偏移，AMLL 类 Apple Music 歌词效果
  - title: 📂 本地与 WebDAV
    details: 自动扫描本地歌曲与内嵌封面，TTML / LRC 歌词匹配；WebDAV 远程曲库在线浏览播放
  - title: 🪟 桌面歌词与通知栏
    details: WindowManager 悬浮窗逐字动画、锁定穿透、拖拽播控；原生 MediaSession 通知栏完整播控
  - title: 🌐 全格式流媒体
    details: 网易云 + Jellyfin / Navidrome / Emby / Subsonic / OpenSubsonic / Last.fm，内置网易云 API 离线可用
---

<div class="shot-grid">
  <figure>
    <img src="/screenshots/phone-home.jpg" alt="手机主界面" />
    <figcaption>手机主界面</figcaption>
  </figure>
  <figure>
    <img src="/screenshots/phone-player-1.jpg" alt="手机播放页" />
    <figcaption>手机播放页</figcaption>
  </figure>
  <figure>
    <img src="/screenshots/pad-home.jpg" alt="平板主界面" />
    <figcaption>平板主界面</figcaption>
  </figure>
  <figure>
    <img src="/screenshots/pad-player.jpg" alt="平板播放界面" />
    <figcaption>平板播放界面</figcaption>
  </figure>
</div>

::: info 致一直关注 SPlayer for Android 的大家
这段时间开发者的身体偶有不适，心理状态也出现了一些问题，很抱歉因此推迟了这么久才更新。感谢大家的理解与耐心，我会尽快调整和恢复自己的身体与心理状态，也会在状态允许时继续维护项目。
:::

::: tip 关于更新节奏
本仓库以稳定维护为主，版本间隔可能较长。若您期待更活跃的功能迭代与更频繁的更新，欢迎前往 [**SPlayer for Android Next**](https://next.sfa.kuromo.dev)——这是一个独立的全新项目，目前正处于开发与测试阶段，更新节奏更为频繁。
:::

::: tip 与桌面版 SPlayer 的关系
本项目基于 [SPlayer](https://github.com/imsyy/SPlayer) 移植与重做，**仅保留 Android 构建链路**。需要 Windows / macOS / Linux 桌面版请前往 [原版 SPlayer](https://github.com/imsyy/SPlayer)，其文档见 [splayer.imsyy.top](https://splayer.imsyy.top/)。
:::

::: warning 最低系统要求
仅支持 **Android 10（API 29）及以上**。更早的 Android 版本性能与系统 API 均不足以支撑本应用的 WebView 渲染、SAF 文件访问与 MediaStyle 通知，没有支持计划。
:::

::: warning 官方分发域名与防骗声明
本项目的首要分发渠道为 GitHub 仓库；下列域名为开发组授权的**二级分发域名**，仅用于文档访问与下载分发：

- 旧版 Android 文档：`legacy.sfa.kuromo.dev`
- Next Android 版文档：`next.sfa.kuromo.dev`

除上述域名与 GitHub 仓库外，**以 `kuromo.dev` 为根域的任何其他子域（包括但不限于 `sfa.kuromo.dev` 下的其他子域）均与本项目及其开发组无关**，亦从未被授权分发安装包、发布项目公告或提供任何形式的付费、代理与「客服」服务。

请谨防仿冒站点、二次打包或篡改的安装包，以及任何以项目名义进行的收费募集。**因访问或信任非官方渠道而产生的一切纠纷、损失或法律风险，均由当事人自行承担，本项目及其开发组概不负责。**
:::
