var e = require("../../../../@babel/runtime/helpers/typeof");
var t, a = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  r = require("./state"),
  o = (t = r) && t.__esModule ? t : {
    default: t
  },
  n = require("./commonscript"),
  i = function(e, t) {
    if (t) {
      var r = e.split("?"),
        o = [];
      for (var n in t) {
        var i = t[n];
        "object" == (void 0 === i ? "undefined" : a(i)) && (i = JSON.stringify(i)), o.push(n + "=" + i)
      }
      return r && r.length > 1 && o.push(r[1]), r[0] + "?" + o.join("&")
    }
    return e
  },
  u = {
    buildUrl: i,
    switchHome: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      getApp().globalData.homeOptions = e, getApp().globalData.hometab = e.tab, wx.switchTab({
        url: "/page/home/index/index"
      })
    },
    switchCareHome: function() {
      return (0, n.toCareHome)()
    },
    showPage: function(e, t) {
      wx.navigateTo({
        url: i(e, t)
      })
    },
    replacePage: function(e, t) {
      wx.redirectTo({
        url: i(e, t)
      })
    },
    jumpH5Page: function(e, t) {
      wx.navigateTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(i(e, t))
      })
    },
    jumpH5PageAuth: function(e) {
      var t = {
        url: i("/page/home/webview/webview", {
          needwrap: e.auth ? 1 : 0,
          src: encodeURIComponent(i(e.url, e.requestParam)),
          hideShare: e.showShare ? 0 : 1
        })
      };
      "redirect" == e.jumpType ? wx.redirectTo(t) : wx.navigateTo(t)
    },
    backPrePage: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
      wx.navigateBack({
        delta: e
      })
    },
    backToPage: function(e, t, a) {
      t && this.setPageParamsHistory(e, t);
      var r = function(e) {
        var t = 0,
          a = getCurrentPages();
        if (a && a.length)
          for (var r = 0, o = a.length - 1; o > r; r++) {
            var n = a[r];
            if (wx.tcUtil.get(n, "data.pageName") === e) {
              t = o - r;
              break
            }
          }
        return t
      }(e);
      r > 0 ? wx.navigateBack({
        delta: r
      }) : a ? this.switchCareHome() : this.switchHome({
        tab: 1
      })
    },
    setPageParamsHistory: function(e, t) {
      o.default.pageBackParms[e] = function(e) {
        var t = void 0;
        if ("object" == (void 0 === e ? "undefined" : a(e))) t = e;
        else if ("string" == typeof e && e.length > 0) {
          t = {};
          for (var r = e.split("&"), o = 0, n = r.length; n > o; o++) {
            var i = r[o].split("=");
            t[i[0]] = i[1]
          }
        }
        return t
      }(t)
    },
    getPageParamsHistory: function(e) {
      return o.default.pageBackParms[e]
    },
    resetPageState: function() {
      o.default.pageBackParms = {}
    }
  };
module.exports = u;