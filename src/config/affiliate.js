// =========================================================================
// V6.0 Plugin Hook — Centralized Affiliate & Monetization Config
// Swap real partner IDs or custom deep links here without touching UI code.
// =========================================================================

(function () {
  "use strict";

  const AFFILIATE_CONFIG = {
    tripComAid: "",     // e.g. "1234567" (Trip.com Alliance ID)
    tripComSid: "",     // e.g. "xinjiang_techo_v6"
    klookAid: "",       // e.g. "98765"
    customLinks: {
      // Optional per-item overrides: "h_altay_xuedu": "https://..."
    }
  };

  function buildAffiliateUrl(rawUrl, itemId) {
    if (itemId && AFFILIATE_CONFIG.customLinks[itemId]) {
      return AFFILIATE_CONFIG.customLinks[itemId];
    }
    if (!rawUrl) return "#";
    try {
      const u = new URL(rawUrl);
      if (u.hostname.includes("trip.com") && AFFILIATE_CONFIG.tripComAid) {
        u.searchParams.set("Allianceid", AFFILIATE_CONFIG.tripComAid);
        if (AFFILIATE_CONFIG.tripComSid) u.searchParams.set("SID", AFFILIATE_CONFIG.tripComSid);
      }
      if (u.hostname.includes("klook.com") && AFFILIATE_CONFIG.klookAid) {
        u.searchParams.set("aid", AFFILIATE_CONFIG.klookAid);
      }
      return u.toString();
    } catch (_) {
      return rawUrl;
    }
  }

  window.AFFILIATE_CONFIG = AFFILIATE_CONFIG;
  window.buildAffiliateUrl = buildAffiliateUrl;
})();
