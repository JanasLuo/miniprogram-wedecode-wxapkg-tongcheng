var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function n(i, o) {
        try {
          var a = e[i](o),
            s = a.value
        } catch (t) {
          return void r(t)
        }
        return a.done ? void t(s) : Promise.resolve(s).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}
var r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n])
    }
    return t
  },
  n = require("../../../common/js/api/common"),
  i = require("../../../common/js/api/index"),
  o = require("../../../common/js/date"),
  a = (require("../../../../../../util/regenerator-runtime.js"), require("../../../../../mergeTraincommon/script/user.js")),
  s = require("../../../../../mergeTraincommon/script/tUtil"),
  c = require("../../../common/js/util").uuid;
Component({
  data: {
    shelfInfoList: null,
    productList: [],
    pushEvent: {}
  },
  methods: {
    init: function(t, e, r, n) {
      return n = n || {}, this.seatInfo = t || {}, this.trafficInfos = r, this.getShelfInfoData(t, e, r, n)
    },
    getShelfInfoData: function(r, i, o, c) {
      var u = this;
      return e(t().mark((function e() {
        var o, l, p, f, h, d, g, m, P;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return o = (c = c || {}).huixingSceneChange, i.map((function(t) {
                t.segmentExt && (t.segmentExt.tickQueryTag = 1 == t.segmentIndex ? r.firstSeat.tag : 2 == t.segmentIndex ? r.secondSeat.tag : r.thirdSeat.tag)
              })), l = "0", p = ["HX-WECHAT-CX-HX-CCXQ-W11"], f = [], h = null, a.getTrainLogged() && a.getTrainUser() && (l = "1"), d = {
                businessScope: 70,
                reqSource: 2,
                sceneCodes: ["NORMAL"],
                saleState: "0",
                paramExt: {
                  login12306: l,
                  routeType: r.trueUnionFlightFlag ? "5" : "4"
                },
                tripSegments: i
              }, "B" == o ? d.sceneCodes = ["NORMAL_POP"] : (d.shelfCode = p, d.shelfType = "1"), wx.showLoading({
                title: "加载中..."
              }), t.next = 10, (0, n.getShelfInfo)(d);
            case 10:
              if (g = t.sent, wx.hideLoading(), !(200 === g.code && g.data && g.data.shelfDetails && g.data.shelfDetails.length > 0)) {
                t.next = 24;
                break
              }
              return m = g.data.shelfDetails || [], P = {}, t.prev = 15, m.forEach((function(t) {
                t && t.productCategories && t.productCategories.map((function(e) {
                  e.products.map((function(e) {
                    e.shelfCode = t.shelfCode;
                    var r = ((e || {}).extendInfo || {}).configTextList || {},
                      n = r.prodDescList,
                      i = r.leftProductTitle,
                      o = r.rightProductTitle,
                      a = r.leftButton,
                      s = r.rightButton,
                      c = r.tcTitle,
                      l = r.tcTitleContent,
                      p = r.labelContent,
                      d = {
                        left: !0,
                        datas: e.data,
                        shelfCode: t.shelfCode,
                        title: i,
                        leftButton: a,
                        prodDescList: n.map((function(t) {
                          return {
                            content: t.leftProductContent,
                            icon: t.leftProductIconUrl
                          }
                        }))
                      },
                      g = {
                        right: !0,
                        shelfCode: t.shelfCode,
                        title: o,
                        rightButton: s,
                        datas: e.data,
                        salePrice: e.salePrice,
                        labelContent: p,
                        prodDescList: n.map((function(t) {
                          return {
                            content: t.rightProductContent.replace(t.rightProductHighLight, ""),
                            icon: t.rightProductIconUrl,
                            light: t.rightProductHighLight
                          }
                        }))
                      },
                      m = l && l.text.replace(l.highLight, '<span style="color: #FF6A39">' + l.highLight + "</span>");
                    f.push(d, g), h = {
                      tcTitle: c,
                      tcTitleContent: m,
                      list: f
                    };
                    var k = e.spuCode,
                      C = e.shelfCode,
                      x = e.categoryType,
                      T = e.skuCode,
                      v = e.salePrice;
                    P = {
                      skuCode: T,
                      spuCode: k,
                      categoryType: x,
                      shelfcode: C,
                      salePrice: v,
                      pin: u.seatInfo.productType,
                      ticketPrice: u.seatInfo.ticketPrice
                    }
                  }))
                }))
              })), h && (u.setData({
                shelfInfoList: h,
                pushEvent: P,
                productList: s.shortObj(m, "0.productCategories.0.products")
              }), u.show()), t.abrupt("return", !0);
            case 21:
              return t.prev = 21, t.t0 = t.catch(15), t.abrupt("return", !1);
            case 24:
              return t.abrupt("return", !1);
            case 25:
            case "end":
              return t.stop()
          }
        }), e, u, [
          [15, 21]
        ])
      })))()
    },
    show: function() {
      var t = this;
      this.popMask = this.selectComponent("#popMask"), this.popMask && this.popMask.setConfig({
        zIndex: 109,
        showTouchBar: !1,
        showCloseBtn: !1,
        closeFn: function() {
          r({}, t.data.pushEvent, {
            scene: 3
          })
        }
      }).showPopMasker()
    },
    closePopMask: function() {
      this.popMask && this.popMask.hide()
    },
    showExplain: function(r) {
      var a = this;
      return e(t().mark((function e() {
        var u, l, p, f, h, d, g, m, P, k, C, x, T, v, y, L;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a.popMask && a.popMask.hide(), u = r.currentTarget.dataset || {}, l = u.datas, p = a.trafficInfos || [], f = p[0], h = p[0], d = a.seatInfo, g = {
                header: {
                  serviceMethod: "BindingDetailSearch",
                  traceId: c(),
                  requestTime: (0, o.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss")
                },
                body: {
                  datas: l
                }
              }, t.next = 10, (0, i.getConfiguration)({
                keys: ["PremiumGiftPackAirDesc"]
              });
            case 10:
              return m = t.sent, P = s.shortObj(m, "data.iTrainConfig.PremiumGiftPackAirDesc", ""), t.next = 14, (0, n.getShelfDetailInfo)(g);
            case 14:
              if (k = t.sent, C = [], t.prev = 16, 200 != k.code) {
                t.next = 28;
                break
              }
              if (x = k.data.body || [], (T = x.productList).length) {
                t.next = 21;
                break
              }
              return t.abrupt("return");
            case 21:
              P && (P.title = P.title.replace(/@price/g, d.totalTicketPrice.toString()), P.salePoint && P.salePoint.length > 0 && (P.salePoint = P.salePoint.map((function(t) {
                return t.indexOf("@from") > -1 && t.indexOf("@to") > -1 ? t.replace(/@from/g, f.fromCity).replace(/@to/g, h.toCity) : t
              }))), P.content && P.content.length > 0 && (P.content = P.content.map((function(t) {
                if (t.indexOf("@price") > -1) return t.replace(/@price/g, d.totalTicketPrice.toString());
                var e = {
                  text: t,
                  linkText: ""
                };
                return t.indexOf("||") && (e.text = t.split("||")[0], e.linkText = t.split("||")[1]), e
              })))), v = v, y = T.find((function(t) {
                return "9049" == t.categoryType
              })) || {}, P.title && C.push({
                title: "" + P.title,
                subTitle: P.salePoint,
                contentList: P.content
              }), T.map((function(t) {
                t.detail = JSON.parse(t.productDetail || "{}");
                var e = t.detail || {},
                  r = e.copyList && e.copyList.map((function(t, e) {
                    return "" + t.content
                  }));
                "9049" !== t.categoryType && C.push({
                  title: "￥" + e.salePrice + e.productName,
                  subTitle: ["" + e.salePointSummary],
                  contentList: r
                })
              })), L = {
                packageList: C,
                totalTicketPrice: a.seatInfo.totalTicketPrice,
                packageSalePrice: (y.detail || {}).salePrice,
                packageName: (y.detail || {}).productName,
                from: "transformPop"
              }, a.triggerEvent("showYxDetailEntry", {
                transformShelfDetail: L,
                from: "transformPop"
              });
            case 28:
              t.next = 32;
              break;
            case 30:
              t.prev = 30, t.t0 = t.catch(16);
            case 32:
            case "end":
              return t.stop()
          }
        }), e, a, [
          [16, 30]
        ])
      })))()
    },
    next: function(t) {
      2 == (t.currentTarget.dataset || {}).type && (this.seatInfo.channelShelf = this.data.productList), this.seatInfo.from = "transformPop", this.triggerEvent("bookFF", this.seatInfo), this.popMask && this.popMask.hide()
    }
  }
});