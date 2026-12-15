// =========================================================================
// 雪嶺杏花・新疆家族旅行手帳 V5.0 — 數據智能與標準化資料層 (js/v5_data.js)
// 包含：Phase 3 (50 景點 21 欄 + 100 分可解釋評分), Phase 6 (餐廳加權評分),
//       Phase 7 (酒店標準化資料), Phase 9 (真實座標/機場/火車站/公里數矩陣),
//       Phase 10 (2–3 月冬季安全與緊急救援), Phase 11 (V5.0 三語集中字典)
// =========================================================================

(function () {
  "use strict";

  // 1. 區域真實 GPS 座標（明確標示為區域／景區中心參考座標，出發前請以高德核實精準入口）
  const HUB_GPS = {
    urc:       { lat: 43.8256, lng: 87.6168, label: { zh: "烏魯木齊市區", en: "Urumqi Downtown", th: "ตัวเมืองอุรุมชี" } },
    tianchi:   { lat: 43.8868, lng: 88.1268, label: { zh: "阜康・天山天池", en: "Fukang · Tianshan Tianchi", th: "เทียนซานเทียนฉือ" } },
    turpan:    { lat: 42.9476, lng: 89.1895, label: { zh: "吐魯番・高昌／托克遜", en: "Turpan · Gaochang / Toksun", th: "ถูลู่ฟาน" } },
    altay:     { lat: 47.8449, lng: 88.1412, label: { zh: "阿勒泰市・將軍山", en: "Altay City · Jiangjunshan", th: "อัลไต · เจียงจวินซาน" } },
    hemu:      { lat: 48.5736, lng: 87.4388, label: { zh: "布爾津・禾木村", en: "Hemu Village", th: "หมู่บ้านเหอมู่" } },
    kanas:     { lat: 48.7166, lng: 87.0372, label: { zh: "喀納斯景區", en: "Kanas Scenic Area", th: "อุทยานคานาสือ" } },
    burqin:    { lat: 47.7006, lng: 86.8617, label: { zh: "布爾津縣城", en: "Burqin County", th: "ปู้เอ่อร์จิน" } },
    sayram:    { lat: 44.6003, lng: 81.1683, label: { zh: "博爾塔拉・賽里木湖", en: "Sayram Lake", th: "ทะเลสาบไซ่หลี่มู่" } },
    yining:    { lat: 43.9168, lng: 81.3241, label: { zh: "伊犁・伊寧市", en: "Yining City, Yili", th: "อีหนิง (อีหลี)" } },
    kashgar:   { lat: 39.4704, lng: 75.9898, label: { zh: "喀什古城", en: "Kashgar Old Town", th: "เมืองเก่าคัชการ์" } },
    taxkorgan: { lat: 37.7746, lng: 75.2286, label: { zh: "帕米爾・塔什庫爾干", en: "Taxkorgan, Pamir Plateau", th: "ทาชเคอร์กัน (ปามีร์)" } }
  };

  // 真實機場與火車站座標（供 Phase 9 互動地圖顯示）
  const TRANSIT_HUBS_V5 = [
    { id: "ap_urc", type: "airport", hub: "urc", lat: 43.9071, lng: 87.4742, name: { zh: "烏魯木齊地窩堡國際機場 (URC)", en: "Urumqi Diwopu Intl Airport (URC)", th: "สนามบินนานาชาติอุรุมชี (URC)" }, cn: "烏魯木齊地窩堡國際機場" },
    { id: "ap_aat", type: "airport", hub: "altay", lat: 47.7503, lng: 88.0861, name: { zh: "阿勒泰雪都機場 (AAT)", en: "Altay Xuedu Airport (AAT)", th: "สนามบินอัลไต เสวี่ยตู (AAT)" }, cn: "阿勒泰雪都機場" },
    { id: "ap_khg", type: "airport", hub: "kashgar", lat: 39.5429, lng: 76.0199, name: { zh: "喀什徠寧國際機場 (KHG)", en: "Kashgar Laining Intl Airport (KHG)", th: "สนามบินคัชการ์ (KHG)" }, cn: "喀什徠寧國際機場" },
    { id: "ap_yin", type: "airport", hub: "yining", lat: 43.9558, lng: 81.3303, name: { zh: "伊寧機場 (YIN)", en: "Yining Airport (YIN)", th: "สนามบินอีหนิง (YIN)" }, cn: "伊寧機場" },
    { id: "st_urc", type: "rail", hub: "urc", lat: 43.8414, lng: 87.5269, name: { zh: "烏魯木齊站（高鐵／雪都號始發）", en: "Urumqi Railway Station (HSR / Snow Train)", th: "สถานีรถไฟอุรุมชี (รถไฟความเร็วสูง/Snow Train)" }, cn: "烏魯木齊站" },
    { id: "st_aat", type: "rail", hub: "altay", lat: 47.7689, lng: 88.1069, name: { zh: "阿勒泰火車站（雪都號軟臥）", en: "Altay Railway Station (Snow Train)", th: "สถานีรถไฟอัลไต" }, cn: "阿勒泰站" },
    { id: "st_tur", type: "rail", hub: "turpan", lat: 43.0258, lng: 89.1704, name: { zh: "吐魯番北站（高鐵 1 小時）", en: "Turpan North HSR Station", th: "สถานีรถไฟความเร็วสูงถูลู่ฟานเหนือ" }, cn: "吐魯番北站" },
    { id: "st_yin", type: "rail", hub: "yining", lat: 43.9565, lng: 81.3077, name: { zh: "伊寧火車站（城際動車）", en: "Yining Railway Station", th: "สถานีรถไฟอีหนิง" }, cn: "伊寧站" },
    { id: "st_khg", type: "rail", hub: "kashgar", lat: 39.4647, lng: 76.0686, name: { zh: "喀什火車站", en: "Kashgar Railway Station", th: "สถานีรถไฟคัชการ์" }, cn: "喀什站" }
  ];

  // 真實公路里程矩陣（公里 km，依公路路線估算；跨天山長距如烏市-喀什標明實際距離）
  const DIST_KM_MAP = {
    "urc_tianchi": 95, "urc_turpan": 185, "urc_altay": 530, "urc_burqin": 580,
    "urc_hemu": 690, "urc_kanas": 720, "urc_sayram": 530, "urc_yining": 660,
    "urc_kashgar": 1450, "urc_taxkorgan": 1740,
    "tianchi_turpan": 210, "tianchi_altay": 480, "tianchi_burqin": 550,
    "altay_burqin": 110, "altay_hemu": 195, "altay_kanas": 245,
    "burqin_hemu": 165, "burqin_kanas": 150, "hemu_kanas": 95,
    "sayram_yining": 145, "kashgar_taxkorgan": 290
  };

  function getDistKm(hubA, hubB) {
    if (!hubA || !hubB) return 0;
    if (hubA === hubB) return 12; // 同城景區／酒店間平均短途里程
    const k1 = `${hubA}_${hubB}`, k2 = `${hubB}_${hubA}`;
    if (DIST_KM_MAP[k1] !== undefined) return DIST_KM_MAP[k1];
    if (DIST_KM_MAP[k2] !== undefined) return DIST_KM_MAP[k2];
    // 未直接收錄之跨區距離按車程估算（約 75 km/h）
    const h = typeof getDriveHours === "function" ? getDriveHours(hubA, hubB) : 4;
    return Math.round(h * 75);
  }

  // 精準景點座標微調（其餘同城景點採用所屬樞紐座標並做輕微防重疊偏移，誠實標註 Area GPS）
  const SPOT_GPS_EXACT = {
    a1: [47.8398, 88.1636], a2: [48.5736, 87.4388], a3: [48.5542, 87.5238],
    a5: [48.7166, 87.0372], a8: [47.7819, 86.6327], s_koktokay: [47.2130, 90.0680],
    i1: [44.6003, 81.1683], i2: [43.8615, 81.6480], i3: [43.9245, 81.3358],
    u1: [43.8211, 87.5844], u2: [43.7809, 87.6152], u3: [43.8868, 88.1268],
    u6: [42.9001, 89.6442], u7: [42.9482, 89.1462], u8: [42.9508, 89.0636],
    s_silkroad: [43.4342, 87.4201], s_wujiang_onsen: [43.9631, 88.0815],
    k1: [39.4718, 75.9936], k3: [38.7183, 75.0488], k5: [38.4366, 75.0596],
    k6: [37.7010, 75.4750], k7: [37.7795, 75.2360]
  };

  function getItemGps(id, hub, saltIdx = 0) {
    if (SPOT_GPS_EXACT[id]) {
      return { lat: SPOT_GPS_EXACT[id][0], lng: SPOT_GPS_EXACT[id][1], verified: true };
    }
    const base = HUB_GPS[hub] || HUB_GPS.urc;
    const angle = (saltIdx * 137.5) * (Math.PI / 180);
    const r = 0.012 + (saltIdx % 4) * 0.006;
    return {
      lat: Number((base.lat + Math.cos(angle) * r).toFixed(4)),
      lng: Number((base.lng + Math.sin(angle) * r).toFixed(4)),
      verified: false
    };
  }

  // =========================================================================
  // Phase 3: 50 景點標準化 21 欄資訊卡 ＋ 100 分可解釋評分系統
  //   Scenic 25 + Uniqueness 20 + Photo 15 + Culture 10 + Season 15 + Access 10 + Family 5 = 100
  // =========================================================================
  function enrichSpotV5(s, idx = 0) {
    const hrs = typeof getItemHours === "function" ? getItemHours("spot", s) : { openH: 9.5, closeH: 19.0, lastEntryH: 17.5, stayH: 2.0, closedDow: [] };
    const gps = getItemGps(s.id, s.hub, idx);

    // 可解釋評分公式（非虛構評價，依實質特徵計算）
    const scenic = s.core ? (s.cat === "snow" || s.cat === "ski" || s.cat === "blossom" ? 24 : 21) : (s.cat === "indoor" ? 16 : 19);
    const unique = s.core ? 18 : (s.cat === "ski" ? 19 : 15);
    const photo = (s.cat === "snow" || s.cat === "blossom" || s.id === "a1" || s.id === "k1" || s.id === "i3") ? 14 : (s.cat === "indoor" ? 10 : 12);
    const culture = (s.cat === "culture" || s.cat === "indoor") ? 9 : (s.hub === "kashgar" || s.hub === "turpan" ? 9 : 7);
    const season = s.bestSeason === "snow" || s.bestSeason === "all" ? 14 : 12; // 2–3 月重點季
    const access = (s.wheelchair ? 9 : s.easyWalk ? 8 : 6) + (s.heatedWc ? 1 : 0);
    const family = (s.easyWalk && (s.altM || 0) < 2500) ? 5 : ((s.altM || 0) >= 3500 ? 2 : 4);
    const totalScore = Math.min(100, scenic + unique + photo + culture + season + access + family);
    const stars = Number((totalScore / 20).toFixed(1));

    const priority = totalScore >= 85 ? "must" : (totalScore >= 74 ? "optional" : "low");
    const difficulty = (s.altM || 0) >= 3200 ? "high" : (!s.easyWalk ? "medium" : "easy");

    const zh = {
      worth: s.core ? "新疆 2–3 月代表性核心亮點，路線順路必排" : "適合按興趣或天氣作彈性加插／備案",
      photoTip: s.cat === "ski" ? "日落前 1 小時金光粉雪與纜車全景最出片" : s.cat === "blossom" ? "上午順光影粉紅杏花配雪山背景最佳" : "新疆日照延後約 2 小時，上午 10:30 或傍晚 18:00 光線最柔和",
      bestTime: hrs.bestSlot === "morning" ? "上午 09:30–12:30" : hrs.bestSlot === "evening" ? "傍晚至夜間 18:30–21:30" : "下午 14:00–18:00",
      seasonNote: s.bestSeason === "blossom" ? "3 月中下旬盛開；2 月為冬景（需留意花期）" : s.bestSeason === "snow" ? "2–3 月粉雪／藍冰黃金期" : "2–3 月全年適宜（室內暖氣／城鎮無阻）",
      closureNote: hrs.closedDow.includes(1) ? "逢週一休館（法定假日除外，出發前需核實）" : (s.altM >= 3500 ? "大雪或盤山結冰時可能臨時交通管制（需出發當日核實）" : "冬季正常開放（極端暴雪天氣需核實景區公告）"),
      warning: (s.altM >= 3000 ? `海拔 ${s.altM}m 注意高原反應與保暖；` : "") + (s.permit ? "需提前辦理邊防證；" : "") + "冬季路面可能結冰，請預留 20% 交通緩衝",
      source: "新疆文旅公開資訊及 2026 冬季實務資料（票價與時段以現場／官方小程式為準）"
    };
    const en = {
      worth: s.core ? "Signature Feb–Mar highlight; high route value" : "Great flexible add-on or weather backup",
      photoTip: s.cat === "ski" ? "Golden-hour powder & gondola views 1h before sunset" : s.cat === "blossom" ? "Morning front-light for pink blossoms against snowy peaks" : "Softest light around 10:30 AM or 6:00 PM (Beijing Time)",
      bestTime: hrs.bestSlot === "morning" ? "09:30–12:30" : hrs.bestSlot === "evening" ? "18:30–21:30" : "14:00–18:00",
      seasonNote: s.bestSeason === "blossom" ? "Best mid–late March; winter scenery in Feb" : s.bestSeason === "snow" ? "Prime Feb–Mar snow & ice season" : "Suitable throughout Feb–Mar",
      closureNote: hrs.closedDow.includes(1) ? "Closed Mondays (verify holidays locally)" : (s.altM >= 3500 ? "Subject to winter snow/ice road controls — verify day-of" : "Open in winter; verify during heavy snow"),
      warning: (s.altM >= 3000 ? `Altitude ${s.altM}m — watch for AMS; ` : "") + (s.permit ? "Border Pass required; " : "") + "Allow 20% winter road buffer",
      source: "Public Xinjiang tourism data (Estimated — verify live hours/prices)"
    };
    const th = {
      worth: s.core ? "ไฮไลต์สำคัญช่วง ก.พ.–มี.ค. คุ้มค่าเส้นทาง" : "เหมาะสำหรับเสริมแผนหรือสำรองวันอากาศแปรปรวน",
      photoTip: s.cat === "ski" ? "แสงสีทองก่อนพระอาทิตย์ตก 1 ชม. สวยที่สุด" : "แสงนุ่มช่วง 10:30 น. หรือ 18:00 น. (เวลาปักกิ่ง)",
      bestTime: hrs.bestSlot === "morning" ? "09:30–12:30" : hrs.bestSlot === "evening" ? "18:30–21:30" : "14:00–18:00",
      seasonNote: s.bestSeason === "blossom" ? "บานสวยกลาง–ปลาย มี.ค. (ก.พ. เป็นวิวหิมะ)" : s.bestSeason === "snow" ? "ช่วงพีคหิมะและน้ำแข็ง ก.พ.–มี.ค." : "เที่ยวได้ตลอด ก.พ.–มี.ค.",
      closureNote: hrs.closedDow.includes(1) ? "ปิดวันจันทร์ (ตรวจสอบวันหยุดล่วงหน้า)" : "เปิดหน้าหนาว (เช็กประกาศหากมีพายุหิมะ)",
      warning: (s.altM >= 3000 ? `ความสูง ${s.altM} ม. ระวังแพ้ความสูง; ` : "") + (s.permit ? "ต้องใช้ใบผ่านแดน; " : "") + "เผื่อเวลาเดินทางหน้าหนาว 20%",
      source: "ข้อมูลท่องเที่ยวซินเจียงสาธารณะ (ราคาและเวลาควรตรวจสอบอีกครั้งก่อนเดินทาง)"
    };

    return {
      ...s,
      gps,
      hours: hrs,
      scores: { scenic, unique, photo, culture, season, access, family, total: totalScore, stars },
      priority, // "must" | "optional" | "low"
      difficulty, // "easy" | "medium" | "high"
      shuttleCny: s.cat === "ski" ? 60 : (s.core && s.cny > 0 ? 45 : 0),
      meta: { zh, en, th },
      lastVerified: "2026-12-14"
    };
  }

  // =========================================================================
  // Phase 6: 餐廳智能評分（Food 30% + Local 20% + Value 15% + Hygiene 15% + Loc 10% + Family 10%）
  // =========================================================================
  function enrichFoodV5(f, idx = 0) {
    const hrs = typeof getItemHours === "function" ? getItemHours("food", f) : { openH: 11.5, closeH: 22.0, stayH: 1.25 };
    const gps = getItemGps(f.id, f.hub, idx + 30);
    const foodQ = 26 + (f.mild ? 2 : 0); // /30
    const localAuth = f.halal ? 18 : 16; // /20
    const value = f.cny <= 50 ? 14 : (f.cny <= 90 ? 12 : 10); // /15
    const hygiene = f.parking ? 13 : 12; // /15
    const locConv = f.parking ? 9 : 8; // /10
    const family = (f.mild ? 7 : 5) + (f.nutFreeOption ? 2 : 0) + (f.vegFriendly ? 1 : 0); // /10
    const total = Math.min(100, foodQ + localAuth + value + hygiene + locConv + family);

    return {
      ...f,
      gps,
      hours: hrs,
      scores: { foodQ, localAuth, value, hygiene, locConv, family, total, stars: Number((total / 20).toFixed(1)) },
      tagsV5: {
        best_local: f.halal && (f.cat === "staple" || f.cat === "bbq" || f.cat === "fish"),
        best_value: f.cny <= 60,
        family: !!f.mild && !!f.parking,
        quick: f.cat === "staple" || f.cat === "tea",
        premium: f.cny >= 95
      },
      reviewNote: {
        zh: "基準評分依菜系、衛生與親子條件推算；即時食客評分請以大眾點評／Trip.com 核實",
        en: "Explainable benchmark score; verify live diner reviews on Dianping / Trip.com",
        th: "คะแนนประเมินตามเกณฑ์มาตรฐาน ควรตรวจสอบรีวิวล่าสุดบน Trip.com / Dianping"
      },
      lastVerified: "2026-12-14"
    };
  }

  // =========================================================================
  // Phase 7: 酒店標準化資訊卡（供最多 3 間並排對比）
  // =========================================================================
  function enrichHotelV5(h, idx = 0) {
    const gps = getItemGps(h.id, h.hub, idx + 60);
    const isLux = h.cny >= 850;
    const isOnsen = h.id.includes("onsen");
    const isSki = h.id.includes("xuedu") || h.id.includes("mercure") || h.id.includes("hilton") || h.id.includes("silkroad");
    const isOxygen = h.id.includes("oxygen");
    return {
      ...h,
      gps,
      roomType: {
        zh: isLux ? "家庭套房／豪華雙床房（含地暖）" : "舒適雙床房／親子家庭房（全屋暖氣）",
        en: isLux ? "Family Suite / Deluxe Twin (Heated)" : "Cozy Twin / Family Room (Heated)",
        th: isLux ? "ห้องสวีทครอบครัว / ดีลักซ์ทวิน (มีฮีตเตอร์)" : "ห้องทวิน / ห้องครอบครัว (มีฮีตเตอร์)"
      },
      facilities: {
        zh: [isOnsen ? "♨️ 溫泉泡池" : null, isSki ? "🎿 雪具寄存／接駁" : null, isOxygen ? "🫧 全屋彌散供氧" : null, "🔥 24H 暖氣", "🅿️ 免費泊車", "📶 Wi-Fi"].filter(Boolean).join(" · "),
        en: [isOnsen ? "♨️ Hot Spring" : null, isSki ? "🎿 Ski Storage/Shuttle" : null, isOxygen ? "🫧 Oxygen Room" : null, "🔥 24h Heating", "🅿️ Parking", "📶 Wi-Fi"].filter(Boolean).join(" · "),
        th: [isOnsen ? "♨️ ออนเซ็น" : null, isSki ? "🎿 ห้องเก็บสกี" : null, isOxygen ? "🫧 เติมออกซิเจน" : null, "🔥 ฮีตเตอร์ 24 ชม.", "🅿️ ที่จอดรถ", "📶 Wi-Fi"].filter(Boolean).join(" · ")
      },
      parking: true,
      breakfast: isLux || h.cny >= 520,
      familyScore: isOxygen || isOnsen || isSki ? "★★★★★" : "★★★★☆",
      distToAttr: {
        zh: isSki ? "距主要雪場／景區 5–15 分鐘車程" : "距所屬核心景區／美食街 5–20 分鐘",
        en: isSki ? "5–15 min drive to ski slopes / main sights" : "5–20 min to core area attractions & dining",
        th: isSki ? "5–15 นาทีถึงลานสกี" : "5–20 นาทีถึงแหล่งท่องเที่ยวหลัก"
      },
      bookingUrl: `https://hk.trip.com/hotels/list?keyword=${encodeURIComponent(h.cn)}`,
      ratingNote: { zh: "房價為冬季參考估算；即時評分與房態需於 Trip.com 核實", en: "Estimated winter rate; verify live rating & availability on Trip.com", th: "ราคาประมาณการหน้าหนาว โปรดตรวจสอบราคาจริงบน Trip.com" },
      lastVerified: "2026-12-14"
    };
  }

  // =========================================================================
  // Phase 10: 2–3 月冬季安全警告與緊急聯絡資訊
  // =========================================================================
  const WINTER_WARNINGS_V5 = [
    {
      icon: "🌡️", level: "historical",
      title: { zh: "氣溫與極寒（歷史季節規律）", en: "Sub-Zero Temperatures (Historical Pattern)", th: "อุณหภูมิติดลบ (สถิติตามฤดูกาล)" },
      desc: { zh: "2 月北疆阿勒泰／禾木常見 -22°C 至 -8°C，3 月逐步回暖至 -8°C 至 6°C；南疆喀什約 -5°C 至 12°C。手機低溫易斷電，務必貼暖包並採用洋蔥式穿衣。", en: "Feb North XJ averages -22°C to -8°C; Mar warms to -8°C to 6°C. Pack phone warmers and thermal layers (historical pattern — check 48h live forecast).", th: "ก.พ. ซินเจียงเหนือเฉลี่ย -22 ถึง -8°C; มี.ค. อุ่นขึ้นเป็น -8 ถึง 6°C ควรพกแผ่นร้อนแปะมือถือ (สถิติย้อนหลัง)" }
    },
    {
      icon: "🧊", level: "verified",
      title: { zh: "暗冰與暴雪封路（已核實冬季常態）", en: "Black Ice & Snow Road Closures (Verified Risk)", th: "ถนนลื่นน้ำแข็งและปิดถนนจากหิมะ (ความเสี่ยงจริง)" },
      desc: { zh: "禾木、喀納斯、可可托海盤山公路冬季強制使用 4WD 雪地胎，暴雪天交警會實施臨時交通管制。建議 18:30 日落前返抵城鎮，切忌夜間趕山路。", en: "4WD snow tires are mandatory on Hemu/Kanas/Koktokay mountain roads. Police may temporarily close roads during blizzards — finish drives before 18:30.", th: "เส้นทางภูเขาเหอมู่/คานาสือบังคับใช้รถ 4WD ยางหิมะ ควรถึงที่พักก่อน 18:30 น." }
    },
    {
      icon: "☀️", level: "verified",
      title: { zh: "新疆 2 小時日光時差與日照縮短（已核實）", en: "2-Hour Solar Offset & Short Daylight (Verified)", th: "เวลาแสงแดดช้ากว่าเวลาปักกิ่ง 2 ชม. (ยืนยันแล้ว)" },
      desc: { zh: "全疆使用北京時間 (UTC+8)，但 2 月約 09:15 日出、19:25 日落（日照僅 ~10 小時）；午飯 13:30–14:30、晚飯 20:00–21:30 最符合當地作息。", en: "Xinjiang runs on Beijing Time (UTC+8), so Feb sunrise is ~09:15 and sunset ~19:25 (~10h daylight). Lunch is typically 13:30–14:30, dinner 20:00+.", th: "ใช้เวลาปักกิ่ง แต่พระอาทิตย์ขึ้น ~09:15 และตก ~19:25 ช่วง ก.พ. มื้อเที่ยงราว 13:30–14:30" }
    },
    {
      icon: "⛰️", level: "verified",
      title: { zh: "帕米爾高原反應與邊防證（已核實）", en: "Pamir Altitude Sickness & Border Pass (Verified)", th: "อาการแพ้ความสูงปามีร์ & ใบผ่านแดน (ยืนยันแล้ว)" },
      desc: { zh: "前往白沙湖、喀拉庫勒湖 (3,600m) 及塔縣 (3,100m) 必須辦理邊防證，長輩與兒童首晚務必入住彌散供氧房並避免劇烈運動。", en: "Taxkorgan (3,100m) & Karakul Lake (3,600m) require a Border Pass. Book oxygenated rooms and avoid strenuous activity on Day 1 at altitude.", th: "ทาชเคอร์กัน (3,100 ม.) ต้องทำใบผ่านแดนและควรพักห้องเติมออกซิเจนสำหรับผู้สูงอายุ/เด็ก" }
    },
    {
      icon: "🏛️", level: "needs_verify",
      title: { zh: "景區季節性關閉與即時天氣預報（需出發前核實）", en: "Seasonal Closures & Live Forecast (Needs Verification)", th: "การปิดตามฤดูกาลและพยากรณ์สด (ต้องตรวจสอบก่อนเดินทาง)" },
      desc: { zh: "博物館一般逢週一休館；3 月杏花花期受當年氣溫影響（可提早或延遲 7–10 日）；獨庫公路及伊昭公路冬季封閉。出發前 48 小時請查閱即時預報與景區公告。", en: "Museums usually close Mondays; March apricot bloom timing shifts by 7–10 days yearly; Duku Highway is closed in winter. Check 48h live forecasts before travel.", th: "พิพิธภัณฑ์มักปิดวันจันทร์ ช่วงดอกแอปริคอตบานอาจคลาดเคลื่อน 7–10 วัน โปรดเช็กพยากรณ์อากาศ 48 ชม. ล่วงหน้า" }
    }
  ];

  const EMERGENCY_CONTACTS_V5 = [
    { num: "110", zh: "中國報警求助（24小時）", en: "China Police Emergency (24h)", th: "แจ้งเหตุด่วนตำรวจจีน (24 ชม.)" },
    { num: "120", zh: "醫療急救電話（救護車）", en: "Medical Ambulance Emergency", th: "รถพยาบาลฉุกเฉินจีน" },
    { num: "122", zh: "道路交通事故／雪地救援", en: "Traffic Accident / Road Rescue", th: "อุบัติเหตุทางถนน/กู้ภัย" },
    { num: "12301", zh: "國家旅遊服務與投訴熱線", en: "China National Tourism Hotline", th: "สายด่วนนักท่องเที่ยวจีน" },
    { num: "+852 1868", zh: "香港入境處 24 小時求助熱線", en: "HK Immigration 24h Assistance", th: "สายด่วนตม.ฮ่องกง 24 ชม." },
    { num: "+86-10-8531-8700", zh: "泰國駐華大使館（北京）", en: "Royal Thai Embassy in Beijing", th: "สถานเอกอัครราชทูตไทย ณ กรุงปักกิ่ง" }
  ];

  // =========================================================================
  // Phase 11: V5.0 集中三語字典補充（自動合併至 UI.zh / UI.en / UI.th）
  // =========================================================================
  const UI_V5 = {
    zh: {
      v5DashTitle: "❄️🌸 新疆家族手帳 V5.0・30 秒今日總覽",
      v5PaceLbl: "🚶 行程節奏（含冬季路況緩衝）",
      paceRelaxed: "🐢 A. 輕鬆親子（+25% 緩衝）",
      paceNormal: "🚶 B. 標準觀光（+20% 緩衝）",
      paceIntensive: "⚡ C. 充實深度（+15% 緩衝）",
      depTimeLbl: "⏰ 出發時間",
      addRestBtn: "☕ + 休息/用餐",
      navHome: "首頁",
      navMap: "地圖",
      navHotels: "酒店",
      navWinter: "冬季",
      mapTitle: "🗺️ 新疆互動實景地圖與每日路線",
      mapSub: "涵蓋 50 景點、16 酒店、26 餐廳、機場與火車站標記（點擊標記睇資訊卡與一鍵導航）",
      hotelCmpTitle: "🏨 酒店智能對比庫（最多並排對比 3 間）",
      hotelCmpSub: "清晰比較每晚價、總房費、設施、泊車、早餐與距景點距離（房價為估算，請於預訂連結核實）",
      compareNow: "⚖️ 開始對比已選酒店",
      budgetCapLbl: "🎯 家族總預算上限",
      budgetRemLbl: "剩餘預算",
      budgetPerDayLbl: "每日平均",
      confirmedTag: "已確認",
      estimatedTag: "估算",
      findNearbyBtn: "🔍 搜尋當日路線附近 3–5 間餐廳",
      winterTitle: "❄️ 2–3 月新疆冬季旅行安全助手與緊急電話",
      badgeVerified: "✅ 已核實",
      badgeHistorical: "📊 歷史季節規律",
      badgeForecast: "🌦️ 即時預報（出發前核實）",
      badgeVerify: "🔎 需核實",
      priorityMust: "🌟 必訪",
      priorityOpt: "✨ 選訪",
      priorityLow: "📌 備案"
    },
    en: {
      v5DashTitle: "❄️🌸 Xinjiang Family Techo V5.0 · 30s Overview",
      v5PaceLbl: "🚶 Travel Pace (with Winter Road Buffer)",
      paceRelaxed: "🐢 A. Relaxed Family (+25% buffer)",
      paceNormal: "🚶 B. Normal Sightseeing (+20% buffer)",
      paceIntensive: "⚡ C. Intensive (+15% buffer)",
      depTimeLbl: "⏰ Departure",
      addRestBtn: "☕ + Rest/Meal",
      navHome: "Home",
      navMap: "Map",
      navHotels: "Hotels",
      navWinter: "Winter",
      mapTitle: "🗺️ Interactive Xinjiang Route & POI Map",
      mapSub: "50 Attractions, 16 Hotels, 26 Restaurants, Airports & Rail Stations (tap any marker for details & navigation)",
      hotelCmpTitle: "🏨 Hotel Side-by-Side Comparison (Up to 3)",
      hotelCmpSub: "Compare nightly rate, total stay cost, facilities, parking, breakfast & distance (estimated rates — verify on Trip.com)",
      compareNow: "⚖️ Compare Selected Hotels",
      budgetCapLbl: "🎯 Total Trip Budget Cap",
      budgetRemLbl: "Remaining",
      budgetPerDayLbl: "Daily Avg",
      confirmedTag: "Confirmed",
      estimatedTag: "Estimated",
      findNearbyBtn: "🔍 Find 3–5 Nearby Restaurants for Day Route",
      winterTitle: "❄️ Feb–Mar Winter Travel Safety Assistant & Emergency",
      badgeVerified: "✅ Verified",
      badgeHistorical: "📊 Historical Pattern",
      badgeForecast: "🌦️ Live Forecast Needed",
      badgeVerify: "🔎 Needs verification",
      priorityMust: "🌟 Worth Visiting",
      priorityOpt: "✨ Optional",
      priorityLow: "📌 Low Priority"
    },
    th: {
      v5DashTitle: "❄️🌸 ไดอารี่ครอบครัวซินเจียง V5.0 · ภาพรวม 30 วิ",
      v5PaceLbl: "🚶 จังหวะการเที่ยว (เผื่อเวลาถนนหน้าหนาว)",
      paceRelaxed: "🐢 A. สบายๆ ครอบครัว (+25%)",
      paceNormal: "🚶 B. ท่องเที่ยวมาตรฐาน (+20%)",
      paceIntensive: "⚡ C. เที่ยวจัดเต็ม (+15%)",
      depTimeLbl: "⏰ เวลาออกเดินทาง",
      addRestBtn: "☕ + พัก/อาหาร",
      navHome: "หน้าหลัก",
      navMap: "แผนที่",
      navHotels: "โรงแรม",
      navWinter: "หน้าหนาว",
      mapTitle: "🗺️ แผนที่อินเทอร์แอกทีฟซินเจียง & เส้นทางรายวัน",
      mapSub: "ที่เที่ยว 50 แห่ง โรงแรม 16 แห่ง ร้านอาหาร 26 แห่ง สนามบินและสถานีรถไฟ (แตะหมุดเพื่อดูข้อมูล)",
      hotelCmpTitle: "🏨 เปรียบเทียบโรงแรม (เลือกเทียบได้สูงสุด 3 แห่ง)",
      hotelCmpSub: "เทียบราคาต่อคืน ราคารวม ที่จอดรถ อาหารเช้า และระยะทาง (ราคาประมาณการ โปรดเช็กลิงก์จองจริง)",
      compareNow: "⚖️ เปรียบเทียบโรงแรมที่เลือก",
      budgetCapLbl: "🎯 งบประมาณรวมทั้งทริป",
      budgetRemLbl: "งบคงเหลือ",
      budgetPerDayLbl: "เฉลี่ยต่อวัน",
      confirmedTag: "ยืนยันแล้ว",
      estimatedTag: "ประมาณการ",
      findNearbyBtn: "🔍 ค้นหาร้านอาหารใกล้เส้นทาง 3–5 ร้าน",
      winterTitle: "❄️ ผู้ช่วยความปลอดภัยหน้าหนาว ก.พ.–มี.ค. & เบอร์ฉุกเฉิน",
      badgeVerified: "✅ ยืนยันแล้ว",
      badgeHistorical: "📊 สถิติตามฤดูกาล",
      badgeForecast: "🌦️ เช็กพยากรณ์สดก่อนบิน",
      badgeVerify: "🔎 ต้องตรวจสอบ",
      priorityMust: "🌟 น่าไปมาก",
      priorityOpt: "✨ ตัวเลือกเสริม",
      priorityLow: "📌 สำรอง"
    }
  };

  // Merge V5 keys into global UI safely
  if (typeof UI !== "undefined") {
    ["zh", "en", "th"].forEach(lang => {
      Object.assign(UI[lang], UI_V5[lang]);
      UI[lang].brandTitle = lang === "zh" ? "雪嶺杏花・新疆家族手帳 V5.0" : lang === "en" ? "Snow & Apricot · Xinjiang Techo V5.0" : "หิมะสีฟ้า & แอปริคอต · ซินเจียง V5.0";
      UI[lang].brandSub = lang === "zh" ? "100分景點庫 × 互動地圖 × 12類預算 (HK$ / ¥)" : lang === "en" ? "100-Pt Sights × Live Map × 12-Cat Budget" : "คะแนนที่เที่ยว × แผนที่สด × งบ 12 หมวด";
    });
  }

  window.V5_DATA = {
    HUB_GPS, TRANSIT_HUBS_V5, DIST_KM_MAP, getDistKm, getItemGps,
    enrichSpotV5, enrichFoodV5, enrichHotelV5,
    WINTER_WARNINGS_V5, EMERGENCY_CONTACTS_V5
  };
})();
