var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.initPageParams = void 0;
var r;
exports.initPageParams = (r = function(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function o(i, a) {
        try {
          var n = t[i](a),
            s = n.value
        } catch (e) {
          return void r(e)
        }
        return n.done ? void e(s) : Promise.resolve(s).then((function(e) {
          o("next", e)
        }), (function(e) {
          o("throw", e)
        }))
      }("next")
    }))
  }
}(e().mark((function t(r, o) {
  var n, s, c, d, l, u, p, h, y, f, v, m, g, w, I, b, S, k;
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        n = r.businessType, s = r.fromPage, c = r.cityId, d = r.cityName, l = r.keyword, u = r.keyWords, p = r.noTab, h = r.oldList, y = null, f = null;
        try {
          r.hotSearchWord && "string" == typeof r.hotSearchWord && (v = decodeURIComponent(r.hotSearchWord)) && (y = JSON.parse(v)), r.oldHotSearchWord && "string" == typeof r.oldHotSearchWord && (m = decodeURIComponent(r.oldHotSearchWord)) && (f = JSON.parse(m))
        } catch (e) {
          console.error(e)
        }
        return o.setPageParams({
          cityId: c,
          cityName: d,
          businessType: n || 1,
          fromPage: s,
          keyword: l || u || "",
          noTab: "1" === p,
          hotSearchWord: y,
          oldHotSearchWord: f,
          isOldList: "1" === h
        }), e.next = 7, i.default.getCacheUserInfo();
      case 7:
        return g = e.sent, w = g.unionId, I = g.openId, b = g.memberId, S = g.sectoken, o.setUser({
          unionId: w,
          openId: I,
          memberId: b,
          sectoken: S
        }), e.next = 15, (0, a.getLocationInfo)();
      case 15:
        k = e.sent, o.setLocationInfo({
          pageInited: !0,
          locationInfo: k
        });
      case 17:
      case "end":
        return e.stop()
    }
  }), t, this)
}))), function(e, t) {
  return r.apply(this, arguments)
});
exports.useNavigateToResource = function(e) {
  var t = e.type,
    r = e.title,
    i = e.areaId,
    a = void 0 === i ? 0 : i,
    s = e.resourceId,
    c = void 0 === s ? "" : s,
    d = e.tab,
    l = void 0 === d ? 1 : d,
    u = e.ch,
    p = void 0 === u ? "" : u,
    h = e.url;
  if (r && this.searchStore.setHistoryItem(e, this.searchStore.keyword), h) o.default.go({
    url: h
  });
  else {
    var y = o.default.getNewCh(p);
    switch (e.ch = y, t) {
      case "list":
      case "dayTripList":
        n.call(this, e);
        break;
      case "detail":
        o.default.go({
          url: "/page/top/pages/scenery/detail/detail?sid=" + c + "&ch=" + y + "&fromRoute=list&fromListV2=1"
        });
        break;
      case "dayTripDetail":
        o.default.go({
          url: "/page/scenery/localactivity/detail/detail?productCode=" + c + "&ch=" + y
        });
        break;
      case "wifiPhoneList":
        var f = "https://wx.17u.cn/toolactivity/netTool/list?areaId=" + a + "&tabIndex=" + l + "&ch=" + y;
        o.default.go({
          url: "/page/home/webview/webview?src=" + encodeURIComponent(f)
        });
        break;
      case "wifiPhoneDetail":
        var v = "https://wx.17u.cn/toolactivity/netTool/detail?productCode=" + c + "&ch=" + y;
        o.default.go({
          url: "/page/home/webview/webview?src=" + encodeURIComponent(v)
        })
    }
  }
};
var o = t(require("../../../utils/navigation")),
  i = t(require("../../../utils/User")),
  a = require("../../../utils/location"),
  n = (require("../../../../../util/userInfo"), function(e) {
    var t = this.searchStore,
      r = t.fromPage,
      i = t.businessType,
      a = t.noTab,
      n = e.type,
      s = e.cityId,
      c = void 0 === s ? 0 : s,
      d = e.cityName,
      l = void 0 === d ? "" : d,
      u = e.keyword,
      p = void 0 === u ? "" : u,
      h = e.ch,
      y = void 0 === h ? "" : h,
      f = e.pureKeyword,
      v = {
        cityId: String(c),
        cityName: l,
        keyword: p,
        ch: y,
        fromCityList: "1"
      };
    if ("list" === r && (!this.searchStore.isOldList || "list" === n) && (f || !a || 2 === i && "dayTripList" === n || 2 !== i && "list" === n)) {
      var m = this.getOpenerEventChannel();
      return m && m.emit && m.emit("resetListState", e), void o.default.back({
        delta: 1
      })
    }
    if ("dayTripList" !== n) o.default.go({
      url: "/page/top/pages/scenery/list/list",
      params: v
    });
    else {
      var g = "https://wx.17u.cn/localactivity/daytrip/list?cityId=" + c + "&cityName=" + l + "&keyword=" + p + "&ch=" + y;
      o.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(g)
      })
    }
  });