/* ==========================================================================
   llmFWL Promotional Website — Google Gemini / Material 3 Interactions
   - Light-first Material 3 theme (with Material 3 Dark toggle)
   - 5-screen real dark app showcase + lightbox zoom
   - Badge-free config-driven Download Center (Full + Slim + OTA + Netdisks)
   - 3 Easter Eggs:
       1. F12 DevTools Console ASCII art
       2. Home subtitle reroll + 7x Logo combo spin (from llmFWL native eggs)
       3. Footer "手气不错" mini theme gacha pull
   ========================================================================== */

(() => {
  "use strict";

  const THEME_KEY = "llmfwl-publicweb-theme-m3";

  /* ------------------------------------------------------------------------
     1. Theme (3-state: system -> light -> dark -> system)
     ------------------------------------------------------------------------ */
  const THEME_ORDER = ["system", "light", "dark"];

  function getThemePref() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "system" || saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "system";
  }

  function getSystemTheme() {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyThemePref(pref) {
    const effective = pref === "system" ? getSystemTheme() : pref;
    document.documentElement.setAttribute("data-theme", effective);
    document.documentElement.setAttribute("data-theme-pref", pref);

    const label = pref === "system" ? "跟随系统" : pref === "dark" ? "深色模式" : "浅色模式";
    document.querySelectorAll("[data-theme-label]").forEach((el) => {
      el.textContent = label;
    });
    document.querySelectorAll("[data-icon-system]").forEach((el) => {
      el.style.display = pref === "system" ? "inline-block" : "none";
    });
    document.querySelectorAll("[data-icon-sun]").forEach((el) => {
      el.style.display = pref === "light" ? "inline-block" : "none";
    });
    document.querySelectorAll("[data-icon-moon]").forEach((el) => {
      el.style.display = pref === "dark" ? "inline-block" : "none";
    });
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("title", `当前主题：${label}（点击切换：跟随系统 / 浅色 / 深色）`);
    });
  }

  function initTheme() {
    applyThemePref(getThemePref());
    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const onSystemChange = () => {
        if (getThemePref() === "system") {
          applyThemePref("system");
        }
      };
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", onSystemChange);
      } else if (typeof mq.addListener === "function") {
        mq.addListener(onSystemChange);
      }
    }
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = getThemePref();
        const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (_) {}
        applyThemePref(next);
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation & Scroll Reveal
     ------------------------------------------------------------------------ */
  function initNav() {
    const burger = document.querySelector("[data-nav-burger]");
    const links = document.querySelector("[data-nav-links]");
    if (!burger || !links) return;
    const closeNav = () => {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    };
    burger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeNav);
    });
    document.addEventListener("click", (e) => {
      if (links.classList.contains("open") && !links.contains(e.target) && !burger.contains(e.target)) {
        closeNav();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && links.classList.contains("open")) closeNav();
    });
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. Lightbox & Hero 5-Screen Showcase
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const lb = document.querySelector("[data-lightbox]");
    if (!lb) return;
    const lbImg = lb.querySelector("[data-lb-img]");
    const lbCap = lb.querySelector("[data-lb-caption]");
    const lbClose = lb.querySelector("[data-lb-close]");

    let lastFocused = null;

    window.__openLightbox = (src, caption) => {
      if (!lbImg || !src) return;
      lastFocused = document.activeElement;
      lbImg.src = src;
      lbImg.alt = caption || "";
      if (lbCap) lbCap.textContent = caption || "";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    };

    const close = () => {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
      lastFocused = null;
    };
    if (lbClose) lbClose.addEventListener("click", close);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("open")) close();
    });

    document.querySelectorAll("[data-zoomable]").forEach((el) => {
      el.addEventListener("click", () => {
        const img = el.tagName === "IMG" ? el : el.querySelector("img");
        if (!img) return;
        window.__openLightbox(img.src, el.getAttribute("data-zoom-caption") || img.alt || "");
      });
    });
  }

  function initAppStage() {
    const stage = document.querySelector("[data-app-stage]");
    if (!stage) return;

    const tabs = stage.querySelectorAll("[data-stage-tab]");
    const imgEl = stage.querySelector("[data-stage-img]");
    const screenEl = stage.querySelector("[data-stage-screen]");
    const titleEl = stage.querySelector("[data-stage-title]");
    const winTitleEl = stage.querySelector("[data-stage-win-title]");
    const descEl = stage.querySelector("[data-stage-desc]");
    const zoomBtn = stage.querySelector("[data-stage-zoom]");

    // 预加载其余界面截图，切换 Tab 零闪烁
    tabs.forEach((tab) => {
      const src = tab.getAttribute("data-src");
      if (src) {
        const pre = new Image();
        pre.src = src;
      }
    });

    function activate(tab) {
      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      const src = tab.getAttribute("data-src");
      const title = tab.getAttribute("data-title") || "";
      const desc = tab.getAttribute("data-desc") || "";
      if (imgEl && src) {
        imgEl.style.opacity = "0.55";
        imgEl.src = src;
        imgEl.alt = title;
        requestAnimationFrame(() => {
          imgEl.style.opacity = "1";
        });
      }
      if (titleEl) titleEl.textContent = title;
      if (winTitleEl) winTitleEl.textContent = title ? `llmFWL — ${title}` : "llmFWL";
      if (descEl) descEl.textContent = desc;
    }

    tabs.forEach((tab) => {
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(tab.classList.contains("active")));
      tab.addEventListener("click", () => activate(tab));
    });

    const openZoom = () => {
      if (!imgEl || !window.__openLightbox) return;
      const cap = `${titleEl ? titleEl.textContent : ""} — ${descEl ? descEl.textContent : ""}`;
      window.__openLightbox(imgEl.src, cap);
    };
    if (screenEl) screenEl.addEventListener("click", openZoom);
    if (zoomBtn) zoomBtn.addEventListener("click", openZoom);
  }

  /* ------------------------------------------------------------------------
     4. Tabs, FAQ & Copy
     ------------------------------------------------------------------------ */
  function initTabs() {
    const tabGroups = [];
    document.querySelectorAll("[data-tabs]").forEach((root) => {
      const buttons = root.querySelectorAll("[data-tab-target]");
      const panels = root.querySelectorAll("[data-tab-panel]");

      function selectTarget(target) {
        let matched = false;
        buttons.forEach((b) => {
          const isActive = b.getAttribute("data-tab-target") === target;
          if (isActive) matched = true;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        panels.forEach((p) =>
          p.classList.toggle("active", p.getAttribute("data-tab-panel") === target)
        );
        return matched;
      }

      buttons.forEach((btn) => {
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(btn.classList.contains("active")));
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-tab-target");
          if (target) selectTarget(target);
        });
      });

      tabGroups.push({ root, selectTarget });
    });

    function syncFromHash() {
      const hash = (window.location.hash || "").replace(/^#/, "");
      if (!hash) return;
      for (const group of tabGroups) {
        if (group.selectTarget(hash)) {
          const section = group.root.closest("section") || group.root;
          section.scrollIntoView({ behavior: "smooth", block: "start" });
          break;
        }
      }
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
  }

  async function copyText(text, btn, doneLabel = "已复制") {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = doneLabel;
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove("copied");
    }, 1500);
  }

  function initCopy() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sel = btn.getAttribute("data-copy");
        const target = sel ? document.querySelector(sel) : null;
        if (target) copyText(target.textContent.trim(), btn);
      });
    });
  }

  function initFaq() {
    const items = document.querySelectorAll(".faq-item");
    if (!items.length) return;

    function syncOpenHeights() {
      items.forEach((item) => {
        const body = item.querySelector(".faq-a");
        if (!body) return;
        body.style.maxHeight = item.classList.contains("open") ? body.scrollHeight + "px" : "0px";
      });
    }

    items.forEach((item) => {
      const trigger = item.querySelector(".faq-q");
      const body = item.querySelector(".faq-a");
      if (!trigger || !body) return;
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
        body.style.maxHeight = isOpen ? body.scrollHeight + "px" : "0px";
      });
    });

    function openFaqFromHash() {
      const hash = (window.location.hash || "").replace(/^#/, "");
      if (!hash) return;
      const target = document.getElementById(hash);
      if (target && target.classList.contains("faq-item")) {
        target.classList.add("open");
        const trigger = target.querySelector(".faq-q");
        if (trigger) trigger.setAttribute("aria-expanded", "true");
        syncOpenHeights();
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    syncOpenHeights();
    openFaqFromHash();
    window.addEventListener("load", syncOpenHeights);
    window.addEventListener("resize", syncOpenHeights);
    window.addEventListener("hashchange", openFaqFromHash);
  }

  /* ------------------------------------------------------------------------
     5. Download Center Renderer (Full + Slim + OTA + Netdisks, badge-free)
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDownloadCenter() {
    const cfg = window.LLMFWL_DOWNLOADS;
    if (!cfg) return;

    document.querySelectorAll("[data-dl-version]").forEach((el) => {
      el.textContent = `v${cfg.version}`;
    });
    document.querySelectorAll("[data-dl-date]").forEach((el) => {
      el.textContent = cfg.updatedAt;
    });

    const host = document.querySelector("[data-download-center]");
    if (!host) return;

    // First-install two recommended cards: Full + Slim
    const primaryWrap = host.querySelector("[data-dl-primary]");
    if (primaryWrap && Array.isArray(cfg.firstInstall)) {
      primaryWrap.innerHTML = cfg.firstInstall
        .map((item) => {
          const notes = (item.notes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join("");
          const hasUrl = Boolean(item.url && item.url.trim());
          const href = hasUrl ? escapeHtml(item.url) : "#";
          const isInternal = Boolean(item.internal) || href.startsWith("#");
          const targetAttr = isInternal ? "" : 'target="_blank" rel="noopener noreferrer"';
          const disabledAttr = hasUrl ? "" : 'aria-disabled="true"';
          const btnClass = item.featured ? "btn-primary" : "btn-outlined";
          const btnLabel = hasUrl ? escapeHtml(item.buttonText || "前往下载") : "暂未发布";
          const noteHtml = item.note
            ? `<div class="dl-note">${escapeHtml(item.note)}</div>`
            : "";
          const secondaryAction = isInternal
            ? `<span class="card-meta">通过下方其他下载渠道获取</span>`
            : `<a class="btn btn-ghost btn-sm" href="#netdisks">其他下载 ↓</a>`;

          return `
            <article class="card dl-card ${item.featured ? "card-featured" : "card-elevated"}">
              <div class="card-head">
                <span class="card-kicker">${escapeHtml(item.kicker)}</span>
                <span class="dl-price-tag">${escapeHtml(item.platform)}</span>
              </div>
              <h2 class="dl-title">${escapeHtml(item.title)}</h2>
              <p>${escapeHtml(item.subtitle)}</p>
              ${noteHtml}
              <div class="dl-meta-line">
                <span class="mono">${escapeHtml(item.fileName)}</span>
                <span>${escapeHtml(item.size)}</span>
              </div>
              <ul class="feature-list">${notes}</ul>
              <div class="dl-actions">
                <a class="btn ${btnClass} ${hasUrl ? "" : "btn-disabled"}" href="${href}" ${targetAttr} ${disabledAttr}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  <span>${btnLabel}</span>
                </a>
                ${secondaryAction}
              </div>
            </article>
          `;
        })
        .join("");
    }

    // OTA card inside #ota-guide
    const otaActionWrap = host.querySelector("[data-dl-ota]");
    if (otaActionWrap && cfg.ota) {
      const ota = cfg.ota;
      const hasUrl = Boolean(ota.url && ota.url.trim());
      const href = hasUrl ? escapeHtml(ota.url) : "#";
      const disabledAttr = hasUrl ? "" : 'aria-disabled="true"';
      otaActionWrap.innerHTML = `
        <div class="dl-meta-line" style="margin:0 0 18px;">
          <span class="mono">${escapeHtml(ota.fileName)}</span>
          <span>${escapeHtml(ota.size)}</span>
          <span>${escapeHtml(ota.platform)}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <a class="btn btn-primary btn-sm ${hasUrl ? "" : "btn-disabled"}" href="${href}" target="_blank" rel="noopener noreferrer" ${disabledAttr}>
            ${escapeHtml(ota.buttonText || "下载 OTA 更新包")}
          </a>
          <a class="btn btn-outlined btn-sm" href="guide.html">查看上手指南 →</a>
        </div>
      `;
    }

    // Netdisk mirrors (123云盘 / 夸克网盘 / 百度网盘)
    const netdiskWrap = host.querySelector("[data-dl-netdisks]");
    if (netdiskWrap) {
      netdiskWrap.innerHTML = (cfg.netdisks || [])
        .map((nd) => {
          const hasUrl = Boolean(nd.url && nd.url.trim());
          const hasCode = Boolean(nd.code && nd.code.trim());
          const statusEl = hasUrl
            ? `<span class="status-text ready">可用</span>`
            : `<span class="status-text">暂未开放</span>`;

          const codeBlock = hasUrl && hasCode
            ? `
              <div class="code-chip-row">
                <div><span>提取码：</span><strong>${escapeHtml(nd.code)}</strong></div>
                <button class="mini-copy" type="button" data-copy-raw="${escapeHtml(nd.code)}">复制提取码</button>
              </div>
            `
            : hasUrl
            ? `
              <div class="code-chip-row">
                <span>无需提取码，点击直接前往</span>
              </div>
            `
            : `
              <div class="code-chip-row">
                <span>暂未上传，请先使用 123云盘 或 GitHub Releases</span>
              </div>
            `;

          const actionBtn = hasUrl
            ? `<a class="btn btn-primary btn-sm" style="width:100%;" href="${escapeHtml(nd.url)}" target="_blank" rel="noopener noreferrer">打开${escapeHtml(nd.name)} →</a>`
            : `<span class="btn btn-secondary btn-sm btn-disabled" style="width:100%;" aria-disabled="true">${escapeHtml(nd.name)}链接准备中</span>`;

          return `
            <article class="card card-elevated netdisk-card">
              <div class="card-head">
                <div class="netdisk-brand">
                  <div class="netdisk-logo ${escapeHtml(nd.cssClass || "")}">${escapeHtml(nd.short)}</div>
                  <div>
                    <h3 style="margin:0;font-size:1.06rem;">${escapeHtml(nd.name)}</h3>
                    <span class="card-meta">${escapeHtml(nd.tag)}</span>
                  </div>
                </div>
                ${statusEl}
              </div>
              <p>${escapeHtml(nd.desc)}</p>
              ${codeBlock}
              <div style="margin-top:16px;">${actionBtn}</div>
            </article>
          `;
        })
        .join("");

      netdiskWrap.querySelectorAll("[data-copy-raw]").forEach((btn) => {
        btn.addEventListener("click", () => {
          copyText(btn.getAttribute("data-copy-raw"), btn, "已复制");
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Easter Eggs (Toast helper + Console ASCII + Logo/Subtitle + "手气不错")
     ------------------------------------------------------------------------ */
  let toastTimer = 0;
  function showToast(message, swatchColor) {
    let el = document.querySelector(".egg-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "egg-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.innerHTML = "";
    if (swatchColor) {
      const dot = document.createElement("span");
      dot.className = "egg-swatch";
      dot.style.background = swatchColor;
      el.appendChild(dot);
    }
    const span = document.createElement("span");
    span.textContent = message;
    el.appendChild(span);

    requestAnimationFrame(() => el.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
  }

  // Egg 1: F12 DevTools Console ASCII Banner
  function initConsoleEgg() {
    if (typeof console === "undefined" || !console.log) return;
    const art = [
      " _ _           _____        ___     ",
      "| | |_ __ ___ |  ___|_      _| |    ",
      "| | | '_ ` _ \\| |_  \\ \\ /\\ / / |    ",
      "| | | | | | | |  _|  \\ V  V /| |___ ",
      "|_|_|_| |_| |_|_|     \\_/\\_/ |_____|",
    ].join("\n");
    try {
      console.log(
        `%c${art}\n%c const int FAITH_IN_GPA = 4; // 既然都按 F12 了，欢迎来 GitHub 一起维护：https://github.com/AstercoreTeam/freeocs`,
        "color:#1a73e8;font-weight:700;font-family:monospace;line-height:1.25;",
        "color:#8356f6;font-size:12px;font-family:monospace;padding-top:4px;"
      );
    } catch (_) {}
  }

  // Egg 2: Native llmFWL Subtitle Reroll + 7x Logo Combo Spin
  function initLogoAndSubtitleEgg() {
    const QUOTES = [
      "支持 U校园、WE Learn、学习通、智慧树与 OneClass。连接你自己的大模型与本机语音、OCR 能力辅助完成常见练习，默认停在提交前由你核对。",
      "《学海挂机录》云：“古之学者为己，今之学者为学分。夫水课之漫漫，若无外物代劳，何以腾身而赴图书馆、潜心于真学问？故君子善假于器也。”",
      "const int FAITH_IN_GPA = 4;  // 点左上角图标可以再换一句",
      "Everything is a file, and every video is an MP4 waiting to be skipped.",
      "滚木彩蛋 — 今天也记得在交卷前瞄一眼结果。",
    ];

    let currentIdx = 0;
    let comboCount = 0;
    let comboTimer = 0;
    const subtitleEl = document.querySelector("[data-egg-subtitle]");
    const logoImg = document.querySelector(".site-header .brand-logo");
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function cycleQuote() {
      currentIdx = (currentIdx + 1) % QUOTES.length;
      const line = QUOTES[currentIdx];
      if (subtitleEl) {
        subtitleEl.textContent = line;
        if (!reducedMotion) {
          subtitleEl.classList.remove("egg-flash");
          void subtitleEl.offsetWidth;
          subtitleEl.classList.add("egg-flash");
        }
      } else {
        showToast(line);
      }
    }

    if (logoImg && subtitleEl) {
      logoImg.title = "点我换一句";
      logoImg.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        cycleQuote();

        comboCount += 1;
        clearTimeout(comboTimer);
        comboTimer = setTimeout(() => {
          comboCount = 0;
        }, 2500);

        if (comboCount >= 7) {
          comboCount = 0;
          if (!reducedMotion) {
            logoImg.classList.remove("egg-spin");
            void logoImg.offsetWidth;
            logoImg.classList.add("egg-spin");
            setTimeout(() => logoImg.classList.remove("egg-spin"), 850);
          }
          showToast("隐藏成就「水课终结者」：连点 7 次 Logo，记得劳逸结合。", "#8356f6");
        }
      });
    }
  }

  // Egg 3: Footer "手气不错" Mini Theme Gacha Pull
  function initLuckyGachaEgg() {
    const triggers = document.querySelectorAll("[data-lucky-pull]");
    if (!triggers.length) return;

    const POOL = {
      rare: [
        { name: "晴空蓝", color: "#1a73e8", note: "平平淡淡才是真，交卷前记得扫一眼。" },
        { name: "薄荷青", color: "#0d9488", note: "网络顺畅，今天听力转写一遍过。" },
        { name: "雾霭灰", color: "#64748b", note: "少点焦虑，把省下来的时间拿去睡觉吧。" },
      ],
      epic: [
        { name: "极光紫", color: "#8b5cf6", note: "紫色品质 · 选词填空顺手牵羊，思路异常清晰。" },
        { name: "琥珀金", color: "#d97706", note: "紫色品质 · 视频不卡顿，进度条丝滑推进。" },
      ],
      legendary: [
        { name: "星尘虹光", color: "linear-gradient(135deg,#1a73e8,#8b5cf6,#ec4899)", note: "金色品质 · 欧气爆棚！这学期专业课与选修课双双高分。" },
        { name: "凌晨四点图书馆", color: "linear-gradient(135deg,#0ea5e9,#6366f1)", note: "金色品质 · 抽到稀有签，愿你把精力都花在真正热爱的事上。" },
      ],
    };

    let pulls = 0;
    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        pulls += 1;
        const r = Math.random();
        let tier = "rare";
        if (pulls % 8 === 0 || r < 0.08) tier = "legendary";
        else if (r < 0.34) tier = "epic";
        const list = POOL[tier];
        const pick = list[Math.floor(Math.random() * list.length)];
        const label = tier === "legendary" ? "★ 金色" : tier === "epic" ? "◆ 紫色" : "● 蓝色";
        showToast(`${label} · ${pick.name} — ${pick.note}`, pick.color);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Polish (Scrolled Header + Top Progress Bar + Back-to-Top)
     ------------------------------------------------------------------------ */
  function initScrollPolish() {
    const header = document.querySelector(".site-header");

    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top";
    topBtn.setAttribute("aria-label", "回到顶部");
    topBtn.title = "回到顶部";
    topBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
    document.body.appendChild(topBtn);

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });

    let rafId = 0;
    function update() {
      rafId = 0;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      if (header) header.classList.toggle("scrolled", y > 12);
      bar.style.transform = `scaleX(${ratio})`;
      bar.classList.toggle("visible", y > 24 && docHeight > 120);
      topBtn.classList.toggle("show", y > 420);
    }

    function onScroll() {
      if (!rafId) rafId = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     8. Subtle Winter Snowfall (Restrained, Theme-Aware, Low-CPU Canvas)
     ------------------------------------------------------------------------ */
  function initWinterSnow() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.className = "winter-snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let rafId = 0;
    let lastTime = 0;

    function createFlake(randomY) {
      const r = 1.8 + Math.random() * 3.0;
      const isCrystal = r >= 3.3 && Math.random() < 0.65;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -r * 2 - Math.random() * 28,
        r,
        isCrystal,
        angle: Math.random() * Math.PI * 2,
        spin: (-0.35 + Math.random() * 0.7),
        vy: 15 + r * 8.5 + Math.random() * 10, // px/sec (gentle & slow)
        vx: -5 + Math.random() * 10,
        phase: Math.random() * Math.PI * 2,
        swayAmp: 7 + Math.random() * 14,
        swayFreq: 0.35 + Math.random() * 0.45,
        alpha: 0.28 + Math.random() * 0.56,
      };
    }

    function drawCrystal(x, y, radius, angle, strokeStyle) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = Math.max(0.9, radius * 0.22);
      ctx.lineCap = "round";
      for (let k = 0; k < 3; k += 1) {
        const a = (k * Math.PI) / 3;
        const dx = Math.cos(a) * radius;
        const dy = Math.sin(a) * radius;
        ctx.beginPath();
        ctx.moveTo(-dx, -dy);
        ctx.lineTo(dx, dy);
        ctx.stroke();
      }
      ctx.restore();
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 克制的雪花数量：桌面约 28~40 片，移动端约 14~20 片
      const target = Math.max(14, Math.min(40, Math.round((width * height) / 36000)));
      if (flakes.length < target) {
        while (flakes.length < target) flakes.push(createFlake(true));
      } else if (flakes.length > target) {
        flakes.length = target;
      }
    }

    function draw(now) {
      rafId = 0;
      if (document.hidden) return;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      if (document.documentElement.getAttribute("data-theme") !== "dark") {
        return;
      }
      const rgb = "226, 238, 255";
      const maxAlpha = 0.52;
      const t = now / 1000;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp) * dt;
        f.angle += f.spin * dt;

        if (f.y > height + f.r * 2 + 4) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -16) f.x = width + 16;
        else if (f.x > width + 16) f.x = -16;

        const color = `rgba(${rgb}, ${(f.alpha * maxAlpha).toFixed(3)})`;
        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r * 1.15, f.angle, color);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    function start() {
      if (!rafId && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(draw);
      }
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function syncTheme() {
      if (document.documentElement.getAttribute("data-theme") === "dark" && !document.hidden) {
        start();
      } else {
        stop();
        ctx.clearRect(0, 0, width, height);
      }
    }

    resize();
    syncTheme();

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", syncTheme);
    new MutationObserver(syncTheme).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  }

  /* ------------------------------------------------------------------------
     9. Google-style Cursor Spotlight on Cards & Feature Surfaces
     ------------------------------------------------------------------------ */
  function initCardSpotlight() {
    if (
      window.matchMedia &&
      (!window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }

    const targets = document.querySelectorAll(".card, .ota-preview-box, .cta-banner");
    targets.forEach((el) => {
      let rafId = 0;
      let lastX = 0;
      let lastY = 0;

      el.addEventListener(
        "pointermove",
        (e) => {
          const rect = el.getBoundingClientRect();
          lastX = e.clientX - rect.left;
          lastY = e.clientY - rect.top;
          if (!rafId) {
            rafId = requestAnimationFrame(() => {
              rafId = 0;
              el.style.setProperty("--mx", `${lastX}px`);
              el.style.setProperty("--my", `${lastY}px`);
            });
          }
        },
        { passive: true }
      );
    });
  }

  /* ------------------------------------------------------------------------
     10. Subtle Google-style Cursor Trail (Tapered Luminous Ribbon)
     ------------------------------------------------------------------------ */
  function initCursorTrail() {
    if (
      window.matchMedia &&
      (!window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.className = "cursor-trail-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const points = [];
    const MAX_POINTS = 34;
    const LIFE_MS = 460;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function render(now) {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);

      while (points.length && now - points[0].t > LIFE_MS) {
        points.shift();
      }
      if (points.length < 2) {
        return;
      }

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const startColor = isDark ? [168, 199, 250] : [26, 115, 232];
      const endColor = isDark ? [197, 138, 249] : [131, 86, 246];
      const maxAlpha = isDark ? 0.46 : 0.32;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < points.length; i += 1) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const progress = i / (points.length - 1);
        const ageRatio = 1 - Math.min(1, (now - p1.t) / LIFE_MS);
        const alpha = progress * ageRatio * maxAlpha;
        if (alpha <= 0.005) continue;

        const r = Math.round(startColor[0] + (endColor[0] - startColor[0]) * (1 - progress));
        const g = Math.round(startColor[1] + (endColor[1] - startColor[1]) * (1 - progress));
        const b = Math.round(startColor[2] + (endColor[2] - startColor[2]) * (1 - progress));

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.6, progress * (isDark ? 4.8 : 4.2));
        ctx.stroke();
      }

      const tip = points[points.length - 1];
      const tipAge = 1 - Math.min(1, (now - tip.t) / LIFE_MS);
      if (tipAge > 0.05) {
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, isDark ? 2.4 : 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${startColor[0]}, ${startColor[1]}, ${startColor[2]}, ${(tipAge * (isDark ? 0.55 : 0.38)).toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    }

    function schedule() {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        const now = performance.now();
        const last = points[points.length - 1];
        if (last) {
          const dx = e.clientX - last.x;
          const dy = e.clientY - last.y;
          if (dx * dx + dy * dy < 2.25) return;
        }
        points.push({ x: e.clientX, y: e.clientY, t: now });
        if (points.length > MAX_POINTS) points.shift();
        schedule();
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => {
      points.length = 0;
      ctx.clearRect(0, 0, width, height);
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNav();
    initReveal();
    initLightbox();
    initAppStage();
    initTabs();
    initCopy();
    initFaq();
    renderDownloadCenter();
    initScrollPolish();
    initWinterSnow();
    initCardSpotlight();
    initCursorTrail();
    initConsoleEgg();
    initLogoAndSubtitleEgg();
    initLuckyGachaEgg();
  });
})();
