// =========================================================================
// 雪嶺杏花・新疆家族旅行手帳 V5.0 — 智能排程、時間距離與 12 類預算引擎 (js/v5_engine.js)
// =========================================================================

(function () {
  "use strict";

  // 3 種旅行節奏設定（含冬季 15%–25% 路況緩衝、停車/接駁/步行拆細）
  const PACE_MODES = {
    relaxed:   { id: "relaxed",   bufferPct: 0.25, visitMult: 1.20, parkMin: 25, walkMin: 20, waitMin: 20, maxDayHours: 9.0,  maxDriveH: 4.5 },
    normal:    { id: "normal",    bufferPct: 0.20, visitMult: 1.00, parkMin: 20, walkMin: 15, waitMin: 15, maxDayHours: 10.5, maxDriveH: 5.5 },
    intensive: { id: "intensive", bufferPct: 0.15, visitMult: 0.85, parkMin: 15, walkMin: 10, waitMin: 10, maxDayHours: 12.0, maxDriveH: 6.5 }
  };

  // 4 種可選幣種（以人民幣 CNY 為基準）
  const FX_V5 = {
    HKD: { code: "HKD", sym: "HK$", rate: 1.17 },
    THB: { code: "THB", sym: "฿",   rate: 5.08 },
    CNY: { code: "CNY", sym: "¥",   rate: 1.00 },
    USD: { code: "USD", sym: "US$", rate: 0.14 }
  };

  function ensureV5State() {
    if (!state.pace) state.pace = "normal";
    if (!state.dayDepartTimes) state.dayDepartTimes = {};
    if (!state.compareHotelIds) state.compareHotelIds = ["h_altay_xuedu", "h_hemu_hilton", "h_silkroad_onsen"];
    if (!state.budgetCurrency) state.budgetCurrency = state.lang === "th" ? "THB" : "HKD";
    if (!state.budgetCapCny) state.budgetCapCny = 45000;
    if (!state.budgetOverrides) state.budgetOverrides = {}; // { catKey: { cny, confirmed } }
    if (!state.foodSmartFilter) state.foodSmartFilter = "all";
    if (!state.mapSelectedDay) state.mapSelectedDay = "all";
  }

  function getActiveFx() {
    ensureV5State();
    return FX_V5[state.budgetCurrency] || FX_V5.HKD;
  }

  function fmtCurV5(cny, showRmb = true) {
    const fx = getActiveFx();
    const val = Math.round((Number(cny) || 0) * fx.rate);
    const main = `${fx.sym}${val.toLocaleString()}`;
    if (!showRmb || fx.code === "CNY") return main;
    return `${main}<span class="text-[0.76em] opacity-70 font-bold ml-1">(≈¥${Math.round(Number(cny) || 0).toLocaleString()})</span>`;
  }

  // =========================================================================
  // Phase 4 & 5: 智能時間＋公里數＋停車/步行/排隊/冬季緩衝估算器
  // =========================================================================
  function computeDayScheduleV5(dayIdx) {
    ensureV5State();
    const pace = PACE_MODES[state.pace] || PACE_MODES.normal;
    const days = getTripDays();
    const iso = days[dayIdx] || state.startDate;
    const dow = new Date(iso + "T00:00:00").getDay();
    const dp = state.dayPlans[dayIdx];
    const prevHotel = dayIdx > 0 ? state.dayPlans[dayIdx - 1].hotel : null;
    const startHub = prevHotel ? prevHotel.hub : (dp && dp.hotel ? dp.hotel.hub : "urc");
    const endHub = dp && dp.hotel ? dp.hotel.hub : startHub;

    const depStr = (state.dayDepartTimes && state.dayDepartTimes[dayIdx]) || (dayIdx === 0 ? state.outArrTime : "09:00");
    let cursorH = parseTimeToH(depStr, 9.0);
    if (dayIdx === 0) {
      cursorH = Math.max(9.0, parseTimeToH(state.outArrTime, 17.75) + 1.25);
    }

    const pax = Math.max(1, (state.adults || 0) + (state.kids || 0) + (state.seniors || 0));
    let curHub = startHub;
    let totalKm = 0;
    let totalDriveH = 0;
    let totalVisitH = 0;
    let totalBufferH = 0;
    let totalSpendCny = dp && dp.hotel ? (Number(dp.hotel.cny) || 600) * (state.rooms || 1) : 0;
    let issues = 0;
    const flat = [];

    const startClockH = cursorH;

    ["morning", "afternoon", "evening"].forEach(sk => {
      const arr = (dp && dp.slots && dp.slots[sk]) || [];
      arr.forEach((it, idxInSlot) => {
        if (it.kind === "rest") {
          const stayH = Number(it.stayH) || 1.0;
          const startH = cursorH;
          const endH = startH + stayH;
          cursorH = endH;
          flat.push({
            it, obj: null, isRest: true,
            title: it.label || { zh: "☕ 輕鬆休息／茶點時間", en: "☕ Rest & Tea Break", th: "☕ พักผ่อน / จิบชา" },
            km: 0, driveH: 0, parkWalkWaitMin: 0, bufferMin: 0, stayH,
            startH, endH, status: "ok", statusDetail: "", slotKey: sk, idxInSlot, spendCny: 0
          });
          return;
        }

        const isSpot = it.kind === "spot";
        const obj = isSpot ? ALL_SPOTS.find(s => s.id === it.refId) : RESTAURANTS.find(f => f.id === it.refId);
        const hrs = getItemHours(it.kind, obj);
        const itemHub = obj ? obj.hub : curHub;

        const km = window.V5_DATA.getDistKm(curHub, itemHub);
        const rawDriveH = getDriveHours(curHub, itemHub);
        const driveH = rawDriveH > 0 ? rawDriveH : (flat.length > 0 ? 0.25 : 0);
        const bufferH = driveH * pace.bufferPct;
        const parkWalkWaitMin = isSpot ? (pace.parkMin + pace.walkMin + pace.waitMin) : Math.round(pace.parkMin * 0.6);
        const extraOverheadH = parkWalkWaitMin / 60;

        totalKm += km;
        totalDriveH += driveH;
        totalBufferH += bufferH;

        let startH = cursorH + driveH + bufferH + extraOverheadH;
        const stayH = Math.round((hrs.stayH * pace.visitMult) * 4) / 4;
        totalVisitH += stayH;

        let status = "ok", statusDetail = "";
        if (hrs.closedDow && hrs.closedDow.includes(dow)) {
          status = "closed_day"; issues++;
        } else if (startH < hrs.openH) {
          status = "wait"; statusDetail = fmtClock(hrs.openH); startH = hrs.openH;
        }
        const endH = startH + stayH;
        if (status !== "closed_day" && (startH > hrs.lastEntryH + 0.05 || endH > hrs.closeH + 0.35)) {
          status = "after_close"; statusDetail = fmtClock(hrs.closeH); issues++;
        }

        const spendCny = obj ? (Number(obj.cny) || 0) * pax : 0;
        totalSpendCny += spendCny;
        cursorH = endH;
        curHub = itemHub;

        flat.push({
          it, obj, hrs, isRest: false,
          km, driveH: Math.round(driveH * 10) / 10,
          parkWalkWaitMin, bufferMin: Math.round(bufferH * 60),
          stayH, startH, endH, status, statusDetail,
          slotKey: sk, idxInSlot, spendCny
        });
      });
    });

    const toHotelKm = dp && dp.hotel ? window.V5_DATA.getDistKm(curHub, endHub) : 0;
    const toHotelDriveH = dp && dp.hotel ? getDriveHours(curHub, endHub) : 0;
    totalKm += toHotelKm;
    totalDriveH = Math.round((totalDriveH + toHotelDriveH) * 10) / 10;
    totalBufferH = Math.round(totalBufferH * 10) / 10;
    const finishH = cursorH + toHotelDriveH;
    const elapsedH = Math.round((finishH - startClockH) * 10) / 10;

    const crowded = totalDriveH > pace.maxDriveH || elapsedH > pace.maxDayHours || finishH > 22.5;
    let advice = "";
    if (crowded) {
      advice = state.lang === "th"
        ? `⚠️ วันนี้แน่นเกินไป (ใช้เวลา ${elapsedH} ชม. / ขับรถ ${totalDriveH} ชม.) แนะนำย้าย 1 ที่เที่ยวไปวันถัดไปหรือเปลี่ยนจังหวะเป็นแบบผ่อนคลาย`
        : state.lang === "en"
        ? `⚠️ Crowded day (${elapsedH}h total / ${totalDriveH}h driving). Consider moving 1 attraction to another day or starting 30–60 min earlier.`
        : `⚠️ 當日行程偏緊湊（總耗時 ${elapsedH}h／車程 ${totalDriveH}h），建議將 1 個非核心景點移至翌日，或提早 30–60 分鐘出發！`;
    }

    return {
      iso, dow, startHub, endHub, depStr,
      totalKm: Math.round(totalKm),
      totalDriveH, totalVisitH: Math.round(totalVisitH * 10) / 10,
      totalBufferH, elapsedH, finishH,
      totalSpendCny: Math.round(totalSpendCny),
      issues, crowded, advice, flat,
      paceId: pace.id, bufferPct: Math.round(pace.bufferPct * 100)
    };
  }

  // 上下調換同日項目順序（Phase 5 Rearrange）
  function moveItemInDay(dayIdx, slotKey, idxInSlot, dir) {
    const dp = state.dayPlans[dayIdx];
    if (!dp) return;
    pushUndo();
    // 展平成列表再移動，確保跨早午晚時段一樣可以順滑上下移動！
    const flat = [];
    ["morning", "afternoon", "evening"].forEach(sk => {
      (dp.slots[sk] || []).forEach((it, i) => flat.push({ sk, i, it }));
    });
    const pos = flat.findIndex(x => x.sk === slotKey && x.i === idxInSlot);
    const target = pos + dir;
    if (pos < 0 || target < 0 || target >= flat.length) return;
    const tmp = flat[pos].it;
    flat[pos].it = flat[target].it;
    flat[target].it = tmp;

    dp.slots = { morning: [], afternoon: [], evening: [] };
    flat.forEach(x => dp.slots[x.sk].push(x.it));
    saveState();
    refreshActivePlanView();
  }

  function addRestBreakToDay(dayIdx) {
    const dp = state.dayPlans[dayIdx];
    if (!dp) return;
    pushUndo();
    dp.slots.afternoon = dp.slots.afternoon || [];
    dp.slots.afternoon.push({
      kind: "rest",
      stayH: 1.0,
      label: { zh: "☕ 輕鬆休息／親子茶點時間（1小時）", en: "☕ Relaxed Family Rest & Tea Break (1h)", th: "☕ พักผ่อนครอบครัว & จิบชา (1 ชม.)" }
    });
    saveState();
    refreshActivePlanView();
    showToast(state.lang === "en" ? "☕ Added 1h rest break!" : state.lang === "th" ? "☕ เพิ่มเวลาพักผ่อน 1 ชม. แล้ว!" : "☕ 已加入 1 小時輕鬆休息／茶點時間！", true);
  }

  // =========================================================================
  // Phase 6: 搜尋當日路線附近 3–5 間餐廳
  // =========================================================================
  function findNearbyRestaurants(dayIdx, limit = 5) {
    const dp = state.dayPlans[dayIdx];
    const hubs = new Set();
    if (dp && dp.hotel) hubs.add(dp.hotel.hub);
    if (dp && dp.slots) {
      ["morning", "afternoon", "evening"].forEach(sk => {
        (dp.slots[sk] || []).forEach(it => {
          if (it.kind === "spot") {
            const s = ALL_SPOTS.find(x => x.id === it.refId);
            if (s) hubs.add(s.hub);
          }
        });
      });
    }
    const targetHubs = hubs.size > 0 ? [...hubs] : ["urc"];
    return RESTAURANTS
      .map((f, idx) => {
        const ef = window.V5_DATA.enrichFoodV5(f, idx);
        const minKm = Math.min(...targetHubs.map(h => window.V5_DATA.getDistKm(h, f.hub)));
        const minDrive = Math.min(...targetHubs.map(h => getDriveHours(h, f.hub)));
        return { ...ef, distKm: minKm, driveH: minDrive };
      })
      .sort((a, b) => (a.distKm - b.distKm) || (b.scores.total - a.scores.total))
      .slice(0, limit);
  }

  // =========================================================================
  // Phase 8: 12 大類智能預算計算機（含已確認 vs 估算、總上限與剩餘預算）
  // =========================================================================
  function computeBudgetV5() {
    ensureV5State();
    const days = getTripDays();
    const daysCount = Math.max(1, days.length);
    const pax = Math.max(1, (state.adults || 0) + (state.kids || 0) + (state.seniors || 0));
    const rooms = Math.max(1, state.rooms || 1);
    const od = getOriginDisplay();
    const origin = od.originObj;

    let hotelCny = 0, ticketCny = 0, cableCny = 0, foodCny = 0;
    state.dayPlans.forEach(dp => {
      if (dp.hotel) hotelCny += (Number(dp.hotel.cny) || 600) * rooms;
      ["morning", "afternoon", "evening"].forEach(sk => {
        (dp.slots[sk] || []).forEach(it => {
          if (it.kind === "spot") {
            const s = ALL_SPOTS.find(x => x.id === it.refId);
            if (s) {
              ticketCny += (Number(s.cny) || 0) * pax;
              cableCny += (s.cat === "ski" ? 60 : (s.core && s.cny > 0 ? 45 : 0)) * pax;
            }
          } else if (it.kind === "food") {
            const f = RESTAURANTS.find(x => x.id === it.refId);
            if (f) foodCny += (Number(f.cny) || 0) * pax;
          }
        });
      });
    });

    const flightPerPaxCny = state.customFlightPricePerPaxCur !== null
      ? Math.round(Number(state.customFlightPricePerPaxCur) / FX[state.lang].rate)
      : Math.round((origin.estCny[0] + origin.estCny[1]) / 2);
    const flightCny = flightPerPaxCny * pax;

    const isCar = state.transport === "car" || state.transport === "hybrid";
    const carRentalCny = isCar ? Math.round(680 * daysCount) : Math.round(260 * daysCount);
    const driverCny = isCar ? Math.round(450 * daysCount) : 0;
    const fuelCny = isCar ? Math.round(240 * daysCount) : 0;
    const tollsCny = isCar ? Math.round(90 * daysCount) : Math.round(220 * pax);
    const shoppingCny = Math.round(450 * pax);
    const insuranceCny = Math.round(160 * pax);
    const emergencyCny = Math.round(500 * pax);

    const defaults = [
      { key: "hotels",     icon: "🏨", cny: hotelCny,     zh: "1. 酒店住宿",           en: "1. Hotels",                     th: "1. โรงแรมที่พัก" },
      { key: "flights",    icon: "✈️", cny: flightCny,    zh: "2. 往返機票",           en: "2. Flights",                    th: "2. ตั๋วเครื่องบิน" },
      { key: "carRental",  icon: "🚙", cny: carRentalCny, zh: "3. 租車／當地車輛",     en: "3. Car Rental / Vehicle",       th: "3. เช่ารถ / รถท้องถิ่น" },
      { key: "driver",     icon: "🧑‍✈️", cny: driverCny,    zh: "4. 包車司機服務費",     en: "4. Private Driver",             th: "4. ค่าคนขับรถส่วนตัว" },
      { key: "fuel",       icon: "⛽", cny: fuelCny,      zh: "5. 油費（冬季暖氣耗油）", en: "5. Fuel (Winter Heating)",     th: "5. ค่าน้ำมัน" },
      { key: "tolls",      icon: "🛣️", cny: tollsCny,     zh: "6. 高速過路費／火車票", en: "6. Tolls / Rail Tickets",       th: "6. ค่าทางด่วน / ตั๋วรถไฟ" },
      { key: "tickets",    icon: "🎟️", cny: ticketCny,    zh: "7. 景點與滑雪場門票",   en: "7. Attraction & Ski Tickets",   th: "7. ค่าบัตรเข้าชม & บัตรสกี" },
      { key: "cablecar",   icon: "🚡", cny: cableCny,     zh: "8. 纜車與景區區間車",   en: "8. Cable Cars & Park Shuttles", th: "8. กระเช้า & รถรับส่งในอุทยาน" },
      { key: "dining",     icon: "🍜", cny: foodCny,      zh: "9. 餐飲美食",           en: "9. Restaurants & Dining",       th: "9. ร้านอาหาร" },
      { key: "shopping",   icon: "🎁", cny: shoppingCny,  zh: "10. 手信與購物",        en: "10. Shopping & Souvenirs",      th: "10. ช้อปปิ้งและของฝาก" },
      { key: "insurance",  icon: "🛡️", cny: insuranceCny, zh: "11. 旅遊及滑雪保險",    en: "11. Travel & Ski Insurance",    th: "11. ประกันการเดินทาง & สกี" },
      { key: "emergency",  icon: "🆘", cny: emergencyCny, zh: "12. 應急備用金",        en: "12. Emergency Reserve",         th: "12. เงินสำรองฉุกเฉิน" }
    ];

    const items = defaults.map(d => {
      const ov = state.budgetOverrides && state.budgetOverrides[d.key];
      const finalCny = ov && ov.cny !== undefined && ov.cny !== null ? Number(ov.cny) : d.cny;
      const confirmed = !!(ov && ov.confirmed);
      return { ...d, cny: Math.max(0, Math.round(finalCny)), confirmed };
    });

    const totalCny = items.reduce((a, x) => a + x.cny, 0);
    const confirmedCny = items.filter(x => x.confirmed).reduce((a, x) => a + x.cny, 0);
    const estimatedCny = totalCny - confirmedCny;
    const capCny = Math.max(1000, Number(state.budgetCapCny) || 45000);
    const remainingCny = capCny - totalCny;

    return {
      items, totalCny, confirmedCny, estimatedCny,
      perPersonCny: Math.round(totalCny / pax),
      perDayCny: Math.round(totalCny / daysCount),
      capCny, remainingCny, pax, daysCount, rooms
    };
  }

  window.V5_ENGINE = {
    PACE_MODES, FX_V5, ensureV5State, getActiveFx, fmtCurV5,
    computeDayScheduleV5, moveItemInDay, addRestBreakToDay,
    findNearbyRestaurants, computeBudgetV5
  };
})();
