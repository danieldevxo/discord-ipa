/* eslint-disable */
// @ts-nocheck
// Inlined Larp plugin (surfaced as the single "Privacy Settings" tab).
// Converted from an IIFE into a factory that receives a scoped `vendetta` API.
export default function larpFactory(vendetta) {
  "use strict";

  var LARP_UI_TAG = "v11.1.5";

  var React = vendetta.metro.common.React;
  var RN = vendetta.metro.common.ReactNative;
  var View = RN.View;
  var Text = RN.Text;
  var TextInput = RN.TextInput;
  var ScrollView = RN.ScrollView;
  var Pressable = RN.Pressable || RN.TouchableOpacity;

  var findByStoreName = vendetta.metro.findByStoreName;
  var findByName = vendetta.metro.findByName;
  var findByProps = vendetta.metro.findByProps;
  var after = vendetta.patcher.after;
  var instead = vendetta.patcher.instead;
  var showToast = vendetta.ui.toasts.showToast;
  var getAssetIDByName = vendetta.ui.assets.getAssetIDByName;

  var storage = vendetta.plugin.storage;
  if (storage.matchUsername == null) storage.matchUsername = "";
  if (storage.replaceUsername == null) storage.replaceUsername = "";
  if (storage.spoofAccountDateIso == null) storage.spoofAccountDateIso = "";
  if (typeof storage.badges !== "object" || storage.badges === null) {
    storage.badges = {};
  }
  if (typeof storage.hideNative !== "object" || storage.hideNative === null) {
    storage.hideNative = {};
  }
  if (storage.hideNative.quest == null) storage.hideNative.quest = false;
  if (storage.hideNative.orb == null) storage.hideNative.orb = false;
  if (storage.hideNative.nitro == null) storage.hideNative.nitro = false;
  if (storage.hideNative.boost == null) storage.hideNative.boost = false;
  if (storage.hideNative.orbBalance == null) storage.hideNative.orbBalance = false;
  if (storage.hideNative.legacyUsername == null) storage.hideNative.legacyUsername = false;
  if (storage.hideNative.levelLeaf == null) storage.hideNative.levelLeaf = false;
  if (storage.hideNative.idSubstrings == null) storage.hideNative.idSubstrings = "";
  if (!Array.isArray(storage.otherProfiles)) storage.otherProfiles = [];
  var CDN = "https://cdn.discordapp.com/badge-icons";
  var ICON_EMERALD = "11e2d339068b55d3a506cff34d3780f3";
  var ICON_RUBY = "cd5e2cfd9d7f27a8cdcd3e8a8d5dc9f4";
  var ICON_OPAL = "5b154df19c53dce2af92c9b61e6be5e2";

  var BADGES = [
    { id: "staff",                   label: "Discord Staff",            asset: "StaffBadge",                       url: CDN + "/5e74e9b61934fc1f67c65515d1f7e60d.png" },
    { id: "partner",                 label: "Discord Partner",          asset: "DiscordPartnerBadge",              url: CDN + "/3f9748e53446a137a052f3454e2de41e.png" },
    { id: "moderator",               label: "Certified Moderator",      asset: "DiscordCertifiedModeratorBadge",   url: CDN + "/fee1624003e2fee35cb398e125dc479b.png" },
    { id: "hypesquad_events",        label: "HypeSquad Events",         asset: "HypeSquadEventsBadge",             url: CDN + "/bf01d1073931f921909045f3a39fd264.png" },
    { id: "hypesquad_bravery",       label: "HypeSquad Bravery",        asset: "HypeSquadBraveryBadge",            url: CDN + "/8a88d63823d8a71cd5e390baa45efa02.png" },
    { id: "hypesquad_brilliance",    label: "HypeSquad Brilliance",     asset: "HypeSquadBrillianceBadge",         url: CDN + "/011940fd013da3f7fb926e4a1cd2e618.png" },
    { id: "hypesquad_balance",       label: "HypeSquad Balance",        asset: "HypeSquadBalanceBadge",            url: CDN + "/3aa41de486fa12454c3761e8e223442e.png" },
    { id: "bug_hunter_1",            label: "Bug Hunter Level 1",       asset: "BugHunterLevel1Badge",             url: CDN + "/2717692c7dca7289b35297368a940dd0.png" },
    { id: "bug_hunter_2",            label: "Bug Hunter Level 2",       asset: "BugHunterLevel2Badge",             url: CDN + "/848f79194d4be5ff5f81505cbd0ce1e6.png" },
    { id: "active_developer",        label: "Active Developer",         asset: "ActiveDeveloperBadge",             url: CDN + "/6bdc42827a38498929a4920da12695d9.png" },
    { id: "verified_developer",      label: "Early Verified Bot Dev",   asset: "VerifiedDeveloperBadge",           url: CDN + "/6df5892e0f35b051f8b61eace34f4967.png" },
    { id: "early_supporter",         label: "Early Supporter",          asset: "EarlySupporterBadge",              url: CDN + "/7060786766c9c840eb3019e725d2b358.png" },
    {
      id: "premium",
      label: "Discord Nitro (generic icon)",
      assetCandidates: ["NitroSubscriberBadge", "NitroSubscriber", "PremiumSubscriberBadge", "SubscriberBadge"],
      url: CDN + "/2ba85e8026a8614b640c2837bcdfe21b.png"
    },
    { id: "premium_tenure_3_month",  label: "Nitro · ~3 mo (bronze)",   assetCandidates: ["NitroBronzeBadge", "NitroBronze", "premium_tenure_03_month_v2"], url: CDN + "/6de6d34650760ba5551a79732e98ed60.png" },
    { id: "premium_tenure_6_month",  label: "Nitro · ~6 mo (silver)",   assetCandidates: ["NitroSilverBadge", "NitroSilver", "premium_tenure_06_month_v2"], url: CDN + "/6de6d34650760ba5551a79732e98ed60.png" },
    { id: "premium_tenure_12_month", label: "Nitro · ~12 mo (gold)",      assetCandidates: ["NitroGoldBadge", "NitroGold", "premium_tenure_12_month_v2"], url: CDN + "/d92998916f4ce6f74de7da0a37b8d740.png" },
    { id: "premium_tenure_24_month", label: "Nitro · ~24 mo (platinum)", assetCandidates: ["NitroPlatinumBadge", "NitroPlatinum", "premium_tenure_24_month_v2"], url: CDN + "/9d4f73ca6df09bc63a39ea84d5fd0ff5.png" },
    { id: "premium_tenure_36_month", label: "Nitro · ~36 mo (diamond)", assetCandidates: ["NitroDiamondBadge", "NitroDiamond", "premium_tenure_36_month_v2"], url: CDN + "/65d6d6df9d56b8c3f4b3b1f3e4f3a0c8.png" },
    {
      id: "premium_tenure_emerald",
      label: "Nitro · Emerald (36 mo.)",
      assetCandidates: ["NitroEmeraldBadge", "NitroEmerald", "EmeraldNitroBadge", "premium_tenure_36_month_v2"],
      url: CDN + "/" + ICON_EMERALD + ".png"
    },
    {
      id: "premium_tenure_ruby",
      label: "Nitro · Ruby (60 mo.)",
      assetCandidates: ["NitroRubyBadge", "NitroRuby", "RubyNitroBadge", "premium_tenure_60_month_v2"],
      url: CDN + "/" + ICON_RUBY + ".png"
    },
    {
      id: "premium_tenure_opal",
      label: "Nitro · Opal (72+ mo)",
      assetCandidates: ["NitroOpalBadge", "NitroOpal", "NitroFireBadge", "FireNitroBadge", "premium_tenure_72_month_v2"],
      url: CDN + "/" + ICON_OPAL + ".png"
    },
    {
      id: "guild_boost_12",
      label: "Server boost · ~12 mo",
      assetCandidates: [
        "GuildBoosterLevel6Badge",
        "GuildBoosterBadgeTier6",
        "PremiumGuildSubscriberBadgeTier6",
        "guild_booster_lvl6"
      ],
      url: CDN + "/991c9f39ee33d7537d9f408c3e53141e.png"
    },
    {
      id: "guild_boost_24",
      label: "Server boost · ~24 mo",
      assetCandidates: [
        "GuildBoosterLevel9Badge",
        "GuildBoosterBadgeTier9",
        "PremiumGuildSubscriberBadgeTier9",
        "guild_booster_lvl9"
      ],
      url: CDN + "/ec92202290b48d0879b7413d2dde3bab.png"
    },
    { id: "bot_commands",            label: "Supports Commands",        asset: "BotCommandsBadge",                 url: CDN + "/6f9e37f9029ff57aef81db857890005e.png" },
    { id: "automod",                 label: "Uses AutoMod",             asset: "AutoModBadge",                     url: CDN + "/f2459b691ac7453ed6039bbcfaccbfcd.png" },
    { id: "legacy_username",         label: "Originally Known As",      asset: "LegacyUsernameBadge",              url: CDN + "/6de6d34650760ba5551a79732e98ed60.png" },
    { id: "quest",                   label: "Completed a Quest",        asset: "QuestBadge",                       url: CDN + "/7d9ae358c8c5e118768335dbe68b4fb8.png" }
  ];

  var QUEST_BADGE_ICON_HASH = "7d9ae358c8c5e118768335dbe68b4fb8";
  var ORB_BADGE_ICON_HASH = "83d8a1eb09a8d64e59233eec5d4d5c2d";
  var LEVEL_LEAF_ICON_HASH = "ca105ad9cfc8580c765101d17bbb2323";

  var NITRO_LARP_ORDER = [
    "premium_tenure_opal",
    "premium_tenure_ruby",
    "premium_tenure_emerald",
    "premium_tenure_36_month",
    "premium_tenure_24_month",
    "premium_tenure_12_month",
    "premium_tenure_6_month",
    "premium_tenure_3_month",
    "premium"
  ];
  var NITRO_LARP_SET = {};
  for (var _ni = 0; _ni < NITRO_LARP_ORDER.length; _ni++) {
    NITRO_LARP_SET[NITRO_LARP_ORDER[_ni]] = true;
  }

  var BOOST_LARP_ORDER = ["guild_boost_24", "guild_boost_12"];
  var BOOST_LARP_SET = {};
  for (var _bi0 = 0; _bi0 < BOOST_LARP_ORDER.length; _bi0++) {
    BOOST_LARP_SET[BOOST_LARP_ORDER[_bi0]] = true;
  }

  var NITRO_NATIVE_ASSET_NAMES = [
    "NitroSubscriberBadge",
    "NitroSubscriber",
    "PremiumSubscriberBadge",
    "SubscriberBadge",
    "NitroBronzeBadge",
    "NitroBronze",
    "NitroSilverBadge",
    "NitroSilver",
    "NitroGoldBadge",
    "NitroGold",
    "NitroPlatinumBadge",
    "NitroPlatinum",
    "NitroDiamondBadge",
    "NitroDiamond",
    "NitroEmeraldBadge",
    "NitroEmerald",
    "EmeraldNitroBadge",
    "NitroRubyBadge",
    "NitroRuby",
    "RubyNitroBadge",
    "NitroOpalBadge",
    "NitroOpal",
    "NitroFireBadge",
    "FireNitroBadge",
    "PremiumTenureBadge",
    "ProfilePremiumBadge",
    "ProfileNitroBadge",
    "TenureBadge"
  ];

  var LARP_BADGE_META = {};
  for (var _bi = 0; _bi < BADGES.length; _bi++) {
    var _bb = BADGES[_bi];
    var _entry = { uri: _bb.url, label: _bb.label };
    LARP_BADGE_META["larp-" + _bb.id] = _entry;
  }

  function makeBadgePayload(b) {
    var idOut = "larp-" + b.id;
    if (NITRO_LARP_SET[b.id] || BOOST_LARP_SET[b.id]) {
      return { id: idOut, description: b.label, icon: " " };
    }
    var assetNum = firstResolvedAsset(collectAssetNames(b));
    if (assetNum != null) {
      return {
        id: idOut,
        icon: assetNum,
        source: assetNum,
        description: b.label
      };
    }
    return { id: idOut, description: b.label, icon: " " };
  }

  function collectAssetNames(b) {
    var out = [];
    if (b.assetCandidates) {
      for (var _ci = 0; _ci < b.assetCandidates.length; _ci++) {
        out.push(b.assetCandidates[_ci]);
      }
    }
    if (b.asset) out.push(b.asset);
    return out;
  }

  function firstResolvedAsset(names) {
    if (!names || !names.length) return null;
    for (var _ai = 0; _ai < names.length; _ai++) {
      try {
        var _id = getAssetIDByName(names[_ai]);
        var _num =
          typeof _id === "number"
            ? _id
            : typeof _id === "string"
              ? parseInt(_id, 10)
              : NaN;
        if (!isNaN(_num) && isFinite(_num)) return _num;
      } catch (_e) {}
    }
    return null;
  }

  function getEnabledNitroLarpIdFromMap(bm) {
    if (!bm || typeof bm !== "object") return null;
    for (var _ti = 0; _ti < NITRO_LARP_ORDER.length; _ti++) {
      var tid = NITRO_LARP_ORDER[_ti];
      if (bm[tid]) return tid;
    }
    return null;
  }

  function getEnabledBoostLarpIdFromMap(bm) {
    if (!bm || typeof bm !== "object") return null;
    for (var _bj = 0; _bj < BOOST_LARP_ORDER.length; _bj++) {
      var bid = BOOST_LARP_ORDER[_bj];
      if (bm[bid]) return bid;
    }
    return null;
  }

  function getEnabledNitroLarpId() {
    return getEnabledNitroLarpIdFromMap(getBadgesMap());
  }

  function getEnabledBoostLarpId() {
    return getEnabledBoostLarpIdFromMap(getBadgesMap());
  }

  function nativeBoostCount(arr) {
    var c = 0;
    for (var _bk = 0; _bk < arr.length; _bk++) {
      if (isGuildBoostBadge(arr[_bk])) c++;
    }
    return c;
  }

  function badgeHaystack(b) {
    if (!b) return "";
    var bits = [
      String(b.id || ""),
      String(b.description || ""),
      String(b.tooltip || ""),
      String(b.icon != null ? b.icon : "")
    ];
    try {
      if (b.link != null) bits.push(JSON.stringify(b.link));
    } catch (_e0) {}
    try {
      if (b.source != null) bits.push(JSON.stringify(b.source));
    } catch (_e1) {}
    return bits.join("\n").toLowerCase();
  }

  var LARP_ICON_IDS_QUEST = {};
  var LARP_ICON_IDS_ORB = {};
  var LARP_ICON_IDS_NITRO = {};

  function addAssetNamesToIconSet(nameList, setObj) {
    if (!nameList || !nameList.length) return;
    var xi;
    for (xi = 0; xi < nameList.length; xi++) {
      try {
        var _aid = getAssetIDByName(nameList[xi]);
        var _n =
          typeof _aid === "number"
            ? _aid
            : typeof _aid === "string"
              ? parseInt(_aid, 10)
              : NaN;
        if (!isNaN(_n) && isFinite(_n)) setObj[String(_n)] = true;
      } catch (_x) {}
    }
  }

  function warmLarpIconAssetCache() {
    try {
      addAssetNamesToIconSet(
        ["QuestBadge", "QuestCompletedBadge", "QuestCompletedProfileBadge", "ProfileQuestBadge"],
        LARP_ICON_IDS_QUEST
      );
      addAssetNamesToIconSet(
        ["OrbProfileBadge", "CollectedOrbProfileBadge", "ProfileOrbBadge", "OrbBadge"],
        LARP_ICON_IDS_ORB
      );
      addAssetNamesToIconSet(NITRO_NATIVE_ASSET_NAMES, LARP_ICON_IDS_NITRO);
    } catch (_w) {}
  }

  function iconIdInSet(b, setObj) {
    if (!b || b.icon == null || !setObj) return false;
    return !!setObj[String(b.icon)];
  }

  function shouldHideNativeBadge(b) {
    if (!b) return false;
    if (String(b.id || "").indexOf("larp-") === 0) return false;
    var h = storage.hideNative || {};
    var id = String(b.id || "").toLowerCase();
    var desc = String(b.description || b.tooltip || "").toLowerCase();
    var hay = "";
    if (h.quest || h.orb || h.levelLeaf || (h.idSubstrings && String(h.idSubstrings).trim())) {
      hay = badgeHaystack(b);
    }

    if (h.quest) {
      if (id.indexOf("quest") !== -1 || desc.indexOf("quest") !== -1) return true;
      if (hay && hay.indexOf(QUEST_BADGE_ICON_HASH) !== -1) return true;
      if (iconIdInSet(b, LARP_ICON_IDS_QUEST)) return true;
    }
    if (h.orb) {
      if (id.indexOf("orb") !== -1 || desc.indexOf("orb profile") !== -1 || desc.indexOf("collected the orb") !== -1) {
        return true;
      }
      if (hay && hay.indexOf(ORB_BADGE_ICON_HASH) !== -1) return true;
      if (iconIdInSet(b, LARP_ICON_IDS_ORB)) return true;
    }
    if (h.nitro && isNativeNitroLike(b)) return true;
    if (h.boost && isGuildBoostBadge(b)) return true;
    if (h.levelLeaf) {
      if (hay && hay.indexOf(LEVEL_LEAF_ICON_HASH) !== -1) return true;
      if (id.indexOf("april_fool") !== -1 || id.indexOf("aprilfool") !== -1) return true;
      if (/\blevel\b\s*\d+\s*reached/i.test(desc) || /\breached\b.*\blevel\b/i.test(desc)) return true;
      if (/niveau.*atteint|atteint.*niveau/i.test(desc)) return true;
    }
    if (
      h.legacyUsername &&
      (id.indexOf("legacy_username") !== -1 ||
        id.indexOf("originally_known") !== -1 ||
        desc.indexOf("originally known") !== -1)
    ) {
      return true;
    }
    var raw = String(h.idSubstrings || "").trim().toLowerCase();
    if (raw) {
      var parts = raw.split(/[\s,;]+/);
      for (var _hp = 0; _hp < parts.length; _hp++) {
        var frag = parts[_hp];
        if (frag && id.indexOf(frag) !== -1) return true;
      }
    }
    return false;
  }

  function isGuildBoostBadge(b) {
    if (!b) return false;
    var id = String(b.id || "").toLowerCase();
    var desc = String(b.description || "").toLowerCase();
    if (id.indexOf("guild_booster") !== -1) return true;
    if (id.indexOf("premium_guild") !== -1) return true;
    if (desc.indexOf("server boost") !== -1) return true;
    if (desc.indexOf("guild boost") !== -1) return true;
    if (desc.indexOf("boosting") !== -1 && desc.indexOf("nitro") === -1) return true;
    return false;
  }

  function isNativeNitroLike(b) {
    if (!b) return false;
    if (String(b.id || "").indexOf("larp-") === 0) return false;
    if (isGuildBoostBadge(b)) return false;
    var id = String(b.id || "").toLowerCase();
    var desc = String(b.description || "").toLowerCase();
    if (id.indexOf("premium_tenure") !== -1 && id.indexOf("guild") === -1) return true;
    if (id.indexOf("premium_since") !== -1 && id.indexOf("guild") === -1) return true;
    if (id.indexOf("nitro") !== -1 && id.indexOf("guild") === -1) return true;
    if (id.indexOf("premium") !== -1 && id.indexOf("guild") === -1) return true;
    if (id.indexOf("subscriber") !== -1 && desc.indexOf("nitro") !== -1) return true;
    if (desc.indexOf("discord nitro") !== -1) return true;
    if (desc.indexOf("nitro") !== -1 && /subscriber|since|month|year|tenure|bronze|silver|gold|platinum|diamond|emerald|ruby|opal|classic|basic/i.test(desc)) {
      return true;
    }
    if (iconIdInSet(b, LARP_ICON_IDS_NITRO)) return true;
    return false;
  }

  function nativeNitroCount(arr) {
    var c = 0;
    for (var _nj = 0; _nj < arr.length; _nj++) {
      if (isNativeNitroLike(arr[_nj])) c++;
    }
    return c;
  }

  function isNitroBadgeRow(b, nitroPayload) {
    if (!b) return false;
    if (nitroPayload != null && String(b.id) === String(nitroPayload.id)) return true;
    if (nitroPayload == null && isNativeNitroLike(b)) return true;
    return false;
  }

  function isBoostBadgeRow(b, boostPayload) {
    if (!b) return false;
    if (boostPayload != null && String(b.id) === String(boostPayload.id)) return true;
    if (boostPayload == null && isGuildBoostBadge(b)) return true;
    return false;
  }

  function plateRank(b, nitroPayload, boostPayload) {
    if (!b) return 999;
    if (isNitroBadgeRow(b, nitroPayload)) return 0;

    var id = String(b.id || "").toLowerCase();
    var desc = String(b.description || "").toLowerCase();

    if (id === "staff" || id.indexOf("larp-staff") === 0 || desc.indexOf("discord staff") !== -1) {
      return 10;
    }
    if (id.indexOf("larp-partner") === 0 || (id.indexOf("partner") !== -1 && id.indexOf("application_guild") === -1)) {
      return 20;
    }
    if (
      id.indexOf("larp-hypesquad_events") === 0 ||
      id === "hypesquad" ||
      id.indexOf("hypesquad_events") !== -1 ||
      (desc.indexOf("hypesquad") !== -1 && desc.indexOf("house") === -1 && desc.indexOf("bravery") === -1 && desc.indexOf("brilliance") === -1 && desc.indexOf("balance") === -1)
    ) {
      return 30;
    }
    if (
      id.indexOf("larp-active_developer") === 0 ||
      id.indexOf("larp-verified_developer") === 0 ||
      id.indexOf("active_developer") !== -1 ||
      id.indexOf("verified_developer") !== -1 ||
      desc.indexOf("active developer") !== -1 ||
      desc.indexOf("early verified bot") !== -1
    ) {
      return 40;
    }
    if (id.indexOf("larp-early_supporter") === 0 || id.indexOf("early_supporter") !== -1 || desc.indexOf("early supporter") !== -1) {
      return 50;
    }
    if (isBoostBadgeRow(b, boostPayload)) return 60;

    return 100;
  }

  function openLarpNitroBoostSheet(innerId, meta) {
    var isBoost = BOOST_LARP_SET[innerId];
    var title = isBoost ? "Boost" : "Nitro";
    var sca =
      vendetta.ui &&
      vendetta.ui.alerts &&
      typeof vendetta.ui.alerts.showConfirmationAlert === "function"
        ? vendetta.ui.alerts.showConfirmationAlert
        : null;
    try {
      if (sca) {
        var body = React.createElement(
          Text,
          { style: { color: "#dcddde", fontSize: 16, lineHeight: 22 } },
          meta.label + "\n\n" + "Local preview only (Larp)."
        );
        var opts = {
          title: title,
          content: body,
          confirmText: "OK",
          onConfirm: function () {}
        };
        if (!isBoost) {
          opts.secondaryConfirmText = "discord.com/nitro";
          opts.onConfirmSecondary = function () {
            try {
              if (RN.Linking && typeof RN.Linking.openURL === "function") {
                RN.Linking.openURL("https://discord.com/nitro");
              }
            } catch (_lk) {}
          };
        }
        sca(opts);
        return;
      }
    } catch (_al) {}
    try {
      showToast(meta.label, getAssetIDByName("Nitro"));
    } catch (_t) {}
  }

  var unpatches = [];
  var __larpInsideUserStoreWrap = false;
  var __larpProfileStorePatched = {};
  var UserStoreRef = null;

  var __larpGetUserCache = new Map();
  var __larpGetUserCacheQueue = [];
  var LARP_GET_USER_CACHE_MAX = 320;

  function clearLarpGetUserCache() {
    __larpGetUserCache.clear();
    __larpGetUserCacheQueue.length = 0;
  }

  function cachedGetUser(uid) {
    if (uid == null || !UserStoreRef || typeof UserStoreRef.getUser !== "function") return null;
    var k = String(uid);
    if (__larpGetUserCache.has(k)) return __larpGetUserCache.get(k);
    var gu = null;
    try {
      gu = UserStoreRef.getUser(k);
    } catch (_cg) {}
    if (gu == null) return null;
    __larpGetUserCache.set(k, gu);
    __larpGetUserCacheQueue.push(k);
    while (__larpGetUserCacheQueue.length > LARP_GET_USER_CACHE_MAX) {
      var rem = __larpGetUserCacheQueue.shift();
      __larpGetUserCache.delete(rem);
    }
    return gu;
  }

  function normName(s) {
    if (s == null || typeof s !== "string") return "";
    var t = s.trim();
    if (t.charAt(0) === "@") t = t.slice(1);
    return t.toLowerCase();
  }

  function usernameMatchesSpoofPair(pun, matchUsername, replaceUsername) {
    if (!pun) return false;
    var m = normName(matchUsername || "");
    var r = normName((replaceUsername || "").trim());
    if (!m || !r) return false;
    return pun === m || pun === r;
  }

  function parseAccountDateIsoMs(s) {
    if (s == null || typeof s !== "string") return null;
    var t = s.trim();
    if (!t) return null;
    var d = Date.parse(t);
    if (!isNaN(d)) return d;
    var fr = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/);
    if (fr) {
      var day = parseInt(fr[1], 10);
      var mon = parseInt(fr[2], 10) - 1;
      var yr = parseInt(fr[3], 10);
      var hr = fr[4] != null ? parseInt(fr[4], 10) : 12;
      var mn = fr[5] != null ? parseInt(fr[5], 10) : 0;
      var u = Date.UTC(yr, mon, day, hr, mn, 0, 0);
      if (!isNaN(u)) return u;
    }
    return null;
  }

  function getBadgesMap() {
    var b = storage.badges;
    if (!b || typeof b !== "object") return {};
    return b;
  }

  function hasAnyBadgesInMap(bm) {
    if (!bm || typeof bm !== "object") return false;
    for (var hk in bm) {
      if (bm[hk]) return true;
    }
    return false;
  }

  function findSpoofEntryForBadges(uid, profileUser) {
    var pun = profileUser && normName(profileUser.username || "");
    var cur = UserStoreRef && UserStoreRef.getCurrentUser && UserStoreRef.getCurrentUser();
    var curId = cur && cur.id;
    var others = storage.otherProfiles;
    if (!Array.isArray(others)) others = [];
    var oi;
    for (oi = 0; oi < others.length; oi++) {
      var op = others[oi] || {};
      if (op.userId && uid != null && String(op.userId) === String(uid)) {
        return { badgesMap: op.badges && typeof op.badges === "object" ? op.badges : {} };
      }
    }
    for (oi = 0; oi < others.length; oi++) {
      var op2 = others[oi] || {};
      if (pun && usernameMatchesSpoofPair(pun, op2.matchUsername, op2.replaceUsername)) {
        return { badgesMap: op2.badges && typeof op2.badges === "object" ? op2.badges : {} };
      }
    }
    if (
      uid != null &&
      curId != null &&
      String(uid) === String(curId) &&
      (!pun ||
        usernameMatchesSpoofPair(pun, storage.matchUsername, storage.replaceUsername)) &&
      normName(storage.matchUsername || "") &&
      (storage.replaceUsername || "").trim()
    ) {
      return { badgesMap: storage.badges && typeof storage.badges === "object" ? storage.badges : {} };
    }
    return null;
  }

  var wrapProxyByUser = new WeakMap();

  function getUsernameSpoofReplace(user) {
    if (!user) return null;
    var pun = normName(user.username || "");
    if (!pun) return null;
    if (normName(storage.matchUsername || "") === pun && (storage.replaceUsername || "").trim()) {
      return (storage.replaceUsername || "").trim();
    }
    var others = storage.otherProfiles;
    if (!Array.isArray(others)) return null;
    for (var gi = 0; gi < others.length; gi++) {
      var op = others[gi] || {};
      if (normName(op.matchUsername || "") === pun && (op.replaceUsername || "").trim()) {
        return (op.replaceUsername || "").trim();
      }
    }
    return null;
  }

  function shouldSpoofUser(user) {
    return getUsernameSpoofReplace(user) != null;
  }

  function shouldWrapUserForProxy(user) {
    if (!user) return false;
    // Date spoofing is now handled by the extractTimestamp patch, so the proxy
    // is only needed for username spoofing.
    return getUsernameSpoofReplace(user) != null;
  }

  function buildUserProxy(user) {
    var prev = wrapProxyByUser.get(user);
    if (prev) return prev;

    var proxy = new Proxy(user, {
      get: function (t, p, recv) {
        if (!getUsernameSpoofReplace(t)) return Reflect.get(t, p, recv);
        var replace = getUsernameSpoofReplace(t);

        if (p === "username") return replace;

        if (p === "tag") {
          var tag = Reflect.get(t, "tag", recv);
          if (typeof tag === "string") {
            var hash = tag.indexOf("#");
            if (hash !== -1) return replace + tag.slice(hash);
          }
        }

        return Reflect.get(t, p, recv);
      },
      ownKeys: function (t) {
        return Reflect.ownKeys(t);
      },
      getOwnPropertyDescriptor: function (t, p) {
        if (!getUsernameSpoofReplace(t)) return Reflect.getOwnPropertyDescriptor(t, p);
        var replace = getUsernameSpoofReplace(t);
        if (p === "username") {
          return {
            configurable: true,
            enumerable: true,
            value: replace
          };
        }
        return Reflect.getOwnPropertyDescriptor(t, p);
      }
    });
    wrapProxyByUser.set(user, proxy);
    return proxy;
  }

  function wrap(user) {
    if (!user) return user;
    if (!shouldWrapUserForProxy(user)) return user;
    return buildUserProxy(user);
  }

  function larpUnpatchAll() {
    for (var ui = 0; ui < unpatches.length; ui++) {
      try {
        unpatches[ui]();
      } catch (_up) {}
    }
    unpatches = [];
    __larpProfileStorePatched = {};
    clearLarpGetUserCache();
    wrapProxyByUser = new WeakMap();
  }

  function patchUsername() {
    try {
      var UserStore = findByStoreName("UserStore");
      UserStoreRef = UserStore || null;
      if (!UserStore || typeof UserStore.getCurrentUser !== "function") return;

      unpatches.push(after("getCurrentUser", UserStore, function (_args, ret) {
        if (__larpInsideUserStoreWrap) return ret;
        __larpInsideUserStoreWrap = true;
        try {
          return wrap(ret);
        } finally {
          __larpInsideUserStoreWrap = false;
        }
      }));
      unpatches.push(after("getUser", UserStore, function (_args, ret) {
        if (__larpInsideUserStoreWrap) return ret;
        __larpInsideUserStoreWrap = true;
        try {
          return wrap(ret);
        } finally {
          __larpInsideUserStoreWrap = false;
        }
      }));
    } catch (e) {
      console.error("[Larp] patchUsername failed", e);
    }
  }

  // Account-creation date spoof.
  // Clean, canonical approach (ported from fake-account-date): patch the single
  // SnowflakeUtils.extractTimestamp method instead of scanning every module.
  // Discord derives the visible "member since" / creation date from this, so
  // overriding it for our own user id is enough — and avoids the heavy findAll
  // scan + Proxy hacks that were crashing the client.
  var DISCORD_EPOCH = 1420070400000;

  function getSpoofTimestampMs() {
    var ms = parseAccountDateIsoMs(storage.spoofAccountDateIso);
    if (ms == null) return null;
    if (ms < DISCORD_EPOCH) return DISCORD_EPOCH;
    return ms;
  }

  function patchSnowflakeConvertersForAccountDate() {
    try {
      if (typeof instead !== "function") return;

      var SnowflakeUtils =
        findByProps("extractTimestamp", "fromTimestamp") ||
        findByProps("extractTimestamp");
      if (!SnowflakeUtils || typeof SnowflakeUtils.extractTimestamp !== "function") {
        return;
      }

      unpatches.push(
        instead("extractTimestamp", SnowflakeUtils, function (args, orig) {
          try {
            var ms = getSpoofTimestampMs();
            if (ms != null) {
              var cur =
                UserStoreRef &&
                UserStoreRef.getCurrentUser &&
                UserStoreRef.getCurrentUser();
              var snowflake = args && args[0];
              if (
                cur &&
                cur.id != null &&
                snowflake != null &&
                String(snowflake) === String(cur.id)
              ) {
                return ms;
              }
            }
          } catch (_e) {}
          return orig.apply(SnowflakeUtils, args);
        })
      );
    } catch (e) {
      console.error("[Larp] patchSnowflakeConvertersForAccountDate failed", e);
    }
  }

  function patchUserProfileRecordMemberSince() {
    try {
      var storeNames = ["UserProfileStore", "UserProfileStoreV2", "GuildMemberProfileStore"];
      var methods = ["getUserProfile", "getProfile", "getMutableUserProfiles", "getMutableUsers"];
      for (var si = 0; si < storeNames.length; si++) {
        var S = findByStoreName(storeNames[si]);
        if (!S) continue;
        for (var mj = 0; mj < methods.length; mj++) {
          var mn = methods[mj];
          var pkey = storeNames[si] + ":" + mn;
          if (__larpProfileStorePatched[pkey]) continue;
          if (typeof S[mn] !== "function") continue;
          __larpProfileStorePatched[pkey] = true;

          unpatches.push(
            after(mn, S, function (args, ret) {
              var ms = parseAccountDateIsoMs(storage.spoofAccountDateIso);
              if (ms == null || ret == null) return ret;
              var a0 = args && args[0];
              var uid =
                a0 != null && typeof a0 === "object"
                  ? a0.id || a0.userId || (a0.user && (a0.user.id || a0.user.userId))
                  : a0;
              if (uid == null) return ret;
              var cur =
                UserStoreRef &&
                UserStoreRef.getCurrentUser &&
                UserStoreRef.getCurrentUser();
              if (!cur || cur.id == null) return ret;
              if (String(uid) !== String(cur.id)) return ret;
              if (typeof ret !== "object") return ret;
              try {
                var d = new Date(ms);
                var merged = Object.assign({}, ret, {
                  createdAt: d,
                  memberSince: d,
                  joinedAt: d,
                  createdTimestamp: ms
                });
                if (ret.user && typeof ret.user === "object") {
                  merged.user = Object.assign({}, ret.user, {
                    createdAt: d,
                    createdTimestamp: ms
                  });
                }
                return merged;
              } catch (_e) {
                return ret;
              }
            })
          );
        }
      }
    } catch (e) {
      console.error("[Larp] patchUserProfileRecordMemberSince failed", e);
    }
  }

  function extractBadgeHookUid(u) {
    if (u == null) return null;
    if (typeof u === "string" || typeof u === "number" || typeof u === "bigint") {
      return u;
    }
    if (typeof u !== "object") return null;
    if (u.userId != null) return u.userId;
    if (u.id != null) return u.id;
    if (u.user && typeof u.user === "object") {
      if (u.user.userId != null) return u.user.userId;
      if (u.user.id != null) return u.user.id;
    }
    if (u.member && u.member.user && typeof u.member.user === "object") {
      if (u.member.user.userId != null) return u.member.user.userId;
      if (u.member.user.id != null) return u.member.user.id;
    }
    return null;
  }

  function resolveProfileUserForBadges(u) {
    if (u == null) return null;
    if (typeof u === "string" || typeof u === "number" || typeof u === "bigint") {
      if (UserStoreRef && typeof UserStoreRef.getUser === "function") {
        try {
          var g0 = cachedGetUser(u);
          if (g0 && typeof g0 === "object") return g0;
        } catch (_e0) {}
      }
      return null;
    }
    if (typeof u !== "object") return null;
    var nests = [
      u,
      u.user,
      u.member && u.member.user,
      u.author,
      u.displayProfile && u.displayProfile.user,
      u.profile && u.profile.user
    ];
    var ni;
    for (ni = 0; ni < nests.length; ni++) {
      var n = nests[ni];
      if (n && typeof n === "object" && (n.username != null || n.globalName != null)) {
        return n;
      }
    }
    var uid = extractBadgeHookUid(u);
    if (uid != null && UserStoreRef && typeof UserStoreRef.getUser === "function") {
      try {
        var gu = cachedGetUser(uid);
        if (gu && typeof gu === "object") return gu;
      } catch (_e1) {}
    }
    return u.user && typeof u.user === "object" ? u.user : u;
  }

  function patchBadges() {
    try {
      var mod = findByName("useBadges", false);
      if (!mod) return;
      var hookKey = typeof mod.default === "function" ? "default" : null;
      if (!hookKey && typeof mod.useBadges === "function") {
        hookKey = "useBadges";
      }
      if (!hookKey) return;

      function badgeHandler(args, ret) {
        if (!ret || !Array.isArray(ret)) return ret;

        function applyNonSpoofLocalFilters(arr) {
          return arr.filter(function (x) {
            if (!x) return true;
            if (String(x.id || "").indexOf("larp-") === 0) return false;
            return !shouldHideNativeBadge(x);
          });
        }

        var u = args && args[0];
        var uid = extractBadgeHookUid(u);
        var profileUser = resolveProfileUserForBadges(u);
        var spoofCtx = findSpoofEntryForBadges(uid, profileUser);
        var badgesMap = spoofCtx && spoofCtx.badgesMap ? spoofCtx.badgesMap : {};
        if (!spoofCtx || !hasAnyBadgesInMap(badgesMap)) {
          return applyNonSpoofLocalFilters(ret);
        }

        var base = ret.filter(function (x) {
          return !x || !x.id || String(x.id).indexOf("larp-") !== 0;
        });

        var nitroPick = getEnabledNitroLarpIdFromMap(badgesMap);
        var boostPick = getEnabledBoostLarpIdFromMap(badgesMap);

        var hasRealNitro = nativeNitroCount(base) > 0;
        var hasRealBoost = nativeBoostCount(base) > 0;
        var stripNativeNitro = nitroPick != null && hasRealNitro;
        var stripNativeBoost = boostPick != null && hasRealBoost;
        var base2 = base;
        if (stripNativeNitro) {
          base2 = base2.filter(function (x) {
            return !isNativeNitroLike(x);
          });
        }
        if (stripNativeBoost) {
          base2 = base2.filter(function (x) {
            return !isGuildBoostBadge(x);
          });
        }
        var base3 = base2.filter(function (x) {
          return !shouldHideNativeBadge(x);
        });

        var nitroPayload = null;
        var boostPayload = null;
        var otherAdditions = [];
        for (var i = 0; i < BADGES.length; i++) {
          var b = BADGES[i];
          if (!badgesMap[b.id]) continue;
          if (NITRO_LARP_SET[b.id] && b.id !== nitroPick) continue;
          if (BOOST_LARP_SET[b.id] && b.id !== boostPick) continue;
          var row = makeBadgePayload(b);
          if (nitroPick != null && b.id === nitroPick) {
            nitroPayload = row;
          } else if (boostPick != null && b.id === boostPick) {
            boostPayload = row;
          } else {
            otherAdditions.push(row);
          }
        }
        var lead = [];
        if (nitroPayload) lead.push(nitroPayload);
        if (boostPayload) lead.push(boostPayload);
        var merged = lead.concat(base3).concat(otherAdditions);
        var annotated = [];
        for (var mj = 0; mj < merged.length; mj++) {
          annotated.push({ row: merged[mj], ord: mj });
        }
        annotated.sort(function (a, b) {
          var ra = plateRank(a.row, nitroPayload, boostPayload);
          var rb = plateRank(b.row, nitroPayload, boostPayload);
          if (ra !== rb) return ra - rb;
          return a.ord - b.ord;
        });
        var sorted = [];
        for (var sj = 0; sj < annotated.length; sj++) {
          sorted.push(annotated[sj].row);
        }
        return sorted;
      }

      unpatches.push(after(hookKey, mod, badgeHandler));
    } catch (e) {
      console.error("[Larp] patchBadges failed", e);
    }
  }

  function patchBadgeIconsViaJsx() {
    try {
      var jsxRuntime = findByProps("jsx", "jsxs");
      if (!jsxRuntime) return;

      function onJsx(args, ret) {
        if (!ret || !ret.props) return ret;
        var Type = args[0];
        if (typeof Type !== "function") return ret;
        var n = Type.displayName || Type.name;
        if (storage.hideNative && storage.hideNative.orbBalance && n && typeof n === "string") {
          if (/orb/i.test(n) && /balance|wallet|currency|amount|credits|ledger|inventory|wallet/i.test(n)) {
            var hideOrbBal = {
              opacity: 0,
              height: 0,
              maxHeight: 0,
              overflow: "hidden",
              margin: 0,
              padding: 0,
              borderWidth: 0
            };
            var st = ret.props.style;
            if (Array.isArray(st)) ret.props.style = st.concat([hideOrbBal]);
            else if (st && typeof st === "object") ret.props.style = [st, hideOrbBal];
            else ret.props.style = hideOrbBal;
            return ret;
          }
        }
        // NOTE: we intentionally do NOT gate on the component displayName
        // (ProfileBadge / RenderedBadge). Different app appearances ("dark",
        // "super dark"/AMOLED, etc.) can render badges through differently
        // named / wrapped components, so we match purely on our own larp id.
        var id = ret.props.id;
        if (typeof id !== "string") return ret;
        var meta = LARP_BADGE_META[id];
        if (!meta) return ret;

        // Force the real artwork and clear any theme tint. Dark / super-dark
        // themes apply a tintColor to badge images, which recolors our
        // full-colour PNG into a single (often invisible) shade. Setting
        // tintColor to null on both the prop and the (flattened) style makes
        // the badge visible regardless of the active appearance.
        ret.props.source = { uri: meta.uri };
        ret.props.tintColor = null;
        if (ret.props.resizeMode == null) ret.props.resizeMode = "contain";
        var clearTint = { tintColor: null, opacity: 1 };
        var bst = ret.props.style;
        if (Array.isArray(bst)) ret.props.style = bst.concat([clearTint]);
        else if (bst && typeof bst === "object") ret.props.style = [bst, clearTint];
        else ret.props.style = clearTint;

        if (String(id).indexOf("larp-") === 0) {
          var innerId = id.slice(5);
          if (NITRO_LARP_SET[innerId] || BOOST_LARP_SET[innerId]) {
            try {
              delete ret.props.link;
              delete ret.props.href;
              delete ret.props.to;
              delete ret.props.route;
              delete ret.props.navigation;
            } catch (_lp) {}
            ret.props.onPress = undefined;
            ret.props.onLongPress = undefined;
            ret.props.onPress = function () {
              openLarpNitroBoostSheet(innerId, meta);
            };
          }
          if (ret.props.description == null || ret.props.description === "") {
            ret.props.description = meta.label;
          }
        }
        return ret;
      }

      unpatches.push(after("jsx", jsxRuntime, onJsx));
      unpatches.push(after("jsxs", jsxRuntime, onJsx));
    } catch (e) {
      console.error("[Larp] patchBadgeIconsViaJsx failed", e);
    }
  }

  function Settings() {
    var s = React.useState(0);
    var force = s[1];

    var C = {
      bg: "#1a1b1e",
      card: "#26282c",
      cardBorder: "#34373c",
      inset: "#1e1f22",
      inputBorder: "#3a3d43",
      line: "#33363b",
      muted: "#9aa0a8",
      faint: "#72767d",
      text: "#f2f3f5",
      accent: "#5865f2",
      accentSoft: "#5865f226",
      success: "#23a55a",
      danger: "#f23f43",
      dangerSoft: "#f23f4322",
      switchOff: "#4a4d54",
      knob: "#ffffff"
    };

    function refresh() {
      clearLarpGetUserCache();
      force(function (n) {
        return n + 1;
      });
      try {
        var us = findByStoreName("UserStore");
        if (us && typeof us.emitChange === "function") {
          us.emitChange();
        }
        var profStores = ["UserProfileStore", "UserProfileStoreV2", "GuildMemberProfileStore"];
        var pi;
        for (pi = 0; pi < profStores.length; pi++) {
          var Ps = findByStoreName(profStores[pi]);
          if (Ps && typeof Ps.emitChange === "function") {
            Ps.emitChange();
          }
        }
      } catch (_) {}
    }

    // ---- reusable bits --------------------------------------------------
    function pill(text, fg, bg) {
      return React.createElement(View, {
        style: {
          backgroundColor: bg, paddingHorizontal: 9, paddingVertical: 3,
          borderRadius: 999, alignSelf: "flex-start"
        }
      }, React.createElement(Text, {
        style: { color: fg, fontSize: 11, fontWeight: "700" }
      }, text));
    }

    function iosSwitch(on) {
      return React.createElement(View, {
        style: {
          width: 46, height: 28, borderRadius: 14,
          backgroundColor: on ? C.accent : C.switchOff,
          padding: 3, flexDirection: "row",
          justifyContent: on ? "flex-end" : "flex-start", alignItems: "center"
        }
      }, React.createElement(View, {
        style: { width: 22, height: 22, borderRadius: 11, backgroundColor: C.knob }
      }));
    }

    function checkDot(on) {
      return React.createElement(View, {
        style: {
          width: 24, height: 24, borderRadius: 12, borderWidth: 2,
          borderColor: on ? C.accent : C.switchOff,
          backgroundColor: on ? C.accent : "transparent",
          alignItems: "center", justifyContent: "center"
        }
      }, on ? React.createElement(Text, {
        style: { color: "#fff", fontSize: 13, fontWeight: "800" }
      }, "✓") : null);
    }

    function sectionCard(title, rightNode, body) {
      return React.createElement(View, { style: { marginBottom: 18 } },
        React.createElement(View, {
          style: { flexDirection: "row", alignItems: "center", marginBottom: 8, paddingHorizontal: 4 }
        },
          React.createElement(Text, {
            style: { color: C.muted, fontSize: 12, fontWeight: "700", letterSpacing: 0.8, flex: 1 }
          }, String(title).toUpperCase()),
          rightNode || null
        ),
        React.createElement(View, {
          style: {
            backgroundColor: C.card, borderRadius: 14,
            borderWidth: 1, borderColor: C.cardBorder, overflow: "hidden"
          }
        }, body)
      );
    }

    function inputField(label, value, onChange, opts) {
      opts = opts || {};
      return React.createElement(View, {
        style: {
          paddingHorizontal: 14, paddingTop: 12,
          paddingBottom: opts.last ? 14 : 12,
          borderTopWidth: opts.first ? 0 : 1, borderTopColor: C.line
        }
      },
        React.createElement(Text, {
          style: { color: C.muted, fontSize: 12, fontWeight: "600", marginBottom: 7 }
        }, label),
        React.createElement(TextInput, {
          style: {
            backgroundColor: C.inset, color: C.text, borderRadius: 10,
            borderWidth: 1, borderColor: C.inputBorder,
            paddingHorizontal: 12, paddingVertical: 10, fontSize: 15
          },
          placeholder: opts.placeholder || label,
          placeholderTextColor: C.faint,
          value: value == null ? "" : String(value),
          autoCorrect: false,
          autoCapitalize: "none",
          onChangeText: onChange
        }),
        opts.hint ? React.createElement(Text, {
          style: { color: C.faint, fontSize: 11, marginTop: 7, lineHeight: 15 }
        }, opts.hint) : null
      );
    }

    function badgeRow(map, b, keyPrefix, first) {
      var on = !!map[b.id];
      return React.createElement(Pressable, {
        key: keyPrefix + b.id,
        onPress: function () {
          map[b.id] = !on;
          refresh();
          try {
            showToast((on ? "Removed " : "Added ") + b.label, getAssetIDByName(on ? "Small" : "Check"));
          } catch (_) {}
        },
        style: {
          flexDirection: "row", alignItems: "center",
          paddingHorizontal: 14, paddingVertical: 11,
          borderTopWidth: first ? 0 : 1, borderTopColor: C.line,
          backgroundColor: on ? C.accentSoft : "transparent",
          borderLeftWidth: 3, borderLeftColor: on ? C.accent : "transparent"
        }
      },
        React.createElement(Text, {
          style: { color: on ? C.text : C.muted, fontSize: 15, flex: 1, fontWeight: on ? "600" : "400" }
        }, b.label),
        checkDot(on)
      );
    }

    function toggleRow(key, label, sub, first) {
      var on = !!storage.hideNative[key];
      return React.createElement(Pressable, {
        key: key,
        onPress: function () {
          storage.hideNative[key] = !on;
          refresh();
        },
        style: {
          flexDirection: "row", alignItems: "center",
          paddingHorizontal: 14, paddingVertical: 12,
          borderTopWidth: first ? 0 : 1, borderTopColor: C.line
        }
      },
        React.createElement(View, { style: { flex: 1, marginRight: 12 } },
          React.createElement(Text, { style: { color: C.text, fontSize: 15 } }, label),
          sub ? React.createElement(Text, {
            style: { color: C.faint, fontSize: 11, marginTop: 2 }
          }, sub) : null
        ),
        iosSwitch(on)
      );
    }

    function primaryButton(label, onPress) {
      return React.createElement(Pressable, {
        onPress: onPress,
        style: {
          backgroundColor: C.accent, borderRadius: 12,
          paddingVertical: 13, alignItems: "center", marginTop: 2
        }
      }, React.createElement(Text, {
        style: { color: "#fff", fontWeight: "700", fontSize: 15 }
      }, label));
    }

    function dangerButton(label, onPress) {
      return React.createElement(Pressable, {
        onPress: onPress,
        style: {
          backgroundColor: C.dangerSoft, borderRadius: 12, borderWidth: 1,
          borderColor: C.danger, paddingVertical: 12, alignItems: "center"
        }
      }, React.createElement(Text, {
        style: { color: C.danger, fontWeight: "700", fontSize: 14 }
      }, label));
    }

    function datePreview(v) {
      var ms = parseAccountDateIsoMs(v);
      if (ms == null) return v && String(v).trim() ? "Invalid date format" : "No date set";
      try {
        return new Date(ms).toLocaleDateString(undefined, {
          year: "numeric", month: "long", day: "numeric"
        });
      } catch (_) {
        return new Date(ms).toISOString().slice(0, 10);
      }
    }

    // ---- counts ---------------------------------------------------------
    var activeBadgeCount = 0;
    for (var _bk in storage.badges) {
      if (storage.badges[_bk]) activeBadgeCount++;
    }
    var activeHideCount = 0;
    var _hideKeys = ["quest", "orb", "nitro", "boost", "orbBalance", "levelLeaf", "legacyUsername"];
    for (var _hi = 0; _hi < _hideKeys.length; _hi++) {
      if (storage.hideNative[_hideKeys[_hi]]) activeHideCount++;
    }

    // ---- header ---------------------------------------------------------
    var header = React.createElement(View, {
      style: {
        backgroundColor: C.card, borderRadius: 16, borderWidth: 1,
        borderColor: C.cardBorder, padding: 16, marginBottom: 20,
        flexDirection: "row", alignItems: "center"
      }
    },
      React.createElement(View, {
        style: {
          width: 44, height: 44, borderRadius: 13, backgroundColor: C.accentSoft,
          alignItems: "center", justifyContent: "center", marginRight: 13
        }
      }, React.createElement(Text, { style: { fontSize: 22 } }, "🛡️")),
      React.createElement(View, { style: { flex: 1 } },
        React.createElement(Text, {
          style: { color: C.text, fontSize: 19, fontWeight: "800" }
        }, "Privacy Settings"),
        React.createElement(Text, {
          style: { color: C.muted, fontSize: 12, marginTop: 3, lineHeight: 16 }
        }, "Client-side only — nothing ever leaves your device.")
      )
    );

    // ---- username -------------------------------------------------------
    var usernameBlock = React.createElement(View, null,
      inputField("Match username (without @)", storage.matchUsername || "", function (v) {
        storage.matchUsername = v; refresh();
      }, { first: true, placeholder: "your_current_handle" }),
      inputField("Display as @handle", storage.replaceUsername || "", function (v) {
        storage.replaceUsername = v; refresh();
      }, { last: true, placeholder: "fake_handle", hint: "Only changes how your handle looks in your own client." })
    );

    // ---- other accounts -------------------------------------------------
    var oth = storage.otherProfiles || [];
    var otherProfilesBlock = React.createElement(View, null,
      oth.length === 0 ? React.createElement(View, {
        style: { paddingHorizontal: 14, paddingVertical: 16, alignItems: "center" }
      }, React.createElement(Text, {
        style: { color: C.faint, fontSize: 13 }
      }, "No extra accounts configured.")) : null,
      oth.map(function (_op, oi) {
        var op = oth[oi];
        if (!op || typeof op !== "object") return null;
        if (typeof op.badges !== "object" || op.badges === null) op.badges = {};

        return React.createElement(View, {
          key: "otherprof-" + oi,
          style: { borderTopWidth: oi > 0 ? 1 : 0, borderTopColor: C.line }
        },
          React.createElement(View, {
            style: {
              flexDirection: "row", alignItems: "center",
              paddingHorizontal: 14, paddingTop: 12, paddingBottom: 4
            }
          },
            React.createElement(Text, {
              style: { color: C.text, fontWeight: "700", fontSize: 14, flex: 1 }
            }, "Account " + (oi + 1)),
            React.createElement(Pressable, {
              onPress: function () {
                storage.otherProfiles.splice(oi, 1);
                refresh();
              },
              style: { paddingHorizontal: 6, paddingVertical: 2 }
            }, React.createElement(Text, {
              style: { color: C.danger, fontWeight: "600", fontSize: 13 }
            }, "Remove"))
          ),
          inputField("User ID (optional)", op.userId || "", function (v) {
            op.userId = v; refresh();
          }, { first: true }),
          inputField("Match username", op.matchUsername || "", function (v) {
            op.matchUsername = v; refresh();
          }),
          inputField("Display as @handle", op.replaceUsername || "", function (v) {
            op.replaceUsername = v; refresh();
          }),
          React.createElement(Text, {
            style: { color: C.muted, fontSize: 11, fontWeight: "700", letterSpacing: 0.5, paddingHorizontal: 14, marginTop: 8, marginBottom: 2 }
          }, "BADGES"),
          BADGES.map(function (b, bi) {
            return badgeRow(op.badges, b, "o" + oi + "-", bi === 0);
          }),
          React.createElement(View, { style: { height: 6 } })
        );
      }),
      React.createElement(View, { style: { padding: 12, borderTopWidth: oth.length ? 1 : 0, borderTopColor: C.line } },
        primaryButton("+ Add account", function () {
          storage.otherProfiles.push({
            userId: "", matchUsername: "", replaceUsername: "", badges: {}
          });
          refresh();
        })
      )
    );

    // ---- member since ---------------------------------------------------
    var memberSinceBlock = React.createElement(View, null,
      inputField("Creation date", storage.spoofAccountDateIso || "", function (v) {
        storage.spoofAccountDateIso = v; refresh();
      }, { first: true, last: true, placeholder: "2015-05-13  or  13/05/2015", hint: "ISO (YYYY-MM-DD) or DD/MM/YYYY. Leave empty to disable." }),
      React.createElement(View, {
        style: {
          flexDirection: "row", alignItems: "center",
          paddingHorizontal: 14, paddingVertical: 12,
          borderTopWidth: 1, borderTopColor: C.line
        }
      },
        React.createElement(Text, { style: { color: C.muted, fontSize: 13, flex: 1 } }, "Preview"),
        React.createElement(Text, {
          style: { color: parseAccountDateIsoMs(storage.spoofAccountDateIso) != null ? C.success : C.faint, fontSize: 13, fontWeight: "600" }
        }, datePreview(storage.spoofAccountDateIso))
      )
    );

    // ---- primary badges -------------------------------------------------
    var primaryBadgesBlock = React.createElement(View, null,
      BADGES.map(function (b, bi) {
        return badgeRow(storage.badges, b, "p-", bi === 0);
      })
    );

    // ---- hide native ----------------------------------------------------
    var hideBlock = React.createElement(View, null,
      toggleRow("quest", "Quest", "Hide \"Completed a Quest\" badge", true),
      toggleRow("orb", "Orb badge", null),
      toggleRow("nitro", "Nitro / tenure", null),
      toggleRow("boost", "Server boost", null),
      toggleRow("orbBalance", "Orb balance row", null),
      toggleRow("levelLeaf", "Level leaf / April Fools", null),
      toggleRow("legacyUsername", "Originally known as", null),
      React.createElement(View, {
        style: { paddingHorizontal: 14, paddingVertical: 12, borderTopWidth: 1, borderTopColor: C.line }
      },
        React.createElement(Text, {
          style: { color: C.muted, fontSize: 12, fontWeight: "600", marginBottom: 7 }
        }, "Hide if badge id contains"),
        React.createElement(TextInput, {
          style: {
            backgroundColor: C.inset, color: C.text, borderRadius: 10,
            borderWidth: 1, borderColor: C.inputBorder,
            paddingHorizontal: 12, paddingVertical: 10, fontSize: 15
          },
          placeholder: "space or comma separated",
          placeholderTextColor: C.faint,
          value: storage.hideNative.idSubstrings || "",
          autoCorrect: false,
          autoCapitalize: "none",
          onChangeText: function (v) {
            storage.hideNative.idSubstrings = v;
            refresh();
          }
        })
      )
    );

    return React.createElement(ScrollView, {
      style: { flex: 1, backgroundColor: C.bg },
      contentContainerStyle: { padding: 16, paddingBottom: 72 }
    },
      header,
      sectionCard("Username", null, usernameBlock),
      sectionCard("Other accounts",
        oth.length ? pill(String(oth.length), C.accent, C.accentSoft) : null,
        otherProfilesBlock),
      sectionCard("Member since",
        parseAccountDateIsoMs(storage.spoofAccountDateIso) != null ? pill("ON", C.success, "#23a55a22") : null,
        memberSinceBlock),
      sectionCard("Badges",
        activeBadgeCount ? pill(String(activeBadgeCount) + " active", C.accent, C.accentSoft) : null,
        primaryBadgesBlock),
      sectionCard("Hide native badges",
        activeHideCount ? pill(String(activeHideCount) + " on", C.accent, C.accentSoft) : null,
        hideBlock),
      React.createElement(View, { style: { marginTop: 4 } },
        dangerButton("Clear all spoof badges", function () {
          storage.badges = {};
          refresh();
          try {
            showToast("Cleared", getAssetIDByName("trash"));
          } catch (_) {}
        })
      )
    );
  }

  return {
    onLoad: function () {
      larpUnpatchAll();
      try {
        warmLarpIconAssetCache();
      } catch (_wm) {}
      patchUsername();
      patchSnowflakeConvertersForAccountDate();
      patchBadges();
      patchBadgeIconsViaJsx();
    },
    onUnload: function () {
      larpUnpatchAll();
    },
    settings: Settings
  };
}
