// =========================================================================
// V6.0 Decoupled DATA JSON Loader & Broken-Image Fallback Engine
// File: src/data/pov_loader.js
// Loads ./src/data/pov_route_data.json cleanly and guarantees zero broken
// image frames via Soft Japanese Techo inline SVG fallback cards.
// =========================================================================

(function () {
  "use strict";

  const DATA_URL = "./src/data/pov_route_data.json";
  let cachedData = null;
  let loadedFromJson = false;
  const readyListeners = [];

  // Minimal synchronous bootstrap so first paint never blocks even before fetch resolves
  const BOOTSTRAP_DATA = {
    schemaVersion: "6.0-pov-bootstrap",
    techoPalette: {
      washi: "#FCF9F2", oat: "#F4EFE6", hairline: "#E6DFD3",
      ink: "#2C302E", muted: "#6E736F", pine: "#3A5F4B",
      moss: "#4E7E5F", mustard: "#C88D32", terracotta: "#C45B4D", mistBlue: "#5B7A94"
    },
    travelerRoles: [
      {
        id: "family_elders", icon: "👨‍👩‍👧‍👦",
        label: { zh: "家庭老幼慢活", en: "Family & Elders Pace", th: "ครอบครัว & ผู้สูงอายุ" },
        tagline: { zh: "2大1小2長輩・自動開啟老幼安全過濾・零急趕", en: "2 Adults, 1 Kid, 2 Seniors · Safety Filter ON", th: "ผู้ใหญ่ 2 เด็ก 1 ผู้สูงอายุ 2 · กรองความปลอดภัยอัตโนมัติ" },
        preset: { originId: "HKG", adults: 2, kids: 1, seniors: 2, rooms: 2, passportTypes: ["hk_permit"], familySafetyFilter: true, transport: "hybrid", activeThemePkg: "pkg_north_family", selectedRegions: ["urc", "altay", "hemu"], wishlistSpots: ["a1", "s_jiangjun_party", "a2", "a3", "s_wujiang_onsen", "s_wubaili"], wishlistFoods: ["f_altay_wubaili", "f_hemu_hotpot"] }
      },
      {
        id: "couple_honeymoon", icon: "💑",
        label: { zh: "情侶蜜月脫俗線", en: "Couple Honeymoon", th: "คู่รักฮันนีมูนสุดไพรเวท" },
        tagline: { zh: "2人同行・喀納斯三灣＋禾木晨霧＋將軍山夕陽", en: "2 Adults · Kanas Mist + Hemu Cabin + Sunset Ski", th: "2 ท่าน · คานาสือ + หมู่บ้านเหอมู่ + สกีพระอาทิตย์ตก" },
        preset: { originId: "BKK", adults: 2, kids: 0, seniors: 0, rooms: 1, passportTypes: ["hk_permit", "foreign_passport"], familySafetyFilter: false, transport: "hybrid", activeThemePkg: "pkg_north_family", selectedRegions: ["urc", "altay", "hemu"], wishlistSpots: ["a1", "s_jiangjun_party", "a5", "a2", "a4", "a11"], wishlistFoods: ["f_altay_wubaili", "f_hemu_hotpot"] }
      },
      {
        id: "ski_pro", icon: "🎿",
        label: { zh: "粉雪滑雪專線", en: "Powder Ski Line", th: "สายสกีหิมะฟูจัดเต็ม" },
        tagline: { zh: "將軍山＋可可托海＋吉克普林三大雪場連滑", en: "Jiangjunshan + Koktokay + Jikepulin 3-Resort Loop", th: "เล่นสกี 3 ลานระดับโลก เจียงจวินซาน + เค่อเค่อทัวไห่ + จี๋เค่อผู่หลิน" },
        preset: { originId: "HKG", adults: 2, kids: 0, seniors: 0, rooms: 1, passportTypes: ["hk_permit"], familySafetyFilter: false, transport: "car", activeThemePkg: "pkg_ski_pro", selectedRegions: ["altay", "hemu"], wishlistSpots: ["a1", "s_koktokay", "a3", "s_jiangjun_party", "s_wubaili"], wishlistFoods: ["f_altay_wubaili", "f_hemu_taoyuan"] }
      }
    ],
    timeBands: [
      { id: "morning", icon: "🌅", startH: 6, endH: 12, color: "#5B7A94", bg: "#EFF4F7", label: { zh: "朝早晨光", en: "Morning", th: "ช่วงเช้า" } },
      { id: "afternoon", icon: "☀️", startH: 12, endH: 17, color: "#3A5F4B", bg: "#EDF3EF", label: { zh: "午後慢行", en: "Afternoon", th: "ช่วงบ่าย" } },
      { id: "sunset", icon: "🌇", startH: 17, endH: 19.5, color: "#C88D32", bg: "#FAF3E4", label: { zh: "傍晚藍調", en: "Sunset", th: "ช่วงเย็น/พระอาทิตย์ตก" } },
      { id: "evening", icon: "🌙", startH: 19.5, endH: 24, color: "#C45B4D", bg: "#FBF0EE", label: { zh: "夜晚暖居", en: "Night", th: "ช่วงค่ำ" } }
    ],
    povMedia: { spots: {}, hubFallbacks: {} }
  };

  function getData() {
    return cachedData || BOOTSTRAP_DATA;
  }

  function escapeXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildFallbackSvgDataUri(title, icon, gradColors) {
    const c1 = (gradColors && gradColors[0]) || "#3A5F4B";
    const c2 = (gradColors && gradColors[1]) || "#5B7A94";
    const safeTitle = escapeXml((title || "Xinjiang POV").slice(0, 26));
    const safeIcon = escapeXml(icon || "❄️");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g)" />
      <path d="M0 280 L160 190 L300 255 L465 165 L640 250 L640 360 L0 360 Z" fill="#FCF9F2" fill-opacity="0.16" />
      <path d="M0 315 L210 245 L395 295 L540 230 L640 285 L640 360 L0 360 Z" fill="#FCF9F2" fill-opacity="0.24" />
      <circle cx="520" cy="78" r="36" fill="#FCF9F2" fill-opacity="0.18" />
      <text x="320" y="162" text-anchor="middle" font-size="52">${safeIcon}</text>
      <text x="320" y="218" text-anchor="middle" fill="#FCF9F2" font-family="sans-serif" font-weight="700" font-size="22">${safeTitle}</text>
      <text x="320" y="250" text-anchor="middle" fill="#E6DFD3" font-family="sans-serif" font-size="13">SOFT JAPANESE TECHO · OFFLINE POV CARD</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function getPovForSpot(spotOrFood, lang) {
    const data = getData();
    const l = lang || (typeof state !== "undefined" ? state.lang : "zh") || "zh";
    const id = spotOrFood && spotOrFood.id;
    const hub = (spotOrFood && spotOrFood.hub) || "altay";
    const spotEntry = id && data.povMedia && data.povMedia.spots && data.povMedia.spots[id];
    const hubEntry = data.povMedia && data.povMedia.hubFallbacks && data.povMedia.hubFallbacks[hub];
    const entry = spotEntry || hubEntry || {
      imgUrl: "./og-cover.jpg",
      fallbackIcon: "❄️",
      fallbackGradient: ["#3A5F4B", "#5B7A94"],
      eyeLevelTag: { zh: "第一身平視 POV", en: "Eye-Level POV", th: "มุมมองสายตา POV" }
    };
    const title = spotOrFood
      ? (typeof loc === "function" ? loc(spotOrFood.title || spotOrFood.name) : ((spotOrFood.title || spotOrFood.name || {})[l] || ""))
      : "Xinjiang";
    return {
      imgUrl: entry.imgUrl || "./og-cover.jpg",
      eyeLevelTag: (entry.eyeLevelTag && (entry.eyeLevelTag[l] || entry.eyeLevelTag.zh)) || "POV",
      povCaption: (entry.povCaption && (entry.povCaption[l] || entry.povCaption.zh)) || "",
      fallbackIcon: entry.fallbackIcon || "❄️",
      fallbackGradient: entry.fallbackGradient || ["#3A5F4B", "#5B7A94"],
      fallbackDataUri: buildFallbackSvgDataUri(title, entry.fallbackIcon, entry.fallbackGradient)
    };
  }

  function handleImgError(imgEl) {
    if (!imgEl || imgEl.dataset.fallbackApplied === "1") return;
    imgEl.dataset.fallbackApplied = "1";
    const title = imgEl.dataset.fbTitle || imgEl.alt || "Xinjiang POV";
    const icon = imgEl.dataset.fbIcon || "❄️";
    const g1 = imgEl.dataset.fbG1 || "#3A5F4B";
    const g2 = imgEl.dataset.fbG2 || "#5B7A94";
    imgEl.src = buildFallbackSvgDataUri(title, icon, [g1, g2]);
    imgEl.classList.add("v6-pov-fallback-active");
  }

  function getTimeBandForHour(hourNum) {
    const bands = getData().timeBands || BOOTSTRAP_DATA.timeBands;
    const h = Number(hourNum);
    if (isNaN(h)) return bands[0];
    return bands.find(b => h >= b.startH && h < b.endH) || bands[bands.length - 1];
  }

  function onReady(fn) {
    if (typeof fn !== "function") return;
    if (loadedFromJson) fn(cachedData);
    else readyListeners.push(fn);
  }

  // Fetch decoupled JSON immediately (works on GitHub Pages, localhost, and PWA cache)
  if (typeof fetch === "function") {
    fetch(DATA_URL)
      .then(res => (res && res.ok ? res.json() : null))
      .then(json => {
        if (json && json.schemaVersion) {
          cachedData = json;
          loadedFromJson = true;
          while (readyListeners.length) {
            const cb = readyListeners.shift();
            try { cb(cachedData); } catch (_) {}
          }
        }
      })
      .catch(() => {
        // Offline or file:// fallback keeps BOOTSTRAP_DATA active silently
      });
  }

  window.V6_POV_DATA = {
    DATA_URL,
    getData,
    isJsonLoaded: () => loadedFromJson,
    getPovForSpot,
    getTimeBandForHour,
    buildFallbackSvgDataUri,
    handleImgError,
    onReady
  };
})();
