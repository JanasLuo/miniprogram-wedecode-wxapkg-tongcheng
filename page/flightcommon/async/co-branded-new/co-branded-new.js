function e(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function a(n, i) {
        try {
          var o = t[n](i),
            s = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}

function t(e) {
  if (Array.isArray(e)) {
    for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
    return r
  }
  return Array.from(e)
}
var r, a = require("../../util/request"),
  n = require("../../../../util/regenerator-runtime.js"),
  i = (r = n) && r.__esModule ? r : {
    default: r
  },
  o = require("../../components/business/script/api.js"),
  s = require("../../wk/index").WuKongJS,
  c = require("./theme.js"),
  u = {
    1: "普卡",
    2: "银卡",
    3: "金卡",
    4: "白金",
    99: "黑卡"
  },
  d = null;
Component({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    zIndex: {
      type: Number,
      value: 20100
    },
    vipLevel: {
      type: Number,
      value: 0
    },
    memberLevelText: {
      type: String,
      value: ""
    },
    tag: {
      type: Array,
      value: []
    },
    serialId: {
      type: String,
      value: ""
    },
    isCardActivated: {
      type: Boolean,
      value: !1
    },
    checkedFreeList: {
      type: Array,
      value: []
    }
  },
  observers: {
    show: function(e) {
      if (e) {
        var r = this.data || {},
          a = r.checkedFreeList,
          n = r.freeList_1,
          i = r.freeList_2,
          o = r.freeList_3,
          s = r.monthCardBenefitObj;
        if (a && a.length) {
          var c = [].concat(t(n || []), t(i || []), t(o || []));
          if (c && c.length) {
            var u = {
              memberCard: null,
              freeList: [],
              cartTotalPrice: 0,
              cart: []
            };
            s && s.isChecked && (u.cartTotalPrice += +s.reduceMoney, u.cart.push(Object.assign({}, s)), u.memberCard = Object.assign({}, s));
            var d = !0,
              f = !1,
              l = void 0;
            try {
              for (var h, p = n[Symbol.iterator](); !(d = (h = p.next()).done); d = !0) {
                var v = h.value;
                v.isChecked = !1;
                var m = !0,
                  C = !1,
                  g = void 0;
                try {
                  for (var y, b = a[Symbol.iterator](); !(m = (y = b.next()).done); m = !0) {
                    var w = y.value;
                    (v.welfareCode && v.welfareCode == w || v.uniqueKey && v.uniqueKey == w) && (v.isChecked = !0, u.freeList.push(Object.assign({}, v)), u.cartTotalPrice += Math.floor(+v.marketPrice || 0), u.cart.push(Object.assign({}, v)))
                  }
                } catch (e) {
                  C = !0, g = e
                } finally {
                  try {
                    !m && b.return && b.return()
                  } finally {
                    if (C) throw g
                  }
                }
              }
            } catch (e) {
              f = !0, l = e
            } finally {
              try {
                !d && p.return && p.return()
              } finally {
                if (f) throw l
              }
            }
            var x = !0,
              P = !1,
              L = void 0;
            try {
              for (var k, T = i[Symbol.iterator](); !(x = (k = T.next()).done); x = !0) {
                var I = k.value;
                I.isChecked = !1;
                var S = !0,
                  _ = !1,
                  N = void 0;
                try {
                  for (var j, O = a[Symbol.iterator](); !(S = (j = O.next()).done); S = !0) {
                    var D = j.value;
                    (I.welfareCode && I.welfareCode == D || I.uniqueKey && I.uniqueKey == D) && (I.isChecked = !0, u.freeList.push(Object.assign({}, I)), u.cartTotalPrice += Math.floor(+I.marketPrice || 0), u.cart.push(Object.assign({}, I)))
                  }
                } catch (e) {
                  _ = !0, N = e
                } finally {
                  try {
                    !S && O.return && O.return()
                  } finally {
                    if (_) throw N
                  }
                }
              }
            } catch (e) {
              P = !0, L = e
            } finally {
              try {
                !x && T.return && T.return()
              } finally {
                if (P) throw L
              }
            }
            var B = !0,
              M = !1,
              F = void 0;
            try {
              for (var E, q = o[Symbol.iterator](); !(B = (E = q.next()).done); B = !0) {
                var K = E.value;
                K.isChecked = !1;
                var A = !0,
                  V = !1,
                  R = void 0;
                try {
                  for (var Q, W = a[Symbol.iterator](); !(A = (Q = W.next()).done); A = !0) {
                    var U = Q.value;
                    (K.welfareCode && K.welfareCode == U || K.uniqueKey && K.uniqueKey == U) && (K.isChecked = !0, u.freeList.push(Object.assign({}, K)), u.cartTotalPrice += Math.floor(+K.marketPrice || 0), u.cart.push(Object.assign({}, K)))
                  }
                } catch (e) {
                  V = !0, R = e
                } finally {
                  try {
                    !A && W.return && W.return()
                  } finally {
                    if (V) throw R
                  }
                }
              }
            } catch (e) {
              M = !0, F = e
            } finally {
              try {
                !B && q.return && q.return()
              } finally {
                if (M) throw F
              }
            }
            this.setData({
              cartTotalPrice: u.cartTotalPrice,
              cart: [].concat(t(u.cart || [])),
              freeList_1: n,
              freeList_2: i,
              freeList_3: o
            }), wx.tcfw.setStorageSync("flightCommonMemberCartNew", u)
          }
        }
      }
    }
  },
  data: {
    traceId: "",
    userInfo: {},
    deviceId: "",
    benefitsPopShow: !1,
    benefitsPopNavIndex: 0,
    benefitsPopCurrent: {},
    benefitsPopFreeType: 1,
    benefitsPopType: "free",
    benefitsPopInfoList: [],
    monthCardBenefitObj: null,
    freeList: [],
    cart: [],
    cartTotalPrice: 0,
    parabolaStyle: "",
    vipLevelText: "",
    promotionRes: null,
    navScrollId: "",
    currentNavBar: 0,
    themeStyle: "",
    freeList_1: [],
    freeList_2: [],
    freeList_3: [],
    isFreeExpanded_1: !1,
    isFreeExpanded_2: !1,
    isFreeExpanded_3: !1,
    isStorageConsistency: !1,
    activatedCardObj: null,
    freeBgShow: !1,
    memberLevel: 0
  },
  attached: function() {
    wx.tcfw.removeStorageSync("flightCommonMemberCartNew"), this.init()
  },
  detached: function() {
    wx.tcfw.removeStorageSync("flightCommonMemberCartNew")
  },
  methods: {
    init: function() {
      var t = this;
      return e(i.default.mark((function e() {
        var r, a, n, o, s, c, d, f;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return r = wx.tcUtil.getUser(), a = wx.tcUtil.guid(), n = getApp().fp, o = t.data || {}, s = o.vipLevel, c = o.memberLevelText, d = u[s] || "", t.setData({
                traceId: a,
                userInfo: r,
                deviceId: n,
                vipLevelText: d
              }), e.next = 8, t.shelfSearchFlightQuery();
            case 8:
              f = {
                "机票初级会员": 1,
                "机票高级会员": 2,
                "机票尊享会员": 3
              }, t.setGlobalTheme("flight" + f[c]), t.setData({
                memberLevel: f[c]
              });
            case 11:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    setGlobalTheme: function(e) {
      var t = c[e] || null;
      if (t) {
        var r = [];
        for (var a in t) r.push(a + ": " + t[a]);
        this.setData({
          themeStyle: r.join("; ")
        })
      }
    },
    onScrollViewScroll: function(e) {
      var t = e.detail.scrollTop,
        r = this.data || {},
        a = r.isCardActivated,
        n = r.currentNavBar,
        i = r.freeBgShow;
      a || (0 === n && t > 52 ? this.setData({
        freeBgShow: !0
      }) : i && this.setData({
        freeBgShow: !1
      }))
    },
    onOffMoreList: function(e) {
      var t = e.currentTarget.dataset.type;
      this.setData(function(e, t, r) {
        return t in e ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = r, e
      }({}, "isFreeExpanded_" + t, !this.data["isFreeExpanded_" + t]))
    },
    wuKongEvent: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = {
          projectId: "1",
          projectName: "国内机票",
          rootPageName: "book2",
          rootPageCode: "4",
          subPageCode: "61",
          subPageName: "会员浮层",
          traceId: this.data.traceId || "",
          pageUrl: "",
          actionName: "",
          actionCode: "",
          extra: ""
        };
      s && s.sendEvent2 && s.sendEvent2(Object.assign({}, t, e))
    },
    shelfSearchFlightQuery: function() {
      var e = this;
      return new Promise((function(r) {
        var n = e.data || {},
          i = n.userInfo,
          s = n.traceId,
          c = n.deviceId,
          u = n.tag,
          d = n.memberLevelText,
          f = n.vipLevelText,
          l = n.serialId,
          h = n.isCardActivated,
          p = {
            channel: 852,
            traceId: s,
            deviceId: c,
            unionId: i.unionId || "",
            memberId: i.memberId || 0,
            openId: i.openId || "",
            stag: u || [],
            isCardActivated: h
          };
        (0, a.request)({
          url: o.searchFlight,
          method: "POST",
          data: p,
          header: {
            "Content-Type": "application/json"
          },
          success: function(a) {
            var n = a && a.data,
              i = null,
              o = n && n.memberModules;
            o && (i = o.MonthCard && o.MonthCard.productCategories.length && o.MonthCard.productCategories[0].products && o.MonthCard.productCategories[0].products.length && o.MonthCard.productCategories[0].products[0] || null);
            var c = n && n.freeList || [],
              u = n && n.freeList_1 || [],
              p = n && n.freeList_2 || [],
              v = n && n.freeList_3 || [],
              m = n && n.correspondingMulti || null;
            e.setData({
              monthCardBenefitObj: i,
              activatedCardObj: m,
              freeList: [].concat(t(c)),
              freeList_1: [].concat(t(u)),
              freeList_2: [].concat(t(p)),
              freeList_3: [].concat(t(v))
            });
            var C = [],
              g = [];
            c && c.length && c.forEach((function(e) {
              e.isFlightVipTag ? C.push({
                spuCode: e.spuCode || "",
                skuCode: e.skuCode || ""
              }) : g.push({
                welfareCode: e.welfareCode || "",
                btnText: e.btnText || "",
                categoryName: e.categoryName || ""
              })
            })), e.wuKongEvent({
              actionName: "曝光",
              actionCode: "1",
              extra: "是否购卡:[" + (h ? "是" : "否") + "]^会员等级:[" + f + "]^机票等级:[" + d + "]^临时单号:[" + l + "]^traceid:[" + s + "]^" + (C && C.length ? "机票免费曝光:[" + JSON.stringify(C) + "]^" : "") + (g && g.length ? "会员免费曝光:[" + JSON.stringify(g) + "]^" : "") + (i ? "月卡曝光:[spu:" + i.spuCode + "]^" : "")
            }), r()
          },
          fail: function(e) {
            r()
          }
        })
      }))
    },
    verifyStorageConsistency: function() {
      var e = this;
      return new Promise((function(r) {
        var a = e.data || {},
          n = a.freeList_1,
          i = a.freeList_2,
          o = a.freeList_3,
          s = a.monthCardBenefitObj,
          c = a.cartTotalPrice,
          u = a.cart,
          d = [].concat(t(n || []), t(i || []), t(o || [])),
          f = wx.tcfw.getStorageSync("flightCommonMemberCartNew");
        if (!f) return r(!1);
        if (f.cartTotalPrice != c) return r(!1);
        if (f.cart && f.cart.length != u.length || (!f.cart || !f.cart.length) && u && u.length) return r(!1);
        if (s && s.isChecked != !(!f.memberCard || !f.memberCard.skuCode) || !s && f.memberCard && f.memberCard.skuCode) return r(!1);
        if (d && d.length) {
          if (f.freeList && f.freeList.length) {
            var l = !0,
              h = !1,
              p = void 0;
            try {
              for (var v, m = d[Symbol.iterator](); !(l = (v = m.next()).done); l = !0) {
                var C = v.value,
                  g = !0,
                  y = !1,
                  b = void 0;
                try {
                  for (var w, x = f.freeList[Symbol.iterator](); !(g = (w = x.next()).done); g = !0) {
                    var P = w.value;
                    if (!C.isChecked && C.data == P.data) return r(!1)
                  }
                } catch (e) {
                  y = !0, b = e
                } finally {
                  try {
                    !g && x.return && x.return()
                  } finally {
                    if (y) throw b
                  }
                }
              }
            } catch (e) {
              h = !0, p = e
            } finally {
              try {
                !l && m.return && m.return()
              } finally {
                if (h) throw p
              }
            }
          } else if (d.some((function(e) {
              return e.isChecked
            }))) return r(!1)
        } else if (f.freeList && f.freeList.length) return r(!1);
        r(!0)
      }))
    },
    activityRuleQuery: function(e) {
      var t = this,
        r = e.welfareCode,
        n = void 0 === r ? "" : r,
        i = e.promotionCode,
        s = void 0 === i ? "" : i;
      return new Promise((function(e) {
        var r = t.data || {},
          i = r.userInfo,
          c = r.traceId,
          u = {
            channel: 852,
            promotionCode: s,
            welfareCode: n,
            traceId: c,
            unionId: i.unionId || "",
            memberId: i.memberId || 0,
            openId: i.openId || ""
          };
        (0, a.request)({
          url: o.queryActivityRule,
          method: "POST",
          data: u,
          header: {
            "Content-Type": "application/json"
          },
          success: function(t) {
            var r = t && t.data && t.data.data && t.data.data.welfareInfo || null;
            e(r)
          },
          fail: function(t) {
            e(null)
          }
        })
      }))
    },
    switchNav: function(e) {
      var t = (e.currentTarget.dataset || {}).index;
      this.setData({
        currentNavBar: +t
      })
    },
    close: function() {
      this.triggerEvent("close"), this.setData({
        benefitsPopShow: !1
      })
    },
    closeComponent: function() {
      var t = this;
      return e(i.default.mark((function e() {
        var r, a, n, o, s;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return r = t.data || {}, a = r.cart, e.next = 3, t.verifyStorageConsistency();
            case 3:
              n = e.sent, o = 0, a && a.length && (o += a.length), n ? t.close() : (s = o ? "您当前已领取" + o + "项权益，是否确认领取" : "您未领取任何权益，是否确认", wx.showModal({
                title: "",
                content: s,
                confirmText: "确认",
                cancelText: "取消",
                confirmColor: "#06C584",
                cancelColor: "#666",
                success: function(e) {
                  e.cancel ? (t.returnCart(), t.close()) : e.confirm && (t.triggerSelectedList(), t.close())
                }
              }));
            case 7:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    expandFreeItem: function(r) {
      var a = this;
      return e(i.default.mark((function e() {
        var n, o, s, c, u, d, f, l, h, p, v, m, C, g, y, b, w, x, P;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = r.currentTarget.dataset, o = n.index, s = n.type, c = n.id, u = n.item, d = a.data || {}, f = d.freeList_1, l = d.freeList_2, h = d.freeList_3, p = d.traceId, v = d.vipLevel, m = [].concat(t({
                  1: f,
                  2: l,
                  3: h
                } [+s])) || [], C = [].concat(t(m)), g = C && C[o] || {}, !u.welfareCode || !u.promotionCode || u.isFlightVipTag) {
                e.next = 10;
                break
              }
              return e.next = 8, a.activityRuleQuery({
                welfareCode: u.welfareCode,
                promotionCode: u.promotionCode
              });
            case 8:
              (y = e.sent) && (g.salePoint = y.subTitle, g.salePrice = +y.value, b = "", 99 == v && (v = 5), y.summaries && y.summaries.length && v > 0 && (b = y.summaries.find((function(e) {
                return e.relId == v
              }))), g.maxNumPointNote = b && b.summary || "", w = y.textInfos.find((function(e) {
                return 2 == e.textType
              })), g.useIntroduction = w && w.content || "", x = y.textInfos.find((function(e) {
                return 1 == e.textType
              })), P = y.textInfos.find((function(e) {
                return 0 == e.textType
              })), x = x && x.content || "", P = P && P.content || "", g.serviceDescription = P + "\n" + x);
            case 10:
              a.setData({
                navScrollId: c,
                benefitsPopType: "free",
                benefitsPopFreeType: +s,
                benefitsPopNavIndex: o,
                benefitsPopInfoList: [].concat(t(C || [])),
                benefitsPopCurrent: g
              }), a.expandBenefitsPop(), a.wuKongEvent({
                actionName: "免费领查看更多",
                actionCode: "3",
                extra: "traceid:[" + p + "]"
              });
            case 13:
            case "end":
              return e.stop()
          }
        }), e, a)
      })))()
    },
    expandMonthItem: function(r) {
      var a = this;
      return e(i.default.mark((function e() {
        var n, o, s, c, u, d, f, l;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              n = r.currentTarget.dataset, o = n.id, s = n.index, c = a.data || {}, u = c.traceId, d = c.monthCardBenefitObj, f = d && [].concat(t(d.popList || [])) || [], l = f && f[s - 1] || {}, a.setData({
                navScrollId: o,
                benefitsPopType: "card",
                benefitsPopNavIndex: s - 1,
                benefitsPopInfoList: [].concat(t(f || [])),
                benefitsPopCurrent: l
              }), a.expandBenefitsPop(), a.wuKongEvent({
                actionName: "月卡查看更多",
                actionCode: "3",
                extra: "traceid:[" + u + "]"
              });
            case 7:
            case "end":
              return e.stop()
          }
        }), e, a)
      })))()
    },
    closeBenefitsPop: function() {
      var e = this.data || {},
        t = e.benefitsPopType,
        r = e.traceId,
        a = e.benefitsPopCurrent;
      if (this.setData({
          benefitsPopShow: !1,
          navScrollId: ""
        }), t && a && Object.keys(a).length) {
        var n = "会员购浮层",
          i = "63",
          o = "机票";
        "free" == t && (i = "62", n = "免费领浮层", o = a && a.isFlightVipTag ? "机票" : "市场");
        var s = a && a.btnText || "";
        (a.isFlightVipTag || 1 == a.receiveStatus) && (s = a.isChecked ? "已领取" : "免费领取"), this.wuKongEvent({
          subPageCode: i,
          subPageName: n,
          actionName: "关闭",
          actionCode: "2",
          extra: "traceid:[" + r + "]^类型:[" + o + "]^权益:[" + a.productName + "_" + a.skuCode + "]^价值:[¥" + a.marketPrice + "]^按钮状态:[" + s + "]"
        })
      }
    },
    expandBenefitsPop: function() {
      this.setData({
        benefitsPopShow: !0
      })
    },
    getRectPromise: function(e) {
      var t = wx.createSelectorQuery().in(this);
      return new Promise((function(r, a) {
        t.select(e).boundingClientRect((function(e) {
          return r(e)
        })).exec()
      })).catch((function(e) {
        return e
      }))
    },
    getMonthCardInCart: function() {
      var r = this;
      return e(i.default.mark((function e() {
        var a, n, o, s, c, u, f;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = +new Date, (!d || a - d >= 600) && (d = a, n = r.data || {}, o = n.monthCardBenefitObj, s = n.cartTotalPrice, c = n.cart, u = +o.reduceMoney, c || (c = []), o.isChecked ? (s -= u, c.length && (c = c.filter((function(e) {
                return e.data != o.data
              })))) : (s += u, c.push(Object.assign({}, o))), r.setData({
                "monthCardBenefitObj.isChecked": !o.isChecked,
                cartTotalPrice: s,
                cart: [].concat(t(c))
              })), e.next = 4, r.verifyStorageConsistency();
            case 4:
              f = e.sent, r.setData({
                isStorageConsistency: f
              });
            case 6:
            case "end":
              return e.stop()
          }
        }), e, r)
      })))()
    },
    getFreeInCart: function(r) {
      var a = this;
      return e(i.default.mark((function e() {
        var n, o, s, c, u, f, l, h, p, v, m, C, g, y, b, w, x;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = r.currentTarget.dataset, o = n.item, s = n.index, c = n.type, !(!o.isBlackWhale && !o.isFlightVipTag && 1 != o.receiveStatus || o.isBlackWhale && 0 !== o.status)) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              return u = +new Date, (!d || u - d >= 600) && (d = u, f = a.data || {}, l = f.freeList_1, h = f.freeList_2, p = f.freeList_3, v = f.cartTotalPrice, m = f.cart, C = f.serialId, g = [].concat(t({
                1: l,
                2: h,
                3: p
              } [+c])) || [], m || (m = []), g && g.length && g[s] && (y = g[s].isFlightVipTag, b = Math.floor(+g[s].marketPrice || 0), g[s].isChecked ? (v -= b, m.length && (m = m.filter((function(e) {
                return e.data != g[s].data
              })))) : (v += b, m.push(Object.assign({}, g[s]))), g[s].isChecked = !g[s].isChecked, w = y ? "spuCode:" + g[s].spuCode + "^skuCode:" + g[s].skuCode : g[s].btnText + "^" + g[s].productName + "^" + g[s].welfareCode, a.wuKongEvent({
                actionName: "免费领取",
                actionCode: "2",
                extra: "临时单号:[" + C + "]^" + (y ? "机票权益:[" + w + "]" : "市场权益:[" + w + "]")
              })), 1 == c ? a.setData({
                freeList_1: [].concat(t(g))
              }) : 2 == c ? a.setData({
                freeList_2: [].concat(t(g))
              }) : 3 == c && a.setData({
                freeList_3: [].concat(t(g))
              }), a.setData({
                cartTotalPrice: v,
                cart: [].concat(t(m))
              })), e.next = 7, a.verifyStorageConsistency();
            case 7:
              x = e.sent, a.setData({
                isStorageConsistency: x
              });
            case 9:
            case "end":
              return e.stop()
          }
        }), e, a)
      })))()
    },
    getPopCurBenefitInCart: function() {
      var r = this;
      return e(i.default.mark((function e() {
        var a, n, o, s, c, u, d, f, l, h, p, v, m, C, g;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = r.data || {}, n = a.benefitsPopNavIndex, o = a.benefitsPopInfoList, s = a.benefitsPopType, c = a.benefitsPopCurrent, u = a.cartTotalPrice, d = a.cart, f = a.freeList_1, l = a.freeList_2, h = a.freeList_3, p = a.monthCardBenefitObj, !(!c.isBlackWhale && !c.isFlightVipTag && 1 != c.receiveStatus || c.isBlackWhale && 0 !== c.status)) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              return d || (d = []), v = +c.type, m = [].concat(t({
                1: f,
                2: l,
                3: h
              } [v])) || [], C = Math.floor(+c.reduceMoney), c.isChecked ? (u -= C, d.length && (d = d.filter((function(e) {
                return e.data != c.data
              })))) : (u += C, d.push(Object.assign({}, c))), o[n].isChecked = !o[n].isChecked, c.isChecked = !c.isChecked, "free" == s ? (m[n].isChecked = !m[n].isChecked, 1 == v ? r.setData({
                freeList_1: [].concat(t(m))
              }) : 2 == v ? r.setData({
                freeList_2: [].concat(t(m))
              }) : 3 == v && r.setData({
                freeList_3: [].concat(t(m))
              })) : "card" == s && r.setData({
                "monthCardBenefitObj.isChecked": !p.isChecked
              }), r.setData({
                benefitsPopInfoList: [].concat(t(o || [])),
                benefitsPopCurrent: c,
                cartTotalPrice: u,
                cart: [].concat(t(d))
              }), e.next = 14, r.verifyStorageConsistency();
            case 14:
              g = e.sent, r.setData({
                isStorageConsistency: g
              });
            case 16:
            case "end":
              return e.stop()
          }
        }), e, r)
      })))()
    },
    confirmCart: function() {
      this.triggerSelectedList(), this.close();
      var e = this.data || {},
        t = e.cart,
        r = e.serialId,
        a = "",
        n = "";
      if (t && t.length) {
        var i = !0,
          o = !1,
          s = void 0;
        try {
          for (var c, u = t[Symbol.iterator](); !(i = (c = u.next()).done); i = !0) {
            var d = c.value;
            d.isFlightVipTag ? n += "spuCode:" + d.spuCode + "^skuCode:" + d.skuCode + "," : a += d.welfareCode + ","
          }
        } catch (e) {
          o = !0, s = e
        } finally {
          try {
            !i && u.return && u.return()
          } finally {
            if (o) throw s
          }
        }
        this.wuKongEvent({
          actionName: "确认",
          actionCode: "3",
          extra: "临时单号:[" + r + "]^机票权益:[" + n + "]^市场权益:[" + a + "]"
        })
      }
    },
    returnCart: function() {
      var e = this.data || {},
        r = e.freeList_1,
        a = e.freeList_2,
        n = e.freeList_3,
        i = e.monthCardBenefitObj,
        o = [].concat(t(r || []), t(a || []), t(n || [])),
        s = wx.tcfw.getStorageSync("flightCommonMemberCartNew");
      return s ? (i && Object.keys(i).length && this.setData({
        "monthCardBenefitObj.isChecked": !!s.memberCard
      }), o && o.length && (s.freeList && s.freeList.length ? o.forEach((function(e) {
        e.isChecked = !1, s.freeList.forEach((function(t) {
          e.data == t.data && (e.isChecked = !0)
        }))
      })) : o.forEach((function(e) {
        e.isChecked = !1
      }))), void this.setData({
        freeList: [].concat(t(o || [])),
        cartTotalPrice: s.cartTotalPrice || 0,
        cart: s.cart || []
      })) : (o && o.length && o.forEach((function(e) {
        e.isChecked && (e.isChecked = !1)
      })), i && Object.keys(i).length && this.setData({
        "monthCardBenefitObj.isChecked": !1
      }), void this.setData({
        freeList: [].concat(t(o || [])),
        cartTotalPrice: 0,
        cart: []
      }))
    },
    triggerSelectedList: function() {
      var e = this.data || {},
        r = e.monthCardBenefitObj,
        a = e.freeList_1,
        n = e.freeList_2,
        i = e.freeList_3,
        o = e.cart,
        s = {
          memberCard: null,
          freeMember: [],
          freeProduct: [],
          addBuyProduct: []
        },
        c = {
          memberCard: null,
          freeList: [],
          cartTotalPrice: e.cartTotalPrice,
          cart: o
        };
      r && r.isChecked && (s.memberCard = {
        productType: r.productType,
        data: r.data,
        uniqueKey: r.uniqueKey,
        salePrice: r.salePrice,
        marketPrice: r.marketPrice,
        productName: r.productName,
        reduceMoney: r.reduceMoney,
        skuCode: r.skuCode,
        spuCode: r.spuCode
      }, c.memberCard = Object.assign({}, r));
      var u = [].concat(t(a || []), t(n || []), t(i || []));
      if (u && u.length) {
        var d = !0,
          f = !1,
          l = void 0;
        try {
          for (var h, p = u[Symbol.iterator](); !(d = (h = p.next()).done); d = !0) {
            var v = h.value;
            v.isChecked && (v.isFlightVipTag ? s.freeProduct.push({
              productType: v.productType,
              data: v.data,
              uniqueKey: v.uniqueKey,
              salePrice: 0,
              productName: v.productName,
              orderForm: v.orderForm,
              skuCode: v.skuCode,
              spuCode: v.spuCode
            }) : s.freeMember.push({
              data: v.data,
              welfareCode: v.welfareCode,
              productName: v.productName,
              promotionSign: v.promotionSign,
              salePrice: 0
            }), c.freeList.push(Object.assign({}, v)))
          }
        } catch (e) {
          f = !0, l = e
        } finally {
          try {
            !d && p.return && p.return()
          } finally {
            if (f) throw l
          }
        }
      }
      this.triggerEvent("selectedList", s), wx.tcfw.setStorageSync("flightCommonMemberCartNew", c)
    },
    selectBenefitsPopNav: function(t) {
      var r = this;
      return e(i.default.mark((function e() {
        var a, n, o, s, c, u, d, f, l, h, p, v, m;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = t.currentTarget.dataset, n = a.index, o = a.item, s = r.data || {}, c = s.benefitsPopInfoList, u = s.benefitsPopType, d = s.vipLevel, f = c && c[n] || {}, "free" != u || !o.welfareCode || !o.promotionCode || o.isFlightVipTag) {
                e.next = 8;
                break
              }
              return e.next = 6, r.activityRuleQuery({
                welfareCode: o.welfareCode,
                promotionCode: o.promotionCode
              });
            case 6:
              (l = e.sent) && (f.salePoint = l.subTitle, f.salePrice = +l.value, h = "", 99 == d && (d = 5), l.summaries && l.summaries.length && d > 0 && (h = l.summaries.find((function(e) {
                return e.relId == d
              }))), f.maxNumPointNote = h && h.summary || "", p = l.textInfos.find((function(e) {
                return 2 == e.textType
              })), f.useIntroduction = p && p.content || "", v = l.textInfos.find((function(e) {
                return 1 == e.textType
              })), m = l.textInfos.find((function(e) {
                return 0 == e.textType
              })), v = v && v.content || "", m = m && m.content || "", f.serviceDescription = m + "\n" + v);
            case 8:
              r.setData({
                benefitsPopNavIndex: n,
                benefitsPopCurrent: f
              });
            case 9:
            case "end":
              return e.stop()
          }
        }), e, r)
      })))()
    }
  }
});