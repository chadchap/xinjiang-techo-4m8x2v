// =========================================================================
// V6.0 Plugin Hook — Abstract Price Provider Service
// Currently returns static reference fallback ranges (status: 'static').
// Replace fetchLiveQuote() with a real-time pricing API/webhook later
// without modifying any UI components.
// =========================================================================

(function () {
  "use strict";

  const FLUCTUATION_PCT = 0.35; // Peak winter/holiday ±30–50% reference band

  function getPriceQuote(itemId, dateRange, fallbackCny = 0) {
    const base = Math.max(0, Number(fallbackCny) || 0);
    const minCny = Math.round(base * (1 - FLUCTUATION_PCT * 0.6));
    const maxCny = Math.round(base * (1 + FLUCTUATION_PCT));
    return {
      itemId: String(itemId || ""),
      dateRange: dateRange || null,
      status: "static",
      cny: base,
      minCny,
      maxCny,
      fluctuationNote: "±30–50%",
      lastUpdated: "2026-12-14"
    };
  }

  function getDisclaimerText(lang) {
    if (lang === "en") return "Reference Estimate (Peak hotel/flight rates fluctuate ±30–50% live)";
    if (lang === "th") return "งบประมาณอ้างอิง (ราคาตั๋ว/โรงแรมช่วงพีคอาจปรับเปลี่ยน ±30–50%)";
    return "參考預算 (旺季機酒實時浮動約 ±30–50%)";
  }

  window.V6_PRICE_PROVIDER = {
    getPriceQuote,
    getDisclaimerText
  };
})();
