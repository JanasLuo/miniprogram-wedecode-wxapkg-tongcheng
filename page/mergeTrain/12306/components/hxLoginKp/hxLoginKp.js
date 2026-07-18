var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var i = [],
        n = !0,
        o = !1,
        a = void 0;
      try {
        for (var r, s = e[Symbol.iterator](); !(n = (r = s.next()).done) && (i.push(r.value), !t || i.length !== t); n = !0);
      } catch (e) {
        o = !0, a = e
      } finally {
        try {
          !n && s.return && s.return()
        } finally {
          if (o) throw a
        }
      }
      return i
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (e[n] = i[n])
    }
    return e
  },
  o = t(require("../../../../mergeTraincommon/new/script/utils")),
  a = require("../../../../mergeTraincommon/new/script/config"),
  r = t(require("../../../../mergeTraincommon/new/script/api")),
  s = t(require("../../../../mergeTraincommon/new/script/reqService")),
  l = require("../../../../mergeTraincommon/script/tUtil"),
  c = require("../../helper.js"),
  h = require("../../../../mergeTraincommon/script/user.js"),
  f = require("../../../../../util/api.js");
console.log("----\x3e", f.trainRoots.online);
var u, g = -1 != f.trainRoots.online.indexOf("/uniontrain/");
getApp();
u = g ? "https://train.17u.cn/smarttravelbff/shelfSearch" : "https://train.uat.17u.cn/smarttravelbff/shelfSearch", Component({
  properties: {
    useComponentName: {
      type: String,
      value: ""
    },
    bookType: {
      type: String,
      value: ""
    },
    from: {
      type: String,
      value: ""
    },
    transferType: {
      type: String,
      value: ""
    },
    req12306ListFail: Boolean,
    forgetVisible: {
      type: Boolean,
      value: !1,
      observer: function(e, t) {
        e && !t && this.pushKpLoginEvent("show", 1)
      }
    },
    isNewUI: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    list: [],
    bjConfig: {
      cancelText: "不需要",
      confirmText: "继续购票"
    },
    showBjPop: !1,
    bjItem: {},
    failItem: {},
    showLoginFailPop: !1,
    loginFailConfig: {
      cancelText: "不需要",
      confirmText: "去购票",
      cancelStyle: "color:#999;"
    },
    traceId: "",
    requestId: "",
    isShowNewShelf: !1
  },
  ready: function() {},
  attached: function() {
    var t = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, i) {
          return function n(o, a) {
            try {
              var r = t[o](a),
                s = r.value
            } catch (e) {
              return void i(e)
            }
            return r.done ? void e(s) : Promise.resolve(s).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function i() {
      var n, o, c, h, f, g, d, p, T, S, v, C, y, w;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (t.initTrackData(), !(["forgetpswd", "forgetpswd2"].indexOf(t.data.useComponentName) > -1)) {
              e.next = 11;
              break
            }
            return n = (getApp().globalData.train || {}).hxKyfwShelf || {}, o = n.forget, c = n.originForget, h = n.isNew, f = n.isShowNewShelf, g = void 0 !== f && f, t.isNew = h, o && c && (t.setData({
              list: [o]
            }), t.buyShelf = c), t.getShowShelf(c, "forget"), t.triggerEvent("setHxShelf", {
              isShowNewShelf: g,
              isNew: h,
              listLen: t.data.list.length,
              forget: o,
              originForget: c
            }), t.setTrackPoint("wx-bj-show", "找回密码-便捷购票-曝光", t.beforeSetTrackPointVal(c), {
              scene1: 1,
              scene2: 0
            }), l.pushEvent("hx-zhaohuimima-zengzhituijian-show"), e.abrupt("return");
          case 11:
            if (-1 != ["12306split", "12306youxiang"].indexOf(t.data.bookType)) {
              e.next = 13;
              break
            }
            return e.abrupt("return");
          case 13:
            if (d = l.getStorage("hx_trafficInfos_data") || [], "passengerlist" == t.data.from && (d = getApp().globalData.hx_trafficInfos_data), p = d.filter((function(e) {
                return 4 == e.seating.flag
              })), d.length && !p.length) {
              e.next = 18;
              break
            }
            return e.abrupt("return");
          case 18:
            if (2 != d.length || !d[0].sameTrain) {
              e.next = 20;
              break
            }
            return e.abrupt("return");
          case 20:
            if (t.setData({
                trafficInfos: d
              }), "hxBook15" != t.data.from || "TT" != t.data.transferType) {
              e.next = 27;
              break
            }
            return e.next = 24, s.default.apiPost(r.default.apiList.getSMTConfiguration, {
              keys: ["20250528_12306Login_BJ"],
              raw: !0
            });
          case 24:
            T = e.sent, S = "B" == l.shortObj(T, "iTrainSwitch.20250528_12306Login_BJ", "Z"), t.setData({
              isShowNewShelf: S
            });
          case 27:
            v = ["HX-WECHAT-CX-HX-12306PG-P1", "HX-WECHAT-CX-HX-12306PG-W2", "HX-WECHAT-CX-HX-12306PG-P5", "HX-WECHAT-CX-HX-12306PG-P4", "HX-WECHAT-CX-HX-12306PG-W6", "HX-WECHAT-CX-HX-12306PG-W3", "HX-WECHAT-CX-HX-CKHY-P1"], C = {
              pid: a.pid,
              businessScope: 70,
              reqSource: 62,
              shelfType: "1",
              sceneCodes: ["NORMAL"],
              saleState: "0",
              shelfCodes: v,
              tripSegments: t.getRouteInfo(d),
              checkedProducts: t.getCheckedProductsList()
            }, y = !0 === l.getStorage("diyIsClosed") ? 1 : 2, C.paramExt = C.paramExt || {}, C.paramExt.personalRecommend = y, w = getApp().globalData.hx_shelf_sessionId, C.sessionId = w, t.newComRequest(u, C, (function(e, i) {
              var n = ((e || {}).data || {}).shelfDetails || [],
                o = ((e || {}).data || {}).uuid || "",
                a = {
                  login: null,
                  loginFail: null,
                  fastOrder: null,
                  register: null,
                  forget: null,
                  verify: null
                },
                r = n.filter((function(e) {
                  return "HX-WECHAT-CX-HX-12306PG-P4" == (e || {}).shelfCode
                })),
                s = n.filter((function(e) {
                  return "HX-WECHAT-CX-HX-12306PG-W6" == (e || {}).shelfCode
                })),
                c = n.filter((function(e) {
                  return "HX-WECHAT-CX-HX-12306PG-P1" == (e || {}).shelfCode
                }));
              i = ((e || {}).data || {}).traceId || i || "", c && (c = JSON.parse(JSON.stringify(c)));
              var h = t.data.isShowNewShelf,
                f = n.filter((function(e) {
                  return "HX-WECHAT-CX-HX-12306PG-P1" == (e || {}).shelfCode
                })),
                u = n.filter((function(e) {
                  return "HX-WECHAT-CX-HX-12306PG-W2" == (e || {}).shelfCode
                })),
                g = n.filter((function(e) {
                  return "HX-WECHAT-CX-HX-12306PG-W3" == (e || {}).shelfCode
                })),
                d = n.filter((function(e) {
                  return "HX-WECHAT-CX-HX-CKHY-P1" == (e || {}).shelfCode
                })),
                p = n.filter((function(e) {
                  return "HX-WECHAT-CX-HX-12306PG-P5" == (e || {}).shelfCode
                }));
              if (s = s.length > 0 ? s : g, t.isNew = r.length > 0 && s.length > 0, t.isNew ? (a.login = f.length ? f[0] : null, a.loginFail = h ? r[0] : s[0], a.register = r[0], a.forget = r[0], a.verify = r[0]) : (a.login = f.length ? f[0] : null, a.loginFail = h ? r.length ? r[0] : null : g.length ? g[0] : null, a.register = p.length ? p[0] : null, a.forget = h ? r.length ? r[0] : null : p.length ? p[0] : null, a.verify = d.length ? d[0] : null, a.loginMsg = u.length ? u[0] : null), c.length) {
                var T = c,
                  S = l.shortObj(T[0], "productCategories.0.products.1", {});
                l.shortObj(T[0], "productCategories.0", {}).products = [S], a.fastOrder = T[0]
              }
              t.shelves = a;
              var v = [],
                C = t.getShowShelf(a.login, "bj");
              t.getShowShelf(a.loginMsg, "bjpop");
              var y = "12306split" == t.data.bookType ? 0 : 1;
              console.log("bj", C, a), C && (t.data.req12306ListFail ? t.isNew && v.push(C) : v.push(C), t.setTrackPoint("wx-dengluye-zengzhi-show", "12306登录页-增值曝光", t.beforeSetTrackPointVal(a.login), {
                scene: y,
                sceneType: 0
              }));
              var w = t.getShowShelf(a.fastOrder, "js");
              w && !t.data.req12306ListFail && (v.push(w), t.setTrackPoint("wx-dengluye-jszengzhi-show", "极速预订曝光", t.beforeSetTrackPointVal(a.fastOrder)));
              var m = t.getShowShelf(a.loginFail, "loginFail"),
                x = t.getShowShelf(a.register, "register"),
                k = t.getShowShelf(a.forget, "forget"),
                b = t.getShowShelf(a.verify, "verify");
              t.setData({
                list: v,
                traceId: i,
                requestId: o,
                p4Shelf: l.shortObj(r, "0.productCategories.0.products.0", {})
              }), t.triggerEvent("setHxShelf", {
                isNew: t.isNew,
                isShowNewShelf: h,
                shelves: {
                  loginFail: m,
                  register: x,
                  forget: k,
                  verify: b
                }
              });
              var P = [a.fastOrder, a.login];
              t.triggerEvent("setShelfEvt", {
                product: P
              }), t.trackNewShelfSeat("show", v, "HX-WECHAT-CX-HX-12306PG-P1"), getApp().globalData.train = getApp().globalData.train || {}, getApp().globalData.train.hxKyfwShelf = {
                isShowNewShelf: h,
                isNew: t.isNew,
                forget: k,
                originForget: a.forget
              }
            }));
          case 35:
          case "end":
            return e.stop()
        }
      }), i, t)
    })))()
  },
  methods: {
    getCheckedProductsList: function() {
      var e = [];
      try {
        var t = l.findMuchPageUrlAt(["/mergeTrain/wisdomtravel/book2_5/index"]),
          i = l.findMuchPageUrlAt(["/mergeTrain/wisdomtravel/book2/book2"]),
          n = l.findMuchPageUrlAt(["/mergeTrain/wisdomtravel/book1_5/book1_5"]),
          o = getCurrentPages(),
          a = l.shortObj(o[t] || o[i] || o[n], "data.allAddValue", []),
          r = h.getTrainUser() || {};
        e = a && a.map((function(e) {
          var t = !!r.accountName,
            i = e.extendInfo && e.extendInfo.subSkuInfos || "";
          return {
            categoryType: e.categoryType,
            checkedSkuList: [{
              attach12306: t,
              spuCode: e.spuCode || "",
              sellPrice: e.salePrice || 0,
              skuCode: e.skuCode || "",
              subSkuInfos: JSON.stringify(i)
            }]
          }
        }))
      } catch (e) {}
      return e
    },
    getShowShelf: function(e, t) {
      if (!e) return null;
      var i = null;
      if (e.productCategories && e.productCategories[0] && e.productCategories[0].products[0]) {
        var o = JSON.parse(JSON.stringify(e)),
          a = o.productCategories[0].products[0];
        if (!a || !a.extendInfo) return;
        var r = {};
        if (r.SalePrice = a.salePrice, r.TagText = a.productName, r.ExplainOne = a.extendInfo.configTextList.salePointSummary, r.showTag = a.extendInfo.productServiceTags || [], r.BtnText = a.extendInfo.configTextList.confirmRButton || "去购票", r.isDemo = this.isNew, r.isKpPsDemo = this.isNew ? 1 : 0, r._DownBtn = "+" + a.salePrice + "/张", r.RightBtnText = a.extendInfo.configTextList.popRButton, r._RightBtnText = r.RightBtnText, r.LeftBtnText = a.extendInfo.configTextList.popLButton, r.recommendPoint = a.extendInfo.configTextList.recommendPoint, r.proBriefDes = a.extendInfo.configTextList.proBriefDes, r.unit = a.extendInfo.configTextList.unit, r.skuCode = a.skuCode, r.spuCode = a.spuCode, r.salePrice = a.salePrice, r.categoryType = a.categoryType, i = n({}, r, {
            MainTitle: "",
            SubTitle: "",
            SkuId: "",
            serviceType: "",
            tag: t
          }), "loginFail" != t || this.isNew || (r.proUseGuid = a.extendInfo.configTextList.proUseGuid, r.salePointSummary = a.extendInfo.configTextList.salePointSummary, r.productServiceDes = a.extendInfo.configTextList.productServiceDes, r.salePointSummary1 = a.extendInfo.configTextList.salePointSummary1, i = n({}, i, r), this.setData({
            failItem: i,
            loginFailConfig: {
              cancelText: i.LeftBtnText || "不需要",
              confirmText: i.RightBtnText || "去购票",
              cancelStyle: "color:#999;"
            }
          })), "forget" != t || this.isNew || this.setData({
            forgetItem: i,
            forgetConfig: {
              cancelText: i.LeftBtnText || "不需要",
              confirmText: i.RightBtnText || "去购票",
              cancelStyle: "color:#999;"
            }
          }), "verify" == t) {
          var s = a || {},
            l = s.skuCode,
            c = s.spuCode,
            h = s.categoryType,
            f = s.salePrice;
          i = n({}, i, {
            shelfCode: o.shelfCode,
            skuCode: l,
            spuCode: c,
            salePrice: f,
            categoryType: h
          })
        }
      }
      return "bjpop" == t && i && this.setData({
        bjItem: i,
        bjConfig: {
          cancelText: i.LeftBtnText || "不需要",
          confirmText: i.RightBtnText || "继续购票",
          cancelStyle: "color:#999;"
        }
      }), i
    },
    getRouteInfo: function(e) {
      return (e || []).map((function(e, t) {
        return {
          segmentIndex: t + 1,
          segmentType: 1,
          tripIndex: t + 1,
          tripType: "T" == e.routeType ? 4 : 1,
          depStationCode: e.fromStationCode,
          depStationName: e.fromStation,
          depTime: e.fromDateTime,
          arrStationCode: e.toStationCode,
          arrStationName: e.toStation,
          arrTime: e.toDateTime,
          carryNo: e.trafficNo,
          runtime: e.runTimeSpan,
          segmentExt: {},
          cabins: [{
            cabinClass: e.seating.seatClassCode,
            cabinPrices: [{
              cabinCode: e.seating.seatCode,
              seats: e.seating.seats,
              price: e.seating.price
            }]
          }]
        }
      }))
    },
    newComRequest: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        i = arguments[2],
        r = o.default.uuid();
      wx.request({
        url: e,
        data: n({}, t, {
          unionId: l.getStorage("tongcheng.unionid"),
          mid: l.getStorage("tongcheng.memberid") || "",
          openId: l.getStorage("tongcheng.openid") || "",
          refId: getApp().globalData.wxrefid || t.refId || t.refid,
          pid: a.pid,
          appId: a.appId,
          newApp: 1,
          native: a.native,
          traceId: r
        }),
        header: {
          "Content-Type": "application/json"
        },
        method: "POST",
        success: function(e) {
          var t = e.data;
          i(t, r)
        }
      })
    },
    doCancel: function() {
      this.setData({
        showBjPop: !1
      });
      var e = this.shelves.loginMsg;
      this.setTrackPoint("wx-dengluye-tc-clickno", "免登录预订-便捷购票点击取消", this.beforeSetTrackPointVal(e), {
        scene: 1
      }), this.trackNewShelfSeat("cancel", [this.beforeSetTrackPointVal(e)], (e || {}).shelfCode), l.pushEvent("wx-dengluye-dianjimiandengluyuding-tcbuxuyao-show", {
        scene: this.data.bookType
      })
    },
    doBuy: function() {
      l.pushEvent("wx-dengluye-dianjimiandengluyuding-tcjixugoumai-show", {
        scene: this.data.bookType
      });
      var e = this.shelves.loginMsg;
      this.setTrackPoint("wx-dengluye-tc-click", "免登录预订-便捷购票点击购票", this.beforeSetTrackPointVal(e), {
        scene: 1
      }), this.trackNewShelfSeat("click", [this.beforeSetTrackPointVal(e)], (e || {}).shelfCode), l.setStorage("hx_cache_kyfw_shelf", e), this.setData({
        showBjPop: !1
      }), this.triggerEvent("hxNoticeBuy"), wx.navigateBack({
        delta: this.data.req12306ListFail ? 2 : 1
      })
    },
    doLoginCancel: function() {
      this.setData({
        showLoginFailPop: !1
      });
      var e = this.shelves.loginFail;
      this.setTrackPoint("wx-dengluye-tc-clickno", "登录失败-便捷购票点击购票doLoginCancel", this.beforeSetTrackPointVal(e), {
        scene: 0
      }), this.setTrackPoint("wx-dengluye-dianjimiandengluyuding-tcbuxuyao-click", "点击免登录预定弹窗选择不需要点击", this.pushEventProduct)
    },
    doLoginBuy: function() {
      var e = this.shelves.loginFail;
      l.setStorage("hx_cache_kyfw_shelf", e), this.setData({
        showLoginFailPop: !1
      }), this.setTrackPoint("wx-dengluye-tc-click", "登录失败-便捷购票点击购票doLoginBuy", this.beforeSetTrackPointVal(e), {
        scene: 0
      }), this.setTrackPoint("wx-dengluye-dianjimiandengluyuding-tcjixugoumai-click", "点击免登录预定弹窗选择继续购买点击", this.pushEventProduct), this.triggerEvent("hxNoticeBuy");
      var t = l.findMuchPageUrlAt(["wisdomtravel/book2/book2"]),
        i = getCurrentPages();
      t > -1 ? wx.navigateBack({
        delta: i.length - t - 1
      }) : wx.navigateBack({
        delta: 1
      })
    },
    forgetCancel: function() {
      var e = this.buyShelf,
        t = this.beforeSetTrackPointVal(e);
      this.trackNewShelfSeat("cancel", [t], t.shelfCode), this.setData({
        showForgetPop: !1
      })
    },
    forgetBuy: function() {
      var e = this.buyShelf,
        t = this.beforeSetTrackPointVal(e);
      this.trackNewShelfSeat("click", [t], t.shelfCode), l.setStorage("hx_cache_kyfw_shelf", e), this.setData({
        showForgetPop: !1
      }), wx.navigateBack({
        delta: 3
      })
    },
    buyKp: function(e, t) {
      var i = {},
        o = 1,
        a = "12306split" == this.data.bookType ? 0 : 1;
      if ("verify" == e || "register" == e) i = "register" == e ? this.shelves.register : this.shelves.verify;
      else if ("forgetpswd" == this.data.useComponentName) {
        (i = this.buyShelf)._from = "hxLoginKp_forgetpswd", o = 2;
        var r = this.beforeSetTrackPointVal(i);
        this.setTrackPoint("wx-bj-click", "找回密码-便捷购票-点击", r, {
          scene1: 1,
          scene2: 0
        }), this.trackNewShelfSeat("click", [r], r.shelfCode), l.pushEvent("hx-zhaohuimima-zengzhituijian-click")
      } else if ("forgetpswd2" == this.data.useComponentName) {
        if (o = 3, l.pushEvent("hx-zhaohuimima-zengzhituijian-click"), !this.isNew) {
          this.getShowShelf(this.buyShelf, "forget"), this.setData({
            showForgetPop: !0
          });
          var s = this.beforeSetTrackPointVal(this.buyShelf);
          return void(s && s.shelfCode && this.trackNewShelfSeat("show", [s], s.shelfCode))
        }
        i = this.buyShelf;
        var c = this.beforeSetTrackPointVal(i);
        c && c.shelfCode && this.trackNewShelfSeat("show", [c], c.shelfCode)
      } else if ("tc" == e) {
        i = this.shelves.loginFail;
        var h = this.beforeSetTrackPointVal(i),
          f = h.skuCode,
          u = h.spuCode,
          g = h.salePrice,
          d = h.categoryType,
          p = h.shelfCode,
          T = "wx-dengluye-tc-click";
        "HX-WECHAT-CX-HX-12306PG-W6" === p && (T = "wx-bjtc-click");
        (t || t >= 0) && (a = {
          0: 0,
          1: 1,
          3: 2
        } [t] || 0), this.trackNewShelfSeat("click", [h], p), l.pushEvent(T, Object.assign({
          skuCode: f,
          spuCode: u,
          salePrice: g,
          categoryType: d,
          shelfCode: p
        }, {
          scene: a
        }))
      } else {
        var S = (((e || {}).currentTarget || {}).dataset || {}).selectcurrentproduct;
        if (S && "bj" == S.tag) {
          l.pushEvent("wx-dengluye-dianjimiandengluyuding-click", {
            scene: this.data.bookType
          }), i = this.shelves.login;
          var v = this.beforeSetTrackPointVal(i),
            C = v.skuCode,
            y = v.spuCode,
            w = v.salePrice,
            m = v.categoryType,
            x = v.shelfCode;
          if (l.pushEvent("wx-dengluye-zengzhi-click", Object.assign({
              skuCode: C,
              spuCode: y,
              salePrice: w,
              categoryType: m,
              shelfCode: x
            }, n({
              scene: a,
              sceneType: 0
            }, this.trackEvent))), this.trackNewShelfSeat("click", [v], x), !this.isNew) {
            l.pushEvent("wx-dengluye-tc-show", Object.assign({
              skuCode: C,
              spuCode: y,
              salePrice: w,
              categoryType: m,
              shelfCode: x
            }, {
              scene: 1
            }));
            var k = this.shelves.loginMsg || {};
            return k.shelfCode && this.trackNewShelfSeat("show", [this.beforeSetTrackPointVal(k)], k.shelfCode), void this.setData({
              showBjPop: !0
            })
          }
          this.data.req12306ListFail && (o = 2)
        } else {
          i = this.shelves.fastOrder || this.shelves.login;
          var b = l.shortObj(e, "currentTarget.dataset.selectcurrentproduct.tag", ""),
            P = this.beforeSetTrackPointVal(i);
          "js" == b && (this.setTrackPoint("wx-dengluye-jszengzhi-click", "极速预订点击", P), this.trackNewShelfSeat("click", [P], P.shelfCode));
          var N = P.skuCode,
            E = P.spuCode,
            I = P.salePrice,
            j = P.categoryType,
            H = P.shelfCode;
          l.pushEvent("wx-dengluye-zengzhi-click", Object.assign({
            skuCode: N,
            spuCode: E,
            salePrice: I,
            categoryType: j,
            shelfCode: H
          }, n({
            scene: a,
            sceneType: 0
          }, this.trackEvent)))
        }
      }
      l.setStorage("hx_cache_kyfw_shelf", i), wx.navigateBack({
        delta: o
      }), this.triggerEvent("hxNoticeBuy")
    },
    showFailPop: function(e) {
      if ("LY0513000913" == e) return this.show1460Pop(), !0;
      var t = !1;
      if (this.data.failItem && this.data.failItem.proUseGuid) {
        var i = l.shortObj(this.shelves.loginFail, "productCategories.0.products.0", {});
        this.pushEventProduct = n({}, i, {
          shelfCode: (this.shelves.loginFail || {}).shelfCode
        }), this.setTrackPoint("wx-dengluye-tc-show", "登录失败-免登录弹窗曝光", this.pushEventProduct, {
          scene: 0
        }), this.setTrackPoint("wx-dengluye-dianjimiandengluyuding-tc-show", "点击免登录预定弹窗曝光", this.pushEventProduct), this.setData({
          showLoginFailPop: !0
        }), t = !0
      }
      return t
    },
    show1460Pop: function() {
      var e = this,
        t = this.selectComponent("#hxModal");
      if (t) {
        var i = this.data.p4Shelf || {},
          n = l.shortObj(i, "extendInfo.configTextList", {}),
          o = n.popTitle1,
          a = n.popTitle2,
          r = n.popLButton,
          s = i.productName,
          c = i.salePrice,
          h = o && a,
          f = h ? o : "12306账号核验异常",
          u = h ? a : "抱歉，您的12306账号核验异常，暂时无法登录",
          g = r || "我知道了",
          d = s,
          p = [{
            type: h ? "cancel" : "",
            text: g,
            fn: function() {
              l.pushEvent("hcp-dlsb-1460-btnClick", {
                btnText: g,
                hx: 1
              })
            }
          }];
        h && p.push({
          text: d,
          sub: "+" + c + "/张",
          subStyle: "font-size: 20rpx; font-weight: 400; display:block;",
          fn: function() {
            e.buyKp("tc"), l.pushEvent("hcp-dlsb-1460-btnClick", {
              btnText: d,
              hx: 1
            })
          }
        }), t.show({
          showCross: !0,
          type: "B",
          bgCloseFn: function() {
            l.pushEvent("hcp-dlsb-1460-Click")
          },
          title: f,
          content: u,
          button: p
        }), l.pushEvent("hcp-dlsb-1460-show")
      } else l.showToast("抱歉，您的12306账号核验异常，暂时无法登录")
    },
    getCommonLoginEvent: function() {},
    pushLoginFailEvent: function(e, t) {
      var i = (this.shelves || {}).loginFail;
      if (i) {
        var n = this.beforeSetTrackPointVal(i),
          o = "wx-bjtc-clickno" === e ? "cancel" : "show";
        this.trackNewShelfSeat(o, [n], n.shelfCode), this.setTrackPoint(e, "登录失败-便捷购票-曝光", n, {
          scene: t
        })
      }
    },
    pushKpLoginEvent: function(e, t) {
      var i = this.shelves || {},
        n = (getApp().globalData.train || {}).hxKyfwShelf || {},
        o = 0 === t ? i.register : 1 === t ? i.forget || n.originForget : i.verify;
      if (o) {
        var a = l.shortObj(o, "productCategories.0.products", []);
        this.trackNewShelfSeat(e, a, o.shelfCode)
      }
    },
    beforeSetTrackPointVal: function(e) {
      return Object.assign({}, l.shortObj(e, "productCategories.0.products.0", {}), {
        shelfCode: (e || {}).shelfCode
      })
    },
    initTrackData: function() {
      var e = l.getStorage("hx_trafficInfos_data") || [],
        t = this.getTrafficType(e || [], "TT");
      this.trackEvent = {
        trafficType: t
      }
    },
    getTrafficType: function(e, t) {
      if (e = e || [], "TT" === t && e.length > 1) {
        var n = i(e, 2),
          o = n[0],
          a = n[1],
          r = o.seating || {},
          s = a.seating || {};
        return 4 == r.flag ? "TT_T" : 4 == s.flag ? "T_TT" : o.trafficNo && o.sameTrain && a.sameTrain ? "T_T" : ("2" == o.flag || "3" == o.flag ? "T+" : "T") + ("2" == a.flag || "3" == a.flag ? "T+" : "T")
      }
      return t
    },
    setTrackPoint: function(e, t, i, o) {
      var a = n({}, o, function(e) {
        var t = e || {},
          i = t.skuCode,
          n = t.spuCode,
          o = t.salePrice;
        return {
          skuCode: i,
          spuCode: n,
          salePrice: o,
          categoryType: t.categoryType,
          shelfCode: t.shelfCode
        }
      }(i), this.trackEvent);
      console.log(t, e, a, "obj"), l.pushEvent(e, a, t)
    },
    trackNewShelfSeat: function(e) {
      var t = this,
        i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        n = arguments[2];
      try {
        if (!n) return;
        var o = this.data,
          a = o.traceId,
          r = o.requestId,
          s = this.data.trafficInfos || wx.getStorageSync("hx_trafficInfos_data") || getApp().globalData.hx_trafficInfos_data || [];
        if (!s || !s.length) return;
        var h = i,
          f = h.map((function(e, t) {
            return {
              position: t + 1,
              skuCode: e.skuCode,
              spuCode: e.spuCode,
              salePrice: e.salePrice,
              categoryType: e.categoryType
            }
          }));
        if (s && s.length && f.length) {
          var u = "12306split" === this.data.bookType,
            g = this.data.routeIndex || 1,
            d = u && g - 1 >= 0 ? [s[g - 1]] : s,
            p = d.map((function() {
              var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              return t.handleNewShelfTripEventData(e, e.seating || {})
            })),
            T = (s[0] || {}).seating || {},
            S = (s[1] || {}).seating || {},
            v = (s[2] || {}).seating || {},
            C = c.getSegmentType(s, {
              firstSeat: T,
              secondSeat: S,
              thirdSeat: v
            }),
            y = {
              tripSegments: p,
              itemList: f,
              requestId: r,
              traceId: a,
              segmentType: C
            };
          console.log(e, y, n), l.pushEvent("wx-wisdom-product-" + e, y, n, "wisdom12306LoginPage")
        }
      } catch (e) {}
    },
    handleNewShelfTripEventData: function(e, t) {
      return t = t || {}, {
        arrStationCode: (e = e || {}).toStationCode,
        arrStationName: e.toStation,
        trainNo: e.trafficNo,
        depStationCode: e.fromStationCode,
        depStationName: e.fromStation,
        depTime: e.fromDateTime,
        arrTime: e.toDateTime,
        trainType: e.trainClass,
        segmentIndex: e.stageNo,
        seatinfo: t.seatName + "-" + t.price + "-" + t.seats
      }
    }
  }
});