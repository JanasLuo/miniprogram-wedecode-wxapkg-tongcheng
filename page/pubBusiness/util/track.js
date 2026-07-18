function e(e, t, r) {
  var o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
  if (!e) return console.warn("category is required");
  if (!r) return console.warn("label is required");
  var a = (0, c.getStorageSync)("journey_trackids") || {},
    s = a.outid,
    v = a.prmid,
    u = a.qdid,
    g = a.modid,
    l = a.refid,
    p = (0, c.getStorageSync)("LbsCity") || {},
    f = (0, c.getStorageSync)("selectCity") || {},
    m = Object.assign({}, o || {}, {
      platform: "wx_小程序",
      version: "3.0",
      outid: s,
      prmid: v,
      qdid: u,
      modid: g,
      refid: l,
      truelocation: p.cname || "",
      locationcity: f.cname || ""
    }),
    b = wx.tcUtil.getPage() || wx.getLaunchOptionsSync() || {},
    y = "/" + (b.route || b.path);
  n.default.ev(y, 193, r, m, e, t);
  var x = JSON.stringify(i({}, o));
  "click" === t && (0, d.dot)({
    level: "track",
    category: "用户轨迹",
    module: r,
    name: e,
    content: x
  })
}

function t() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    o = arguments[1],
    i = t.observer,
    a = void 0 === i ? {} : i,
    n = t.category,
    c = t.action,
    d = t.label,
    s = t.value,
    v = function(t) {
      a.cb ? a.cb(t) : e(n, c, d, s)
    };
  return r(Object.assign({}, a, {
    cb: v
  }), o)
}

function r() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = arguments[1],
    r = e.dom,
    o = e.ratio,
    i = void 0 === o ? 0 : o,
    a = e.relativeTo,
    n = e.cb,
    c = void 0 === n ? function() {} : n,
    d = e.once,
    s = void 0 === d || d,
    v = e.margins,
    u = void 0 === v ? {} : v,
    g = t && t.createIntersectionObserver && t.createIntersectionObserver({
      thresholds: [i],
      nativeMode: !0
    });
  return g ? r ? ((g = a ? g.relativeTo(a, u) : g.relativeToViewport(u)).observe(r, (function(e) {
    e.intersectionRatio >= 0 && c(e), s && g.disconnect()
  })), g) : console.error("观测目标为必传!") : console.error("not support IntersectionObserver")
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.track = exports.tcTrackEvent = exports.setTrackids = exports.observeIntersection = void 0;
var o, i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var o in r) Object.prototype.hasOwnProperty.call(r, o) && (e[o] = r[o])
    }
    return e
  },
  a = require("../../../util/common"),
  n = (o = a) && o.__esModule ? o : {
    default: o
  },
  c = require("./storage"),
  d = require("./wrapConfig"),
  s = [{
    path: "page/pubBusiness/views/home/home",
    trackPageName: "cvg2021_xdj_度假_首页"
  }, {
    path: "page/pubBusiness/views/travel/travel",
    trackPageName: "cvg2021_xdj_度假_去旅行频道"
  }];
exports.observeIntersection = r, exports.setTrackids = function(e) {
  var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
    r = new Date((new Date).toLocaleDateString()).getTime() + 864e5,
    o = r - parseInt((new Date).getTime()),
    i = e.outid,
    a = e.prmid,
    n = e.qdid,
    d = e.modid,
    s = (0, c.getStorageSync)("journey_trackids") || {},
    v = s.outid,
    u = s.prmid,
    g = s.qdid,
    l = s.modid,
    p = i || v || "o000",
    f = a || u || "p000",
    m = n || g || "q000",
    b = d || l || "m000",
    y = e.wxrefid || e.refid || getApp().globalData.wxrefid || "";
  (0, c.setStorageSync)("journey_trackids", {
    outid: p,
    prmid: f,
    qdid: m,
    modid: b,
    refid: y
  }, o);
  var x = JSON.stringify({
    refid: y,
    outid: p,
    prmid: f,
    qdid: m,
    modid: b
  });
  if (t) {
    var h = wx.tcUtil.getPage();
    h.setData({
      outid: p,
      prmid: f,
      qdid: m,
      modid: b,
      extendStr: x
    })
  }
}, exports.tcTrackEvent = e, exports.track = function() {
  var r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    o = arguments[1],
    i = r.category,
    a = r.action,
    n = void 0 === a ? "click" : a,
    c = r.label,
    d = r.value,
    v = r.observer;
  if (!i) {
    var u = wx.tcUtil.getPage() || wx.getLaunchOptionsSync() || {},
      g = u.route || u.path,
      l = s.find((function(e) {
        return e.path === g
      }));
    i = l && l.trackPageName || ""
  }
  return v ? (r.category = i, t(r, o)) : void e(i, n, c, d)
};