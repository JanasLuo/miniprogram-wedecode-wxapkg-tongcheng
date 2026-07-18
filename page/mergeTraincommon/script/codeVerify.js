var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function t(a, o) {
        try {
          var i = r[a](o),
            c = i.value
        } catch (e) {
          return void n(e)
        }
        return i.done ? void e(c) : Promise.resolve(c).then((function(e) {
          t("next", e)
        }), (function(e) {
          t("throw", e)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var n = arguments[r];
      for (var t in n) Object.prototype.hasOwnProperty.call(n, t) && (e[t] = n[t])
    }
    return e
  },
  t = require("../../mergeTraincommon/new/store/store"),
  a = require("../../mergeTraincommon/new/script/base"),
  o = require("../../mergeTraincommon/script/tUtil.js"),
  i = (require("../../mergeTraincommon/script/user.js"), require("../../../util/regenerator-runtime.js"), new a.BasePage),
  c = {
    handleTempData: function(n) {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, t.getTempData(n);
            case 2:
              return a = e.sent, e.abrupt("return", a.soleKey || "");
            case 4:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    goShortUrl: function(n) {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n.fromSource = "wxmpApp", e.next = 3, t.getTempData(n);
            case 3:
              (a = e.sent).h5ShortUrl && wx.navigateTo({
                url: "/page/mergeTrain/webapp/h5webview/h5webview?needwrap=1&src=" + encodeURIComponent(a.h5ShortUrl)
              });
            case 5:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    getTempData: function(n) {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = {
                url: i.tApi.handleTmpData,
                params: {
                  handleType: 2,
                  handleSceneFlag: n.handleSceneFlag,
                  handleData: JSON.stringify(n.handleData),
                  shortChannel: n.shortChannel || 1,
                  shortCode: n.shortCode || "",
                  shortSource: n.shortSource || "",
                  shortCount: n.shortCount || 2,
                  orderSerialId: n.orderSerialId || ""
                }
              }, e.abrupt("return", new Promise((function(e) {
                i.$ajax(a).then((function(r) {
                  e(r || {})
                }))
              })));
            case 2:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    goCheck: function() {
      var a = this,
        c = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return r(e().mark((function r() {
        var u, f, g, p, d, h, m, l, v, w, b, C, x, y, S, T, k, I, P, j, D, U, R, N;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (u = c.sceneCode, f = 0, "1333" != u && "LY0513000135" != u) {
                e.next = 41;
                break
              }
              return e.next = 5, a.getCommonConfigTab();
            case 5:
              if (e.t0 = e.sent, e.t0) {
                e.next = 8;
                break
              }
              e.t0 = {};
            case 8:
              if (g = e.t0, p = g.modifyContactVerifyTabSort, d = 2, h = [], m = function(e) {
                  return function(r, n) {
                    var t = r.data || {},
                      a = n.data || {};
                    return t[e] - a[e]
                  }
                }, !p || !p.length) {
                e.next = 34;
                break
              }
              for (p.sort(m("sort")), l = !0, v = !1, w = void 0, e.prev = 18, b = p[Symbol.iterator](); !(l = (C = b.next()).done); l = !0) x = C.value, "showPhone" == (y = x.data).tabCode && 1 == y.sort && (d = 1), h.push(y.tabName);
              e.next = 26;
              break;
            case 22:
              e.prev = 22, e.t1 = e.catch(18), v = !0, w = e.t1;
            case 26:
              e.prev = 26, e.prev = 27, !l && b.return && b.return();
            case 29:
              if (e.prev = 29, !v) {
                e.next = 32;
                break
              }
              throw w;
            case 32:
              return e.finish(29);
            case 33:
              return e.finish(26);
            case 34:
              c.tabName = h.join("|"), c.orderBy = d, c.passengerName = c.name, c.cardType = c.cardType, c.cardNo = c.cardNo, e.next = 49;
              break;
            case 41:
              if (4 != c.project) {
                e.next = 45;
                break
              }
              f = c.isKpPsDemo, e.next = 49;
              break;
            case 45:
              return e.next = 47, i.apiGet(i.tApi.getUnionIdAbTest, {
                keyNames: "CheckPageElectronTicketConfig"
              });
            case 47:
              S = e.sent, f = (S || {}).CheckPageElectronTicketConfig ? 1 : 0;
            case 49:
              return T = s.handleSceneFlag, e.next = 52, a.handleTempData(s);
            case 52:
              for (U in k = e.sent, I = {
                  "env:get": {
                    userId: o.getStorage("tongcheng.memberid") || "",
                    openId: o.getStorage("tongcheng.openid") || "",
                    unionId: o.getStorage("tongcheng.unionid") || ""
                  },
                  ":tempReqKey": {
                    redisKey: k,
                    handleSceneFlag: T
                  }
                }, P = {
                  isKpPsDemo: f,
                  project: 1,
                  fromMS: 0,
                  verifyType: 0,
                  traceId: t.trainStore.getStore("tTraceId") || "",
                  deviceInfo: (wx.tcUtil.getSystemInfoSync() || {}).model || ""
                }, c.project || (P.project = 1), j = n({}, P, c), D = "", j) D += "&" + U + "=" + j[U];
              R = i.tWeb.wxPrefix + "railwayverify?_in=" + encodeURIComponent(JSON.stringify(I)) + D, ("1333" == u || "LY0513000135" == u) && (R = i.tWeb.wxPrefix + "railwayverifynew?_in=" + encodeURIComponent(JSON.stringify(I)) + D), N = '/page/mergeTrain/webapp/h5webview/h5webview?navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(R), wx.navigateTo({
                url: N
              });
            case 63:
            case "end":
              return e.stop()
          }
        }), r, a, [
          [18, 22, 26, 34],
          [27, , 29, 33]
        ])
      })))()
    },
    getGuideContactInfoConfig: function(n) {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, i.apiPost(i.tApi.getConfiguration, {
                key: "T_modifyContactVerifyConfig"
              });
            case 2:
              (a = e.sent) && a.iTrainConfig && a.iTrainConfig.T_modifyContactVerifyConfig ? n && n(!0) : n && n(!1);
            case 4:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    getCommonConfigTab: function() {
      var n = this;
      return r(e().mark((function r() {
        var t;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, i.apiPost(i.tApi.getGroupConfiguration, {
                groups: ["modifyContactVerifyTabSort"]
              });
            case 2:
              return t = e.sent, e.abrupt("return", t);
            case 4:
            case "end":
              return e.stop()
          }
        }), r, n)
      })))()
    },
    goRegister: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        a = this,
        c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        s = arguments[2];
      return r(e().mark((function r() {
        var u, f, g, p, d, h, m, l, v;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (s = s || "", u = {
                  "env:get": {
                    userId: o.getStorage("tongcheng.memberid") || "",
                    openId: o.getStorage("tongcheng.openid") || "",
                    unionId: o.getStorage("tongcheng.unionid") || ""
                  }
                }, !c.handleSceneFlag) {
                e.next = 8;
                break
              }
              return f = c.handleSceneFlag, e.next = 6, a.handleTempData(c);
            case 6:
              g = e.sent, u[":tempReqKey"] = {
                redisKey: g,
                handleSceneFlag: f
              };
            case 8:
              for (h in (p = n({}, t)).project || (p.project = 1), d = "", p) d += "&" + h + "=" + p[h];
              m = (((getApp().globalData || {}).train || {}).recordInfo || {}).RiskLevel || "", l = i.tWeb.wxPrefix + "register?isCover=" + s + "&riskLevel=" + m + "&_in=" + encodeURIComponent(JSON.stringify(u)) + d, v = '/page/mergeTrain/webapp/h5webview/h5webview?navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(l), wx.navigateTo({
                url: v
              });
            case 16:
            case "end":
              return e.stop()
          }
        }), r, a)
      })))()
    }
  };
module.exports = c;