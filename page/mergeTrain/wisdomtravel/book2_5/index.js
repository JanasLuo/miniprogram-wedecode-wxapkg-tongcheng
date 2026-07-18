require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/typeof");

function n(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a(e) {
  if (Array.isArray(e)) {
    for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
    return n
  }
  return Array.from(e)
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function a(i, r) {
        try {
          var s = t[i](r),
            o = s.value
        } catch (e) {
          return void n(e)
        }
        return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var r = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (e[a] = n[a])
    }
    return e
  },
  s = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var a = t[n];
        a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(e, a.key, a)
      }
    }
    return function(t, n, a) {
      return n && e(t.prototype, n), a && e(t, a), t
    }
  }(),
  o = require("../common/js/api/common"),
  c = n(require("../common/js/config")),
  u = require("../common/js/util"),
  d = require("../common/js/date"),
  l = require("../common/js/http/tool"),
  h = require("../common/js/api/index"),
  p = require("../common/js/bookOrder"),
  f = n(require("../common/js/storage")),
  m = require("../common/js/shelf"),
  g = require("../common/js/autoBindShelf"),
  T = require("../common/js/workTime"),
  y = require("../common/js/math"),
  C = require("../common/js/trackEvent"),
  k = require("../../../mergeTraincommon/new/store/store"),
  x = n(require("./behaviors/abCache")),
  b = n(require("../book2/behaviors/ttMiles.js")),
  v = n(require("../book2/behaviors/predictPrice.js")),
  P = n(require("../book2/behaviors/bookCommon.js")),
  D = n(require("../book1_5/behaviors/sessionId.js")),
  I = require("../../../mergeTraincommon/new/script/enum"),
  S = n(require("../book2/behaviors/passengerMatchShelf")),
  w = require("../../../mergeTraincommon/new/script/base"),
  X = require("../../../mergeTraincommon/new/script/tPage.js"),
  F = (require("../../../../util/regenerator-runtime.js"), require("../../../mergeTraincommon/script/user.js")),
  H = require("../../../mergeTraincommon/script/tUtil"),
  A = require("../../../../util/common"),
  _ = require("./behaviors/FFInsurance"),
  E = require("../book2/behaviors/payment"),
  N = require("../../../../util/util.js"),
  L = getApp({
    allowDefault: !0
  }),
  B = {
    "12306split": "分开预订",
    "12306splitToCombine": "一键预订",
    "12306youxiang": "一键预订",
    fast: "极速预订",
    normal: "普通预订"
  },
  M = ["9011_2", "9011_3", "9011_5", "9011_8", "9011_9", "9011_27", "9011_33"],
  O = function(n) {
    function X(n) {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, X);
      var s = function(e, n) {
        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !n || "object" != t(n) && "function" != typeof n ? e : n
      }(this, (X.__proto__ || Object.getPrototypeOf(X)).call(this, n));
      return s.behaviors = [_, E, x.default, b.default, v.default, D.default, P.default, S.default], s.data = {
        isInit: !1,
        isShowProgress: !1,
        orderProgress: {},
        isShowConflict: !1,
        shelfMain: {},
        serviceList: [],
        popServiceData: {},
        btnServiceData: {},
        refundInsRoute: "",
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
        bookParams: {},
        transferType: "",
        bookType: "",
        routeIndex: 1,
        popVisible: !1,
        policyholder: null,
        isShowVoucher: !1,
        checkedVoucher: null,
        initCoupon: !1,
        voucherText: "",
        coupon: "",
        submitType: "normal",
        monthCard: null,
        crossrequestid: "",
        tipIconVisible: !1,
        zIndex: 100,
        navTitle: "",
        isSetData: !1,
        tempInfos: [],
        ffPackageYxPrice: 0,
        packageOrderForm: "",
        isShowFailConfirm: !1,
        failConfirmConfig: {},
        failConfirmMsg: "下单失败",
        trueUnionFlightFlag: !1,
        flightCoupon: "",
        priceTips: "",
        milePrice: 0,
        mileRules: {},
        packageProduct: 0,
        skipRepeat: 0,
        FFInsOp: "Z",
        linkOrderNo: null,
        isLaosTrain: !1,
        bindingShelfs: [],
        selectedInsShelf: !1,
        hasC5DoubleBtn: !1,
        multiFlag: 0,
        hasDBMonthCardFlag: !1,
        cardNoLoseAB: !1
      }, s.initData = function() {
        var t = i(e().mark((function t(n) {
          var a, s, o, c, d, l, h, m, g, T, y, C, x, b, v, P, D, I, S, w, X, _, E, N, L, B, M, O, R, W, V, j, q, U, z, K, Y, Q, G, J, Z, $, ee, te, ne, ae, ie, re, se, oe, ce = this;
          return e().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                a = f.default.get("book2") || {}, s = F.getTrainUser() || {}, o = a.passengers, c = a.planInfo, d = a.routes, l = a.transferType, h = a.phone, m = a.choosedSeats, g = a.allAddValue, T = a.selectedWo, y = a.refId, C = a.planCode, x = a.chooseEleSeat, b = a.chooseSameBox, v = a.crossrequestid, P = a.tempInfos, D = a.ffPackageYxPrice, I = a.packageOrderForm, S = a.trueUnionFlightFlag, w = a.flightCoupon, X = a.packageProduct, _ = a.registerMembers, E = a.promotionsList, N = a.milePrice, L = a.mileRules, B = a.orderType, M = a.isLaosTrain, O = a.bindingShelfs, R = a.childBabyCount, W = a.packageProductType, V = a.ruleCode, j = a.hxTicketcheck, q = a.noBianjieEntranceYejianAB, U = a.workTimeMsg, z = a.noPasswordPayEligible, K = a.comDirectDebit, Y = a.hXmianmiAB, Q = a.cardNoLoseAB, G = a.stpBlockCodeList, J = c && c.linkOrderNo;
                try {
                  this.book2AllAddValue = JSON.parse(JSON.stringify(a.allAddValue || []))
                } catch (e) {}
                return Z = n.bookType, $ = n.supportBook2UserRights, ee = n.splitToMergeFalg, te = n.multiFlag, ne = n.routeIndex || 1, ae = "12306split" === Z, this.getFFInsOpAB(), this.getPriceNormalizeConf("book2_5", Z, d, ee), t.next = 12, this.getShelfInfoAB();
              case 12:
                $ && (ie = a.userRightsData || {}, re = ie.trainCoupon, se = ie.useTTMiles, oe = ie.loginPromition, re && this.setData({
                  coupon: re
                }), se && se.discount && this.setData({
                  useTTMiles: se
                }), oe && oe.valuePrice && this.setData({
                  loginPromition: oe
                })), this.setData({
                  trainUserInfo: s,
                  is12306Split: ae,
                  bookType: Z,
                  routeIndex: Number(ne),
                  passengers: o,
                  planInfo: c,
                  routes: d,
                  transferType: l,
                  bookParams: a,
                  phone: h,
                  choosedSeats: m,
                  chooseSameBox: b,
                  allAddValue: this.book2AllAddValue,
                  selectedWo: T,
                  refId: y,
                  chooseEleSeat: x,
                  orderProgress: (0, p.handleOrderProgress)({
                    routes: d,
                    is12306Split: ae,
                    routeIndex: ne,
                    passengers: o,
                    splitToMergeFalg: ee,
                    stpBlockCodeList: G
                  }),
                  planCode: C,
                  crossrequestid: v,
                  navTitle: "FF" == l ? "保险与增值服务" : "优享服务",
                  isSetData: !0,
                  tempInfos: P,
                  ffPackageYxPrice: D,
                  packageOrderForm: I,
                  trueUnionFlightFlag: S,
                  flightCoupon: w,
                  packageProduct: X,
                  registerMembers: _,
                  promotionsList: E,
                  milePrice: N,
                  mileRules: L,
                  linkOrderNo: J,
                  orderType: B,
                  bindingShelfs: O,
                  childBabyCount: R,
                  isLaosTrain: !!M,
                  packageProductType: W,
                  ruleCode: V,
                  isMultiSameTrain: !!n.isMultiSameTrain,
                  hxTicketcheck: j,
                  supportBook2UserRights: !!n.supportBook2UserRights,
                  splitToMergeFalg: !!ee,
                  multiFlag: 1 == te,
                  channelCode: this.options.channelCode,
                  noBianjieEntranceYejianAB: q,
                  workTimeMsg: U,
                  isDetailgaiban: this.options.isDetailgaiban || !1,
                  noPasswordPayEligible: z,
                  comDirectDebit: K,
                  hXmianmiAB: Y,
                  cardNoLoseAB: Q,
                  stpBlockCodeList: G
                }, i(e().mark((function t() {
                  var a, i, s, o, h, p, f;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return ce.initShelfInfo(), "FF" == l ? ce.getFFOrderFailConfigText() : ce.initTrainCoupon(), ce.pushEventParams = {
                          sameTraffic: d.length > 1 && d[0].sameTrain,
                          isSale: d.length > 1 && ("2" !== d[0].saleFlag || "2" !== d[1].saleFlag || "3" !== d[0].saleFlag || "3" !== d[1].saleFlag),
                          orderIndex: "12306split" === Z ? ne : "",
                          freeSeat: (d || []).map((function(e) {
                            return (e.seating || {}).berthSelectable
                          })),
                          orderID: J,
                          tdName: c && c.tdName || "",
                          product: g && g.length ? g.map((function(e) {
                            return {
                              skucode: e.skuCode,
                              spucode: e.spuCode,
                              categoryType: e.categoryType,
                              shelfcode: e.shelfCode
                            }
                          })) : []
                        }, a = ce.data, i = a.serviceList, a.shelfMain, i.map((function(e) {
                          return {
                            skucode: e.skuCode,
                            spucode: e.spuCode,
                            categoryType: e.categoryType,
                            shelfcode: e.shelfCode
                          }
                        })), s = ce.addTTEventParams() || {}, o = r({
                          fromCity: d[ae ? ne - 1 : 0].fromCity,
                          toCity: d[ae ? ne - 1 : d.length - 1].toCity,
                          fromDate: d[ae ? ne - 1 : 0].fromDateTime
                        }, ce.pushEventParams, {
                          orderType: B,
                          product: g.map((function(e) {
                            return {
                              skucode: e.skuCode,
                              spucode: e.spuCode,
                              categoryType: e.categoryType,
                              shelfcode: e.shelfCode
                            }
                          })),
                          outRefid: ce.options.outRefid || "",
                          internationalTraffic: ce.data.isLaosTrain,
                          transferType: l,
                          subType: ce.options.subType
                        }, s), h = {}, ["TTT", "TT"].includes(l) && (o.channelCode = n.channelCode || "", o.segmentType = n.segmentType || "", (h = k.trainStore.getStore("commonTrack") || {}).loginDetail = (0, u.getLoginDetailTrack)()), getApp().globalData._hxBk1MaxDiscountAmount && (o.B1youhuiTag = "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元"), ce.pushCommonEvent("hxwx-new-txy-zzfw-show", r({}, o, h)), e.next = 13, ce.getTtbookPriceParam({});
                      case 13:
                        p = e.sent, ce.pushCommonEvent("hxzhengzhipage-zhekouka-submit-show", Object.assign({}, o, p)), f = {
                          segmentType: n.segmentType || "",
                          channelCode: n.channelCode || ""
                        }, A.page(H.getCurrPageUrl() + "?wxrefid=" + ce.data.refId, 2049, H.getPrevPageUrl(), "", "", "", "", ce.data.refId, "", "", "", "", JSON.stringify(f)), H.pushEvent("newhxkk-book2.5page-show");
                      case 18:
                      case "end":
                        return e.stop()
                    }
                  }), t, ce)
                })))), this.getPriceNormalization();
              case 15:
              case "end":
                return t.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.get12306SensitiveTrackValue = function() {
        var e = this.data,
          t = e.passengers,
          n = void 0 === t ? [] : t,
          a = e.transferType,
          i = e.planInfo,
          r = void 0 === i ? {} : i,
          s = e.coupon,
          o = e.flightCoupon,
          c = e.milePrice,
          u = void 0 === c ? 0 : c,
          d = e.useTTMiles,
          l = e.loginPromition,
          h = this.getShelfAll(),
          f = n.some((function(e) {
            return e && e.is12306 && e.cardNo && e.cardNo.indexOf("*") > -1
          })),
          m = !!(s || o || u > 0 || d && d.discount > 0 || l && l.valuePrice > 0);
        return {
          is12306chupiao: !(0, p.getIsEticketStatus)(h),
          chengketuomin: f,
          addyouhui: m,
          addProduct: h.length > 0,
          channelCode: this.options.channelCode || "",
          trafficType: r.trafficType || a || ""
        }
      }, s.push12306SensitiveShowTrack = function() {
        H.pushEvent("HX12306chengketuomin-show", this.get12306SensitiveTrackValue())
      }, s.addTTEventParams = function() {
        var e = this.data,
          t = e.allAddValue,
          n = void 0 === t ? [] : t,
          a = e.planInfo,
          i = void 0 === a ? {} : a,
          r = e.routes,
          s = void 0 === r ? [] : r,
          o = e.transferType,
          c = void 0 === o ? "" : o,
          u = e.bookType,
          d = void 0 === u ? "" : u;
        if ("TT" != c && "TTT" != c) return {};
        var l = {
            "12306split": "0y12306fkyd",
            "12306youxiang": "5y12306yjyd",
            fast: "15dzkpbjsydzxxzy",
            normal: "10yptydzxxzy",
            prebook: "12306ydyyq"
          },
          h = n.find((function(e) {
            return e.huiXingMutexCode == l[d]
          })) || {};
        return {
          payPrice: this.payTotalPrice,
          ticketPrice: i.totalPrice,
          ticketPriceList: s.map((function(e) {
            return (e.seating || {}).price
          })),
          tdPrice: h.salePrice,
          tdTotalPrice: Number(h.salePrice) * Number(s.length),
          studentPrice: s.reduce((function(e, t) {
            return e + ((t.seating || {}).stuPrice || 0)
          }), 0),
          childrenPrice: s.reduce((function(e, t) {
            return e + ((t.seating || {}).chdPrice || 0)
          }), 0)
        }
      }, s.getTtbookPriceParam = function() {
        var t = i(e().mark((function t(n, a) {
          var i;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (["TT", "TTT"].includes(this.data.transferType)) {
                  e.next = 3;
                  break
                }
                return e.abrupt("return", n);
              case 3:
                return i = B[this.data.bookType], this.data.is12306Split && (i += this.data.routeIndex.toString()), n.channel = i, "免登录预订" === this.data.planInfo.tdName && (n.channel = "普通预订"), n.test = "A", e.abrupt("return", n);
              case 9:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, n) {
          return t.apply(this, arguments)
        }
      }(), s.getSaleInfo = function(e, t) {
        var n = e && e.map((function(e) {
            var n = e || {},
              a = n.salePrice,
              i = n.extendInfo,
              s = n.skuCode,
              o = n.spuCode,
              c = i || {},
              u = c.maxDay,
              d = c.minDay,
              l = c.unit,
              h = c.configTextList;
            return r({
              saleInfo: [{
                salePrice: a,
                unit: l,
                maxDay: u,
                minDay: d,
                skuCode: s,
                spuCode: o,
                shelfCode: t
              }],
              shelfCode: t,
              configTextList: h
            }, e)
          })) || [],
          a = [],
          i = new Map;
        this.insuranceTypes = this.insuranceTypes || [], this.insuranceTypes = this.insuranceTypes.concat(n);
        for (var s = function(e) {
            if (i.has(n[e].insuranceType)) {
              var t = a.findIndex((function(t) {
                return t.insuranceType == n[e].insuranceType
              }));
              a[t].saleInfo.push(n[e].saleInfo[0]), a[t].saleInfo[0].checked = !0
            } else i.set(n[e].insuranceType, !0), a.push(n[e])
          }, o = 0; o < n.length; o++) s(o);
        return a.forEach((function(e) {
          e.configTextList = e.configTextList || {};
          var t = {
            salePointSummary: e.configTextList.salePointSummary || "",
            salePointSummary1: e.configTextList.salePointSummary1 || "",
            salePointSummary2: e.configTextList.salePointSummary2 || ""
          };
          if (e.extendInfo.sellingPoint)
            for (var n in e.extendInfo.sellingPoint)
              for (var a in t) t[a] && (t[a] = t[a].replace(n, '<span class="light-txt">' + e.extendInfo.sellingPoint[n] + "</span>"));
          for (var i in e.subTitleInfo = [], t) t[i] && e.subTitleInfo.push(t[i])
        })), a
      }, s.setServiceItem = function(e, t) {
        var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          a = this.data,
          i = a.is12306Split,
          s = a.routeIndex,
          o = e.extendInfo,
          c = o || {},
          u = c.configTextList,
          d = c.insuranceIntroduce,
          l = c.compensateNotice,
          h = c.compensateNoticeUrl,
          p = u || {},
          f = p.salePointSummary;
        p.productServiceDes, l && "FF" !== this.data.transferType ? u.productServiceDes = l + (h || "") : d && (u.productServiceDes = (0, m.handleInsuranceIntroduce)({
          shelfCode: t,
          insuranceIntroduce: d,
          products: n,
          is12306Split: i,
          routeIndex: s
        }));
        var g = !1;
        g = Array.isArray(f) ? f.map((function(e) {
          return e.text
        })) : f && f.split("<br/>");
        var T = r({}, e, {
          products: n,
          shelfCode: t,
          salePointSummaryArr: g,
          configTextList: u || {}
        });
        return T.configTextList.priceText = "¥" + e.salePrice + "/" + e.unit, {
          serviceItem: T,
          configTextList: u
        }
      }, s.fetchAutoBindShelf = function() {
        var t = i(e().mark((function t(n) {
          var a, i, r, s, o, c, u, d, l, h, p, f;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a = this.data, i = a.passengers, r = void 0 === i ? [] : i, s = a.bookType, o = a.planInfo, c = void 0 === o ? {} : o, u = a.routes, d = void 0 === u ? [] : u, l = this.getRouteInfoByShelf(), l.length > 0 && l.every((function(e) {
                    return 4 === e.tripType
                  })) && r.length && !(0, g.isGrabOrPrebookScene)({
                    bookType: s,
                    planInfo: c,
                    routes: d
                  })) {
                  e.next = 7;
                  break
                }
                return this.__autoBindShelf = [], this.__autoBindSign = "", e.abrupt("return");
              case 7:
                if (h = r.map((function(e) {
                    return e.cardNo
                  })).join(",") + "|" + l.map((function(e) {
                    return e.carryNo
                  })).join(","), this.__autoBindSign !== h || !(this.__autoBindShelf || []).length) {
                  e.next = 10;
                  break
                }
                return e.abrupt("return");
              case 10:
                return this.__autoBindSign = h, p = r.map((function(e) {
                  return {
                    passengerType: e.pType,
                    birthday: e.birthday,
                    idType: e.cardType,
                    idCard: e.cardNo
                  }
                })), e.next = 14, (0, g.requestAutoBindShelf)({
                  shelfCode: g.AUTO_BIND_SHELF_CODE.BOOK2_5,
                  reqSource: 6,
                  passengers: p,
                  tripSegments: l
                });
              case 14:
                f = e.sent, this.__autoBindShelf = f || [], !n && this.setPriceDetail && this.setPriceDetail();
              case 17:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.initShelfInfo = i(e().mark((function t() {
        var n, a, i, s, c, u, d, l, h, p, f, g, T, x, b, v, P, D, I, S, w, X, F, A, _, E, N, L, B, M, O, R, W, V, j = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return this.insuranceTypes = [], n = this.data, a = n.passengers, i = void 0 === a ? [] : a, s = n.is12306Split, c = n.routeIndex, u = n.bookType, d = n.transferType, l = n.planInfo, h = n.trueUnionFlightFlag, n.multiFlag, p = this.getRouteInfoByShelf(), f = this.getShelfAll(), g = ["HX-WECHAT-CX-HX-DDTX2-P1", "HX-WECHAT-CX-HX-DDTX2-P2", "HX-WECHAT-CX-HX-DDTX2-P3", "HX-WECHAT-CX-HX-DDTX2-P4", "HX-WECHAT-CX-HX-DDTX2-W6", "HX-WECHAT-CX-HX-DDTX2-C5", "HX-WECHAT-CX-HX-DDXQ1DZF-P1", "HX-WECHAT-CX-HX-DDXQ1DZF-W2", "HX-WECHAT-CX-HX-DDTX2-P12", "HX-WECHAT-CX-HX-DDTX2-P13"], "12306split" == u ? g = g.filter((function(e) {
                return "HX-WECHAT-CX-HX-DDTX2-P3" !== e
              })) : "FF" == d && (g = 1 == l.productGroupType ? ["HX-WECHAT-CX-HX-DDTX2-P7", "HX-WECHAT-CX-HX-DDTX2-W8"] : ["HX-WECHAT-CX-HX-DDTX2-P9", "HX-WECHAT-CX-HX-DDTX2-W10"]), T = f.map((function(e) {
                var t = e.extendInfo && e.extendInfo.attach12306,
                  n = e.extendInfo && e.extendInfo.subSkuInfos || "";
                return {
                  categoryType: e.categoryType,
                  checkedSkuList: [{
                    attach12306: t,
                    spuCode: e.spuCode || "",
                    sellPrice: e.salePrice || 0,
                    skuCode: e.skuCode || "",
                    subSkuInfos: JSON.stringify(n)
                  }]
                }
              })), x = p.every((function(e) {
                return 4 === e.tripType
              })), b = this.data.isMultiSameTrain, v = x ? this.getIdentificationCode(s, b, this.options.bookType, this.options.channelCode) : void 0, P = {
                businessScope: 70,
                reqSource: 6,
                shelfType: "1",
                saleState: "0",
                shelfCodes: g,
                passengers: i.map((function(e) {
                  return {
                    passengerType: e.pType,
                    birthday: e.birthday,
                    idType: e.cardType,
                    idCard: e.cardNo
                  }
                })),
                tripSegments: p,
                checkedProducts: T,
                paramExt: {
                  identificationCode: v,
                  wxEntrance: getApp().globalData.scene
                }
              }, "FF" == d && (P.paramExt = {
                locCityName: "",
                locLat: 0,
                locLon: 0,
                routeType: 4,
                insRichText: "FF" === d
              }), P.diyIsClosed = H.getStorage("diyIsClosed"), D = !1, e.next = 16, (0, o.getShelfInfo)(P);
            case 16:
              200 === (I = e.sent).code && I.data && I.data.shelfDetails && I.data && I.data.shelfDetails && (this.__shelfUuid = I.data.uuid, this.__shelfTraceId = I.data.traceId || k.trainStore.getStore("tTraceId") || "", S = {}, w = [], X = [], F = [], A = [], _ = I.data.shelfDetails.filter((function(e) {
                return !["HX-WECHAT-CX-HX-DDTX2-P12", "HX-WECHAT-CX-HX-DDTX2-P13"].includes(e.shelfCode)
              })) || [], E = I.data.shelfDetails.find((function(e) {
                return "HX-WECHAT-CX-HX-DDTX2-P12" === e.shelfCode
              })), N = I.data.shelfDetails.find((function(e) {
                return "HX-WECHAT-CX-HX-DDTX2-P13" === e.shelfCode
              })), E && _.unshift(E), N && _.push(N), _.forEach((function(e) {
                var t = e.shelfCode,
                  n = e.productCategories;
                if (n.length)
                  for (var a = [n[0]], i = function(e) {
                      var i = a[e],
                        o = i.products,
                        u = i.categoryType,
                        l = i.categoryName;
                      "HX-WECHAT-CX-HX-DDTX2-W6" !== t && "HX-WECHAT-CX-HX-DDTX2-W8" !== t && "HX-WECHAT-CX-HX-DDTX2-W10" !== t && j.trackNewShelfSeat("show", o || [], t);
                      var h = function(e) {
                        if ((e || []).length) {
                          var n = e[0] || {},
                            a = n.extendInfo,
                            i = (n.spuCode, a || {}),
                            o = i.configTextList,
                            h = i.insuranceIntroduce,
                            p = i.subSkuInfos,
                            f = void 0 === p ? [] : p,
                            g = i.compensateNotice,
                            T = i.compensateNoticeUrl,
                            y = void 0 === T ? "" : T,
                            k = o || {},
                            x = k.salePointSummary,
                            b = k.productServiceDes;
                          if (f.length && f.find((function(e) {
                              return e.cateCode.indexOf("9011") > -1
                            })), g && "FF" !== d) {
                            var v = g + y;
                            o.productServiceDescription = b ? "" + v + b : v
                          } else if (h) {
                            var P = (0, m.handleInsuranceIntroduce)({
                              shelfCode: t,
                              insuranceIntroduce: h,
                              products: e,
                              is12306Split: s,
                              routeIndex: c
                            });
                            o.productServiceDescription = b ? "" + P + b : P
                          }
                          var I;
                          I = Array.isArray(x) ? x.map((function(e) {
                            return e.text
                          })) : x && x.split("<br/>");
                          var _ = r({}, n, {
                            products: e,
                            shelfCode: t,
                            salePointSummaryArr: I,
                            categoryName: l,
                            configTextList: o || {}
                          });
                          if (_.configTextList.priceText = "¥" + n.salePrice + "/" + n.unit, "FF" == d) {
                            if ("9049" == _.categoryType) _.extendInfo.subSkuInfos.find((function(e) {
                              return "9011" == e.cateCode
                            })) && (_._categoryType = "9011");
                            else if ("9011" != _.categoryType) {
                              var E = e.some((function(e) {
                                  return e.segmentKeys && e.segmentKeys.some((function(e) {
                                    return 1 == e.segmentIndex
                                  }))
                                })),
                                N = e.some((function(e) {
                                  return e.segmentKeys && e.segmentKeys.some((function(e) {
                                    return 2 == e.segmentIndex
                                  }))
                                })),
                                L = (e && e[0]).segmentKeys,
                                B = (L && L[0] || "0").segmentIndex;
                              _.subPTitle = E && N ? "共两程" : B ? "第" + B + "程" : ""
                            }
                            var M = function(e, n) {
                              "HX-WECHAT-CX-HX-DDTX2-P7" === t || "HX-WECHAT-CX-HX-DDTX2-P9" === t ? X.push(e) : ("HX-WECHAT-CX-HX-DDTX2-W8" === t || "HX-WECHAT-CX-HX-DDTX2-W10" === t) && F.push(e)
                            };
                            if ("9011" == u)
                              for (var O = j.getSaleInfo(e, t) || [], R = 0; R < O.length; R++) {
                                var W = j.setServiceItem(O[R], t);
                                W.serviceItem.selectedInsTypeId = 0, M(W.serviceItem)
                              } else M(_)
                          } else if ("HX-WECHAT-CX-HX-DDTX2-P1" === t)(S = _).isTrainTicketPackage = !0, S.configTextList.recommendPoint = o.recommendPoint && o.recommendPoint.split("<br>") || [], S.configTextList.selectedQuantityCount = o && o.selectedQuantity && new Array(Number(o.selectedQuantity) || 0).fill(""), (0, C.setTrackPoint)("hx-zengzhipage-show", "增值页面-曝光", _);
                          else if ("HX-WECHAT-CX-HX-DDTX2-P2" === t || "HX-WECHAT-CX-HX-DDTX2-P3" === t || "HX-WECHAT-CX-HX-DDTX2-P4" === t || "HX-WECHAT-CX-HX-DDTX2-P12" === t || "HX-WECHAT-CX-HX-DDTX2-P13" === t) {
                            if (_.insurancePubPID = !0, ["HX-WECHAT-CX-HX-DDTX2-P12", "HX-WECHAT-CX-HX-DDTX2-P13"].includes(t) && (_.insurancePubPID = j.isInsPubPid(_), _.configTextList.bannerImgUrl = o.recommendIconUrl, _.configTextList.priceText = "¥" + n.salePrice + (o.unit || "")), "HX-WECHAT-CX-HX-DDTX2-P4" === t) {
                              var V = "";
                              e.map((function(e) {
                                e.segmentKeys && e.segmentKeys.forEach((function(t) {
                                  s && t.segmentIndex != c || (1 == t.segmentIndex ? V = "第1程 ¥" + e.salePrice + "/" + e.unit + V : 2 == t.segmentIndex && (V += " 第2程 ¥" + e.salePrice + "/" + e.unit))
                                }))
                              })), _.configTextList.priceText = V
                            }
                            w.push(_), "HX-WECHAT-CX-HX-DDTX2-P3" === t && H.pushEvent("hxtianxiepage-yanwuxiantuijian-show"), (0, C.setTrackPoint)("hx-zengzhipage-show", "增值页面-曝光", _)
                          } else "HX-WECHAT-CX-HX-DDTX2-W6" === t ? F.push(_) : "HX-WECHAT-CX-HX-DDTX2-C5" === t && (A.push(_), D = !0)
                        }
                      };
                      if (["HX-WECHAT-CX-HX-DDTX2-W6"].indexOf(t) > -1) {
                        for (var p = 0; p < n.length; p++) {
                          var f = n[p];
                          f && h(f.products)
                        }
                        F.sort((function(e, t) {
                          return e.priority - t.priority
                        }))
                      } else h(o)
                    }, o = 0; o < a.length; o++) i(o)
              })), L = null, "FF" != d && I.data && I.data.rightsList && I.data.rightsList.length && ((L = I.data.rightsList.find((function(e) {
                return "9520" === e.categoryType
              }))) && ((B = L.products[0]).salePrice = 0, M = B.extendInfo.rights[0].rightsDeduction, L = r({
                _type: "monthCard"
              }, B, {
                shelfCodes: "",
                products: L.products,
                salePointSummaryArr: [],
                configTextList: {},
                useExtJson: M ? JSON.stringify({
                  discountDes: (0, y.multiply)(M, 10) + "折优惠"
                }) : ""
              }))), "FF" == d && (X.sort((function(e, t) {
                return e.priority - t.priority
              })), F.sort((function(e, t) {
                return e.priority - t.priority
              })), F = F.map((function(e) {
                return e.configTextList = e.configTextList || {}, e.configTextList.recommendPoint = e.configTextList.recommendPoint && e.configTextList.recommendPoint.split("#") || [], e
              })), X.length && (O = X[0].configTextList, (S = X[0]).selectedInsTypeId = 0, S.configTextList.recommendPoint = O.recommendPoint && O.recommendPoint.split("#") || [], S.configTextList.selectedQuantityCount = O && O.selectedQuantity && new Array(Number(O.selectedQuantity)).fill(""), S.products && 2 == S.products.length && (S.salePrice = S.products[0].salePrice + S.products[1].salePrice), X.slice(1).forEach((function(e) {
                w.push(e)
              })))), R = !1, A.length && (A[0].configTextList.salePointSummary1 = "", R = !1), this.setData({
                shelfMain: S,
                serviceList: w,
                monthCard: L,
                popServiceList: F,
                btnServiceData: "FF" != d ? A[0] : null,
                hasDBMonthCardFlag: R
              }, (function() {
                var e = 1,
                  t = [];
                if (S) {
                  var n = S,
                    a = n.skuCode,
                    i = n.spuCode,
                    r = n.salePrice,
                    s = n.categoryType,
                    o = n.shelfCode;
                  t.push({
                    position: e,
                    skuCode: a,
                    spuCode: i,
                    salePrice: r,
                    categoryType: s,
                    shelfCode: o
                  }), e++
                }
                if (w.forEach((function(n) {
                    var a = n.skuCode,
                      i = n.spuCode,
                      r = n.salePrice,
                      s = n.categoryType,
                      o = n.shelfCode;
                    t.push({
                      position: e,
                      skuCode: a,
                      spuCode: i,
                      salePrice: r,
                      categoryType: s,
                      shelfCode: o
                    }), e++
                  })), H.pushEvent("hx-zengzhi-show", {
                    product: t
                  }), j.data.btnServiceData && j.data.btnServiceData.productName) {
                  var c = j.getTripEvtVal();
                  c.increments = j.getCheckedIncrementEvtVal(), c.trafficType = j.data.planInfo.trafficType, (0, C.setTrackPoint)("hx-shuangbutton-show", "", j.data.btnServiceData, c)
                }
              })), "FF" == d && (W = [], V = w.concat(S), S.skuCode && W.push(S.skuCode), W = W.concat(w.map((function(e) {
                return e.skuCode
              }))), V.map((function(e) {
                var t = {
                  trafficType: h ? 1 : 2,
                  shipType: (l || {}).productGroupType,
                  skuCodes: W
                };
                (0, C.setTrackPoint)("newhxkk-book2.5shangpin-show", "book2.5增值曝光", e, t)
              })))), this.setData({
                isInit: !0,
                hasC5DoubleBtn: D
              }, (function() {
                j.setPriceDetail(), j.getTTMilesTrackParams()
              }));
            case 19:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.initTrainCoupon = i(e().mark((function t() {
        var n, i, s, o, c, u, d, l, h, p, f, m, g, T, y;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = new Map([
                ["1", "1"],
                ["5", "B"],
                ["3", "C"],
                ["6", "H"],
                ["4", "G"],
                ["9", "P"],
                ["8", "K"],
                ["7", "A"]
              ]), i = this.data, s = i.trainUserInfo, o = i.routes, c = i.is12306Split, u = i.routeIndex, d = i.bookType, l = i.planInfo, h = i.transferType, p = this.data.passengers.map((function(e) {
                return r({}, e, {
                  cardType: n.get(e.cardType) || ""
                })
              })), f = this.selectComponent("#trainCoupon"), e.next = 6, f.getTrainCoupon({
                passengers: p,
                loginInfo: s,
                routes: [].concat(a(o)),
                is12306Split: c,
                routeIndex: u,
                bookType: d,
                allAddValue: this.getShelfAll(),
                transferType: h
              });
            case 6:
              m = "无可用优惠券", g = f.data.voucherList.filter((function(e) {
                return !e.isDisabled
              })), (T = g.length) > 0 && (m = "有" + T + "张可用优惠券"), this.setData({
                initCoupon: !0,
                voucherText: m,
                enableCouponCount: g
              }), ("TTT" == h || "TT" == h) && (g.sort((function(e, t) {
                return t.price - e.price
              })), (y = this.selectComponent("#submitOrder")) && H.pushEvent("hxwx-new-txy-yhmk-hcpdjq-show", {
                isUsable: g.length ? 1 : 0,
                maxUsableAmount: g.length ? g[0].price : 0,
                Price: {
                  Total: y.data.totalPrice,
                  coupondiscount: 0,
                  milediscount: 0
                },
                trafficType: l.trafficType
              }));
            case 12:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.handleChooseCoupon = function(e) {
        var t = this,
          n = e.detail || "",
          a = "暂不使用优惠券",
          i = this.data,
          s = i.enableCouponCount,
          o = i.transferType;
        if (n) {
          this.guideToDiscoutAfterCoupon(), a = "-" + n.unit + n.price;
          var c = this.data.priceData || [],
            d = this.data.useTTMiles,
            l = this.data.bookType,
            h = this.data.routeIndex,
            f = (0, p.computeDiscountsRouteIndex)({
              priceData: c,
              coupon: n,
              mileDiscount: d,
              bookType: l,
              routeIndex: h
            });
          if (f || ((f = this._discountsList).couponUseIndex = -1), -1 === f.couponUseIndex) return f.segmentIndex = -1, void(0, u.toast)("当前已选优惠总金额超过票价，无法选择优惠");
          n.segmentIndex = f.couponUseIndex;
          var m = f.ttMilesUseIndex;
          m > 0 && this.setData({
            "useTTMiles.routeIndex": m
          })
        }
        var g = {
          trafficType: this.data.planInfo.trafficType
        };
        if ("TTT" == o || "TT" == o) {
          var T = s || [];
          T.sort((function(e, t) {
            return t.price - e.price
          }));
          var y = this.selectComponent("#submitOrder");
          y && (g = r({
            isUsable: T.length ? 1 : 0,
            maxUsableAmount: T.length ? T[0].price : 0,
            Price: {
              Total: y.data.totalPrice,
              coupondiscount: (n || {}).price || 0,
              milediscount: (this.data.useTTMiles || {}).discount || 0
            }
          }, g))
        }
        H.pushEvent("hxwx-new-txy-yhmk-hcpdjq-click", g), this.setData({
          coupon: n,
          voucherText: a
        }, (function() {
          t.setPriceDetail()
        }))
      }, s.getShelfAll = function() {
        var e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          t = this.data,
          n = t.allAddValue,
          i = void 0 === n ? [] : n,
          s = t.shelfMain,
          o = t.serviceList,
          c = t.monthCard,
          u = t.passengers,
          d = t.is12306Split,
          l = t.routeIndex,
          h = t.transferType;
        if ("FF" == h) return (0, p.handleShelfAddValue)({
          passengers: u,
          is12306Split: d,
          routeIndex: l,
          allAddValue: i
        });
        var f = [];
        return i.forEach((function(t) {
          e && t.isCancelChoose || f.push(t)
        })), (s.selected || !e && s.isCancelChoose) && f.push(s), o.forEach((function(t) {
          (t.selected || !e && t.isCancelChoose) && (t.products && t.products.length > 1 ? t.products.forEach((function(e) {
            f.push(r({}, e, {
              shelfCode: t.shelfCode,
              configTextList: t.configTextList || {},
              isCancelChoose: t.isCancelChoose
            }))
          })) : f.push(t))
        })), f.length && c && f.push(c), this.__308ShelfInfo && f.push(this.__308ShelfInfo), this.__autoBindShelf && this.__autoBindShelf.length && f.push.apply(f, a(this.__autoBindShelf)), (0, p.handleShelfAddValue)({
          passengers: u,
          is12306Split: d,
          routeIndex: l,
          allAddValue: f,
          filterCancel: e
        })
      }, s.setPriceDetail = function() {
        var e = this,
          t = this.selectComponent("#submitOrder");
        if (t) {
          var n = this.data,
            i = n.bookParams,
            s = n.is12306Split,
            o = n.routeIndex,
            c = n.coupon,
            u = (n.monthCard, n.tempInfos),
            d = n.flightCoupon,
            l = n.transferType,
            h = n.milePrice,
            p = (n.linkOrderNo, n.useTTMiles),
            f = n.supportBook2UserRights,
            m = (n.planInfo, n.multiFlag),
            g = n.splitToMergeFalg,
            T = i.passengers,
            y = i.routes,
            C = i.userRightsData || {},
            k = C.trainCoupon,
            x = C.useTTMiles,
            b = C.loginPromition,
            v = [],
            P = [];
          c && v.push(c), h && h > 0 && v.push({
            title: "同程里程抵现",
            price: h
          }), p && p.discount && v.push({
            title: "里程优惠",
            price: p.discount,
            type: p.type
          }), f && k && !c && v.push(k), f && x && x.discount && !p && v.push({
            title: "里程优惠",
            price: x.discount,
            type: x.type
          }), b && b.valuePrice && v.push({
            title: b.labelName,
            price: b.valuePrice,
            type: b.textType
          });
          var D = this.getShelfAll(!1),
            I = "";
          if ("FF" == l) {
            d && "CASH" !== d.goodsType && P.push(r({}, d, {
              title: d.typeName,
              price: d.price,
              count: 1
            }));
            var S = (this.book2AllAddValue || []).map((function(e) {
                return e.skuCode
              })),
              w = D.filter((function(e) {
                return -1 == S.indexOf(e.skuCode)
              })),
              X = [],
              F = 0,
              H = [this.data.shelfMain].concat(a(this.data.serviceList), [this.data.popServiceList]);
            if (w.forEach((function(e) {
                var t = H.findIndex((function(t) {
                    return t.categoryType == e.categoryType
                  })),
                  n = (H[t] || {}).categoryName || e.productName;
                X.push("9011" == e.categoryType || "9011" == e._categoryType ? e.productName : n), F += e.salePrice
              })), (X = Array.from(new Set(X))).length > 0) {
              var A = X.length > 1 ? "等" : "";
              I = "内含" + X[0] + A + "费用" + F + "元"
            }
          }
          this.setData({
            priceTips: I
          }), t.setPriceDetail({
            passengers: T,
            routes: y,
            is12306Split: s,
            routeIndex: o,
            allAddValue: D,
            discounts: v,
            flightDiscounts: P,
            tempInfos: u,
            transferType: l,
            multiFlag: m,
            splitToMerge: g
          }, (function(t) {
            var n = t.priceData || [];
            e.payTotalPrice = t.totalPrice || [];
            var a = t.routePriceData || [];
            e.setData({
              priceData: n,
              discountList: v,
              routePriceData: a
            }), e.checkNoPasswordPay(t.totalPrice, "book2_5"), e.computeGuideDiscounts("book2_5")
          }))
        }
      }, s.getRouteInfoByShelf = function() {
        var e = this.data,
          t = e.routes,
          n = e.is12306Split,
          a = e.routeIndex,
          i = e.transferType,
          s = [];
        return (t || []).forEach((function(e, t) {
          if (!n || e.stageNo == a) {
            var o = {};
            "FF" == i && (o = {
              arrTerminal: e.toAirportTerminal,
              depTerminal: e.fromAirportTerminal
            }), s.push(r({
              segmentIndex: t + 1,
              segmentType: 1,
              tripIndex: e.stageNo,
              tripType: {
                F: 1,
                T: 4,
                B: 3
              } [e.routeType] || 3,
              depStationCode: e.fromStationCode,
              depStationName: e.fromStation,
              depTime: e.fromDateTime,
              arrStationCode: e.toStationCode,
              arrStationName: e.toStation,
              arrTime: e.toDateTime,
              carryNo: e.trafficNo || "",
              runtime: e.runTimeSpan,
              segmentExt: {
                trainNo: e.trafficNo || "",
                trainType: e.trainClass || ""
              },
              cabins: [{
                cabinClass: e.seating.seatClassCode || e.seating.cabinClass || "CAR",
                cabinPrices: [{
                  cabinCode: "FF" == i ? e.seating.cabinCode : 0 == e.seating.seatCode ? 0 : e.seating.seatCode || "CAR",
                  seats: e.seating.seats,
                  price: e.seating.price
                }]
              }]
            }, o))
          }
        })), s
      }, s.handleInsBack = i(e().mark((function t() {
        var n, a, i, r, s, o, c, u, d, l, h = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = f.default.get("hxH5Data") || {}, a = n.insuranceInfo, i = n.from, r = n.isNewSelf, s = n.isChooseInsSelf, H.pushEvent("ins-back-listen", {
                  page: "book25",
                  skipIns: this.__skip_ins,
                  insInfo: a,
                  newShelf: r,
                  isChoose: s
                }), this.__skip_ins) {
                e.next = 4;
                break
              }
              return e.abrupt("return");
            case 4:
              if (this.__skip_ins = !1, f.default.remove("hxH5Data"), a || !r || s) {
                e.next = 8;
                break
              }
              return e.abrupt("return");
            case 8:
              if ("TT" != this.data.transferType && "TTT" != this.data.transferType || a) {
                e.next = 10;
                break
              }
              return e.abrupt("return");
            case 10:
              if (a || "FF" != this.data.transferType || "A" !== this.data.FFInsOp) {
                e.next = 16;
                break
              }
              if (this.trackByFFInsBack(), "A" !== this.data.FFInsOp) {
                e.next = 15;
                break
              }
              return e.next = 15, this.onHandleBackFromFFIns(!0);
            case 15:
              return e.abrupt("return");
            case 16:
              if (a && a.isBuy || "TT" != this.data.transferType) {
                e.next = 27;
                break
              }
              if (this.__isPopedRecommend = !1, this.data.passengers.length && this.data.passengers.every((function(e) {
                  return e.age < 16
                }))) {
                e.next = 22;
                break
              }
              return this.handleBookOrderProcess(1), e.abrupt("return");
            case 22:
              return o = this.data, c = o.serviceList, o.shelfMain, c.forEach((function(e) {
                M.includes(e.spuCode) && (e.selected = !1, e.isCancelChoose = !0)
              })), this.setData({
                serviceList: c
              }), H.showToast("乘客均未满16周岁无法投保，保险已取消", null, 2e3, (function() {
                h.handleBookOrderProcess(1)
              })), e.abrupt("return");
            case 27:
              if (a || !this.__isPopedRecommend || "FF" == this.data.transferType) {
                e.next = 32;
                break
              }
              return this.__isPopedRecommend = !1, this.__isRecommendValue = !1, this.handleBookOrderProcess(1), e.abrupt("return");
            case 32:
              if (this.__isPopedRecommend = !1, a) {
                e.next = 35;
                break
              }
              return e.abrupt("return");
            case 35:
              if ("FF" != this.data.transferType) {
                e.next = 39;
                break
              }
              return e.next = 38, this.onHandleFromFFIns(a, i);
            case 38:
              return e.abrupt("return");
            case 39:
              u = a.isBuy, a.skuCode, d = a.type, (l = a.policyholder) && this.setData({
                policyholder: l
              }), 1 == d || 7 == d ? (this.__isRecommendValue = u, this.handleBookOrderProcess(1)) : 2 == d && this.handleBookOrderProcess(1);
            case 42:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.checkInsDesc = function(e, t) {
        var n = t || e.currentTarget.dataset,
          a = n.item,
          i = n.pos,
          r = this.data.insMask;
        r.visible = !0, r.title = a.productName, r.content = a.configTextList.productServiceDescription || a.configTextList.productServiceDes || "", r.content = r.content.replace(/&nbsp;/g, ""), r.type = "default", r.currentData = {
          cancelBtnText: 3 == i ? "暂不需要" : "取消预订",
          sureBtnText: 3 == i ? "继续支付" : "立即预订，保障出行",
          showBtn: "FF" == this.data.transferType,
          spuCode: a.spuCode,
          checked: a.selected ? "1" : "0",
          salePrice: a.salePrice,
          unit: a.unit,
          pos: i,
          extendInfo: a.extendInfo,
          categoryType: a.categoryType
        }, this.trackNewShelfSeat("detail-click", [a], a.shelfCode), this.setData({
          insMask: r
        })
      }, s.handleChoosedInsurance = function(e) {
        var t = this,
          n = this.data,
          a = n.allAddValue,
          i = void 0 === a ? [] : a,
          r = (n.transferType, i.findIndex((function(t) {
            return t.shelfCode === e.shelfCode && t.skuCode === e.skuCode
          })));
        e.isCancelChoose = !1, r > -1 ? e.selected ? i[r] = e : i.splice(r, 1) : e.selected && i.push(e), e.saleInfo && e.saleInfo.length > 1 && (e.saleInfo.map((function(e) {
          e.checked = !1
        })), e.selectedInsTypeId = 0, e.saleInfo[0].checked = !0, e.selected ? this.changeInsurance({
          detail: e
        }) : (r = i.findIndex((function(t) {
          return t.shelfCode === e.shelfCode && t.spuCode === e.spuCode
        }))) > -1 && i.splice(r, 1)), this.updateShowIns(e, this.addPosition), this.setData({
          allAddValue: i
        }, (function() {
          t.setPriceDetail()
        }))
      }, s.updateShowIns = function(e, t) {
        var n = this.data,
          a = {
            1: [n.shelfMain],
            2: n.serviceList,
            3: n.popServiceList
          } [t || "1"] || [],
          i = a.findIndex((function(t) {
            return t.shelfCode == e.shelfCode && t.spuCode == e.spuCode
          }));
        a[i] = e, "1" == t ? this.setData({
          shelfMain: e
        }) : "2" == t ? this.setData({
          serviceList: a
        }) : "3" == t && this.setData({
          popServiceList: a
        })
      }, s.selectInsType = function(e) {
        var t = e.currentTarget.dataset,
          n = t.pos,
          a = t.item;
        e.currentTarget.id != a.selectedInsTypeId && (a.saleInfo.map((function(e) {
          e.checked = !1
        })), a.saleInfo[e.currentTarget.id].checked = !0, a.selectedInsTypeId = e.currentTarget.id, this.updateShowIns(a, n), this.changeInsurance({
          detail: a
        }))
      }, s.changeInsurance = function(e) {
        var t = this,
          n = this.data.allAddValue,
          a = void 0 === n ? [] : n,
          i = e.detail,
          r = i.saleInfo.find((function(e) {
            return e.checked
          }));
        if (r) {
          var s = this.insuranceTypes.find((function(e) {
              return e.shelfCode == r.shelfCode && e.skuCode == r.skuCode
            })),
            o = a.findIndex((function(e) {
              return e.shelfCode === i.shelfCode && e.spuCode === i.spuCode
            }));
          o > -1 && a.splice(o, 1), a.push(s), this.setData({
            allAddValue: a
          }, (function() {
            t.setPriceDetail()
          }))
        }
      }, s.selectInsitional = function(e) {
        var t = this.data,
          n = t.insMask,
          a = t.serviceList,
          i = t.shelfMain,
          s = t.popServiceList,
          o = {
            1: [i],
            2: a,
            3: s
          } [this.addPosition || "1"] || [],
          c = o.findIndex((function(e) {
            return e.spuCode == n.currentData.spuCode
          }));
        n.currentData = r({}, n.currentData, {
          checked: e.detail
        }), n.visible = !1;
        var u = o[c];
        u.saleInfo.map((function(e) {
          e.checked = !1
        })), u.saleInfo[0].checked = !0, u.selectedInsTypeId = 0;
        var d = a.findIndex((function(e) {
            return e.spuCode == n.currentData.spuCode
          })),
          l = s.findIndex((function(e) {
            return e.spuCode == n.currentData.spuCode
          }));
        "1" == this.addPosition ? this.handleShelfMainClick({
          currentTarget: {
            dataset: {
              item: u
            }
          }
        }, 1) : "2" == this.addPosition ? this.handleShelfSubClick({
          currentTarget: {
            dataset: {
              index: d
            }
          }
        }, 1) : "3" == this.addPosition && this.handleShelfPopClick({
          currentTarget: {
            dataset: {
              index: l
            }
          }
        }, 1), this.setData({
          insMask: n
        }), this.setFFPoint("newhxkk-book2.5shangpinxiaoi-click", [u.skuCode])
      }, s.updateShowData = function(e, t, n) {
        for (var a = this.data, i = a.serviceList, r = {
            1: [a.shelfMain],
            2: i,
            3: a.popServiceList
          } [this.addPosition || "1"] || [], s = null, o = 0; o < r.length; o++)
          if (r[o].categoryType == t) {
            s = r[o];
            break
          } var c = e.filter((function(e) {
            return "1" == e.checked
          })),
          u = 0,
          d = c.length > 0 ? c : e;
        d.map((function(e) {
          u += e.salePrice
        })), s.salePrice = u, s.products = e, s.selected = c.length > 0 ? 1 : 0;
        var l = d.some((function(e) {
            return e.segmentKeys && e.segmentKeys.some((function(e) {
              return 1 == e.segmentIndex
            }))
          })),
          h = d.some((function(e) {
            return e.segmentKeys && e.segmentKeys.some((function(e) {
              return 2 == e.segmentIndex
            }))
          })),
          p = (d && d[0]).segmentKeys,
          f = (p && p[0] || "0").segmentIndex;
        s.subPTitle = l && h ? "共两程" : f ? "第" + f + "程" : "", this.updatePageData(e, s), 2 == n && this.setFFPoint("newhxkk-book2.5shangpinxiaoi-click", [s.skuCode])
      }, s.updatePageData = function(e, t) {
        var n = this,
          a = this.data,
          i = a.serviceList,
          r = a.shelfMain,
          s = a.popServiceList,
          o = this.data.allAddValue,
          c = void 0 === o ? [] : o;
        e.forEach((function(e) {
          e.shelfCode = e.shelfCode || t.shelfCode || "";
          var n = c.findIndex((function(t) {
            if ("9007" == e.categoryType) {
              var n = t.shelfCode === e.shelfCode && t.skuCode === e.skuCode && t.productName === e.productName && t.salePrice === e.salePrice;
              return e.checked && (t.passengerQuantities = e.passengerQuantities), n
            }
            var a = t.shelfCode === e.shelfCode && t.skuCode === e.skuCode;
            return t.segmentKeys ? a && t.segmentKeys[0].segmentIndex == e.segmentKeys[0].segmentIndex : a
          }));
          n > -1 ? "1" != e.checked && c.splice(n, 1) : "1" == e.checked && c.push(e)
        })), this.setData({
          allAddValue: c,
          serviceList: i,
          shelfMain: r,
          popServiceList: s
        }, (function() {
          n.setPriceDetail()
        }))
      }, s.selectAdditional = function(e) {
        var t = e.detail,
          n = t.choosedP,
          a = t.catetype;
        this.selectComponent("#additionalServices").hide(), this.updateShowData(n, a, 2);
        var i = this.data,
          r = {
            trafficType: i.trueUnionFlightFlag ? 1 : 2,
            shipType: (i.planInfo || {}).productGroupType,
            scene: 1
          };
        n && n.map((function(e) {
          "1" == e.checked && (0, C.setTrackPoint)("newhxkk-book2.5shangpin-click", "book2.5增值点击", e, r)
        }))
      }, s.checkDesc = function(e) {
        var t = e.currentTarget.dataset,
          n = t.item,
          a = t.pos;
        this.addPosition = a || "1", "9011" == n._categoryType ? this.yqbzPopShow(n, this.addPosition) : "9011" == n.categoryType ? this.checkInsDesc(null, {
          item: n,
          pos: a
        }) : this.additionalServices(n, a), this.setFFPoint("newhxkk-book2.5shangpin-clicki", [n.skuCode])
      }, s.yqbzPopShow = function() {
        var t = i(e().mark((function t(n, a) {
          var i, r, s, c, l, h, p, f = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return i = n.products.map((function(e) {
                  var t = n.selected ? "1" : "0";
                  return n.checked = n.selected, e.checked = null == e.checked ? t : e.checked, e.data
                })), r = {
                  header: {
                    serviceMethod: "BindingDetailSearch",
                    traceId: (0, u.uuid)(),
                    requestTime: (0, d.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss")
                  },
                  body: {
                    datas: i,
                    insRichText: "FF" === this.data.transferType
                  }
                }, e.next = 4, (0, o.getShelfDetailInfo)(r);
              case 4:
                s = e.sent, (0, u.checkIsSuccess)(s) && ((c = s.data.body.productList) && c.length && (l = c.map((function(e) {
                  return JSON.parse(e.productDetail)
                })), h = {
                  title: n.productName,
                  buttons: [{
                    bgColor: n.selected ? "#ccc" : "",
                    txt: n.selected ? "取消选择" : "立即选择",
                    fn: function() {
                      f.handleShelfFF(n, 1)
                    }
                  }]
                }, 3 == a && (h.buttons = [{
                  txt: "暂不需要",
                  fn: function() {
                    f.handleCancel()
                  }
                }, {
                  style: "font-weight: normal;",
                  subStyle: "font-size: 30rpx;",
                  sub: "+¥" + n.salePrice + "/" + n.unit + " ",
                  txt: "继续支付",
                  fn: function() {
                    f.handleConfirm()
                  }
                }]), (p = this.selectComponent("#yqbzPop")) && p.show(l, h, n.unit)));
              case 6:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, n) {
          return t.apply(this, arguments)
        }
      }(), s.additionalServices = function() {
        var t = i(e().mark((function t(n, a) {
          var i, r, s, c, l, h, p;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return i = this.selectComponent("#additionalServices"), s = (r = n).products.map((function(e) {
                  var t = r.selected ? "1" : "0";
                  return r.checked = r.selected, e.checked = null == e.checked ? t : e.checked, e.data
                })), c = {
                  header: {
                    serviceMethod: "BindingDetailSearch",
                    traceId: (0, u.uuid)(),
                    requestTime: (0, d.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss")
                  },
                  body: {
                    datas: s
                  }
                }, e.next = 6, (0, o.getShelfDetailInfo)(c);
              case 6:
                l = e.sent, (0, u.checkIsSuccess)(l) && ((h = l.data.body.productList) && h.length && (p = h.map((function(e) {
                  return JSON.parse(e.productDetail)
                })), i.additionalServices({
                  selectedServiceItem: r,
                  productDetailList: p,
                  passengersLength: this.data.passengers.length,
                  position: a
                })));
              case 8:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, n) {
          return t.apply(this, arguments)
        }
      }(), s.handleSelectIns = function() {
        var t = i(e().mark((function t(n) {
          var a, i;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a = n.currentTarget.dataset.index, i = this.data.serviceList[a], (0, C.setTrackPoint)("hx-zengzhi-buy", "增值-加购", i, {
                    position: this.data.shelfMain.products ? a + 2 : a + 1
                  }), this.trackNewShelfSeat(i.selected ? "cancel" : "click", [i], i.shelfCode), "HX-WECHAT-CX-HX-DDTX2-P2" == i.shelfCode && i.selected, "HX-WECHAT-CX-HX-DDTX2-P3" == i.shelfCode && i.selected, "9030" != i.categoryType) {
                  e.next = 12;
                  break
                }
                if ("FF" != this.data.transferType) {
                  e.next = 11;
                  break
                }
                return this.addPosition = "1", this.handleShelfFF(i, scene), e.abrupt("return");
              case 11:
                i.isCancelChoose = !1;
              case 12:
                i.selected = !i.selected, this.setData({
                  serviceList: this.data.serviceList
                }), this.setPriceDetail();
              case 15:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.handleSelectSpecialIns = function() {
        var t = i(e().mark((function t(n) {
          var a, i, r, s, o;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a = n.currentTarget.dataset, i = a.index, r = a.route, s = this.data.serviceList, o = s[i], this.setData({
                    refundInsRoute: r
                  }), o.selected && o.refundInsRoute === r) {
                  e.next = 10;
                  break
                }
                return e.next = 7, this.skipInsConfirmPage(o);
              case 7:
                if (!e.sent) {
                  e.next = 10;
                  break
                }
                return e.abrupt("return");
              case 10:
                o.selected = o.refundInsRoute !== r || !o.selected, o.refundInsRoute = r, this.setData({
                  serviceList: s
                });
              case 13:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.handleShelfSubClick = function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.addPosition = "2";
        var n = e.currentTarget.dataset.index,
          a = this.data.serviceList,
          i = a[n];
        this.handleShelfFF(i, t)
      }, s.handleShelfPopClick = function(e) {
        this.addPosition = "3";
        var t = e.currentTarget.dataset.index,
          n = this.data.popServiceList[t];
        this.handleShelfFF(n, 1)
      }, s.handleShelfMainClick = function() {
        var t = i(e().mark((function t(n) {
          var a, i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if ((a = n.currentTarget.dataset.item).selected && (0, C.setTrackPoint)("hx-zengzhi-buy", "增值-加购", a, {
                    position: 1
                  }), "FF" != this.data.transferType) {
                  e.next = 6;
                  break
                }
                return this.addPosition = "1", this.handleShelfFF(a, i), e.abrupt("return");
              case 6:
                a.isCancelChoose = !1, a.selected = !a.selected, this.setData({
                  shelfMain: a
                }), this.setPriceDetail(), this.trackNewShelfSeat(a.selected ? "click" : "cancel", [a], a.shelfCode);
              case 11:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.handleShelfFF = function(e, t) {
        var n = e.selected ? "0" : "1";
        "9011" != e.categoryType && "9011" != e._categoryType ? (e.products = e.products || [], e.products.forEach((function(e) {
          e.checked = n
        })), this.updateShowData(e.products, e.categoryType)) : (e.selected = !e.selected, this.handleChoosedInsurance(e));
        var a = this.data,
          i = {
            trafficType: a.trueUnionFlightFlag ? 1 : 2,
            shipType: (a.planInfo || {}).productGroupType,
            scene: t
          };
        (0, C.setTrackPoint)("newhxkk-book2.5shangpin-click", "book2.5增值点击", e, i)
      }, s.skipInsConfirmPage = function() {
        var t = i(e().mark((function t(n, a) {
          var i, s, o, c, u, d, l, h, p, f, g, T, y, C, k, x;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return i = this.data, s = i.passengers, o = i.policyholder, c = i.is12306Split, u = i.routeIndex, d = i.transferType, l = i.serviceList, h = i.shelfMain, p = i.priceData, f = i.discountList, g = i.routePriceData, T = "TT" == d, y = this.payTotalPrice || 0, C = H.shortObj(getApp().globalData.hx_abAndSwitch_cache, "iTrainSwitch.20260113_insuranceHG", ""), k = {}, "TT" == d && "B" === C && (k = {
                  priceData: p,
                  discountList: f,
                  payTotalPrice: y,
                  routePriceData: g,
                  priceStyleAB: !0
                }), e.next = 8, (0, m.skipInsConfirmPage)(r({
                  passengers: s,
                  policyholder: o,
                  is12306Split: c,
                  routeIndex: u,
                  shelfInfo: n,
                  transferType: d,
                  serviceList: l,
                  isNewInsstyle: T,
                  shelfMain: h,
                  channelCode: this.options.channelCode,
                  segmentType: this.options.segmentType
                }, k), a);
              case 8:
                return (x = e.sent) && (this.__skip_ins = !0), e.abrupt("return", x);
              case 11:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, n) {
          return t.apply(this, arguments)
        }
      }(), s.checkCoupon = function() {
        this.setData({
          isShowVoucher: !0
        })
      }, s._handleSubmitImpl = wx.tcUtil.debounce(function() {
        var t = i(e().mark((function t(n) {
          var i, s, o, c, d, l, h, f, m, g, T, y, x, b, v, P, D, I, S, w, X, F, A, _, E, N, L, B, M, O;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if ((i = this.selectComponent("#submitOrder")) && i.hidePriceDetail(), !this.showNoPasswordPayGuidePopup(n)) {
                  e.next = 5;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 5:
                if (this.__isPopedRecommend = !1, s = n.detail, this.setData({
                    submitType: s
                  }), o = this.data, c = o.routes, d = o.ticketmode, l = o.routeIndex, h = o.serviceList, f = o.is12306Split, m = o.passengers, g = o.transferType, T = o.shelfMain, y = o.planInfo, x = o.refId, b = o.planCode, o.policyholder, v = o.phone, P = o.trainUserInfo, D = o.bookType, I = o.orderType, S = o.hxTicketcheck, o.allAddValue, o.multiFlag, w = h.map((function(e) {
                    return {
                      skucode: e.skuCode,
                      spucode: e.spuCode,
                      categoryType: e.categoryType,
                      shelfcode: e.shelfCode
                    }
                  })), X = this.addTTEventParams() || {}, F = r({
                    fromCity: c[f ? l - 1 : 0].fromCity,
                    toCity: c[f ? l - 1 : c.length - 1].toCity,
                    fromDate: c[f ? l - 1 : 0].fromDateTime,
                    channel: D
                  }, this.pushEventParams, {
                    orderType: I,
                    product: [].concat(a(w), [{
                      skucode: T.skuCode,
                      spucode: T.spuCode,
                      categoryType: T.categoryType,
                      shelfcode: T.shelfCode
                    }]),
                    submitType: ["fast-btn", "normal"].includes(s) ? 1 : 0,
                    outRefid: this.options.outRefid || "",
                    internationalTraffic: this.data.isLaosTrain,
                    transferType: g
                  }, X), this.validateDoubleButtonStudent(this.getShelfAll(), this.data.passengers, this.data.btnServiceData, this.data.transferType, s)) {
                  e.next = 16;
                  break
                }
                return H.showAlertMsg({
                  msg: "当前乘客不支持便捷购票，请选择普通预订",
                  btnText: "知道了"
                }), wx.hideLoading(), e.abrupt("return");
              case 16:
                return e.next = 18, this.getTtbookPriceParam({}, !0);
              case 18:
                if (A = e.sent, _ = {}, ["TTT", "TT"].includes(this.data.transferType) && (F.channelCode = this.options.channelCode || "", F.segmentType = this.options.segmentType || "", (_ = k.trainStore.getStore("commonTrack") || {}).loginDetail = (0, u.getLoginDetailTrack)()), getApp().globalData._hxBk1MaxDiscountAmount && (F.B1youhuiTag = "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元"), this.pushCommonEvent("hxzhengzhipage-zhekouka-submit", r({}, F, A, _)), "FF" == g && this.setFFPoint("newhxkk-book2.5yemian-clickfukuan"), !("FF" != g && d && 0 === d.indexOf("向前多买") || d && 0 === d.indexOf("有票"))) {
                  e.next = 34;
                  break
                }
                if (E = c[0], N = Date.now(), L = new Date(E.fromDateTime).getTime(), !(30 >= (L - N) / 6e4)) {
                  e.next = 34;
                  break
                }
                return this.setData({
                  isShowConflict: !0,
                  isNoEnoughTime: !0
                }), this.pushCommonEvent("hxwx-new-txy-submit-hcpljfc-tk-show"), wx.hideLoading(), e.abrupt("return");
              case 34:
                if ("FF" == g && H.pushEvent("hxwx-new-txy-submit-click", {
                    trafficType: y.trafficType,
                    tdName: y.tdName,
                    fromCity: c[0].fromCity,
                    toCity: c[1].toCity,
                    fromDate: c[0].fromDateTime,
                    refId: x,
                    planCode: b,
                    orderID: this.data.linkOrderNo,
                    internationalTraffic: this.data.isLaosTrain,
                    packageProductType: this.data.packageProductType,
                    ruleCode: this.data.ruleCode,
                    subType: this.options.subType || "",
                    originSeatData: (this.data.planInfo || {})._originSeatData,
                    B1youhuiTag: getApp().globalData._hxBk1MaxDiscountAmount ? "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元" : null
                  }), B = (0, p.handleConflictParams)({
                    routeIndex: l,
                    is12306Split: f,
                    routes: c,
                    passengers: m,
                    transferType: g,
                    phone: v,
                    loginInfo: P
                  }), "TT" === g && (B.bookType = D, B.hxTicketcheck = S, B.planInfo = y, B.refId = x, B.planCode = b), B.usePage = "B25", !(M = this.selectComponent("#conflict"))) {
                  e.next = 46;
                  break
                }
                return e.next = 42, M.init(B, this.pushCommonEvent);
              case 42:
                if (e.sent) {
                  e.next = 46;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 46:
                "normal" == s ? this.data.btnServiceData && this.trackNewShelfSeat("cancel", [this.data.btnServiceData], this.data.btnServiceData.shelfCode) : "fast-btn" == s && ((O = this.getTripEvtVal()).increments = this.getCheckedIncrementEvtVal(), O.trafficType = this.data.planInfo.trafficType, (0, C.setTrackPoint)("hx-kuaisuchupiao-click", "", this.data.btnServiceData, O), this.data.btnServiceData && this.trackNewShelfSeat("click", [this.data.btnServiceData], this.data.btnServiceData.shelfCode)), wx.hideLoading(), this.handleBookOrderProcess();
              case 49:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), 1500), s.handleSubmit = function(e) {
        return wx.showLoading({
          title: "处理中",
          mask: !0
        }), this._handleSubmitImpl(e)
      }, s.handleBookOrderProcess = function() {
        var t = i(e().mark((function t() {
          var n, a, i, r, s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            o = arguments[1];
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (o = o || this.operationTrack, n = this.data, n.transferType, a = n.submitType, i = !0, !(1 > s)) {
                  e.next = 7;
                  break
                }
                return e.next = 6, this.recommendShelfValue();
              case 6:
                i = e.sent;
              case 7:
                if (1 == s && "normal" == a && ((r = this.data.popServiceData) && this.trackNewShelfSeat(this.__isRecommendValue ? "click" : "cancel", [r], r.shelfCode)), !i || 3 == s) {
                  e.next = 16;
                  break
                }
                return e.next = 11, this.preBookOrderVerify();
              case 11:
                return i = e.sent, e.next = 14, this.checkFFInsConfirmPage();
              case 14:
                e.sent && (i = !1);
              case 16:
                if (i) {
                  e.next = 18;
                  break
                }
                return e.abrupt("return");
              case 18:
                return e.next = 20, this.execBookOrder(o);
              case 20:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function() {
          return t.apply(this, arguments)
        }
      }(), s.recommendShelfValue = i(e().mark((function t() {
        var n, a, i, r, s, o, c, u, d, l, h, p, f, g, T, y, k;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = this.data, a = n.submitType, i = n.shelfMain, r = n.popServiceList, s = n.transferType, o = n.serviceList, c = this.getShelfAll(), u = [], d = o.some((function(e) {
                  return "9049" == e.categoryType && e.selected ? ((e.extendInfo || {}).subSkuInfos || []).some((function(e) {
                    return "9011" == e.cateCode
                  })) : !("9011" != e.categoryType || !e.selected) || e.selected && e.products.some((function(e) {
                    return "9011" == e.categoryType
                  }))
                })), l = i.selected && "9011" == i.categoryType, "9049" == i.categoryType && i.selected && (l = ((i.extendInfo || {}).subSkuInfos || []).some((function(e) {
                  return "9011" == e.cateCode
                }))), h = d || l, this.setData({
                  selectedInsShelf: h
                }), "fast-btn" !== a && r && r.length && (u = r.filter((function(e) {
                  return !c.find((function(t) {
                    return t.skuCode == e.skuCode || t.productName == e.productName
                  }))
                })), c.forEach((function(e) {
                  "HX-WECHAT-CX-HX-DDTX2-P2" == e.shelfCode && (u = u.filter((function(e) {
                    return !m.productIden.isTravelInsurance(e)
                  })))
                }))), !("fast-btn" == a && h && r && r.length)) {
                e.next = 16;
                break
              }
              return this.__isPopedRecommend = !0, e.next = 13, this.skipInsConfirmPage(r[0]);
            case 13:
              if (!e.sent) {
                e.next = 16;
                break
              }
              return e.abrupt("return");
            case 16:
              if (!u.length) {
                e.next = 71;
                break
              }
              if (p = ((u[0] || {}).productName || "").indexOf("火车票券") > -1, "FF" == s && (f = u[0] || {}, p = ("9011" == f.categoryType || "9011" == f._categoryType) && f.extendInfo && f.extendInfo.insuranceIntroduce || "9011" != f.categoryType), g = this.data.zIndex, p && (g = 99), this.setData({
                  tipIconVisible: p,
                  zIndex: g,
                  popServiceData: u[0]
                }), this.__isPopedRecommend = !0, this.pushPopEvt("hx-zengzhipopup-show", Object.assign(this.data.popServiceData, {
                  product: c.map((function(e) {
                    return {
                      skucode: e.skuCode,
                      spucode: e.spuCode,
                      categoryType: e.categoryType,
                      shelfcode: e.shelfCode
                    }
                  }))
                })), "normal" == a && (0, C.setTrackPoint)("hx-shuangbuttontc-show", "双button弹窗曝光", this.data.btnServiceData), !h || "TT" != s) {
                e.next = 39;
                break
              }
              if (T = (((u[0] || {}).extendInfo || {}).subSkuInfos || []).find((function(e) {
                  return "9011" == e.cateCode
                })), !("9011" == u[0].categoryType || "9011" == u[0]._categoryType || T)) {
                e.next = 36;
                break
              }
              return e.next = 31, this.skipInsConfirmPage(u[0], 7);
            case 31:
              if (!e.sent) {
                e.next = 34;
                break
              }
              return e.abrupt("return");
            case 34:
              e.next = 39;
              break;
            case 36:
              return this.setData({
                popVisible: !0
              }), this.trackNewShelfSeat("show", u, (u[0] || {}).shelfCode), e.abrupt("return");
            case 39:
              if ("FF" != this.data.transferType) {
                e.next = 49;
                break
              }
              if (y = this.data.popServiceData && "9011" === this.data.popServiceData.categoryType, "A" !== this.data.FFInsOp || !y) {
                e.next = 44;
                break
              }
              return this.goToInsurance(), e.abrupt("return");
            case 44:
              return this.setData({
                popVisible: !0
              }), (0, C.setTrackPoint)("newhxkk-book2.5shangpintc-show", "book2.5增值弹窗曝光", u[0] || {}), e.abrupt("return");
            case 49:
              if (m.productIden.isTravelInsurance(u[0]) || m.productIden.isChangeCarefree(u[0])) {
                e.next = 66;
                break
              }
              if (k = (((u[0] || {}).extendInfo || {}).subSkuInfos || []).find((function(e) {
                  return "9011" == e.cateCode
                })), "9011" != u[0].categoryType && "9011" != u[0]._categoryType && !k) {
                e.next = 60;
                break
              }
              return this.trackNewShelfSeat("show", u, u[0].shelfCode), e.next = 55, this.skipInsConfirmPage(u[0], 1);
            case 55:
              if (!e.sent) {
                e.next = 58;
                break
              }
              return e.abrupt("return");
            case 58:
              e.next = 64;
              break;
            case 60:
              return this.setData({
                popVisible: !0
              }), this.trackNewShelfSeat("show", u, u[0].shelfCode), m.productIden.isFastTicket(u[0]) && H.pushEvent("hxzhengzhipage-jisuchupiao-show"), e.abrupt("return");
            case 64:
              e.next = 71;
              break;
            case 66:
              return e.next = 68, this.skipInsConfirmPage(u[0], 1);
            case 68:
              if (!e.sent) {
                e.next = 71;
                break
              }
              return e.abrupt("return");
            case 71:
              if (u.length || !h || "TT" != s) {
                e.next = 79;
                break
              }
              return this.__isPopedRecommend = !0, e.next = 75, this.skipInsConfirmPage(o && o[0]);
            case 75:
              if (!e.sent) {
                e.next = 78;
                break
              }
              return e.abrupt("return");
            case 78:
              return e.abrupt("return");
            case 79:
              return e.abrupt("return", !0);
            case 80:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.pushPopEvt = function(e, t) {
        if (t) {
          var n = this.data.planInfo.trafficType,
            a = this.getTripEvtVal();
          a.increments = this.getCheckedIncrementEvtVal(), a.trafficType = n, a.popIncrements = [];
          var i = function(e) {
            var t = e.skuCode,
              n = e.spuCode,
              i = e.categoryType,
              r = e.salePrice,
              s = e.shelfCode;
            a.popIncrements.push({
              skuCode: t,
              spuCode: n,
              categoryType: i,
              salePrice: r,
              shelfCode: s
            })
          };
          if (m.productIden.isChangeCarefree(t) && (t.products || []).length > 1) {
            var r = !0,
              s = !1,
              o = void 0;
            try {
              for (var c, u = t.products[Symbol.iterator](); !(r = (c = u.next()).done); r = !0) {
                i(c.value)
              }
            } catch (e) {
              s = !0, o = e
            } finally {
              try {
                !r && u.return && u.return()
              } finally {
                if (s) throw o
              }
            }
          } else i(t);
          H.pushEvent(e, a)
        }
      }, s.getCheckedIncrementEvtVal = function() {
        var e = this.getShelfAll(),
          t = [],
          n = !0,
          a = !1,
          i = void 0;
        try {
          for (var r, s = e[Symbol.iterator](); !(n = (r = s.next()).done); n = !0) {
            var o = r.value,
              c = o.skuCode,
              u = o.spuCode,
              d = o.salePrice;
            o.routeIndex, t.push({
              skuCode: c,
              spuCode: u,
              salePrice: d
            })
          }
        } catch (e) {
          a = !0, i = e
        } finally {
          try {
            !n && s.return && s.return()
          } finally {
            if (a) throw i
          }
        }
        return t
      }, s.getTripEvtVal = function() {
        var e = this.data,
          t = e.planInfo,
          n = e.bookType,
          a = e.passengers,
          i = (t.crossrequestid, t.trafficInfos),
          r = (t.totalPrice, []),
          s = !0,
          o = !1,
          c = void 0;
        try {
          for (var u, d = (i || [])[Symbol.iterator](); !(s = (u = d.next()).done); s = !0) {
            var l = u.value,
              h = l.fromDateTime,
              p = l.fromStation,
              f = l.toDateTime,
              m = l.toStation,
              g = l.trainClass,
              T = l.runTimeSpan,
              y = l.stageNo,
              C = l.seating,
              k = C.seatName,
              x = C.seats,
              b = C.price;
            r.push({
              fromDateTime: h,
              fromStation: p,
              toDateTime: f,
              toStation: m,
              trainClass: g,
              runTimeSpan: T,
              seatName: k,
              seatNum: x,
              seatPrice: b,
              stageNo: y
            })
          }
        } catch (e) {
          o = !0, c = e
        } finally {
          try {
            !s && d.return && d.return()
          } finally {
            if (o) throw c
          }
        }
        return {
          bookType: n,
          passengerCount: a.length,
          trips: r,
          requestid: this.__shelfUuid
        }
      }, s.getShelfInfoAB = i(e().mark((function t() {
        var n, a, i, r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = ["20250618_HX_duilicheng"], this.data.priceNormalizeConf && this.data.priceNormalizeConf.pageSwitch && this.data.priceNormalizeConf.channelSwitch && n.push("20250722_WXhhB2jiage"), e.next = 4, (0, o.getUnionConfig)({
                raw: !0,
                keys: n
              });
            case 4:
              a = e.sent, i = H.shortObj(a, "data.iTrainSwitch.20250618_HX_duilicheng", "Z"), r = H.shortObj(a, "data.iTrainSwitch.20250722_WXhhB2jiage", "Z"), this.setData({
                coupon2MilesAB: i,
                b2jiageAB: r
              });
            case 8:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.getFFInsOpAB = i(e().mark((function t() {
        var n, a, i, r, s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = "FFInsOptimization", e.next = 3, (0, o.getSMTConfiguration)(n);
            case 3:
              a = e.sent, i = a && a.data || {}, r = i.iTrainSwitch, s = (r || {})[n] ? "A" : "Z", this.setData({
                FFInsOp: s
              });
            case 7:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.checkFFInsConfirmPage = i(e().mark((function t() {
        var n, a, i, r, s, o, c, u, d, l, h;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = this.data, a = n.transferType, i = n.passengers, r = n.policyholder, s = n.popServiceData, o = this.__bookOrderShelf || [], "FF" != a) {
                e.next = 29;
                break
              }
              if (c = o.filter((function(e) {
                  return "9011" == e.categoryType
                })), !(u = o.filter((function(e) {
                  return "9049" == e.categoryType
                })).map((function(e) {
                  return e
                }))) || !u.length) {
                e.next = 11;
                break
              }
              return e.next = 8, (0, m.getInsuranceListInPackage)(u);
            case 8:
              d = (d = e.sent) || [], c = c.concat(d);
            case 11:
              if (1 == c.length && c[0].skuCode == s.skuCode ? this.__isOnlyPopHasIns = !0 : this.__isOnlyPopHasIns = !1, l = i.every((function(e) {
                  return e.age < 18
                })), !(c.length > 0)) {
                e.next = 28;
                break
              }
              if (h = c, "A" !== this.data.FFInsOp) {
                e.next = 21;
                break
              }
              return e.next = 18, (0, m.skipInsConfirmPageV2)({
                passengers: i,
                policyholder: r,
                popServiceData: s,
                shelfInfoList: h,
                isFF: !0,
                isNoAdult: l,
                channelCode: this.options.channelCode,
                segmentType: this.options.segmentType
              });
            case 18:
              e.t0 = e.sent, e.next = 24;
              break;
            case 21:
              return e.next = 23, (0, m.skipInsConfirmPage)({
                passengers: i,
                policyholder: r,
                shelfInfo: h[0],
                shelfInfoList: h,
                isFF: !0,
                isNoAdult: l,
                transferType: a,
                channelCode: this.options.channelCode,
                segmentType: this.options.segmentType
              });
            case 23:
              e.t0 = e.sent;
            case 24:
              if (!e.t0) {
                e.next = 27;
                break
              }
              return e.abrupt("return", this.__skip_ins = !0);
            case 27:
            case 28:
            case 29:
              return e.abrupt("return");
            case 30:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.preBookOrderVerify = function() {
        var t = i(e().mark((function t(n) {
          var a, i, s, o, c, d, l, h, f, g, y, C, k, x, b;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return a = this.data, a.refId, a.planCode, a.planInfo, i = a.submitType, s = a.popServiceData, o = a.passengers, c = a.is12306Split, d = a.routeIndex, l = a.btnServiceData, h = a.transferType, e.next = 3, this.fetchAutoBindShelf(!0);
              case 3:
                if (f = this.getShelfAll(), g = [], "fast-btn" == i && g.push(l), m.productIden.isFastTicket(s) && (this.__isRecommendValue ? H.pushEvent("hxzhengzhipage-jisuchupiao-sure") : H.pushEvent("hxzhengzhipage-jisuchupiao-cancel")), this.__isRecommendValue && ((y = (s || {}).products || []).length > 1 && m.productIden.isChangeCarefree(s) ? y.forEach((function(e) {
                    g.push(r({}, e, {
                      shelfCode: s.shelfCode,
                      configTextList: s.configTextList || {},
                      isCancelChoose: s.isCancelChoose
                    }))
                  })) : "FF" == h && "9000" == s.categoryType && 2 == y.length ? y.forEach((function(e) {
                    g.push(r({}, e, {
                      shelfCode: s.shelfCode
                    }))
                  })) : g.push(s)), this.pushPopEvt(this.__isRecommendValue ? "hx-zengzhipopup-buy" : "hx-zengzhipopup-skip", Object.assign(s, {
                    product: f.map((function(e) {
                      return {
                        skucode: e.skuCode,
                        spucode: e.spuCode,
                        categoryType: e.categoryType,
                        shelfcode: e.shelfCode
                      }
                    }))
                  })), g.length && (f = f.concat((0, p.handleShelfAddValue)({
                    passengers: o,
                    is12306Split: c,
                    routeIndex: d,
                    allAddValue: g
                  }))), this.push12306SensitiveShowTrack(), this.passengerCompletion(f)) {
                  e.next = 13;
                  break
                }
                return e.abrupt("return");
              case 13:
                return e.next = 15, this.passengerVerify(f);
              case 15:
                if (e.sent) {
                  e.next = 17;
                  break
                }
                return e.abrupt("return");
              case 17:
                if (!(h.indexOf("T") > -1 && (0, p.isPassengersHaveDuplicates)(this.data.passengers))) {
                  e.next = 20;
                  break
                }
                return wx.showToast({
                  title: "订单存在重复乘客，请核对后重新提交",
                  icon: "none"
                }), e.abrupt("return");
              case 20:
                if (this.data.noBianjieEntranceYejianAB && ("TT" === h || "TTT" === h) || (0, p.getIsEticketStatus)(f) || "FF" === h) {
                  e.next = 29;
                  break
                }
                return e.next = 24, (0, T.judgeNightOrder)();
              case 24:
                if (C = e.sent, !C.isNightOrder) {
                  e.next = 29;
                  break
                }
                return (0, u.toast)("12306系统夜间维护，暂停售卖"), e.abrupt("return");
              case 29:
                return (k = f.find((function(e) {
                  return "monthCard" == e._type
                }))) && (x = !1, (b = H.shortObj(k, "extendInfo.discountAncillaryProducts", "")) && (b = b.split(","), x = f.some((function(e) {
                  return "monthCard" != e._type && b.includes(e.skuCode)
                }))), x || (f = f.filter((function(e) {
                  return "monthCard" != e._type
                })))), this.__bookOrderShelf = f, e.abrupt("return", !0);
              case 33:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.hasCheckedKp = function(e) {
        var t = ["HX-WECHAT-CX-HX-DDTX-P4", "HX-WECHAT-CX-HX-DDTX-P5", "HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"],
          n = (0, p.getIsEticketStatus)(e),
          a = e.filter((function(e) {
            return t.includes(e.shelfCode) && !e._freeXp
          })).length > 0;
        return n || a
      }, s.passengerVerify = function(e) {
        var t = this;
        return new Promise((function(n) {
          var a = t.data,
            i = a.passengers,
            s = a.routes,
            o = a.is12306Split,
            c = a.routeIndex,
            u = a.splitToMergeFalg,
            d = a.stpBlockCodeList,
            l = ["HX-WECHAT-CX-HX-DDTX-P4", "HX-WECHAT-CX-HX-DDTX-P5", "HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"],
            h = (0, p.getIsEticketStatus)(e),
            f = e.filter((function(e) {
              return l.includes(e.shelfCode) && !e._freeXp
            })).length > 0;
          if (i.length && (h || f)) {
            var m = t.selectComponent("#passengerVerify"),
              g = t.getCommonEventParams();
            if (m && m.init) {
              t.pushCommonEvent("hxwx-new-ty-submit-dzkpeysiy-tk-init", {
                type: "hxbook25"
              });
              var T = [];
              i.forEach((function(e, t) {
                var n = e.cardNo;
                "string" == typeof n && n.indexOf("x") > -1 && (n = n.replace("x", "X")), T.push({
                  _index: t,
                  creditType: e.cardType,
                  creditNo: e.cardNo,
                  passengerOldCreditNo: e.cardNo,
                  passengerOldName: e.name,
                  passengerType: e.pType,
                  passengerName: e.name
                })
              })), m.init(T, "", (function(a) {
                a.length && (a.map((function(e) {
                  i[e._index].name = e.passengerName, i[e._index].cardNo = e.creditNo
                })), t.setData({
                  passengers: i,
                  orderProgress: (0, p.handleOrderProgress)({
                    routes: s,
                    is12306Split: o,
                    routeIndex: c,
                    passengers: i,
                    splitToMergeFalg: u,
                    allAddValue: e,
                    stpBlockCodeList: d
                  })
                })), n(!0)
              }), r({
                type: "hxbook25"
              }, g), {
                orderType: "TRANSFER"
              })
            } else n(!1)
          } else t.setData({
            orderProgress: (0, p.handleOrderProgress)({
              routes: s,
              is12306Split: o,
              routeIndex: c,
              passengers: i,
              splitToMergeFalg: u,
              allAddValue: e,
              stpBlockCodeList: d
            })
          }), n(!0)
        }))
      }, s.continueToOrder = function(e) {
        if ((e.detail || {}).noTicketFlag) return this.setData({
          isNoTicketContinue: !0
        }), void this.handleBookOrderProcess(0);
        this.setData({
          conflictOrderType: "continueToOrder",
          conflictInfos: e.detail,
          isShowConflict: !1
        });
        var t = (e || {}).detail || [];
        this.operationTrack = {
          conflictFlag: !0,
          conflictOrderNo: t.map((function(e) {
            return e.conflictOrderSerialNo
          })).join(",") || ""
        }, this.handleBookOrderProcess(0, this.operationTrack)
      }, s.confirmFail = function() {
        this.execConfirmFail && this.execConfirmFail(), this.setData({
          isShowFailConfirm: !1
        })
      }, s.cancelFail = function() {
        this.execCancelFail && this.execCancelFail(), this.setData({
          isShowFailConfirm: !1
        })
      }, s.getFFOrderFailConfigText = i(e().mark((function t() {
        var n, a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = {
                key: "FFOrderFailConfigText"
              }, e.next = 3, (0, o.getCommonConfig)(n);
            case 3:
              a = e.sent, (0, u.checkIsSuccess)(a) && (this.ffOrderFailConfigText = a.data.FFOrderFailConfigText || {});
            case 5:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.showConfirm = function(e, t, n) {
        var a = this;
        t = (this.ffOrderFailConfigText || {})[e] || t;
        var i = {
            confirmText: "知道了"
          },
          r = {
            code: e
          };
        this.execConfirmFail = null, this.execCancelFail = null, ["101210001", "101206201", "101206203"].indexOf(e) > -1 ? (i = {
          cancelText: "查看订单",
          confirmText: "继续下单"
        }, ["继续下单", "查看订单"], this.execConfirmFail = function() {
          a.setData({
            skipRepeat: 1
          }), a.execBookOrder({
            conflictFlag: !0
          })
        }, this.execCancelFail = function() {
          wx.reLaunch({
            url: "/page/home/ordernew/order"
          })
        }) : ["101210002", "101206202", "101206204"].indexOf(e) > -1 ? (i = {
          confirmText: "继续下单",
          cancelText: "我知道了"
        }, ["继续下单", "我知道了"], this.execConfirmFail = function() {
          a.setData({
            skipRepeat: 1
          }), a.execBookOrder({
            conflictFlag: !0
          })
        }, this.execCancelFail = function() {}) : "1012057" == e ? (i = {
          confirmText: "预订其他行程",
          cancelText: "查看订单"
        }, this.execConfirmFail = function() {
          wx.navigateBack({
            delta: 3
          })
        }, this.execCancelFail = function() {
          wx.reLaunch({
            url: "/page/home/ordernew/order"
          })
        }) : "101205601" == e || "50021" == e ? (i = {
          confirmText: "查看订单",
          cancelText: "我知道了"
        }, this.execConfirmFail = function() {
          wx.reLaunch({
            url: "/page/home/ordernew/order"
          })
        }, this.execCancelFail = function() {}) : "11053" == e || "1012208" == e ? (i = {
          confirmText: "重新选择乘客",
          cancelText: "预订其他行程"
        }, ["重新选择乘客", "预订其他行程"], this.execConfirmFail = function() {
          r.button = "重新选择乘客", a.selectComponent("#passenger").addPassenger()
        }, this.execCancelFail = function() {
          wx.navigateBack({
            delta: 3
          })
        }) : "3011" == e || "3012" == e || "1012067" == e ? (i = {
          confirmText: "预订其他行程",
          cancelText: "我知道了"
        }, this.execConfirmFail = function() {
          wx.navigateBack({
            delta: 3
          })
        }, this.execCancelFail = function() {}) : this.execConfirmFail = function() {}, this.setData({
          isShowFailConfirm: !0,
          failConfirmConfig: i,
          failConfirmMsg: t || "下单失败，请重试"
        })
      }, s.execBookOrder = function() {
        var t = i(e().mark((function t(n) {
          var a, s, d, f, m, g, T, y, C, x, b, v, P, D, I, S, w, X, F, A, _, E, N, B, M, O, R, W, V, j, q, U, z, K, Y, Q, G, J, Z, $ = this;
          return e().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return this.setData({
                  isShowProgress: !0
                }), H.pushEvent("hxwx-new-txy-ddtjtc-show", {
                  routeIndex: this.data.routeIndex
                }), a = this.data, s = a.passengers, d = a.phone, f = a.transferType, m = a.choosedSeats, g = a.chooseSameBox, T = a.selectedWo, y = a.refId, C = a.planCode, x = a.chooseEleSeat, b = a.is12306Split, v = a.routeIndex, P = a.coupon, D = a.trainUserInfo, I = a.policyholder, S = a.bookType, w = a.routes, X = a.conflictOrderType, F = a.conflictInfos, A = a.planInfo, _ = a.crossrequestid, E = a.trueUnionFlightFlag, N = a.tempInfos, B = a.flightCoupon, M = a.packageProduct, O = a.registerMembers, R = a.promotionsList, W = a.mileRules, V = a.orderType, j = a.childBabyCount, q = a.isNoTicketContinue, U = a.useTTMiles, z = a.splitToMergeFalg, K = a.loginPromition, Y = [], P && Y.push(P), B && Y.push(B), Q = (0, p.handleBookOrderParams)({
                  routeIndex: v,
                  is12306Split: b,
                  bookType: S,
                  routes: w,
                  phone: d,
                  loginInfo: D,
                  refId: y,
                  planCode: C,
                  selectedWo: T,
                  chooseEleSeat: x,
                  choosedSeats: m,
                  chooseSameBox: g,
                  passengers: s,
                  transferType: f,
                  policyholder: I,
                  allAddValue: this.__bookOrderShelf || [],
                  couponList: Y,
                  crossrequestid: _,
                  tempInfos: N,
                  packageProduct: M,
                  outRefid: this.options.outRefid || "",
                  registerMembers: O,
                  promotionsList: R,
                  mileRules: W,
                  originLinkTracfficInfo: A && A.originLinkTracfficInfo || null,
                  bindingAncilaryActivities: this.data.bindingShelfs || [],
                  disclaimer: (this.data.bookParams || {}).disclaimer,
                  isNoTicketContinue: q,
                  useTTMiles: U,
                  isMultiSameTrain: this.data.isMultiSameTrain,
                  planId: A && A.planId,
                  itemId: A && A.itemId ? decodeURIComponent(A.itemId) : "",
                  subType: this.options.subType || "",
                  relateRecallInfoList: (this.data.bookParams || {}).relateRecallInfoList,
                  trafficType: A && A.trafficType,
                  supportBook2UserRights: this.data.supportBook2UserRights,
                  splitToMergeFalg: z,
                  dynamicPackage: 2 == this.data.bookParams.flightProductSystem && 2 == this.data.bookParams.saleModel,
                  saleModel: this.data.bookParams.saleModel,
                  flightProductSystem: this.data.bookParams.flightProductSystem,
                  channelCode: this.options.channelCode || "",
                  loginPromition: K,
                  useNoPassPay: !!this.data.useNoPassPay,
                  noPasswordPayEligible: !!this.data.noPasswordPayEligible,
                  stpBlockCodeList: this.data.stpBlockCodeList
                }), G = ["TT", "TTT"].includes(f), "continueToOrder" === X && (Q.checkConflictOrder = 1, Q.conflictInfos = F, Q.skyLogInfo = this.skyLogInfo, F.forEach((function(e) {
                  ("2004" == e.resultCode || "2005" == e.resultCode) && (Q.skipRepeat = 1)
                })), this.setData({
                  conflictOrderType: ""
                })), "FF" == f && (Q.transferType = E ? 1 : 0, Q.skipRepeat = this.data.skipRepeat), f.indexOf("F") > -1 && (Q._hxFChannel = "F"), n && (Q.operationTrack = n), Q.polling = 2, t.next = 15, (0, h.bookOrder)(Q);
              case 15:
                J = t.sent, this.trackByNoPassPayFinalOption(), (0, h.transferPlanRecord)([{
                  action: "createNew",
                  itemId: decodeURIComponent(A.itemId || ""),
                  planid: A.planId || "",
                  transferType: f,
                  unionId: c.default.unionId,
                  order_serial_no: ((J || {}).data || {}).orderSerialNo
                }]), this.trackNewShelfSeat("order-submit", this.__bookOrderShelf || [], ""), Z = function() {
                  var t = i(e().mark((function t(n, a) {
                    var i, d, h, p, m, g, T, x, b, v, P, D, I, X, F, _, E, N, B, M, O, R, W, q, U, K, Y, J, Z, ee, te, ne, ae, ie, re, se, oe, ce, ue, de, le, he, pe, fe;
                    return e().wrap((function(e) {
                      for (;;) switch (e.prev = e.next) {
                        case 0:
                          if ("TT" === $.data.transferType && $.data.is12306Split || $.setData({
                              isShowProgress: !1
                            }), i = (n || {}).data || {}, d = i.paymentType, h = i.productType, p = i.ffStatus, m = i.oldAmount, g = i.amount, T = i.failCode, x = i.errorCode, b = i.errorMessage, v = i.msgInfo, P = i.traceId, D = i.paymentMethod, I = (n || {}).data || {}, X = I.serialNo, (F = I.orderSerialNo) && z && (X = F), _ = ((n || {}).data || {}).failReason || "", E = 4 == h ? u.reasonMap[T] || _ || "下单失败，请重试" : b || v || "", N = $.addTTEventParams() || {}, "FF" == f ? ($.setData({
                              skipRepeat: 0
                            }), B = r({
                              code: T || x || "200",
                              refId: y,
                              planCode: C,
                              msg: E,
                              fromCity: A.fromCity,
                              toCity: A.toCity,
                              fromDate: A.fromDateTime.split(" ")[0],
                              trafficType: A.trafficType,
                              productType: $.data.packageProductType,
                              ruleCode: $.data.ruleCode,
                              orderID: X,
                              flightNo: (w || []).map((function(e) {
                                return e.trafficNo
                              })).join(","),
                              subType: $.options.subType || ""
                            }, N), A.tcDuomaiInfo && A.tcDuomaiInfo.buyMoreCity && (B.buyMoreCity = A.tcDuomaiInfo.buyMoreCity, B.sameTraffic = !0, B.trafficType = 1 == A.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), getApp().globalData._hxBk1MaxDiscountAmount && (B.B1youhuiTag = "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元"), $.pushCommonEvent("hxwx-new-txy-submit-cdjkhd-tk-show", B)) : (M = A.trafficInfos, R = {}, (O = void 0 === M ? [] : M) && O.forEach((function(e, t) {
                              var n = (e || {}).seating || {};
                              R["armyManPrice" + (t + 1)] = n.armyManPrice || "", R["chdPrice" + (t + 1)] = n.chdPrice || "", R["stuPrice" + (t + 1)] = n.stuPrice || "", R["aduPrice" + (t + 1)] = n.downPrice || n.price || "", R["stuSource" + (t + 1)] = n.stuSource || "", R["chdSource" + (t + 1)] = n.chdSource || "", R["armyManSource" + (t + 1)] = n.armySource || ""
                            })), W = r({
                              code: T || x || "200",
                              refId: y,
                              planCode: C,
                              msg: b || v || "",
                              fromCity: A.fromCity,
                              toCity: A.toCity,
                              fromDate: A.fromDateTime.split(" ")[0],
                              trafficType: A.trafficType,
                              productType: $.data.packageProductType,
                              ruleCode: $.data.ruleCode,
                              orderID: X,
                              sameTraffic: $.pushEventParams && $.pushEventParams.sameTraffic,
                              subType: $.options.subType || "",
                              fromStation: A.fromStation,
                              toStation: A.toStation,
                              firstTrainNo: O[0] ? O[0].trafficNo : "",
                              secondTrainNo: O[1] ? O[1].trafficNo : ""
                            }, N), G && (q = $.data.useTTMiles || {}, W.isSale = $.options.isSale || !1, W = r({}, W, R, {
                              code: x,
                              lichengNum: q.useMiles,
                              lichengPay: q.discount
                            }), U = {
                              orderid: X,
                              itemid: decodeURIComponent(A.itemId || ""),
                              planid: A.planId || "",
                              requestid: A.requestid,
                              position: A.fromPosition || "0",
                              traceid: P
                            }, K = ["010023", "050001", "012035", "011035", "020001"], C && A.planId && K.includes(C) && ("560635560" === y ? $.pushCommonEvent("book2-zhongzhuan-ordersuccess", U) : "560635552" === y && $.pushCommonEvent("book2-tongche-ordersuccess", U))), (Y = k.trainStore.getStore("commonTrack")) && (W.skuDetail = Y), W.originSeatData = ($.data.planInfo || {})._originSeatData, J = $.getPredictTrack(s, Q.frontUseChildrenForecastPriceFlag), W.useChdPriceRequest = J.useChdPriceRequest, A.tcDuomaiInfo && A.tcDuomaiInfo.buyMoreCity && (W.buyMoreCity = A.tcDuomaiInfo.buyMoreCity, W.sameTraffic = !0, W.trafficType = 1 == A.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), getApp().globalData._hxBk1MaxDiscountAmount && (W.B1youhuiTag = "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元"), $.pushCommonEvent("hxwx-new-txy-submit-cdjkhd-tk-show", W)), !(0, u.checkIsSuccess)(n) || !n.data.success || 1 == a && !z) {
                            e.next = 63;
                            break
                          }
                          if ($.destorySessionId(), Z = $.pushEventParams, ee = Z.sameTraffic, te = Z.isSale, ne = Z.orderIndex, ae = 1 === d && 1 !== D, re = "https://train.17u.cn/smarttravel/wxmp/#/orderdetail?" + (ie = "sid=" + X + "&productType=" + h + "&transferType=" + f + "&refId=" + y + "&planCode=" + C), se = $.data.linkOrderNo || "", oe = $.data.noPasswordPayEligible ? "1" : "0", ce = $.data.comDirectDebit ? "1" : "0", ue = $.data.hXmianmiAB, de = c.default.hxNewPath + "/beforePay/beforePay?tdName=" + A.tdName + "&trafficType=" + A.trafficType + "&" + ie + "&sameTraffic=" + ee + "&isSale=" + te + "&orderIndex=" + ne + "&orderType=" + V + "&outRefid=" + ($.options.outRefid || "") + "&linkOrderNo=" + se + "&isLaosTrain=" + ($.data.isLaosTrain ? "1" : "0") + "&childBabyCount=" + JSON.stringify(j || "{}") + "&bookType=" + S + "&isMultiSameTrain=" + !!$.data.isMultiSameTrain + "&subType=" + ($.options.subType || "") + "&noPasswordPayEligible=" + oe + "&comDirectDebit=" + ce + "&hXmianmiAB=" + ue, $.options.isDetailgaiban && (de += "&isDetailgaiban=1"), 4 != h) {
                            e.next = 26;
                            break
                          }
                          return e.next = 23, (0, o.getUnionConfig)({
                            keys: ["20260313_paypage_wx_abtest"],
                            raw: !0
                          }).catch((function() {
                            return {}
                          }));
                        case 23:
                          le = e.sent, "A" === H.shortObj(le, "data.iTrainSwitch.20260313_paypage_wx_abtest", "Z") && (de = c.default.hxMinSkyPath + "/ff/beforePay/beforePay?tdName=" + A.tdName + "&trafficType=" + A.trafficType + "&" + ie + "&sameTraffic=" + ee + "&isSale=" + te + "&orderIndex=" + ne + "&orderType=" + V + "&outRefid=" + ($.options.outRefid || "") + "&linkOrderNo=" + se + "&isLaosTrain=" + ($.data.isLaosTrain ? "1" : "0") + "&childBabyCount=" + JSON.stringify(j || "{}") + "&bookType=" + S + "&isMultiSameTrain=" + !!$.data.isMultiSameTrain + "&subType=" + ($.options.subType || "") + "&shelfNewV2=" + (($.data.bookParams || {}).shelfNewV2 ? "1" : "0"));
                        case 26:
                          if (["TTT", "TT"].includes($.data.transferType) && (de += "&channelCode=" + ($.options.channelCode || "") + "&segmentType=" + ($.options.segmentType || "")), he = 1 == p && 4 == h, pe = !1, ae || he || (pe = !0, de = c.default.homeWebViewPath + '?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}&isSocket=smarttravel&src=' + encodeURIComponent((0, l.handleDomainMap)(re)), $.options.isDetailgaiban && (de = c.default.homeWebViewPath + '?needwrap=1&navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&isSocket=smarttravel&src=' + encodeURIComponent((0, l.handleDomainMap)(re)))), 4 != h || 1 != p || m == g) {
                            e.next = 36;
                            break
                          }
                          return fe = "因机票价格实时变动，您的订单总额由¥" + m + "，变动为¥" + g + "，是否继续本次支付？", H.showConfirm(fe, "继续支付", "", "重新查询", (function(e) {
                            e ? wx.navigateTo({
                              url: de,
                              fail: function() {
                                (0, u.toast)("页面跳转失败")
                              }
                            }) : wx.navigateBack({
                              delta: 2
                            })
                          })), e.abrupt("return");
                        case 36:
                          if (4 != h || 2 != p) {
                            e.next = 40;
                            break
                          }
                          return ["1012250", "1012251"].includes(T) && (E = _), $.showConfirm(T, E, de), e.abrupt("return");
                        case 40:
                          if (!G || !ae) {
                            e.next = 58;
                            break
                          }
                          return e.next = 43, $.getPayOrderDetail(X);
                        case 43:
                          if (!$.getPayAB($.data.paymentOrderDetail, $.data.planInfo.paymentSwitch) || $.data.useNoPassPay) {
                            e.next = 55;
                            break
                          }
                          return de = c.default.homeWebViewPath + '?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}&isSocket=smarttravel&src=' + encodeURIComponent((0, l.handleDomainMap)(re)), $.options.isDetailgaiban && (de = c.default.homeWebViewPath + '?needwrap=1&navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&isSocket=smarttravel&src=' + encodeURIComponent((0, l.handleDomainMap)(re))), pe = !0, e.next = 50, $.execWechatPay(h, te, "Book25", r({}, $.pushEventParams || {}, $.getCommonEventParams() || {}));
                        case 50:
                          if (e.sent) {
                            e.next = 53;
                            break
                          }
                          return e.abrupt("return");
                        case 53:
                          e.next = 56;
                          break;
                        case 55:
                          $.setData({
                            isShowProgress: !1
                          });
                        case 56:
                          e.next = 59;
                          break;
                        case 58:
                          $.setData({
                            isShowProgress: !1
                          });
                        case 59:
                          console.log("miniPathbook25", de), wx.navigateTo({
                            url: de,
                            success: function() {
                              pe && (L.globalData.hxOrderBack = !0)
                            },
                            fail: function() {
                              $.setData({
                                isShowProgress: !1
                              }), (0, u.toast)("页面跳转失败")
                            }
                          }), e.next = 68;
                          break;
                        case 63:
                          if ($.setData({
                              isShowProgress: !1
                            }), "LY0510000006" !== x || !["TT", "TTT"].includes(f)) {
                            e.next = 67;
                            break
                          }
                          return H.showAlertMsg({
                            msg: "当前乘客不支持便捷购票，请选择普通预订",
                            btnText: "知道了"
                          }), e.abrupt("return");
                        case 67:
                          H.showAlertMsg({
                            msg: b || v || "下单失败",
                            btnText: "知道了"
                          });
                        case 68:
                        case "end":
                          return e.stop()
                      }
                    }), t, $)
                  })));
                  return function(e, n) {
                    return t.apply(this, arguments)
                  }
                }(), (0, u.checkIsSuccess)(J) && J.data.success && J.data && J.data.msgKey ? this.bookResult({
                  msgKey: J.data.msgKey,
                  traceId: J.data.traceId
                }).then((function(e) {
                  Z(e)
                })) : Z(J, 1);
              case 21:
              case "end":
                return t.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.bookResult = function() {
        var t = i(e().mark((function t(n) {
          var a, i, r, s, o, c = this;
          return e().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                a = this.data.transferType, i = function() {
                  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e3;
                  return new Promise((function(t) {
                    setTimeout((function() {
                      t()
                    }), e)
                  }))
                }, r = void 0, s = 40, o = e().mark((function t() {
                  var o, u, d, l, p, f, m, g, T;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return e.next = 2, i(1e3);
                      case 2:
                        return e.next = 4, (0, h.bookResult)(n);
                      case 4:
                        o = e.sent, u = (o || {}).data || {}, d = u.productType, l = u.ffStatus, p = u.success, f = u.paymentType, m = u.status, g = u.errorCode, T = function() {
                          r = o, s = 0
                        }, p || "LY0510020007" == g ? 4 === d ? !p || 1 !== l && 2 !== l ? s -= 1 : T() : p ? ["TT", "TTT"].includes(a) && 1 == f && void 0 !== m ? 1 == m ? T() : s -= 1 : T() : s -= 1 : T();
                      case 8:
                      case "end":
                        return e.stop()
                    }
                  }), t, c)
                }));
              case 5:
                if (!(s > 0)) {
                  t.next = 9;
                  break
                }
                return t.delegateYield(o(), "t0", 7);
              case 7:
                t.next = 5;
                break;
              case 9:
                return t.abrupt("return", r);
              case 10:
              case "end":
                return t.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.passengerCompletion = function(e) {
        var t = this,
          n = this.data.passengers,
          a = ["HX-WECHAT-CX-HX-DDTX-P4", "HX-WECHAT-CX-HX-DDTX-P5", "HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"],
          i = (0, p.getIsEticketStatus)(e),
          r = e.filter((function(e) {
            return a.includes(e.shelfCode) && !e._freeXp
          })).length > 0,
          s = n.filter((function(e) {
            return !!(e.cardNo.indexOf("*") > -1 && e.is12306) && (!n.find((function(t) {
              return t.cardNo === e.cardNo && t.cardType == e.cardType && t.pType != e.pType
            })) || 2 != e.pType)
          })),
          o = this.data.cardNoLoseAB && "TT" === this.data.transferType && !i;
        if (!s.length || !(i || r || o)) return !0;
        var c = this.selectComponent("#setCertNoPop");
        c && c.init(s, (function(e) {
          s.forEach((function(t, a) {
            var i = e[a];
            n.forEach((function(e, a) {
              if (e.Lid === t.Lid) {
                var r = n[a];
                r.cardNo = i, n.splice(a, 1, r)
              }
            }))
          })), t.setData({
            passengers: n
          }, (function() {
            t.handleBookOrderProcess(1)
          }))
        }))
      }, s.goToInsurance = function() {
        this.__isRecommendValue = !0, this.handleBookOrderProcess(1);
        var e = this.selectComponent("#additionalServices");
        e && e.hide()
      }, s.handleCancel = i(e().mark((function t() {
        var n, a, i, r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (this.setData({
                  popVisible: !1
                }), n = this.data, a = n.selectedInsShelf, i = n.popServiceData, this.trackNewShelfSeat("cancel", i && i.products || [], i.shelfCode), this.__isRecommendValue = !1, !a) {
                e.next = 10;
                break
              }
              return e.next = 7, this.skipInsConfirmPage(i);
            case 7:
              if (!e.sent) {
                e.next = 10;
                break
              }
              return e.abrupt("return");
            case 10:
              this.handleBookOrderProcess(1), i && this.trackNewShelfSeat("cancel", [i], i.shelfCode), (r = this.selectComponent("#additionalServices")) && r.hide();
            case 14:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), s.handleConfirm = function() {
        var t = i(e().mark((function t(n) {
          var a, i, r, s, o, c, u, d;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (this.setData({
                    popVisible: !1
                  }), a = this.data, i = a.selectedInsShelf, r = a.popServiceData, this.trackNewShelfSeat("click", r && r.products || [], r.shelfCode), this.__isRecommendValue = !0, !i) {
                  e.next = 10;
                  break
                }
                return e.next = 7, this.skipInsConfirmPage(r);
              case 7:
                if (!e.sent) {
                  e.next = 10;
                  break
                }
                return e.abrupt("return");
              case 10:
                this.handleBookOrderProcess(1), (s = this.selectComponent("#additionalServices")) && s.hide(), o = this.data, c = o.trueUnionFlightFlag, u = o.planInfo, d = H.shortObj(n, "currentTarget.dataset.scene", 1), "FF" == this.data.transferType && (0, C.setTrackPoint)("newhxkk-book2.5shangpintc-click", "book2.5增值弹窗点击", this.data.popServiceData, {
                  scene: d,
                  trafficType: c ? 1 : 2,
                  shipType: (u || {}).productGroupType
                });
              case 16:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), s.handleCheckDesc = function(e) {
        var t = e.detail || {},
          n = this.data.insMask;
        n.visible = !0, n.title = t.productName, n.content = t.configTextList.productServiceDes;
        var a = this.data,
          i = a.transferType,
          s = (a.planInfo, t.shelfCode),
          o = t.categoryType;
        if (["TT", "TTT"].indexOf(i) > -1) {
          var c = t.extendInfo || {},
            u = c.insuranceIntroduce,
            d = c.compensateNotice,
            l = c.compensateNoticeUrl,
            h = void 0 === l ? "" : l;
          if ("9011" == t.categoryType) {
            var p = d ? d + h : (0, m.handleInsuranceIntroduce)({
              shelfCode: s,
              insuranceIntroduce: u,
              products: [t]
            });
            n.content = p || n.content
          } else if (["HX-WECHAT-CX-HX-CCXQ-P25", "HX-WECHAT-CX-HX-CCXQ-P21", "HX-WECHAT-CX-HX-CCXQ-P9"].includes(t.shelfCode) && t && t.extendInfo && t.extendInfo.configTextList) {
            if (this.showV3Explain(t)) return
          } else if ("9049" == t.categoryType && c.subSkuInfos && c.subSkuInfos.length && c.subSkuInfos.find((function(e) {
              return "9011" == e.cateCode
            }))) {
            var f = d ? d + h : (0, m.handleInsuranceIntroduce)({
              shelfCode: s,
              insuranceIntroduce: u,
              products: [t]
            });
            o = "9011", n.content = f + n.content
          }
        }
        n.type = "default", "FF" === i || ["TI", "IT"].includes(i) || (n.currentData = r({}, n.currentData, {
          extendInfo: t.extendInfo,
          categoryType: o
        })), this.setData({
          insMask: n
        })
      }, s.showV3Explain = function(e) {
        var t = e || {},
          n = wx.tcUtil.get(t, "extendInfo.configTextList") || {},
          a = n.packageBenefits,
          i = void 0 === a ? [] : a,
          r = n.headSalePoint,
          s = n.productPicture,
          o = n.productDetail,
          c = t.extendInfo || {};
        if (Object.assign(c, {
            productName: t.productName,
            salePrice: t.salePrice,
            marketPrice: t.marketPrice
          }), i.length) c.configTextList.equityInfoList = i.map((function(e, t) {
          var n = e.code || "",
            a = e.saleDetail;
          return n && n.includes(I.shelfEnum.insurance) && "@compensateClause" == e.saleDetail && (a = I.shelfEnum.insurance), {
            equityDetail: a,
            equityName: e.name,
            equityOrder: t + 1,
            equityPhoto: e.picture,
            equityPhoto2: e.picture,
            equitySalePoint: e.saleInfo,
            equitySummray: e.summary
          }
        }));
        else {
          if (!o) return !1;
          Object.assign(c.configTextList, {
            salePoint: r,
            productPhoto: s
          })
        }
        return this.skuDescHx = this.selectComponent("#skuDescHx"), !!this.skuDescHx && (this.skuDescHx.init({
          productName: t.productName,
          extendInfo: c,
          categoryType: t.categoryType,
          isV3: !0
        }), this.skuDescHx.show(), !0)
      }, s.handleCancelChoose = function(e) {
        var t = e.detail,
          n = (t.index, t.item),
          a = this.data,
          i = a.allAddValue,
          r = void 0 === i ? [] : i,
          s = a.shelfMain,
          o = a.serviceList,
          c = a.transferType,
          u = n.item,
          d = u.skuCode,
          l = u.shelfCode,
          h = u.routeIndex,
          p = !0;
        if (r.forEach((function(e) {
            e.skuCode === d && (p = !1, "HX-WECHAT-CX-HX-DDTX-P4" === l || "HX-WECHAT-CX-HX-DDTX-P8" === l ? h === e.routeIndex && (e.isCancelChoose = !e.isCancelChoose) : e.isCancelChoose = !e.isCancelChoose)
          })), "TT" == c && this.handleBook2Shelf(n), p && s.skuCode === d) s.isCancelChoose = !s.isCancelChoose, s.selected = !s.isCancelChoose, this.setData({
          shelfMain: s
        });
        else if (p) {
          var f = o.findIndex((function(e) {
            return e.shelfCode === l
          }));
          f > -1 && (o[f].isCancelChoose = !o[f].isCancelChoose, o[f].selected = !o[f].isCancelChoose, this.setData({
            serviceList: o
          }))
        }
        this.setPriceDetail()
      }, s.handleBook2Shelf = function(e) {
        if ("HX-WECHAT-CX-HX-DDTX-P19" == ((e || {}).item || {}).shelfCode) {
          var t = H.findMuchPageUrlAt("/mergeTrain/wisdomtravel/book2/book2");
          if (t > -1) {
            var n = getCurrentPages()[t];
            n && n.chooseSameVan && setTimeout((function() {
              n.chooseSameVan && n.chooseSameVan()
            }), 500)
          }
        }
      }, s.getCommonEventParams = function() {
        var e = this.data,
          t = e.bookParams,
          n = e.refId,
          a = e.planCode,
          i = e.planInfo,
          r = "12306电子票";
        return t.allAddValue.some((function(e) {
          return e.extendInfo && !e.extendInfo.attach12306
        })) && (r = "电子客票"), {
          channelType: r,
          trafficType: i.trafficType,
          tdName: i.tdName,
          refId: n,
          planCode: a
        }
      }, s.pushCommonEvent = function(e, t) {
        var n = this.getCommonEventParams(),
          a = t ? r({}, n, t) : n;
        return "toBookConflictOrder" == e ? void(this.skyLogInfo = a) : void H.pushEvent(e, a)
      }, s.clickTipIcon = function(e) {
        if ("FF" != this.data.transferType) {
          var t = this.data.popServiceData || {},
            n = this.data.insMask;
          n.visible = !0, n.title = t.productName, n.content = (t.configTextList || {}).productServiceDes, n.type = "default", this.setData({
            insMask: n
          }), this.trackNewShelfSeat([t], t.shelfCode)
        } else {
          var a = e.detail,
            i = a.item,
            r = a.pos;
          this.checkDesc({
            currentTarget: {
              dataset: {
                item: i,
                pos: r
              }
            }
          })
        }
      }, s.setFFPoint = function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          a = this.data,
          i = a.trueUnionFlightFlag,
          s = a.planInfo,
          o = r({
            trafficType: i ? 1 : 2,
            shipType: (s || {}).productGroupType,
            skuCode: t
          }, n);
        H.pushEvent(e, o)
      }, s.priceDetailShow = function() {
        "FF" == this.data.transferType && this.setFFPoint("newhxkk-book2.5yemian-clickprice")
      }, s.trackNewShelfSeat = function(e, t, n) {
        try {
          var a = (this.data.planInfo || {}).trafficInfos,
            i = this.data || {},
            r = i.is12306Split,
            s = i.routeIndex,
            o = void 0 === s ? 1 : s,
            c = i.splitToMergeFalg,
            u = void 0 !== c && c,
            d = t || [],
            l = this.__shelfUuid,
            h = this.__shelfTraceId,
            p = d.map((function(e, t) {
              return {
                position: t + 1,
                skuCode: e.skuCode,
                spuCode: e.spuCode,
                salePrice: e.salePrice,
                categoryType: e.categoryType
              }
            }));
          if (a && a.length && p.length) {
            var f = a[0].seating || {},
              g = (a[1] || {}).seating || {},
              T = (a[2] || {}).seating || {},
              y = {
                0: f,
                1: g,
                2: T
              },
              k = (r && !u && o - 1 >= 0 ? [a[o - 1]] : a).map((function(e, t) {
                return (0, m.handleNewShelfTripEventData)(e, y[t])
              })),
              x = (0, C.getSegmentType)(a, {
                firstSeat: f,
                secondSeat: g,
                thirdSeat: T
              }),
              b = {
                tripSegments: k,
                itemList: p,
                requestId: l,
                traceId: h,
                segmentType: x,
                channelCode: this.options && this.options.channelCode ? this.options.channelCode : ""
              };
            "order-submit" === e && (b.checkedProductList = d.map((function(e) {
              return {
                skuCode: e.skuCode,
                requestId: e.requestId || l
              }
            })), delete b.itemList);
            var v = "wx-wisdom-" + (["click", "show", "cancel"].includes(e) ? "product-" : "") + e;
            console.log(v, b, n), H.pushEvent(v, b, n, "wisdomOrderFormPage2")
          }
        } catch (e) {}
      }, s.isInsPubPid = function(e) {
        var t = e || {},
          n = t.categoryType,
          a = t.extendInfo;
        return "9011" == n || "9049" == n && !!(((a || {}).subSkuInfos || []).find((function(e) {
          return "9011" == e.cateCode
        })) || !1)
      }, s.handlePageBack = function() {
        var e = this,
          t = this.showRightsStopPop();
        if (t) {
          var n = this.selectComponent("#rightsStopPop");
          n && n.init(t, (function(t, n) {
            t ? e.handleRightsStop(n) : wx.navigateBack({
              delta: 1
            })
          }))
        } else wx.navigateBack({
          delta: 1
        })
      }, s.getMaxDiscountMiles = function() {
        var e = this.selectComponent("#hxMiles");
        return e && e.data.maxDiscountMiles || 0 ? e.data : {}
      }, s.showRightsStopPop = function() {
        var e = this.data,
          t = e.enableCouponCount,
          n = e.useTTMiles,
          a = e.coupon,
          i = e.transferType,
          s = this.getMaxDiscountMiles() || {},
          o = N.format(new Date, "yyyyMMdd"),
          c = null;
        if (!(H.getStorage("_showRightsStopPop") == o) && ("TT" == i || "TTT" == i) && !this.options.supportBook2UserRights && (t && t.length || s.maxDiscountMiles) && !a && !n) {
          t.sort((function(e, t) {
            return t.price - e.price
          }));
          var u = t.filter((function(e) {
            return e.price == t[0].price
          }));
          u.sort((function(e, t) {
            return new Date(e.endTime) - new Date(t.endTime)
          })), c = ((u[0] || {}).price || 0) < (s.maxDiscountMiles || 0) ? r({
            _type: "mile"
          }, s) : r({
            _type: "coupon"
          }, u[0]), H.setStorage("_showRightsStopPop", o)
        }
        return c
      }, s.handleRightsStop = function(e) {
        var t = this.selectComponent("#hxMiles"),
          n = this.selectComponent("#trainCoupon"),
          a = this.selectComponent("#submitOrder");
        "coupon" == e._type ? n && n.setChooseCoupon(e.voucherCode) : t && t.onCheck(), a && a.showDiscountTips()
      }, s
    }
    return function(e, n) {
      if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function, not " + t(n));
      e.prototype = Object.create(n && n.prototype, {
        constructor: {
          value: e,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(e, n) : e.__proto__ = n)
    }(X, w.BasePage), s(X, [{
      key: "onLoad",
      value: function() {
        var t = i(e().mark((function t(n) {
          var a;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return n.segmentType && (n.segmentType = decodeURIComponent(n.segmentType)), this.checkStoreKey(f.default.get("book2")), e.next = 4, this.getAllAbAndSwitch();
              case 4:
                this.initData(n), a = n.bookType, this._discountsList = {
                  couponUseIndex: -1,
                  ttMilesUseIndex: -1,
                  maxPriceRouteIndex: -1
                }, getApp().globalData["hxwx-new-pageDetail"] && (getApp().globalData["hxwx-new-pageDetail"].bookType = a || "normal"), (0, u.pushHxEv)("hxwx-new-book2-5", JSON.stringify(this.options), getApp().globalData["hxwx-new-pageDetail"]), L.globalData.hxOrderBack = !1;
              case 11:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }()
    }, {
      key: "onShow",
      value: function() {
        return L.globalData.hxOrderBack ? (L.globalData.hxOrderBack = !1, void wx.reLaunch({
          url: "/page/home/ordernew/order"
        })) : void this.handleInsBack()
      }
    }, {
      key: "onUnload",
      value: function() {
        var e = H.findMuchPageUrlAt("/mergeTrain/wisdomtravel/book2/book2");
        if (e > -1) {
          var t = this.data.allAddValue || [],
            n = getCurrentPages()[e] || {},
            a = t.findIndex((function(e) {
              return "HX-WECHAT-CX-HX-DDTX-P19" == e.shelfCode
            })),
            i = n.data && n.data.sameVanShelf || [];
          a > -1 && i.length && i[0].isCancelChoose && (i[0].isCancelChoose = void 0)
        }
      }
    }]), X
  }();
(0, X.tPage)(new O);