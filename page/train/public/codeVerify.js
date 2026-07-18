var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(a, o) {
        try {
          var i = t[a](o),
            s = i.value
        } catch (e) {
          return void n(e)
        }
        return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  r = require("../../traincommon/script/tUtil.js"),
  a = require("../../traincommon/script/user.js"),
  o = (require("../../../util/regenerator-runtime.js"), {
    handleTempData: function(n) {
      var r = this;
      return t(e().mark((function t() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, r.getTempData(n);
            case 2:
              return a = e.sent, e.abrupt("return", a.redisKey || "");
            case 4:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    goShortUrl: function(n) {
      var r = this;
      return t(e().mark((function t() {
        var a, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, r.getTempData(n);
            case 2:
              a = e.sent, (o = a.h5ShortUrl) && wx.navigateTo({
                url: "/page/train/webapp/h5webview/h5webview?needwrap=1&src=" + encodeURIComponent(o)
              });
            case 5:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    getTempData: function(n) {
      var a = this;
      return t(e().mark((function t() {
        var o, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return o = {
                handleType: 2,
                handleSceneFlag: n.handleSceneFlag,
                handleData: JSON.stringify(n.handleData),
                shortChannel: n.shortChannel || 1,
                shortCode: n.shortCode || "",
                shortSource: n.shortSource || "",
                shortCount: n.shortCount || 2,
                orderSerialId: n.orderSerialId || "",
                scene2: n.scene2 || ""
              }, e.next = 3, r.apiPost2("multiple/handleTmpData", r.getApiPara(o), null, {
                isPromise: !0,
                isWxRequest: !0,
                showLoading: 0 !== n.showLoading
              });
            case 3:
              return i = e.sent, n.callback && n.callback(), e.abrupt("return", (i || {}).data || {});
            case 6:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    goCheck: function() {
      var o = this,
        i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return t(e().mark((function t() {
        var c, u, p, g, f, d, l, h, m, v, w, C, b, x, y, S, k, T, I, P, N, j, U;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (c = i.sceneCode, u = 0, "1333" != c) {
                e.next = 38;
                break
              }
              return e.next = 5, o.getCommonConfigTab();
            case 5:
              if (e.t0 = e.sent, e.t0) {
                e.next = 8;
                break
              }
              e.t0 = {};
            case 8:
              if (p = e.t0, g = 2, f = [], d = function(e) {
                  return function(t, n) {
                    return t[e] - n[e]
                  }
                }, !(p.data && p.data.length > 0)) {
                e.next = 33;
                break
              }
              for (p.data.sort(d("sort")), l = !0, h = !1, m = void 0, e.prev = 17, v = p.data[Symbol.iterator](); !(l = (w = v.next()).done); l = !0) "showPhone" == (C = w.value).tabCode && 1 == C.sort && (g = 1), f.push(C.tabName);
              e.next = 25;
              break;
            case 21:
              e.prev = 21, e.t1 = e.catch(17), h = !0, m = e.t1;
            case 25:
              e.prev = 25, e.prev = 26, !l && v.return && v.return();
            case 28:
              if (e.prev = 28, !h) {
                e.next = 31;
                break
              }
              throw m;
            case 31:
              return e.finish(28);
            case 32:
              return e.finish(25);
            case 33:
              i.tabName = f.join("|"), i.orderBy = g, a.getTrainLogged() && a.getTrainUser() && (b = a.getTrainUser(), i.passengerName = b.ownerName || "", i.certType = "6" == b.ownerCertType ? "3" : "7" == b.ownerCertType ? "4" : b.ownerCertType || "", i.certNo = b.ownerCertNo || ""), e.next = 42;
              break;
            case 38:
              return e.next = 40, r.apiGet2("multiple/getUnionIdAbTest", r.getApiPara({
                projectName: "train.java.frontstage.multiple",
                keyName: "CheckPageElectronTicketConfig"
              }), null, {
                showLoading: 0 !== s.showLoading,
                isPromise: !0
              });
            case 40:
              x = e.sent, u = (x || {}).data ? 1 : 0;
            case 42:
              return y = s.handleSceneFlag, e.next = 45, o.handleTempData(s);
            case 45:
              for (N in S = e.sent, k = {
                  "env:get": {
                    userId: r.getStorage("tongcheng.memberid") || "",
                    openId: r.getStorage("tongcheng.openid") || "",
                    unionId: r.getStorage("tongcheng.unionid") || ""
                  },
                  ":tempReqKey": {
                    redisKey: S,
                    handleSceneFlag: y
                  }
                }, T = {
                  isKpPsDemo: u,
                  project: 1,
                  fromMS: 0,
                  verifyType: 0,
                  deviceInfo: (wx.tcUtil.getSystemInfoSync() || {}).model || ""
                }, I = n({}, T, i), P = "", I) P += "&" + N + "=" + I[N];
              j = "https://wx.17u.cn/frontservices" + (r.isProduct ? "" : "test") + "/wxmp/#/railwayverify?_in=" + encodeURIComponent(JSON.stringify(k)) + P, "1333" == c && (j = "https://wx.17u.cn/frontservices" + (r.isProduct ? "" : "test") + "/wxmp/#/railwayverifynew?_in=" + encodeURIComponent(JSON.stringify(k)) + P), U = '/page/train/webapp/h5webview/h5webview?navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(j), wx.navigateTo({
                url: U
              });
            case 55:
            case "end":
              return e.stop()
          }
        }), t, o, [
          [17, 21, 25, 33],
          [26, , 28, 32]
        ])
      })))()
    },
    goRegister: function() {
      var a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        o = this,
        i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        s = arguments[2];
      return t(e().mark((function t() {
        var c, u, p, g, f, d, l, h, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (s = s || "", c = {
                  "env:get": {
                    userId: r.getStorage("tongcheng.memberid") || "",
                    openId: r.getStorage("tongcheng.openid") || "",
                    unionId: r.getStorage("tongcheng.unionid") || ""
                  }
                }, !i.handleSceneFlag) {
                e.next = 8;
                break
              }
              return u = i.handleSceneFlag, e.next = 6, o.handleTempData(i);
            case 6:
              p = e.sent, c[":tempReqKey"] = {
                redisKey: p,
                handleSceneFlag: u
              };
            case 8:
              for (d in g = n({}, a), f = "", g) f += "&" + d + "=" + g[d];
              l = (((getApp().globalData || {}).train || {}).recordInfo || {}).RiskLevel || "", h = "https://wx.17u.cn/frontservices" + (r.isProduct ? "" : "test") + "/wxmp/#/register?project=1&isCover=" + s + "&riskLevel=" + l + "&_in=" + encodeURIComponent(JSON.stringify(c)) + f, m = '/page/train/webapp/h5webview/h5webview?navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(h), wx.navigateTo({
                url: m
              });
            case 15:
            case "end":
              return e.stop()
          }
        }), t, o)
      })))()
    },
    getGuideContactInfoConfig: function(n) {
      var a = this;
      return t(e().mark((function t() {
        var o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, r.apiGet2("multiple/getCommonConfigByPlatIdUnionIdAbTest", r.getApiPara({
                projectName: "train.java.frontstage.multiple",
                keyName: "modifyContactVerifyConfig"
              }), null, {
                showLoading: !1,
                isPromise: !0
              });
            case 2:
              (o = e.sent) && o.data ? n && n(o.data) : n && n(!1);
            case 4:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    getCommonConfigTab: function() {
      var n = this;
      return t(e().mark((function t() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, r.apiGet2("multiple/getCommonConfigTab", r.getApiPara({
                projectName: "train.java.frontstage.multiple",
                keyName: "modifyContactVerifyTabSort"
              }), null, {
                showLoading: !1,
                isPromise: !0
              });
            case 2:
              return a = e.sent, e.abrupt("return", a);
            case 4:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    }
  });
module.exports = o;