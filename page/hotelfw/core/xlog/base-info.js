function e(e, t) {
  return l.has(t) || l.set(t, e.getScene(!0)), u[t] && clearTimeout(u[t]), u[t] = setTimeout((function() {
    l.delete(t), delete u[t]
  }), 3e5), l.get(t)
}

function t() {
  var e = wx.elong_api,
    t = +e.getEStorage("_x-count") || 0;
  return e.setEStorage("_x-count", t + 1), t
}

function o() {
  var e = getCurrentPages()[0],
    t = ["", ""];
  if (e && "page/home/index/index" === e.is) {
    var o = e.data || {};
    t[0] = o.active || "", t[1] = o.hotelActive || ""
  }
  return t
}

function n(e) {
  void 0 === e && (e = !1);
  var t = {
      latitude: "key_latitude",
      longitude: "key_longitude",
      speed: "int_speed",
      accuracy: "int_accuracy",
      altitude: "int_altitude",
      cityId: "key_cityid",
      cityName: "key_cityname",
      cityIdOther: "key_cityIdOther",
      nation: "key_nation",
      province: "key_province",
      district: "key_district",
      street: "key_street",
      streetNumber: "key_streetNumber",
      address: "key_address",
      brand: "key_map_brand",
      countryCode: "key_countryCode"
    },
    o = wx.tn.getShadowInstance().getCommonCache("gcj02", "xlog createXlogData"),
    n = {};
  if (o) {
    if (!0 !== e) return o;
    Object.keys(t).forEach((function(e) {
      var r = o[e];
      r && (n[t[e]] = r)
    }))
  }
  return n
}
require("../../../../@babel/runtime/helpers/Arrayincludes");
var r = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0;
var a = require("../../../hotel/config/common/deviceAndDisasterDowngrade.js"),
  i = require("../../../hotel/config/common/ai-preload.js"),
  s = require("../common/cold-boot.js"),
  c = require("../common/intlinfo.js"),
  g = require("../common/getEnterOpts"),
  _ = require("../../../../fw/lib/apis/request"),
  d = require("../../../hotel/config/common/version.js");
exports.getPageInfo = function(t) {
  var o, n = wx.tn.getShadowInstance(),
    r = n.$utils,
    a = n.getXStart() || Date.now(),
    i = n.getXEnd() || Date.now(),
    s = getCurrentPages() || [],
    c = s.length,
    g = s.pop() || n,
    _ = g;
  t && t.isNewFw && "shadowInstance" !== t.type && (_ = t, o = t.getCurrentPage()), o || (o = g);
  var d = _.$route || o.$route || {},
    l = _.$referer || o.$referer || {},
    u = {
      pt: d.name || o.route || o.is,
      pvid: d.pvid,
      page_url: d.path || o.route || o.is,
      key_router_method: d.method || "",
      par: r.jsonStringify(o.options || {}),
      key_renderer: _.renderer || "webview",
      key_component_path: _.is || "",
      key_xid: "status:" + _.__status__,
      int_page_length: c,
      rf: l.path || "",
      key_rfPt: l.name || "",
      key_rf_pvid: l.pvid || "",
      p80: a,
      p97: i - a,
      xcx_scene: n.getScene(),
      key_xcxscene: e(n, d.pvid || "default")
    };
  if ("hotel-sky-detail" === d.name) {
    var y = (_ || {}).$store || (o || {}).$store || {},
      p = (o || {}).options || {};
    u.hotelName = y.hotelName || p.hotelName || ""
  }
  return u
}, exports.aliasPt = function(e) {
  var t = {
    "page/home/index/index": "xcx-home"
  };
  if (e && t[e]) return t[e];
  if (e && e.includes("page/")) {
    var o = wx.tn.findRouteConfig(e);
    if (o && o.name) return o.name
  }
  return e
};
var l = new Map,
  u = {};
exports.getNetData = function() {
  var e = wx.tn.getShadowInstance(),
    t = e.$basicState,
    o = e.$api;
  return {
    int_signalStrength: t.signalStrength || 0,
    boolean_hasSystemProxy: o.getCache("__hasSystemProxy__"),
    boolean_weakNet: t.isWeakNetwork || !1
  }
}, exports.getCommonData = function() {
  var e = wx.tn.getShadowInstance(),
    n = e.$utils,
    c = e.$api,
    l = e.$basicState,
    u = "elCardNoBindTime";
  if (!c.getCache(u)) {
    var y = c.getStorageSync(u);
    y && c.setCache(u, y)
  }
  var p = o();
  return r({
    count: t(),
    key_viewcity: e.$getUserViewCity(),
    boolean_screenRecordingState: l.screenRecording || !1,
    key_home_tab_actived: p[0],
    key_home_tab2_actived: p[1],
    date_regtime: c.getCache(u) || "1970-01-01 00:00:00.000",
    int_service_sending_num: _.getRequestCount(),
    int_service_wait_num: 0,
    key_downgrade2h5: "" + +a.getDowngradeStatusAsync(0) + +a.getDowngradeStatusAsync(1),
    key_ABTest: i.getAbGroup("DetailToBooking"),
    key_gid: n.get(getApp(), "globalData.com_openGId", ""),
    bool_cold: s.coldBootFlag("get"),
    walletEntry: ["", "tcqb_xcxh5", "elqb_xcxh5"][l.wallet || 0] || "",
    xcxAPPVersion: d.APPVersion,
    xcxPubAPPVersion: d.pubAppVersion,
    key_env: n.get(__wxConfig, "envVersion"),
    nt: l.networkType || "unknown",
    app_id: "wxqbh5",
    ch: "xcx",
    cardno: c.getEStorage("cardno") || c.getStorageByMultiKeys(["elong.elCardNo", "elCardNo"]) || "192928",
    cid: c.getCookie("H5CookieId") || "",
    key_header_deviceid: c.getCookie("H5CookieId") || "",
    key_appfrom: e.getAppfrom(),
    key_socketVer: c.getCache("socketVersion"),
    key_xcxLifeTimeId: c.getCookie("xcxLifeTimeId") || "",
    key_business_scene: c.getCookie("businessscene") || ""
  }, g.getEnterOpts(), function() {
    var e = (wx.elong_api.getCache("wifiInfo") || {}).wifi,
      t = void 0 === e ? {} : e,
      o = t.SSID,
      n = void 0 === o ? "" : o,
      r = t.BSSID;
    return {
      wifi_SSID: n,
      wifi_BSSID: void 0 === r ? "" : r
    }
  }())
}, exports.getHomeTabActived = o, exports.getXlogLocationInfo = n, exports.getXlogExtObject = function(e) {
  var t = wx.tn.getShadowInstance(),
    o = t.$api,
    a = t.$basicState,
    i = t.systemInfo;
  o.getBatteryInfo && o.getBatteryInfo({
    success: function(e) {
      o.setCache("__betteryInfo__", e)
    }
  });
  var s, g, _ = (o.getCache("__startBatteryLevel__") || {}).level,
    d = o.getCache("__betteryInfo__") || {},
    l = d.level,
    u = d.isCharging,
    y = d.isLowPowerModeEnabled;
  if ("page" === e.type) s = e.__xlogExt__;
  else if ("component" === e.type && e.isNewFw) {
    s = (e.getCurrentPage() || {}).__xlogExt__, g = e.__xlogExt__
  } else {
    s = (wx.tn.lastPage || {}).__xlogExt__
  }
  return r({}, s || {}, g || {}, {
    poiInfo: n(),
    routeCount: o.getCache("__routeCount__") || 1,
    prevColdBootTime: (o.getEStorage("__coldBootTime__") || [+new Date, +new Date])[1],
    oldWeakNetworkFlag: a.isWeakNetwork || !1,
    systemInfo: i
  }, c.getIntlInfo(), {
    localIPAddress: o.getCache("__localIP__") || "unknown",
    startBatteryLevel: _ || -1,
    batteryLevel: l || -1,
    isCharging: u || !1,
    boolean_lowPowerModeEnabled: y || !1,
    batteryUse: (_ || -1) - (l || -1)
  })
};
var y = null;
exports.getSystemData = function() {
  if (y) return y;
  var e = wx.tn.getShadowInstance(),
    t = {},
    o = wx.getAppAuthorizeSetting ? wx.getAppAuthorizeSetting() : {},
    n = wx.getSystemSetting ? wx.getSystemSetting() : {},
    a = Object.assign({}, e.systemInfo, o, n),
    i = ["model"];
  return ["brand", "model", "pixelRatio", "screenWidth", "screenHeight", "windowWidth", "windowHeight", "statusBarHeight", "language", "version", "system", "platform", "fontSizeSetting", "SDKVersion", "locationAuthorized", "bluetoothEnabled", "locationEnabled", "wifiEnabled"].forEach((function(e) {
    void 0 !== a[e] && (t[e] = i.indexOf(e) > -1 ? encodeURIComponent(a[e]) : a[e])
  })), y = r({}, t, {
    platform: t.platform || __wxConfig.platform || "unknown",
    int_benchmarkLevel: -1,
    int_modelLevel: 0,
    bool_locationReducedAccuracy: a.locationReducedAccuracy || !1,
    key_host: a.host || ""
  }), wx.getDeviceBenchmarkInfo && wx.getDeviceBenchmarkInfo({
    success: function(e) {
      y.int_benchmarkLevel = e.benchmarkLevel || -1, y.int_modelLevel = e.modelLevel || 0
    }
  }), y
};