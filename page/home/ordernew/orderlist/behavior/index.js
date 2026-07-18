var e = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../../../@babel/runtime/helpers/typeof"),
  t = require("../util/allIndentApi.js"),
  r = require("../util/mineIndentApi.js"),
  o = require("../util/util.js"),
  a = "../../../../../util/",
  i = require("".concat(a, "common.js")),
  c = require("".concat(a, "util")),
  s = require("".concat(a, "userInfo")),
  l = getApp();
module.exports = Behavior({
  behaviors: [],
  data: {
    systemInfo: ""
  },
  methods: {
    classifyCaller: function(e) {
      return "allIndent" === e ? {
        api: t.allIndentApi,
        miniAppVer: t.allIndentVer
      } : {
        api: r.mineIndentApi,
        miniAppVer: r.mineIndentVer
      }
    },
    parseQueryString: function(e) {
      var n = /([^&=]+)=([\w\W]*?)(&|$|#)/g,
        t = {};
      if (e)
        for (var r; null != (r = n.exec(e));) t[r[1]] = r[2];
      return t
    },
    shallowClone: function(e) {
      var t = Array.isArray(e) ? [] : {};
      if (e && "object" == n(e)) {
        for (var r in e) e.hasOwnProperty(r) && (e[r] && "object" == n(e[r]) ? t[r] = this.shallowClone(e[r]) : t[r] = e[r]);
        return t
      }
    },
    stopPierce: function() {
      return !1
    },
    multiarr: function(e) {
      for (var n = 1, t = 0; t < e.length; t++) e[t] instanceof Array && (n++, e = e[t], this.multiarr(e));
      return n
    },
    openUrl: function(e) {
      var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      (0, o.openUrl)(e, n)
    },
    openHistory: function(e) {
      if (/^\/page\//gi.test(e)) this.openUrl(e);
      else {
        var n = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https://wx.17u.cn/flight/getopenid.html?url=".concat(encodeURIComponent(e), "&showwxpaytitle=1&response_type=code&scope=snsapi_base&state=123&connect_redirect=1#wechat_redirect");
        this.openUrl(n)
      }
    },
    showModal: function(e, n, t, r, o) {
      wx.showModal({
        title: e,
        cancelText: t,
        cancelColor: "#333333",
        confirmText: r,
        confirmColor: "#18b861",
        content: n,
        success: function(e) {
          e.confirm && o()
        }
      })
    },
    getUserInfo: function() {
      return new Promise((function(e, n) {
        s.getUnionid((function(n, t) {
          e({
            unionId: n,
            openId: t
          })
        }), (function(e) {
          console.warn("获取用户信息失败:".concat(e)), n(e)
        }))
      }))
    },
    __ajax: function(n, t) {
      var r = this,
        o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "GET",
        a = arguments.length > 3 ? arguments[3] : void 0;
      return "2" === t.orderFilter ? t.orderFilter = "3" : "3" === t.orderFilter && (t.orderFilter = "2"), new Promise((function(i, s) {
        r.getUserInfo().then((function(d) {
          var p = d.unionId,
            u = d.openId,
            f = r.classifyCaller(a),
            m = f.api,
            h = f.miniAppVer;
          try {
            if (!r.data.systemInfo) {
              var g = wx.getSystemInfoSync();
              r.data.systemInfo = g.system
            }
          } catch (e) {
            r.data.systemInfo = "IOS"
          }
          try {
            c.requestData({
              url: m[n],
              method: o,
              canDomainDemotion: !0,
              header: {
                sectoken: l.globalData.TCsectoken
              },
              data: e({
                unionId: p,
                openId: u,
                miniAppVer: h,
                enterType: 2,
                cts: Date.now(),
                hotelSessToken: l.globalData && l.globalData.hotelSessionToken || "",
                token: l.globalData && l.globalData.TCsectoken || "",
                devType: r.data.systemInfo,
                mainVer: l.appVersion,
                sourceType: m.extendParam.sourceType
              }, t),
              success: function(e) {
                i(e)
              },
              fail: function(e) {
                s(e)
              }
            })
          } catch (e) {
            s(e)
          }
        })).catch((function(e) {
          s(e)
        }))
      }))
    },
    appendTrack: function(e, n) {
      var t;
      try {
        "allIndent" === n || "allIndentA" === n ? (t = "/page/home/order/order", i.ev(t, 2058, "dd_mapp_ddfw410", "".concat(e), "订单服务", "action")) : (t = "projects" === n ? "/page/home/ordernew/indents/projects/projects" : "/page/home/ordernew/indents/mineindent/mineindent", i.ev(t, "my_orders", "minapp_my_orders920", "".concat(e), "my_orders", "click"))
      } catch (e) {
        console.warn("埋点异常")
      }
    },
    appendTrack2: function(e, n, t, r, o) {
      var a;
      try {
        a = "allIndent" === n || "allIndentA" === n ? "/page/home/order/order" : "projects" === n ? "/page/home/ordernew/indents/projects/projects" : "/page/home/ordernew/indents/mineindent/mineindent", i.ev(a, "my_orders", t, "".concat(e), r, o)
      } catch (e) {
        console.warn("埋点异常")
      }
    },
    dataFormat: function(e) {
      var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date,
        t = arguments.length > 2 ? arguments[2] : void 0;
      if (e && "string" == typeof e) {
        e.length > 19 && (e = e.substr(0, 19));
        var r = "",
          o = -480 - (new Date).getTimezoneOffset(),
          a = new Date(e),
          i = {
            "-1": "昨天",
            0: "今天",
            1: "明天"
          };
        0 != o && (t && (a = new Date(a.getTime() + 6e4 * o)), i = {
          "-1": "",
          0: "",
          1: ""
        });
        var c = new Date(n),
          s = {
            "y+": a.getFullYear(),
            "M+": a.getMonth() + 1,
            "d+": a.getDate(),
            "h+": a.getHours(),
            "m+": a.getMinutes(),
            "s+": a.getSeconds(),
            W: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"][a.getDay()]
          };
        if (s["y+"] != c.getFullYear()) r = "yyyy年MM月dd日 W";
        else if (r = "MM月dd日 ", s["M+"] == c.getMonth() + 1) {
          var l = s["d+"] - c.getDate();
          r += Math.abs(l) > 1 || 0 != o ? "W" : i[l]
        } else r += "W";
        for (var d in /(y+)/.test(r) && (r = r.replace(RegExp.$1, (a.getFullYear() + "").substr(4 - RegExp.$1.length))), s) new RegExp("(" + d + ")").test(r) && (r = r.replace(RegExp.$1, s[d]));
        return r
      }
    }
  },
  attached: function() {}
});