/* ==========================================================================
   llmFWL 下载中心配置文件（发版只需改这一个文件）
   --------------------------------------------------------------------------
   使用说明：
   1. 更新版本号：修改 version 与 updatedAt
   2. 填写 GitHub 发布直链：修改 full.url / slim.url / ota.url
   3. 填写网盘链接：把 netdisks 里对应网盘的 url 填上分享地址，code 填提取码
      - url 留空 "" 时，页面会自动显示「暂未开放」置灰态，不会产生死链
      - code 留空 "" 时，页面自动隐藏提取码栏
   ========================================================================== */

window.LLMFWL_DOWNLOADS = {
  version: "1.0.2",
  updatedAt: "2026-12-15",
  githubReleasesUrl: "https://github.com/AstercoreTeam/freeocs/releases",

  // 首次安装推荐（两个版本：全量包 & 轻量包）
  firstInstall: [
    {
      id: "full",
      kicker: "首次安装 · 其他下载",
      title: "全量包（Windows）",
      note: "备注：内置全部需要使用的模型和 Chromium，解压后即可使用。因文件体积较大不托管于 GitHub，请通过下方「其他下载」获取。",
      subtitle: "适合磁盘空间充裕、网络不稳定，或希望一次性准备齐全部本地组件的同学。",
      fileName: "llmFWL-v1.0.2-win-full.zip",
      size: "约 1 – 1.5 GB（解压后约 2 – 3 GB）",
      platform: "Windows 10 / 11 (x64)",
      // 全量包不放 GitHub，主按钮直接定位到下方「其他下载」区
      url: "#netdisks",
      internal: true,
      buttonText: "直接下载",
      featured: true,
      notes: [
        "随包附带 faster-whisper、Kokoro/Kanade、RapidOCR 与内置 Thorium 浏览器",
        "无需配置 Python 环境，解压后直接运行主程序",
        "支持 --portable 便携模式，可将配置与数据保存在程序同目录",
      ],
    },
    {
      id: "slim",
      kicker: "首次安装 · GitHub / 其他下载",
      title: "轻量包（Windows）",
      note: "备注：不包含本地语音模型与内置 Chromium，安装包体积小；首次启动可按需要自行下载。",
      subtitle: "适合只需刷学习通/智慧树、习惯使用系统 Edge/Chrome 或云端 API 的同学。",
      fileName: "llmFWL-v1.0.2-win-slim.zip",
      size: "轻量化打包",
      platform: "Windows 10 / 11 (x64)",
      url: "https://github.com/AstercoreTeam/freeocs/releases",
      internal: false,
      buttonText: "前往 GitHub 下载轻量包",
      featured: false,
      notes: [
        "包含主程序、前端界面、5 个内置平台模块与浏览器扩展",
        "需要英语听力/口语功能时，可在软件「模型下载」页按需拉取",
        "可自动调用系统已安装的 Edge / Chrome，也可在软件内补装内置浏览器",
      ],
    },
  ],

  // 老用户升级（OTA 增量更新包）
  ota: {
    kicker: "已有安装升级",
    title: "OTA 增量更新包",
    subtitle: "仅更新前端界面、平台适配模块与浏览器扩展，保留你已下载的本地模型、浏览器和所有设置。",
    fileName: "llmFWL-ota-1.0.2.zip",
    size: "约 2 – 5 MB",
    platform: "适用 v0.2.0 及以上版本",
    url: "https://github.com/AstercoreTeam/freeocs/releases",
    buttonText: "前往 GitHub 下载 OTA 包",
    notes: [
      "在软件「更新与安装 → 导入本地包」中选择该 zip 即可应用更新",
      "更新前自动校验文件 SHA-256，并保留最近 3 份备份",
      "如遇兼容问题，可在软件内点击「回滚上次更新」恢复",
    ],
  },

  // 其他下载（可放合集文件夹链接，同时提供全量包、轻量包与 OTA 包）
  netdisks: [
    {
      id: "123pan",
      short: "123",
      cssClass: "nd-123",
      name: "123云盘",
      tag: "高速分流",
      desc: "",
      url: "https://1833265005.share.123pan.cn/123pan/FVohTd-pmqQA?pwd=9fYi#",
      code: "9fYi",
    },
    {
      id: "quark",
      short: "夸克",
      cssClass: "nd-quark",
      name: "夸克网盘",
      tag: "",
      desc: "尚未上传",
      url: "",
      code: "",
    },
    {
      id: "baidu",
      short: "百度",
      cssClass: "nd-baidu",
      name: "百度网盘",
      tag: "",
      desc: "尚未上传",
      url: "",
      code: "",
    },
  ],
};
