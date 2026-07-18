require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, i) {
        try {
          var s = t[a](i),
            o = s.value
        } catch (e) {
          return void r(e)
        }
        return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var r, n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  a = require("../../common/js/common"),
  i = (r = a) && r.__esModule ? r : {
    default: r
  },
  s = require("../../common/js/api/common"),
  o = require("../../common/js/date"),
  c = require("../../common/js/util"),
  u = require("../../common/js/trackEvent"),
  l = (require("../../../../../util/regenerator-runtime.js"), require("../../common/js/config.js")),
  p = require("../../common/js/util").checkIsSuccess,
  d = require("../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    transferType: {
      type: String,
      value: ""
    },
    tempSerialId: {
      type: String,
      value: ""
    },
    trueUnionFlightFlag: {
      type: Boolean,
      value: !1
    },
    trafficType: {
      type: String,
      value: ""
    },
    packageSalePrice: Number,
    routeData: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = this;
        if (e.length) {
          var r = e.some((function(e) {
            return 4 == (e.seating || {}).flag
          }));
          this.setData({
            multiFlag: r,
            trafficInfos: e
          }, (function() {
            t.handleFlightCA(), t.getDealsInfo()
          }))
        }
      }
    },
    airRules: Array,
    allAddValue: {
      type: Array,
      value: [],
      observer: function(e) {
        this.computeAddValueList()
      }
    },
    showIncreaseData: {
      type: Array,
      value: [],
      observer: function(e) {
        this.computeAddValueList()
      }
    },
    combinationSeats: {
      type: Array,
      value: []
    },
    passengers: {
      type: Array,
      value: []
    },
    ffbook2OrderAB: {
      type: String,
      value: "A"
    },
    fromSource: {
      type: String
    },
    tempInfos: {
      type: Array,
      value: []
    },
    airlineCodeConfig: {
      type: Object,
      value: {}
    },
    caAgreement: {
      type: Boolean,
      value: !1
    },
    wXxieyi: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && ["TT", "TTT", "TB", "BT"].indexOf(this.data.transferType) > -1 && this.setData({
          isSelected: !1
        })
      }
    },
    doubleButton: Boolean,
    wXxieyiAB: {
      type: String,
      value: "",
      observer: function(e) {
        if (e && ["A", "B", "C", "D"].includes(e)) {
          var t = !1;
          ["A", "C"].includes(e) && (t = !0), this.setData({
            isNewAgreement: !0,
            isNewAgreementText: t
          }), this.init()
        }
      }
    }
  },
  data: {
    multiFlag: !1,
    trafficInfos: [],
    isSelected: !0,
    agreementData: [],
    currentAgreement: {},
    allAddValueList: [],
    insMask: {
      visible: !1,
      type: "default",
      title: "",
      content: "",
      currentData: {
        showBtn: !1,
        cancelBtnText: "",
        sureBtnText: "",
        checked: "0",
        spuCode: ""
      }
    },
    giftBagTipsConfig: {
      zIndex: 110,
      showTouchBar: !1,
      showCloseBtn: !0
    },
    packageInfo: {},
    isNewAgreement: !1,
    isNewAgreementText: !1
  },
  attached: function() {
    var r = this;
    return t(e().mark((function t() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            r.init(), r.handleEvent("hxwx-new-txy-fwxy-tk-button-show");
          case 2:
          case "end":
            return e.stop()
        }
      }), t, r)
    })))()
  },
  methods: {
    init: function() {
      var e = this.data,
        t = e.transferType,
        r = e.isSelected,
        n = e.wXxieyiAB;
      if (["TT", "TTT", "TB", "BT"].indexOf(t) > -1) {
        var a = i.default.localStore.get("agreement");
        if (r = !(void 0 !== a && !a), ["C", "D"].includes(n)) r = !1;
        else if (["A", "B"].includes(n)) {
          r = !!i.default.localStore.get("agreementAB")
        }
      } else ["TF", "FT", "FF"].indexOf(t) > -1 && (r = !1);
      this.setData({
        isSelected: r
      })
    },
    handleMap: function(e, t, r) {
      var n = [];
      for (var a in e) switch (a) {
        case "cabinDescription":
          n.push({
            tt: e[a],
            td: t[a]
          });
          break;
        case "totalEndorsePrice":
          var i = t.lowestRefundPrice && t.lowestEndorsePrice ? Number(t.lowestRefundPrice) > Number(t.lowestEndorsePrice) ? t.lowestEndorsePrice : t.lowestRefundPrice : t.lowestRefundPrice || t.lowestEndorsePrice;
          (i = Number(i) || 0) ? n.push({
            tt: e[a],
            td: "退改¥" + i + "起"
          }): n.push({
            tt: e[a],
            td: "查看退改签"
          });
          break;
        case "baggageDescription":
          var s = t[a];
          "string" == typeof s && (s = s.includes("kg") ? s.toLocaleUpperCase() : s), t[a] && "无免费托运行李额" != t[a] ? n.push({
            tt: e[a],
            td: s
          }) : n.push({
            tt: e[a],
            td: "无免费托运行李额",
            icon: !0
          });
          break;
        case "doNotReturnMileage":
          1 == t[a] && n.push({
            tt: e[a],
            td: "不累计同程里程",
            icon: !0
          })
      }
      return n
    },
    handleFFData: function(e) {
      var t = {
        cabinDescription: 1,
        totalEndorsePrice: 2,
        baggageDescription: 3,
        doNotReturnMileage: 4
      };
      if ("FF" == this.data.transferType) {
        var r = e.firstSeat,
          n = e.secondSeat,
          a = this.handleMap(t, r, e),
          i = this.handleMap(t, n, e),
          s = [];
        e.packageSalePrice = d.shortObj(e, "shelfDetails.0.productCategories.0.products.0.salePrice", 0), e.productName = d.shortObj(e, "shelfDetails.0.productCategories.0.products.0.productName", ""), e.packageLabel = d.shortObj(e, "shelfDetails.0.productCategories.0.products.0.packageLabel", ""), e.packagePointSummary = d.shortObj(e, "shelfDetails.0.productCategories.0.products.0.packagePointSummary", []), e.salePointSummary111 = d.shortObj(e, "shelfDetails.0.productCategories.0.products.0.extendInfo.configTextList.salePointSummary111", ""), e.recommendPoint = d.shortObj(e, "shelfDetails.0.productCategories.0.products.0.extendInfo.configTextList.recommendPoint", ""), e.seatInfo = [a, i], e.packageList = this.handlePakageInfo(e), e.portServices && e.portServices.length && (s = s.concat(e.portServices));
        var o = s.filter((function(e) {
          return e && e.serviceName
        }));
        o.length && o.map((function(e) {
          e.tagName = e.serviceName && e.serviceName.length >= 6 ? e.serviceName.substr(0, 6) + "..." : e.serviceName
        })), e.enjoyList = o
      }
      return e
    },
    handlePakageInfo: function(e) {
      var t = [];
      return e.multiTripPackConfig && e.multiTripPackConfig.title && t.push({
        title: e.multiTripPackConfig.title,
        content: e.multiTripPackConfig.content,
        image: "https://file.40017.cn/wisdomtravel/hxmix/ff_jp_icon.svg"
      }), e.book15TransitDesc && e.book15TransitDesc.title && t.push({
        title: e.book15TransitDesc.title,
        contentList: e.book15TransitDesc.content,
        image: "https://file.40017.cn/wisdomtravel/hxmix/ff_pf_icon.svg"
      }), e.subSkuInfos && e.subSkuInfos.forEach((function(r) {
        if (r.productDetail) {
          var n = JSON.parse(r.productDetail),
            a = "";
          "9011" == n.categoryType && n.insuranceInfo && !1 === n.insuranceInfo.multi && (a = "×2");
          var i = {
            title: n.productName,
            count: a,
            image: r.icon ? r.icon : ""
          };
          i.content = n.configTextList && n.configTextList.productServiceDes ? n.configTextList.productServiceDes.replace(/&nbsp;/g, "") : n.productDescription ? n.productDescription.replace(/&nbsp;/g, "") : "", "9033" == r.cateCode && Number(n.marketPrice) > 0 ? i.title = "￥" + n.marketPrice + n.categoryName : Number(n.salePrice) > 0 && (i.title = "￥" + n.salePrice + i.title);
          var s = n.configTextList || {};
          i.image = s.ImgiconUrl || "", i.title = n.productName || "", i.subTitle = [], r.cateCode + "_" + r.cateSubCode == "9011_5" ? i.subTitle = e.salePointSummary111 && e.salePointSummary111.split("|") || [] : "9033" == r.cateCode ? i.subTitle = n && n.salePointSummary && n.salePointSummary.split("|") : r.cateCode + "_" + r.cateSubCode == "9011_30" ? (i.title = s.proRightsName, i.subTitle = s.salePointSummary && s.salePointSummary.split("|"), i.content = s.proIntroduce || "") : "9030" == r.cateCode && (i.image = "https://file.40017.cn/trainwechat/icon/gift-coupon-bg.png"), i.popImage = i.image, i.image = s.packHeadImgUrl, "9033" == r.cateCode && Number(n.marketPrice) > 0 ? i.title = "￥" + n.marketPrice + n.categoryName : Number(n.salePrice) > 0 && (i.title = "￥" + n.salePrice + i.title), i.cateCode = r.cateCode, i.cateName = r.cateName, i.outName = r.outName, i.salePrice = r.salePrice, i.marketPrice = r.marketPrice, t.push(i)
        }
      })), t.filter((function(e) {
        return !!e.content
      }))
    },
    getOriginItem: function(e) {
      try {
        return (this.data.combinationSeats || []).find((function(t) {
          var r = t.shelfDetails || [];
          return !(!t.subSkuInfos || !t.subSkuInfos.length) && !!r.find((function(t) {
            return e.shelfCode === t.shelfCode
          }))
        }))
      } catch (e) {}
    },
    computeAddValueList: function() {
      var r = this;
      return t(e().mark((function t() {
        var n, a, i, s, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              for (n = r.data.allAddValue || [], a = r.data.showIncreaseData || [], i = [], s = [], a.forEach((function(e) {
                  if (e.checked) {
                    var t = (e.products || []).map((function(e) {
                      return e.data
                    }));
                    s = s.concat(t), i.push(e)
                  }
                })), o = 0; o < n.length; o++) s.includes(n[o].data) || ("9049" === n[o].categoryType ? i.unshift(n[o]) : i.push(n[o]));
              r.setData({
                allAddValueList: i
              });
            case 7:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    checkWhetherSelected: function() {
      return this.data.showNewFlightAgreementText ? this.handleNewSelectedFn() : (this.data.isSelected || (this.isNeedToNext = !0, this.handleAgreementShow()), this.data.isSelected)
    },
    handleNewSelectedFn: function() {
      return !!this.data.caAgreement || (this.handleFlightAgreement(), !1)
    },
    handleAgreementSelect: function(e) {
      var t = this.data || {},
        r = t.transferType,
        n = t.isSelected,
        a = t.ffbook2OrderAB,
        s = (t.trafficType, t.wXxieyiAB);
      ["TT", "TTT", "TB", "BT"].indexOf(r) > -1 && (i.default.localStore.set("agreement", !n), ["A", "B"].includes(s) && i.default.localStore.set("agreementAB", !n)), "popMask" == e ? this.setData({
        isSelected: !0
      }) : this.setData({
        isSelected: !n
      }), "FF" == r && ["E", "F"].includes(a) && this.setData({
        showBubbleTip: !this.data.isSelected
      })
    },
    handleAgreementShow: function() {
      var e = this,
        t = this.selectComponent("#agreement-mask");
      t && t.setConfig({
        title: "订票服务协议",
        zIndex: 100,
        closeFn: function() {
          e.data.wXxieyi && d.pushEvent("B2xieyifucengguanbiclick")
        }
      }).show(), this.data.wXxieyi && d.pushEvent("B2xieyifucengshow")
    },
    handleAgreeNext: function() {
      var e = this.selectComponent("#agreement-mask");
      e && e.hide(), this.handleAgreementSelect("popMask"), this.isNeedToNext && (this.triggerEvent("agree"), this.isNeedToNext = !1), this.data.wXxieyi && d.pushEvent("B2xieyifucengclick")
    },
    handleFCheckContent: function(e) {
      var t = e.currentTarget.dataset.item;
      wx.navigateTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(t.ruleLink)
      })
    },
    handleCheckContent: function(e) {
      var t = ((e.currentTarget || {}).dataset || {}).item,
        r = ["TI", "IT"].includes(this.data.transferType),
        n = t || {},
        a = n.contentUrl,
        i = n.title,
        s = n.content,
        o = n.fileUrl;
      if (s && s.length > 0)
        if (["《火车票信息服务协议》", "《火车票汽车票购票须知》", "《火车票购票须知》"].includes(i) || r && o) wx.navigateTo({
          url: "/page/home/webview/webview?src=" + encodeURIComponent(r ? o : s)
        });
        else {
          var c = this.selectComponent("#content-mask");
          this.setData({
            currentAgreement: t
          }), c && c.setConfig({
            title: i,
            zIndex: 101
          }).show()
        }
      else {
        var u = this.data;
        u.transferType, u.trafficInfos, this.jump(a)
      }
    },
    handleCheckAddValue: function(r) {
      var a = this;
      return t(e().mark((function t() {
        var i, s, o, c, u, l, p, d, f, h, g, m, T, v, y;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("9011" !== (i = r.currentTarget.dataset.item).categoryType) {
                e.next = 25;
                break
              }
              if (e.prev = 2, !(i.configTextList && i.configTextList.productServiceDes ? i.configTextList.productServiceDes.replace(/&nbsp;/g, "") : i.productDescription ? i.productDescription.replace(/&nbsp;/g, "") : "")) {
                e.next = 7;
                break
              }
              return a.showInsDetail(i), e.abrupt("return");
            case 7:
              return s = [i.data], e.next = 10, a.getShelfDetail(s);
            case 10:
              if (o = e.sent, (c = o.productList || []) && c.length) {
                e.next = 14;
                break
              }
              return e.abrupt("return");
            case 14:
              if (u = c[0] && c[0].productDetail || "", l = JSON.parse(u)) {
                e.next = 18;
                break
              }
              return e.abrupt("return");
            case 18:
              return a.showInsDetail(l), e.abrupt("return");
            case 22:
              e.prev = 22, e.t0 = e.catch(2);
            case 24:
              return e.abrupt("return");
            case 25:
              if ("9049" !== i.categoryType) {
                e.next = 52;
                break
              }
              if (!(p = a.getOriginItem(i))) {
                e.next = 33;
                break
              }
              return d = a.handleFFData(p), a.setData({
                packageInfo: d
              }), a.giftBagTips = a.selectComponent("#giftBagTips"), a.giftBagTips && a.giftBagTips.showPopMasker(), e.abrupt("return");
            case 33:
              return e.prev = 33, f = [i.data], e.next = 37, a.getShelfDetail(f);
            case 37:
              if (h = e.sent, (g = h.productList || []) && g.length) {
                e.next = 41;
                break
              }
              return e.abrupt("return");
            case 41:
              return m = g.map((function(e) {
                var t = e.productDetail,
                  r = e.categoryType,
                  n = {};
                try {
                  n = JSON.parse(t)
                } catch (e) {}
                return {
                  cateCode: n.categoryType,
                  cateSubCode: n.insuranceType,
                  cateName: n.categoryName,
                  salePrice: n.salePrice,
                  marketPrice: n.marketPrice,
                  categoryType: r,
                  productDetail: t
                }
              })), T = a.handlePakageInfo({
                subSkuInfos: m
              }), v = n({
                packageList: T
              }, i), a.setData({
                packageInfo: v
              }), a.giftBagTips = a.selectComponent("#giftBagTips"), a.giftBagTips && a.giftBagTips.showPopMasker(), e.abrupt("return");
            case 50:
              e.prev = 50, e.t1 = e.catch(33);
            case 52:
              if (a.selectComponent("#additionalServices")) {
                e.next = 55;
                break
              }
              return e.abrupt("return");
            case 55:
              y = a.getShowIncreaseItem(i), a.additionalServices(y);
            case 57:
            case "end":
              return e.stop()
          }
        }), t, a, [
          [2, 22],
          [33, 50]
        ])
      })))()
    },
    showInsDetail: function(e) {
      try {
        var t = this.data.insMask;
        t.visible = !0, t.title = e.productName, t.content = e.configTextList && e.configTextList.productServiceDes ? e.configTextList.productServiceDes.replace(/&nbsp;/g, "") : e.productDescription ? e.productDescription.replace(/&nbsp;/g, "") : "", t.type = "default", t.currentData = {
          cancelBtnText: "",
          sureBtnText: "",
          showBtn: !1,
          spuCode: e.spuCode,
          checked: "1"
        }, this.setData({
          insMask: t
        })
      } catch (e) {}
    },
    getShowIncreaseItem: function(e) {
      var t = e && e.products && e.products[0],
        r = t.productName,
        n = t.segmentKeys,
        a = t.unit,
        i = (n && n[0] || "0").segmentIndex,
        s = e.products.some((function(e) {
          return e.segmentKeys && e.segmentKeys.some((function(e) {
            return 1 == e.segmentIndex
          }))
        })),
        o = e.products.some((function(e) {
          return e.segmentKeys && e.segmentKeys.some((function(e) {
            return 2 == e.segmentIndex
          }))
        })),
        c = s && o ? "共两程" : i ? "第" + i + "程" : "",
        u = 0,
        l = e.products[0].extendInfo.configTextList,
        p = e.products[0].imageText || {},
        d = (e.products[0].shopInfoList || []).length ? e.products[0].shopInfoList[0] : {};
      return e.products.map((function(e) {
        u += e.salePrice, e.checked = 0
      })), "9007" == e.categoryType && (u = e.products.reduce((function(e, t, r, n) {
        return e.salePrice < t.salePrice ? e : t
      })).salePrice), {
        checked: !0,
        shelfCode: e.shelfCode,
        categoryType: e.categoryType,
        categoryName: e.categoryName,
        productName: r,
        unit: a,
        subPTitle: c,
        salePrice: u,
        products: e.products,
        configTextList: e.products[0].extendInfo.configTextList,
        imageText: p,
        shopInfo: d,
        newUnit: p.unit || "份",
        salePointSummaryIsList: Array.isArray(l.salePointSummary),
        newSalePointSummaryIsList: Array.isArray(p.salePointSummary)
      }
    },
    getShelfDetail: function(r) {
      var n = this;
      return t(e().mark((function t() {
        var a, i, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, a = {
                header: {
                  serviceMethod: "BindingDetailSearch",
                  traceId: (0, c.uuid)(),
                  requestTime: (0, o.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss")
                },
                body: {
                  datas: r
                }
              }, e.next = 4, (0, s.getShelfDetailInfo)(a);
            case 4:
              return i = e.sent, u = i && i.data ? i.data : {}, e.abrupt("return", u.body || {});
            case 9:
              e.prev = 9, e.t0 = e.catch(0);
            case 11:
            case "end":
              return e.stop()
          }
        }), t, n, [
          [0, 9]
        ])
      })))()
    },
    getRefundchangeRules: function() {
      var r = this;
      return t(e().mark((function t() {
        var n, a, i, o, c, u, f, h, g, m, T, v, y, b, x;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = r.data, a = n.transferType, i = n.trueUnionFlightFlag, o = n.packageSalePrice, c = n.trafficInfos, f = "FT" === a || "TF" === a, h = (u = "FF" === a) ? i ? 5 : 4 : 1, g = c.filter((function(e) {
                return "F" === e.routeType
              })), m = {
                dcc: c[0].fromCityCode || c[1].fromCityCode,
                acc: c[1].toCityCode || c[0].toCityCode,
                segmentTags: g.map((function(e, t) {
                  return {
                    segmentType: h,
                    tag: e.seating.tag,
                    segmentIndex: t + 1
                  }
                })),
                tcc: c[0].toCityCode || c[1].toCityCode || "",
                linkTrackerId: l.traceId,
                showType: u ? 4 : 3,
                isHaveShareFlight: (g || []).some((function(e) {
                  return e.isCodeShareFlight
                }))
              }, (u || f) && (m.isTagSwitch = !!getApp().globalData.hxFlightSpeFieldHide, u && (m.transferType = i ? 1 : o ? 2 : 3), T = d.shortObj(g[0], "seating", {}), v = d.shortObj(g[1], "seating", {}), m.supplierInfo = {
                firstTrip: {},
                secondTrip: {}
              }, T && T.merchantNameFromIATA && (y = "TF" == a ? 1 : 0, m.supplierInfo.firstTrip = {
                snapshotTag: T.tag,
                iata: T.iata || "",
                merchantId: T.merchantId || "",
                merchantNameFromIATA: T.merchantNameFromIATA || "",
                merchantLogoFromIATA: T.merchantLogoFromIATA || "",
                line: c && c[y].fromCity + "-" + c[y].toCity
              }), v && v.merchantNameFromIATA && (m.supplierInfo.secondTrip = {
                snapshotTag: v.tag,
                iata: v.iata || "",
                merchantId: v.merchantId || "",
                merchantNameFromIATA: v.merchantNameFromIATA || "",
                merchantLogoFromIATA: v.merchantLogoFromIATA || "",
                line: c && c[1].fromCity + "-" + c[1].toCity
              })), e.next = 9, (0, s.getBaggageStatement)(m);
            case 9:
              b = e.sent, p(b) && (x = d.shortObj(b.data.result, null), r.setData({
                refundRules: x
              }), r.triggerEvent("rulesLoaded", {
                refundRules: x
              }));
            case 11:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    additionalServices: function(r) {
      var n = this;
      return t(e().mark((function t() {
        var a, i, s, o, c, u, l, p, d;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = n.selectComponent("#additionalServices")) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              if (i = r.shelfCode, s = r.categoryType, o = n.data, o.passengersLength, c = o.transferType, "HX-WECHAT-CX-HX-DDTX-P15" != i || "9024" != s || "FT" != c && "TF" != c) {
                e.next = 8;
                break
              }
              return a.additionalServices({
                selectedServiceItem: r,
                productDetailList: [r],
                passengersLength: n.data.passengers.length
              }), e.abrupt("return");
            case 8:
              return u = (r.products || []).map((function(e) {
                return e.data
              })), e.next = 11, n.getShelfDetail(u);
            case 11:
              if (l = e.sent, (p = l.productList || []) && p.length) {
                e.next = 15;
                break
              }
              return e.abrupt("return");
            case 15:
              d = p.map((function(e) {
                try {
                  return JSON.parse(e.productDetail)
                } catch (e) {}
              })).filter((function(e) {
                return !!e
              })), a.additionalServices({
                selectedServiceItem: r,
                productDetailList: d,
                passengersLength: n.data.passengers.length
              });
            case 17:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    getDealsInfo: function() {
      var r = this;
      return t(e().mark((function t() {
        var n, a, i, o, c, f, h, g, m, T, v, y, b, x, w, S, C, I, A, k;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = r.data, a = n.transferType, i = n.tempInfos, o = n.trafficInfos, c = void 0 === o ? [] : o, f = [], console.log(r.data.tempInfos, "tempInfos"), h = {}, g = [], m = ["TI", "IT"].includes(a), a.indexOf("F") > -1 && (c.forEach((function(e) {
                  if ("F" == e.routeType) {
                    var t = e.stageNo,
                      r = d.shortObj(e, "operateFlight.airlineCode", "");
                    ("FF" === a ? i.filter((function(e) {
                      return e.routeNo === t
                    })) : i).forEach((function(t) {
                      var r = d.shortObj(t, "flightInfo.carrierSubsidiaryAirline", {});
                      r.airlineCode && r.carriageSubAirline && g.push(r), e.carriageSubAirline && e.carriageSubAirline.airlineCode && g.push(e.carriageSubAirline)
                    })), r && g.push({
                      airlineCode: r,
                      carriageSubAirline: ""
                    }), e.airlineCode && g.push({
                      airlineCode: e.airlineCode,
                      carriageSubAirline: ""
                    })
                  }
                })), T = g.reduce((function(e, t) {
                  return e.find((function(e) {
                    return e.airlineCode === t.airlineCode && e.carriageSubAirline === t.carriageSubAirline
                  })) || e.push(t), e
                }), []), h.batchAirlines = T.map((function(e) {
                  return {
                    airline: e.airlineCode,
                    carriageSubAirline: e.carriageSubAirline
                  }
                }))), m && (v = [], c.forEach((function(e) {
                  "I" == e.routeType && v.push(e.airlineCode)
                })), h.airlines = v, h.iFlightLine = !0), !m) {
                e.next = 14;
                break
              }
              return e.next = 11, (0, s.getAgreementIFlightInfo)(h);
            case 11:
              e.t0 = e.sent, e.next = 17;
              break;
            case 14:
              return e.next = 16, (0, s.getAgreementInfo)(h);
            case 16:
              e.t0 = e.sent;
            case 17:
              y = e.t0, p(y) && (b = y.data || {}, x = [], w = b.airlineProtocols || [], C = (S = b || {}).flightnUserServiceAgreement, I = S.busUserServiceAgreement, S.lidianchi, A = l.apiHost + "/universal-wx/wx/#/protocol?noClose=1", m && (w = w.map((function(e) {
                return e.title = "《" + e.title + "》", e.contentUrl = e.fileUrl, e
              }))), "FF" == a && (f = x.concat(w)), ["TF", "FT", "TI", "IT"].includes(r.data.transferType) && (x.push({
                title: "《火车票信息服务协议》",
                content: A
              }), x.push({
                title: "《机票预订协议》",
                content: r.getDealsTxt(C || [])
              }), f = x.concat(w)), ("TB" == r.data.transferType || "BT" == r.data.transferType) && (f.push({
                title: "《火车票信息服务协议》",
                content: A
              }), f.push({
                title: "《火车票汽车票购票须知》",
                content: l.h5Host + "/hcpzt/vitamin/instructions/tc?type=qp&showType=5"
              }), f.push({
                title: "《汽车票预订服务协议》",
                content: r.getDealsTxt(I)
              }), f.push({
                title: "用户违规行为与法律责任须知",
                contentUrl: l.assetsHost + "/trainwechat/hx/pdf/userlawbyout.pdf"
              })), ["TTT", "TT", "T"].includes(r.data.transferType) && (f.push({
                title: "《火车票信息服务协议》",
                content: A
              }), f.push({
                title: "《火车票购票须知》",
                content: l.h5Host + "/hcpzt/vitamin/instructions/tc?type=pq"
              }), f.push({
                title: "用户违规行为与法律责任须知",
                contentUrl: l.assetsHost + "/trainwechat/hx/pdf/userlawbyout.pdf"
              }), k = (0, u.getTrafficType)(c || [], r.data.trafficType) || "TT", d.pushEvent("hxwx-new-txy-fwxy-yhwg-show", {
                trafficType: k
              }, "用户违规协议-曝光", "服务协议模块")), c.some((function(e) {
                return "T" == e.routeType && ("香港西九龙" == e.fromStation || "香港西九龙" == e.toStation)
              })) && (r.setData({
                hkAgreement: !0
              }), f.push({
                title: "个人信息跨境传输同意函",
                contentUrl: l.assetsHost + "/trainwechat/miniapp/pdf/traincrossagree.pdf"
              })), r.setData({
                agreementData: f
              }));
            case 19:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    getDealsTxt: function(e) {
      return "<div>" + e.map((function(e) {
        return "<div>" + e + "</div>"
      })).join("") + "</div>"
    },
    jump: function(e) {
      var t = this;
      if (e) {
        var r = e.split(".").pop().split("?").shift().toLowerCase();
        ["doc", "docx", "xls", "xlsx", "ppt", "pptx", "pdf"].indexOf(r) > -1 ? (wx.showLoading(), wx.downloadFile({
          url: e,
          success: function(r) {
            wx.hideLoading(), wx.openDocument({
              filePath: r.tempFilePath,
              success: function() {},
              fail: function() {
                t.failToH5(e)
              }
            })
          },
          fail: function() {
            wx.hideLoading()
          }
        })) : this.failToH5(e)
      }
    },
    failToH5: function(e) {
      var t = "/page/mergeTrain/webapp/h5webview/h5webview?needwrap=0&src=" + encodeURIComponent(e);
      wx.navigateTo({
        url: t
      })
    },
    handleEvent: function(e) {
      var t = this.data,
        r = t.tempSerialId,
        n = t.trafficType;
      d.pushEvent(e, {
        trafficType: n,
        provisionalorder: r
      })
    },
    handleFlightCA: function() {
      var r = this;
      return t(e().mark((function t() {
        var n, a, i, s, o, c, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              n = r.data, a = n.trafficInfos, i = n.airlineCodeConfig, s = n.transferType, ["TF", "FF", "FT"].includes(s) && (i && i.type ? (o = i.type, c = i.airlineCodeList, u = {
                OPERATE: function(e) {
                  return c.includes(e.operateFlight && e.operateFlight.airlineCode)
                },
                ALL: function(e) {
                  return c.includes(e.operateFlight && e.operateFlight.airlineCode) || c.includes(e.airlineCode)
                },
                SALE: function(e) {
                  return c.includes(e.airlineCode)
                }
              } [o] || function() {
                return !1
              }, a.some(u) ? (r.setData({
                showNewFlightAgreementText: !0
              }), r.getRefundchangeRules()) : "FF" === s && r.getRefundchangeRules()) : "FF" === s && r.getRefundchangeRules());
            case 3:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    handleFlightAgreement: function() {
      var e = this.data || {},
        t = e.refundRules,
        r = e.agreementData;
      this.triggerEvent("handleFlightAgreement", {
        refundRules: t,
        agreementData: r
      })
    }
  }
});