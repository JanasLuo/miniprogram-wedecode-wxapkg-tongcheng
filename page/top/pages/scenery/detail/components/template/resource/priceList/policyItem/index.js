var e = require("../../../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function o(n, a) {
        try {
          var r = t[n](a),
            s = r.value
        } catch (e) {
          return void i(e)
        }
        return r.done ? void e(s) : Promise.resolve(s).then((function(e) {
          o("next", e)
        }), (function(e) {
          o("throw", e)
        }))
      }("next")
    }))
  }
}
var o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var o in i) Object.prototype.hasOwnProperty.call(i, o) && (e[o] = i[o])
    }
    return e
  },
  n = t(require("../../../../../../../../utils/navigation")),
  a = t(require("../../../../../../../../utils/api")),
  r = require("../../../../../../../../utils/config"),
  s = (require("../../../../../../../../../../util/config"), t(require("../../../../../../../../../../util/common"))),
  c = t(require("../../../../../../../../utils/util")),
  l = require("../../../../../../../../utils/dateTime"),
  d = require("../../../../../../../../track/eventTrack"),
  u = require("../../../../../../../../utils/subscribeMessage"),
  p = require("../../../../../../../../utils/proxy").$Component,
  m = (wx.tn.regeneratorRuntime, getApp());
p({
  properties: {
    renderid: {
      type: String,
      default: ""
    },
    resourceItem: {
      type: Object,
      value: null
    },
    resourceIndex: {
      type: Number,
      value: 0
    },
    productItem: {
      type: Object,
      value: null
    },
    policyInfo: {
      type: Object,
      value: null
    },
    policyIndex: {
      type: Number,
      value: 0
    },
    policyLength: {
      type: Number,
      value: 0
    },
    hasCollapse: {
      type: Boolean,
      value: !1
    },
    detailPriceStyle: {
      type: Object,
      value: null
    },
    serverTimeMS: {
      type: Number,
      default: 0
    },
    beginDay: {
      type: String,
      default: ""
    },
    endDay: {
      type: String,
      default: ""
    },
    unionId: {
      type: String,
      default: ""
    },
    openId: {
      type: String,
      default: ""
    },
    traceToken: {
      type: String,
      value: ""
    },
    newSysDate: {
      type: Number,
      value: null
    },
    alleTaskObj: {
      type: Object,
      value: null
    },
    refid: {
      type: String,
      value: ""
    },
    from: {
      type: String,
      value: ""
    },
    sceneryId: {
      type: String,
      value: ""
    },
    firstName: {
      type: String,
      value: ""
    },
    sceneryName: {
      type: String,
      value: ""
    },
    hasSideBar: {
      type: Boolean,
      value: !1
    },
    benefitsAbRes: {
      type: Boolean,
      value: !1
    },
    unpricedSubscribeList: {
      type: Array,
      value: [],
      observer: function(e) {
        this.unpricedSubscribeRecord(e)
      }
    },
    hotelCrossAbResult: {
      type: String,
      value: ""
    },
    showInitDateScenePop: {
      type: Boolean,
      value: !1
    },
    showDateSceneData: {
      type: Object,
      value: {}
    },
    fromAgent: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    qgInfo: {
      isQg: !1,
      state: -2
    },
    isYS: !1,
    isShowTime: !1,
    isShowCountdown: !1,
    cashBtnTxt: "",
    btnText: "",
    isSupportWebp: m.wlGlobalData && m.wlGlobalData.isSupportWebp || !1,
    unpricedBtnText: ""
  },
  methods: {
    initQgYsByPolicy: function(e) {
      (e.seckillTimes && e.seckillTimes.length || e.saleBeginTime) && (e.seckillTimes && e.seckillTimes.length ? (this.setData({
        qgInfo: {
          isQg: !(!e.seckillTimes || !e.seckillTimes.length),
          state: -2
        }
      }), this.initQg()) : e.saleBeginTime && new Date(e.saleBeginTime.replace(/-/g, "/")).getTime() > Date.now() && (this.setData({
        isYS: !0,
        isShowTime: !0,
        state: -2
      }), this.ysInit()))
    },
    unpricedSubscribeRecord: function(e) {
      var t = this.data.policyInfo;
      if (1001 === t.uncertainTravelType) {
        var i = (e || []).findIndex((function(e) {
            return e.resourceId === t.resourceId && e.productId === t.showProductId
          })),
          o = 1001 === t.uncertainTravelType ? -1 === i ? "设置提醒" : "设置成功" : "";
        o && this.setData({
          unpricedBtnText: o
        })
      }
    },
    initQg: function() {
      var e = this,
        t = this.data,
        i = t.policyInfo,
        n = t.qgInfo,
        a = t.serverTimeMS,
        r = i.seckillTimes,
        s = i.seckillTimes.find((function(e) {
          return a < (0, l.formatGetTime)(e.endTime)
        }));
      s ? (this.selectTimeIndex = r.indexOf(s), wx.nextTick((function() {
        e.countDownTime(), e.timer = setInterval((function() {
          e.countDownTime()
        }), 1e3)
      }))) : this.setData({
        qgInfo: o({}, n, {
          isQg: !1,
          btnText: "结束",
          state: 1
        })
      })
    },
    countDownTime: function() {
      var e = this,
        t = this.data,
        i = t.policyInfo,
        n = t.serverTimeMS,
        a = t.qgInfo,
        r = i.seckillTimes,
        s = r[this.selectTimeIndex];
      if (s && s.beginTime && s.endTime) {
        var c = Number(n) + this.allms,
          d = (0, l.formatGetTime)(s.beginTime),
          u = (0, l.formatGetTime)(s.endTime);
        if (this.allms = this.allms + 1e3, this.nextQgTime = null, d > c) {
          var p = o({}, a, {
            btnText: "即将开抢",
            state: -1,
            beginTxt: (0, l.weekFormat)(s.beginTime)
          });
          JSON.stringify(this.data.qgInfo) !== JSON.stringify(p) && this.setData({
            qgInfo: p
          })
        } else if (c >= d && u >= c) {
          var m = r.find((function(t, i) {
              return t.stock > 0 && i > e.selectTimeIndex
            })),
            f = o({}, a, {
              btnText: s.stock > 0 ? "抢购" : "售罄",
              state: s.stock > 0 ? 0 : 2,
              beginTxt: m && m.beginTime ? (0, l.weekFormat)(m.beginTime) : null
            });
          0 === s.stock && m && (this.nextQgTime = (0, l.formatDateTimeByTs)((0, l.formatGetTime)(m.beginTime) - c)), this.setData({
            qgInfo: f
          })
        } else if (c > u)
          if (this.selectTimeIndex >= r.length - 1) {
            this.clearTimer();
            var I = o({}, a, {
              btnText: "结束",
              state: 1,
              beginTxt: null
            });
            JSON.stringify(this.data.qgInfo) !== JSON.stringify(I) && this.setData({
              qgInfo: I
            })
          } else this.selectTimeIndex = this.selectTimeIndex + 1, this.countDownTime()
      }
    },
    ysCountDownTime: function() {
      var e = this.data,
        t = e.policyInfo,
        i = e.serverTimeMS,
        n = e.qgInfo;
      this.allms = this.allms + 1e3;
      var a = Number(i) + this.allms;
      if ((0, l.formatGetTime)(t.saleBeginTime) > a) {
        var r = o({}, n, {
          btnText: "即将开售",
          state: -1
        });
        JSON.stringify(this.data.qgInfo) !== JSON.stringify(r) && this.setData({
          qgInfo: r
        })
      } else {
        var s = o({}, n, {
          btnText: "订",
          state: 0
        });
        (JSON.stringify(this.data.qgInfo) !== JSON.stringify(s) || !1 !== this.data.isShowTime) && this.setData({
          qgInfo: s,
          isShowTime: !1
        }), this.clearTimer()
      }
    },
    ysInit: function() {
      var e = this;
      this.ysCountDownTime(), this.timer = setInterval((function() {
        e.ysCountDownTime()
      }), 1e3)
    },
    clearTimer: function() {
      this.timer && (clearInterval(this.timer), this.timer = null)
    },
    openDiscountInfoPop: function(e) {
      var t = (this.data.resourceItem, this.data.policyInfo),
        i = (t.focusAmount, t.lowestAmount, t.lowestAmountAdvance, t.reduceAmount),
        n = t.benefitsAvailableInfos,
        a = t.isProfit,
        r = this.data.policyInfo,
        s = r.price,
        c = r.salePrice,
        l = r.focusPrice,
        d = r.showProductId,
        u = r.showTicketId,
        p = r.showLabelForList,
        m = r.cityPassType,
        f = r.promotionDescExtendVo,
        I = r.productName,
        g = n.some((function(e) {
          return 2100566 == e.labelId
        })),
        h = {
          price: s,
          salePrice: c,
          focusPrice: l,
          reduceAmount: i,
          isProfit: a,
          benefitsAvailableInfos: n,
          hasHj: g
        };
      this.triggerEvent("showBenefits", o({}, h, {
        productId: d || "",
        policyId: u || "",
        cityPassType: m,
        promotionDescExtendVo: f,
        productName: I,
        showLabelForList: p
      }))
    },
    openPeopleIntroPop: function() {
      this.triggerEvent("showPeopleIntroPop", {
        data: this.data.policyInfo.limitConditionV2
      }), this.trackClick("人群说明")
    },
    handleUnpriced: function() {
      var e = this,
        t = this.data,
        i = t.resourceItem,
        o = t.policyInfo,
        n = t.unionId,
        a = t.openId,
        r = t.unpricedSubscribeList,
        s = o.resourceId || this.data.sceneryId || "",
        c = (r || []).findIndex((function(e) {
          return e.resourceId === o.resourceId && e.productId === o.showProductId
        }));
      if (-1 === c) {
        var l = {
          type: 0,
          resourceId: s,
          productId: o.showProductId,
          ticketId: o.showTicketId,
          consumerId: o.consumersTypes && o.consumersTypes[0] || "",
          userKey: this.data.unionId,
          unionId: n,
          openId: a
        };
        (0, u.subscribeUnpriced)(l, (function() {
          e.triggerEvent("subscribeUnpricedPolicy", {
            type: 0,
            resourceId: s,
            productId: o.showProductId
          }), wx.showToast({
            title: "景区开售时将提醒您",
            icon: "none",
            duration: 2e3
          })
        }), this.showCustomModal.bind(this))
      } else wx.showToast({
        title: "已开启景区开售提醒",
        icon: "none",
        duration: 2e3
      });
      var p = this.data,
        m = p.productItem,
        f = p.policyIndex,
        I = p.resourceIndex;
      d.EventTrack.track(100144, {
        resourceItem: i,
        productItem: m,
        policyIndex: f,
        resourceIndex: I,
        policyInfo: o,
        type: "未出价提醒",
        btnName: -1 === c ? "设置提醒" : "设置成功"
      })
    },
    useBookPop: wx.tcUtil.throttle((function(e) {
      var t = this.data,
        i = t.resourceItem,
        a = t.policyInfo,
        l = t.qgInfo,
        d = t.isYS,
        u = (t.unionId, t.openId, t.traceToken),
        p = t.newSysDate,
        m = t.endDay,
        f = t.beginDay,
        I = t.refid,
        g = t.from,
        h = t.sceneryName,
        y = t.hotelCrossAbResult,
        b = 2023,
        v = a.showProductId || "",
        T = a.resourceId || this.data.sceneryId || "",
        k = a.singleDisplay || 0,
        w = m === f ? f : "";
      if (l && l.isQg && 0 !== l.state) return 2 !== l.state || this.nextQgTime ? void s.default.showToast("暂未开始", "none") : void s.default.showToast("已售罄", "none");
      if (d && l && 0 !== l.state) s.default.showToast("还未到开售时间哦", "none");
      else {
        var x = "/page/top/pages/scenery/order/order";
        this.setShowBackCardLabel();
        var S = {
          saleResourceId: getApp().wlGlobalData.saleId,
          policyid: a.showTicketId,
          shelfId: a.productId,
          sid: T,
          hotelCrossAbResult: y
        };
        if (a.dramaTicketUrl) {
          var N = a.dramaTicketUrl;
          n.default.go({
            url: N,
            params: {
              ch: b
            }
          })
        } else if (1 === a.cityPassType)
          if (a.needDirectBook4) {
            var D = r.mobile + "ticketfun/order?",
              B = o({}, S, {
                targetPage: "order",
                productid: a.productId,
                navigationBarId: i.navigationBarId,
                navigationBarName: i.navigationBarName,
                selectdate: w,
                ch: n.default.getNewCh(),
                titleName: a.titleName || "",
                sceneryName: h || "",
                fromWebWhere: (a.singleDisplay || 0).toString(),
                shelfReCommendInfo: a.shelfReCommendInfo.toString() || "",
                cityPassType: 1,
                needDirectBook4: 1
              });
            Object.keys(B).forEach((function(e) {
              D += e + "=" + encodeURIComponent(B[e]) + "&"
            })), D = D.slice(0, -1), D = c.default.renderGZHLink(D);
            var P = "/page/home/webview/webview?src=" + (D = "" + encodeURIComponent(D)) + "&needSectoken=1&hideShare=1&isRdUserld=1";
            n.default.go({
              url: P
            })
          } else this.openCityPassPop("book");
        else if (1 === a.multipleAttributes) this.setGlobalDataClickNowPriceItem(), this.handleDateSceneVisible("book");
        else if (0 === a.multipleAttributes)
          if (23241 == a.productMode)
            if (a.specialLimitTypeId && 2520226 == a.specialLimitTypeId) {
              var C = r.mobile + "ticketfun/order?",
                A = o({}, S, {
                  targetPage: "order",
                  productid: a.productId,
                  navigationBarId: i.navigationBarId,
                  navigationBarName: i.navigationBarName,
                  extraMap: JSON.stringify({
                    multipleAttributes: 0
                  }),
                  consumerId: a.consumersTypes.length ? a.consumersTypes[0].toString() : "",
                  selectdate: w,
                  ch: n.default.getNewCh(),
                  titleName: a.titleName || "",
                  sceneryName: h || "",
                  fromWebWhere: (a.singleDisplay || 0).toString(),
                  shelfReCommendInfo: a.shelfReCommendInfo.toString() || "",
                  specialLimitTypeId: "2520226"
                });
              Object.keys(A).forEach((function(e) {
                C += e + "=" + encodeURIComponent(A[e]) + "&"
              })), C = C.slice(0, -1), C = c.default.renderGZHLink(C);
              var q = "/page/home/webview/webview?src=" + (C = "" + encodeURIComponent(C)) + "&needSectoken=1&hideShare=1&isRdUserld=1";
              n.default.go({
                url: q
              }), console.log(q)
            } else if (p) this.openUnionScenePop("book");
        else {
          var O = o({}, S, {
              wxrefid: I,
              fromtype: n.default.getOptions().fromtype || "",
              selectdate: w,
              from: g,
              orgpagename: "/page/top/pages/scenery/detail/detail",
              traceToken: u,
              showProductId: v
            }),
            U = "/page/top/pages/scenery/lporder/order?" + c.default.objToStringUrl(O);
          a.lph5 && (U = a.lph5), n.default.go({
            url: U,
            params: {
              ch: b
            }
          })
        } else {
          var L = o({}, S, {
              wxrefid: I,
              fromtype: n.default.getOptions().fromtype || "",
              selectdate: w,
              from: g,
              orgpagename: "/page/top/pages/scenery/detail/detail",
              traceToken: u,
              showProductId: v,
              productid: a.productId,
              fromWebWhere: k,
              isSingleVote: 1,
              navigationBarId: i.navigationBarId,
              navigationBarName: i.navigationBarName,
              extraMap: JSON.stringify({
                multipleAttributes: 0
              }),
              titleName: a.titleName || "",
              sceneryName: h,
              shelfReCommendInfo: a.shelfReCommendInfo || ""
            }),
            R = x + "?" + c.default.objToStringUrl(L);
          if (R = n.default._formatUrl.call(this, {
              url: R,
              params: {
                ch: b
              }
            }), this.data.fromAgent) {
            var Q = n.default.getCurrentPage(),
              M = Q.route || "",
              G = Q.options || {},
              j = this.data,
              E = j.sceneryName,
              W = void 0 === E ? "" : E,
              J = j.policyInfo,
              V = void 0 === J ? {} : J,
              Y = V || {},
              F = Y.productName,
              _ = void 0 === F ? "" : F,
              H = Y.showLabels,
              Z = void 0 === H ? [] : H,
              K = Y.productId,
              $ = void 0 === K ? "" : K,
              z = Z.map((function(e) {
                return e.label || ""
              })),
              X = {
                nextUrl: R,
                backUrl: "/" + M + "?" + c.default.objToStringUrl(G),
                title: W && _ ? W + "-" + _ : W || _ || "",
                selectDate: w,
                showName: "",
                labels: z,
                price: 0 === V.lowestAmountAdvance || 2 === V.amountShowType ? "免费" : V.focusPrice || 0 === V.focusPrice ? V.focusPrice : "",
                discount: V.reduceAmount || void 0,
                poiId: T,
                poiName: W,
                navigationBarId: i.navigationBarId,
                navigationBarName: i.navigationBarName,
                productId: $,
                productName: _,
                sceneNames: ""
              };
            wx.modelContext.getContext(this).sendFollowUpMessage({
              content: [{
                type: "text",
                text: "选择【" + (_ || "") + "】下单"
              }, {
                type: "api/call",
                data: {
                  name: "confirmSceneryOrder",
                  arguments: X
                }
              }]
            })
          } else n.default.go({
            url: R
          })
        } else if (23239 === a.productMode) this.setGlobalDataClickNowPriceItem(), this.handleDateSceneVisible("book");
        else {
          var ee = o({}, S, {
            policyid: a.showTicketId,
            wxrefid: I,
            fromtype: n.default.getOptions().fromtype || "",
            selectdate: w,
            from: g,
            orgpagename: "/page/top/pages/scenery/detail/detail",
            traceToken: u,
            showProductId: v,
            productid: a.productId,
            fromWebWhere: k,
            isSingleVote: 1,
            navigationBarId: i.navigationBarId,
            navigationBarName: i.navigationBarName,
            titleName: a.titleName || "",
            sceneryName: h,
            shelfReCommendInfo: a.shelfReCommendInfo || ""
          });
          n.default.go({
            url: x + "?" + c.default.objToStringUrl(ee),
            params: {
              ch: b
            }
          })
        }
        e && e.currentTarget && this.trackClick(e.currentTarget.dataset.clicktype, !0)
      }
    }), 2e3),
    setGlobalDataClickNowPriceItem: function() {
      var e = this.data,
        t = e.policyInfo,
        i = e.isYS,
        o = e.qgInfo,
        n = {
          bookBtnTxt: o.isQg || i ? o.btnText : "订",
          qg: o.isQg,
          isYS: i,
          QGstate: o.state,
          nextQgTime: this.nextQgTime,
          payType: t.payType,
          eventlabel: "b_2001"
        };
      m.wlGlobalData ? m.wlGlobalData.clickNowPriceItemBookNoticeObj = n : m.wlGlobalData = {
        clickNowPriceItemBookNoticeObj: n
      }
    },
    setShowBackCardLabel: function() {
      this.triggerEvent("showBackCardLabel", {
        showBackCardLabel: 29601 == this.data.policyInfo.productType
      })
    },
    openBookInfoPop: function() {
      var t = this;
      return i(e().mark((function i() {
        var o, a, r, s, c, l, u, p, m, f;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (o = t.data, a = o.policyInfo, r = o.isYS, s = o.qgInfo, c = o.newSysDate, !r || 0 === s.state || 1 !== a.multipleAttributes) {
                e.next = 4;
                break
              }
              return wx.showToast({
                title: "还未到开售时间哦",
                icon: "none",
                duration: 2e3
              }), e.abrupt("return");
            case 4:
              if (!a.dramaTicketUrl) {
                e.next = 7;
                break
              }
              return n.default.go({
                url: a.dramaTicketUrl,
                params: {
                  ch: 2023
                }
              }), e.abrupt("return");
            case 7:
              if (t.setShowBackCardLabel(), 1 !== a.cityPassType) {
                e.next = 17;
                break
              }
              if (!a.needDirectBook4) {
                e.next = 14;
                break
              }
              return e.next = 12, t.getBookInfoData();
            case 12:
              e.next = 15;
              break;
            case 14:
              t.openCityPassPop("bookNotice");
            case 15:
              e.next = 36;
              break;
            case 17:
              if (1 !== a.multipleAttributes) {
                e.next = 21;
                break
              }
              t.handleDateSceneVisible("bookNotice"), e.next = 36;
              break;
            case 21:
              if (0 !== a.multipleAttributes) {
                e.next = 30;
                break
              }
              if (23241 != a.productMode || !c || a.specialLimitTypeId && 2520226 == a.specialLimitTypeId) {
                e.next = 26;
                break
              }
              t.openUnionScenePop("bookNotice"), e.next = 28;
              break;
            case 26:
              return e.next = 28, t.getBookInfoData();
            case 28:
              e.next = 36;
              break;
            case 30:
              if (!a.dramaTicketUrl && 23239 === a.productMode) {
                e.next = 35;
                break
              }
              return e.next = 33, t.getBookInfoData();
            case 33:
              e.next = 36;
              break;
            case 35:
              23239 == a.productMode && t.handleDateSceneVisible("bookNotice");
            case 36:
              l = t.data, u = l.resourceItem, p = l.productItem, m = l.policyIndex, f = l.resourceIndex, d.EventTrack.track(100148, {
                resourceItem: u,
                productItem: p,
                policyIndex: m,
                resourceIndex: f,
                policyInfo: a,
                clickType: "须知"
              });
            case 38:
            case "end":
              return e.stop()
          }
        }), i, t)
      })))()
    },
    getBookInfoData: function() {
      var t = this;
      return i(e().mark((function i() {
        var n, r, s, d, u, p, m, f, I, g, h, y, b, v, T, k, w, x, S, N, D, B, P, C, A, q, O, U, L, R, Q, M, G, j, E;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = t.data, r = n.policyInfo, s = n.isYS, d = n.qgInfo, u = n.isQGTJ, p = n.endDay, m = void 0 === p ? "" : p, f = n.beginDay, I = void 0 === f ? "" : f, g = n.sceneryId, h = n.unionId, n.refid, n.from, n.renderid, y = n.resourceItem, I, m !== I && (b = c.default.formatDate(new Date), (0, l.isDateBetween)(b, I, m) && b), v = d.state, T = d.btnText, k = d.isQg, w = r.showTicketId, x = r.resourceId, S = r.showProductId, N = r.payType, D = r.productId, B = r.dramaTicketUrl, P = r.multipleAttributes, C = r.reduceAmount, A = r.isProfit, q = r.price, O = r.salePrice, U = r.focusPrice, L = r.lowestAmount, R = r.lowestAmountAdvance, Q = r.productMode, M = {
                  unionId: h,
                  resourceId: x || g || "",
                  shelfProductId: S,
                  navBarId: y.navigationBarId,
                  ifNewOrderLimitModel: 1
                }, G = null, 23241 != Q) {
                e.next = 16;
                break
              }
              return M = o({}, M, {
                packageList: [{
                  resourceId: x || g || "",
                  policyId: w
                }],
                apiVersion: "1.0.1"
              }), e.next = 13, a.default.getBookingNotesLpNew({
                params: M
              });
            case 13:
              G = e.sent, e.next = 20;
              break;
            case 16:
              return M = o({}, M, {
                policyId: w
              }), e.next = 19, a.default.getNewBookingNotes({
                params: M
              });
            case 19:
              G = e.sent;
            case 20:
              j = 0 === R ? "预订" : "订", G && "200" == G.StateCode && G.Body && ((E = G.Body).showProductId = S, 23241 == Q ? (E.islp = !0, 1 === r.cityPassType && r.needDirectBook4 && (E.isCityPass = !0)) : (E.bookBtnTxt = k ? T : j, E.bookBtnTxt = s ? T : E.bookBtnTxt, E.qg = k, E.isYS = s, E.QGstate = v, E.nextQgTime = t.nextQgTime, E.payType = N, E.productId = D, E.islp = !1, E.isChangCi = !!B || 1 === P, E.reduceAmount = C, E.isProfit = A, E.focusPrice = U, u ? (E.price = L, E.salePrice = R) : (E.price = q, E.salePrice = O)), E.renderId = t.data.renderid, E.eventlabel = "b_2001", t.triggerEvent("openBookinfo", E));
            case 22:
            case "end":
              return e.stop()
          }
        }), i, t)
      })))()
    },
    handleDateSceneVisible: function(e) {
      var t = this.data,
        i = t.policyInfo,
        o = t.traceToken,
        a = t.from,
        r = t.refid,
        s = t.unionId,
        c = t.endDay,
        l = void 0 === c ? "" : c,
        d = t.beginDay,
        u = void 0 === d ? "" : d,
        p = t.resourceItem,
        m = t.openId,
        f = t.showInitDateScenePop,
        I = t.showDateSceneData,
        g = l === u ? u : "";
      this.triggerEvent("openSceneInfoPop", {
        multipleAttributes: i.multipleAttributes,
        sceneryId: i.resourceId,
        policyId: i.showTicketId,
        selectDate: f ? I.selectDate : g,
        productMode: i.productMode,
        productId: i.productId,
        showProductId: i.showProductId,
        specialLimitType: i.specialLimitTypeId,
        fromWebWhere: i.singleDisplay || 0,
        navigationBarId: p.navigationBarId,
        navigationBarName: p.navigationBarName,
        productName: i.productName,
        traceToken: o,
        unionid: s,
        from: a,
        refid: r,
        if: n.default.getIf(),
        of: n.default.getOf(),
        ch: n.default.getNewCh(),
        fromType: f ? "editAgent" : e,
        openId: m,
        selectMountSceneInfos: f ? I : void 0
      }), f && this.triggerEvent("initDateScenePopLoaded")
    },
    openCityPassPop: function(e) {
      var t = this.data,
        i = t.resourceItem,
        n = t.policyInfo,
        a = t.unionId,
        r = t.endDay,
        s = t.beginDay,
        c = t.refid,
        l = t.sceneryName,
        d = t.sceneryId,
        u = r === s ? s : "";
      this.triggerEvent("openCitypassPop", o({
        unionId: a,
        refId: c,
        sceneryId: d,
        sceneryName: l,
        selectDate: u,
        navigationBarId: i.navigationBarId,
        navigationBarName: i.navigationBarName,
        fromType: e
      }, n))
    },
    openUnionScenePop: function(e) {
      var t = this.data,
        i = t.resourceItem,
        n = t.policyInfo,
        a = t.endDay,
        r = t.beginDay,
        s = t.sceneryName,
        c = t.sceneryId,
        l = a === r ? r : "";
      this.triggerEvent("openUnionScenePop", o({
        sceneryId: c,
        sceneryName: s,
        selectDate: l,
        navigationBarId: i.navigationBarId,
        fromType: e
      }, n))
    },
    onTagClick: function(e) {
      this.trackClick(e.currentTarget.dataset.clicktype)
    },
    trackClick: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        i = this.data,
        o = i.resourceItem,
        n = i.productItem,
        a = i.policyIndex,
        r = i.resourceIndex,
        s = i.policyInfo,
        c = 0;
      t ? c = 100144 : "人群说明" === e ? c = 100146 : ("展示价格" === e || "已减价格" === e) && (c = s.reduceAmount > 0 ? 100152 : 100150), c && d.EventTrack.track(c, {
        resourceItem: o,
        productItem: n,
        policyIndex: a,
        resourceIndex: r,
        policyInfo: s,
        clickType: e,
        btnName: t ? "订" : void 0
      })
    }
  },
  lifetimes: {
    attached: function() {
      this.selectTimeIndex = -1, this.allms = 0, this.nextQgTime = null
    },
    ready: function() {
      var e = this.data,
        t = e.policyInfo;
      e.productItem, this.initQgYsByPolicy(t)
    },
    detached: function() {
      this.clearTimer()
    }
  }
});