// =========================================================================
// 雪嶺藍冰・新疆冬春家族手帳 V6.1 — 2-Stage Progressive UI & UX Polish
// File: js/v6_app.js
// V6.1 Upgrades:
//   1. Prominent Magazine-Cover Hero with 2 CTAs: 🚀 3 步度身訂造 & 👀 一鍵預覽 6 日示範手帳
//   2. Redesigned Step 2: 3 One-Click Theme Packages + Visible Removable Selected Chips Bar
//      + Reframed "➕ 想加料？自選更多景點與美食" Accordions with Priority Badges
//   3. Post-Generation Default Landing -> Tab 1 (🏠 今日) + Leaflet invalidateSize Fix
//   4. Clean 3-Control Mobile Daily Toolbar + Remove Duplicate SOS Quote CTA
// =========================================================================

(function () {
  "use strict";

  // 1. V6.1 Centralized Trilingual Dictionary
  const UI_V6 = {
    zh: {
      brandTitle: "雪嶺藍冰・新疆冬春家族手帳 V6.1",
      v5DashTitle: "❄️💎 雪嶺藍冰・新疆家族手帳 V6.1・今日總覽",
      brandSub: "2月尾–3月初・極簡家族雙階段手帳 (HK$ / ¥)",
      defaultTripName: "雪嶺藍冰・新疆冬春家族之旅",
      step1: "1. 邊個去・幾時去",
      step2: "2. 精選活動（老幼過濾）",
      step3: "3. 交通與最優酒店",
      heroCtaPlan: "🚀 3 步度身訂造",
      heroCtaDemo: "👀 一鍵預覽 6 日示範手帳",
      demoBannerTxt: "目前為示範行程，隨時點此「修改資料」自訂人數與日期",
      demoBannerEdit: "修改資料",
      addMoreHeading: "➕ 想加料？自選更多景點與美食",
      genV6: "✨ 生成我的極簡家族手帳 V6.1",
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
      brandTitle: "Xinjiang Winter-Spring Family Techo V6.1",
      v5DashTitle: "❄️💎 Xinjiang Family Techo V6.1 · Today",
      brandSub: "Late Feb – Early Mar · Minimalist Family Techo",
      defaultTripName: "Xinjiang Winter-Spring Family Techo",
      step1: "1. Who & When",
      step2: "2. Smart Filtered Picker",
      step3: "3. Transit & Auto-Hotels",
      heroCtaPlan: "🚀 3-Step Custom Plan",
      heroCtaDemo: "👀 1-Click 6-Day Demo Preview",
      demoBannerTxt: "Viewing 6-day demo itinerary — tap 'Edit Profile' anytime to customize travelers & dates",
      demoBannerEdit: "Edit Profile",
      addMoreHeading: "➕ Want More? Browse Extra Sights & Dining",
      genV6: "✨ Generate My Minimalist Family Techo V6.1",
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
      brandTitle: "คู่มือครอบครัวซินเจียง ฤดูหนาว-ใบไม้ผลิ V6.1",
      v5DashTitle: "❄️💎 คู่มือครอบครัวซินเจียง V6.1 · ภาพรวมวันนี้",
      brandSub: "ปลาย ก.พ. – ต้น มี.ค. · แพลนครอบครัวแบบมินิมอล (฿ / ¥)",
      defaultTripName: "คู่มือครอบครัวซินเจียง ฤดูหนาว-ใบไม้ผลิ",
      step1: "1. ใครไป & วันเดินทาง",
      step2: "2. เลือกกิจกรรม (กรองครอบครัว)",
      step3: "3. การเดินทาง & โรงแรม",
      heroCtaPlan: "🚀 วางแผนเองใน 3 ขั้นตอน",
      heroCtaDemo: "👀 ดูตัวอย่างทริป 6 วันทันที",
      demoBannerTxt: "นี่คือแผนตัวอย่าง แตะ 'แก้ไขข้อมูล' เพื่อปรับจำนวนคนและวันเดินทางได้ทุกเมื่อ",
      demoBannerEdit: "แก้ไขข้อมูล",
      addMoreHeading: "➕ อยากเพิ่มอีกไหม? เลือกที่เที่ยวและร้านอาหารเพิ่มเติม",
      genV6: "✨ สร้างคู่มือครอบครัวซินเจียง V6.1",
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

  // 2. Step 2 One-Click Theme Packages (Eliminates "無從入手")
  const THEME_PACKAGES = [
    {
      id: "pkg_north_family",
      title: {
        zh: "❄️ A. 北疆粉雪親子慢活（預設推薦）",
        en: "❄️ A. North XJ Powder Family Pace (Recommended)",
        th: "❄️ A. ซินเจียงเหนือหิมะฟู สไตล์ครอบครัว (แนะนำ)"
      },
      desc: {
        zh: "將軍山＋禾木晨霧＋吉克普林纜車＋五江溫泉＋五百里美食",
        en: "Jiangjunshan + Hemu Mist + Jikepulin Gondola + Wujiang Onsen",
        th: "เจียงจวินซาน + เหอมู่ + กระเช้าจี๋เค่อผู่หลิน + ออนเซ็นอู่เจียง"
      },
      regions: ["urc", "altay", "hemu"],
      spots: ["a1", "s_jiangjun_party", "a2", "a3", "s_wujiang_onsen", "s_wubaili"],
      foods: ["f_altay_wubaili", "f_hemu_hotpot"]
    },
    {
      id: "pkg_urc_onsen",
      title: {
        zh: "♨️ B. 烏市＋天池輕鬆溫泉",
        en: "♨️ B. Urumqi + Tianchi Relaxed Onsen",
        th: "♨️ B. อุรุมชี + เทียนฉือ แช่ออนเซ็นชิลล์ๆ"
      },
      desc: {
        zh: "零長途拉車！絲綢之路滑雪＋天山天池＋五江溫泉＋大巴扎",
        en: "Zero long drives! Silk Road Ski + Tianchi + Wujiang Onsen + Grand Bazaar",
        th: "ไม่ต้องนั่งรถไกล! สกีซิลค์โรด + เทียนฉือ + ออนเซ็น + แกรนด์บาซาร์"
      },
      regions: ["urc"],
      spots: ["s_silkroad", "s_wujiang_onsen", "u3", "u2", "u1"],
      foods: ["f_tianchi_farm", "f_urc_pomegranate"]
    },
    {
      id: "pkg_ski_pro",
      title: {
        zh: "🎿 C. 阿勒泰／禾木滑雪專線",
        en: "🎿 C. Altay / Hemu Dedicated Ski Line",
        th: "🎿 C. เส้นทางสกีอัลไต / เหอมู่จัดเต็ม"
      },
      desc: {
        zh: "三大頂級粉雪場：將軍山日夜滑＋可可托海＋吉克普林＋夕陽派對",
        en: "3 top powder resorts: Jiangjunshan + Koktokay + Jikepulin + Sunset Party",
        th: "3 ลานสกีหิมะฟูระดับโลก: เจียงจวินซาน + เค่อเค่อทัวไห่ + จี๋เค่อผู่หลิน"
      },
      regions: ["altay", "hemu"],
      spots: ["a1", "s_koktokay", "a3", "s_jiangjun_party", "s_wubaili"],
      foods: ["f_altay_wubaili", "f_hemu_taoyuan"]
    }
  ];

  // 3. V6.1 State Helpers & Guardrails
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
    if (!state.activeThemePkg) state.activeThemePkg = "pkg_north_family";
    if (!state.transitSkiSubTab) state.transitSkiSubTab = "map";
    if (!state.stayBudgetSubTab) state.stayBudgetSubTab = "hotels";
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
    return d.slice(5, 10) < "03-20";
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

  // 4. 1-Click Family Charter Quote Exporter (WhatsApp / WeChat)
  function buildFamilyCharterQuoteText() {
    ensureV6State();
    const days = getTripDays();
    const od = getOriginDisplay();
    const bud = window.V5_ENGINE ? window.V5_ENGINE.computeBudgetV5() : null;
    const fx = window.V5_ENGINE ? window.V5_ENGINE.getActiveFx() : FX[state.lang];

    const ppMap = { hk_permit: t("ppHk"), tw_permit: t("ppTw"), foreign_passport: t("ppForeign") };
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
        <button id="selectQuoteBtn" class="w-full py-2.5 rounded-full bg-[#335C47] text-white text-xs font-extrabold cursor-pointer">📋 Select &amp; Copy</button>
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

  // 5. Stage 1: Prominent Magazine-Cover Hero + Clean 3-Step Collapsible Wizard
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

    // Build visible removable chips for Step 2
    const selectedChips = [
      ...(state.wishlistSpots || []).map(id => {
        const s = ALL_SPOTS.find(x => x.id === id);
        if (!s) return null;
        return { kind: "spot", id, label: loc(s.title).replace(/（.*?）|\(.*?\)/g, "").trim() };
      }).filter(Boolean),
      ...(state.wishlistFoods || []).map(id => {
        const f = RESTAURANTS.find(x => x.id === id);
        if (!f) return null;
        return { kind: "food", id, label: "🍜 " + loc(f.name).replace(/（.*?）|\(.*?\)/g, "").trim() };
      }).filter(Boolean)
    ];

    function renderCategoryItems(catId) {
      const list = catId === "food"
        ? RESTAURANTS.filter(f => !activeHubs || activeHubs.has(f.hub))
        : ALL_SPOTS.filter(s => getWizardCat(s) === catId && (!activeHubs || activeHubs.has(s.hub)));

      if (list.length === 0) {
        return `<div class="p-3 text-xs font-bold text-[#7A848E]">${zh ? "所選地區暫無此分類項目（可點上方「🌐 顯示全疆」或勾選其他地區）" : th ? "ไม่มีรายการในโซนที่เลือก (กด 'ทุกโซน' ด้านบน)" : "No items in selected regions (tap 'All Regions' above)"}</div>`;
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

            const prioBadges = [];
            if (!isFood) {
              if (item.core) prioBadges.push(`<span class="px-1.5 py-0.5 rounded bg-[#FDF4F2] text-[#A84338]">🔥 ${zh ? "必去" : th ? "ต้องไป" : "Must"}</span>`);
              if (item.cat === "ski") prioBadges.push(`<span class="px-1.5 py-0.5 rounded bg-[#EBF3FA] text-[#28537D]">🎿 ${zh ? "滑雪" : th ? "สกี" : "Ski"}</span>`);
              if (item.easyWalk && (item.altM || 0) < 2500) prioBadges.push(`<span class="px-1.5 py-0.5 rounded bg-[#EDF3EF] text-[#2F5241]">👨‍👩‍👧 ${zh ? "親子輕鬆" : th ? "ครอบครัว" : "Family"}</span>`);
            }

            return `
              <button type="button" data-toggleitem="${isFood ? 'food' : 'spot'}|${item.id}" class="wish-toggle-btn p-3 rounded-2xl border text-left cursor-pointer transition flex items-start justify-between gap-2 ${picked ? 'bg-[#EDF3EF] border-[#335C47] shadow-sm' : 'bg-[#FFFEFC] border-[#E5DEC9] hover:border-[#8BA899]'} ${dimmed ? 'opacity-55' : ''}">
                <div class="space-y-1 min-w-0">
                  ${prioBadges.length ? `<div class="flex flex-wrap gap-1 text-[10px] font-extrabold">${prioBadges.join("")}</div>` : ''}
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
                <span class="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold ${picked ? 'bg-[#335C47] text-white' : 'bg-[#F5F2EC] text-[#6B747D]'}">${picked ? '✓' : '+'}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    }

    box.innerHTML = `
      <!-- V6.1 Magazine-Cover Hero Entry Banner with 2 Prominent CTAs -->
      <div class="rounded-[28px] overflow-hidden border-2 border-[#DDD3BE] bg-gradient-to-br from-[#23392E] via-[#2F4E3F] to-[#3B5F4D] text-white shadow-xl">
        <div class="grid grid-cols-1 sm:grid-cols-12 items-center">
          <div class="sm:col-span-5 h-44 sm:h-full relative overflow-hidden">
            <img src="./og-cover.jpg" alt="Xinjiang Winter-Spring Cover" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#23392E]/70 via-transparent to-transparent"></div>
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[#23392E] text-[11px] font-extrabold shadow">❄️ FEB – MAR 2027 · V6.1</span>
          </div>
          <div class="sm:col-span-7 p-5 sm:p-7 space-y-3.5 text-center sm:text-left">
            <div class="text-[11px] font-extrabold tracking-wider uppercase text-[#CFE3D6]">XINJIANG FAMILY TRAVEL JOURNAL</div>
            <h1 class="text-2xl sm:text-3xl font-extrabold leading-tight text-white">${t("brandTitle")}</h1>
            <p class="text-xs sm:text-sm text-[#E4EFE8] leading-relaxed">
              ${th ? "วางแผนเที่ยวซินเจียง ก.พ.–มี.ค. สำหรับครอบครัวแบบมินิมอล 3 ขั้นตอน หรือกดดูตัวอย่างทริป 6 วันได้ทันที!" : zh ? "專為 2 月尾至 3 月初家族遊設計：3 步揀齊滑雪・藍冰・溫泉同老幼安全提醒，或者一鍵即睇 6 日完整示範手帳！" : "Built for late-Feb to early-Mar family trips: plan in 3 clean steps with elder/kid guardrails, or preview a 6-day demo techo instantly!"}
            </p>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
              <button type="button" id="heroStartPlanBtn" class="px-5 py-3 rounded-full bg-[#FAF6EC] hover:bg-white text-[#23392E] text-sm font-extrabold shadow-md cursor-pointer transition">
                ${t("heroCtaPlan")}
              </button>
              <button type="button" id="heroDemoPreviewBtn" class="px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/40 text-sm font-extrabold cursor-pointer transition">
                ${t("heroCtaDemo")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 3-Step Indicator Pill Bar -->
      <div class="v5-card px-4 py-3 flex flex-wrap items-center justify-center gap-2">
        ${[1, 2, 3].map(n => `
          <button data-pstep="${n}" class="pstep-dot px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer transition" style="background:${state.step===n ? '#335C47' : state.step>n ? '#DCE8E0' : '#F5F2EC'}; color:${state.step===n ? '#FFF' : state.step>n ? '#2F5241' : '#6B747D'}">
            ${t(`step${n}`)}
          </button>
        `).join('<span class="w-1.5 h-1.5 rounded-full bg-[#C8D6CD]"></span>')}
      </div>

      <!-- STEP 1: Who & When -->
      <div id="v6Step1Card" class="${state.step===1 ? '' : 'hidden'} v5-card p-5 sm:p-6 space-y-5">
        <div>
          <h2 class="text-lg font-extrabold text-[#2B353F]">🌍 ${t("step1")}</h2>
          <p class="text-xs font-bold text-[#616C75] mb-2">${t("selectOriginLbl")}</p>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
            ${ORIGINS.map(o => `
              <button type="button" data-origin="${o.id}" class="origin-btn p-2.5 rounded-2xl border text-left cursor-pointer ${state.originId===o.id ? 'bg-[#EDF3EF] border-[#335C47]' : 'bg-[#FFFEFC] border-[#E5DEC9]'}">
                <div class="font-extrabold text-sm text-[#2B353F]">${o.flag} ${loc(o.name)}</div>
                <div class="text-[11px] text-[#6B747D] font-bold">${o.code} → URC</div>
              </button>
            `).join("")}
          </div>
          ${state.originId === "CUSTOM" ? `<input id="customOriginInput" type="text" value="${state.customOrigin}" placeholder="${t("customOriginPh")}" class="mt-2.5 w-full px-3.5 py-2 rounded-xl bg-white border border-[#C8D6CD] text-xs font-bold" />` : ''}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9]">
            <span class="block font-extrabold text-[#335C47] mb-1">🛫 ${t("startDateLbl")}</span>
            <input id="startDateInput" type="date" value="${state.startDate}" class="w-full font-extrabold text-sm bg-transparent outline-none" />
          </label>
          <label class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9]">
            <span class="block font-extrabold text-[#335C47] mb-1">🛬 ${t("endDateLbl")} (${days.length}${t("dayWord")} ${Math.max(0, days.length - 1)}${t("nightShort")})</span>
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

        <div class="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] space-y-2 text-xs">
          <div class="font-extrabold text-[#2B353F]">${t("passportTypeLbl")}</div>
          <div class="flex flex-wrap gap-2">
            ${[
              { id: "hk_permit", lbl: t("ppHk") },
              { id: "tw_permit", lbl: t("ppTw") },
              { id: "foreign_passport", lbl: t("ppForeign") }
            ].map(pp => {
              const on = (state.passportTypes || []).includes(pp.id);
              return `<button type="button" data-pptype="${pp.id}" class="pp-btn px-3.5 py-2 rounded-full font-extrabold border cursor-pointer transition ${on ? 'bg-[#335C47] text-white border-[#335C47]' : 'bg-white border-[#DDD5C7] text-[#495661]'}">${on ? '✓ ' : ''}${pp.lbl}</button>`;
            }).join("")}
          </div>
          ${hasForeignPassport() ? `<div class="pt-1">${foreignHotelBadge()}</div>` : ''}
        </div>

        <div class="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-extrabold text-[#335C47]">${loc(origin.visa)}</span>
            <span class="px-2.5 py-1 rounded-full bg-white border border-[#DDD5C7] font-extrabold text-[#A84338]">✈️ ${fmtRange(origin.estCny[0], origin.estCny[1])}</span>
          </div>
          <div>${priceDisclaimerBadge()}</div>
          <div class="space-y-2">
            ${origin.flights.map((fl, idx) => `
              <div class="p-2.5 rounded-xl bg-white border ${state.selectedFlightIdx===idx ? 'border-[#335C47] bg-[#EDF3EF]/40' : 'border-[#E5DEC9]'} flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="font-extrabold text-[#2B353F]">${loc(fl.label)}</div>
                  <div class="text-[#616C75]">🛫 ${fl.outNo} (${fl.outDep}–${fl.outArr}) ｜ 🛬 ${fl.inNo} (${fl.inDep}–${fl.inArr})</div>
                </div>
                <button type="button" data-fl="${idx}" class="fl-btn px-3 py-1 rounded-full font-extrabold cursor-pointer ${state.selectedFlightIdx===idx ? 'bg-[#335C47] text-white' : 'bg-[#F5F2EC] text-[#335C47]'}">
                  ${state.selectedFlightIdx===idx ? '✓' : (th ? "เลือก" : zh ? "套用" : "Apply")}
                </button>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="flex justify-end">
          <button id="toStep2Btn" class="px-6 py-3 rounded-full text-sm font-extrabold bg-[#335C47] text-white shadow cursor-pointer">${t("next")}</button>
        </div>
      </div>

      <!-- STEP 2: Redesigned with 3 One-Click Theme Packages + Visible Selected Chips + Reframed Accordions -->
      <div class="${state.step===2 ? '' : 'hidden'} v5-card p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 class="text-lg font-extrabold text-[#2B353F]">🎯 ${t("step2")}</h2>
            <p class="text-xs text-[#616C75]">${zh ? "唔知點揀？先揀下面其中一套主題套餐一鍵起手，再隨時增刪項目！" : th ? "ไม่รู้จะเริ่มยังไง? เลือกแพ็กเกจธีมด้านล่าง 1 คลิก แล้วปรับเพิ่ม/ลบได้ทันที!" : "Not sure where to start? Pick a 1-click theme package below, then add or remove items freely!"}</p>
          </div>
          <button type="button" id="clearWishBtn" class="px-3 py-1 rounded-full bg-[#FAF8F4] border border-[#DDD5C7] text-xs font-extrabold text-[#616C75] cursor-pointer">🗑️ ${zh ? "清空" : th ? "ล้าง" : "Clear"}</button>
        </div>

        <!-- 3 One-Click Theme Packages -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          ${THEME_PACKAGES.map(pkg => {
            const active = state.activeThemePkg === pkg.id;
            return `
              <button type="button" data-themepkg="${pkg.id}" class="theme-pkg-btn p-3.5 rounded-2xl border-2 text-left cursor-pointer transition space-y-1 ${active ? 'bg-[#EDF3EF] border-[#335C47] shadow-sm' : 'bg-[#FFFEFC] border-[#E5DEC9] hover:border-[#8BA899]'}">
                <div class="font-extrabold text-xs sm:text-sm text-[#2B353F]">${loc(pkg.title)}</div>
                <div class="text-[11px] text-[#616C75] leading-snug">${loc(pkg.desc)}</div>
              </button>
            `;
          }).join("")}
        </div>

        <!-- Status Bar + Always-Visible Currently Selected Chips Bar -->
        <div class="p-3.5 rounded-2xl border text-xs space-y-2.5 ${load.overloaded ? 'bg-[#FDF4F2] border-[#EBC9C3]' : 'bg-[#EDF3EF] border-[#C6D8CC]'}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-extrabold ${load.overloaded ? 'text-[#A84338]' : 'text-[#2F6248]'}">
              ${load.overloaded ? '⚠️' : '🟢'} ${zh ? `已選 ${load.spots.length} 活動 (${(state.wishlistFoods||[]).length} 美食)｜預計需 ${load.neededDays} 日｜行程：${load.tripDays} 日` : th ? `เลือกแล้ว ${load.spots.length} กิจกรรม | ใช้เวลา ~${load.neededDays} วัน | ทริป ${load.tripDays} วัน` : `Picked ${load.spots.length} spots · Est. ${load.neededDays}d needed · Trip: ${load.tripDays}d`}
            </div>
            ${load.overloaded ? `<button type="button" id="autoExtendDaysBtn" class="px-3 py-1 rounded-full bg-[#2B353F] text-white font-extrabold cursor-pointer">📅 +${load.extraDaysNeeded}${t("dayWord")}</button>` : ''}
          </div>

          <!-- Visible Removable Selected Chips -->
          <div id="v6SelectedChipsBar" class="flex flex-wrap gap-1.5 pt-1 border-t border-dashed ${load.overloaded ? 'border-[#EBC9C3]' : 'border-[#C6D8CC]'}">
            ${selectedChips.length === 0
              ? `<span class="text-[#7A848E] font-bold">${zh ? "尚未選擇活動，請點上方主題套餐或在下方展開加選～" : th ? "ยังไม่ได้เลือกกิจกรรม กดเลือกแพ็กเกจด้านบนได้เลย" : "No items selected yet — pick a theme package above or add below."}</span>`
              : selectedChips.map(ch => `
                  <button type="button" data-rmchip="${ch.kind}|${ch.id}" class="rm-chip-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#C8D6CD] text-[#2B353F] font-extrabold text-[11px] hover:bg-[#FDF4F2] hover:border-[#EBC9C3] cursor-pointer">
                    <span>${ch.label}</span><span class="text-[#A84338] ml-0.5">✕</span>
                  </button>
                `).join("")}
          </div>

          ${load.overloaded && load.trimSuggestions.length ? `
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              <span class="text-[11px] font-bold text-[#A84338]">${zh ? "建議刪減：" : "Trim:"}</span>
              ${load.trimSuggestions.map(s => `<button type="button" data-rmwish="${s.id}" class="rm-wish-btn px-2 py-0.5 rounded-full bg-white border border-[#EBC9C3] text-[#A84338] font-extrabold cursor-pointer">✕ ${loc(s.title).slice(0, 12)}</button>`).join("")}
            </div>
          ` : ''}
        </div>

        <!-- Family Safety Filter Toggle -->
        <label class="flex items-center justify-between gap-3 p-3 rounded-2xl border cursor-pointer text-xs ${state.familySafetyFilter ? 'bg-[#EDF3EF] border-[#335C47]' : 'bg-[#FAF8F4] border-[#E5DEC9]'}">
          <span class="font-extrabold text-[#2B353F]">${t("safetyFilterLbl")}</span>
          <input id="familySafetyToggle" type="checkbox" ${state.familySafetyFilter ? 'checked' : ''} class="w-5 h-5 accent-[#335C47] shrink-0" />
        </label>

        <!-- Reframed Add-More Section -->
        <div class="pt-2 border-t border-dashed border-[#E5DEC9] space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-[#2B353F]">${t("addMoreHeading")}</h3>
            <button type="button" id="allRegionsBtn" class="px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-[#DDD5C7] text-[11px] font-extrabold cursor-pointer">🌐 ${zh ? "顯示全疆" : th ? "ดูทุกโซน" : "All Regions"}</button>
          </div>
          <div class="flex flex-wrap gap-1.5 text-xs">
            ${REGION_CHIPS.map(r => {
              const on = state.selectedRegions.includes(r.id);
              return `<button type="button" data-reg="${r.id}" class="reg-chip px-3 py-1 rounded-full font-extrabold border cursor-pointer ${on ? 'bg-[#335C47] text-white border-[#335C47]' : 'bg-white border-[#DDD5C7] text-[#495661]'}">${r.lbl}</button>`;
            }).join("")}
          </div>

          <div class="space-y-2">
            ${WIZ_CATS.map((c) => {
              const count = c.id === "food"
                ? (state.wishlistFoods || []).length
                : (state.wishlistSpots || []).filter(id => { const s = ALL_SPOTS.find(x => x.id === id); return s && getWizardCat(s) === c.id; }).length;
              return `
                <details class="rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] p-3.5">
                  <summary class="flex items-center justify-between gap-2 cursor-pointer font-extrabold text-sm text-[#2B353F] list-none">
                    <span>${c.lbl}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-xs ${count > 0 ? 'bg-[#335C47] text-white' : 'bg-white border border-[#DDD5C7] text-[#6B747D]'}">${count} ${zh ? "已選" : th ? "เลือกแล้ว" : "picked"} ▾</span>
                  </summary>
                  ${renderCategoryItems(c.id)}
                </details>
              `;
            }).join("")}
          </div>
        </div>

        <div class="flex justify-between pt-2">
          <button id="backStep1Btn" class="px-5 py-2.5 rounded-full text-xs font-extrabold bg-white border border-[#DDD5C7] cursor-pointer">${t("prev")}</button>
          <button id="toStep3Btn" class="px-6 py-3 rounded-full text-sm font-extrabold bg-[#335C47] text-white shadow cursor-pointer">${t("next")}</button>
        </div>
      </div>

      <!-- STEP 3: Transport & Hotel Auto-Match -->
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
              <button type="button" data-tr="${tr.id}" class="tr-btn p-3 rounded-2xl border text-left cursor-pointer font-extrabold ${state.transport===tr.id ? 'bg-[#EDF3EF] border-[#335C47] text-[#2B353F]' : 'bg-[#FAF8F4] border-[#E5DEC9] text-[#495661]'}">${tr.title}</button>
            `).join("")}
          </div>
        </div>

        <div class="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] space-y-2 text-xs">
          <div class="font-extrabold text-[#2B353F]">${t("mapProviderLbl")}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button type="button" data-mapprov="amap" class="map-prov-btn p-2.5 rounded-xl border text-left cursor-pointer font-extrabold ${(state.mapProvider || 'amap')==='amap' ? 'bg-[#EDF3EF] border-[#335C47] text-[#2B353F]' : 'bg-white border-[#DDD5C7] text-[#495661]'}">${t("mapAmapTitle")}</button>
            <button type="button" data-mapprov="google" class="map-prov-btn p-2.5 rounded-xl border text-left cursor-pointer font-extrabold ${state.mapProvider==='google' ? 'bg-[#FDF4F2] border-[#C85A4B] text-[#8E352B]' : 'bg-white border-[#DDD5C7] text-[#495661]'}">${t("mapGoogleTitle")}</button>
          </div>
        </div>

        ${preview ? `
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-extrabold text-[#335C47]">🗺️ ${preview.plannedNights.map(p => loc(HUBS[p.hub])).filter((v, i, a) => i === 0 || a[i - 1] !== v).join(" → ")}</div>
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
                      <div class="font-extrabold text-[#335C47]">${t("nightWord")} ${nIdx + 1} (${iso.slice(5)}) · 📍 ${loc(HUBS[curH.hub])}</div>
                      <div class="font-extrabold text-[#2B353F] truncate">${loc(curH.name)}</div>
                      <div class="text-[#616C75]">${fmtMoney(curH.cny)}${t("perNight")}</div>
                    </div>
                    <button type="button" data-edithotel="${nIdx}" class="edit-hotel-btn shrink-0 px-2.5 py-1.5 rounded-full bg-white border border-[#DDD5C7] font-extrabold text-[#335C47] cursor-pointer">${t("editShort")}</button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        ` : ''}

        <label class="block p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] text-xs">
          <span class="block font-extrabold text-[#335C47] mb-1">🎀 ${t("tripTitleLbl")}</span>
          <input id="tripNameInput" type="text" value="${state.tripName}" class="w-full font-extrabold text-sm bg-transparent outline-none" />
        </label>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <button id="backStep2Btn" class="px-5 py-2.5 rounded-full text-xs font-extrabold bg-white border border-[#DDD5C7] cursor-pointer">${t("prev")}</button>
          <button id="genV6Btn" class="px-7 py-3.5 rounded-full text-sm sm:text-base font-extrabold bg-[#335C47] hover:bg-[#274837] text-white shadow-md transition cursor-pointer">
            ${t("genV6")}
          </button>
        </div>
      </div>
    `;

    // Bind Hero CTAs
    document.getElementById("heroStartPlanBtn").addEventListener("click", () => {
      state.step = 1;
      renderPassport();
      const s1 = document.getElementById("v6Step1Card");
      if (s1 && s1.scrollIntoView) s1.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("heroDemoPreviewBtn").addEventListener("click", () => {
      // Apply default HK 5-pax winter preset and open 🏠 今日 immediately
      state.originId = "HKG";
      state.adults = 2; state.kids = 1; state.seniors = 2; state.rooms = 2;
      state.startDate = "2027-02-20"; state.endDate = "2027-02-25";
      state.passportTypes = ["hk_permit"];
      state.familySafetyFilter = true;
      state.transport = "hybrid";
      state.selectedRegions = ["urc", "altay", "hemu"];
      state.wishlistSpots = ["a1", "s_jiangjun_party", "a2", "a3", "s_wujiang_onsen", "s_wubaili"];
      state.wishlistFoods = ["f_altay_wubaili", "f_hemu_hotpot"];
      state.activeThemePkg = "pkg_north_family";
      state.isDemoPreview = true;
      state.configured = true;
      state.selectedDayIdx = 0;
      autoPlanFromWishlist(true);
      showView("mapHomeView");
    });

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

    // Bind Step 2 Theme Packages & Removable Chips
    box.querySelectorAll(".theme-pkg-btn").forEach(b => b.addEventListener("click", () => {
      const pkg = THEME_PACKAGES.find(p => p.id === b.dataset.themepkg);
      if (!pkg) return;
      state.activeThemePkg = pkg.id;
      state.selectedRegions = [...pkg.regions];
      state._allRegionsExplicit = false;
      state.wishlistSpots = [...pkg.spots];
      state.wishlistFoods = [...pkg.foods];
      saveState(); renderPassport();
    }));
    box.querySelectorAll(".rm-chip-btn").forEach(b => b.addEventListener("click", () => {
      const [kind, id] = b.dataset.rmchip.split("|");
      const arr = kind === "food" ? state.wishlistFoods : state.wishlistSpots;
      const idx = arr.indexOf(id);
      if (idx >= 0) arr.splice(idx, 1);
      state.activeThemePkg = "custom";
      saveState(); renderPassport();
    }));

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
      state.activeThemePkg = "custom";
      saveState(); renderPassport();
    }));
    box.querySelectorAll(".rm-wish-btn").forEach(b => b.addEventListener("click", () => {
      const idx = state.wishlistSpots.indexOf(b.dataset.rmwish);
      if (idx >= 0) state.wishlistSpots.splice(idx, 1);
      state.activeThemePkg = "custom";
      saveState(); renderPassport();
    }));
    const cw = document.getElementById("clearWishBtn");
    if (cw) cw.addEventListener("click", () => { state.wishlistSpots = []; state.wishlistFoods = []; state.activeThemePkg = "custom"; saveState(); renderPassport(); });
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

    // V6.1 Fix: Generating Techo ALWAYS lands on Tab 1 (🏠 今日 -> mapHomeView)
    const gb = document.getElementById("genV6Btn");
    if (gb) gb.addEventListener("click", () => {
      state.isDemoPreview = false;
      state.configured = true;
      state.selectedDayIdx = 0;
      autoPlanFromWishlist(true);
      showView("mapHomeView");
    });
  };

  // 6. Stage 2: Clean 5-Tab Bottom Navigation Bar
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

  // 7. Consolidated Hub Views for Tab 3 (🗺️ 交通/雪場) & Tab 4 (🏨 住/食/預算)
  window.renderTransitSkiHubView = function () {
    ensureV6State();
    const box = document.getElementById("transitSkiHubView");
    if (!box) return;
    const sub = state.transitSkiSubTab || "map";
    box.innerHTML = `
      <div class="v5-card p-3 flex flex-wrap items-center justify-center gap-2 text-xs">
        <button data-tssub="map" class="ts-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='map' ? 'bg-[#335C47] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🗺️ ${t("navMap")}</button>
        <button data-tssub="ski" class="ts-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='ski' ? 'bg-[#335C47] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🎿 ${t("navSki")}</button>
        <button data-tssub="vault" class="ts-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='vault' ? 'bg-[#335C47] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🏔️ ${t("navVault")} (${ALL_SPOTS.length})</button>
      </div>
    `;
    box.querySelectorAll(".ts-sub-btn").forEach(b => b.addEventListener("click", () => {
      state.transitSkiSubTab = b.dataset.tssub;
      saveState();
      renderTransitSkiHubView();
    }));

    ["mapCanvasView", "skiHubView", "backupVaultView"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add("hidden");
    });
    if (sub === "map") {
      document.getElementById("mapCanvasView").classList.remove("hidden");
      window.renderMapCanvasView();
      if (typeof window.invalidateV5Map === "function") window.invalidateV5Map();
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
        <button data-sfsub="hotels" class="sf-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='hotels' ? 'bg-[#335C47] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🏨 ${t("navHotels")}</button>
        <button data-sfsub="food" class="sf-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='food' ? 'bg-[#335C47] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">🍜 ${t("navFood")}</button>
        <button data-sfsub="budget" class="sf-sub-btn px-4 py-2 rounded-full font-extrabold cursor-pointer ${sub==='budget' ? 'bg-[#335C47] text-white' : 'bg-[#FAF8F4] text-[#495661] border border-[#E5DEC9]'}">💰 ${t("navBudget")}</button>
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

  // 8. Companion View Decorators (Demo Banner, Guardrails, Disclaimers, Charter Quote ONLY in Today & Plan)
  const v5RenderMapHome = window.renderMapHome;
  window.renderMapHome = function () {
    ensureV6State();
    v5RenderMapHome();
    const box = document.getElementById("mapHomeView");
    if (!box) return;
    const days = getTripDays();
    const hasLongDrive = hasEldersOrKids() && days.some((_, i) => window.V5_ENGINE.computeDayScheduleV5(i).totalDriveH > 3.5);

    const demoBanner = state.isDemoPreview ? `
      <div id="v6DemoBanner" class="p-3 rounded-2xl bg-[#FAF6EC] border border-[#E6D9BC] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="font-extrabold text-[#7A5E2B]">👀 ${t("demoBannerTxt")}</div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button id="v6DemoEditBtn" class="px-3 py-1 rounded-full bg-[#335C47] text-white font-extrabold cursor-pointer">${t("demoBannerEdit")}</button>
          <button id="v6DemoDismissBtn" class="px-2 py-1 rounded-full bg-white border border-[#DDD5C7] text-[#616C75] font-extrabold cursor-pointer">✕</button>
        </div>
      </div>
    ` : "";

    const bar = `
      ${demoBanner}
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
    const de = document.getElementById("v6DemoEditBtn");
    if (de) de.addEventListener("click", () => { state.isDemoPreview = false; state.step = 1; showView("passportView"); });
    const dd = document.getElementById("v6DemoDismissBtn");
    if (dd) dd.addEventListener("click", () => { state.isDemoPreview = false; saveState(); const el = document.getElementById("v6DemoBanner"); if (el) el.remove(); });
  };

  const v5RenderBreakdown = window.renderBreakdownView;
  window.renderBreakdownView = function () {
    ensureV6State();
    v5RenderBreakdown();
    const box = document.getElementById("breakdownView");
    if (!box) return;

    const optBtn = document.getElementById("bdOptimizeAllBtn");
    if (optBtn && !document.getElementById("v6BdQuoteBtn")) {
      optBtn.insertAdjacentHTML("afterend", `<button id="v6BdQuoteBtn" class="px-3.5 py-2 rounded-full text-xs font-extrabold bg-[#C85A4B] text-white shadow-sm cursor-pointer">${t("copyQuoteBtn")}</button>`);
      document.getElementById("v6BdQuoteBtn").addEventListener("click", window.copyFamilyCharterQuote);
    }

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
    const topCard = box.querySelector(".v5-card");
    if (topCard) {
      topCard.insertAdjacentHTML("beforeend", `<div class="flex flex-wrap items-center gap-1.5 pt-1">${priceDisclaimerBadge()} ${foreignHotelBadge()}</div>`);
    }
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
      topCard.insertAdjacentHTML("beforeend", `<div class="v6-price-disc pt-1">${priceDisclaimerBadge()}</div>`);
    }
  };

  // V6.1 Fix: Keep SOS clean (offline badge only — NO duplicate Charter Quote CTA here!)
  const v5RenderTransport = window.renderTransportView;
  window.renderTransportView = function () {
    ensureV6State();
    v5RenderTransport();
    const box = document.getElementById("transportView");
    if (!box) return;
    const bar = `
      <div class="v5-card p-3.5 text-xs font-extrabold text-[#2F5241]">
        ${t("offlineReadyBadge")}
      </div>
    `;
    box.insertAdjacentHTML("afterbegin", bar);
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

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  window.V6_APP = {
    ensureV6State, hasForeignPassport, hasEldersOrKids, isBeforeMar20,
    buildFamilyCharterQuoteText, THEME_PACKAGES
  };
})();
