var e = require("../../../../@babel/runtime/helpers/typeof");
var t, r = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  o = require("../../../flightcommon/tq/tq"),
  n = require("config"),
  i = require("api"),
  a = (t = i) && t.__esModule ? t : {
    default: t
  },
  c = require("trace"),
  l = [],
  m = function(e) {
    return !e.recommendForSearchTime || !e.recommendInvalidTime || (new Date).getTime() > e.recommendForSearchTime + 3600 * e.recommendInvalidTime * 1e3
  };
module.exports = {
  ifPreload: function(e, t) {
    var r = getApp().iflightGlobalData;
    l.length && (l.map((function(e) {
      e.__request ? e.__request.abort && e.__request.abort() : e.__hasAbort = !0
    })), l = []);
    var i = {};
    i = 1 == +e.multi || 2 == s ? a.default._setToken({
      keys: ["ifSwitch"]
    }) : a.default._setToken({
      search: e,
      keys: ["ifSwitch", "tel400", "search", "theme"]
    });
    var c = wx.tcUtil.get(wx.tcfw.getStorageSync("commonLocationCache"), "data", {}),
      u = {
        lon: wx.tcUtil.get(c, "longitude", null),
        lat: wx.tcUtil.get(c, "latitude", null),
        locType: wx.tcUtil.get(c, "locType", null)
      };
    i.ext = u, i.contextId = a.default.ifGetSessionId(), m(r) && (i.recommend = !0, r.recommendForSearch = "", r.thunderForSearch = "", r.thunderUserTags = "", r.preloadImg = null);
    var d = {
        __hasAbort: !1,
        url: n.apiConfig.tsPreload,
        data: i,
        noMonitor: !1,
        header: n.requestHeader,
        projectId: 2,
        timeout: 8e3,
        method: "POST",
        enableQuicTest: !0,
        canDomainDemotion: !1,
        success: function(e) {
          var o = wx.tcUtil.get(e, "data", {}),
            n = wx.tcUtil.get(o, "data", {});
          if (200 === o.code) {
            r.ifSwitch = n.ifSwitch, r.ifABTest = n.abTest;
            var i = n.ifSwitch,
              a = i.openPreload,
              c = void 0 !== a && a,
              l = i.recommendHours,
              m = void 0 === l ? 6 : l;
            r.preloadList = c ? wx.tcUtil.get(n, "search.res", []).slice(0, 6) : [], (n.recommend || n.thunder) && (r.recommendForSearch = n.recommend, r.thunderForSearch = n.thunder, r.thunderUserTags = n.thunderUserTags || "", r.recommendForSearchTime = (new Date).getTime(), r.recommendInvalidTime = m), r.bk1BannerName = wx.tcUtil.get(n, "theme.bk1BannerName", ""), r.ifTheme = wx.tcUtil.get(n, "theme.theme", "default"), "function" == typeof t && t()
          }
        },
        fail: function() {
          r.preloadList = [], r.ifSwitch = null, r.ifABTest = null, r.bk1BannerName = null, r.ifTheme = null
        }
      },
      s = e.tt,
      h = e.dt,
      f = e.cabin;
    r.preParams = {
      tt: s,
      dt: h,
      cabin: f
    }, (0, o.request)(d), l.push(d)
  },
  ifAppHide: function(e) {
    try {
      var t = getCurrentPages(),
        o = c.pageUrlList[t[t.length - 1].route] || "other",
        n = "" == wx.tcUtil.get(t[t.length - 1], "__displayReporter.query.tt", "") ? wx.tcUtil.get(wx.tcfw.getStorageSync("iflightBook1OptionsParams"), "tt", "") : wx.tcUtil.get(t[t.length - 1], "__displayReporter.query.tt", ""),
        i = 0,
        a = !0,
        l = "onAppHide";
      "object" === (void 0 === e ? "undefined" : r(e)) && (a = !1, l = l + "_" + (i = e && e.targetAction || i)), (0, c.repBaseEvent)({
        tt: n,
        pageCode: o,
        actionCode: a ? "onAppShow" : l
      })
    } catch (e) {}
  }
};