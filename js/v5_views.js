// =========================================================================
// 雪嶺杏花・新疆家族旅行手帳 V5.0 — 全部升級畫面與互動模組 (js/v5_views.js)
// 覆蓋：Phase 3 (50 景點 100 分卡), Phase 4–5 (三節奏排程/重排/休息),
//       Phase 6 (餐廳評分與附近搜尋), Phase 7 (3 酒店並排對比),
//       Phase 8 (12 類智能預算), Phase 9 (Leaflet 互動實景地圖),
//       Phase 10 (2–3 月冬季安全助手), Phase 12 (30 秒看懂首頁儀表板)
// =========================================================================

(function () {
  "use strict";

  let leafletMap = null;
  let leafletLayerGroup = null;

  function langFlags() {
    return { zh: state.lang === "zh", en: state.lang === "en", th: state.lang === "th" };
  }

  // =========================================================================
  // 升級底部導航列（清晰 6 主入口，絕不重複擁擠）
  // =========================================================================
  window.renderBottomNav = function () {
    const nav = document.getElementById("bottomNav");
    if (!nav) return;
    const show = state.configured && state.currentView !== "passportView";
    nav.classList.toggle("hidden", !show);
    if (!show) return;
    const tabs = [
      { id: "mapHomeView",      icon: "🏠", lbl: t("navHome") },
      { id: "breakdownView",    icon: "📋", lbl: t("navBreakdown") },
      { id: "mapCanvasView",    icon: "🗺️", lbl: t("navMap") },
      { id: "skiHubView",       icon: "🎿", lbl: t("navSki") },
      { id: "hotelCompareView", icon: "🏨", lbl: t("navHotels") },
      { id: "budgetView",       icon: "💰", lbl: t("navBudget") }
    ];
    nav.innerHTML = `
      <div class="max-w-3xl mx-auto grid grid-cols-6 gap-1">
        ${tabs.map(tb => {
          const active = state.currentView === tb.id;
          return `
            <button data-bnav="${tb.id}" class="flex flex-col items-center justify-center py-1.5 rounded-xl cursor-pointer transition ${active ? 'bg-[#EDF3EF] text-[#355545] border border-[#B9CEBF]' : 'text-[#5A6570] hover:bg-[#F5F2EC]'}">
              <span class="text-base leading-none">${tb.icon}</span>
              <span class="text-[11px] font-extrabold mt-0.5">${tb.lbl}</span>
            </button>
          `;
        }).join("")}
      </div>
    `;
    nav.querySelectorAll("[data-bnav]").forEach(b => b.addEventListener("click", () => showView(b.dataset.bnav)));
  };

  // =========================================================================
  // Phase 12: 30 秒看懂首頁儀表板 (取代原本靜態按鈕牆 mapHomeView)
  // =========================================================================
  window.renderMapHome = function () {
    ensureDayPlans(false);
    window.V5_ENGINE.ensureV5State();
    const { zh, th } = langFlags();
    const od = getOriginDisplay();
    const days = getTripDays();
    const bud5 = window.V5_ENGINE.computeBudgetV5();
    const dayIdx = Math.min(state.selectedDayIdx || 0, Math.max(0, days.length - 1));
    const sch = window.V5_ENGINE.computeDayScheduleV5(dayIdx);
    const dl = getSeasonDaylight(sch.iso);
    const nextItem = sch.flat.find(r => !r.isRest && r.obj);
    const nextName = nextItem ? (nextItem.it.kind === "spot" ? loc(nextItem.obj.title) : loc(nextItem.obj.name)) : (zh ? "輕鬆自由時間" : th ? "เวลาอิสระ" : "Free Time");

    const box = document.getElementById("mapHomeView");
    box.innerHTML = `
      <!-- 30 秒今日總覽主卡 -->
      <div class="v5-card p-5 sm:p-6 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-1.5 text-xs font-extrabold">
              <span class="px-2.5 py-0.5 rounded-full bg-[#EDF3EF] text-[#355545]">${od.flag} ${od.code} → URC</span>
              <span class="px-2.5 py-0.5 rounded-full bg-[#F5EFE6] text-[#7A5B3E]">📅 ${state.startDate} ~ ${state.endDate} (${days.length}${t("dayWord")})</span>
              <span class="px-2.5 py-0.5 rounded-full bg-[#F9EAE8] text-[#A84338]">👨‍👩‍👧‍👦 ${bud5.pax} ${t("paxUnit")} (${state.rooms}R)</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-[#2B353F]">${t("v5DashTitle")}</h2>
          </div>
          <div class="flex flex-wrap gap-2">
            <button data-goto="breakdownView" class="px-4 py-2 rounded-full text-xs font-extrabold bg-[#4F6F5F] text-white shadow-sm cursor-pointer">📋 ${t("navBreakdown")}</button>
            <button data-goto="mapCanvasView" class="px-4 py-2 rounded-full text-xs font-extrabold bg-[#C85A4B] text-white shadow-sm cursor-pointer">🗺️ ${t("navMap")}</button>
          </div>
        </div>

        <!-- 4 格即時重點指標（今日行程・下一站・歷史天氣・今日車程與預算） -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] space-y-1">
            <div class="font-extrabold text-[#5E7A6B]">📍 ${zh ? `Day ${dayIdx + 1} 下一站` : th ? `จุดหมายถัดไป Day ${dayIdx + 1}` : `Day ${dayIdx + 1} Next Stop`}</div>
            <div class="font-extrabold text-sm text-[#2B353F] line-clamp-2">${nextName}</div>
            <div class="text-[#6B747D]">${nextItem ? `🕒 ${fmtClock(nextItem.startH)}–${fmtClock(nextItem.endH)}` : sch.iso}</div>
          </div>

          <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] space-y-1">
            <div class="font-extrabold text-[#8A6112]">☀️ ${zh ? "季節天氣參考" : th ? "สภาพอากาศตามฤดูกาล" : "Seasonal Weather"} <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#F3E9D2]">${t("badgeHistorical")}</span></div>
            <div class="font-bold text-[#2B353F]">🌅 ${dl.sunrise} – 🌇 ${dl.sunset}</div>
            <div class="text-[#6B747D] line-clamp-2">${dl.temp}</div>
          </div>

          <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] space-y-1">
            <div class="font-extrabold text-[#3A5A78]">🚗 ${zh ? `Day ${dayIdx + 1} 車程與距離` : th ? `ระยะทาง Day ${dayIdx + 1}` : `Day ${dayIdx + 1} Travel`}</div>
            <div class="font-extrabold text-base text-[#2B353F]">${sch.totalKm} km · ${sch.totalDriveH}h</div>
            <div class="text-[#6B747D]">+${sch.bufferPct}% ${zh ? "冬季緩衝" : th ? "เผื่อเวลาหน้าหนาว" : "winter buffer"}</div>
          </div>

          <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] space-y-1">
            <div class="font-extrabold text-[#A84338]">💰 ${zh ? `Day ${dayIdx + 1} 估算支出` : th ? `ค่าใช้จ่าย Day ${dayIdx + 1}` : `Day ${dayIdx + 1} Est. Spend`}</div>
            <div class="font-extrabold text-base text-[#2B353F]">${window.V5_ENGINE.fmtCurV5(sch.totalSpendCny)}</div>
            <div class="text-[#6B747D]">${zh ? "全程總計" : th ? "รวมทั้งทริป" : "Trip Total"}: ${window.V5_ENGINE.fmtCurV5(bud5.totalCny, false)}</div>
          </div>
        </div>

        <!-- 重要冬季安全提醒條 -->
        <div class="p-3.5 rounded-2xl bg-[#FDF4F2] border border-[#EBC9C3] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="font-bold text-[#8E352B]">⚠️ ${dl.trafficTip}</div>
          <button data-goto="transportView" class="px-3 py-1 rounded-full bg-white border border-[#E2B5AD] font-extrabold text-[#8E352B] cursor-pointer shrink-0">❄️ ${t("navWinter")} &amp; SOS</button>
        </div>
      </div>

      <!-- 全部 8 大功能模組 1-Tap 入口 -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        ${[
          { id: "breakdownView",    icon: "📋", title: t("navBreakdown"), sub: zh ? "全行程時間表＋3節奏" : th ? "ตารางทั้งทริป + 3 จังหวะ" : "Full Timeline & 3 Paces" },
          { id: "mapCanvasView",    icon: "🗺️", title: t("navMap"),       sub: zh ? "實景路線＋機場火車站" : th ? "แผนที่สด & เส้นทาง" : "Live Route & POI Map" },
          { id: "backupVaultView",  icon: "🏔️", title: t("navVault"),     sub: zh ? `50 景點 100 分評分庫` : th ? "ที่เที่ยว 50 แห่ง (100 คะแนน)" : "50 Sights · 100-Pt Score" },
          { id: "foodLibraryView",  icon: "🍜", title: t("navFood"),      sub: zh ? "26 餐廳評分＋附近搜尋" : th ? "ร้านอาหาร 26 แห่ง + ใกล้ฉัน" : "26 Dining + Nearby Finder" },
          { id: "hotelCompareView", icon: "🏨", title: t("navHotels"),    sub: zh ? "16 酒店＋3 間並排對比" : th ? "เทียบโรงแรมสูงสุด 3 แห่ง" : "Compare up to 3 Hotels" },
          { id: "skiHubView",       icon: "🎿", title: t("navSki"),       sub: zh ? "6 大雪場・溫泉與租借" : th ? "6 ลานสกี ออนเซ็น & เช่าชุด" : "6 Ski Resorts & Rentals" },
          { id: "budgetView",       icon: "💰", title: t("navBudget"),    sub: zh ? "12 類智能預算＋餘額" : th ? "งบประมาณ 12 หมวด" : "12-Cat Budget & Cap" },
          { id: "transportView",    icon: "❄️", title: t("navWinter"),    sub: zh ? "2–3月冬季安全＆緊急電話" : th ? "ความปลอดภัย & เบอร์ฉุกเฉิน" : "Winter Warnings & SOS" }
        ].map(c => `
          <button data-goto="${c.id}" class="v5-card p-4 text-left cursor-pointer hover:border-[#4F6F5F] transition space-y-1">
            <div class="text-2xl">${c.icon}</div>
            <div class="font-extrabold text-sm text-[#2B353F]">${c.title}</div>
            <div class="text-[11px] text-[#68737D] font-bold">${c.sub}</div>
          </button>
        `).join("")}
      </div>
    `;

    box.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => showView(b.dataset.goto)));
  };

  // =========================================================================
  // Phase 4 & 5: 升級全行程互動 Breakdown（3 種節奏＋自訂出發時間＋km/停車/緩衝＋上下重排＋加休息）
  // =========================================================================
  window.renderBreakdownView = function () {
    ensureDayPlans(false);
    window.V5_ENGINE.ensureV5State();
    const { zh, th } = langFlags();
    const od = getOriginDisplay();
    const days = getTripDays();
    const bud5 = window.V5_ENGINE.computeBudgetV5();
    const box = document.getElementById("breakdownView");

    const schedules = days.map((_, i) => window.V5_ENGINE.computeDayScheduleV5(i));
    const totalTripKm = schedules.reduce((a, s) => a + s.totalKm, 0);
    const totalTripDrive = Math.round(schedules.reduce((a, s) => a + s.totalDriveH, 0) * 10) / 10;
    const totalIssues = schedules.reduce((a, s) => a + s.issues + (s.crowded ? 1 : 0), 0);

    function statusPill(row) {
      if (row.isRest) return `<span class="px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#7A5B3E] font-bold">☕ ${row.stayH}h</span>`;
      const hrsTxt = `${fmtClock(row.hrs.openH)}–${fmtClock(row.hrs.closeH)}`;
      if (row.status === "closed_day") return `<span class="px-2 py-0.5 rounded-full bg-[#FBE7E5] text-[#B42318] font-extrabold">${t("statusClosedDay")}</span>`;
      if (row.status === "after_close") return `<span class="px-2 py-0.5 rounded-full bg-[#FBE7E5] text-[#B42318] font-extrabold">${t("statusAfterClose")} (${row.statusDetail})</span>`;
      if (row.status === "wait") return `<span class="px-2 py-0.5 rounded-full bg-[#FEF4DC] text-[#8A6112] font-extrabold">${t("statusWait")} ${row.statusDetail}</span>`;
      return `<span class="px-2 py-0.5 rounded-full bg-[#E8F2EC] text-[#2F6248] font-bold">${t("statusOpen")} ${hrsTxt}</span>`;
    }

    box.innerHTML = `
      <div class="v5-card p-4 sm:p-5 space-y-3">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-1.5 text-xs font-extrabold">
              <span class="px-2.5 py-0.5 rounded-full bg-[#EDF3EF] text-[#355545]">${od.flag} ${od.code} → URC</span>
              <span class="px-2.5 py-0.5 rounded-full bg-[#F5EFE6] text-[#7A5B3E]">📏 ${totalTripKm.toLocaleString()} km · 🚗 ${totalTripDrive}h</span>
              <span class="px-2.5 py-0.5 rounded-full ${totalIssues === 0 ? 'bg-[#E8F2EC] text-[#2F6248]' : 'bg-[#FBE7E5] text-[#B42318]'}">${totalIssues === 0 ? t("healthOk") : `${totalIssues} ${t("healthWarn")}`}</span>
            </div>
            <h2 class="text-lg sm:text-2xl font-extrabold text-[#2B353F]">${t("bdTitle")} · ${state.tripName}</h2>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button id="bdOptimizeAllBtn" class="px-4 py-2 rounded-full text-xs font-extrabold bg-[#4F6F5F] text-white shadow-sm cursor-pointer">${t("optimizeAllBtn")}</button>
            <button id="bdGoMapCanvasBtn" class="px-3.5 py-2 rounded-full text-xs font-extrabold bg-[#F5EFE6] border border-[#DDD2C0] text-[#5C4630] cursor-pointer">🗺️ ${t("navMap")}</button>
          </div>
        </div>

        <!-- Phase 4: 三種旅行節奏切換器（15%–25% 冬季緩衝） -->
        <div class="pt-2.5 border-t border-dashed border-[#E6DFD3] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-extrabold text-[#495661]">${t("v5PaceLbl")}：</span>
          <div class="flex flex-wrap gap-1.5">
            ${[
              { id: "relaxed", lbl: t("paceRelaxed") },
              { id: "normal", lbl: t("paceNormal") },
              { id: "intensive", lbl: t("paceIntensive") }
            ].map(p => `
              <button data-setpace="${p.id}" class="pace-btn px-3 py-1 rounded-full font-extrabold border cursor-pointer ${state.pace===p.id ? 'bg-[#4F6F5F] text-white border-[#4F6F5F]' : 'bg-white border-[#DDD5C7] text-[#4A5560]'}">${p.lbl}</button>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="space-y-4">
        ${days.map((iso, dIdx) => {
          const dp = state.dayPlans[dIdx];
          const sch = schedules[dIdx];
          const dl = getSeasonDaylight(iso);
          const transitInfo = getTransitBadge(sch.startHub, sch.endHub);
          return `
            <div class="v5-card p-4 sm:p-5 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-dashed border-[#E6DFD3]">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-2.5 py-0.5 rounded-full bg-[#2B353F] text-white text-xs font-extrabold">Day ${dIdx + 1}</span>
                  <span class="font-extrabold text-sm sm:text-base text-[#2B353F]">${formatDateLoc(iso)}</span>
                  <span class="px-2 py-0.5 rounded-full bg-[#EDF3EF] text-[#355545] text-[11px] font-extrabold">📍 ${loc(HUBS[sch.startHub])} → ${loc(HUBS[sch.endHub])}</span>
                  <span class="px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#7A5B3E] text-[11px] font-extrabold">📏 ${sch.totalKm}km · 🚗 ${sch.totalDriveH}h (+${sch.bufferPct}%)</span>
                  <span class="px-2 py-0.5 rounded-full bg-[#FDF4F2] text-[#A84338] text-[11px] font-extrabold">💰 ${window.V5_ENGINE.fmtCurV5(sch.totalSpendCny, false)}</span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                  <label class="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-[#E2DACE] text-[#4A5560]">
                    ⏰ <input type="time" data-depday="${dIdx}" value="${sch.depStr}" class="dep-time-inp bg-transparent font-extrabold outline-none w-[62px]" />
                  </label>
                  <details class="relative">
                    <summary class="list-none px-2.5 py-1 rounded-full bg-[#EDF3EF] text-[#2F5241] border border-[#C6D8CC] cursor-pointer select-none">+ ${zh ? "加插項目" : th ? "เพิ่มรายการ" : "Add Item"} ▾</summary>
                    <div class="absolute right-0 mt-1 w-36 p-1.5 rounded-2xl bg-white border border-[#E5DEC9] shadow-lg z-30 flex flex-col gap-1">
                      <button data-bdadd="spot" data-bdday="${dIdx}" class="bd-add-btn w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-[#EDF3EF] text-[#2F5241] cursor-pointer">🏔️ ${zh ? "加插景點" : th ? "เพิ่มที่เที่ยว" : "Add Spot"}</button>
                      <button data-bdadd="food" data-bdday="${dIdx}" class="bd-add-btn w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-[#F5EFE6] text-[#7A5B3E] cursor-pointer">🍜 ${zh ? "加插餐廳" : th ? "เพิ่มร้านอาหาร" : "Add Dining"}</button>
                      <button data-bdrest="${dIdx}" class="bd-rest-btn w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-[#FAF8F4] text-[#5C4630] cursor-pointer">☕ ${zh ? "休息／用餐" : th ? "พักผ่อน/ทานข้าว" : "Rest / Meal"}</button>
                    </div>
                  </details>
                  <details class="relative">
                    <summary class="list-none px-2.5 py-1 rounded-full bg-white border border-[#DDD5C7] text-[#4A5560] cursor-pointer select-none">⋯ ${zh ? "更多" : th ? "เพิ่มเติม" : "More"}</summary>
                    <div class="absolute right-0 mt-1 w-40 p-1.5 rounded-2xl bg-white border border-[#E5DEC9] shadow-lg z-30 flex flex-col gap-1">
                      <button data-bdlock="${dIdx}" class="bd-lock-btn w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-[#FAF8F4] text-[#2B353F] cursor-pointer">${dp.locked ? '🔒 ' + (zh ? '已鎖定當日' : th ? 'ล็อกวันนี้แล้ว' : 'Unlock Day') : '🔓 ' + (zh ? '鎖定當日行程' : th ? 'ล็อกวันนี้' : 'Lock Day')}</button>
                      <button data-bddetail="${dIdx}" class="bd-detail-btn w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-[#EDF3EF] text-[#355545] cursor-pointer">${t("switchDailyBtn")}</button>
                    </div>
                  </details>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                <span class="px-2.5 py-0.5 rounded-full bg-[#FFFDF4] border border-[#EFE2B8] text-[#8A6112]">☀️ ${dl.sunrise}–${dl.sunset}</span>
                ${transitInfo ? `<span class="px-2.5 py-0.5 rounded-full bg-[#F2F6FA] border border-[#D4E2EE] text-[#32516D]">${transitInfo}</span>` : ''}
                <button data-bdnearby="${dIdx}" class="bd-nearby-btn px-2.5 py-0.5 rounded-full bg-[#FDF4F2] border border-[#EBC9C3] text-[#A84338] cursor-pointer">🍜 ${zh ? "附近餐廳" : th ? "ร้านใกล้เคียง" : "Nearby Food"}</button>
              </div>

              ${sch.crowded ? `<div class="p-2.5 rounded-xl bg-[#FDF4F2] border border-[#EBC9C3] text-xs font-extrabold text-[#A84338]">${sch.advice}</div>` : ''}

              ${sch.flat.length === 0 ? `
                <div class="text-xs text-[#7D868E] font-bold py-2 text-center">${t("emptySlot")}</div>
              ` : `
                <div class="space-y-2">
                  ${sch.flat.map((row, rIdx) => {
                    const isRest = row.isRest;
                    const isSpot = !isRest && row.it.kind === "spot";
                    const title = isRest ? loc(row.title) : (row.obj ? (isSpot ? loc(row.obj.title) : loc(row.obj.name)) : row.it.refId);
                    const priceTxt = isRest ? "" : (!row.obj || row.obj.cny === 0 ? "FREE" : window.V5_ENGINE.fmtCurV5(row.obj.cny));
                    return `
                      <div class="p-3 rounded-2xl bg-[#FAF9F6] border ${row.status === 'closed_day' || row.status === 'after_close' ? 'border-[#D98276] bg-[#FDF5F4]' : 'border-[#E6DFD3]'} flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div class="space-y-1 min-w-0 flex-1">
                          <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span class="px-2 py-0.5 rounded-full bg-[#2B353F] text-white font-extrabold">🕒 ${fmtClock(row.startH)}–${fmtClock(row.endH)}</span>
                            ${!isRest && row.km > 0 ? `<span class="px-2 py-0.5 rounded-full bg-[#EDF3EF] text-[#355545] font-bold">🚗 ${row.km}km · ${row.driveH}h (+${row.bufferMin}m ${zh ? "緩衝" : "buf"} / ${row.parkWalkWaitMin}m ${zh ? "泊車步行" : "park/walk"})</span>` : ''}
                            ${statusPill(row)}
                          </div>
                          <div class="flex flex-wrap items-center gap-2">
                            <span class="font-extrabold text-sm text-[#2B353F]">${title}</span>
                            ${priceTxt ? `<span class="text-xs font-extrabold text-[#A84338]">${priceTxt}</span>` : ''}
                            ${row.obj ? `<a href="${mapsUrl(row.obj.cn)}" target="_blank" rel="noopener noreferrer" class="text-xs font-extrabold text-[#4F6F5F] hover:underline">${mapBtnLabel()}</a>` : ''}
                          </div>
                        </div>
                        <div class="flex items-center gap-1 shrink-0 text-[11px] font-extrabold">
                          ${rIdx > 0 ? `<button data-bdmv="${dIdx}|${row.slotKey}|${row.idxInSlot}|-1" class="bd-mv-btn px-2 py-1 rounded-full bg-white border border-[#DDD5C7] cursor-pointer" title="Move Up">↑</button>` : ''}
                          ${rIdx < sch.flat.length - 1 ? `<button data-bdmv="${dIdx}|${row.slotKey}|${row.idxInSlot}|1" class="bd-mv-btn px-2 py-1 rounded-full bg-white border border-[#DDD5C7] cursor-pointer" title="Move Down">↓</button>` : ''}
                          ${!isRest ? `<button data-bdswap="${dIdx}|${row.slotKey}|${row.it.kind}|${row.idxInSlot}" class="bd-swap-btn px-2.5 py-1 rounded-full bg-white border border-[#C6D8CC] text-[#355545] cursor-pointer">${t("swapShort")}</button>` : ''}
                          <button data-bdrm="${dIdx}|${row.slotKey}|${row.idxInSlot}" class="bd-rm-btn px-2 py-1 rounded-full bg-[#FDF4F2] border border-[#EBC9C3] text-[#B42318] cursor-pointer">${t("rmShort")}</button>
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>
              `}

              <div class="p-2.5 rounded-2xl bg-[#F5EFE6] border border-[#E5D9C6] flex flex-wrap items-center justify-between gap-2 text-xs">
                ${dp.hotel ? `
                  <div class="flex flex-wrap items-center gap-2 font-bold text-[#5C4630]">
                    <span>🏨 <strong>${loc(dp.hotel.name)}</strong> (${loc(HUBS[dp.hotel.hub])})</span>
                    <span>· ${window.V5_ENGINE.fmtCurV5(dp.hotel.cny)} × ${state.rooms}R</span>
                    <a href="${mapsUrl(dp.hotel.cn)}" target="_blank" rel="noopener noreferrer" class="text-[#4F6F5F] hover:underline">${mapBtnLabel()}</a>
                  </div>
                  <button data-bdhotel="${dIdx}" class="bd-hotel-btn px-3 py-1 rounded-full bg-white border border-[#D8C5A8] font-extrabold text-[#5C4630] cursor-pointer">${t("changeHotel")}</button>
                ` : `<div class="font-extrabold text-[#355545]">${t("returnDayHotel")} (${state.inFlightNo} · ${state.inDepTime})</div>`}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    document.getElementById("bdOptimizeAllBtn").addEventListener("click", optimizeWholeTrip);
    document.getElementById("bdGoMapCanvasBtn").addEventListener("click", () => showView("mapCanvasView"));
    box.querySelectorAll(".pace-btn").forEach(b => b.addEventListener("click", () => { state.pace = b.dataset.setpace; saveState(); renderBreakdownView(); }));
    box.querySelectorAll(".dep-time-inp").forEach(inp => inp.addEventListener("change", e => {
      if (!e.target.value) return;
      state.dayDepartTimes[Number(e.target.dataset.depday)] = e.target.value;
      saveState(); renderBreakdownView();
    }));
    box.querySelectorAll(".bd-add-btn").forEach(b => b.addEventListener("click", () => openItemPicker(Number(b.dataset.bdday), b.dataset.bdadd === "food" ? "evening" : "afternoon", b.dataset.bdadd, -1)));
    box.querySelectorAll(".bd-rest-btn").forEach(b => b.addEventListener("click", () => window.V5_ENGINE.addRestBreakToDay(Number(b.dataset.bdrest))));
    box.querySelectorAll(".bd-mv-btn").forEach(b => b.addEventListener("click", () => {
      const [d, sk, i, dir] = b.dataset.bdmv.split("|");
      window.V5_ENGINE.moveItemInDay(Number(d), sk, Number(i), Number(dir));
    }));
    box.querySelectorAll(".bd-swap-btn").forEach(b => b.addEventListener("click", () => {
      const [d, sk, kind, i] = b.dataset.bdswap.split("|");
      openItemPicker(Number(d), sk, kind, Number(i));
    }));
    box.querySelectorAll(".bd-rm-btn").forEach(b => b.addEventListener("click", () => {
      const [d, sk, i] = b.dataset.bdrm.split("|");
      pushUndo();
      state.dayPlans[Number(d)].slots[sk].splice(Number(i), 1);
      rippleUpdateFrom(Number(d));
      renderBreakdownView();
    }));
    box.querySelectorAll(".bd-lock-btn").forEach(b => b.addEventListener("click", () => {
      const d = Number(b.dataset.bdlock);
      state.dayPlans[d].locked = !state.dayPlans[d].locked;
      saveState(); renderBreakdownView();
    }));
    box.querySelectorAll(".bd-detail-btn").forEach(b => b.addEventListener("click", () => {
      state.selectedDayIdx = Number(b.dataset.bddetail);
      saveState();
      showView("itineraryView");
    }));
    box.querySelectorAll(".bd-hotel-btn").forEach(b => b.addEventListener("click", () => {
      const d = Number(b.dataset.bdhotel);
      pushUndo();
      openHotelPicker(d, () => { rippleUpdateFrom(d, true); renderBreakdownView(); });
    }));
    box.querySelectorAll(".bd-nearby-btn").forEach(b => b.addEventListener("click", () => {
      state.selectedDayIdx = Number(b.dataset.bdnearby);
      state.foodSmartFilter = "nearby";
      showView("foodLibraryView");
    }));
  };

  // =========================================================================
  // Phase 3: 50 景點標準化 21 欄資訊卡 ＋ 100 分可解釋評分庫 (renderBackupVault)
  // =========================================================================
  window.renderBackupVault = function () {
    const box = document.getElementById("backupVaultView");
    const { zh, th } = langFlags();
    const days = getTripDays();
    const { spotUsed } = getUsageMap(-1);
    const vtabs = [
      { id: "all", lbl: `${t("filterAll")} (${ALL_SPOTS.length})` },
      { id: "ski", lbl: t("filterSki") },
      { id: "snow", lbl: t("filterSnow") },
      { id: "blossom", lbl: t("filterBlossom") },
      { id: "indoor", lbl: t("filterIndoor") },
      { id: "culture", lbl: t("filterCulture") },
      { id: "easy", lbl: t("filterEasy") },
      { id: "lowalt", lbl: t("filterLowAlt") }
    ];
    const enriched = ALL_SPOTS.map((s, idx) => window.V5_DATA.enrichSpotV5(s, idx)).filter(s => {
      if (state.vaultFilter === "easy") return !!s.wheelchair || !!s.easyWalk;
      if (state.vaultFilter === "lowalt") return (s.altM || 0) < 2500;
      return state.vaultFilter === "all" ? true : s.cat === state.vaultFilter;
    }).sort((a, b) => b.scores.total - a.scores.total);

    box.innerHTML = `
      <div class="v5-card p-5 space-y-3">
        <h2 class="text-xl font-extrabold text-[#2B353F]">🏔️ ${zh ? `新疆 ${ALL_SPOTS.length} 景點智能評分庫（100 分制・21 欄標準卡）` : th ? `คลังที่เที่ยวซินเจียง ${ALL_SPOTS.length} แห่ง (คะแนนเต็ม 100)` : `${ALL_SPOTS.length} Xinjiang Attractions · 100-Point Standardized Cards`}</h2>
        <p class="text-xs text-[#616C75]">${zh ? "評分按「美景25＋獨特20＋攝影15＋文化10＋季節15＋無障礙10＋親子5」透明計算，絕無虛構評論；未核實細節均標註需現場核實。" : "Transparent 100-pt rubric (Scenic 25 + Unique 20 + Photo 15 + Culture 10 + Season 15 + Access 10 + Family 5). No fabricated reviews."}</p>
        <div class="flex flex-wrap gap-1.5">
          ${vtabs.map(f => `<button data-vf="${f.id}" class="vf-btn px-3 py-1.5 rounded-full text-xs font-extrabold border cursor-pointer ${state.vaultFilter===f.id ? 'bg-[#4F6F5F] text-white border-[#4F6F5F]' : 'bg-white border-[#DDD5C7] text-[#4A5560]'}">${f.lbl}</button>`).join("")}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${enriched.map(s => {
          const m = s.meta[state.lang] || s.meta.zh;
          const prioBadge = s.priority === "must"
            ? `<span class="px-2 py-0.5 rounded-full bg-[#E8F2EC] text-[#2F6248] font-extrabold">${t("priorityMust")}</span>`
            : s.priority === "optional"
            ? `<span class="px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#7A5B3E] font-extrabold">${t("priorityOpt")}</span>`
            : `<span class="px-2 py-0.5 rounded-full bg-[#F1F3F5] text-[#616C75] font-extrabold">${t("priorityLow")}</span>`;
          return `
            <div class="v5-card p-4 space-y-2.5 text-xs flex flex-col justify-between">
              <div class="space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="flex flex-wrap items-center gap-1.5 mb-1">
                      <span class="px-2 py-0.5 rounded-full bg-[#2B353F] text-white font-extrabold">${s.scores.total}/100 ★${s.scores.stars}</span>
                      ${prioBadge}
                      <span class="px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#5C4630] font-bold">📍 ${loc(HUBS[s.hub])}</span>
                    </div>
                    <h3 class="font-extrabold text-sm sm:text-base text-[#2B353F]">${loc(s.title)}</h3>
                    <div class="text-[11px] text-[#6B747D]">${s.title.en} · ${s.title.th}</div>
                  </div>
                  <div class="text-right shrink-0 font-extrabold text-[#A84338]">${s.cny === 0 ? 'FREE' : window.V5_ENGINE.fmtCurV5(s.cny, false)}</div>
                </div>

                <p class="text-[#495661] leading-relaxed">${loc(s.desc)}</p>

                <!-- 100 分拆解條（完整三語） -->
                <div class="flex flex-wrap gap-1 text-[10px] font-bold text-[#4A5560]">
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F2EC]">${zh ? "美景" : th ? "วิว" : "Scenic"} ${s.scores.scenic}/25</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F2EC]">${zh ? "獨特" : th ? "เอกลักษณ์" : "Unique"} ${s.scores.unique}/20</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F2EC]">${zh ? "攝影" : th ? "ถ่ายรูป" : "Photo"} ${s.scores.photo}/15</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F2EC]">${zh ? "季節" : th ? "ฤดูกาล" : "Season"} ${s.scores.season}/15</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F2EC]">${zh ? "文化" : th ? "วัฒนธรรม" : "Culture"} ${s.scores.culture}/10</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F2EC]">${zh ? "無障礙" : th ? "เข้าถึงง่าย" : "Access"} ${s.scores.access}/10</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F2EC]">${zh ? "親子" : th ? "ครอบครัว" : "Family"} ${s.scores.family}/5</span>
                </div>

                <details class="rounded-xl bg-[#FAF8F4] border border-[#E6DFD3] p-2.5">
                  <summary class="font-extrabold text-[#355545] cursor-pointer">📋 ${zh ? "展開完整 21 欄資訊（GPS・開放時間・季節警告・核實來源）" : th ? "ดูข้อมูลครบ 21 ช่อง (GPS / เวลาเปิด / คำเตือน)" : "View Full 21-Field Card (GPS · Hours · Warnings · Source)"}</summary>
                  <div class="mt-2 space-y-1 text-[11px] text-[#4A5560]">
                    <div><strong>GPS:</strong> ${s.gps.lat}, ${s.gps.lng} (${s.gps.verified ? t("badgeVerified") : t("badgeVerify")})</div>
                    <div><strong>💡 ${zh ? "為何值得" : "Why visit"}:</strong> ${m.worth}</div>
                    <div><strong>🕒 ${zh ? "建議停留 / 最佳時段" : "Duration / Best time"}:</strong> ${s.hours.stayH}h · ${m.bestTime}</div>
                    <div><strong>🚪 ${zh ? "參考開放時間" : "Est. Hours"}:</strong> ${fmtClock(s.hours.openH)}–${fmtClock(s.hours.closeH)} (${t("lastEntryLbl")} ${fmtClock(s.hours.lastEntryH)}) · ${m.closureNote}</div>
                    <div><strong>📸 ${zh ? "攝影貼士" : "Photo"}:</strong> ${m.photoTip}</div>
                    <div><strong>🌦️ ${zh ? "季節適宜度" : "Season"}:</strong> ${m.seasonNote}</div>
                    <div><strong>🥾 ${zh ? "體力難度 / 海拔" : "Difficulty / Alt"}:</strong> ${s.difficulty.toUpperCase()} · ${s.altM || 1000}m · ${s.wheelchair ? "♿ OK" : (s.easyWalk ? "👟 Easy" : "🥾 Moderate")}</div>
                    <div><strong>🚌 ${zh ? "景區接駁估算" : "Est. Shuttle"}:</strong> ${s.shuttleCny > 0 ? window.V5_ENGINE.fmtCurV5(s.shuttleCny) : "¥0 / " + t("badgeVerify")}</div>
                    <div class="text-[#A84338]"><strong>⚠️ ${zh ? "警告" : "Warning"}:</strong> ${m.warning}</div>
                    <div class="text-[#7B848C]"><strong>📚 ${zh ? "來源／核實日" : "Source / Verified"}:</strong> ${m.source} (${s.lastVerified})</div>
                  </div>
                </details>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E6DFD3]">
                <a href="${mapsUrl(s.cn)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-[#4F6F5F] hover:underline">${mapBtnLabel()}</a>
                <div class="flex items-center gap-1.5">
                  ${spotUsed[s.id] ? `<span class="px-2 py-0.5 rounded-full bg-[#EDF3EF] text-[#355545] font-bold">Day ${spotUsed[s.id]}</span>` : ''}
                  <select data-pinday="${s.id}" class="px-2 py-1 rounded-full bg-[#FAF8F4] border border-[#DDD5C7] font-extrabold">
                    ${days.map((_, i) => `<option value="${i}">Day ${i + 1}</option>`).join("")}
                  </select>
                  <button data-pinspot="${s.id}" class="pin-spot-btn px-3 py-1 rounded-full bg-[#4F6F5F] text-white font-extrabold cursor-pointer">📌 ${zh ? "加入" : "Add"}</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    box.querySelectorAll(".vf-btn").forEach(b => b.addEventListener("click", () => { state.vaultFilter = b.dataset.vf; renderBackupVault(); }));
    box.querySelectorAll(".pin-spot-btn").forEach(b => b.addEventListener("click", () => {
      const sid = b.dataset.pinspot;
      const dIdx = Number(box.querySelector(`[data-pinday="${sid}"]`).value);
      pushUndo();
      state.dayPlans[dIdx].slots.afternoon.push({ kind: "spot", refId: sid, pinned: true });
      rippleUpdateFrom(dIdx);
      showView("breakdownView");
    }));
  };

  // =========================================================================
  // Phase 6: 餐廳智能資料庫（加權評分＋6 大篩選＋搜尋當日附近 3–5 間餐廳）
  // =========================================================================
  window.renderFoodLibrary = function () {
    window.V5_ENGINE.ensureV5State();
    const { zh, th } = langFlags();
    const box = document.getElementById("foodLibraryView");
    const days = getTripDays();
    const curDayIdx = Math.min(state.selectedDayIdx || 0, Math.max(0, days.length - 1));
    const nearby5 = window.V5_ENGINE.findNearbyRestaurants(curDayIdx, 5);
    const pax = Math.max(1, (state.adults || 0) + (state.kids || 0) + (state.seniors || 0));

    const smartTabs = [
      { id: "all",        lbl: zh ? `全部 (${RESTAURANTS.length})` : `All (${RESTAURANTS.length})` },
      { id: "nearby",     lbl: zh ? `📍 Day ${curDayIdx + 1} 路線附近 (5)` : `📍 Near Day ${curDayIdx + 1} (5)` },
      { id: "best_local", lbl: zh ? "🏆 最佳地道新疆菜" : "🏆 Best Local" },
      { id: "best_value", lbl: zh ? "💎 高性價比" : "💎 Best Value" },
      { id: "family",     lbl: zh ? "👨‍👩‍👧 親子長輩友善" : "👨‍👩‍👧 Family" },
      { id: "quick",      lbl: zh ? "⚡ 快餐簡餐" : "⚡ Quick Meals" },
      { id: "premium",    lbl: zh ? "✨ 精緻暖鍋宴" : "✨ Premium" }
    ];

    let list = state.foodSmartFilter === "nearby"
      ? nearby5
      : RESTAURANTS.map((f, idx) => window.V5_DATA.enrichFoodV5(f, idx)).filter(f => {
          if (!matchesDietary(f)) return false;
          if (state.foodSmartFilter === "all") return true;
          return !!f.tagsV5[state.foodSmartFilter];
        }).sort((a, b) => b.scores.total - a.scores.total);

    box.innerHTML = `
      <div class="v5-card p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-xl font-extrabold text-[#2B353F]">🍜 ${zh ? "新疆餐廳智能資料庫（加權評分＋附近 3–5 間搜尋）" : th ? "คลังร้านอาหารอัจฉริยะ + ค้นหาร้านใกล้เส้นทาง" : "Xinjiang Restaurant Intelligence & Nearby Finder"}</h2>
            <p class="text-xs text-[#616C75]">${zh ? "評分權重：食物 30%＋地道 20%＋性價比 15%＋衛生 15%＋便利 10%＋親子 10%（絕不虛構評論）" : "Weighted score: Food 30% + Local 20% + Value 15% + Hygiene 15% + Location 10% + Family 10%."}</p>
          </div>
          <div class="flex items-center gap-1.5 text-xs">
            <select id="foodNearDaySel" class="px-2.5 py-1.5 rounded-full bg-[#FAF8F4] border border-[#DDD5C7] font-extrabold">
              ${days.map((_, i) => `<option value="${i}" ${i===curDayIdx ? 'selected' : ''}>Day ${i + 1}</option>`).join("")}
            </select>
            <button id="foodFindNearBtn" class="px-3.5 py-1.5 rounded-full bg-[#C85A4B] text-white font-extrabold cursor-pointer">${t("findNearbyBtn")}</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${smartTabs.map(tb => `<button data-fsf="${tb.id}" class="fsf-btn px-3 py-1.5 rounded-full text-xs font-extrabold border cursor-pointer ${state.foodSmartFilter===tb.id ? 'bg-[#4F6F5F] text-white border-[#4F6F5F]' : 'bg-white border-[#DDD5C7] text-[#4A5560]'}">${tb.lbl}</button>`).join("")}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
        ${list.map(f => `
          <div class="v5-card p-4 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex flex-wrap items-center gap-1.5 mb-1">
                  <span class="px-2 py-0.5 rounded-full bg-[#2B353F] text-white font-extrabold">${f.scores.total}/100 ★${f.scores.stars}</span>
                  <span class="px-2 py-0.5 rounded-full bg-[#EDF3EF] text-[#355545] font-bold">📍 ${loc(HUBS[f.hub])}</span>
                  ${f.distKm !== undefined ? `<span class="px-2 py-0.5 rounded-full bg-[#FDF4F2] text-[#A84338] font-bold">🚗 ${f.distKm}km · ${f.driveH}h</span>` : ''}
                </div>
                <div class="font-extrabold text-sm text-[#2B353F]">${loc(f.name)}</div>
                <div class="text-[11px] text-[#6B747D]">${f.name.en} · ${f.name.th}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="font-extrabold text-[#A84338]">${window.V5_ENGINE.fmtCurV5(f.cny, false)} / ${t("paxUnit")}</div>
                <div class="text-[10px] text-[#6B747D]">${zh ? `全團 ${pax}人約` : `Group (${pax})`}: ${window.V5_ENGINE.fmtCurV5(f.cny * pax, false)}</div>
              </div>
            </div>
            <div class="font-bold text-[#495661]">🍽️ ${loc(f.dish)}</div>
            <div class="flex flex-wrap gap-1 text-[10px] font-bold text-[#5A6570]">
              <span class="px-2 py-0.5 rounded bg-[#FAF8F4]">🕒 ${fmtClock(f.hours.openH)}–${fmtClock(f.hours.closeH)}</span>
              <span class="px-2 py-0.5 rounded bg-[#FAF8F4]">${f.halal ? '☪️ Halal' : '🍽️ Local'}</span>
              ${f.vegFriendly ? `<span class="px-2 py-0.5 rounded bg-[#E8F2EC] text-[#2F6248]">🥬 Veg OK</span>` : ''}
              ${f.mild ? `<span class="px-2 py-0.5 rounded bg-[#EDF3EF] text-[#355545]">👨‍👩‍👧 Family</span>` : ''}
            </div>
            <div class="text-[10px] text-[#7B848C]">📌 ${loc(f.reviewNote)} · GPS: ${f.gps.lat}, ${f.gps.lng} (${f.lastVerified})</div>
            <div class="flex items-center justify-between pt-2 border-t border-[#E6DFD3]">
              <a href="${mapsUrl(f.cn)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-[#4F6F5F] hover:underline">${mapBtnLabel()}</a>
              <button data-addfoodday="${f.id}" class="add-food-day-btn px-3 py-1 rounded-full bg-[#4F6F5F] text-white font-extrabold cursor-pointer">📌 ${zh ? `加入 Day ${curDayIdx + 1}` : `Add to Day ${curDayIdx + 1}`}</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    document.getElementById("foodNearDaySel").addEventListener("change", e => { state.selectedDayIdx = Number(e.target.value); renderFoodLibrary(); });
    document.getElementById("foodFindNearBtn").addEventListener("click", () => { state.foodSmartFilter = "nearby"; renderFoodLibrary(); });
    box.querySelectorAll(".fsf-btn").forEach(b => b.addEventListener("click", () => { state.foodSmartFilter = b.dataset.fsf; renderFoodLibrary(); }));
    box.querySelectorAll(".add-food-day-btn").forEach(b => b.addEventListener("click", () => {
      pushUndo();
      state.dayPlans[curDayIdx].slots.evening.push({ kind: "food", refId: b.dataset.addfoodday, pinned: true });
      rippleUpdateFrom(curDayIdx);
      showView("breakdownView");
    }));
  };

  // =========================================================================
  // Phase 7: 酒店標準化庫與「最多 3 間並排對比」模組 (hotelCompareView)
  // =========================================================================
  window.renderHotelCompareView = function () {
    window.V5_ENGINE.ensureV5State();
    const { zh, th } = langFlags();
    const box = document.getElementById("hotelCompareView");
    const nights = Math.max(1, getTripDays().length - 1);
    const rooms = Math.max(1, state.rooms || 1);
    const allH = HOTELS.map((h, idx) => window.V5_DATA.enrichHotelV5(h, idx));
    const compared = (state.compareHotelIds || []).map(id => allH.find(h => h.id === id)).filter(Boolean).slice(0, 3);

    box.innerHTML = `
      <div class="v5-card p-5 space-y-2">
        <h2 class="text-xl font-extrabold text-[#2B353F]">${t("hotelCmpTitle")}</h2>
        <p class="text-xs text-[#616C75]">${t("hotelCmpSub")}（${nights} ${t("nightShort")} × ${rooms}R）</p>
      </div>

      <!-- 最多 3 間並排對比表 -->
      ${compared.length > 0 ? `
        <div class="v5-card p-4 overflow-x-auto">
          <div class="text-xs font-extrabold text-[#355545] mb-2.5">⚖️ ${zh ? `已選 ${compared.length}/3 間酒店並排對比` : `Side-by-Side Comparison (${compared.length}/3)`}</div>
          <table class="w-full text-xs text-left border-collapse min-w-[540px]">
            <thead>
              <tr class="border-b-2 border-[#E6DFD3]">
                <th class="py-2 pr-2 text-[#6B747D]">${zh ? "項目" : "Criteria"}</th>
                ${compared.map(h => `
                  <th class="py-2 px-2 text-[#2B353F]">
                    <div class="font-extrabold text-sm">${loc(h.name)}</div>
                    <div class="text-[11px] font-bold text-[#4F6F5F]">📍 ${loc(HUBS[h.hub])}</div>
                  </th>
                `).join("")}
              </tr>
            </thead>
            <tbody class="divide-y divide-[#EFEAE0]">
              <tr><td class="py-2 font-extrabold">${zh ? "每晚房價（估算）" : "Nightly Rate"}</td>${compared.map(h => `<td class="py-2 px-2 font-extrabold text-[#A84338]">${window.V5_ENGINE.fmtCurV5(h.cny)}</td>`).join("")}</tr>
              <tr><td class="py-2 font-extrabold">${zh ? `總房費 (${nights}晚×${rooms}房)` : `Total (${nights}N×${rooms}R)`}</td>${compared.map(h => `<td class="py-2 px-2 font-extrabold text-[#2B353F]">${window.V5_ENGINE.fmtCurV5(h.cny * nights * rooms)}</td>`).join("")}</tr>
              <tr><td class="py-2 font-extrabold">${zh ? "房型" : "Room Type"}</td>${compared.map(h => `<td class="py-2 px-2">${loc(h.roomType)}</td>`).join("")}</tr>
              <tr><td class="py-2 font-extrabold">${zh ? "親子友善" : "Family"}</td>${compared.map(h => `<td class="py-2 px-2 text-[#C85A4B]">${h.familyScore}</td>`).join("")}</tr>
              <tr><td class="py-2 font-extrabold">${zh ? "設施" : "Facilities"}</td>${compared.map(h => `<td class="py-2 px-2">${loc(h.facilities)}</td>`).join("")}</tr>
              <tr><td class="py-2 font-extrabold">${zh ? "泊車 / 早餐" : "Parking / Breakfast"}</td>${compared.map(h => `<td class="py-2 px-2">🅿️ OK · ${h.breakfast ? '🍳 ' + (zh ? '多含早(核實)' : 'Usually incl.') : '🔎 ' + t('badgeVerify')}</td>`).join("")}</tr>
              <tr><td class="py-2 font-extrabold">${zh ? "距景點" : "Distance"}</td>${compared.map(h => `<td class="py-2 px-2">${loc(h.distToAttr)}</td>`).join("")}</tr>
              <tr><td class="py-2 font-extrabold">${zh ? "核實與預訂" : "Book / Verify"}</td>${compared.map(h => `<td class="py-2 px-2 space-y-1"><a href="${h.bookingUrl}" target="_blank" rel="noopener noreferrer" class="inline-block px-2.5 py-1 rounded-full bg-[#4F6F5F] text-white font-extrabold">🔗 Trip.com</a><div class="text-[10px] text-[#7B848C]">${h.lastVerified}</div></td>`).join("")}</tr>
            </tbody>
          </table>
        </div>
      ` : ''}

      <!-- 全部 16 間酒店勾選卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        ${allH.map(h => {
          const inCmp = (state.compareHotelIds || []).includes(h.id);
          return `
            <div class="v5-card p-4 space-y-2 ${inCmp ? 'ring-2 ring-[#4F6F5F]' : ''}">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="px-2 py-0.5 rounded-full bg-[#EDF3EF] text-[#355545] font-extrabold text-[11px]">📍 ${loc(HUBS[h.hub])}</span>
                  <div class="font-extrabold text-sm text-[#2B353F] mt-1">${loc(h.name)}</div>
                  <div class="text-[11px] text-[#6B747D]">${loc(h.desc)}</div>
                </div>
                <div class="text-right shrink-0 font-extrabold text-[#A84338]">${window.V5_ENGINE.fmtCurV5(h.cny, false)}/N</div>
              </div>
              <div class="text-[11px] font-bold text-[#495661]">${loc(h.facilities)}</div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E6DFD3]">
                <div class="flex gap-2">
                  <a href="${h.bookingUrl}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-[#4F6F5F] hover:underline">🔗 Trip.com</a>
                  <a href="${mapsUrl(h.cn)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-[#5C4630] hover:underline">${mapBtnLabel()}</a>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <select data-hnight="${h.id}" class="px-2 py-1 rounded-full bg-[#FAF8F4] border border-[#DDD5C7] font-extrabold">
                    ${Array.from({ length: nights }, (_, i) => `<option value="${i}">${t("nightWord")} ${i + 1}</option>`).join("")}
                  </select>
                  <button data-applyh="${h.id}" class="apply-h-btn px-2.5 py-1 rounded-full bg-[#C85A4B] text-white font-extrabold cursor-pointer">📌 ${zh ? "套用入住" : th ? "เลือกพัก" : "Stay"}</button>
                  <button data-cmph="${h.id}" class="cmp-h-btn px-3 py-1 rounded-full font-extrabold cursor-pointer ${inCmp ? 'bg-[#4F6F5F] text-white' : 'bg-[#FAF8F4] border border-[#DDD5C7] text-[#355545]'}">${inCmp ? '✓ ' + (zh ? '對比中' : th ? 'เทียบอยู่' : 'Comparing') : '+ ' + (zh ? '對比' : th ? 'เทียบ' : 'Compare')}</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    box.querySelectorAll(".apply-h-btn").forEach(b => b.addEventListener("click", () => {
      const hid = b.dataset.applyh;
      const nIdx = Number(box.querySelector(`[data-hnight="${hid}"]`).value);
      const picked = hotelFromId(hid);
      if (!picked) return;
      picked._userEdited = true;
      pushUndo();
      while (state.dayPlans.length <= nIdx) {
        state.dayPlans.push({ hotel: picked, locked: false, unlockedBuf: {}, slots: { morning: [], afternoon: [], evening: [] }, note: "" });
      }
      state.dayPlans[nIdx].hotel = picked;
      rippleUpdateFrom(nIdx, true);
      showView("breakdownView");
    }));
    box.querySelectorAll(".cmp-h-btn").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.cmph;
      const arr = state.compareHotelIds || [];
      const idx = arr.indexOf(id);
      if (idx >= 0) arr.splice(idx, 1);
      else {
        if (arr.length >= 3) arr.shift();
        arr.push(id);
      }
      state.compareHotelIds = arr;
      saveState();
      renderHotelCompareView();
    }));
  };

  // =========================================================================
  // Phase 8: 12 大類智能預算計算機 (renderBudgetView)
  // =========================================================================
  window.renderBudgetView = function () {
    window.V5_ENGINE.ensureV5State();
    const { zh, th } = langFlags();
    const bud = window.V5_ENGINE.computeBudgetV5();
    const fx = window.V5_ENGINE.getActiveFx();
    const box = document.getElementById("budgetView");
    const pct = Math.min(100, Math.round((bud.totalCny / bud.capCny) * 100));

    box.innerHTML = `
      <div class="v5-card p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-xl font-extrabold text-[#2B353F]">💰 ${zh ? "V6.0 12 類智能旅行預算計算機" : th ? "เครื่องคำนวณงบประมาณ 12 หมวด V6.0" : "V6.0 12-Category Smart Travel Budget"}</h2>
            <p class="text-xs text-[#616C75]">${bud.pax} ${t("paxUnit")} · ${bud.daysCount} ${t("dayWord")} · ${bud.rooms}R</p>
          </div>
          <!-- 4 幣種切換（RMB / HKD / THB / USD） -->
          <div class="inline-flex rounded-full bg-[#FAF8F4] border border-[#DDD5C7] p-0.5 text-xs font-extrabold">
            ${["HKD", "THB", "CNY", "USD"].map(c => `
              <button data-bcur="${c}" class="bcur-btn px-2.5 py-1 rounded-full cursor-pointer ${state.budgetCurrency===c ? 'bg-[#4F6F5F] text-white' : 'text-[#5A6570]'}">${c}</button>
            `).join("")}
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] min-w-0">
            <div class="font-bold text-[#6B747D]">${zh ? "總預算支出" : "Total Expenditure"}</div>
            <div class="text-base sm:text-lg font-extrabold text-[#2B353F] mt-0.5 break-words leading-snug">${window.V5_ENGINE.fmtCurV5(bud.totalCny)}</div>
          </div>
          <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3]">
            <div class="font-bold text-[#6B747D]">${t("perPersonLbl")}</div>
            <div class="text-lg font-extrabold text-[#355545] mt-0.5">${window.V5_ENGINE.fmtCurV5(bud.perPersonCny, false)}</div>
          </div>
          <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3]">
            <div class="font-bold text-[#6B747D]">${t("budgetPerDayLbl")}</div>
            <div class="text-lg font-extrabold text-[#5C4630] mt-0.5">${window.V5_ENGINE.fmtCurV5(bud.perDayCny, false)}</div>
          </div>
          <div class="p-3.5 rounded-2xl ${bud.remainingCny >= 0 ? 'bg-[#E8F2EC] border-[#C6D8CC]' : 'bg-[#FDF4F2] border-[#EBC9C3]'} border">
            <div class="font-bold text-[#4A5560]">${t("budgetRemLbl")}</div>
            <div class="text-lg font-extrabold ${bud.remainingCny >= 0 ? 'text-[#2F6248]' : 'text-[#B42318]'} mt-0.5">${window.V5_ENGINE.fmtCurV5(bud.remainingCny, false)}</div>
          </div>
        </div>

        <!-- 總預算上限設定與進度條 -->
        <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] space-y-2 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <label class="font-extrabold text-[#2B353F] flex items-center gap-2">
              ${t("budgetCapLbl")} (¥ RMB):
              <input id="budgetCapInp" type="number" value="${bud.capCny}" class="w-28 px-2.5 py-1 rounded-xl bg-white border border-[#DDD5C7] font-extrabold" />
            </label>
            <div class="font-bold text-[#5A6570]">
              ✅ ${t("confirmedTag")}: ${window.V5_ENGINE.fmtCurV5(bud.confirmedCny, false)} ｜ 🔎 ${t("estimatedTag")}: ${window.V5_ENGINE.fmtCurV5(bud.estimatedCny, false)}
            </div>
          </div>
          <div class="w-full h-2.5 rounded-full bg-[#E6DFD3] overflow-hidden">
            <div class="h-full rounded-full ${bud.remainingCny >= 0 ? 'bg-[#4F6F5F]' : 'bg-[#C85A4B]'}" style="width:${pct}%"></div>
          </div>
        </div>
      </div>

      <!-- 12 大類可編輯清單（可個別輸入實價並標記「已確認」） -->
      <div class="v5-card p-4 sm:p-5 space-y-2.5 text-xs">
        ${bud.items.map(it => `
          <div class="p-3 rounded-2xl bg-[#FAF9F6] border border-[#E6DFD3] flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-base">${it.icon}</span>
              <div>
                <div class="font-extrabold text-sm text-[#2B353F]">${it[state.lang] || it.zh}</div>
                <span class="text-[10px] px-2 py-0.5 rounded-full font-extrabold ${it.confirmed ? 'bg-[#E8F2EC] text-[#2F6248]' : 'bg-[#F5EFE6] text-[#7A5B3E]'}">${it.confirmed ? '✅ ' + t("confirmedTag") : '🔎 ' + t("estimatedTag")}</span>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <label class="flex items-center gap-1 font-bold text-[#5A6570]">¥
                <input type="number" data-bcat="${it.key}" value="${it.cny}" class="bcat-inp w-24 px-2 py-1 rounded-xl bg-white border border-[#DDD5C7] font-extrabold text-[#2B353F]" />
              </label>
              <span class="font-extrabold text-[#A84338] w-24 text-right">${fx.sym}${Math.round(it.cny * fx.rate).toLocaleString()}</span>
              <button data-bconf="${it.key}" class="bconf-btn px-2.5 py-1 rounded-full font-extrabold cursor-pointer ${it.confirmed ? 'bg-[#4F6F5F] text-white' : 'bg-white border border-[#DDD5C7] text-[#5A6570]'}">${it.confirmed ? '✓' : t("confirmedTag")}</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    box.querySelectorAll(".bcur-btn").forEach(b => b.addEventListener("click", () => { state.budgetCurrency = b.dataset.bcur; saveState(); renderBudgetView(); }));
    document.getElementById("budgetCapInp").addEventListener("change", e => { state.budgetCapCny = Math.max(1000, Number(e.target.value) || 45000); saveState(); renderBudgetView(); });
    box.querySelectorAll(".bcat-inp").forEach(inp => inp.addEventListener("change", e => {
      const k = e.target.dataset.bcat;
      if (!state.budgetOverrides[k]) state.budgetOverrides[k] = {};
      state.budgetOverrides[k].cny = Math.max(0, Number(e.target.value) || 0);
      saveState(); renderBudgetView();
    }));
    box.querySelectorAll(".bconf-btn").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.bconf;
      const curItem = bud.items.find(x => x.key === k);
      if (!state.budgetOverrides[k]) state.budgetOverrides[k] = { cny: curItem ? curItem.cny : 0, confirmed: false };
      state.budgetOverrides[k].confirmed = !state.budgetOverrides[k].confirmed;
      saveState(); renderBudgetView();
    }));
  };

  // =========================================================================
  // Phase 9: 互動實景地圖與每日路線視覺化 (Leaflet + 分類色點標記)
  // =========================================================================
  window.renderMapCanvasView = function () {
    window.V5_ENGINE.ensureV5State();
    const { zh, th } = langFlags();
    const days = getTripDays();
    const box = document.getElementById("mapCanvasView");

    box.innerHTML = `
      <div class="v5-card p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-xl font-extrabold text-[#2B353F]">${t("mapTitle")}</h2>
            <p class="text-xs text-[#616C75]">${t("mapSub")}</p>
          </div>
          <div class="flex flex-wrap gap-1.5 text-[11px] font-extrabold">
            <span class="px-2 py-0.5 rounded-full bg-[#E8F2EC] text-[#2F6248]">🟢 ${zh ? "景點" : th ? "ที่เที่ยว" : "Sights"}</span>
            <span class="px-2 py-0.5 rounded-full bg-[#FDF4F2] text-[#A84338]">🔴 ${zh ? "酒店" : th ? "โรงแรม" : "Hotels"}</span>
            <span class="px-2 py-0.5 rounded-full bg-[#FEF4DC] text-[#8A6112]">🟠 ${zh ? "餐廳" : th ? "ร้านอาหาร" : "Dining"}</span>
            <span class="px-2 py-0.5 rounded-full bg-[#EBF3FA] text-[#295580]">🔵 ${zh ? "機場/火車站" : th ? "สนามบิน/รถไฟ" : "Air & Rail"}</span>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 text-xs">
          <button data-mday="all" class="mday-btn px-3 py-1 rounded-full font-extrabold border cursor-pointer ${state.mapSelectedDay==='all' ? 'bg-[#4F6F5F] text-white border-[#4F6F5F]' : 'bg-white border-[#DDD5C7]'}">${zh ? "全疆總覽" : "All Xinjiang"}</button>
          ${days.map((_, i) => `
            <button data-mday="${i}" class="mday-btn px-3 py-1 rounded-full font-extrabold border cursor-pointer ${String(state.mapSelectedDay)===String(i) ? 'bg-[#C85A4B] text-white border-[#C85A4B]' : 'bg-white border-[#DDD5C7]'}">Day ${i + 1}</button>
          `).join("")}
        </div>

        <div id="v5LeafletMap" class="w-full h-[440px] sm:h-[520px] rounded-2xl border-2 border-[#E6DFD3] overflow-hidden bg-[#F5F2EC] z-10"></div>
        <div id="v5MapRouteSummary" class="text-xs font-bold text-[#495661]"></div>
      </div>
    `;

    box.querySelectorAll(".mday-btn").forEach(b => b.addEventListener("click", () => {
      state.mapSelectedDay = b.dataset.mday;
      saveState();
      renderMapCanvasView();
    }));

    // Initialize or refresh Leaflet Map
    const mapEl = document.getElementById("v5LeafletMap");
    if (typeof L === "undefined") {
      mapEl.innerHTML = `<div class="p-8 text-center text-xs font-bold text-[#616C75]">Map library loading… please refresh or check internet connection.</div>`;
      return;
    }
    if (leafletMap) { leafletMap.remove(); leafletMap = null; }
    leafletMap = L.map("v5LeafletMap", { scrollWheelZoom: true }).setView([44.5, 86.5], 5);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 17,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(leafletMap);
    leafletLayerGroup = L.layerGroup().addTo(leafletMap);

    const makeIcon = (color, emoji) => L.divIcon({
      className: "v5-pin",
      html: `<div style="background:${color};color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.28)">${emoji}</div>`,
      iconSize: [28, 28], iconAnchor: [14, 14]
    });

    const bounds = [];

    if (state.mapSelectedDay === "all") {
      // 顯示全疆所有景點、酒店、餐廳、機場與火車站
      ALL_SPOTS.forEach((s, idx) => {
        const es = window.V5_DATA.enrichSpotV5(s, idx);
        const mk = L.marker([es.gps.lat, es.gps.lng], { icon: makeIcon(s.cat === "ski" ? "#2E6F9E" : "#3E7B5B", s.cat === "ski" ? "🎿" : "🏔️") });
        mk.bindPopup(`<b>${loc(s.title)}</b><br/>⭐ ${es.scores.total}/100 · ${loc(HUBS[s.hub])}<br/><a href="${mapsUrl(s.cn)}" target="_blank">${mapBtnLabel()}</a>`);
        mk.addTo(leafletLayerGroup);
        bounds.push([es.gps.lat, es.gps.lng]);
      });
      HOTELS.forEach((h, idx) => {
        const eh = window.V5_DATA.enrichHotelV5(h, idx);
        const mk = L.marker([eh.gps.lat, eh.gps.lng], { icon: makeIcon("#C85A4B", "🏨") });
        mk.bindPopup(`<b>${loc(h.name)}</b><br/>¥${h.cny}/N · ${loc(HUBS[h.hub])}<br/><a href="${mapsUrl(h.cn)}" target="_blank">${mapBtnLabel()}</a>`);
        mk.addTo(leafletLayerGroup);
      });
      RESTAURANTS.forEach((f, idx) => {
        const ef = window.V5_DATA.enrichFoodV5(f, idx);
        const mk = L.marker([ef.gps.lat, ef.gps.lng], { icon: makeIcon("#D48A2A", "🍜") });
        mk.bindPopup(`<b>${loc(f.name)}</b><br/>★ ${ef.scores.stars} · ¥${f.cny}<br/><a href="${mapsUrl(f.cn)}" target="_blank">${mapBtnLabel()}</a>`);
        mk.addTo(leafletLayerGroup);
      });
      window.V5_DATA.TRANSIT_HUBS_V5.forEach(thub => {
        const mk = L.marker([thub.lat, thub.lng], { icon: makeIcon("#2B5B84", thub.type === "airport" ? "✈️" : "🚆") });
        mk.bindPopup(`<b>${loc(thub.name)}</b><br/><a href="${mapsUrl(thub.cn)}" target="_blank">${mapBtnLabel()}</a>`);
        mk.addTo(leafletLayerGroup);
      });
      document.getElementById("v5MapRouteSummary").textContent = zh
        ? "🗺️ 已顯示全疆 50 景點、16 酒店、26 餐廳、4 機場及 5 火車站。點選上方 Day 1–N 可查看當日行車路線與公里數！"
        : th
        ? "🗺️ แสดงครบ 50 ที่เที่ยว 16 โรงแรม 26 ร้านอาหาร สนามบินและสถานีรถไฟ แตะ Day 1–N ด้านบนเพื่อดูเส้นทางรายวัน!"
        : "🗺️ Showing all 50 attractions, 16 hotels, 26 restaurants, 4 airports & 5 rail stations. Tap Day 1–N above for daily routes!";
    } else {
      const dIdx = Number(state.mapSelectedDay);
      const sch = window.V5_ENGINE.computeDayScheduleV5(dIdx);
      const pts = [];
      const startGps = window.V5_DATA.HUB_GPS[sch.startHub] || window.V5_DATA.HUB_GPS.urc;
      pts.push([startGps.lat, startGps.lng]);
      L.marker([startGps.lat, startGps.lng], { icon: makeIcon("#2B353F", "🏁") })
        .bindPopup(`<b>Day ${dIdx + 1} Start: ${loc(HUBS[sch.startHub])}</b>`).addTo(leafletLayerGroup);

      sch.flat.forEach((row, idx) => {
        if (row.isRest || !row.obj) return;
        const gps = window.V5_DATA.getItemGps(row.obj.id, row.obj.hub, idx);
        pts.push([gps.lat, gps.lng]);
        const isSpot = row.it.kind === "spot";
        const mk = L.marker([gps.lat, gps.lng], { icon: makeIcon(isSpot ? "#3E7B5B" : "#D48A2A", String(idx + 1)) });
        mk.bindPopup(`<b>${idx + 1}. ${isSpot ? loc(row.obj.title) : loc(row.obj.name)}</b><br/>🕒 ${fmtClock(row.startH)}–${fmtClock(row.endH)} · 🚗 ${row.km}km<br/><a href="${mapsUrl(row.obj.cn)}" target="_blank">${mapBtnLabel()}</a>`);
        mk.addTo(leafletLayerGroup);
      });

      const dp = state.dayPlans[dIdx];
      if (dp && dp.hotel) {
        const hGps = window.V5_DATA.getItemGps(dp.hotel.id, dp.hotel.hub, 65);
        pts.push([hGps.lat, hGps.lng]);
        L.marker([hGps.lat, hGps.lng], { icon: makeIcon("#C85A4B", "🏨") })
          .bindPopup(`<b>🏨 ${loc(dp.hotel.name)}</b><br/><a href="${mapsUrl(dp.hotel.cn)}" target="_blank">${mapBtnLabel()}</a>`).addTo(leafletLayerGroup);
      }

      if (pts.length >= 2) {
        L.polyline(pts, { color: "#C85A4B", weight: 3.5, dashArray: "6 6" }).addTo(leafletLayerGroup);
      }
      pts.forEach(p => bounds.push(p));
      document.getElementById("v5MapRouteSummary").innerHTML = `📍 <strong>Day ${dIdx + 1} (${sch.iso})</strong>：${loc(HUBS[sch.startHub])} → ${loc(HUBS[sch.endHub])} ｜ 📏 ${sch.totalKm} km ｜ 🚗 ${sch.totalDriveH}h (+${sch.bufferPct}% buffer)`;
    }

    if (bounds.length > 0) leafletMap.fitBounds(bounds, { padding: [30, 30], maxZoom: 11 });
    window.invalidateV5Map = function () {
      setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(true); }, 150);
      setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(true); }, 380);
    };
    window.invalidateV5Map();
  };

  // =========================================================================
  // Phase 10: 2–3 月冬季安全助手與緊急電話 (升級 renderTransportView)
  // =========================================================================
  const origRenderTransport = window.renderTransportView;
  window.renderTransportView = function () {
    if (typeof origRenderTransport === "function") origRenderTransport();
    const box = document.getElementById("transportView");
    if (!box) return;
    const { zh, th } = langFlags();

    const badgeFor = lvl => lvl === "verified"
      ? `<span class="px-2 py-0.5 rounded-full bg-[#E8F2EC] text-[#2F6248] text-[10px] font-extrabold">${t("badgeVerified")}</span>`
      : lvl === "historical"
      ? `<span class="px-2 py-0.5 rounded-full bg-[#FEF4DC] text-[#8A6112] text-[10px] font-extrabold">${t("badgeHistorical")}</span>`
      : `<span class="px-2 py-0.5 rounded-full bg-[#FDF4F2] text-[#A84338] text-[10px] font-extrabold">${t("badgeVerify")}</span>`;

    const winterHtml = `
      <div class="v5-card p-5 space-y-4">
        <div>
          <h2 class="text-xl font-extrabold text-[#2B353F]">${t("winterTitle")}</h2>
          <p class="text-xs text-[#616C75]">${zh ? "明確區分「已核實常態」、「歷史季節規律（非即時預報）」與「需出發前核實」項目。" : "Clearly distinguishes Verified facts, Historical seasonal patterns (NOT live forecasts), and items needing pre-trip verification."}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          ${window.V5_DATA.WINTER_WARNINGS_V5.map(w => `
            <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] space-y-1.5">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <span class="font-extrabold text-sm text-[#2B353F]">${w.icon} ${loc(w.title)}</span>
                ${badgeFor(w.level)}
              </div>
              <p class="text-[#495661] leading-relaxed">${loc(w.desc)}</p>
            </div>
          `).join("")}
        </div>

        <!-- 緊急救援聯絡電話卡 -->
        <div class="p-4 rounded-2xl bg-[#FDF4F2] border-2 border-[#EBC9C3] space-y-2.5 text-xs">
          <div class="font-extrabold text-sm text-[#A84338]">🆘 ${zh ? "新疆旅遊緊急救援與求助電話（建議出發前截圖保存）" : th ? "เบอร์โทรศัพท์ฉุกเฉินในซินเจียง (แนะนำแคปหน้าจอเก็บไว้)" : "Xinjiang Emergency Numbers & Assistance (Save Offline)"}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            ${window.V5_DATA.EMERGENCY_CONTACTS_V5.map(c => `
              <a href="tel:${c.num.replace(/\s+/g,'')}" class="p-2.5 rounded-xl bg-white border border-[#EBC9C3] flex items-center justify-between gap-2 hover:bg-[#FFF8F7]">
                <span class="font-bold text-[#495661]">${c[state.lang] || c.zh}</span>
                <span class="font-extrabold text-sm text-[#A84338] shrink-0">${c.num}</span>
              </a>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    box.insertAdjacentHTML("afterbegin", winterHtml);
  };
})();
