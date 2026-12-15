// =========================================================================
// V6.0 Modular Destination Registry & Standardized DestinationSchema
// Decouples Xinjiang Winter-Spring data from the UI engine so future
// destinations (Hokkaido, Switzerland, Yunnan, etc.) can plug in cleanly.
// =========================================================================

(function () {
  "use strict";

  const BLOSSOM_IDS = new Set(["i5", "u4", "k4"]);

  function buildXinjiangWinterDestination() {
    const spots = (typeof ALL_SPOTS !== "undefined" ? ALL_SPOTS : []).map(s => ({
      ...s,
      seasonTag: BLOSSOM_IDS.has(s.id) ? "late-mar-apr" : (s.bestSeason === "snow" ? "winter-snow" : "all-winter-spring"),
      strenuous: !!(
        (s.altM && s.altM >= 3000) ||
        s.easyWalk === false ||
        s.id === "s_koktokay" ||
        s.id === "k6"
      )
    }));

    // Sync seasonTag & strenuous flags back onto global ALL_SPOTS so all existing helpers see them
    if (typeof ALL_SPOTS !== "undefined") {
      ALL_SPOTS.forEach((s, i) => {
        s.seasonTag = spots[i].seasonTag;
        s.strenuous = spots[i].strenuous;
      });
    }

    return {
      schemaVersion: "6.0",
      id: "xinjiang_winter_spring",
      meta: {
        brand: {
          zh: "雪嶺藍冰・新疆冬春家族手帳 V6.0",
          en: "Xinjiang Winter-Spring Family Techo V6.0",
          th: "คู่มือครอบครัวซินเจียง ฤดูหนาว-ใบไม้ผลิ V6.0"
        },
        subtitle: {
          zh: "2月尾至3月初・雪嶺藍冰與粉雪親子極簡手帳",
          en: "Late Feb – Early Mar · Snow, Blue Ice & Family Techo",
          th: "ปลาย ก.พ. – ต้น มี.ค. · หิมะ น้ำแข็งสีฟ้า & ทริปครอบครัว"
        },
        defaultHub: "urc",
        timezoneOffsetNote: "UTC+8 (Beijing Time, ~2h solar offset)"
      },
      seasons: [
        { id: "winter-snow",  months: [12, 1, 2, 3], label: { zh: "冬春粉雪藍冰（2–3月初最佳）", en: "Winter Powder & Blue Ice (Best Feb–Early Mar)", th: "หิมะฟู & น้ำแข็งสีฟ้า (ดีสุด ก.พ.–ต้น มี.ค.)" } },
        { id: "late-mar-apr", months: [3, 4],        startMmDd: "03-20", label: { zh: "3月下旬至4月杏花期（2月尾未開花）", en: "Late Mar–Apr Apricot Blossoms (No blooms in Feb)", th: "ดอกแอปริคอตปลาย มี.ค.–เม.ย. (ก.พ. ยังไม่บาน)" } }
      ],
      regions: typeof HUBS !== "undefined" ? HUBS : {},
      activities: spots,
      skiResorts: typeof SKI_RESORTS_REPO !== "undefined" ? SKI_RESORTS_REPO : [],
      hotels: typeof HOTELS !== "undefined" ? HOTELS : [],
      restaurants: typeof RESTAURANTS !== "undefined" ? RESTAURANTS : [],
      transport: {
        driveMap: typeof DRIVE_MAP !== "undefined" ? DRIVE_MAP : {},
        timetables: typeof TRANSIT_TIMETABLE !== "undefined" ? TRANSIT_TIMETABLE : {},
        transitHubs: window.V5_DATA ? window.V5_DATA.TRANSIT_HUBS_V5 : []
      },
      sos: {
        warnings: window.V5_DATA ? window.V5_DATA.WINTER_WARNINGS_V5 : [],
        emergencyContacts: window.V5_DATA ? window.V5_DATA.EMERGENCY_CONTACTS_V5 : []
      }
    };
  }

  const XINJIANG_WINTER_DEST = buildXinjiangWinterDestination();

  // Top-level destinationRegistry for global multi-destination scaling
  window.destinationRegistry = window.destinationRegistry || [];
  if (!window.destinationRegistry.some(d => d.id === XINJIANG_WINTER_DEST.id)) {
    window.destinationRegistry.push(XINJIANG_WINTER_DEST);
  }
  window.getActiveDestination = function () {
    return window.destinationRegistry[0] || XINJIANG_WINTER_DEST;
  };
})();
