function e() {
  console.error("dadian、tjmvt" + re)
}

function o() {
  console.error("getAB、AB、getABTesting" + re);
  var e = require("../../../../util/userInfo").getAbTesting;
  return e.apply(void 0, arguments)
}
var t = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0, wx.trace && wx.trace.ev("hotelfw-common-methods-init");
var i = require("../location/index.js"),
  n = i.homeInit,
  a = i.getLocation,
  r = i.getLocationPoi,
  c = i.getLocationInfo,
  s = i.getLocationPermission,
  g = i.checkLocationPermission,
  m = i.$setCommonCache,
  l = i.getPoiCache,
  u = i.getCommonCache,
  h = i.clearAllPoiCache,
  p = i.startRealtimeLocation,
  f = i.stopRealtimeLocation,
  d = i.getRealtimeLocationInfo,
  v = i.getRealtimeLocationLog,
  L = i.clearRealtimeLocationLog,
  y = i.getLocationStatus,
  C = require("../common/xlog"),
  w = C.xlog,
  _ = C.batchXlog,
  A = C.getXEnd,
  P = C.setXEnd,
  q = C.getXStart,
  $ = C.setXStart,
  j = C.flushXlogQueue,
  I = require("../common/traceBee.js"),
  S = I.traceBee,
  T = I.getTraceBeeData,
  x = I.clearTraceBeeData,
  R = require("../common/userViewCity.js"),
  X = R.getUserViewCity,
  B = R.setUserViewCity,
  k = R.removeUserViewCity,
  D = require("../../../hotel/config/common/xapiEnv.js"),
  E = D.getSocketDomain,
  b = D.getXapiEnv,
  V = require("../common/image.js"),
  z = V.onImageError,
  U = V.replaceImageSize,
  M = require("../common/cookies.js").statCookiesMethods,
  F = require("../common/appfrom.js"),
  H = F.getAppfrom,
  Q = F.setAppfrom,
  G = require("../common/ubt.js"),
  J = require("../common/getHTML"),
  K = require("../common/getScene.js"),
  N = require("../common/canIProcess.js"),
  O = require("../common/getShareLink.js"),
  W = require("../common/handleCaptureCatch.js"),
  Y = require("../tools/service/motionFactory.js").motionFactory,
  Z = require("../common/regionType"),
  ee = Z.getRegionType,
  oe = Z.setRegionType,
  te = require("../common/privacy-authorization.js"),
  ie = te.$getPrivacyAuthorization,
  ne = te.$showPrivacyAuthorization,
  ae = function(e, o) {
    for (var t = [], i = 2; i < arguments.length; i++) t[i - 2] = arguments[i];
    return "string" != typeof e ? void console.log.apply(console, [e].concat(t)) : void(__wxConfig && "devtools" === __wxConfig.platform ? console.log.apply(console, ["%c" + e, "color: " + o + "; font-weight: bold;"].concat(t)) : console.log.apply(console, [e].concat(t)))
  },
  re = " 已弃用，请用新方法",
  ce = Symbol("lockmap");
exports.getCommonMethods = function() {
  return t({
    getPVID: function() {
      return this.__pvid__
    },
    getXEnd: A,
    setXEnd: P,
    getXStart: q,
    setXStart: $,
    getAppfrom: H,
    setAppfrom: Q,
    getXapiEnv: b,
    getRegionType: ee,
    setRegionType: oe,
    getSocketDomain: E,
    ubt: G,
    tjmvt: e,
    dadian: e,
    xlog: w,
    batchXlog: _,
    flushXlogQueue: j,
    AB: o,
    getAB: o,
    getABTesting: o,
    getHTML: J,
    getScene: K,
    canIProcess: N,
    getShareLink: O,
    onImageError: z,
    replaceImageSize: U,
    handleCaptureCatch: W,
    $getUserViewCity: X,
    $setUserViewCity: B,
    $removeUserViewCity: k,
    traceBee: S,
    getTraceBeeData: T,
    clearTraceBeeData: x,
    motionFactory: Y,
    canIusePageContainer: function() {
      return this.$utils.isSdkPass("2.16.0")
    },
    $devlog: function(e) {
      for (var o = [], t = 1; t < arguments.length; t++) o[t - 1] = arguments[t];
      ae.apply(void 0, [e, "#13c26b"].concat(o))
    },
    $errlog: function(e) {
      for (var o = [], t = 1; t < arguments.length; t++) o[t - 1] = arguments[t];
      ae.apply(void 0, [e, "#ff4d4f"].concat(o))
    },
    $isAlive: function() {
      return "shadowInstance" === this.type || "detached" !== this.__status__ && "onUnload" !== this.__status__
    },
    $checkMethodLock: function(e, o) {
      var t = this;
      void 0 === o && (o = 1e3);
      var i = this[ce] || {};
      return this[ce] = i, 0 === o ? void(i[e] && (clearTimeout(i[e]), delete i[e])) : !!i[e] || void(i[e] = setTimeout((function() {
        t.$isAlive() && delete i[e]
      }), o))
    },
    $getPrivacyAuthorization: ie,
    $showPrivacyAuthorization: ne
  }, M, {
    homeInit: n,
    getLocation: a,
    getPoiCache: l,
    $getDistance: function(e, o, t, i) {
      return this.$utils.getDistance(e, o, t, i)
    },
    getCommonCache: u,
    getLocationPoi: r,
    getLocationInfo: c,
    $setCommonCache: m,
    clearAllPoiCache: h,
    startRealtimeLocation: p,
    stopRealtimeLocation: f,
    getRealtimeLocationInfo: d,
    clearRealtimeLocationLog: L,
    getLocationPermission: s,
    checkLocationPermission: g,
    getRealtimeLocationLog: v,
    getLocationStatus: y
  })
}, wx.trace && wx.trace.ev("hotelfw-common-methods-inited");