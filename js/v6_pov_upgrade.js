// =========================================================================
// V6.0 Home Screen, Progressive Attraction Flow & Morning-to-Night POV Route
// File: js/v6_pov_upgrade.js
// Consumes decoupled DATA JSON via window.V6_POV_DATA (src/data/pov_route_data.json)
// Upgrades:
//   1. Soft Japanese Techo design tokens (#FCF9F2 / #F4EFE6 / #E6DFD3 / #3A5F4B)
//      + strict 375px mobile zero-horizontal-overflow guardrails
//   2. Home Screen 3-Role Quick Persona Switcher (Family / Honeymoon / Ski Pro)
//   3. Progressive Attraction Flow with eye-level POV thumbnails + fallback
//   4. Morning-to-Night POV Route View in Today (mapHomeView) & Plan (breakdownView)
// =========================================================================

(function () {
  "use strict";

  const COPY = {
    zh: {
      roleHeading: "✨ 一鍵揀同行角色（自動套用人數・安全過濾・順路景點）",
      roleActive: "已套用",
      routeTitle: "🌅 朝早至夜晚・第一身 POV 順路動線",
      routeSub: "按真實時段由朝到晚呈現每個景點平視實景、車程銜接與暖屋休息",
      allBands: "全部時段",
      driveGap: "順路車程",
      restNode: "暖屋休息緩衝",
      emptyDay: "本日為自由慢活或抵離緩衝日，可於下方「行程」加選景點。",
      povAttrHint: "點擊卡片展開／選取景點，已附第一身平視 POV 實景圖"
    },
    en: {
      roleHeading: "✨ 1-Tap Traveler Role (Auto-applies pax, safety filter & route)",
      roleActive: "Active",
      routeTitle: "🌅 Morning-to-Night Eye-Level POV Route",
      routeSub: "Chronological eye-level POV scenes, drive connectors & warm rest stops",
      allBands: "All Day",
      driveGap: "Drive",
      restNode: "Warm Rest Buffer",
      emptyDay: "Free / arrival-departure buffer day. Add sights anytime in Plan.",
      povAttrHint: "Tap any card to toggle — includes eye-level POV preview"
    },
    th: {
      roleHeading: "✨ เลือกสไตล์ผู้เดินทางใน 1 คลิก (ตั้งค่าคน・ตัวกรอง・เส้นทางอัตโนมัติ)",
      roleActive: "ใช้งานอยู่",
      routeTitle: "🌅 เส้นทาง POV มุมมองสายตา (เช้าจรดค่ำ)",
      routeSub: "เรียงลำดับภาพจริงมุมมองสายตา เวลาเดินทาง และจุดพักอุ่นร่างกายตามช่วงเวลา",
      allBands: "ทั้งวัน",
      driveGap: "ขับรถ",
      restNode: "พักผ่อนอุ่นร่างกาย",
      emptyDay: "วันอิสระหรือวันเดินทาง สามารถเพิ่มสถานที่ได้ในแท็บแผนเที่ยว",
      povAttrHint: "แตะการ์ดเพื่อเลือกสถานที่ พร้อมภาพ POV มุมมองสายตา"
    }
  };

  function lCopy(key) {
    const lang = (typeof state !== "undefined" && state.lang) || "zh";
    return (COPY[lang] && COPY[lang][key]) || COPY.zh[key] || key;
  }

  function lObj(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    const lang = (typeof state !== "undefined" && state.lang) || "zh";
    return obj[lang] || obj.zh || obj.en || "";
  }

  // 1. Inject Soft Japanese Techo palette & strict 375px mobile overflow guards
  function injectTechoStyles() {
    if (document.getElementById("v6TechoPovStyles")) return;
    const style = document.createElement("style");
    style.id = "v6TechoPovStyles";
    style.textContent = `
      :root {
        --techo-washi: #FCF9F2;
        --techo-oat: #F4EFE6;
        --techo-hairline: #E6DFD3;
        --techo-ink: #2C302E;
        --techo-muted: #6E736F;
        --techo-pine: #3A5F4B;
        --techo-moss: #4E7E5F;
        --techo-mustard: #C88D32;
        --techo-terracotta: #C45B4D;
        --techo-mist: #5B7A94;
      }
      html, body {
        max-width: 100vw;
        overflow-x: hidden;
        background-color: var(--techo-washi) !important;
        color: var(--techo-ink);
      }
      .xj-techo-bg {
        background-color: var(--techo-washi) !important;
        background-image:
          radial-gradient(rgba(58, 95, 75, 0.06) 1px, transparent 1px),
          radial-gradient(rgba(200, 141, 50, 0.05) 1px, transparent 1px) !important;
        background-size: 26px 26px !important;
        background-position: 0 0, 13px 13px !important;
      }
      .v6-techo-surface {
        background: var(--techo-washi);
        border: 1px solid var(--techo-hairline);
        border-radius: 16px;
      }
      .v6-techo-oat {
        background: var(--techo-oat);
        border: 1px solid var(--techo-hairline);
        border-radius: 14px;
      }
      .v6-pov-img-wrap {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        border-radius: 12px;
        background: var(--techo-oat);
        border: 1px solid var(--techo-hairline);
      }
      .v6-pov-img-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .v6-pov-thumb {
        width: 56px;
        height: 56px;
        border-radius: 10px;
        overflow: hidden;
        flex-shrink: 0;
        border: 1px solid var(--techo-hairline);
        background: var(--techo-oat);
      }
      .v6-pov-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .v6-hscroll {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        padding-bottom: 2px;
      }
      .v6-hscroll::-webkit-scrollbar { display: none; }
      @media (max-width: 400px) {
        .v5-card, .v6-techo-surface {
          max-width: 100%;
          box-sizing: border-box;
        }
        #passportView, #mapHomeView, #breakdownView {
          overflow-x: hidden;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // 2. Apply 1-Tap Traveler Role Preset
  function applyTravelerRole(roleId) {
    if (!window.V6_POV_DATA) return;
    const roles = window.V6_POV_DATA.getData().travelerRoles || [];
    const role = roles.find(r => r.id === roleId);
    if (!role || !role.preset) return;
    const p = role.preset;
    state.activeTravelerRole = role.id;
    state.originId = p.originId;
    state.adults = p.adults;
    state.kids = p.kids;
    state.seniors = p.seniors;
    state.rooms = p.rooms;
    state.passportTypes = [...p.passportTypes];
    state.familySafetyFilter = !!p.familySafetyFilter;
    state._userManualSafetyToggle = true;
    state.transport = p.transport;
    state.activeThemePkg = p.activeThemePkg;
    state.selectedRegions = [...p.selectedRegions];
    state._allRegionsExplicit = false;
    state.wishlistSpots = [...p.wishlistSpots];
    state.wishlistFoods = [...p.wishlistFoods];
    if (typeof saveState === "function") saveState();
    if (typeof renderPassport === "function") renderPassport();
    if (typeof showToast === "function") {
      showToast(`${role.icon} ${lObj(role.label)}`, false);
    }
  }

  // 3. Build Morning-to-Night POV Route Card HTML
  function renderMorningToNightRouteHtml(containerPrefix) {
    if (!window.V6_POV_DATA || !window.V5_ENGINE || typeof getTripDays !== "function") return "";
    const days = getTripDays();
    if (!days.length) return "";
    const dayIdx = Math.max(0, Math.min(days.length - 1, Number(state.selectedDayIdx) || 0));
    const activeBand = state.povTimeBand || "all";
    const sch = window.V5_ENGINE.computeDayScheduleV5(dayIdx);
    const bands = window.V6_POV_DATA.getData().timeBands || [];

    const items = (sch && sch.flat ? sch.flat : []).map((row) => {
      const startH = typeof row.startH === "number" ? row.startH : 10;
      const band = window.V6_POV_DATA.getTimeBandForHour(startH);
      return { row, band, startH };
    });

    const filtered = activeBand === "all"
      ? items
      : items.filter(x => x.band && x.band.id === activeBand);

    const dayPills = days.map((iso, i) => `
      <button type="button" data-povday="${i}" class="v6-pov-day-btn shrink-0 px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer transition ${i === dayIdx ? 'bg-[#3A5F4B] text-white shadow-sm' : 'bg-[#F4EFE6] text-[#2C302E] border border-[#E6DFD3]'}">
        Day ${i + 1} · ${iso.slice(5)}
      </button>
    `).join("");

    const bandPills = `
      <button type="button" data-povband="all" class="v6-pov-band-btn shrink-0 px-2.5 py-1 rounded-full text-[11px] font-extrabold cursor-pointer ${activeBand === 'all' ? 'bg-[#2C302E] text-white' : 'bg-white border border-[#E6DFD3] text-[#6E736F]'}">
        ${lCopy("allBands")} (${items.length})
      </button>
      ${bands.map(b => {
        const cnt = items.filter(x => x.band && x.band.id === b.id).length;
        return `
          <button type="button" data-povband="${b.id}" class="v6-pov-band-btn shrink-0 px-2.5 py-1 rounded-full text-[11px] font-extrabold cursor-pointer ${activeBand === b.id ? 'text-white shadow-sm' : 'bg-white border border-[#E6DFD3] text-[#2C302E]'}" style="${activeBand === b.id ? `background:${b.color};` : ''}">
            ${b.icon} ${lObj(b.label)}${cnt ? ` (${cnt})` : ''}
          </button>
        `;
      }).join("")}
    `;

    const nodesHtml = filtered.length === 0
      ? `<div class="p-4 rounded-xl bg-[#F4EFE6] border border-[#E6DFD3] text-xs font-bold text-[#6E736F] text-center">${lCopy("emptyDay")}</div>`
      : filtered.map(({ row, band, startH }) => {
          const clock = typeof fmtClock === "function" ? fmtClock(startH) : `${Math.floor(startH)}:00`;
          const driveTag = row.driveH && row.driveH > 0
            ? `<div class="flex items-center gap-1.5 text-[11px] font-bold text-[#5B7A94] pl-3 pb-1.5"><span>↓</span><span>🚙 ${lCopy("driveGap")} ~${row.driveH}h</span></div>`
            : "";

          if (row.isRest) {
            return `
              ${driveTag}
              <div class="p-3 rounded-xl bg-[#F4EFE6] border border-dashed border-[#D8CEBC] flex items-center justify-between gap-2 text-xs">
                <div class="font-extrabold text-[#3A5F4B]">☕ ${clock} · ${lCopy("restNode")}</div>
                <span class="px-2 py-0.5 rounded-full bg-white text-[10px] font-bold text-[#6E736F]">${row.durH || 1}h</span>
              </div>
            `;
          }

          const obj = row.obj;
          if (!obj) return "";
          const isSpot = row.it && row.it.kind === "spot";
          const title = typeof loc === "function" ? loc(isSpot ? obj.title : obj.name) : "";
          const pov = window.V6_POV_DATA.getPovForSpot(obj, state.lang);
          const hubName = obj.hub && typeof HUBS !== "undefined" && HUBS[obj.hub] ? loc(HUBS[obj.hub]) : "";
          const priceStr = obj.cny === 0 ? "FREE" : (typeof fmtMoney === "function" ? fmtMoney(obj.cny) : `¥${obj.cny}`);

          return `
            ${driveTag}
            <article class="v6-techo-surface p-3 space-y-2.5 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold shrink-0" style="background:${band.bg}; color:${band.color};">${band.icon} ${clock} · ${lObj(band.label)}</span>
                  ${hubName ? `<span class="text-[11px] font-bold text-[#6E736F] truncate">📍 ${hubName}</span>` : ''}
                </div>
                <span class="text-[11px] font-extrabold text-[#C45B4D] shrink-0">${priceStr}</span>
              </div>
              <div class="v6-pov-img-wrap">
                <img
                  src="${pov.imgUrl}"
                  alt="${title.replace(/"/g, "&quot;")}"
                  loading="lazy"
                  data-fb-title="${title.replace(/"/g, "&quot;")}"
                  data-fb-icon="${pov.fallbackIcon}"
                  data-fb-g1="${pov.fallbackGradient[0]}"
                  data-fb-g2="${pov.fallbackGradient[1]}"
                  onerror="window.V6_POV_DATA && window.V6_POV_DATA.handleImgError(this)"
                />
                <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#2C302E]/75 text-[#FCF9F2] text-[10px] font-bold backdrop-blur-sm">${pov.eyeLevelTag}</span>
              </div>
              <div class="space-y-0.5">
                <h4 class="font-extrabold text-sm text-[#2C302E] leading-snug">${title}</h4>
                ${pov.povCaption ? `<p class="text-xs text-[#6E736F] leading-relaxed">${pov.povCaption}</p>` : ''}
              </div>
            </article>
          `;
        }).join("");

    return `
      <section id="${containerPrefix}PovRouteCard" class="v6-techo-surface p-4 space-y-3 shadow-sm">
        <div class="space-y-0.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm sm:text-base font-extrabold text-[#2C302E]">${lCopy("routeTitle")}</h3>
            <span class="px-2 py-0.5 rounded-full bg-[#F4EFE6] border border-[#E6DFD3] text-[10px] font-extrabold text-[#3A5F4B]">DATA JSON · POV v6.0</span>
          </div>
          <p class="text-[11px] text-[#6E736F]">${lCopy("routeSub")}</p>
        </div>
        <div class="v6-hscroll">${dayPills}</div>
        <div class="v6-hscroll">${bandPills}</div>
        <div class="space-y-2.5">${nodesHtml}</div>
      </section>
    `;
  }

  function bindPovRouteControls(containerEl, rerenderFn) {
    if (!containerEl) return;
    containerEl.querySelectorAll(".v6-pov-day-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedDayIdx = Number(btn.dataset.povday) || 0;
        if (typeof saveState === "function") saveState();
        rerenderFn();
      });
    });
    containerEl.querySelectorAll(".v6-pov-band-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.povTimeBand = btn.dataset.povband || "all";
        if (typeof saveState === "function") saveState();
        rerenderFn();
      });
    });
  }

  // 4. Decorate renderPassport (Home Screen 3-Role Switcher + Progressive POV Thumbnails)
  const origRenderPassport = window.renderPassport;
  if (typeof origRenderPassport === "function") {
    window.renderPassport = function () {
      injectTechoStyles();
      origRenderPassport();
      const box = document.getElementById("passportView");
      if (!box || !window.V6_POV_DATA) return;

      const roles = window.V6_POV_DATA.getData().travelerRoles || [];
      const activeRole = state.activeTravelerRole || "family_elders";

      // Insert 3-Role Quick Persona Strip directly under Magazine-Cover Hero
      const hero = box.firstElementChild;
      if (hero && !document.getElementById("v6RoleSwitcherBar")) {
        const roleBar = `
          <div id="v6RoleSwitcherBar" class="v6-techo-surface p-3.5 space-y-2.5 shadow-sm">
            <div class="text-xs font-extrabold text-[#2C302E]">${lCopy("roleHeading")}</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              ${roles.map(r => {
                const isOn = activeRole === r.id;
                return `
                  <button type="button" data-travelerrole="${r.id}" class="v6-role-btn p-3 rounded-xl border text-left cursor-pointer transition space-y-0.5 ${isOn ? 'bg-[#EDF3EF] border-[#3A5F4B] shadow-sm' : 'bg-[#FCF9F2] border-[#E6DFD3] hover:border-[#3A5F4B]'}">
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-extrabold text-xs text-[#2C302E]">${r.icon} ${lObj(r.label)}</span>
                      ${isOn ? `<span class="px-1.5 py-0.5 rounded-full bg-[#3A5F4B] text-white text-[9px] font-extrabold">${lCopy("roleActive")}</span>` : ''}
                    </div>
                    <div class="text-[11px] text-[#6E736F] leading-snug">${lObj(r.tagline)}</div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        `;
        hero.insertAdjacentHTML("afterend", roleBar);
        box.querySelectorAll(".v6-role-btn").forEach(btn => {
          btn.addEventListener("click", () => applyTravelerRole(btn.dataset.travelerrole));
        });
      }

      // Enhance Step 2 Attraction Cards with Eye-Level POV Thumbnails + Fallback
      box.querySelectorAll(".wish-toggle-btn").forEach(btn => {
        if (btn.querySelector(".v6-pov-thumb")) return;
        const raw = btn.dataset.toggleitem || "";
        const [kind, id] = raw.split("|");
        const obj = kind === "food"
          ? (typeof RESTAURANTS !== "undefined" && RESTAURANTS.find(f => f.id === id))
          : (typeof ALL_SPOTS !== "undefined" && ALL_SPOTS.find(s => s.id === id));
        if (!obj) return;
        const pov = window.V6_POV_DATA.getPovForSpot(obj, state.lang);
        const title = typeof loc === "function" ? loc(kind === "food" ? obj.name : obj.title) : "";
        const thumbHtml = `
          <div class="v6-pov-thumb">
            <img
              src="${pov.imgUrl}"
              alt="${title.replace(/"/g, "&quot;")}"
              loading="lazy"
              data-fb-title="${title.replace(/"/g, "&quot;")}"
              data-fb-icon="${pov.fallbackIcon}"
              data-fb-g1="${pov.fallbackGradient[0]}"
              data-fb-g2="${pov.fallbackGradient[1]}"
              onerror="window.V6_POV_DATA && window.V6_POV_DATA.handleImgError(this)"
            />
          </div>
        `;
        btn.insertAdjacentHTML("afterbegin", thumbHtml);
      });
    };
  }

  // 5. Decorate renderMapHome (Tab 1: Today -> Morning-to-Night POV Route View)
  const origRenderMapHome = window.renderMapHome;
  if (typeof origRenderMapHome === "function") {
    window.renderMapHome = function () {
      injectTechoStyles();
      origRenderMapHome();
      const box = document.getElementById("mapHomeView");
      if (!box) return;
      const old = document.getElementById("todayPovRouteCard");
      if (old) old.remove();
      const html = renderMorningToNightRouteHtml("today");
      if (!html) return;
      // Place right after the top offline/quote bar so Today tab leads with Morning-to-Night POV Route
      const quoteBtn = document.getElementById("v6DashCopyQuoteBtn");
      const topBar = quoteBtn ? quoteBtn.closest(".v5-card") : box.firstElementChild;
      if (topBar) topBar.insertAdjacentHTML("afterend", html);
      else box.insertAdjacentHTML("afterbegin", html);
      bindPovRouteControls(document.getElementById("todayPovRouteCard"), window.renderMapHome);
    };
  }

  // 6. Decorate renderBreakdownView (Tab 2: Plan -> Collapsible POV Route Preview)
  const origRenderBreakdown = window.renderBreakdownView;
  if (typeof origRenderBreakdown === "function") {
    window.renderBreakdownView = function () {
      injectTechoStyles();
      origRenderBreakdown();
      const box = document.getElementById("breakdownView");
      if (!box) return;
      const old = document.getElementById("planPovRouteCard");
      if (old) old.remove();
      const html = renderMorningToNightRouteHtml("plan");
      if (!html) return;
      box.insertAdjacentHTML("afterbegin", html);
      bindPovRouteControls(document.getElementById("planPovRouteCard"), window.renderBreakdownView);
    };
  }

  // Re-render current active view once decoupled JSON finishes loading
  if (window.V6_POV_DATA && typeof window.V6_POV_DATA.onReady === "function") {
    window.V6_POV_DATA.onReady(() => {
      if (typeof state === "undefined") return;
      if (state.currentView === "passportView" && typeof window.renderPassport === "function") window.renderPassport();
      else if (state.currentView === "mapHomeView" && typeof window.renderMapHome === "function") window.renderMapHome();
      else if (state.currentView === "breakdownView" && typeof window.renderBreakdownView === "function") window.renderBreakdownView();
    });
  }

  window.V6_POV_UPGRADE = {
    applyTravelerRole,
    renderMorningToNightRouteHtml
  };
})();
