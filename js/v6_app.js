// =========================================================================
// 雪嶺藍冰・新疆冬春家族手帳 V6.0 — 2-Stage Progressive UI & Family Safety Engine
// File: js/v6_app.js
// Preserves all V5.1 data/features while upgrading to:
//   - Stage 1: Clean 3-Step Collapsible Wizard (Passport Types, Family Safety Filter, Auto-Match)
//   - Stage 2: Minimalist 5-Tab Companion Techo (🏠 今日 / 📋 行程 / 🗺️ 交通雪場 / 🏨 住食預算 / ❄️ 安全SOS)
//   - Guardrails: Apricot Blossom (<Mar 20), >3.5h Elder/Child Drive Alert, Foreign Passport Hotel Alert
//   - 1-Click Family Charter Quote Exporter (WhatsApp / WeChat)
//   - Affiliate & PriceProvider Plugin Integration + Dynamic Price Disclaimer
// =========================================================================

(function () {
  "use strict";

  // 1. V6.0 Centralized Trilingual Dictionary & Rebranding
  const UI_V6 = {
    zh: {
      brandTitle: "雪嶺藍冰・新疆冬春家族手帳 V6.0",
      v5DashTitle: "❄️💎 雪嶺藍冰・新疆家族手帳 V6.0・30 秒今日總覽",
      brandSub: "2月尾–3月初・極簡家族雙階段手帳 (HK$ / ¥)",
      defaultTripName: "雪嶺藍冰・新疆冬春家族之旅",
      step1: "1. 邊個去・幾時去",
      step2: "2. 精選活動（老幼過濾）",
      step3: "3. 交通與最優酒店",
      genV6: "✨ 生成我的極簡家族手帳 V6.0",
      navToday: "今日",
      navPlan: "行程",
      navTransitSki: "交通/雪場",
      navStayBudget: "住/食/預算",
      navSos: "安全/SOS",
      passportTypeLbl: "🛂 同行成員證件類型（可多選，自動觸發涉外酒店提醒）",
      ppHk: "🇭🇰 香港回鄉證",
      ppTw: "🇹🇼 台灣台胞證",
      ppForeign: "🌏 泰國／星馬／外國護照",
      safetyFilterLbl: "🛡️ 家族老幼安全過濾（長輩／小童自動開啟：淡化高海拔／劇烈／未開花項目）",
      apricotWarn: "⚠️ 3月下旬後才開花，2月尾不建議前往",
      driveFatigueWarn: "⚠️ 長輩/小童車程預警：建議改搭直飛或「雪都號」軟臥分段休息",
      foreignHotelWarn: "🛂 須於預訂前確認涉外接待資質",
      priceDisclaimer: "參考預算 (旺季機酒實時浮動約 ±30–50%)",
      copyQuoteBtn: "📋 複製家族包車詢價單",
      quoteCopiedMsg: "📋 已複製家族包車詢價單！直接貼去 WhatsApp／微信發畀包車師傅或旅行社即可。",
      offlineReadyBadge: "📶 離線 PWA 就緒（禾木／喀納斯無訊號照睇行程與 SOS）",
      strenuousFlag: "⚠️ 高海拔／體力消耗較大（老幼慎選）"
    },
    en: {
      brandTitle: "Xinjiang Winter-Spring Family Techo V6.0",
      v5DashTitle: "❄️💎 Xinjiang Family Techo V6.0 · 30s Overview",
      brandSub: "Late Feb – Early Mar · Minimalist Family Techo",
      defaultTripName: "Xinjiang Winter-Spring Family Techo",
      step1: "1. Who & When",
      step2: "2. Smart Filtered Picker",
      step3: "3. Transit & Auto-Hotels",
      genV6: "✨ Generate My Minimalist Family Techo V6.0",
      navToday: "Today",
      navPlan: "Plan",
      navTransitSki: "Map/Ski",
      navStayBudget: "Stay/Budget",
      navSos: "Safety/SOS",
      passportTypeLbl: "🛂 Traveler Passport / Permit Types (multi-select for hotel eligibility alerts)",
      ppHk: "🇭🇰 HK Home Return Permit",
      ppTw: "🇹🇼 Taiwan Compatriot Permit",
      ppForeign: "🌏 Thai / SG / MY / Foreign Passport",
      safetyFilterLbl: "🛡️ Family Safety Filter (Auto-ON for Elders/Kids: dims high-altitude / strenuous / off-season items)",
      apricotWarn: "⚠️ Blooms late Mar–Apr only — not recommended in late Feb",
      driveFatigueWarn: "⚠️ Elder/Child Drive Alert (>3.5h): Consider domestic flight or Snow Train sleeper",
      foreignHotelWarn: "🛂 Verify foreign-passport check-in eligibility before booking",
      priceDisclaimer: "Reference Estimate (Peak hotel/flight rates fluctuate ±30–50% live)",
      copyQuoteBtn: "📋 Copy Family Charter Quote",
      quoteCopiedMsg: "📋 Family Charter Quote copied! Paste directly into WhatsApp or WeChat.",
      offlineReadyBadge: "📶 Offline-Ready PWA (Works without signal in Hemu / Kanas)",
      strenuousFlag: "⚠️ High altitude / strenuous (caution for elders & kids)"
    },
    th: {
      brandTitle: "คู่มือครอบครัวซินเจียง ฤดูหนาว-ใบไม้ผลิ V6.0",
      v5DashTitle: "❄️💎 คู่มือครอบครัวซินเจียง V6.0 · ภาพรวมวันนี้",
      brandSub: "ปลาย ก.พ. – ต้น มี.ค. · แพลนครอบครัวแบบมินิมอล (฿ / ¥)",
      defaultTripName: "คู่มือครอบครัวซินเจียง ฤดูหนาว-ใบไม้ผลิ",
      step1: "1. ใครไป & วันเดินทาง",
      step2: "2. เลือกกิจกรรม (กรองครอบครัว)",
      step3: "3. การเดินทาง & โรงแรม",
      genV6: "✨ สร้างคู่มือครอบครัวซินเจียง V6.0",
      navToday: "วันนี้",
      navPlan: "แผนเที่ยว",
      navTransitSki: "แผนที่/สกี",
      navStayBudget: "ที่พัก/งบ",
      navSos: "ปลอดภัย/SOS",
      passportTypeLbl: "🛂 ประเภทพาสปอร์ตสมาชิก (เลือกได้หลายแบบ เพื่อแจ้งเตือนโรงแรมรับชาวต่างชาติ)",
      ppHk: "🇭🇰 บัตร Home Return (ฮ่องกง)",
      ppTw: "🇹🇼 บัตรไต้หวัน",
      ppForeign: "🌏 พาสปอร์ตไทย / สิงคโปร์ / ต่างชาติ",
      safetyFilterLbl: "🛡️ ตัวกรองความปลอดภัยผู้สูงอายุ/เด็ก (เปิดอัตโนมัติ: ลดความเด่นจุดที่สูงชันหรือนอกฤดู)",
      apricotWarn: "⚠️ ดอกแอปริคอตบานปลาย มี.ค.–เม.ย. ไม่แนะนำช่วงปลาย ก.พ.",
      driveFatigueWarn: "⚠️ เตือนนั่งรถนาน (>3.5 ชม.) สำหรับผู้สูงอายุ/เด็ก: แนะนำบินภายในหรือรถไฟนอน",
      foreignHotelWarn: "🛂 ต้องยืนยันสิทธิ์รับพาสปอร์ตต่างชาติก่อนจอง",
      priceDisclaimer: "งบประมาณอ้างอิง (ราคาตั๋ว/โรงแรมช่วงพีคอาจปรับเปลี่ยน ±30–50%)",
      copyQuoteBtn: "📋 คัดลอกใบสอบถามราคารถเหมา",
      quoteCopiedMsg: "📋 คัดลอกใบสอบถามราคารถเหมาแล้ว! ส่งเข้า LINE / WhatsApp / WeChat ได้เลย",
      offlineReadyBadge: "📶 ใช้งานออฟไลน์ได้ (เปิดดูแผนและเบอร์ SOS ได้แม้ไม่มีสัญญาณในเหอมู่)",
      strenuousFlag: "⚠️ ที่สูง/ใช้แรงมาก (ควรระวังสำหรับผู้สูงอายุและเด็ก)"
    }
  };

  if (typeof UI !== "undefined") {
    ["zh", "en", "th"].forEach(lang => Object.assign(UI[lang], UI_V6[lang]));
  }

  // 2. V6.0 State Helpers & Guardrail Predicates
  function ensureV6State() {
    if (window.V5_ENGINE) window.V5_ENGINE.ensureV5State();
    if (!Array.isArray(state.passportTypes) || state.passportTypes.length === 0) {
      state.passportTypes = state.lang === "th" ? ["foreign_passport"] : ["hk_permit"];
    }
    if (state.familySafetyFilter === undefined) {
      state.familySafetyFilter = (state.seniors || 0) > 0 || (state.kids || 0) > 0;
    }
    if (!Array.isArray(state.selectedRegions) || state.selectedRegions.length === 0) {
      if (!state._allRegionsExplicit) state.selectedRegions = ["urc", "altay", "hemu"];
    }
    if (!state.transitSkiSubTab) state.transitSkiSubTab = "map"; // "map" | "ski" | "vault"
    if (!state.stayBudgetSubTab) state.stayBudgetSubTab = "hotels"; // "hotels" | "food" | "budget"
    if (state.tripName === "雪嶺杏花・新疆家族之旅") {
      state.tripName = UI[state.lang].defaultTripName;
    }
  }

  function hasForeignPassport() {
    ensureV6State();
    return (state.passportTypes || []).includes("foreign_passport");
  }

  function hasEldersOrKids() {
    return (Number(state.seniors) || 0) > 0 || (Number(state.kids) || 0) > 0;
  }

  function isBeforeMar20(isoDate) {
    const d = isoDate || state.startDate || "2027-02-20";
    const mmdd = d.slice(5, 10); // "MM-DD"
    return mmdd < "03-20";
  }

  function isBlossomSpot(spot) {
    return !!(spot && (spot.seasonTag === "late-mar-apr" || spot.cat === "blossom" || spot.bestSeason === "blossom"));
  }

  function isStrenuousSpot(spot) {
    return !!(spot && (spot.strenuous || (spot.altM && spot.altM >= 3000) || spot.easyWalk === false));
  }

  function priceDisclaimerBadge() {
    const txt = window.V6_PRICE_PROVIDER ? window.V6_PRICE_PROVIDER.getDisclaimerText(state.lang) : t("priceDisclaimer");
    return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF6EC] border border-[#E6D9BC] text-[10px] font-bold text-[#7A5E2B]">💹 ${txt}</span>`;
  }

  function foreignHotelBadge() {
    if (!hasForeignPassport()) return "";
    return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF4DC] border border-[#EBD29A] text-[10px] font-extrabold text-[#8A5A10]">${t("foreignHotelWarn")}</span>`;
  }

  // 3. 1-Click Family Charter / Agency Quote Exporter (WhatsApp / WeChat plain text)
  function buildFamilyCharterQuoteText() {
    ensureV6State();
    const days = getTripDays();
    const od = getOriginDisplay();
    const bud = window.V5_ENGINE ? window.V5_ENGINE.computeBudgetV5() : null;
    const fx = window.V5_ENGINE ? window.V5_ENGINE.getActiveFx() : FX[state.lang];

    const ppMap = {
      hk_permit: t("ppHk"),
      tw_permit: t("ppTw"),
      foreign_passport: t("ppForeign")
    };
    const ppStr = (state.passportTypes || []).map(k => ppMap[k] || k).join(" / ");

    const dp = state.dietaryPrefs || {};
    const diets = [];
    if (dp.halal) diets.push("清真 Halal");
    if (dp.noLamb) diets.push("唔食羊 No Lamb");
    if (dp.noBeef) diets.push("唔食牛 No Beef");
    if (dp.vegFriendly) diets.push("素食友善 Veg");
    if (dp.mild) diets.push("免辣 Mild");
    if (dp.nutFreeOption) diets.push("無果仁 Nut-Free");
    const dietStr = diets.length > 0 ? diets.join("、") : (state.lang === "en" ? "No strict restrictions" : state.lang === "th" ? "ไม่มีข้อจำกัดพิเศษ" : "無特別忌口（長輩小童偏清淡免辣）");

    const routeChain = state.dayPlans
      .filter(d => d.hotel)
      .map(d => loc(HUBS[d.hotel.hub]))
      .filter((v, i, a) => i === 0 || a[i - 1] !== v)
      .join(" → ");

    const dayLines = days.map((iso, i) => {
      const plan = state.dayPlans[i];
      const sch = window.V5_ENGINE ? window.V5_ENGINE.computeDayScheduleV5(i) : null;
      const items = (sch ? sch.flat : []).filter(r => !r.isRest && r.obj).map(r => r.it.kind === "spot" ? loc(r.obj.title) : loc(r.obj.name)).join(" + ");
      const hName = plan && plan.hotel ? loc(plan.hotel.name) : t("returnDayHotel");
      return `Day ${i + 1} (${iso}): ${items || "自由／抵離"} | 宿: ${hName}`;
    }).join("\n");

    const totalStr = bud ? `${fx.sym}${Math.round(bud.totalCny * fx.rate).toLocaleString()} (≈¥${bud.totalCny.toLocaleString()})` : "";

    return [
      `❄️【新疆冬春家族包車／訂製行程詢價單】`,
      `📅 日期：${state.startDate} 至 ${state.endDate}（共 ${days.length} 日 ${Math.max(0, days.length - 1)} 夜）`,
      `✈️ 出發地／航班：${od.label} → URC（去程 ${state.outFlightNo} ${state.outArrTime} 抵｜回程 ${state.inFlightNo} ${state.inDepTime} 飛）`,
      `👨‍👩‍👧‍👦 人數房數：${state.adults} 成人、${state.kids} 小童、${state.seniors} 長輩（共 ${state.adults + state.kids + state.seniors} 人，需 ${state.rooms} 間房）`,
      `🛂 證件類型：${ppStr}${hasForeignPassport() ? "（※ 需涉外接待資質酒店）" : ""}`,
      `🍽️ 飲食需求：${dietStr}`,
      `🚙 交通偏好：${state.transport === "car" ? "全程 4WD 雪胎包車" : state.transport === "rail" ? "雪都號軟臥＋高鐵＋短途包車" : state.transport === "air" ? "疆內內陸機＋當地包車" : "智能混合（長途機/軟臥＋短途 4WD 雪胎包車）"}`,
      `🗺️ 大致路線：${routeChain || "烏魯木齊 → 阿勒泰 → 禾木"}`,
      `--- 初步日程 ---`,
      dayLines,
      `---`,
      `💰 參考預算：${totalStr}（${t("priceDisclaimer")}）`,
      `煩請報價（含 4WD 雪胎車、司機食宿、油費過路費及雪具行李空間），謝謝！`
    ].join("\n");
  }

  window.copyFamilyCharterQuote = function () {
    const txt = buildFamilyCharterQuoteText();
    const done = () => showToast(t("quoteCopiedMsg"), false);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(() => openQuoteFallbackModal(txt));
    } else {
      openQuoteFallbackModal(txt);
    }
  };

  function openQuoteFallbackModal(txt) {
    const card = document.getElementById("pickerModalCard");
    if (!card) return;
    card.innerHTML = `
      <div class="p-4 border-b border-[#E5DEC9] bg-[#FAF8F4] flex items-center justify-between">
        <div class="font-extrabold text-sm text-[#2B353F]">${t("copyQuoteBtn")}</div>
        <button id="closeQuoteModalBtn" class="w-8 h-8 rounded-full bg-white border border-[#DDD5C7] font-extrabold cursor-pointer">✕</button>
      </div>
      <div class="p-4 space-y-3">
        <textarea id="quoteTextarea" rows="12" readonly class="w-full p-3 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] text-xs font-mono">${txt}</textarea>
        <button id="selectQuoteBtn" class="w-full py-2.5 rounded-full bg-[#4F6F5F] text-white text-xs font-extrabold cursor-pointer">📋 Select &amp; Copy</button>
      </div>
    `;
    document.getElementById("pickerModal").classList.remove("hidden");
    document.getElementById("closeQuoteModalBtn").addEventListener("click", closePicker);
    document.getElementById("selectQuoteBtn").addEventListener("click", () => {
      const ta = document.getElementById("quoteTextarea");
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      closePicker();
      showToast(t("quoteCopiedMsg"), false);
    });
  }

  // 4. Stage 1: Clean 3-Step Collapsible Wizard (Planning Mode)
  window.renderPassport = function () {
    ensureDayPlans(false);
    ensureV6State();
    if (state.step > 3) state.step = 3;
    const origin = ORIGINS.find(o => o.id === state.originId) || ORIGINS[0];
    const days = getTripDays();
    const daylight = getSeasonDaylight(state.startDate);
    const load = analyzeWishlistLoad();
    const zh = state.lang === "zh", th = state.lang === "th";
    const box = document.getElementById("passportView");

    const REGION_CHIPS = [
      { id: "urc",     lbl: zh ? "🏙️ 烏魯木齊＋天池" : th ? "🏙️ อุรุมชี + เทียนฉือ" : "🏙️ Urumqi + Tianchi", hubs: ["urc", "tianchi"] },
      { id: "altay",   lbl: zh ? "🎿 阿勒泰將軍山／可可托海" : th ? "🎿 อัลไต เจียงจวินซาน" : "🎿 Altay / Koktokay", hubs: ["altay"] },
      { id: "hemu",    lbl: zh ? "❄️ 禾木吉克普林／喀納斯" : th ? "❄️ เหอมู่ & คานาสือ" : "❄️ Hemu / Kanas / Burqin", hubs: ["hemu", "kanas", "burqin"] },
      { id: "yili",    lbl: zh ? "💎 賽里木湖＋伊犁" : th ? "💎 ไซ่หลี่มู่ + อีหลี" : "💎 Sayram + Yili", hubs: ["sayram", "yining"] },
      { id: "turpan",  lbl: zh ? "🌸 吐魯番（3月下旬杏花）" : th ? "🌸 ถูลู่ฟาน (ปลาย มี.ค.)" : "🌸 Turpan (Late-Mar Blooms)", hubs: ["turpan"] },
      { id: "kashgar", lbl: zh ? "🐪 喀什古城＋帕米爾" : th ? "🐪 คัชการ์ + ปามีร์" : "🐪 Kashgar + Pamir", hubs: ["kashgar", "taxkorgan"] }
    ];

    const WIZ_CATS = [
      { id: "ski",   lbl: zh ? "🎿 滑雪地區" : th ? "🎿 ลานสกี" : "🎿 Ski Resorts" },
      { id: "onsen", lbl: zh ? "♨️ 溫泉地區" : th ? "♨️ ออนเซ็น" : "♨️ Hot Springs" },
      { id: "sight", lbl: zh ? "🏔️ 旅遊名勝＆藍冰打卡" : th ? "🏔️ ที่เที่ยว & น้ำแข็งสีฟ้า" : "🏔️ Sights & Blue Ice" },
      { id: "viral", lbl: zh ? "🔥 網紅特別節目" : th ? "🔥 กิจกรรมสุดฮิต" : "🔥 Viral & Special" },
      { id: "food",  lbl: zh ? "🍜 必食地道美食" : th ? "🍜 ร้านอาหารเด็ด" : "🍜 Must-Eat Dining" }
    ];

    const activeHubs = state.selectedRegions.length > 0
      ? new Set(REGION_CHIPS.filter(r => state.selectedRegions.includes(r.id)).flatMap(r => r.hubs))
      : null;

    const preview = state.step === 3 ? autoPlanFromWishlist(false) : null;
    const preMar20 = isBeforeMar20(state.startDate);

    function renderCategoryItems(catId) {
      const list = catId === "food"
        ? RESTAURANTS.filter(f => !activeHubs || activeHubs.has(f.hub))
        : ALL_SPOTS.filter(s => getWizardCat(s) === catId && (!activeHubs || activeHubs.has(s.hub)));

      if (list.length === 0) {
        return `<div class="p-3 text-xs font-bold text-[#7A848E]">${zh ? "所選地區暫無此分類項目（可點上方「🌐 全疆」或勾選其他地區）" : th ? "ไม่มีรายการในโซนที่เลือก (กด 'ทุกโซน' ด้านบนเพื่อดูทั้งหมด)" : "No items in selected regions (tap 'All Regions' above to view all)"}</div>`;
      }
      return `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          ${list.map(item => {
            const isFood = catId === "food";
            const picked = isFood ? (state.wishlistFoods || []).includes(item.id) : (state.wishlistSpots || []).includes(item.id);
            const hrs = getItemHours(isFood ? "food" : "spot", item);
            const blossomWarn = !isFood && preMar20 && isBlossomSpot(item);
            const strenuousWarn = !isFood && state.familySafetyFilter && isStrenuousSpot(item);
            const dimmed = state.familySafetyFilter && (blossomWarn || strenuousWarn) && !picked;

            return `
              <button type="button" data-toggleitem="${isFood ? 'food' : 'spot'}|${item.id}" class="wish-toggle-btn p-3 rounded-2xl border text-left cursor-pointer transition flex items-start justify-between gap-2 ${picked ? 'bg-[#EDF3EF] border-[#4F6F5F] shadow-sm' : 'bg-[#FFFEFC] border-[#E5DEC9] hover:border-[#8BA899]'} ${dimmed ? 'opacity-55' : ''}">
                <div class="space-y-1 min-w-0">
                  <div class="font-extrabold text-xs sm:text-sm text-[#2B353F]">${isFood ? loc(item.name) : loc(item.title)}</div>
                  <div class="text-[11px] text-[#616C75] line-clamp-2">${isFood ? loc(item.dish) : loc(item.desc)}</div>
                  <div class="flex flex-wrap items-center gap-1 text-[10px] font-extrabold text-[#495661]">
                    <span class="px-2 py-0.5 rounded-full bg-[#F5F2EC]">📍 ${loc(HUBS[item.hub])}</span>
                    <span class="px-2 py-0.5 rounded-full bg-[#F5F2EC]">🕒 ${fmtClock(hrs.openH)}–${fmtClock(hrs.closeH)}</span>
                    <span class="text-[#A84338]">${item.cny === 0 ? 'FREE' : fmtMoney(item.cny)}</span>
                  </div>
                  ${blossomWarn ? `<div class="text-[10px] font-extrabold text-[#B42318] bg-[#FDF4F2] px-2 py-0.5 rounded-lg inline-block">${t("apricotWarn")}</div>` : ''}
                  ${strenuousWarn ? `<div class="text-[10px] font-extrabold text-[#8A5A10] bg-[#FEF4DC] px-2 py-0.5 rounded-lg inline-block">${t("strenuousFlag")}</div>` : ''}
                </div>
                <span class="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold ${picked ? 'bg-[#4F6F5F] text-white' : 'bg-[#F5F2EC] text-[#6B747D]'}">${picked ? '✓' : '+'}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    }

    box.innerHTML = `
      <div class="v5-card p-5 sm:p-6 relative overflow-hidden">
        <div class="washi-blossom h-4 w-28 rounded-sm mx-auto -mt-7 mb-3 rotate-[-1deg]"></div>
        <div class="flex flex-col sm:flex-row items-center gap-5">
          <div class="shrink-0 w-full sm:w-44">
            <img src="./og-cover.jpg" alt="Xinjiang Winter-Spring Cover" class="w-full h-28 object-cover rounded-2xl border-2 border-[#E5DEC9] shadow-sm" />
          </div>
          <div class="space-y-1.5 text-center sm:text-left">
            <span class="inline-block px-3 py-0.5 rounded-full bg-[#EDF3EF] text-[#355545] text-xs font-extrabold">❄️ VERSION 6.0 · FAMILY-FIRST WINTER-SPRING TECHO</span>
            <h1 class="text-xl sm:text-2xl font-extrabold text-[#2B353F]">${t("brandTitle")}</h1>
            <p class="text-xs text-[#616C75]">
              ${th ? "วางแผนง่ายๆ แค่ 3 ขั้นตอน → สู่คู่มือพกพาแบบมินิมอล 5 แท็บ ใช้งานออฟไลน์ได้ในเหอมู่และคานาสือ!" : zh ? "極簡 3 步規劃 → 生成 5 分頁日式家族手帳！支援老幼車程預警、涉外酒店提醒、一鍵包車詢價單與離線 PWA。" : "Clean 3-step planning → Minimalist 5-tab family companion with drive-fatigue alerts, foreign-passport hotel notices & offline PWA!"}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2 mt-4 pt-3.5 border-t border-dashed border-[#E5DEC9]">
          ${[1, 2, 3].map(n => `
            <button data-pstep="${n}" class="pstep-dot px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer transition" style="background:${state.step===n ? '#4F6F5F' : state.step>n ? '#DCE8E0' : '#F5F2EC'}; color:${state.step===n ? '#FFF' : state.step>n ? '#355545' : '#6B747D'}">
              ${t(`step${n}`)}
            </button>
          `).join('<span class="w-1.5 h-1.5 rounded-full bg-[#C8D6CD]"></span>')}
        </div>
      </div>

      <!-- STEP 1: Who & When (Origin, Dates, Group, Passport Types, Flights) -->
      <div class="${state.step===1 ? '' : 'hidden'} v5-card p-5 sm:p-6 space-y-5">
        <div>
          <h2 class="text-lg font-extrabold text-[#2B353F]">🌍 ${t("step1")}</h2>
          <p class="text-xs font-bold text-[#616C75] mb-2">${t("selectOriginLbl")}</p>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
            ${ORIGINS.map(o => `
              <button type="button" data-origin="${o.id}" class="origin-btn p-2.5 rounded-2xl border text-left cursor-pointer ${state.originId===o.id ? 'bg-[#EDF3EF] border-[#4F6F5F]' : 'bg-[#FFFEFC] border-[#E5DEC9]'}">
                <div class="font-extrabold text-sm text-[#2B353F]">${o.flag} ${loc(o.name)}</div>
                <div class="text-[11px] text-[#6B747D] font-bold">${o.code} → URC</div>
              </button>
            `).join("")}
          </div>
          ${state.originId === "CUSTOM" ? `<input id="customOriginInput" type="text" value="${state.customOrigin}" placeholder="${t("customOriginPh")}" class="mt-2.5 w-full px-3.5 py-2 rounded-xl bg-white border border-[#C8D6CD] text-xs font-bold" />` : ''}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9]">
            <span class="block font-extrabold text-[#355545] mb-1">🛫 ${t("startDateLbl")}</span>
            <input id="startDateInput" type="date" value="${state.startDate}" class="w-full font-extrabold text-sm bg-transparent outline-none" />
          </label>
          <label class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9]">
            <span class="block font-extrabold text-[#355545] mb-1">🛬 ${t("endDateLbl")} (${days.length}${t("dayWord")} ${Math.max(0, days.length - 1)}${t("nightShort")})</span>
            <input id="endDateInput" type="date" value="${state.endDate}" class="w-full font-extrabold text-sm bg-transparent outline-none" />
          </label>
        </div>

        <div class="p-3.5 rounded-2xl bg-[#FAF6EC] border border-[#E6D9BC] text-xs space-y-1">
          <div class="font-extrabold text-[#7A5E2B]">☀️ ${zh ? "2月尾–3月初日照與天氣規律（北京時間）" : th ? "แสงแดดและสภาพอากาศตามฤดูกาล" : "Seasonal Daylight & Weather (Beijing Time)"}：🌅 ${daylight.sunrise} – 🌇 ${daylight.sunset} (${daylight.hours})</div>
          <div class="font-bold text-[#5C4630]">🌡️ ${daylight.temp}</div>
          ${preMar20 ? `<div class="font-extrabold text-[#A84338]">${t("apricotWarn")}</div>` : ''}
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          ${[
            { k: "adults", lbl: t("adultsLbl") },
            { k: "kids", lbl: t("kidsLbl") },
            { k: "seniors", lbl: t("seniorsLbl") },
            { k: "rooms", lbl: t("roomsLbl") }
          ].map(c => `
            <div class="p-3 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] flex flex-col items-center justify-center gap-2 text-center">
              <span class="font-extrabold text-xs leading-tight text-[#2B353F]">${c.lbl}</span>
              <div class="flex items-center gap-2">
                <button type="button" data-cnt="${c.k}" data-d="-1" class="cnt-btn w-8 h-8 rounded-full bg-white border border-[#DDD5C7] font-extrabold cursor-pointer">−</button>
                <span class="font-extrabold text-base w-5 text-center">${state[c.k]}</span>
                <button type="button" data-cnt="${c.k}" data-d="1" class="cnt-btn w-8 h-8 rounded-full bg-white border border-[#DDD5C7] font-extrabold cursor-pointer">+</button>
              </div>
            </div>
          `).join("")}
        </div>

        <!-- V6.0 NEW: Passport Type Multi-Select -->
        <div class="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] space-y-2 text-xs">
          <div class="font-extrabold text-[#2B353F]">${t("passportTypeLbl")}</div>
          <div class="flex flex-wrap gap-2">
            ${[
              { id: "hk_permit", lbl: t("ppHk") },
              { id: "tw_permit", lbl: t("ppTw") },
              { id: "foreign_passport", lbl: t("ppForeign") }
            ].map(pp => {
              const on = (state.passportTypes || []).includes(pp.id);
              return `<button type="button" data-pptype="${pp.id}" class="pp-btn px-3.5 py-2 rounded-full font-extrabold border cursor-pointer transition ${on ? 'bg-[#4F6F5F] text-white border-[#4F6F5F]' : 'bg-white border-[#DDD5C7] text-[#495661]'}">${on ? '✓ ' : ''}${pp.lbl}</button>`;
            }).join("")}
          </div>
          ${hasForeignPassport() ? `<div class="pt-1">${foreignHotelBadge()}</div>` : ''}
        </div>

        <div class="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-extrabold text-[#355545]">${loc(origin.visa)}</span>
            <span class="px-2.5 py-1 rounded-full bg-white border border-[#DDD5C7] font-extrabold text-[#A84338]">✈️ ${fmtRange(origin.estCny[0], origin.estCny[1])}</span>
          </div>
          <div>${priceDisclaimerBadge()}</div>
          <div class="space-y-2">
            ${origin.flights.map((fl, idx) => `
              <div class="p-2.5 rounded-xl bg-white border ${state.selectedFlightIdx===idx ? 'border-[#4F6F5F] bg-[#EDF3EF]/40' : 'border-[#E5DEC9]'} flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="font-extrabold text-[#2B353F]">${loc(fl.label)}</div>
                  <div class="text-[#616C75]">🛫 ${fl.outNo} (${fl.outDep}–${fl.outArr}) ｜ 🛬 ${fl.inNo} (${fl.inDep}–${fl.inArr})</div>
                </div>
                <button type="button" data-fl="${idx}" class="fl-btn px-3 py-1 rounded-full font-extrabold cursor-pointer ${state.selectedFlightIdx===idx ? 'bg-[#4F6F5F] text-white' : 'bg-[#F5F2EC] text-[#355545]'}">
                  ${state.selectedFlightIdx===idx ? '✓' : (th ? "เลือก" : zh ? "套用" : "Apply")}
                </button>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="flex justify-end">
          <button id="toStep2Btn" class="px-6 py-3 rounded-full text-sm font-extrabold bg-[#4F6F5F] text-white shadow cursor-pointer">${t("next")}</button>
        </div>
      </div>

      <!-- STEP 2: Smart Filtered Picker (Region-first + Family Safety Filter + 5 Collapsible Accordions) -->
      <div class="${state.step===2 ? '' : 'hidden'} v5-card p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 class="text-lg font-extrabold text-[#2B353F]">🎯 ${t("step2")}</h2>
            <p class="text-xs text-[#616C75]">${zh ? "預設只顯示所選地區活動，5 大分類收合為乾淨手風琴，逐類展開勾選即可！" : th ? "แสดงเฉพาะกิจกรรมในโซนที่เลือก จัดหมวดหมู่เป็น 5 แถบพับเก็บได้สะอาดตา!" : "Shows only selected-region activities by default across 5 clean collapsible accordions."}</p>
          </div>
          <button type="button" id="clearWishBtn" class="px-3 py-1 rounded-full bg-[#FAF8F4] border border-[#DDD5C7] text-xs font-extrabold text-[#616C75] cursor-pointer">🗑️ ${zh ? "清空" : th ? "ล้าง" : "Clear"}</button>
        </div>

        <!-- Family Safety Filter Toggle -->
        <label class="flex items-center justify-between gap-3 p-3.5 rounded-2xl border cursor-pointer text-xs ${state.familySafetyFilter ? 'bg-[#EDF3EF] border-[#4F6F5F]' : 'bg-[#FAF8F4] border-[#E5DEC9]'}">
          <span class="font-extrabold text-[#2B353F]">${t("safetyFilterLbl")}</span>
          <input id="familySafetyToggle" type="checkbox" ${state.familySafetyFilter ? 'checked' : ''} class="w-5 h-5 accent-[#4F6F5F] shrink-0" />
        </label>

        <!-- Overload Advisor -->
        <div class="p-3.5 rounded-2xl border text-xs space-y-2 ${load.overloaded ? 'bg-[#FDF4F2] border-[#EBC9C3]' : 'bg-[#EDF3EF] border-[#C6D8CC]'}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-extrabold ${load.overloaded ? 'text-[#A84338]' : 'text-[#2F6248]'}">
              ${load.overloaded ? '⚠️' : '🟢'} ${zh ? `已選 ${load.spots.length} 活動 (${(state.wishlistFoods||[]).length} 美食)｜預計需 ${load.neededDays} 日｜行程：${load.tripDays} 日` : th ? `เลือกแล้ว ${load.spots.length} กิจกรรม | ใช้เวลา ~${load.neededDays} วัน | ทริป ${load.tripDays} วัน` : `Picked ${load.spots.length} spots · Est. ${load.neededDays}d needed · Trip: ${load.tripDays}d`}
            </div>
            ${load.overloaded ? `<button type="button" id="autoExtendDaysBtn" class="px-3 py-1 rounded-full bg-[#2B353F] text-white font-extrabold cursor-pointer">📅 +${load.extraDaysNeeded}${t("dayWord")}</button>` : ''}
          </div>
          ${load.overloaded ? `
            <div class="flex flex-wrap gap-1.5">
              ${load.trimSuggestions.map(s => `<button type="button" data-rmwish="${s.id}" class="rm-wish-btn px-2.5 py-1 rounded-full bg-white border border-[#EBC9C3] text-[#A84338] font-extrabold cursor-pointer">✕ ${loc(s.title).slice(0, 14)}</button>`).join("")}
            </div>
          ` : ''}
        </div>

        <!-- Region Filter Chips -->
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[#495661]">
            <span>📍 ${zh ? "停留地區（預設顯示所選地區）：" : th ? "เลือกโซนภูมิภาค:" : "Selected Regions:"}</span>
            <button type="button" id="allRegionsBtn" class="px-2.5 py-0.5 rounded-full bg-[#FAF8F4] border border-[#DDD5C7] text-[11px] font-extrabold cursor-pointer">🌐 ${zh ? "顯示全疆" : th ? "ดูทุกโซน" : "All Regions"}</button>
          </div>
          <div class="flex flex-wrap gap-1.5 text-xs">
            ${REGION_CHIPS.map(r => {
              const on = state.selectedRegions.includes(r.id);
              return `<button type="button" data-reg="${r.id}" class="reg-chip px-3 py-1.5 rounded-full font-extrabold border cursor-pointer ${on ? 'bg-[#4F6F5F] text-white border-[#4F6F5F]' : 'bg-white border-[#DDD5C7] text-[#495661]'}">${r.lbl}</button>`;
            }).join("")}
          </div>
        </div>

        <!-- 5 Clean Collapsible Accordion Cards -->
        <div class="space-y-2.5">
          ${WIZ_CATS.map((c, idx) => {
            const count = c.id === "food"
              ? (state.wishlistFoods || []).length
              : (state.wishlistSpots || []).filter(id => { const s = ALL_SPOTS.find(x => x.id === id); return s && getWizardCat(s) === c.id; }).length;
            return `
              <details class="rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] p-3.5" ${idx === 0 ? 'open' : ''}>
                <summary class="flex items-center justify-between gap-2 cursor-pointer font-extrabold text-sm text-[#2B353F] list-none">
                  <span>${c.lbl}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs ${count > 0 ? 'bg-[#4F6F5F] text-white' : 'bg-white border border-[#DDD5C7] text-[#6B747D]'}">${count} ${zh ? "已選" : th ? "เลือกแล้ว" : "picked"} ▾</span>
                </summary>
                ${renderCategoryItems(c.id)}
              </details>
            `;
          }).join("")}
        </div>

        <div class="flex justify-between pt-2">
          <button id="backStep1Btn" class="px-5 py-2.5 rounded-full text-xs font-extrabold bg-white border border-[#DDD5C7] cursor-pointer">${t("prev")}</button>
          <button id="toStep3Btn" class="px-6 py-3 rounded-full text-sm font-extrabold bg-[#4F6F5F] text-white shadow cursor-pointer">${t("next")}</button>
        </div>
      </div>

      <!-- STEP 3: Transport & Hotel Auto-Match (Combined Clean Final Step) -->
      <div class="${state.step===3 ? '' : 'hidden'} v5-card p-5 sm:p-6 space-y-5">
        <div>
          <h2 class="text-lg font-extrabold text-[#2B353F] mb-1">🚆 ${t("step3")}</h2>
          <p class="text-xs text-[#616C75] mb-3">${zh ? "揀好交通模式同預設地圖，並檢視系統為你自動匹配嘅每晚最方便酒店！" : th ? "เลือกวิธีเดินทาง แอปแผนที่ และตรวจสอบโรงแรมที่ระบบจับคู่ให้อัตโนมัติ!" : "Choose transport, default map app, and review your auto-matched optimal nightly hotels."}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            ${[
              { id: "hybrid", title: zh ? "🔀 智能混合（推薦：>5h 飛/軟臥＋短途 4WD）" : th ? "🔀 แบบผสมอัจฉริยะ (แนะนำ!)" : "🔀 Smart Hybrid (Recommended)" },
              { id: "car",    title: zh ? "🚙 全程 4WD 雪胎當地包車" : th ? "🚙 รถเหมา 4WD ยางหิมะตลอดทริป" : "🚙 Full 4WD Snow-Tire Charter" },
              { id: "rail",   title: zh ? "🚆 「雪都號」軟臥專列＋高鐵" : th ? "🚆 รถไฟนอน Snow Train + รถไฟความเร็วสูง" : "🚆 Overnight Snow Train + HSR" },
              { id: "air",    title: zh ? "✈️ 疆內直飛內陸機＋景區包車" : th ? "✈️ บินในประเทศ + รถเหมาพื้นที่" : "✈️ Domestic Flights + Local Charter" }
            ].map(tr => `
              <button type="button" data-tr="${tr.id}" class="tr-btn p-3 rounded-2xl border text-left cursor-pointer font-extrabold ${state.transport===tr.id ? 'bg-[#EDF3EF] border-[#4F6F5F] text-[#2B353F]' : 'bg-[#FAF8F4] border-[#E5DEC9] text-[#495661]'}">${tr.title}</button>
            `).join("")}
          </div>
        </div>

        <!-- Default Map Provider -->
        <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] space-y-2 text-xs">
          <div class="font-extrabold text-[#2B353F]">${t("mapProviderLbl")}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button type="button" data-mapprov="amap" class="map-prov-btn p-2.5 rounded-xl border text-left cursor-pointer font-extrabold ${(state.mapProvider || 'amap')==='amap' ? 'bg-[#EDF3EF] border-[#4F6F5F] text-[#2B353F]' : 'bg-white border-[#DDD5C7] text-[#495661]'}">${t("mapAmapTitle")}</button>
            <button type="button" data-mapprov="google" class="map-prov-btn p-2.5 rounded-xl border text-left cursor-pointer font-extrabold ${state.mapProvider==='google' ? 'bg-[#FDF4F2] border-[#C85A4B] text-[#8E352B]' : 'bg-white border-[#DDD5C7] text-[#495661]'}">${t("mapGoogleTitle")}</button>
          </div>
        </div>

        <!-- Auto-Matched Optimal Route & Hotels -->
        ${preview ? `
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-extrabold text-[#355545]">🗺️ ${preview.plannedNights.map(p => loc(HUBS[p.hub])).filter((v, i, a) => i === 0 || a[i - 1] !== v).join(" → ")}</div>
              ${priceDisclaimerBadge()}
            </div>
            ${hasForeignPassport() ? `<div>${foreignHotelBadge()}</div>` : ''}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${preview.plannedNights.map((pn, nIdx) => {
                const curH = (state.dayPlans[nIdx] && state.dayPlans[nIdx].hotel && state.dayPlans[nIdx].hotel._userEdited) ? state.dayPlans[nIdx].hotel : pn.hotel;
                const iso = days[nIdx] || state.startDate;
                return `
                  <div class="p-3 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] flex items-center justify-between gap-2 text-xs">
                    <div class="min-w-0 space-y-0.5">
                      <div class="font-extrabold text-[#355545]">${t("nightWord")} ${nIdx + 1} (${iso.slice(5)}) · 📍 ${loc(HUBS[curH.hub])}</div>
                      <div class="font-extrabold text-[#2B353F] truncate">${loc(curH.name)}</div>
                      <div class="text-[#616C75]">${fmtMoney(curH.cny)}${t("perNight")}</div>
                    </div>
                    <button type="button" data-edithotel="${nIdx}" class="edit-hotel-btn shrink-0 px-2.5 py-1.5 rounded-full bg-white border border-[#DDD5C7] font-extrabold text-[#355545] cursor-pointer">${t("editShort")}</button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        ` : ''}

        <label class="block p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] text-xs">
          <span class="block font-extrabold text-[#355545] mb-1">🎀 ${t("tripTitleLbl")}</span>
          <input id="tripNameInput" type="text" value="${state.tripName}" class="w-full font-extrabold text-sm bg-transparent outline-none" />
        </label>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <button id="backStep2Btn" class="px-5 py-2.5 rounded-full text-xs font-extrabold bg-white border border-[#DDD5C7] cursor-pointer">${t("prev")}</button>
          <button id="genV6Btn" class="px-7 py-3.5 rounded-full text-sm sm:text-base font-extrabold bg-[#4F6F5F] hover:bg-[#3D594B] text-white shadow-md transition cursor-pointer">
            ${t("genV6")}
          </button>
        </div>
      </div>
    `;

    // Bind Step 1–3 Events
    box.querySelectorAll(".pstep-dot").forEach(b => b.addEventListener("click", () => { state.step = Number(b.dataset.pstep); renderPassport(); }));
    box.querySelectorAll(".origin-btn").forEach(b => b.addEventListener("click", () => {
      state.originId = b.dataset.origin; state.selectedFlightIdx = 0; state.customFlightPricePerPaxCur = null;
      const o = ORIGINS.find(x => x.id === state.originId);
      if (o && o.flights[0]) {
        const fl = o.flights[0];
        state.outFlightNo = fl.outNo; state.outDepTime = fl.outDep; state.outArrTime = fl.outArr;
        state.inFlightNo = fl.inNo; state.inDepTime = fl.inDep; state.inArrTime = fl.inArr;
      }
      if (b.dataset.origin === "BKK" && !state.passportTypes.includes("foreign_passport")) {
        state.passportTypes.push("foreign_passport");
      }
      saveState(); renderPassport();
    }));
    box.querySelectorAll(".fl-btn").forEach(b => b.addEventListener("click", () => {
      const idx = Number(b.dataset.fl); state.selectedFlightIdx = idx;
      const fl = origin.flights[idx];
      state.outFlightNo = fl.outNo; state.outDepTime = fl.outDep; state.outArrTime = fl.outArr;
      state.inFlightNo = fl.inNo; state.inDepTime = fl.inDep; state.inArrTime = fl.inArr;
      saveState(); renderPassport();
    }));
    const co = document.getElementById("customOriginInput"); if (co) co.addEventListener("input", e => { state.customOrigin = e.target.value; saveState(); });
    box.querySelectorAll(".cnt-btn").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.cnt, d = Number(b.dataset.d);
      const min = (k === "rooms") ? 1 : 0;
      const cand = Math.max(min, Math.min(12, state[k] + d));
      if ((k === "adults" && cand + state.seniors < 1) || (k === "seniors" && state.adults + cand < 1)) return;
      state[k] = cand;
      if ((state.seniors > 0 || state.kids > 0) && !state._userManualSafetyToggle) state.familySafetyFilter = true;
      saveState(); renderPassport();
    }));
    box.querySelectorAll(".pp-btn").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.pptype;
      const idx = state.passportTypes.indexOf(id);
      if (idx >= 0 && state.passportTypes.length > 1) state.passportTypes.splice(idx, 1);
      else if (idx < 0) state.passportTypes.push(id);
      saveState(); renderPassport();
    }));
    const sd = document.getElementById("startDateInput"), ed = document.getElementById("endDateInput");
    if (sd) sd.addEventListener("change", e => { if (!e.target.value) return; state.startDate = e.target.value; if (state.endDate < state.startDate) state.endDate = state.startDate; ensureDayPlans(false); saveState(); renderPassport(); });
    if (ed) ed.addEventListener("change", e => { if (!e.target.value) return; state.endDate = e.target.value; if (state.endDate < state.startDate) state.endDate = state.startDate; ensureDayPlans(false); saveState(); renderPassport(); });

    const fst = document.getElementById("familySafetyToggle");
    if (fst) fst.addEventListener("change", e => { state.familySafetyFilter = e.target.checked; state._userManualSafetyToggle = true; saveState(); renderPassport(); });
    const ar = document.getElementById("allRegionsBtn");
    if (ar) ar.addEventListener("click", () => { state.selectedRegions = []; state._allRegionsExplicit = true; saveState(); renderPassport(); });
    box.querySelectorAll(".reg-chip").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.reg;
      state._allRegionsExplicit = false;
      const idx = state.selectedRegions.indexOf(id);
      if (idx >= 0) state.selectedRegions.splice(idx, 1); else state.selectedRegions.push(id);
      saveState(); renderPassport();
    }));
    box.querySelectorAll(".wish-toggle-btn").forEach(b => b.addEventListener("click", () => {
      const [kind, id] = b.dataset.toggleitem.split("|");
      const arr = kind === "food" ? state.wishlistFoods : state.wishlistSpots;
      const idx = arr.indexOf(id);
      if (idx >= 0) arr.splice(idx, 1); else arr.push(id);
      saveState(); renderPassport();
    }));
    box.querySelectorAll(".rm-wish-btn").forEach(b => b.addEventListener("click", () => {
      const idx = state.wishlistSpots.indexOf(b.dataset.rmwish);
      if (idx >= 0) state.wishlistSpots.splice(idx, 1);
      saveState(); renderPassport();
    }));
    const cw = document.getElementById("clearWishBtn");
    if (cw) cw.addEventListener("click", () => { state.wishlistSpots = []; state.wishlistFoods = []; saveState(); renderPassport(); });
    const ae = document.getElementById("autoExtendDaysBtn");
    if (ae) ae.addEventListener("click", () => {
      const end = new Date(state.endDate + "T00:00:00");
      end.setDate(end.getDate() + load.extraDaysNeeded);
      state.endDate = end.toISOString().slice(0, 10);
      ensureDayPlans(false); saveState(); renderPassport();
    });

    box.querySelectorAll(".tr-btn").forEach(b => b.addEventListener("click", () => { state.transport = b.dataset.tr; saveState(); renderPassport(); }));
    box.querySelectorAll(".map-prov-btn").forEach(b => b.addEventListener("click", () => { state.mapProvider = b.dataset.mapprov; saveState(); renderPassport(); }));
    box.querySelectorAll(".edit-hotel-btn").forEach(b => b.addEventListener("click", () => {
      const nIdx = Number(b.dataset.edithotel);
      while (state.dayPlans.length <= nIdx) {
        state.dayPlans.push({ hotel: hotelFromId("h_urc_conrad"), locked: false, unlockedBuf: {}, slots: { morning: [], afternoon: [], evening: [] }, note: "" });
      }
      if (preview && preview.plannedNights[nIdx] && !(state.dayPlans[nIdx].hotel && state.dayPlans[nIdx].hotel._userEdited)) {
        state.dayPlans[nIdx].hotel = { ...preview.plannedNights[nIdx].hotel };
      }
      openHotelPicker(nIdx, () => {
        if (state.dayPlans[nIdx] && state.dayPlans[nIdx].hotel) state.dayPlans[nIdx].hotel._userEdited = true;
        saveState(); renderPassport();
      });
    }));
    const tn = document.getElementById("tripNameInput"); if (tn) tn.addEventListener("input", e => { state.tripName = e.target.value; saveState(); });

    const navBind = (id, step) => { const el = document.getElementById(id); if (el) el.addEventListener("click", () => { state.step = step; renderPassport(); window.scrollTo({ top: 0, behavior: "instant" }); }); };
    navBind("toStep2Btn", 2);
    navBind("backStep1Btn", 1);
    navBind("toStep3Btn", 3);
    navBind("backStep2Btn", 2);

    const gb = document.getElementById("genV6Btn");
    if (gb) gb.addEventListener("click", () => {
      state.configured = true; state.selectedDayIdx = 0;
      autoPlanFromWishlist(true);
      showView("breakdownView");
    });
  };

  // 5. Stage 2: Clean 5-Tab Bottom Navigation Bar
  window.renderBottomNav = function () {
    const nav = document.getElementById("bottomNav");
    if (!nav) return;
    const show = state.configured && state.currentView !== "passportView";
    nav.classList.toggle("hidden", !show);
    if (!show) return;

    const tabs = [
      { id: "mapHomeView",        match: ["mapHomeView"],                                    icon: "🏠", lbl: t("navToday") },
      { id: "breakdownView",      match: ["breakdownView", "itineraryView"],                 icon: "📋", lbl: t("navPlan") },
      { id: "transitSkiHubView",  match: ["transitSkiHubView", "mapCanvasView", "skiHubView", "backupVaultView"], icon: "🗺️", lbl: t("navTransitSki") },
      { id: "stayFoodBudgetView", match: ["stayFoodBudgetView", "hotelCompareView", "foodLibraryView", "budgetView"], icon: "🏨", lbl: t("navStayBudget") },
      { id: "transportView",      match: ["transportView"],                                  icon: "❄️", lbl: t("navSos") }
    ];
    nav.innerHTML = `
      <div class="max-w-3xl mx-auto grid grid-cols-5 gap-1">
        ${tabs.map(tb => {
          const active = tb.match.includes(state.currentView);
          return `
            <button data-bnav="${tb.id}" class="flex flex-col items-center justify-center py-1.5 rounded-xl cursor-pointer transition ${active ? 'bg-[#EDF3EF] text-[#2F5241] border border-[#B9CEBF]' : 'text-[#5A6570] hover:bg-[#F5F2EC]'}">
              <span class="text-base leading-none">${tb.icon}</span>
              <span class="text-[11px] font-extrabold mt-0.5 truncate max-w-full px-0.5">${tb.lbl}</span>
            </button>
          `;
        }).join("")}
      </div>
    `;
    nav.querySelectorAll("[data-bnav]").forEach(b => b.addEventListener("click", () => showView(b.dataset.bnav)));
  };

  // 6. Consolidated Hub Views for Tab 3 (🗺️ 交通/雪場) & Tab 4 (🏨 住/食/預算)
  window.renderTransitSkiHubView = function () {
    ensureV6State();
    const box = document.getElementById("transitSkiHubView");
    if (!box) return;
    const zh = state.lang === "zh", th = state.lang === "th";
    const sub = state.transitSkiSubTab || "map";
    box.innerHTML = `
      <div class="v5-card p-3 flex flex-wrap items-center justify-center gap-2 text-xs">
        <button data-tssub="map" class="ts-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='map' ? 'bg-[#4F6F5F] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🗺️ ${t("navMap")}</button>
        <button data-tssub="ski" class="ts-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='ski' ? 'bg-[#4F6F5F] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🎿 ${t("navSki")}</button>
        <button data-tssub="vault" class="ts-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='vault' ? 'bg-[#4F6F5F] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🏔️ ${t("navVault")} (${ALL_SPOTS.length})</button>
      </div>
    `;
    box.querySelectorAll(".ts-sub-btn").forEach(b => b.addEventListener("click", () => {
      state.transitSkiSubTab = b.dataset.tssub;
      saveState();
      renderTransitSkiHubView();
    }));

    // Toggle embedded sub-sections cleanly without duplicating DOM IDs
    ["mapCanvasView", "skiHubView", "backupVaultView"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add("hidden");
    });
    if (sub === "map") {
      document.getElementById("mapCanvasView").classList.remove("hidden");
      window.renderMapCanvasView();
    } else if (sub === "ski") {
      document.getElementById("skiHubView").classList.remove("hidden");
      window.renderSkiHubView();
    } else {
      document.getElementById("backupVaultView").classList.remove("hidden");
      window.renderBackupVault();
    }
  };

  window.renderStayFoodBudgetView = function () {
    ensureV6State();
    const box = document.getElementById("stayFoodBudgetView");
    if (!box) return;
    const sub = state.stayBudgetSubTab || "hotels";
    box.innerHTML = `
      <div class="v5-card p-3 flex flex-wrap items-center justify-center gap-2 text-xs">
        <button data-sfsub="hotels" class="sf-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='hotels' ? 'bg-[#4F6F5F] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🏨 ${t("navHotels")}</button>
        <button data-sfsub="food" class="sf-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='food' ? 'bg-[#4F6F5F] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🍜 ${t("navFood")}</button>
        <button data-sfsub="budget" class="sf-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='budget' ? 'bg-[#4F6F5F] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">💰 ${t("navBudget")}</button>
      </div>
    `;
    box.querySelectorAll(".sf-sub-btn").forEach(b => b.addEventListener("click", () => {
      state.stayBudgetSubTab = b.dataset.sfsub;
      saveState();
      renderStayFoodBudgetView();
    }));

    ["hotelCompareView", "foodLibraryView", "budgetView"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add("hidden");
    });
    if (sub === "hotels") {
      document.getElementById("hotelCompareView").classList.remove("hidden");
      window.renderHotelCompareView();
    } else if (sub === "food") {
      document.getElementById("foodLibraryView").classList.remove("hidden");
      window.renderFoodLibrary();
    } else {
      document.getElementById("budgetView").classList.remove("hidden");
      window.renderBudgetView();
    }
  };

  // 7. Decorate Companion Views with V6.0 Guardrails, Disclaimers, Charter Exporter & Affiliate Hooks
  const v5RenderMapHome = window.renderMapHome;
  window.renderMapHome = function () {
    ensureV6State();
    v5RenderMapHome();
    const box = document.getElementById("mapHomeView");
    if (!box) return;
    const days = getTripDays();
    const hasLongDrive = hasEldersOrKids() && days.some((_, i) => window.V5_ENGINE.computeDayScheduleV5(i).totalDriveH > 3.5);
    const bar = `
      <div class="v5-card p-4 flex flex-wrap items-center justify-between gap-2.5 text-xs">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-0.5 rounded-full bg-[#EDF3EF] text-[#2F5241] font-extrabold">${t("offlineReadyBadge")}</span>
            ${priceDisclaimerBadge()}
          </div>
          ${hasLongDrive ? `<div class="font-extrabold text-[#B42318]">${t("driveFatigueWarn")}</div>` : ''}
          ${hasForeignPassport() ? `<div>${foreignHotelBadge()}</div>` : ''}
        </div>
        <button id="v6DashCopyQuoteBtn" class="px-4 py-2 rounded-full bg-[#C85A4B] text-white font-extrabold shadow-sm cursor-pointer shrink-0">${t("copyQuoteBtn")}</button>
      </div>
    `;
    box.insertAdjacentHTML("afterbegin", bar);
    const btn = document.getElementById("v6DashCopyQuoteBtn");
    if (btn) btn.addEventListener("click", window.copyFamilyCharterQuote);
  };

  const v5RenderBreakdown = window.renderBreakdownView;
  window.renderBreakdownView = function () {
    ensureV6State();
    v5RenderBreakdown();
    const box = document.getElementById("breakdownView");
    if (!box) return;

    // Add 1-Click Charter Quote Exporter button next to Optimize button
    const optBtn = document.getElementById("bdOptimizeAllBtn");
    if (optBtn && !document.getElementById("v6BdQuoteBtn")) {
      optBtn.insertAdjacentHTML("afterend", `<button id="v6BdQuoteBtn" class="px-3.5 py-2 rounded-full text-xs font-extrabold bg-[#C85A4B] text-white shadow-sm cursor-pointer">${t("copyQuoteBtn")}</button>`);
      document.getElementById("v6BdQuoteBtn").addEventListener("click", window.copyFamilyCharterQuote);
    }

    // Inject >3.5h Elder/Child Drive Guardrail, Apricot Blossom Warning & Foreign Passport Hotel Alert on each Day card
    const days = getTripDays();
    const cards = box.querySelectorAll(".space-y-4 > .v5-card");
    cards.forEach((card, dIdx) => {
      const sch = window.V5_ENGINE.computeDayScheduleV5(dIdx);
      const iso = days[dIdx] || state.startDate;
      if (hasEldersOrKids() && sch.totalDriveH > 3.5) {
        const header = card.firstElementChild;
        if (header) {
          header.insertAdjacentHTML("afterend", `<div class="v6-drive-alert p-2.5 rounded-xl bg-[#FEF4DC] border border-[#EBD29A] text-xs font-extrabold text-[#8A5A10]">${t("driveFatigueWarn")} (${sch.totalDriveH}h)</div>`);
        }
      }
      if (isBeforeMar20(iso)) {
        const hasBlossom = sch.flat.some(r => !r.isRest && r.it.kind === "spot" && isBlossomSpot(r.obj));
        if (hasBlossom) {
          const header = card.firstElementChild;
          if (header) {
            header.insertAdjacentHTML("afterend", `<div class="v6-blossom-alert p-2.5 rounded-xl bg-[#FDF4F2] border border-[#EBC9C3] text-xs font-extrabold text-[#B42318]">${t("apricotWarn")}</div>`);
          }
        }
      }
      if (hasForeignPassport()) {
        const hotelBar = card.querySelector(".bg-\\[\\#F5EFE6\\]");
        if (hotelBar && !hotelBar.querySelector(".v6-foreign-tag")) {
          hotelBar.insertAdjacentHTML("beforeend", `<div class="v6-foreign-tag w-full pt-1">${foreignHotelBadge()}</div>`);
        }
      }
    });
  };

  const v5RenderVault = window.renderBackupVault;
  window.renderBackupVault = function () {
    ensureV6State();
    v5RenderVault();
    if (!isBeforeMar20(state.startDate)) return;
    const box = document.getElementById("backupVaultView");
    if (!box) return;
    box.querySelectorAll(".pin-spot-btn").forEach(btn => {
      const s = ALL_SPOTS.find(x => x.id === btn.dataset.pinspot);
      if (isBlossomSpot(s)) {
        const card = btn.closest(".v5-card");
        if (card && !card.querySelector(".v6-blossom-tag")) {
          card.insertAdjacentHTML("afterbegin", `<div class="v6-blossom-tag px-2.5 py-1 rounded-xl bg-[#FDF4F2] border border-[#EBC9C3] text-[11px] font-extrabold text-[#B42318]">${t("apricotWarn")}</div>`);
        }
      }
    });
  };

  const v5RenderHotelCmp = window.renderHotelCompareView;
  window.renderHotelCompareView = function () {
    ensureV6State();
    v5RenderHotelCmp();
    const box = document.getElementById("hotelCompareView");
    if (!box) return;
    // Inject Dynamic Price Disclaimer & Foreign Passport Alert at top
    const topCard = box.querySelector(".v5-card");
    if (topCard) {
      topCard.insertAdjacentHTML("beforeend", `<div class="flex flex-wrap items-center gap-1.5 pt-1">${priceDisclaimerBadge()} ${foreignHotelBadge()}</div>`);
    }
    // Rewrite booking links via buildAffiliateUrl + add foreign badge to each hotel card
    box.querySelectorAll('a[href*="trip.com"]').forEach(a => {
      if (window.buildAffiliateUrl) a.href = window.buildAffiliateUrl(a.href);
    });
    if (hasForeignPassport()) {
      box.querySelectorAll(".cmp-h-btn").forEach(btn => {
        const card = btn.closest(".v5-card");
        if (card && !card.querySelector(".v6-foreign-card-tag")) {
          card.insertAdjacentHTML("afterbegin", `<div class="v6-foreign-card-tag">${foreignHotelBadge()}</div>`);
        }
      });
    }
  };

  const v5RenderBudget = window.renderBudgetView;
  window.renderBudgetView = function () {
    ensureV6State();
    v5RenderBudget();
    const box = document.getElementById("budgetView");
    if (!box) return;
    const topCard = box.querySelector(".v5-card");
    if (topCard && !topCard.querySelector(".v6-price-disc")) {
      topCard.insertAdjacentHTML("beforeend", `<div class="v6-price-disc flex flex-wrap items-center justify-between gap-2 pt-1">${priceDisclaimerBadge()} <button id="v6BudQuoteBtn" class="px-3.5 py-1.5 rounded-full bg-[#C85A4B] text-white text-xs font-extrabold cursor-pointer">${t("copyQuoteBtn")}</button></div>`);
      document.getElementById("v6BudQuoteBtn").addEventListener("click", window.copyFamilyCharterQuote);
    }
  };

  const v5RenderTransport = window.renderTransportView;
  window.renderTransportView = function () {
    ensureV6State();
    v5RenderTransport();
    const box = document.getElementById("transportView");
    if (!box) return;
    const bar = `
      <div class="v5-card p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span class="font-extrabold text-[#2F5241]">${t("offlineReadyBadge")}</span>
        <button id="v6SosQuoteBtn" class="px-4 py-2 rounded-full bg-[#C85A4B] text-white font-extrabold cursor-pointer">${t("copyQuoteBtn")}</button>
      </div>
    `;
    box.insertAdjacentHTML("afterbegin", bar);
    const btn = document.getElementById("v6SosQuoteBtn");
    if (btn) btn.addEventListener("click", window.copyFamilyCharterQuote);
  };

  const v5RenderSkiHub = window.renderSkiHubView;
  window.renderSkiHubView = function () {
    ensureV6State();
    if (typeof v5RenderSkiHub === "function") v5RenderSkiHub();
    const box = document.getElementById("skiHubView");
    if (!box) return;
    box.querySelectorAll('a[href*="trip.com"]').forEach(a => {
      if (window.buildAffiliateUrl) a.href = window.buildAffiliateUrl(a.href);
    });
  };

  // Register V6.0 Offline PWA Service Worker safely
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  window.V6_APP = {
    ensureV6State, hasForeignPassport, hasEldersOrKids, isBeforeMar20,
    buildFamilyCharterQuoteText
  };
})();
