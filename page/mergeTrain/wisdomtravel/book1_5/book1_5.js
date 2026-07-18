require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../@babel/runtime/helpers/typeof");

function i(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function a(t) {
  if (Array.isArray(t)) {
    for (var e = 0, i = Array(t.length); e < t.length; e++) i[e] = t[e];
    return i
  }
  return Array.from(t)
}

function r(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, i) {
      return function a(r, o) {
        try {
          var n = e[r](o),
            s = n.value
        } catch (t) {
          return void i(t)
        }
        return n.done ? void t(s) : Promise.resolve(s).then((function(t) {
          a("next", t)
        }), (function(t) {
          a("throw", t)
        }))
      }("next")
    }))
  }
}
var o = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var i = [],
        a = !0,
        r = !1,
        o = void 0;
      try {
        for (var n, s = t[Symbol.iterator](); !(a = (n = s.next()).done) && (i.push(n.value), !e || i.length !== e); a = !0);
      } catch (t) {
        r = !0, o = t
      } finally {
        try {
          !a && s.return && s.return()
        } finally {
          if (r) throw o
        }
      }
      return i
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (t[a] = i[a])
    }
    return t
  },
  s = function() {
    function t(t, e) {
      for (var i = 0; i < e.length; i++) {
        var a = e[i];
        a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, a.key, a)
      }
    }
    return function(e, i, a) {
      return i && t(e.prototype, i), a && t(e, a), e
    }
  }(),
  c = i(require("./template/noticeWarn/noticeWarn")),
  f = i(require("../common/js/common")),
  d = require("../common/js/api/book1_5"),
  l = require("../common/js/api/common"),
  h = require("../common/js/http/tool"),
  u = i(require("../../../mergeTraincommon/script/user")),
  m = require("../../../mergeTraincommon/new/store/store"),
  p = i(require("../common/js/storage")),
  T = i(require("../common/js/config")),
  g = require("../common/js/util"),
  y = require("../../../traincommon/script/common"),
  C = require("../common/js/trackEvent"),
  S = require("../common/js/workTime"),
  b = require("../common/js/math"),
  v = i(require("./behaviors/shelfBindingMarketingActivities")),
  I = i(require("./behaviors/abCache")),
  x = i(require("./behaviors/transferVip.js")),
  D = i(require("./behaviors/sessionId.js")),
  k = i(require("./behaviors/maxReducePricePopBehaviors")),
  F = i(require("./behaviors/share")),
  w = i(require("./behaviors/ffCouponBehaviors")),
  P = i(require("./behaviors/loginBehaviors.js")),
  N = i(require("./behaviors/pushEventFF.js")),
  A = require("../common/js/date"),
  L = (require("./book1_5Store.js"), require("../../../mergeTraincommon/new/script/base")),
  _ = require("../../../mergeTraincommon/new/script/tPage.js"),
  O = (require("../../../../util/regenerator-runtime.js"), getApp()),
  B = require("../../../mergeTraincommon/script/tUtil"),
  E = require("../../../mergeTraincommon/new/store/storage.js").storage,
  M = require("../../../../util/common"),
  j = require("../../../../util/util.js"),
  R = require("../../../../util/md5.js"),
  q = function(i) {
    function _(i) {
      var s = this;
      ! function(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
      }(this, _);
      var L = function(t, i) {
        if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !i || "object" != e(i) && "function" != typeof i ? t : i
      }(this, (_.__proto__ || Object.getPrototypeOf(_)).call(this, i));
      return L.behaviors = [P.default, v.default, I.default, x.default, D.default, k.default, F.default, w.default, N.default], L.data = {
        feedbackParams: null,
        book15NewStyle: !1,
        boo15SameTrainDuomaiConfig: null,
        onLoadPopStatus: 0,
        shareBtn: !1,
        enjoyTitle: [],
        trainSeatInfo: null,
        isIphoneX: wx.tcValidate.isIPhoneX(),
        options: null,
        refId: "",
        planCode: "",
        noticeConfig: {
          showTips: !0,
          showEpidemicPop: !1,
          stopToBook: !0,
          departCity: {},
          arriveCity: {},
          abModel: {},
          pageTitle: ""
        },
        otherNts: [{
          nt: 3,
          nd: "中转提示",
          nr: "若遇不可抗力影响乘客行程，导致一程调整，需乘客自行办理退改事宜并承担相应费用"
        }],
        sts: [],
        queryData: {
          transferType: ["T", "B"]
        },
        routeInfo: [],
        transferType: "",
        combinationSeats: [],
        minPriceFlightProduct: {},
        trafficInfos: [],
        hxRemainingTicketsAlert: {
          visible: !1,
          message: "当前行程车票已售空，请选购其他推荐方案"
        },
        hxRemainingTimeAlert: {
          visible: !1,
          message: "1程距离发车小于30分钟\n无法购买，看看其它方案吧～"
        },
        hxTimeOutAlert: {
          visible: !1,
          message: "来晚啦，该车次方案已变更，请选购其他推荐方案"
        },
        hxHHTimeOutAlert: {
          visible: !1,
          message: "来晚啦，该车次方案已变更，为您推荐其他方案。"
        },
        dealTimeOut: !1,
        isWorkTime: !0,
        restTime: "",
        spanTime: 0,
        trafficType: "",
        flightCabinRefreshTime: 0,
        flightProducts: [],
        isCloseTogetherChild: !0,
        defaultCabin: "",
        outRefid: "",
        isCrossBorder: !1,
        isLaosTrain: !1,
        laosStations: [],
        threeTrain12306: !0,
        showTicktGuidePop: !1,
        showGuidePopAfter: !1,
        FFRemindNoticeList: [],
        currentFFNoticeId: "1",
        currentFFTabNoticeId: "",
        currentFFNoticeActive: "1",
        mossCodeInfo: null,
        huixingSceneChange: "Z",
        hhpbtcAB: "Z",
        isTtTrafficLoaded: !1,
        threeTransferInfo: {},
        sameTrainConfig: !1,
        isFlightTimeChange: !1,
        friendlyTip: [],
        transferInfoAnchor: "",
        transferInfoAnchorCss: "",
        hasFlightChangeFreeRefund: !1,
        flightProductSystem: 0,
        ffInfoList: [],
        selectedIndex: 0,
        showFF15fatj: !1,
        beforeHBFFData: {},
        TIData: {
          flightId: "",
          trainId: "",
          schemeType: "",
          requestId: "",
          adtNum: 0,
          chdNum: 0,
          infNum: 0
        },
        logoV: "",
        tcDuomaiInfo: {},
        transferServiceConfig: null
      }, L.onShareAppMessage = function() {
        var e = r(t().mark((function e(i) {
          var a, r, o, n, s, c, f, d, l;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (!["FT", "TF"].includes(this.data.transferType)) {
                  t.next = 2;
                  break
                }
                return t.abrupt("return", {
                  path: "page/home/index/index"
                });
              case 2:
                if ((a = (0, y.deepCopy)(this.data.options)).from = "share", r = {
                    path: "page/mergeTrain/wisdomtravel/book1_5/book1_5?" + (0, g.buildOptions2Query)(a)
                  }, o = B.shortObj(i, "target.dataset", {}), n = o.sharetype, s = o.img, !["TT", "TTT"].includes(this.data.transferType)) {
                  t.next = 17;
                  break
                }
                return a.refId = "1694369031", c = "", f = "三个点", d = "裂变_hxccxq_sgd_hy_click", "button" === i.from ? (f = "分享按钮", a.refId = "1693527164", a.shareKey = this.getShareKey("hx_btn_share", "20250919hxccxqyshare_A"), d = "裂变_hxccxq_btnshare_click", n ? ("style1" === n ? (a.refId = "1694367023", f = "截屏弹窗01", d = "裂变_hxccxq_jieping_sharebtn01_click") : "style2" === n && (a.refId = "1694362425", f = "截屏弹窗02", d = "裂变_hxccxq_jieping_sharebtn02_click"), c = s, a.shareKey = this.getShareKey("hx_jieping_btnshare", "20250919hxccxqyjieping_B")) : c = "https://file.40017.cn/wisdomtravel/wisdom/minip/book15/book15-share-top-btn-img.png") : a.shareKey = this.getShareKey("hx_sgd_share_hy", "20250919hxccxqyshare_A"), l = "page/mergeTrain/wisdomtravel/book1_5/book1_5?" + (0, g.buildOptions2Query)(a), this.shareTrack(d, "裂变_慧行车次详情_" + f + "_点击分享好友", {
                  from: this.options.from,
                  shareKey: a.shareKey,
                  refId: a.refId,
                  isShow: !1
                }), t.abrupt("return", {
                  title: "发现好线路，余票紧张，速来预订",
                  imageUrl: c,
                  path: l
                });
              case 17:
                return t.abrupt("return", r);
              case 18:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), L.getSegmentType = function(t) {
        return "TT" == t.transferType || "TTT" == t.transferType ? "2" == t.ts1SaleFlag || "2" == t.ts2SaleFlag ? "抢票" : "TT" == t.transferType ? "两程" : "三程" : "火X"
      }, L.getChildrenTogetherConfig = function(t, e) {
        var i = this,
          a = !(e || []).filter((function(t) {
            return "T" == t.routeType
          })).map((function(t) {
            return ((t.fromDateTime || "").split(" ")[0] || "").split("-")[0]
          })).every((function(t) {
            return "2022" == t
          }));
        O.globalData.train = O.globalData.train || {}, a ? (0, l.getUnionIdAbTest)({
          keyNames: "ChildrenTogether"
        }).then((function(e) {
          var a = 0 != ((e || {}).data || {}).ChildrenTogether;
          i.setData({
            isCloseTogetherChild: a && !["TI", "IT"].includes(t)
          }), O.globalData.train.hxtrainRemoveAccChildFlagAB = a
        })) : (this.setData({
          isCloseTogetherChild: !1
        }), O.globalData.train.hxtrainRemoveAccChildFlagAB = !1)
      }, L.setMossCode = function() {
        var t = this;
        wx.getSystemInfo({
          success: function(e) {
            if (e.windowWidth) {
              var i = (e.safeArea || {}).bottom || 0,
                a = e.windowHeight;
              e.windowWidth;
              2 * (a - i);
              var r = T.default.traceId;
              try {
                r = "hx/" + B.getStorage("_tc_wx_session_id") + "/" + (B.getStorage("tongcheng.openid") || "")
              } catch (t) {}(0, l.getMossPassword)({
                width: e.windowWidth,
                system_stable_id: r
              }).then((function(e) {
                var i = e.data || {},
                  a = i.result || {};
                if (200 == e.code && 0 === i.code && a.picture) {
                  var r = {
                    picture: a.picture,
                    width: a.width,
                    height: a.height
                  };
                  t.setData({
                    mossCodeInfo: r
                  })
                }
              }))
            }
          }
        })
      }, L.checkAndRedirectTBBT = function(t) {
        var e = t.transferType || "";
        if ("TB" === e || "BT" === e) {
          var i = Object.keys(t).map((function(e) {
            return e + "=" + encodeURIComponent(t[e])
          })).join("&");
          return wx.redirectTo({
            url: "/page/mergeTrain/wisdomsky/views/tb/book15/book15?" + i,
            fail: function(t) {
              console.error("TB/BT 重定向失败:", t)
            }
          }), !0
        }
        return !1
      }, L.initOnLoad = function() {
        var e = r(t().mark((function e(i, a) {
          var s, c, f, d, h, p, g, y, C, S, b, v, I, x, D, k, F, w, P, N, A, L, _, O, M, j, R, q, z = this;
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (!this.checkAndRedirectTBBT(i)) {
                  e.next = 2;
                  break
                }
                return e.abrupt("return");
              case 2:
                return this.options = i, s = i.itemId || "", e.next = 6, this.setAllABAndSwitchWithType(i.transferType);
              case 6:
                c = getApp().globalData || {}, f = B.shortObj(c, "hx_abAndSwitch_cache.iTrainSwitch.fftraceIdOpen", !1), d = i.transferType || "", ["TT", "TTT"].includes(d) && (this.setData({
                  shareBtn: !0
                }), h = this.getShareKey("hx_btn_share", "20250919hxccxqyshare_A"), this.shareTrack("裂变_hxccxq_btnshare_show", "裂变_慧行车次详情_分享按钮_曝光", {
                  from: this.options.from,
                  shareKey: h,
                  refId: this.options.refId,
                  isShow: !0
                })), (1 == i.isFromFlight || 2 == i.isFromFlight) && (i.fromcity = i.dcn, i.tocity = i.acn, "onload" === a && f && (m.trainStore.setStore("tTraceId", T.default.traceId), this._fftraceIdOpen = !0)), p = B.shortObj(c, "hx_abAndSwitch_cache.iTrainSwitch.sameTrainConfig", !1), g = "TT" === d && !i.fromNearLine, y = this.data.TIData, ("TI" === d || "IT" === d) && (C = i.flightId, S = i.trainId, b = i.schemeType, v = i.requestId, I = i.adtNum, x = i.chdNum, D = i.infNum, k = i.basicProductCode, F = i.iFlightScene, w = i.iFlightShared, P = i.iFlightRefId, y = n({}, y, {
                  flightId: C,
                  trainId: S,
                  schemeType: b,
                  requestId: v,
                  source: 852,
                  adtNum: Number(I) || 0,
                  chdNum: Number(x) || 0,
                  infNum: Number(D) || 0,
                  basicProductCode: k,
                  iFlightScene: F,
                  iFlightShared: w,
                  iFlightRefId: P
                })), N = {};
                try {
                  i.cityInfo ? N = JSON.parse(i.cityInfo) : i.cityCode && (7 === (A = JSON.parse(i.cityCode)).length && (L = o(A, 3), _ = L[0], O = L[1], M = L[2], N = {
                    fcId1: _,
                    fcId2: M,
                    tcId1: M,
                    tcId2: O
                  }))
                } catch (t) {}
                return this.setData({
                  shareBtn: this.data.shareBtn,
                  supportNearLine: g,
                  transferType: d,
                  itemId: s,
                  refId: i.refId || i.refid || "",
                  planCode: i.planCode,
                  options: i,
                  visitPageTimeStamp: (new Date).valueOf(),
                  newFromTrainFF: i.newFromTrainFF,
                  defaultCabin: i.cabin || "",
                  threeSameTrain: "TTT" === i.transferType && i.sameTraffic,
                  sameTrainConfig: "A" === p || p,
                  isFromListRecSameTrain: i.from && "listRec" === i.from,
                  ffInfoAb: "FF" === d,
                  directTrain: i.directTrain,
                  TIData: y,
                  tcDuomaiInfo: JSON.parse(i.tcDuomaiInfo || "{}"),
                  cityInfo: N
                }), this.skeletonSTimeStamp = (new Date).valueOf(), B.pushEvent("hxwx-new-book15-skeleton-and-query", {
                  planCode: i.planCode,
                  transferType: d,
                  stage: 1
                }), e.next = 22, this.initTransportInfo(i, d);
              case 22:
                if ("TT" !== d && "TTT" !== d) {
                  e.next = 43;
                  break
                }
                return this.queryTrainProduct(), "onload" == a && (this.isgetTTCombinSeat2 = !0), m.trainStore.setStore("commonTrack", void 0), (0, l.getUnionConfig)({
                  raw: !0,
                  keys: ["HkTrain12306Switch"]
                }).then(function() {
                  var e = r(t().mark((function e(i) {
                    var a, r, o, n, s, c;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          a = "A" === B.shortObj(i, "data.iTrainSwitch.HkTrain12306Switch", ""), r = B.shortObj(getApp().globalData, "hx_abAndSwitch_list_cache.iTrainSwitch.20250403_youhuiPrice", "Z"), o = B.shortObj(getApp().globalData, "hx_commonConfig_cache.HxBK15DiscountABValue", []), n = B.shortObj(getApp().globalData, "hx_commonConfig_cache.HxBK15DiscountComplianceABValueP25", []), s = B.shortObj(getApp().globalData, "hx_commonConfig_cache.HxBK15DiscountLayerABValue", []), c = B.shortObj(getApp().globalData, "hx_commonConfig_cache.HxBK15DiscountUIABValue", []), z.setData({
                            HkTrain12306Switch: a,
                            youhuiPriceABVal: o.includes(r),
                            youhuiPriceComplianceAB: n.includes(r),
                            youhuiPriceLayerAB: s.includes(r),
                            youhuiPriceUIAB: c.includes(r)
                          });
                        case 7:
                        case "end":
                          return t.stop()
                      }
                    }), e, z)
                  })));
                  return function(t) {
                    return e.apply(this, arguments)
                  }
                }()), u.default.getTrainLoggedWithAutologin("hxBook15"), setTimeout((function() {
                  var t = E.get("train_kyfwResultNew");
                  B.pushEvent("hxxqy_12306autoLogin_show", {
                    isSuccee: z.isLogin() ? "Y" : "N",
                    autoLoginCode: t ? t.code : "",
                    merchantCode: t ? t.merchantCode : "",
                    isVerification: getApp().globalData._hxGoToVerify ? "Y" : "N"
                  })
                }), 1e3), e.next = 31, this.getHxTransTime();
              case 31:
                return e.next = 33, this.getTTCombinSeat2();
              case 33:
                this.getLaosStations(), this.checkCrossBorderStation(this.data.trafficInfos), (j = this.data.trafficInfos || []).length && j[0].sameTrain ? (B.pushEvent("hxwx-new-zxxz-train-tcjt-show"), B.pushEvent("hxwx-new-zxxz-train-tchzts-show"), B.pushEvent("hxwx-new-tchz-sjzy-show", {
                  trafficType: this.data.transferType
                })) : B.pushEvent("hxwx-new-zxxz-train-jt-show"), R = "换乘导航", j.length && j[0].toStation == j[1].fromStation && (R = "换乘攻略"), B.pushEvent("hxwx-new-zxxz-train-zzhc-show", {
                  trafficGuide: R
                }), "share" == this.options.from && this.options.shareKey && this.shareTrack("裂变_hxccxq_show", "裂变_接收者进入慧行车次详情", {
                  from: this.options.from,
                  shareKey: this.options.shareKey,
                  refId: this.options.refId,
                  isShow: !0
                }), e.next = 44;
                break;
              case 43:
                "FT" === d || "TF" === d ? (u.default.getTrainLoggedWithAutologin("hxBook15"), this.getFlightCabinRefreshTime(), this.setMossCode(), this.getFTCombinSeat()) : "FF" === d ? (this.loadProductAb(), this.getFlightCabinRefreshTime(), B.pushEvent("hxwx-new-book15-skeleton-and-query", {
                  planCode: i.planCode,
                  transferType: d,
                  stage: 2
                }), this.handleChildBabyCount(), this.setMossCode(), this.getFFCombinSeat({
                  success: function() {
                    var e = r(t().mark((function e() {
                      return t().wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                          case 0:
                            return t.next = 2, z.initNoticePopFlag();
                          case 2:
                            if (t.sent) {
                              t.next = 5;
                              break
                            }
                            z.data.onLoadPopStatus = 1, z.setData({
                              onLoadPopStatus: 1
                            }, (function() {
                              z.checkAndShowPopups()
                            }));
                          case 5:
                            z.getTransferNoticeData(), z.pushFFEventShow("b15");
                          case 7:
                          case "end":
                            return t.stop()
                        }
                      }), e, z)
                    })));
                    return function() {
                      return e.apply(this, arguments)
                    }
                  }()
                }), this.setData({
                  kkhbmftg: "FF" === d
                })) : ["TI", "IT"].includes(d) && (this.getFlightCabinRefreshTime(), u.default.getTrainLoggedWithAutologin("hxBook15"), this.getTICombinSeat());
              case 44:
                q = i.bk1MaxDiscountAmount, getApp().globalData._hxBk1MaxDiscountAmount = q, "FF" !== d && this.initNoticePopFlag(), ["TT", "TTT"].includes(d) && this.getNoticeData(i), ["1", "2"].includes(i.isFromFlight) || this.onLoadTrackEvent(), (0, l.getUnionConfig)({
                  raw: !0,
                  keys: ["blockTrainCoupon", "storeKeyCheckSwitch"]
                }).then((function(t) {
                  var e = B.shortObj(t, "data.iTrainSwitch.blockTrainCoupon", !1),
                    i = B.shortObj(t, "data.iTrainSwitch.storeKeyCheckSwitch", !1);
                  z.giveBk2Config = {
                    blockTrainCoupon: e
                  }, z.setData({
                    storeKeyCheckSwitch: i
                  })
                }));
              case 50:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(t, i) {
          return e.apply(this, arguments)
        }
      }(), L.checkAndShowPopups = function() {
        1 == this.data.onLoadPopStatus && null != this.data.adInfo.canShowAdPop && (this.data.adInfo.canShowAdPop ? this.showAdPop() : this.showMaxReducePricePop(), this.setData({
          onLoadPopStatus: 2
        }))
      }, L.handleChildBabyCount = function() {
        var t = this.options,
          e = t.an,
          i = void 0 === e ? 0 : e,
          a = t.cn,
          r = void 0 === a ? 0 : a,
          o = t.bn,
          n = void 0 === o ? 0 : o,
          s = t.pt,
          c = {
            adultNum: 0,
            childrenNum: 0,
            babyNum: 0,
            pt: s
          };
        i ? (c.adultNum = i, c.childrenNum = r, c.babyNum = n) : 0 == s ? c.adultNum = 1 : 1 == s ? (c.adultNum = 1, c.childrenNum = 1) : 2 == s ? (c.adultNum = 1, c.babyNum = 1) : 3 == s && (c.adultNum = 1, c.childrenNum = 1, c.babyNum = 1), this.setData({
          childBabyParams: {
            adultCount: c.adultNum,
            childCount: c.childrenNum,
            infantCount: c.babyNum
          },
          childBabyCount: c
        })
      }, L.setScrollObserver = function(t) {
        this.comInnerObserver = this.createIntersectionObserver(), this.comInnerObserver.relativeTo("#navBar >>> .hx-nav-bar", {
          bottom: 0
        }).observe("#combineseat", (function(e) {
          t.detail.fn(e.intersectionRatio > 0 ? "top: " + O.globalData.totalNavHeightNew + "px; display:block;" : "")
        }))
      }, L.getFormatDate = function(t) {
        if (null == t || "" == t) return "";
        var e = t + "";
        return e.length < 2 && (e = "0" + e), e
      }, L.addDate = function(t, e) {
        (null == e || "" == e) && (e = 0), (t = new Date(t)).setDate(t.getDate() + e);
        var i = t.getMonth() + 1,
          a = t.getDate();
        return t.getFullYear() + "-" + this.getFormatDate(i) + "-" + this.getFormatDate(a)
      }, L.initNoticePopFlag = r(t().mark((function e() {
        var i, a, r, o, n, s, c, f, l = this;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = !1, a = {
                keys: ["noticePopFlagNew"]
              }, t.next = 4, (0, d.getConfiguration)(a);
            case 4:
              return r = t.sent, (0, g.checkIsSuccess)(r) && (o = r.data || {}, n = o.iTrainConfig, s = (n || {}).noticePopFlagNew, c = this.data.transferType, (f = {
                FT: "TF"
              })[c] && (c = f[c]), (i = (s || {})[c]) && setTimeout((function() {
                l.showNoticeDetail()
              }), 1e3)), t.abrupt("return", i);
            case 7:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.getTransferNoticeData = r(t().mark((function e() {
        var i, a, r, o, s, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = {
                key: "TransferTipsKey"
              }, t.next = 3, (0, l.getCommonConfig)(i);
            case 3:
              a = t.sent, (0, g.checkIsSuccess)(a) && (r = this.data.transferServiceConfig.newDoubtList, o = void 0 === r ? [] : r, s = a.data.TransferTipsKey || [], c = s.filter((function(t) {
                return "question" === t.type
              })) || [], o.length && (c = o), s = s.filter((function(t) {
                return !t.title.includes("预订提示") && "question" !== t.type
              })).map((function(t) {
                return "温馨提醒：" === t.title && (t.title = t.title.replace(/：/g, "")), n({}, t, {
                  icon: "explain"
                })
              })), this.setData({
                transferNoticeList: s,
                doubtList: c
              }));
            case 5:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.getTransferInfoData = r(t().mark((function e() {
        var i, a, r, o, s, c, f, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = this.data.trafficInfos, r = (a = void 0 === i ? [] : i)[0] || {}, o = a[1] || {}, s = this.data.enjoyList.map((function(t) {
                return t.serviceId
              })), c = {
                flightSegments: [{
                  segIdx: r.stageNo,
                  depPortCode: r.fromStationCode,
                  depTerminal: r.fromAirportTerminal || "T1",
                  arrPortCode: r.toStationCode,
                  arrTerminal: r.toAirportTerminal || "T1",
                  flightNo: r.trafficNo,
                  depDateTime: r.fromDateTime,
                  arrDateTime: r.toDateTime
                }, {
                  segIdx: o.stageNo,
                  depPortCode: o.fromStationCode,
                  depTerminal: o.fromAirportTerminal || "T1",
                  arrPortCode: o.toStationCode,
                  arrTerminal: o.toAirportTerminal || "T1",
                  flightNo: o.trafficNo,
                  depDateTime: o.fromDateTime,
                  arrDateTime: o.toDateTime
                }],
                transferServiceIds: s
              }, t.next = 7, (0, d.getFFTransferInfo)(c);
            case 7:
              if (f = t.sent, !((0, g.checkIsSuccess)(f) && f.data.success && f.data.data)) {
                t.next = 13;
                break
              }
              return l = f.data.data.map((function(t) {
                var e = "clock";
                switch (t.title) {
                  case "跨天中转":
                    e = "clock";
                    break;
                  case "行李需提取":
                    e = "trunk";
                    break;
                  case "不同航站楼":
                    e = "airport";
                    break;
                  case "登机手续":
                    e = "order"
                }
                return n({}, t, {
                  icon: e
                })
              })), t.abrupt("return", l);
            case 13:
              return t.abrupt("return", []);
            case 14:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.getNoticeData = function() {
        var e = r(t().mark((function e(i) {
          var a, r, o, s, c, f, l, h, u, m = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return a = [], (this.data.trafficInfos || []).map((function(t, e, i) {
                  if ("T" == t.routeType) a.push({
                    tripType: 1,
                    trainInfo: {
                      from: t.fromCity.replace("市", ""),
                      to: t.toCity.replace("市", ""),
                      fromCity: t.fromCity.replace("市", ""),
                      toCity: t.toCity.replace("市", ""),
                      showName: 2
                    }
                  });
                  else if ("F" == t.routeType || "I" == t.routeType) {
                    var r = i.length > 1 && e < i.length - 1 ? [t.toCityCode] : [],
                      o = i.length > 1 && e < i.length - 1 ? [t.toStationCode] : [],
                      s = {
                        pageName: "BOOK1.5",
                        extentions: [{
                          flightOrderNo: e + 1,
                          depAirport: t.fromStationCode,
                          arrAirport: t.toStationCode,
                          tranAirport: o,
                          depCity: t.fromCityCode,
                          arrCity: t.toCityCode,
                          tranCity: r,
                          depCountry: "",
                          arrCountry: "",
                          tranCountry: [],
                          airline: [t.airlineCode || ""],
                          marketingAirline: [t.airlineCode || ""],
                          operatingAirline: t.operateFlight && t.operateFlight.airlineCode ? [t.operateFlight.airlineCode] : [],
                          bookDate: "",
                          takeOffDate: t.fromDateTime ? t.fromDateTime.slice(0, 16) : ""
                        }]
                      },
                      c = {};
                    "I" == t.routeType && (c = {
                      specialFilterKey: "iflightNotices"
                    }), a.push({
                      tripType: 2,
                      flightInfo: n({}, s, c)
                    })
                  }
                })), r = {
                  mid: B.getStorage("tongcheng.memberid") || "",
                  unionId: B.getStorage("tongcheng.unionid") || "",
                  pid: 852,
                  openId: B.getStorage("tongcheng.openid") || "",
                  traceId: this.data.itemId || 0,
                  ts: Date.parse(new Date),
                  ver: "1.0.0",
                  tripList: a
                }, ("TI" === (o = this.data.transferType) || "IT" === o) && (r.businessId = "1"), t.next = 7, (0, d.getAllNotice)(r);
              case 7:
                s = t.sent, (0, g.checkIsSuccess)(s) && s.data.data && (c = s.data.data || {}, f = /<[^>]+>/gi, l = [], c.epidemicList && c.epidemicList.length > 0 && c.epidemicList.forEach((function(t) {
                  l.push(t)
                })), c.trainOtherList && c.trainOtherList.length > 0 && c.trainOtherList.forEach((function(t) {
                  "出行提醒" === t.title ? l.unshift(t) : l.push(t)
                })), c.flightOtherList && c.flightOtherList.length > 0 && c.flightOtherList.forEach((function(t) {
                  l.push(t)
                })), l.forEach((function(t) {
                  t.content = t.richContent.replace(f, ""), t.contentText = t.richContent.replace(/\<\/?p([^>]*)\>/g, "")
                })), h = this.data.trafficInfos || [], l && l.length > 0 && h.length && (u = {
                  trafficType: h[0].sameTrain ? "T_T" : this.data.transferType,
                  fromCity: h[0].fromCity,
                  toCity: h[1].toCity,
                  fromDate: h[0].fromDateTime.split(" ")[0],
                  refId: this.data.refId,
                  planCode: this.data.planCode
                }, B.pushEvent("hxwx-new-zxxz-ggmk-show", u), this.pushFFEventData("book1.5_空空页面", {}, "空空出行提醒曝光", "book1.5")), ("TI" === o || "IT" === o) && c.flightOtherList && c.flightOtherList.length > 0 && c.flightOtherList.forEach((function(t) {
                  t.child = m.getRemidRichChild(t.richContent)
                })), this.setData({
                  epidemicNoticeInfos: c.epidemicList || [],
                  noticeDataItemList: c.trainOtherList || [],
                  flightNoticeList: c.flightOtherList || [],
                  noticeData: l
                }), this.getNoticeConfig(i));
              case 9:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), L.getRemidRichChild = function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          e = t.split("[Hlink]"),
          i = [];
        return e.forEach((function(t) {
          if (t.includes("[a]")) {
            var e = t.split(/\[a](.*?)\[a]/);
            e && e.length && i.push({
              type: "hlink",
              textList: e.map((function(t) {
                var e = /^https?:\/\//i.test(t);
                return {
                  link: e ? t : "",
                  text: e ? "(可复制至浏览器打开)" : t
                }
              }))
            })
          } else i.push({
            type: "view",
            text: t
          })
        })), i
      }, L.linkCopy = function(t) {
        var e = t.target.dataset.link,
          i = void 0 === e ? "" : e;
        i && wx.setClipboardData({
          data: i,
          success: function() {
            wx.showToast({
              title: "该链接已复制进剪切板",
              icon: "none"
            })
          }
        })
      }, L.showNoticeDetail = function(t, e) {
        this.pushFFEventData("book1.5_空空页面", {}, "空空出行提醒公告点击", "xcx_1"), this.noticeFn && this.noticeFn({
          mainTitle: this.data.mainTitle || "公告",
          noticeDataItemList: this.data.noticeDataItemList || [],
          epidemicNoticeInfos: this.data.epidemicNoticeInfos || [],
          flightNoticeList: this.data.flightNoticeList || [],
          concactArr: this.data.concactArr || []
        });
        var i = this.data.trafficInfos;
        if (i && i.length) {
          var a = {
            trafficType: i[0].sameTrain ? "T_T" : this.data.transferType,
            fromCity: i[0].fromCity,
            toCity: i[1].toCity,
            fromDate: i[0].fromDateTime.split(" ")[0],
            refId: this.data.refId,
            planCode: this.data.planCode
          };
          B.pushEvent("hxwx-new-zxxz-ggmk-click", a), B.pushEvent("hxwx-new-zxxz-ggmk-tk-show", a), this.pushFFEventData("book1.5_空空页面", {}, "空空出行提醒公告曝光", "xcx_1")
        }
      }, L.getFlightCabinRefreshTime = r(t().mark((function e() {
        var i, a, r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = {
                key: "FlightCabinRefresh"
              }, t.next = 3, (0, l.getCommonConfig)(i);
            case 3:
              a = t.sent, (0, g.checkIsSuccess)(a) && a.data.FlightCabinRefresh && (r = a.data.FlightCabinRefresh.refreshTime || 0, this.setData({
                flightCabinRefreshTime: r
              }));
            case 5:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.jumpPdfAction = c.default.jumpPdfAction, L.closeNoticePopAction = c.default.closeNoticePopAction, L.getTitleLs = c.default.getTitleLs, L.getFrTitleLs = c.default.getFrTitleLs, L.noticeInit = c.default.noticeInit, L.getNoticeConfig = function(t) {
        var e = this,
          i = {
            from: t.fromcity,
            to: t.tocity,
            showName: 0
          };
        this.noticeInit && this.noticeInit(i, (function(t) {
          var i = /<[^>]+>/gi;
          t.epidemicNoticeInfos.forEach((function(e) {
            e.active = !1, e.content = e.richContent.replace(i, ""), t.epidemicNoticeInfos && t.epidemicNoticeInfos.length > 1 && e.content.length >= 57 && (e.expandText = "展开全部"), 1 == e.riskLevel ? (e.riskLevelStyle = "border-color: #00C777; color: #00C777", e.riskLevelTxt = "低风险") : 2 == e.riskLevel ? (e.riskLevelStyle = "border-color: #FF7418; color: #FF7418", e.riskLevelTxt = "部分地区中风险") : 3 == e.riskLevel ? (e.riskLevelStyle = "border-color: #ED3131; color: #ED3131", e.riskLevelTxt = "部分地区高风险") : 4 == e.riskLevel && (e.riskLevelStyle = "border-color: #ED3131; color: #ED3131", e.riskLevelTxt = "部分地区中、高风险"), e.noticeTypes && e.noticeTypes.includes("1") && (e.detect = "需核酸证明"), e.noticeTypes && e.noticeTypes.includes("2") && (e.isolation = "有隔离政策")
          })), t.noticeDataItemList && t.noticeDataItemList.length > 1 && t.noticeDataItemList.map((function(t) {
            return t.active = !1, t.content = t.richContent.replace(i, ""), t.content.length >= 57 && (t.expandText = "展开全部"), t
          })), t.flightNoticeList && t.flightNoticeList.length > 1 && t.flightNoticeList.forEach((function(t) {
            t.active = !1, t.content = t.richContent.replace(i, ""), t.content.length >= 57 && (t.expandText = "展开全部")
          }));
          var a = [];
          t.concactArr.forEach((function(t) {
            if (0 == a.filter((function(e) {
                return e.mainTitle === t
              })).length)
              if ("出行提醒" === t) a.unshift({
                active: !1,
                mainTitle: t || ""
              });
              else if ("疫情公告" === t) {
              var e = a.findIndex((function(t) {
                return "出行提醒" == t.mainTitle
              })) > -1 ? 1 : 0;
              a.splice(e, 0, {
                active: !1,
                mainTitle: t || ""
              })
            } else a.push({
              active: !1,
              mainTitle: t || ""
            })
          })), a.length > 0 && (a[0].active = !0), t.noticeDataItemList.length > 0 ? t.noticeDataItemList.map((function(t) {
            return t.active = !0, t
          })) : t.epidemicNoticeInfos.length > 0 ? t.epidemicNoticeInfos.forEach((function(t) {
            t.active = !0
          })) : t.flightNoticeList.length > 0 && t.flightNoticeList.forEach((function(t) {
            t.active = !0
          })), e.setData({
            noticeDataItemList: t.noticeDataItemList || [],
            flightNoticeList: t.flightNoticeList || [],
            epidemicNoticeInfos: t.epidemicNoticeInfos || [],
            concactArr: t.concactArr || [],
            concactNoticeTitleList: a || []
          });
          var r = e.data,
            o = r.noticeDataItemList,
            n = r.flightNoticeList,
            s = r.epidemicNoticeInfos;
          if (o.length || n.length || s.length || a.length) {
            e.selectNotice({
              currentTarget: {
                dataset: {
                  index: 0
                }
              }
            });
            var c = e.selectComponent("#noticePop");
            c && c.setConfig({
              title: t.mainTitle,
              zIndex: 110,
              buttons: [{
                txt: "我知道了",
                bgColor: "#06c584"
              }]
            }).show()
          }
        }))
      }, L.expand = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).measureindex;
        if (null != e) {
          var i;
          i = "收起全部" == (this.data.epidemicNoticeInfos[e] || {}).expandText ? "展开全部" : "收起全部", (this.data.epidemicNoticeInfos[e] || {}).expandText = i, this.setData({
            epidemicNoticeInfos: this.data.epidemicNoticeInfos
          })
        }
      }, L.expandFlight = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).measureindex;
        if (null != e) {
          var i;
          i = "收起全部" == (this.data.flightNoticeList[e] || {}).expandText ? "展开全部" : "收起全部", (this.data.flightNoticeList[e] || {}).expandText = i, this.setData({
            flightNoticeList: this.data.flightNoticeList
          })
        }
      }, L.expandTrain = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).measureindex;
        if (null != e) {
          var i;
          i = "收起全部" == (this.data.noticeDataItemList[e] || {}).expandText ? "展开全部" : "收起全部", (this.data.noticeDataItemList[e] || {}).expandText = i, this.setData({
            noticeDataItemList: this.data.noticeDataItemList
          })
        }
      }, L.selectNotice = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).index;
        if (null != e) {
          var i = this.data.concactNoticeTitleList[e] || "";
          this.data.concactNoticeTitleList.forEach((function(t, i) {
            return e == i ? void(t.active = !0) : void(t.active = !1)
          })), this.data.noticeDataItemList.forEach((function(t) {
            return i.mainTitle == t.title ? void(t.active = !0) : void(t.active = !1)
          })), this.data.flightNoticeList.forEach((function(t) {
            return "航司公告" == i.mainTitle ? void(t.active = !0) : void(t.active = !1)
          })), this.data.epidemicNoticeInfos.forEach((function(t) {
            return "疫情公告" == i.mainTitle ? void(t.active = !0) : void(t.active = !1)
          })), this.setData({
            concactNoticeTitleList: this.data.concactNoticeTitleList,
            epidemicNoticeInfos: this.data.epidemicNoticeInfos,
            noticeDataItemList: this.data.noticeDataItemList,
            flightNoticeList: this.data.flightNoticeList
          })
        }
      }, L.initTransportInfo = function() {
        var e = r(t().mark((function e(i, a) {
          var r, o, s, c, f;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if ((r = this.getTransportData(i, a) || []) && r.length) {
                  t.next = 3;
                  break
                }
                return t.abrupt("return");
              case 3:
                return this.getChildrenTogetherConfig(a, r), this.setData({
                  trafficInfos: r,
                  transferType: i.transferType,
                  sametrainText: [{
                    nt: 3,
                    nr: this.data.threeSameTrain ? "无需换车，全程有票直达，仅需在「" + ((r[0] || {}).toStation || "") + "站」和「" + ((r[1] || {}).toStation || "") + "站」换座" : "将原车次拆成两段购买，无需换车全程有票直达，仅需在「" + ((r[0] || {}).toStation || "") + "站」换个座"
                  }]
                }), this.initTitle(r), t.next = 8, this.getWorkTime();
              case 8:
                if (o = t.sent, s = (r[0] || {}).fromDateTime.replace(/-/g, "/"), c = new Date(s) - new Date(o), f = c > 18e5, !(0 >= c)) {
                  t.next = 16;
                  break
                }
                if ("share" != i.from) {
                  t.next = 16;
                  break
                }
                return this.checkTrafficInfosWithShare(), t.abrupt("return");
              case 16:
                f || this.dealTimeOut || (this.dealTimeOut = !0, this.setData({
                  hxRemainingTimeAlert: n({}, this.data.hxRemainingTimeAlert, {
                    visible: !0
                  })
                }));
              case 17:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, i) {
          return e.apply(this, arguments)
        }
      }(), L.getTransportData = function(t, e) {
        var i = this,
          a = [];
        if (!["FT", "TF"].includes(e) || "1" !== t.isFromFlight && "1" !== t.isFromWxSearch)
          if ("FF" !== e || "2" !== t.isFromFlight && "2" != t.isFromWxSearch) {
            var r = t.pl && JSON.parse(t.pl) || [],
              o = t.ti && JSON.parse(t.ti) || [],
              n = t.ts1 && JSON.parse(t.ts1) || ["", "", "", ""],
              s = t.ts2 && JSON.parse(t.ts2) || ["", "", "", ""],
              c = t.ts2 && JSON.parse(t.ts2) || ["", "", "", ""],
              f = t.cities && JSON.parse(t.cities) || ["", "", "", ""],
              d = t.runTimeSpans && JSON.parse(t.runTimeSpans) || [],
              l = t.addDays && JSON.parse(t.addDays) || [],
              h = t.cityCode && JSON.parse(t.cityCode) || [],
              u = t.airline && JSON.parse(t.airline) || [],
              m = t.flyTime && JSON.parse(t.flyTime) || [];
            "TI" === this.options.transferType ? u = s.length > 3 && ["", s[3]] || [] : "IT" === this.options.transferType && (u = n.length > 3 && [n[3], ""] || []), a = [{
              trafficNo: n[3],
              fromDateTime: n[2].slice(0, 4) + "-" + n[2].slice(4, 6) + "-" + n[2].slice(6, 8) + " " + o[0],
              toDateTime: this.addDate(n[2].slice(0, 4) + "-" + n[2].slice(4, 6) + "-" + n[2].slice(6, 8), l[0]) + " " + o[1],
              fromTime: o[0],
              toTime: o[1],
              fromStation: r[0],
              toStation: r[1],
              runTimeSpan: d[0],
              routeType: e[0],
              fromCity: f[0] || "",
              toCity: f[1] || "",
              day: l[0] || "0",
              fromCityCode: h[3] || "",
              toCityCode: h[4] || "",
              airline: u[0],
              fromAirCode: n[0],
              arrAirCode: n[1],
              flyTime: m[0]
            }, {
              trafficNo: s[3],
              fromDateTime: s[2].slice(0, 4) + "-" + s[2].slice(4, 6) + "-" + s[2].slice(6, 8) + " " + o[2],
              toDateTime: this.addDate(s[2].slice(0, 4) + "-" + s[2].slice(4, 6) + "-" + s[2].slice(6, 8), l[1]) + " " + o[3],
              fromTime: o[2],
              toTime: o[3],
              fromStation: r[2],
              toStation: r[3],
              runTimeSpan: d[1],
              routeType: e[1],
              fromCity: "TTT" == this.options.transferType ? f[2] || "" : f[f.length - 2] || "",
              toCity: "TTT" == this.options.transferType ? f[3] || "" : f[f.length - 1] || "",
              day: l[1] || "0",
              fromCityCode: h[5] || "",
              toCityCode: h[6] || "",
              airline: u[1],
              fromAirCode: s[0],
              arrAirCode: s[1],
              flyTime: m[1]
            }], "TTT" == this.options.transferType && a.push({
              trafficNo: c[3],
              fromDateTime: c[2].slice(0, 4) + "-" + c[2].slice(4, 6) + "-" + c[2].slice(6, 8) + " " + o[4],
              toDateTime: this.addDate(s[2].slice(0, 4) + "-" + s[2].slice(4, 6) + "-" + s[2].slice(6, 8), l[1]) + " " + o[5],
              fromTime: o[4],
              toTime: o[5],
              fromStation: r[4],
              toStation: r[5],
              runTimeSpan: d[2],
              routeType: e[2],
              fromCity: f[f.length - 2] || "",
              toCity: f[f.length - 1] || "",
              day: l[2] || "0",
              fromCityCode: h[7] || "",
              toCityCode: h[8] || "",
              airline: u[3],
              fromAirCode: c[0],
              arrAirCode: c[1],
              flyTime: ""
            }), ["FT", "TF"].includes(this.options.transferType) && (n && n.length && n[6] && (a[0].seat = n[6]), s && s.length && s[6] && (a[1].seat = s[6]))
          } else {
            var p = void 0;
            try {
              p = t.flights && JSON.parse(decodeURIComponent(t.flights))
            } catch (t) {
              wx.showToast(t)
            }
            if (!p || 2 !== p.length) return;
            p.forEach((function(e, r) {
              a.push({
                trafficNo: e.fn,
                flightNo: e.fn,
                fromDateTime: e.dt,
                flyOffTime: e.dt,
                fromTime: e.dt.split(" ")[1],
                toDateTime: e.at || "",
                toTime: e.at ? e.at.split(" ")[1] : "",
                routeType: "F",
                day: e.at ? i.getAcrossDay(e.dt.split(" ")[0], e.at.split(" ")[0]) : 0,
                fromAirCode: e.dac,
                originAirportCode: e.dac,
                fromStationCode: e.dac,
                arrAirCode: e.aac,
                arriveAirportCode: e.aac,
                toStationCode: e.aac,
                runTimeSpan: e.at ? (0, g.timeDiff)(e.dt, e.at) : 0,
                flyTime: e.dt,
                fromCityCode: 0 === r ? t.dcc : t.tcc,
                toCityCode: 0 === r ? t.tcc : t.acc,
                tag: e.tag
              })
            }))
          }
        else {
          var T = void 0,
            y = void 0;
          try {
            T = t.flights && JSON.parse(decodeURIComponent(t.flights))[0], y = t.train && JSON.parse(decodeURIComponent(t.train))
          } catch (t) {
            wx.showToast(t)
          }
          if (!T || !y) return [];
          var C = {
              trafficNo: T.fn,
              flightNo: T.fn,
              fromDateTime: T.dt,
              flyOffTime: T.dt,
              fromTime: T.dt.split(" ")[1],
              toDateTime: T.at || "",
              toTime: T.at ? T.at.split(" ")[1] : "",
              routeType: "F",
              day: T.at ? this.getAcrossDay(T.dt.split(" ")[0], T.at.split(" ")[0]) : 0,
              fromAirCode: T.dac,
              originAirportCode: T.dac,
              fromStationCode: T.dac,
              arrAirCode: T.aac,
              arriveAirportCode: T.aac,
              toStationCode: T.aac,
              runTimeSpan: T.at ? (0, g.timeDiff)(T.dt, T.at) : 0,
              flyTime: T.dt,
              fromCityCode: T.fromCityCode,
              toCityCode: T.toCityCode,
              boardPoint: T.boardPoint,
              offPoint: T.offPoint
            },
            S = {
              trafficNo: y.tn,
              trainNo: y.tn,
              fromDateTime: y.dt,
              trainDate: y.dt.split(" ")[0].replace(/-/g, ""),
              fromTime: y.dt.split(" ")[1],
              toDateTime: y.at || "",
              toTime: y.at ? y.at.split(" ")[1] : "",
              fromStation: y.fromStation,
              toStation: y.toStation,
              routeType: "T",
              fromCity: y.fromCn,
              toCity: y.toCn,
              day: y.at ? this.getAcrossDay(y.dt.split(" ")[0], y.at.split(" ")[0]) : 0,
              runTimeSpan: y.at ? (0, g.timeDiff)(y.dt, y.at) : 0,
              saleFlag: "0",
              seat: y.seat || ""
            };
          "FT" === e ? (C.fromCityCode = t.dcc, C.toCityCode = t.tcc, S.fromCityCode = t.tcc, S.toCityCode = t.acc, a.push(C), a.push(S)) : (S.fromCityCode = t.dcc, S.toCityCode = t.tcc, C.fromCityCode = t.tcc, C.toCityCode = t.acc, a.push(S), a.push(C))
        }
        return a = this.getAddDay(a)
      }, L.getAcrossDay = function(t, e) {
        if (t === e) return 0;
        var i = new Date(t.replace(/-/g, "/")).getTime();
        return (new Date(e.replace(/-/g, "/")).getTime() - i) / 864e5
      }, L.getAddDay = function(t) {
        return t && t.length && (0 != t[0].day ? (t[0].day1 = 0, t[0].day2 = 1, t[1].day1 = 1, t[1].day2 = 1) : (t[0].day1 = 0, t[0].day2 = 0, t[1].day1 = 0, t[1].day2 = 0, t[0].toDateTime && t[1].fromDateTime && t[0].toDateTime.slice(0, 10) != t[1].fromDateTime.slice(0, 10) && (t[1].day1 = 1, t[1].day2 = 1), 0 != t[1].day && (t[1].day2 = 1))), t
      }, L.goOtherList = function() {
        getCurrentPages().length > 1 ? (B.setStorage("reQueryTrainList", !0), wx.navigateBack()) : wx.reLaunch({
          url: "/page/home/index/index"
        })
      }, L.checkEnjoyDetail = function(t) {
        var e = t.detail,
          i = (e.enjoyType, e.enjoyList),
          a = e.type;
        "FF" === this.data.transferType && i.forEach((function(t) {
          ((t.serviceDesc || []).join("") || "").length > 85 && (t.collapsed = !0)
        })), this.setData({
          enJoyModalList: i
        }), B.pushEvent("book1.5_空空页面", {
          traceid: T.default.traceId
        }, "中转专享服务点击", "xcx_1");
        var r = this.selectComponent("#enjoyListPop");
        if (["tips", "enjoy"].includes(a) && "FF" === this.data.transferType) {
          var o = this.selectComponent("#transferInfoPopNew"),
            n = ((this.data.trafficInfos || [])[0] || {}).toCity;
          B.pushEvent("book1.5_空空页面", {
            traceid: T.default.traceId
          }, "中转专享服务弹框浮层曝光", "xcx_1"), "FF" === this.data.transferType && n && (o && o.setConfig({
            title: n + "中转",
            zIndex: 110,
            showTouchBar: !1,
            headStyle: "padding: 46rpx 0 16rpx 0;",
            buttons: []
          }).show(), B.pushEvent("hxwx-new-zxxz-flight-zzfwxz-click", {
            label: "行程详情中转服务及须知",
            action: "入口点击"
          }));
          var s = "tips" === a ? "tansfer-info-tips-new" : "tansfer-info-enjoy-new";
          this.setData({
            transferInfoAnchor: s,
            transferInfoAnchorCss: s + "_active"
          })
        } else r && r.setConfig({
          title: "中转专享服务说明",
          zIndex: 110,
          buttons: [{
            txt: "我知道了"
          }]
        }).show()
      }, L.setChoosedThreeSameTrain = function(t) {
        this.setData({
          threeTransferInfo: n({}, t.detail)
        })
      }, L.showTransferInfo = function(t) {
        if ("1" == t.currentTarget.dataset.type) {
          var e = this.data,
            i = e.trafficInfos,
            a = void 0 === i ? [] : i,
            r = e.threeSameTrain,
            o = void 0 !== r && r,
            n = e.threeTransferInfo,
            s = void 0 === n ? {} : n,
            c = s.index,
            f = void 0 === c ? 0 : c,
            d = s.sameTrainPlanInfo,
            l = void 0 === d ? [] : d,
            u = (a[0] || {}).toStation,
            m = o ? (a[2] || {}).toStation : (a[1] || {}).toStation;
          l.length && (u = f ? ((l[0] || {}).fromStation || "XX站") + "/" + ((l[0] || {}).toStation || "XX站") : ((l[0] || {}).toStation || "XX站") + "/" + ((l[1] || {}).toStation || "XX站")), o && (u = ((a[0] || {}).toStation || "XX站") + "/" + ((a[1] || {}).toStation || "XX站"));
          var p = "startstation=" + (a[0] || {}).fromStation + "&transferstation=" + u + "&endstation=" + m + "&isSame=true",
            g = T.default.apiHost + "/smarttravel/wxmp/#/transferPage?" + p,
            y = T.default.hxMinPath + '/webview/webview?navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&src=' + encodeURIComponent((0, h.handleDomainMap)(g));
          wx.navigateTo({
            url: y
          })
        } else if ("tcDuomai" == t.currentTarget.dataset.type) {
          var C = this.data.tcDuomaiInfo || {},
            S = C.buyMoreSegment,
            b = C.onStation,
            v = C.offStation,
            I = C.transferStation,
            x = C.buyMoreStep,
            D = C.buyMoreStation,
            k = this.data,
            F = k.trafficInfos,
            w = void 0 === F ? [] : F,
            P = k.recommendSeat,
            N = void 0 === P ? [] : P,
            A = k.combinationSeats,
            L = void 0 === A ? [] : A,
            _ = k.outRefid,
            O = k.planCode,
            E = k.refId,
            M = k.isLaosTrain,
            j = k.options,
            R = k.isSale;
          B.pushEvent("hx-b15-plandetail-click", {
            fromCity: (w[0] || {}).fromCity,
            toCity: (w[1] || {}).toCity,
            fromDate: ((w[0] || {}).fromDateTime || "").split(" ")[0],
            refId: E,
            planCode: O,
            isSale: R,
            outrefId: _,
            internationalTraffic: M,
            pt: j.pt || "",
            quickFilterList: (j.quickFilterList || "").split(","),
            subType: j.subType || "",
            recommendSeat: N.length ? N.join("+") : "",
            isFromErrorCodePop: j.hbsqErrorCode,
            ticketPrice: (L[0] || {}).totalPrice,
            buyMoreStation: D,
            sameTraffic: !0,
            trafficType: 1 == S ? "T+_T" : "T_T+"
          });
          var q = "startstation=" + b + "&transferstation=" + I + "&endstation=" + v + "&isSame=true&buyMoreSegment=" + S + "&buyMoreStep=" + x,
            z = T.default.apiHost + "/smarttravel/wxmp/#/transferPage?" + q,
            H = T.default.hxMinPath + '/webview/webview?navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&src=' + encodeURIComponent((0, h.handleDomainMap)(z));
          wx.navigateTo({
            url: H
          })
        } else {
          var U = this.selectComponent("#transferInfoPop");
          U && U.setConfig({
            title: "中转须知",
            zIndex: 110,
            buttons: [{
              txt: "我知道了"
            }]
          }).show()
        }
        var K = this.data,
          J = K.trafficInfos,
          V = K.transferType,
          W = K.planCode;
        if (["TT", "TTT"].includes(V) && J.length && !!B.shortObj(this.data.trafficInfos, "0.sameTrain")) {
          var G = 2 === J.length ? "same_train" : "three_same_train";
          this.data.tcDuomaiInfo && this.data.tcDuomaiInfo.buyMoreCity && (1 == this.data.tcDuomaiInfo.buyMoreSegment ? G = "buymore_" + G : G += "_buymore"), B.pushEvent("hx-b15-sjzy-click", {
            fromcity: J[0].fromCity,
            fromcityid: J[0].fromCityId,
            tocity: J[0].toCity,
            tocityid: J[0].toCityId,
            fromdate: (J[0].fromDateTime || "").split(" ")[0],
            planCode: W,
            category: G
          })
        }
      }, L.selectFFRemindNotice = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).index;
        if (null != e) {
          var i = this.data.FFRemindNoticeList[e] || "";
          this.isClickNt = i.nt, this.setData({
            currentFFNoticeId: i.nt,
            currentFFNoticeActive: i.nt,
            currentFFTabNoticeId: i.nt
          })
        }
      }, L.showFFRemindNotice = function() {
        var t = this.selectComponent("#FFRemindNotice");
        t && t.setConfig({
          title: "行程提醒",
          zIndex: 110,
          maskStyle: "margin-top:288rpx;"
        }).show(), this.setFFNoticebserver(), this.pushFFEventData("book1.5_空空页面", {}, "行程提醒点击", "xcx_1"), this.pushFFEventData("book1.5_空空页面", {}, "行程提醒曝光", "xcx_1")
      }, L.setFFNoticebserver = function() {
        for (var t = this, e = this.data.FFRemindNoticeList, i = "", a = 0; a < e.length; a++) i += "#ff" + e[a].nt, a < e.length - 1 && (i += ",");
        try {
          this._observer = wx.createIntersectionObserver(this, {
            observeAll: !0
          }), this._observer && this._observer.relativeTo(".potionLine", {
            top: 50
          }).observe(i, (function(e) {
            var i = (e || {}).intersectionRatio || 0;
            t.isClickNt && i > 0 && e.id.slice(2) == t.isClickNt ? (t.setData({
              currentFFNoticeActive: parseInt(e.id.slice(2)),
              currentFFTabNoticeId: parseInt(e.id.slice(2))
            }), t.isClickNt = "") : i > 0 && !t.isClickNt && t.setData({
              currentFFNoticeActive: parseInt(e.id.slice(2)),
              currentFFTabNoticeId: parseInt(e.id.slice(2))
            })
          }))
        } catch (t) {}
        this.data.transferType
      }, L.showTransferMap = function(t) {
        var e = this.data.trafficInfos || [],
          i = e[0] || {},
          a = e[1] || {},
          r = i.toStation + (i.toAirportTerminal || ""),
          o = a.fromStation + (a.fromAirportTerminal || ""),
          n = this.data.transferType[0],
          s = this.data.transferType[1],
          c = "T" === n ? "150200" : "F" === n || "I" === n ? "150104" : "B" === n ? "150400" : "",
          f = "T" === s ? "150200" : "F" === s || "I" === s ? "150104" : "B" === s ? "150400" : "",
          d = i.toCity,
          l = a.fromCity,
          h = i.toDateTime,
          u = a.fromDateTime,
          m = wx.tcDate(h).diff(u),
          p = Math.ceil(Math.abs(m) / 60 / 1e3),
          T = i.toDateTime ? encodeURIComponent(i.toDateTime) : "",
          g = this.data.transferType,
          y = i.toCityId || "",
          C = a.fromCityId || "",
          S = this.data.directTrain,
          b = "/page/mergeTrain/wisdomtravel/webview/webview?src=" + encodeURIComponent("https://train.17u.cn/smarttravel/wxmp/#/transfer/guide?startPoi=" + r + "&endPoi=" + o + "&startPoiType=" + c + "&endPoiType=" + f + "&startCity=" + d + "&endCity=" + l + "&durationLimit=" + p + "&startTime=" + T + "&trafficType=" + g + "&startCityId=" + y + "&endCityId=" + C + "&directTrain=" + S);
        wx.navigateTo({
          url: b
        })
      }, L.showTransferTip = function(t) {
        var e = "startstation=" + this.data.trafficInfos[(t.detail || {}).index || 0].toStation + "&transfertime=" + t.detail.transfertime,
          i = T.default.apiHost + "/smarttravel/wxmp/#/transferPage?" + e,
          a = T.default.hxMinPath + '/webview/webview?navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&src=' + encodeURIComponent((0, h.handleDomainMap)(i));
        wx.navigateTo({
          url: a
        })
      }, L.nameDeal = function(t, e, i) {
        var a = t;
        return t && t.length > e && (a = t.substring(0, i) + "..."), a
      }, L.initTitle = function(t) {
        var e = "",
          i = "";
        if (t && t.length) {
          ["1", "2"].includes(this.options.isFromFlight) ? (e = this.options.dcn, i = this.options.acn) : (e = t[0].fromCity, i = t[t.length - 1].toCity);
          var a = this.nameDeal(e, 5, 4) + "-" + this.nameDeal(i, 5, 4);
          ["TT", "TTT"].includes(this.data.transferType) && (a = (0, A.formatDate)(t[0].fromDateTime, "M月DD日 W出发"), this.data.tcDuomaiInfo && this.data.tcDuomaiInfo.onStationDateTime && (a = (0, A.formatDate)(this.data.tcDuomaiInfo.onStationDateTime, "M月DD日 W出发"))), this.setData({
            pageTitle: a
          })
        }
      }, L.getUser = function() {
        return {
          memberId: B.getStorage("tongcheng.memberid") || "",
          unionId: B.getStorage("tongcheng.unionid") || "",
          openId: B.getStorage("tongcheng.openid") || "",
          deviceId: "",
          contextId: T.default.traceId
        }
      }, L.getConversionDate = function(t) {
        var e = null;
        try {
          e = [t.substr(0, 4), t.substr(4, 2), t.substr(6, 2)].join("-")
        } catch (i) {
          e = t
        }
        return e
      }, L.getTTCombinSeat2 = function() {
        var e = this;
        try {
          var i = this.options,
            a = JSON.parse(i.ts1 || "[]"),
            o = JSON.parse(i.ts2 || "[]"),
            s = JSON.parse(i.pl || "[]"),
            c = JSON.parse(i.ti || "[]"),
            f = JSON.parse(i.runTimeSpans || "[]"),
            h = JSON.parse(i.cities || "[]"),
            u = i.ts1SaleFlag || "0",
            m = i.ts2SaleFlag || "0",
            p = this.getConversionDate(a[2]),
            T = this.getConversionDate(o[2]),
            y = this.data.cityInfo || {},
            S = {
              trainParamList: [{
                fromCityId: y.fcId1,
                toCityId: y.tcId1,
                fromStation: a[0] || "",
                toStation: a[1] || "",
                queryFromStation: s[0] || "",
                queryToStation: s[1] || "",
                departDate: p,
                buyMoreTicketLogo: i.isTcDuomai ? 0 : 1,
                trainNo: a[3] || "",
                fromTime: c[0] || "",
                toTime: c[1] || "",
                queryType: 0,
                runTime: f[0],
                stageNo: 1,
                saleFlag: u,
                rcmdSeat: a[6] || ""
              }, {
                fromCityId: y.fcId2,
                toCityId: y.tcId2,
                fromStation: o[0] || "",
                toStation: o[1] || "",
                queryFromStation: s[2] || "",
                queryToStation: s[3] || "",
                departDate: T,
                buyMoreTicketLogo: i.isTcDuomai ? 0 : 1,
                trainNo: o[3] || "",
                fromTime: c[2] || "",
                toTime: c[3] || "",
                queryType: 0,
                runTime: f[1],
                stageNo: 2,
                saleFlag: m,
                rcmdSeat: o[6] || ""
              }],
              typeCode: i.transferType,
              user: this.getUser(),
              from: h[0],
              to: h[2],
              date: p,
              refId: "103368",
              platId: "852",
              partnerId: "HX-2",
              sameTrainPlan: this.data.isFromListRecSameTrain || "1" == i.fromTrainType,
              combinedSeatEntrance: i.fromNearLine ? "nearLine" : i.combinedSeatEntrance || "",
              needNearTrain: !!this.data.supportNearLine
            };
          if (i.trainId && (S.trainId = i.trainId), "TTT" == i.transferType) {
            var b = JSON.parse(i.ts3 || "[]"),
              v = i.ts3SaleFlag || "0",
              I = this.getConversionDate(b[2]);
            S.trainParamList.push({
              fromCityId: y.fcId3,
              toCityId: y.tcId3,
              fromStation: b[0] || "",
              toStation: b[1] || "",
              queryFromStation: s[4] || "",
              queryToStation: s[5] || "",
              departDate: I,
              buyMoreTicketLogo: 1,
              trainNo: b[3] || "",
              fromTime: c[4] || "",
              toTime: c[5] || "",
              queryType: 0,
              runTime: f[2],
              stageNo: 3,
              saleFlag: v,
              rcmdSeat: b[6] || ""
            })
          }
          return (0, d.getTTCombinSeat)(S).then(function() {
            var a = r(t().mark((function a(r) {
              var o, s, c, f, d, h, u, m, p, T, y, S, b, v, I, x, D, k, F, w, P, N, A, L, _, O, E, M, j, R;
              return t().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (o = (r.data || {}).result, s = (r.data || {}).code, c = (o || {}).sameTrain, "0000" !== s || !o) {
                      t.next = 66;
                      break
                    }
                    if (f = o.trafficInfos || [], d = i.ts1SaleFlag || "0", h = i.ts2SaleFlag || "0", u = i.ts3SaleFlag || "0", m = {
                        1: d,
                        2: h,
                        3: u
                      }, ("share" == e.options.from || e.checkTrafficInfos(f, s)) && ("share" != e.options.from || e.checkTrafficInfosWithShare(f))) {
                      t.next = 11;
                      break
                    }
                    return t.abrupt("return");
                  case 11:
                    if (p = f.some((function(t) {
                        return (t.seatList || []).every((function(t) {
                          return 0 == t.seats
                        })) && -1 == ["2", "3"].indexOf(m[t.stageNo])
                      })), T = o.combinationSeats || [], y = f.some((function(t) {
                        return t.internationalTraffic
                      })), e.data.sameTrainConfig || e.data.isFromListRecSameTrain || (c = f.length > 1 && f[0].trainCode == f[1].trainCode), T.length && !p) {
                      t.next = 19;
                      break
                    }
                    return B.pushEvent("hx-new-zxxz-ypjy-tk-show", {
                      trafficType: "TTT" === i.transferType ? "TTT" : "TT"
                    }), T.length ? e.setData({
                      hxRemainingTicketsAlert: n({}, e.data.hxRemainingTicketsAlert, {
                        visible: !0
                      })
                    }) : e.setData({
                      hxHHTimeOutAlert: n({}, e.data.hxHHTimeOutAlert, {
                        visible: !0
                      })
                    }), t.abrupt("return");
                  case 19:
                    if (S = [], T.forEach((function(t) {
                        var a = "TTT" === i.transferType ? [t.firstSeat.seatName, t.secondSeat.seatName, t.thirdSeat.seatName] : [t.firstSeat.seatName, t.secondSeat.seatName],
                          r = "TTT" === i.transferType ? [t.firstSeat.seatName, t.secondSeat.seatName, t.thirdSeat.seatName] : [t.firstSeat.seatName, t.secondSeat.seatName],
                          o = "TTT" === i.transferType ? [t.firstSeat.fareRule && t.firstSeat.fareRule.ruleCode || "00000", t.secondSeat.fareRule && t.secondSeat.fareRule.ruleCode || "00000", t.thirdSeat.fareRule && t.thirdSeat.fareRule.ruleCode || "00000"] : [t.firstSeat.fareRule && t.firstSeat.fareRule.ruleCode || "00000", t.secondSeat.fareRule && t.secondSeat.fareRule.ruleCode || "00000"];
                        S.push({
                          trafficType: (0, C.getTrafficType)([{
                            seating: t.firstSeat
                          }, {
                            seating: t.secondSeat
                          }], "TTT" === i.transferType ? "TTT" : "TT"),
                          seats: a,
                          freeSeat: r,
                          price: t.totalPrice,
                          trainTag: t.planTags,
                          sameTraffic: f.length > 1 && c,
                          isSale: e.isSaleForPoint,
                          plancode: e.data.planCode,
                          refid: e.data.refId,
                          outrefId: e.data.outRefid,
                          ruleCode: o
                        }), t.firstSeat.price = Number(t.firstSeat.price), t.secondSeat.price = Number(t.secondSeat.price), "TTT" === i.transferType && (t.thirdSeat.price = Number(t.thirdSeat.price))
                      })), b = {
                        trafficType: S.length ? S[0].trafficType : "TTT" === i.transferType ? "TTT" : "TT",
                        fromCity: f[0].fromCity,
                        toCity: f[f.length - 1].toCity,
                        fromDate: (f[0].fromDateTime || "").split(" ")[0],
                        refId: e.data.refId,
                        planCode: e.data.planCode,
                        isSale: e.isSaleForPoint,
                        outrefId: e.data.outRefid,
                        pt: e.options.pt || "",
                        middleCity: f.length > 1 && f[1].fromCity || f[0].fromCity,
                        sameTraffic: f.length > 1 && c
                      }, B.pushEvent("wx-zuoxixuanzenew-zuoxi1-show", n({}, b, {
                        seatList: S,
                        internationalTraffic: y
                      })), f.length && f.forEach((function(t, i) {
                        var a = t.fromDateTime.split(" ");
                        t.fromDateTime = e.getConversionDate(a[0]) + " " + a[1] + ":00";
                        var r = t.toDateTime.split(" ");
                        t.toDateTime = e.getConversionDate(r[0]) + " " + r[1] + ":00", t.trainDate = a[0], t.sameTrain = c, t.isYuYue = "2" === t.saleFlag || "3" === t.saleFlag, t.seatList.forEach((function(t) {
                          t.sameTrain = c, !t.price || Number(t.price) < 0 ? t.price = "--" : t.price = Number(t.price)
                        })), t.oldFlag = !!(e.data.wxOlderSeatAB && t.feature && t.feature.trainFlag && t.feature.trainFlag.indexOf("J") > -1)
                      })), f.length && f.length && (f[0].fromCityCode = f[0].fromStationCode, f[0].toCityCode = f[0].toStationCode, f[1].fromCityCode = f[1].fromStationCode, f[1].toCityCode = f[1].toStationCode, f[0].fromCity = f[0].fromCity.replace(/市$/, ""), f[0].toCity = f[0].toCity.replace(/市$/, ""), f[1].toCity = f[1].toCity.replace(/市$/, "")), v = f && f[0] && f[0].toDateTime || 0, I = f && f[0] && f[1].fromDateTime || 0, x = (0, g.timeDiff)(v, I), (D = B.getStorage("seatingTTandTBIndex")) && (T[D - 1].seatingTTShow = !0), e.data.trafficInfos = e.getAddDay(f), k = !1, F = null, !e.data.trafficInfos[0].sameTrain) {
                      t.next = 53;
                      break
                    }
                    if (!e.options.tcDuomaiInfo) {
                      t.next = 43;
                      break
                    }
                    if (w = e.options.tcDuomaiInfo, P = w.buyMoreSegment, N = w.flag, !(1 == P && 3 == N || 2 == P && 2 == N)) {
                      t.next = 41;
                      break
                    }
                    return t.next = 39, e.getABValue("20251210_hxb15_sameTrain_newUI");
                  case 39:
                    A = t.sent, k = "A" == A;
                  case 41:
                    t.next = 47;
                    break;
                  case 43:
                    return t.next = 45, e.getABValue("20251210_hxb15_sameTrain_newUI");
                  case 45:
                    L = t.sent, k = "A" == L;
                  case 47:
                    if (!k) {
                      t.next = 53;
                      break
                    }
                    return t.next = 50, (0, l.getCommonConfig)({
                      key: "Book15_SameTrain_Duomai_Config"
                    });
                  case 50:
                    _ = t.sent, O = _.data || {}, F = O.Book15_SameTrain_Duomai_Config;
                  case 53:
                    if (E = "Z", !("TT" === i.transferType && f.length >= 2)) {
                      t.next = 62;
                      break
                    }
                    if (M = (f[0].seatList || []).some((function(t) {
                        return 4 === t.flag
                      })), j = (f[1].seatList || []).some((function(t) {
                        return 4 === t.flag
                      })), !M || !j) {
                      t.next = 62;
                      break
                    }
                    return t.next = 60, (0, l.getUnionConfig)({
                      raw: !0,
                      keys: ["20240311_WXfourTrain"]
                    });
                  case 60:
                    R = t.sent, E = B.shortObj(R, "data.iTrainSwitch.20240311_WXfourTrain", "Z");
                  case 62:
                    e.setData({
                      combinationSeats: T,
                      trafficInfos: e.data.trafficInfos,
                      spanTime: x,
                      isLaosTrain: y,
                      isTtTrafficLoaded: !0,
                      isDifferentStation: o.isDifferentStation,
                      book15NewStyle: k,
                      boo15SameTrainDuomaiConfig: F,
                      fourthTrainAB: E
                    }), e.setHXTimeNotFitFunc(), t.next = 68;
                    break;
                  case 66:
                    e.queryErrorTrackEvent(r), e.dealTimeOut || e.setData({
                      hxHHTimeOutAlert: n({}, e.data.hxHHTimeOutAlert, {
                        visible: !0
                      })
                    });
                  case 68:
                  case "end":
                    return t.stop()
                }
              }), a, e)
            })));
            return function(t) {
              return a.apply(this, arguments)
            }
          }())
        } catch (t) {
          console.error(t)
        }
      }, L.backList = function() {
        var t = B.findMuchPageUrlAt("mergeTrain/preload/list/list"),
          e = B.findMuchPageUrlAt("mergeTrain/detail/detail");
        if (this.data.TIData && "iflight_mix" === this.data.TIData.iFlightScene && (getApp().iflightGlobalData || (getApp().iflightGlobalData = {}), getApp().iflightGlobalData.isForceToRefreshB1 = !0, getApp().iflightGlobalData.hxMisIsFrom = "back"), e > -1) setTimeout((function() {
          wx.navigateBack({
            delta: 1
          })
        }), 1500);
        else if (t > -1) {
          var i = getCurrentPages(),
            a = i[t];
          setTimeout((function() {
            wx.navigateBack({
              delta: i.length - t - 1
            }), a && a.onListRefresh && setTimeout((function() {
              a.onListRefresh()
            }), 150)
          }), 1500)
        } else setTimeout((function() {
          wx.navigateBack({
            delta: 1
          })
        }), 1500)
      }, L.getFTCombinSeat = function() {
        var e = r(t().mark((function e() {
          var i, a, o, s, c = this,
            f = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (this.data.trafficInfos && !(this.data.trafficInfos.length < 2)) {
                  e.next = 3;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 3:
                i = this.getFTCombinSeatParam(f), a = i.train, o = i.stageNoF, s = i.parameters, (0, d.getTFCombinSeat)(s).then(function() {
                  var e = r(t().mark((function e(i) {
                    var r, s, f, d, l, h, u, m;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          if (wx.hideLoading(), r = (i.data || {}).result, s = (i.data || {}).code, (i.data || {}).ABTests || [], ("5003" == s || "5004" == s) && c.setData({
                              isFlightTimeChange: !0
                            }), "0000" !== s && "5004" != s || !r) {
                            t.next = 29;
                            break
                          }
                          if (f = r.combinationSeats || [], d = r.trafficInfos || [], l = r.selfChooseCombinationSeats || [], h = !!r.flightFieldShield, !d.length || f.length) {
                            t.next = 13;
                            break
                          }
                          return wx.showModal({
                            title: "温馨提示",
                            content: "当前火车票座席已售空，建议您单独预订机票或选购其他推荐方案",
                            confirmText: "我知道了",
                            confirmColor: "#06C584",
                            showCancel: !1,
                            success: function(t) {
                              wx.navigateBack()
                            }
                          }), t.abrupt("return");
                        case 13:
                          if (d.forEach((function(t) {
                              if (t.trainDate = t.fromDateTime.split(" ")[0].replace(/-/g, ""), "F" === t.routeType) t.fromDateTime = t.fromDateTime + ":00", t.toDateTime = t.toDateTime + ":00";
                              else {
                                var e = t.fromDateTime.split(" ");
                                t.fromDateTime = c.getConversionDate(e[0]) + " " + e[1] + ":00";
                                var i = t.toDateTime.split(" ");
                                t.toDateTime = c.getConversionDate(i[0]) + " " + i[1] + ":00", (1 == c.options.isFromFlight || 1 == c.options.isFromWxSearch) && (t.fromCityCode = a.fromCityCode, t.toCityCode = a.toCityCode)
                              }
                            })), u = [], d && d.length > 1 && d.map((function(t, e) {
                              u.push(n({}, r.trafficInfos[e], t))
                            })), c.checkTrafficInfos(d, s)) {
                            t.next = 18;
                            break
                          }
                          return t.abrupt("return");
                        case 18:
                          return O.globalData.hxFlightSpeFieldHide = h, c.formatFTActivities(f, o), c.getFTVipLabel(r), c.setData({
                            minPriceFlightProduct: r.minPriceFlightProduct || {},
                            combinationSeats: f,
                            trafficInfos: u,
                            selfChooseCombinationSeats: l,
                            trainSeatInfo: u.filter((function(t) {
                              return "T" === t.routeType
                            }))
                          }, (function() {
                            c.getNoticeData(c.options), ("1" === c.options.isFromFlight || "1" === c.options.isFromWxSearch) && c.onLoadTrackEvent()
                          })), t.next = 24, c.getTFActivityCode();
                        case 24:
                          if (!t.sent) {
                            t.next = 27;
                            break
                          }
                          c.selectedSeatCode = "T" === f[0].firstSeat.ownerType ? f[0].firstSeat.seatClassCode : f[0].secondSeat.seatClassCode, c.getMarketData(!0);
                        case 27:
                          t.next = 31;
                          break;
                        case 29:
                          c.queryErrorTrackEvent(i), c.dealTimeOut || (m = "5003" == s ? "来晚啦，该航班已经发生变动，请返回列表下拉重新查询" : "来晚啦，该车次方案已变更，为您推荐其它方案～", B.showToast(m, "none", 2500, (function() {
                            c.dealTimeOut || (c.dealTimeOut = !0, c.backList())
                          })));
                        case 31:
                        case "end":
                          return t.stop()
                      }
                    }), e, c)
                  })));
                  return function(t) {
                    return e.apply(this, arguments)
                  }
                }());
              case 5:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function() {
          return e.apply(this, arguments)
        }
      }(), L.getFTCombinSeatParam = function(t) {
        if (this.FTParameters) return t && (this.FTParameters.parameters.trainParamList[0].rcmdSeat = t, this.FTParameters.parameters.mustRcmdSeat = !0), this.FTParameters;
        var e = void 0,
          i = {},
          a = {},
          r = 2;
        if (1 == this.options.isFromFlight || 1 == this.options.isFromWxSearch) this.data.trafficInfos[0] && "F" === this.data.trafficInfos[0].routeType ? (a = this.data.trafficInfos[0], i = this.data.trafficInfos[1], r = 1) : (a = this.data.trafficInfos[1], i = this.data.trafficInfos[0]), e = {
          typeCode: this.options.transferType,
          fromCity: this.options.dcn,
          toCity: this.options.acn,
          firstFromDate: this.data.trafficInfos[0].fromDateTime.split(" ")[0].replace(/-/g, "")
        };
        else {
          var o = (e = f.default.localStore.get("wisdomTravelInfo").item).transferDtos || [];
          o[0].transferType && "F" === o[0].transferType ? (a = o[0], i = o[1], r = 1) : (a = o[1], i = o[0])
        }
        var n = B.getStorage("diyIsClosed"),
          s = this.data.cityInfo || {},
          c = {
            flightParamList: [{
              fromCityId: 1 === r ? s.fcId1 : s.fcId2,
              toCityId: 1 === r ? s.tcId1 : s.tcId2,
              departureCityCode: a.originAirportCode,
              arrivalCityCode: a.arriveAirportCode,
              departureAirportCode: a.fromStationCode,
              arrivalAirportCode: a.toStationCode,
              departDate: a.flyOffTime.split(" ")[0],
              flightNo: a.flightNo,
              passengerType: this.options.pt || 0,
              linkTrackerId: T.default.traceId,
              departTime: a.fromTime,
              arriveTime: a.toTime,
              boardPoint: a.boardPoint,
              offPoint: a.offPoint,
              stageNo: r,
              arriveDate: (a.toDateTime || "").split(" ")[0] || (a.arrivalTime || "").split(" ")[0] || ""
            }],
            trainParamList: [{
              fromCityId: 1 === r ? s.fcId2 : s.fcId1,
              toCityId: 1 === r ? s.tcId2 : s.tcId1,
              fromStation: i.fromStation,
              toStation: i.toStation,
              queryFromStation: i.fromStation,
              queryToStation: i.toStation,
              departDate: this.getConversionDate(i.trainDate),
              buyMoreTicketLogo: 0,
              trainNo: i.trainNo,
              fromTime: i.fromTime,
              toTime: i.toTime,
              queryType: 0,
              runTime: i.runTimeSpan,
              stageNo: 1 === r ? 2 : 1,
              saleFlag: i.saleFlag,
              rcmdSeat: t || i.seat || i.recSeatType || ""
            }],
            diyIsClosed: n,
            typeCode: e.typeCode,
            user: this.getUser(),
            from: e.fromCity || e.fromStation,
            to: e.toCity || e.toStation,
            date: e.firstFromDate,
            refId: this.data.tfTransferVip ? this.data.refId : "103368",
            platId: "852",
            partnerId: "HX-2",
            tfDeduce: this.options.tfDeduce
          };
        return this.data.tfTransferVip && (c.combinedSeatEntrance = "tfTransferVip"), this.FTParameters = {
          train: i,
          stageNoF: r,
          parameters: c
        }, this.FTParameters
      }, L.ftSeatingSelected = function() {
        var e = r(t().mark((function e(i) {
          var a;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return a = i.detail.seatName, wx.showLoading({
                  title: "加载中",
                  mask: !0
                }), t.next = 4, this.getFTCombinSeat(a);
              case 4:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), L.getFFCombinSeatParameters = function() {
        var t = this,
          e = {};
        if (this.data.trafficInfos && !(this.data.trafficInfos.length < 2)) {
          var i = this.data.cityInfo || {};
          if ("2" === this.options.isFromFlight || "2" == this.options.isFromWxSearch) {
            var a = this.data,
              r = a.options,
              o = a.trafficInfos,
              n = a.childBabyParams;
            e = {
              flightParamList: [],
              typeCode: "FF",
              user: this.getUser(),
              from: r.dcn,
              to: r.acn,
              date: o[0].fromDateTime.split(" ")[0],
              refId: "319527329",
              platId: "852",
              partnerId: "HX-2",
              passenger: n,
              resourceType: r.fprt || "",
              fromType: "2" === this.options.isFromFlight ? "flight" : ""
            }, o.forEach((function(a, r) {
              e.flightParamList.push({
                fromCityId: 0 === r ? i.fcId1 : i.fcId2,
                toCityId: 0 === r ? i.tcId1 : i.tcId2,
                departureCityCode: a.fromCityCode,
                arrivalCityCode: a.toCityCode,
                departureAirportCode: a.fromAirCode,
                arrivalAirportCode: a.arrAirCode,
                departDate: a.fromDateTime.split(" ")[0],
                arriveDate: (a.toDateTime || "").split(" ")[0] || "",
                departTime: a.fromTime,
                arriveTime: a.arriveTime || (a.toDateTime || "").split(" ")[1] || "",
                flightNo: a.flightNo,
                passengerType: t.options.pt || 0,
                linkTrackerId: "",
                stageNo: r + 1,
                tag: a.tag
              })
            }))
          } else if (this.data.newFromTrainFF) {
            var s = this.data.trafficInfos[0],
              c = this.data.trafficInfos[1],
              d = this.options.flightTag && JSON.parse(this.options.flightTag);
            e = {
              flightParamList: [{
                fromCityId: i.fcId1,
                toCityId: i.tcId1,
                departureCityCode: s.fromCityCode,
                arrivalCityCode: s.toCityCode,
                departureAirportCode: s.fromAirCode || s.fromStationCode,
                arrivalAirportCode: s.arrAirCode || s.toStationCode,
                departDate: s.fromDateTime.split(" ")[0],
                departTime: s.fromDateTime.split(" ")[1],
                flightNo: s.trafficNo,
                passengerType: this.options.pt || 0,
                linkTrackerId: "",
                tag: d[0] || "",
                stageNo: 1,
                arriveDate: (s.toDateTime || "").split(" ")[0] || "",
                arriveTime: (s.toDateTime || "").split(" ")[1] || ""
              }, {
                fromCityId: i.fcId2,
                toCityId: i.tcId2,
                departureCityCode: c.fromCityCode,
                arrivalCityCode: c.toCityCode,
                departureAirportCode: c.fromAirCode || c.fromStationCode,
                arrivalAirportCode: c.arrAirCode || c.toStationCode,
                departDate: c.fromDateTime.split(" ")[0],
                departTime: c.fromDateTime.split(" ")[1],
                flightNo: c.trafficNo,
                passengerType: this.options.pt || 0,
                linkTrackerId: "",
                tag: d[1] || "",
                stageNo: 2,
                arriveDate: (c.toDateTime || "").split(" ")[0] || "",
                arriveTime: (c.toDateTime || "").split(" ")[1] || ""
              }],
              typeCode: "FF",
              user: this.getUser(),
              from: s.fromCity,
              to: c.toCity,
              date: s.fromDateTime.split(" ")[0],
              refId: "319527329",
              platId: "852",
              partnerId: "HX-2",
              resourceType: "47"
            }
          } else {
            var l = f.default.localStore.get("wisdomTravelInfo").item,
              h = l.transferDtos,
              u = h[0],
              m = h[1];
            this.setData({
              visitPageTimeStamp: (new Date).valueOf()
            }), e = {
              flightParamList: [{
                fromCityId: i.fcId1,
                toCityId: i.tcId1,
                departureCityCode: l.fromFlightCityCode,
                arrivalCityCode: l.transferFlightCityCode,
                departureAirportCode: u.originAirportCode,
                arrivalAirportCode: u.arriveAirportCode,
                departDate: u.flyOffTime.split(" ")[0],
                departTime: u.fromTime,
                flightNo: u.flightNo,
                passengerType: this.options.pt || 0,
                linkTrackerId: "",
                tag: l.tagMessages[0],
                stageNo: 1,
                arriveDate: (u.toDateTime || "").split(" ")[0] || "",
                arriveTime: (u.toDateTime || "").split(" ")[1] || ""
              }, {
                fromCityId: i.fcId2,
                toCityId: i.tcId2,
                departureCityCode: l.transferFlightCityCode,
                arrivalCityCode: l.toFlightCityCode,
                departureAirportCode: m.originAirportCode,
                arrivalAirportCode: m.arriveAirportCode,
                departDate: m.flyOffTime.split(" ")[0],
                departTime: m.fromTime,
                flightNo: m.flightNo,
                passengerType: this.options.pt || 0,
                linkTrackerId: "",
                tag: l.tagMessages[1],
                stageNo: 2,
                arriveDate: (m.toDateTime || "").split(" ")[0] || "",
                arriveTime: (m.toDateTime || "").split(" ")[1] || ""
              }],
              typeCode: l.typeCode,
              user: this.getUser(),
              from: l.fromCity || l.fromStation,
              to: l.toCity || l.toStation,
              date: l.firstFromDate,
              refId: "319527329",
              platId: "852",
              partnerId: "HX-2",
              resourceType: l.resourceType
            }
          }
          return this.options.entrance && (e.entrance = Number(this.options.entrance)), e.insRichText = !0, e.fromType = "flight", e
        }
      }, L.getFFChangeCombinSeat = function(t, e, i) {
        var a = (this.data.trafficInfos[0] || {}).flightProductSystem,
          r = this.getFFCombinSeatParameters() || {};
        r.tags = e, r.diyIsClosed = B.getStorage("diyIsClosed"), 2 == a && (r.productSystem = 2, r.combinationSeatsPlanKey = this.combinationSeatsPlanKey, r.combinationSeatsIndex = i), wx.showLoading({
          title: "加载中",
          mask: !0
        }), (0, d.getFFChangeCombinSeat)(r).then((function(e) {
          wx.hideLoading();
          var i = (e.data || {}).data;
          if (200 == e.code && i) {
            var r = i.combinationSeats || [],
              o = 2 == a ? r.findIndex((function(t) {
                return 0 === t.saleModel
              })) : r.findIndex((function(t) {
                return 14 == t.productType
              })); - 1 == o ? B.showToast("查询失败，请重试～", "none", 2e3, (function() {})) : t && t(r[o], r)
          } else B.showToast("查询失败，请重试～", "none", 2e3, (function() {}))
        }))
      }, L.kkSqBookFF = function(t) {
        this.combineseatCmp = this.selectComponent("#combineseat"), this.combineseatCmp && this.combineseatCmp.bookFF(t)
      }, L.selectPlan = function(t) {
        var e = this.data.selectedIndex,
          i = (((t || {}).currentTarget || {}).dataset || {}).index;
        this.setData({
          selectedIndex: e == i ? e : i
        })
      }, L.selecetThisPlan = function() {
        var t = this.data,
          e = t.selectedIndex,
          i = t.ffInfoList,
          a = (void 0 === i ? [] : i)[e] || {};
        if (B.pushEvent("hxwx-new-zxxz-xc-xhb-click", {
            errorCode: this.hbsqErrorCode
          }), a.jumpUrl) {
          var r = a.jumpUrl + "&hbsqErrorCode=" + this.hbsqErrorCode;
          wx.navigateTo({
            url: r
          })
        }
      }, L.kkb15fatjResearch = function() {
        this.kkb15fatj && B.pushEvent("hxwx-new-zxxz-xc-cxcx-click", {
          errorCode: this.hbsqErrorCode
        }), this.kkb15fatj && this.kkb15fatj.hide();
        var t = this._popTrafficInfos || [],
          e = this.options,
          i = e.an,
          a = void 0 === i ? 1 : i,
          r = e.cn,
          o = void 0 === r ? "" : r,
          n = e.bn,
          s = void 0 === n ? "" : n,
          c = e.refId,
          f = void 0 === c ? "" : c,
          d = e.refid,
          l = void 0 === d ? "" : d,
          h = e.queryToStation,
          u = void 0 === h ? "" : h,
          m = e.queryFromStation,
          p = void 0 === m ? "" : m,
          T = t[0] || {},
          g = t[1] || {},
          y = {
            fromcitycode: T.fromCityCode,
            tocitycode: g.toCityCode,
            fromCode: T.fromStationCode || T.fromAirCode,
            toCode: g.toStationCode || g.CityCode,
            fromCity: T.fromStation || p,
            toCity: g.toStation || u,
            dcn: T.fromCity,
            acn: g.toCity,
            date: (T.fromDateTime || "").split(" ")[0],
            RefId: f || l,
            an: a,
            cn: o,
            baby: s
          },
          C = "/page/flight/views/book1/book1?" + wx.tcUtil.JsonToQuery(y);
        wx.navigateTo({
          url: C
        })
      }, L.selectHBPlan = function(t) {
        var e = B.shortObj(t, "currentTarget.dataset.item", {});
        if (B.pushEvent("hxwx-new-zxxz-xchb-click", {
            errorCode: "5003",
            flightCity: this.options.dcn + "-" + this.options.acn,
            searchTime: e.segmentList && e.segmentList.length && e.segmentList[0].fromDateTime,
            priceDiff: e.discountedPrice - this.curMinPrice
          }), e.jumpUrl) {
          var i = e.jumpUrl + "&hbsqErrorCode=5004";
          wx.navigateTo({
            url: i
          })
        }
      }, L.showFFHbPop = function(t) {
        var e = this,
          i = t.detail,
          a = i.cb,
          r = i.e,
          o = i.seatEvtInfo;
        B.pushEvent("hxwx-new-zxxz-xchb-show", {
          errorCode: "5004"
        }), this.kkb15HB = this.selectComponent("#kkb15HB"), this.combineseatCmp = this.selectComponent("#combineseat"), this.kkb15HB && this.kkb15HB.setConfig({
          boxStyle: "z-index:110;height: calc(90vh - 128px);background: #EFF1F4;",
          buttons: [{
            txt: "知道了",
            fn: function() {
              return a && r && o ? (B.pushEvent("hxwx-new-zxxz-xc-jxyd-click", {
                errorCode: "5004",
                priceDiff: e.priceDiff
              }), e.combineseatCmp && e.combineseatCmp.createBookFF(r, o, a)) : void 0
            }
          }]
        }).show()
      }, L.getFF15PlanList = function() {
        var e = r(t().mark((function e(i) {
          var r, o, n, s, c, f, l, h, u, m, p;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return r = this.data, o = r.trafficInfos, n = void 0 === o ? [] : o, s = r.isFromFlight, c = n[0] || {}, f = n[1] || {}, l = {
                  scene: "VIRTUAL_CABIN",
                  depDate: (c.fromDateTime || "").split(" ")[0],
                  depTime: c.fromTime,
                  depCity: c.fromCity,
                  arrCity: f.toCity,
                  depCityCode: c.fromCityCode,
                  arrCityCode: f.toCityCode,
                  depAirportCode: c.fromStationCode,
                  arrAirportCode: f.toStationCode,
                  platId: 852,
                  flightNo: [c.trafficNo, f.trafficNo]
                }, t.next = 6, (0, d.getTransferFlight)(l);
              case 6:
                return h = t.sent, (u = B.shortObj(h, "data.plans", [])).length && (m = u.reduce((function(t, e) {
                  return e.discountedPrice < t.discountedPrice ? e : t
                })), p = i.map((function(t) {
                  var e = t.avgTicketPrice ? t.avgTicketPrice : t.totalTicketPrice;
                  return "2" == s && t.totalPreferentialPrice && (e = t.avgTicketPriceAfterPreferential || t.ticketPriceAfterPreferential || e), e
                })), this.curMinPrice = Math.min.apply(Math, a(p)), this.priceDiff = m.discountedPrice - this.curMinPrice), this.setData({
                  ffInfoList: u
                }), t.abrupt("return", u.length);
              case 11:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), L.getFFCombinSeat = function() {
        var e = r(t().mark((function e(i) {
          var o, s, c, f, l, h = this;
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                o = this.data, s = o.planCode, c = o.transferType, (f = this.getFFCombinSeatParameters() || {}).diyIsClosed = B.getStorage("diyIsClosed") || "", f.lowestPrice = this.options.lowestPrice || "", l = (new Date).valueOf(), B.pushEvent("hxwx-new-book15-skeleton-and-query", {
                  planCode: s,
                  transferType: c,
                  stage: 3
                }), (0, d.getFFCombinSeat)(f).then(function() {
                  var e = r(t().mark((function e(o) {
                    var f, d, u, m, p, y, C, S, v, I, x, D, k, F, w, P, N, A, L, _, E, M, j, R, q, z, H, U, K, J, V, W, G, X, Y, Q, Z, $, tt, et, it, at, rt;
                    return t().wrap((function(e) {
                      for (;;) switch (e.prev = e.next) {
                        case 0:
                          if (f = (new Date).valueOf(), B.pushEvent("hxwx-new-book15-skeleton-and-query", {
                              planCode: s,
                              transferType: c,
                              stage: 4,
                              usedTime: f - l
                            }), wx.hideLoading(), d = (o.data || {}).data || {}, h._popTrafficInfos = B.shortObj(d, "trafficInfos", []), u = (o.data || {}).errorCode, !(["0001", "5003", "999"].indexOf(u) > -1) && u) {
                            e.next = 18;
                            break
                          }
                          return h.hbsqErrorCode = u, e.next = 10, h.getFF15PlanList(d.combinationSeats || []);
                        case 10:
                          if (m = e.sent, h.pushFFFailEvent(o.data), !m || !h._popTrafficInfos.length) {
                            e.next = 18;
                            break
                          }
                          return h.kkb15fatj = h.selectComponent("#kkb15fatj"), B.pushEvent("hxwx-new-zxxz-xc-show", {
                            errorCode: u,
                            flightLength: m,
                            flightCity: h.options.dcn + "-" + h.options.acn,
                            searchTime: (h.data.trafficInfos[0] || {}).fromDateTime
                          }), h.kkb15fatj && h.kkb15fatj.setConfig({
                            boxStyle: "z-index:110;height: calc(90vh - 128px);background: #fff;"
                          }).show(), h.setData({
                            showFF15fatj: !0
                          }), e.abrupt("return");
                        case 18:
                          if ("5004" != u) {
                            e.next = 29;
                            break
                          }
                          return p = h.data.trafficInfos, y = void 0 === p ? [] : p, C = (d || {}).trafficInfos || [], S = [], y.forEach((function(t, e) {
                            !C[e] || t.fromDateTime == C[e].fromDateTime && t.toDateTime == C[e].toDateTime || S.push(n({}, t, {
                              lateIndex: e + 1
                            }))
                          })), S.length && 2 == C.length && 2 == y.length && (v = 2 == S.length ? 0 : S[0].lateIndex - 1, I = y[v], x = I.fromDateTime, D = void 0 === x ? "" : x, k = I.toDateTime, F = void 0 === k ? "" : k, w = I.fromTime, P = void 0 === w ? "" : w, N = I.toTime, A = void 0 === N ? "" : N, h.setData({
                            beforeHBFFData: {
                              segIndex: v,
                              fromDateTime: D,
                              toDateTime: F,
                              fromTime: P,
                              toTime: A,
                              lateIndex: S[0].lateIndex,
                              lateMin: (0, g.timeDiff)(S[0].fromDateTime, C[v].fromDateTime) || (0, g.timeDiff)(S[0].toDateTime, C[v].toDateTime),
                              transferAddTime: (0, g.intMToHM)((0, g.timeDiff)(C[0].toDateTime, C[1].fromDateTime), "ch"),
                              iscrossDay: F.split(" ")[0] != D.split(" ")[0]
                            }
                          })), e.next = 26, h.getFF15PlanList(d.combinationSeats || []);
                        case 26:
                          e.sent && (h.ffnewHBPop = !0), h.pushFFFailEvent(o.data);
                        case 29:
                          if (("5003" == u || "5004" == u && !h.ffnewHBPop) && (h.setData({
                              isFlightTimeChange: !0
                            }), h.pushFFFailEvent(o.data)), L = (o.data || {}).ABTests || [], _ = [], E = !1, 200 != o.code || !d || "5003" === u) {
                            e.next = 77;
                            break
                          }
                          if (B.pushEvent("hxwx-new-book15-skeleton-and-query", {
                              planCode: s,
                              transferType: c,
                              stage: 5
                            }), M = d.combinationSeats || [], j = d.trafficInfos || [], R = (j[0] || {}).flightProductSystem, q = !!d.flightFieldShield, d.maxReducePopInfo ? (z = Math.min.apply(Math, a(M.map((function(t) {
                              return t.totalTicketPrice
                            })))), H = B.shortObj(j, "0.fromCity", ""), U = B.shortObj(j, "1.toCity", ""), K = B.shortObj(j, "0.toCity", ""), h.data.maxReducePopInfo = n({}, d.maxReducePopInfo, {
                              minPrice: z,
                              trafficType: "FF",
                              fromCity: H,
                              toCity: U,
                              transferCity: K
                            })) : h.data.maxReducePopInfo = null, J = M.some((function(t) {
                              return B.shortObj(t, "flightReduceForPop.list", []).some((function(t) {
                                return "coupon" == t.type
                              }))
                            })), h.initTourInfo(j, J, h.data.refId), h.getFeedbackParams(j), h.ffAbTests = L, h.combinationSeatsPlanKey = d.combinationSeatsPlanKey, V = (L.find((function(t) {
                              return "20240130_huixingSceneChange" == t.expNo
                            })) || {}).result || "Z", h.setData({
                              huixingSceneChange: V,
                              flightProductSystem: R,
                              maxReducePopInfo: h.data.maxReducePopInfo
                            }), O.flightGlobalData || (O.flightGlobalData = {}), O.flightGlobalData.inflated = 1 == d.flightPriceChanged, O.globalData.hxFlightSpeFieldHide = q, h.checkTrafficInfos(j)) {
                            e.next = 52;
                            break
                          }
                          return e.abrupt("return");
                        case 52:
                          W = [], j.forEach((function(t) {
                            t.noticeList && t.noticeList.length && (W = t.noticeList), t.fromDateTime = t.fromDateTime + ":00", t.toDateTime = t.toDateTime + ":00"
                          })), G = [], X = [], Y = {}, W && W.length && "FF" === c && ((Q = W.find((function(t) {
                            return 12 === t.nt
                          }))) && ((Z = W.filter((function(t) {
                            return 12 !== t.nt
                          })) || []).unshift(Q), W = Z)), "FF" !== h.data.transferType || "2" !== h.options.isFromFlight && "2" !== h.options.isFromWxSearch || (E = !0), M.map((function(t) {
                            var e = t.productType,
                              i = "" + e;
                            null == e || "" === i || Object.prototype.hasOwnProperty.call(Y, i) || (Y[i] = !0, X.push(e));
                            var a = {
                              trafficType: "FF",
                              seats: [t.firstSeat.cabinDescription, t.secondSeat.cabinDescription],
                              price: t.totalTicketPrice,
                              studentPrice: t.totalTicketPrice - t.studentReduceAmount,
                              plancode: h.data.planCode,
                              refid: h.data.refId
                            };
                            E && (a.productType = t.productType || ""), "2" != h.options.isFromFlight && (t.avgTicketPrice = 0, t.avgTicketPriceAfterPreferential = 0);
                            var r = 0;
                            if (t.discount > 0 && (r = (0, b.add)(r, t.discount)), t.reduceAmount > 0 && (r = (0, b.add)(r, t.reduceAmount)), t.limitTags && t.limitTags.length) {
                              var o = t.limitTags[0] || {},
                                n = o.tagDisplay,
                                s = o.tagRemark;
                              n && s && (t.limitTagsContext = n + "：" + s, t.showArrowlimitTags = t.limitTagsContext.length > 30)
                            }
                            return t.totalDiscount = r, a.reduceAmount = t.totalDiscount || 0, a.marketingTag = t.marketingActivitities && t.marketingActivitities.map((function(t) {
                              return t.tag
                            })), G.push(a), (t.shelfDetails || []).forEach((function(t) {
                              t.shelfCode && _.push(t.shelfCode)
                            })), t
                          })), B.pushEvent("wx-zuoxixuanzenew-zuoxi2-show", {
                            seatList: G
                          }), B.pushEvent("hxwx-new-book15-skeleton-and-query", {
                            planCode: s,
                            transferType: c,
                            stage: 6
                          }), B.pushEvent("book1.5_空空页面", {
                            number: M.length,
                            producttype: X,
                            traceid: T.default.traceId
                          }, "空空book1.5号位曝光", "xcx_1"), h.pushFFEventMinPrice(M), h.setData({
                            combinationSeats: M,
                            trafficInfos: h.getAddDay(j),
                            fromPassengerType: h.options.pt,
                            FFRemindNoticeList: W,
                            transferServiceConfig: d.transferServiceConfig
                          }, r(t().mark((function e() {
                            var i, a, r, o, f, d, l, u, m;
                            return t().wrap((function(t) {
                              for (;;) switch (t.prev = t.next) {
                                case 0:
                                  return h.getNoticeData(h.options), i = (new Date).valueOf(), a = i - (h.skeletonSTimeStamp || 0), B.pushEvent("hxwx-new-book15-skeleton-and-query", {
                                    planCode: s,
                                    transferType: c,
                                    stage: 7,
                                    usedTime: a
                                  }), ("2" === h.options.isFromFlight || "2" === h.options.isFromWxSearch) && h.onLoadTrackEvent(), t.next = 7, h.getTransferInfoData();
                                case 7:
                                  if (t.t0 = t.sent, t.t0) {
                                    t.next = 10;
                                    break
                                  }
                                  t.t0 = [];
                                case 10:
                                  r = t.t0, o = (o = h.data.transferNoticeList || []).concat(r), f = o.filter((function(t) {
                                    return (t.title || "").includes("温馨提醒")
                                  })).length > 0, d = [], f && o.reverse(), W && W.length && "FF" === h.data.transferType && (d = o.filter((function(t) {
                                    return (t.title || "").includes("温馨提醒")
                                  })).map((function(t) {
                                    return "温馨提醒：" === t.title && (t.title = t.title.replace(/：/g, "")), n({}, t, {
                                      icon: "explain"
                                    })
                                  })), o = o.filter((function(t) {
                                    return !(t.title || "").includes("温馨提醒")
                                  })), h.data.transferServiceConfig && (l = h.data.transferServiceConfig, u = l.hasCheckService, m = l.hasLuggageService, u && (o = o.filter((function(t) {
                                    return !(t.title || "").includes("登机手续")
                                  }))), m && (o = o.filter((function(t) {
                                    return !(t.title || "").includes("行李提取")
                                  })))), h.pushFFEventData("book1.5_空空页面", {}, "行程提醒曝光", "book1.5")), console.log("transferNoticeList", o), h.setData({
                                    transferNoticeList: o,
                                    friendlyTip: d
                                  });
                                case 19:
                                case "end":
                                  return t.stop()
                              }
                            }), e, h)
                          })))), $ = d.mutiServersList, tt = (void 0 === $ ? {} : $).portServices, it = (et = void 0 === tt ? [] : tt) && et.length ? et.flatMap((function(t) {
                            return t.services || []
                          })) : [], at = it.filter((function(t) {
                            return t && t.serviceName
                          })), h.setData({
                            enjoyList: at,
                            enjoyTitle: et && et.length ? et.map((function(t) {
                              return t.groupTitle
                            })) : []
                          }), at && at.length && h.pushFFEventData("book1.5_空空页面", {}, "中转专享服务点击", "xcx_1"), M.filter((function(t) {
                            return "0" == t.numberOfTickets || !t.numberOfTickets
                          })).length == M.length ? (h.showFFNoTicketModel(), B.pushEvent("hx-new-zxxz-ypjy-tk-show", {
                            trafficType: "FF"
                          })) : i && i.success && i.success(), j.filter((function(t) {
                            return t.stopAirports && t.stopAirports.length
                          })).length && B.pushEvent("hxwx-new-zxxz-flight-jt-show"), e.next = 81;
                          break;
                        case 77:
                          B.pushEvent("hxwx-new-book15-skeleton-and-query", {
                            planCode: s,
                            transferType: c,
                            stage: 8
                          }), h.queryErrorTrackEvent(o), h.dealTimeOut || (rt = "5003" == u ? "来晚啦，该航班已经发生变动，请返回列表下拉重新查询" : "来晚啦，该车次方案已变更，为您推荐其它方案～", B.showToast(rt, "none", 2500, (function() {
                            h.dealTimeOut || (h.dealTimeOut = !0, wx.navigateBack({
                              delta: 1
                            }))
                          }))), h.pushFFFailEvent(o.data);
                        case 81:
                          h.setFFPoint("hxwx-new-zxxz-shelf-show", {
                            shelfCodes: _.join(",")
                          });
                        case 82:
                        case "end":
                          return e.stop()
                      }
                    }), e, h)
                  })));
                  return function(t) {
                    return e.apply(this, arguments)
                  }
                }());
              case 7:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), L.getFeedbackParams = function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        t.length < 2 || this.setData({
          feedbackParams: {
            source: 1,
            pageId: "BOOK1_5",
            flightNo: t.map((function(t) {
              return t.trafficNo
            })).join(","),
            takeOffTime: t[0].fromDateTime,
            departureCity: t[0].fromCity,
            departureCityCode: t[0].fromCityCode,
            arrivalCity: t[1].toCity,
            arrivalCityCode: t[1].toCityCode,
            tripType: 3
          }
        })
      }, L.showFFNoTicketModel = function() {
        var t = this.selectComponent("#wxModal");
        t && t.show({
          type: "A",
          title: "舱位已售空",
          content: "当前航班舱位已售空，请选购其他推荐方案",
          button: [{
            text: "我知道了",
            fn: function() {
              wx.navigateBack({
                delta: -1
              })
            }
          }]
        })
      }, L.getWorkTime = r(t().mark((function e() {
        var i, a;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, S.getWorkTime)();
            case 2:
              return i = t.sent, a = new Date, i.isInit && (a = i.sysTime, this.setData({
                isWorkTime: i.isWorkTime,
                workTimeMsg: {
                  currentTime: i.currentTime || wx.tcDate().format("YYYY/MM/DD HH:mm:ss"),
                  restTime: i.restTime,
                  beginSellTime: i.nextStartTimeNew || ""
                },
                restTime: i.restTime
              })), t.abrupt("return", a);
            case 6:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.queryTrainProduct = function() {
        try {
          var t = this.options,
            e = JSON.parse(t.ts1 || "[]"),
            i = JSON.parse(t.ts2 || "[]"),
            a = this.getConversionDate(e[2]),
            r = this.getConversionDate(i[2]);
          (0, l.queryTrainProduct)({
            channel: T.default.channel,
            depStation: t.ts1FromStationCode,
            arrStation: t.ts1ToStationCode,
            depDate: a,
            trainCode: e[3],
            scene: "1151"
          }).then((function(t) {})), (0, l.queryTrainProduct)({
            channel: T.default.channel,
            depStation: t.ts2FromStationCode,
            arrStation: t.ts2ToStationCode,
            depDate: r,
            trainCode: i[3],
            scene: "1151"
          }).then((function(t) {}))
        } catch (t) {
          console.error(t)
        }
      }, L.handleNextStep = function() {
        var e = r(t().mark((function e(i, r) {
          var s, c, f, d, l, h, u, y, S, b, v, I, x, D, k, F, w, P, N, A, L, _, O, E, M, q, z, H, U, K, J, V, W, G, X, Y, Q, Z, $, tt, et, it, at, rt, ot, nt, st, ct, ft, dt, lt, ht, ut = this,
            mt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (mt) {
                  t.next = 5;
                  break
                }
                if (!this.isNeedVerify(i) || getApp().globalData._hxGoToVerify) {
                  t.next = 3;
                  break
                }
                return t.abrupt("return", this.goVerify(i));
              case 3:
                if (!getApp().globalData._hxGoToVerify || !r || this.isLogin()) {
                  t.next = 5;
                  break
                }
                return t.abrupt("return", this.handleToLogin({
                  detail: i.detail
                }));
              case 5:
                if (!this.checkAirTransportAndAB(i.detail)) {
                  t.next = 7;
                  break
                }
                return t.abrupt("return");
              case 7:
                s = this.data, c = s.transferType, f = s.isWorkTime, d = s.combinationSeats, l = s.refId, h = s.planCode, u = s.options, y = s.isCloseTogetherChild, S = s.childBabyCount, b = s.threeTrain12306, v = s.huixingSceneChange, I = s.TIData, x = s.hxSplitConfig, D = s.hxPrebookConfig, k = s.book15NewStyle, F = i.detail, w = F.channelShelf, P = F.seating, N = F.type, A = F.minPriceFlightProduct, L = F.tempSerialId, _ = F.tempInfos, O = F.restMin, E = F.isSaleBabyTicket, M = F.studentAuthType, q = F.deductBlacklist, z = F.isttandallsametrain, H = F._originSeatData, U = F.isFromKKsqPop, K = [].concat(a(this.data.trafficInfos)), J = "12306split" === N, V = "prebook" === N, W = {
                  transferType: c,
                  refId: l,
                  planCode: h,
                  outRefid: this.data.outRefid,
                  isMultiSameTrain: z ? "1" : "",
                  subType: this.options.subType || "",
                  tfTransferVip: this.data.tfTransferVip ? "1" : void 0,
                  pl_an: u.an,
                  pl_bn: u.bn,
                  pl_cn: u.cn,
                  noBianjieEntrance: this.data.abValueCache.noBianjieEntrance ? 1 : 0,
                  ftButieganzhiAB: this.data.abValueCache.ftButieganzhiAB ? 1 : 0,
                  isBackLogin: this.shouldSkipLogin(this.data.Back_Login_Config, w) ? 1 : 0,
                  inrefid: this.options.inrefid || "",
                  book15NewStyle: k ? 1 : 0
                }, w && w.isGrab && (W.tg_Type = 0 == (P.firstSeat || {}).seats ? "TG_T" : 0 == (P.secondSeat || {}).seats ? "T_TG" : "", 0 != (P.firstSeat || {}).seats && 0 != (P.secondSeat || {}).seats && B.pushEvent("hx-book15-grab-no-zero-seat", {
                  planCode: h,
                  transferType: c,
                  tg_Type: W.tg_Type
                })), ("2" === u.isFromFlight || "2" === u.isFromWxSearch) && (W.kktraceid = u.kktraceid, W.position = u.position, W.label = u.label, W.flightNumber = u.flightNumber, W.flightMinPrice = u.flightMinPrice, W.isFromFlight = "2"), G = [], X = void 0, Y = i.detail, Q = JSON.parse(JSON.stringify(K)).map((function(t, e) {
                  return 0 == e ? t.seating = Y.seating && Y.seating.firstSeat : 1 == e ? t.seating = Y.seating && Y.seating.secondSeat : 2 == e && (t.seating = Y.seating && Y.seating.thirdSeat), t
                })), getApp().globalData.hx_trafficInfos_data = Q, K.forEach((function(t, e) {
                  var i = n({}, t);
                  i.seating = n({}, 0 === e ? P.firstSeat : 1 === e ? P.secondSeat : P.thirdSeat), 0 == e && 3 == ((P || {}).firstSeat || {}).flag && (i.trainDate = (P.firstSeat.fromDateTime || "").split(" ")[0].replace(/-/g, "") || i.trainDate), X && (i.stageNo = X, X++), "TT" === c && ut.data.isDifferentStation > 0 && (i.sameStationType = 0 == e ? "1" : ut.data.isDifferentStation);
                  var a = void 0;
                  if ("TT" === c && 4 == i.seating.flag) {
                    var r = i.seating.sameTrainPlanInfo || [],
                      s = o(r, 2),
                      f = s[0],
                      d = void 0 === f ? {} : f,
                      l = s[1],
                      h = void 0 === l ? {} : l;
                    (a = n({}, i, {
                      trafficNo: h.trainCode,
                      stageNo: i.stageNo + 1,
                      fromStation: h.fromStation,
                      fromStationCode: h.fromStationCode,
                      fromTime: h.fromTime,
                      fromDateTime: h.fromDate + " " + h.fromTime + ":00",
                      fromCity: h.fromCity,
                      fromCityId: h.fromCityId,
                      runTimeSpan: h.runTime,
                      toDateTime: h.toDate + " " + h.toTime + ":00",
                      trainDate: j.format(h.fromDate, "yyyyMMdd")
                    })).seating = n({}, a.seating, {
                      price: h.price
                    }), a.seating.price = h.price, a.seating.seatCode = h.seatCode, a.seating.seats = h.seats, a.seating.seatClassCode = h.seatClassCode, h.seatName && (a.seating.seatName = h.seatName), h.upPrice && (a.seating.upPrice = h.upPrice), h.midPrice && (a.seating.midPrice = h.midPrice), h.downPrice && (a.seating.downPrice = h.downPrice), h.armyManPrice && (a.seating.armyManPrice = h.armyManPrice), void 0 !== h.elderlyPrice && null !== h.elderlyPrice && "" !== h.elderlyPrice && (a.seating.elderlyPrice = h.elderlyPrice), void 0 !== h.elderlyArmyManPrice && null !== h.elderlyArmyManPrice && "" !== h.elderlyArmyManPrice && (a.seating.elderlyArmyManPrice = h.elderlyArmyManPrice), h.chdPrice && (a.seating.chdPrice = h.chdPrice), h.stuPrice && (a.seating.stuPrice = h.stuPrice), h.stuSource && (a.seating.stuSource = h.stuSource), h.chdSource && (a.seating.chdSource = h.chdSource), h.armySource && (a.seating.armySource = h.armySource), X = a.stageNo + 1, i.toStation = a.fromStation, i.toStationCode = a.fromStationCode, i.toTime = d.toTime, i.toDateTime = d.toDate + " " + d.toTime + ":00", i.toCity = a.fromCity, i.toCityId = a.fromCityId, i.runTimeSpan = d.runTime, i.seating.price = d.price, i.seating.seatCode = d.seatCode, i.seating.seats = d.seats, i.seating.seatClassCode = d.seatClassCode, d.seatName && (i.seating.seatName = d.seatName), d.upPrice && (i.seating.upPrice = d.upPrice), d.midPrice && (i.seating.midPrice = d.midPrice), d.downPrice && (i.seating.downPrice = d.downPrice), d.armyManPrice && (i.seating.armyManPrice = d.armyManPrice), void 0 !== d.elderlyPrice && null !== d.elderlyPrice && "" !== d.elderlyPrice && (i.seating.elderlyPrice = d.elderlyPrice), void 0 !== d.elderlyArmyManPrice && null !== d.elderlyArmyManPrice && "" !== d.elderlyArmyManPrice && (i.seating.elderlyArmyManPrice = d.elderlyArmyManPrice), d.chdPrice && (i.seating.chdPrice = d.chdPrice), d.stuPrice && (i.seating.stuPrice = d.stuPrice), d.seatName && (i.seating.upPrice = d.upPrice, i.seating.midPrice = d.midPrice, i.seating.downPrice = d.downPrice), h.seatName && (a.seating.upPrice = h.upPrice, a.seating.midPrice = h.midPrice, a.seating.downPrice = h.downPrice), d.stuSource && (i.seating.stuSource = d.stuSource), d.chdSource && (i.seating.chdSource = d.chdSource), d.armySource && (i.seating.armySource = d.armySource)
                  }
                  if (ut.options.isTcDuomai) {
                    var u = ut.data.tcDuomaiInfo || {},
                      m = u.flag,
                      p = void 0 === m ? "" : m,
                      T = u.buyMoreStep,
                      y = u.buyMoreSegment,
                      C = u.onStationTime,
                      S = u.onStationCode,
                      b = u.onStation,
                      v = u.offStationDateTime,
                      I = u.onStationDateTime,
                      x = u.offStationTime,
                      D = u.offStation,
                      k = u.offStationCode,
                      F = u.cityId,
                      w = u.payMoreMoney;
                    y == e + 1 && (i.seating = n({}, i.seating, {
                      payMoreMoney: w,
                      maxToStation: 3 == p ? i.fromStation : i.toStation,
                      maxToStationCode: 3 == p ? i.fromStationCode : i.toStationCode,
                      maxToCity: 3 == p ? i.fromCity : i.toCity,
                      maxToCityId: 3 == p ? i.fromCityId : i.toCityId,
                      runTimeSpan: 3 == p ? (0, g.intMToHM)((0, g.timeDiff)(I, K[K.length - 1].toDateTime), "ch") : (0, g.intMToHM)((0, g.timeDiff)(K[0].fromDateTime, v), "ch"),
                      flag: p,
                      diffSequence: T,
                      stageNo: y,
                      arrivalEndTime: i.toTime,
                      departureStartTime: i.fromTime
                    }), 3 == p ? (i.fromTime = C, i.fromDateTime = I + ":00", i.fromStation = b, i.fromStationCode = S, i.fromCityId = F) : (i.toTime = x, i.toStation = D, i.toStationCode = k, i.toDateTime = v + ":00", i.toCityId = F))
                  }
                  var N = i.oldFlag;
                  (!J || z) && (N = !1), G.push(n({}, i, {
                    oldFlag: N
                  })), a && (W.multiFlag = 1, W.routeIndex = 1, G.push(n({}, a, {
                    oldFlag: N
                  })))
                })), "FF" == c && 2 == G.length && 2 == _.length && (G[0].policyObjectId = _[0].cabin.policyObjectId, G[1].policyObjectId = _[1].cabin.policyObjectId), Z = {
                  fromCity: G[0].fromCity,
                  fromDateTime: G[0].fromDateTime,
                  fromStation: G[0].fromStation,
                  toCity: G[G.length - 1].toCity,
                  toStation: G[G.length - 1].toStation,
                  trafficInfos: G,
                  transferType: c,
                  tag: P.tag,
                  trafficType: (0, C.getTrafficType)(G),
                  tdName: w && w.productName || "",
                  crossrequestid: u.crossrequestid,
                  itemId: u.itemId,
                  planId: u.planId,
                  requestid: u.requestid,
                  fromPosition: u.fromPosition,
                  tempSerialId: L,
                  threeTrain12306: b,
                  showFFTotalPrice: "FF" === c ? !!P.showTotalPrice : null,
                  tfSeatingActivity: "TF" === c || "FT" === c ? {
                    tag: P.tag,
                    remark: P.remark
                  } : null,
                  tcDuomaiInfo: this.data.tcDuomaiInfo,
                  isT_TG: w && w.isGrab,
                  isHxYuYue: G.some((function(t) {
                    return t.isYuYue
                  }))
                }, Z.isHxYuYue, "TT" === c || "TTT" === c ? (Z.totalPrice = P.totalPrice, Z.dtotalPrice = P.dtotalPrice, Z._originSeatData = H, W.bookType = N, W.channelCode = w && w.identificationCode || "") : c.indexOf("F") > -1 ? (Z.minPriceFlightProduct = A, Z.totalPrice = P.totalTicketPrice, Z.numberOfTickets = P.numberOfTickets, W.tempSerialId = L, Z.productGroupType = P.productGroupType || 1, Z.limitTags = P.limitTags || []) : c.indexOf("B") > -1 ? (Z.dtotalPrice = P.dtotalPrice, Z.totalPrice = P.totalPrice, Z.totalTicketPrice = P.totalTicketPrice) : ["TI", "IT"].includes(c) && (Z.totalPrice = P.totalTicketPrice, Z.iflightSeatProduct = P.product || {}, W.tempSerialId = L, Z.productGroupType = P.productGroupType || 1), W.segmentType = (0, C.getSegmentType)(K, Y.seating), W.from = "book15", $ = "", this.data.storeKeyCheckSwitch && ($ = R.md5((new Date).getTime()), W.storeKey = $), tt = B.jsonToQueryString(W), et = B.shortObj(P, "shelfDetails.0.productCategories.0.products", []), it = "", at = B.shortObj(_, "0.cabin.pin", []), "FF" == this.data.transferType && et.length && (rt = et[0] || {}, ot = rt.extendInfo, et[0].configTextList = ot.configTextList, it = et[0].orderForm, et[0].shelfCode = B.shortObj(P, "shelfDetails.0.shelfCode", "")), nt = {}, st = [], "FF" == this.data.transferType && ((nt = this.setFFPoint("getVal", P) || {}).quickFilterList = (u.quickFilterList || "").split(","), P.channelShelf && P.channelShelf.length && (st = P.channelShelf, et.push.apply(et, a(P.channelShelf))), nt.isFromErrorCodePop = this.options.hbsqErrorCode || ""), ct = null, "FT" === this.data.transferType || "TF" === this.data.transferType ? _[0].cabin.cashBackCode ? (ct = {
                  passengerTips: "仅限使用身份证预订的成人可享受返现",
                  amount: _[0].cabin.cashBackAmount,
                  name: (P.cashBackByAirActivity || {}).cashBackTag || "",
                  type: "ACT004",
                  code: _[0].cabin.cashBackCode,
                  description: (P.cashBackByAirActivity || {}).cashBackDescription || "",
                  values: "",
                  passengerNum: 0,
                  blockTrainCoupon: this.giveBk2Config && "A" == this.giveBk2Config.blockTrainCoupon,
                  blockMileage: (q || []).indexOf("MILEAGE") > -1,
                  blockCoupon: (q || []).indexOf("COUPON") > -1
                }, m.trainStore.clearStore("BOOK15_FTPRODUCTS"), m.trainStore.clearStore("BOOK15_FTPRODUCTS_REQUEST")) : (m.trainStore.setStore("BOOK15_FTPRODUCTS", this.data.flightProducts[P.index - 1] || []), m.trainStore.setStore("BOOK15_FTPRODUCTS_REQUEST", P.productsRequest)) : (m.trainStore.clearStore("BOOK15_FTPRODUCTS"), m.trainStore.clearStore("BOOK15_FTPRODUCTS_REQUEST")), this.trackOriginData(Z, P), ft = this.isLaosTrain, dt = (_ || []).reduce((function(t, e) {
                  return t + Number(B.shortObj(e, "cabin.marketingSubsidyInfo.subsidyAmount", 0))
                }), 0) || 0, "FF" === c && _ && 2 == _.length && P.ffDeductInfo && P.ffDeductInfo.deduction && P.ffDeductInfo.deductCode && (P.ffDeductInfo.deduction = _.reduce((function(t, e) {
                  return t + Number(B.shortObj(e, "extend.cabinInfo.dda", 0))
                }), 0), Z && Z.trafficInfos && 2 == Z.trafficInfos.length && _.forEach((function(t) {
                  var e = Number(B.shortObj(t, "extend.cabinInfo.dda", 0));
                  (e > 0 && Z.trafficInfos[t.routeNo - 1].seating || {}).deductInfo && ((Z.trafficInfos[t.routeNo - 1].seating || {}).deductInfo.deduction = e)
                }))), "FT" !== c && "TF" !== c || !_ || 1 != _.length || Z.trafficInfos.forEach((function(t) {
                  "F" === t.routeType && t.seating && t.seating.deductInfo && t.seating.deductInfo.deduction && (t.seating.deductInfo.deduction = _.reduce((function(t, e) {
                    return t + Number(B.shortObj(e, "extend.cabinInfo.dda", 0))
                  }), 0))
                })), lt = "FF" == c ? et : J && x || V && D || !w ? [] : [w], w && w.addXgShelf && (lt.push(w.addXgShelf), delete w.addXgShelf), p.default.set("book1_5", {
                  planInfo: Z,
                  allAddValue: lt,
                  combinationSeats: d,
                  isNightOrder: "FF" != c && !f,
                  tempInfos: _,
                  packageYxPrice: P.discount,
                  smartFlightReducePrice: dt,
                  packageOrderForm: it,
                  packageSalePrice: P.packageSalePrice,
                  packageName: P.productName,
                  saleModel: P.saleModel,
                  trueUnionFlightFlag: P.trueUnionFlightFlag,
                  restMin: O,
                  packageProduct: at,
                  isSaleBabyTicket: E,
                  pVal: nt,
                  choosedFFShelf: st,
                  isCloseTogetherChild: y,
                  packageProductType: P.productType,
                  enjoyList: this.data.enjoyList || [],
                  itemEnjoyList: P.enjoyList || [],
                  studentAuthType: M,
                  isZhongLaoTrain: ft,
                  tfCashBackInfo: ct,
                  fromPassengerType: this.data.fromPassengerType,
                  childTicketPrice: P.childTicketPrice,
                  infantTicketPrice: P.infantTicketPrice,
                  ancillaryActivities: P.ancillaryActivities || [],
                  childBabyCount: S,
                  avgTicketPrice: P.avgTicketPrice,
                  threeSameTrain: this.data.threeSameTrain,
                  ruleCode: [P.firstSeat.fareRule && P.firstSeat.fareRule.ruleCode || "00000", P.secondSeat.fareRule && P.secondSeat.fareRule.ruleCode || "00000"],
                  huixingSceneChange: v,
                  fourthTrainAB: this.data.fourthTrainAB,
                  forderid: u.forderid,
                  isDifferentStation: this.data.isDifferentStation,
                  flightProductSystem: this.data.flightProductSystem,
                  relateRecallInfoList: this.options.relateRecallInfoList || "[]",
                  seatTagInfo: P.seatInfo || [],
                  TIData: I,
                  reduceAmountText: P.reduceAmountText,
                  ffDeductInfo: P.ffDeductInfo,
                  preferentialItems: P.preferentialItems || [],
                  showDiscountStreng: P.showDiscountStreng || !1,
                  storeKey: $,
                  noBianjieEntranceTTVal: ["TT", "TTT"].includes(c) ? this.data.noBianjieEntrance : "Z",
                  noBianjieEntranceYejianAB: this.data.noBianjieEntranceYejianAB,
                  workTimeMsg: this.data.workTimeMsg
                }), U ? wx.redirectTo({
                  url: T.default.hxMinPath + "/book2/book2" + tt
                }) : wx.navigateTo({
                  url: T.default.hxMinPath + "/book2/book2" + tt
                }), (ht = getApp().globalData["hxwx-new-pageDetail"]) && (ht.seatInfo = [P.firstSeat, P.secondSeat]), Y && Y.seating && this.trackByOrderClick(Y.seating);
              case 51:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, i) {
          return e.apply(this, arguments)
        }
      }(), L.handleRefresh = function() {
        wx.showLoading({
          title: "加载中",
          mask: !0
        });
        var t = this.data.options;
        this.initOnLoad(t), this.handleLoginBack()
      }, L.queryErrorTrackEvent = function(t) {
        var e = t || {},
          i = e.code,
          a = e.data,
          r = {
            trafficType: this.data.transferType,
            traceId: T.default.traceId,
            code: i,
            errorMsg: (a || {}).errMsg || "",
            planCode: this.options.planCode || "",
            refid: this.options.refid || this.options.refId || "",
            fromFlightFlag: this.options.isFromFlight || ""
          };
        B.pushEvent("hxwx-new-query-error-show", r)
      }, L.onLoadTrackEvent = function() {
        var t = this.data,
          e = t.options,
          i = t.combinationSeats,
          a = void 0 === i ? [] : i,
          r = this.data.trafficInfos || [];
        if (r.length) {
          r.length < 2 && r.push({});
          var o = 0,
            s = !1;
          ("2" == e.ts1SaleFlag || "3" == e.ts1SaleFlag) && (o += 1), ("2" == e.ts2SaleFlag || "3" == e.ts2SaleFlag) && (o += 1), o > 0 && (s = !0, 1 == o && (s = 2)), this.isSaleForPoint = s;
          var c = e.ts1 && JSON.parse(e.ts1) || [],
            f = e.ts2 && JSON.parse(e.ts2) || [],
            d = e.ts3 && JSON.parse(e.ts3) || [],
            l = [];
          c.length && f.length && ("TT" == this.data.transferType || "TTT" == this.data.transferType) && (l = "TT" == this.data.transferType ? [c[6], f[6]] : [c[6], f[6], d[6]]);
          var h = {
            trafficType: "TTT" == this.data.transferType ? "TTT" : r[0].trafficNo == r[1].trafficNo ? "T_T" : this.data.transferType,
            fromCity: r[0].fromCity,
            toCity: r[1].toCity,
            fromDate: (r[0].fromDateTime || "").split(" ")[0],
            refId: this.data.refId,
            planCode: this.data.planCode,
            isSale: s,
            outrefId: this.data.outRefid,
            internationalTraffic: this.data.isLaosTrain,
            pt: e.pt || "",
            quickFilterList: (e.quickFilterList || "").split(","),
            subType: e.subType || "",
            recommendSeat: l.length ? l.join("+") : "",
            isFromErrorCodePop: e.hbsqErrorCode,
            ticketPrice: (a[0] || {}).totalPrice,
            inrefid: e.inrefid || "",
            B1youhuiTag: getApp().globalData._hxBk1MaxDiscountAmount ? "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元" : null
          };
          if (this.data.tcDuomaiInfo.buyMoreCity && (h.buyMoreCity = this.data.tcDuomaiInfo.buyMoreCity, h.sameTraffic = !0, h.trafficType = 1 == this.data.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), "2" === e.isFromFlight) {
            var u = this.data,
              m = u.childBabyCount,
              p = u.combinationSeats.filter((function(t) {
                return t.marketingSubsidy && t.marketingSubsidy.amount > 0
              })) || [],
              T = p.length ? p[0].marketingSubsidy : {},
              y = T.strategyId,
              C = T.ruleUniquecode;
            h.kktraceid = e.kktraceid || "", h.position = e.position || "", h.label = e.label || "", h.flightNumber = e.flightNumber || "", h.flightMinPrice = e.flightMinPrice || "", h.trafficNo1 = r[0].trafficNo || "", h.trafficNo2 = r[1].trafficNo || "", h.fromStationCode1 = r[0].fromStationCode || "", h.toStationCode1 = r[0].toStationCode || "", h.fromStationCode2 = r[1].fromStationCode || "", h.toStationCode2 = r[1].toStationCode || "", h.fromDateTime1 = r[0].fromDateTime || "", h.toDateTime1 = r[0].toDateTime || "", h.fromDateTime2 = r[1].fromDateTime || "", h.toDateTime2 = r[1].toDateTime || "", h.marketingSubsidy = p.length ? "Y" : "N", h.strategyId = y || "", h.ruleUniquecode = C || "", Object.assign(h, n({}, m))
          }
          if (getApp().globalData["hxwx-new-pageDetail"] = Object.assign(h, {
              trafficType: e.transferType,
              middleCity: r[1].fromCity,
              sameTraffic: r[0].sameTrain
            }), r[0].sameTrain) {
            var S = 2 === r.length ? "same_train" : "three_same_train";
            this.data.tcDuomaiInfo.buyMoreCity && (1 == this.data.tcDuomaiInfo.buyMoreSegment ? S = "buymore_" + S : S += "_buymore"), h.category = S
          }
          B.pushEvent("hxwx-new-zxxz-show", h), (0, g.pushHxEv)("hxwx-new-book1-5", JSON.stringify(e), getApp().globalData["hxwx-new-pageDetail"])
        } else(0, g.pushHxEv)("hxwx-new-book1-5", JSON.stringify(e), getApp().globalData["hxwx-new-pageDetail"])
      }, L.setFFPoint = function(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          i = function(t, e) {
            var i = t % 60,
              a = {
                en: {
                  h: "h",
                  m: "m"
                },
                ch: {
                  h: "时",
                  m: "分"
                }
              } [e || "en"];
            return i > 0 ? (t - i) / 60 == 0 ? i + a.m : (t - i) / 60 + a.h + i + a.m : 0 == i ? t / 60 + a.h : void 0
          },
          a = function(t, e) {
            if (t && e) {
              return parseInt((j.parseDate(e).getTime() - j.parseDate(t).getTime()) / 6e4)
            }
          },
          r = this.data,
          o = r.trafficInfos,
          s = r.refId,
          c = r.planCode,
          f = r.transferType;
        if (o && o.length) {
          var d = "",
            l = "",
            h = "";
          d = o[0].toCityCode == o[1].fromCityCode ? o[0].toCityCode : o[0].toCityCode + "-" + o[1].fromCityCode, l = o[0].trafficNo == o[1].trafficNo ? o[0].trafficNo : o[0].trafficNo + "," + o[1].trafficNo, h = i(a(o[0].toDateTime, o[1].fromDateTime), "ch");
          var u = o[1].toDateTime.split(" ")[0],
            m = o[0].fromCityCode + "-" + d + "-" + o[1].toCityCode;
          if ("getVal" == t) {
            var p = B.shortObj(e, "shelfDetails.0.productCategories.0.products.0", {}),
              T = p ? p.skuCode + "-" + p.salePrice : "",
              g = p ? p.shelfCode : "",
              y = 1 == e.productGroupType ? "经济舱" : "公务/头等舱",
              C = {
                cabin: y,
                airline: m,
                toDate: u,
                transferTime: h,
                flightNo: l,
                selectedProduct15: T,
                shelfCodes: g
              };
            return C
          }
          var S = n({
            trafficType: o[0].trafficNo == o[1].trafficNo ? "T_T" : f,
            fromCity: o[0].fromCity,
            toCity: o[1].toCity,
            fromDate: o[0].fromDateTime.split(" ")[0],
            refId: s || "",
            planCode: c || "",
            airline: m,
            toDate: u,
            flightNo: l,
            transferTime: h
          }, e);
          B.pushEvent(t, S)
        }
      }, L.getMarketData = function(t) {
        var e = this,
          i = this.data.combinationSeats,
          a = this.data.trafficInfos,
          r = "FT" === this.data.transferType,
          o = 1,
          n = 0;
        r && (o = 0, n = 1);
        var s = !!O.globalData.hxFlightSpeFieldHide,
          c = a[o] || {},
          f = a[n],
          l = c.isCodeShareFlight ? c.operateFlight.airlineCode : c.airlineCode,
          h = j.format(c.fromDateTime, "yyyyMMddHHmm"),
          u = j.format(c.toDateTime, "yyyyMMddHHmm"),
          m = new Map,
          p = i.map((function(t, e) {
            t.productsRequest = null;
            var i = r ? t.firstSeat : t.secondSeat,
              a = (0, g.uuid)();
            return m.set(a, e), {
              id: a,
              cabinClass: i.cabinClass ? [i.cabinClass] : [],
              fare: i.price || "",
              flightNo: c.trafficNo ? [c.trafficNo] : [],
              reimbursement: i.mailType,
              cabinCode: i.cabinCode || "",
              cabin: i.cabinCode ? [i.cabinCode] : "",
              airlineType: 1,
              refundFee: i.lowestRefundPrice || "",
              snapshotTag: i.tag,
              tags: t.fareRuleId ? [t.fareRuleId] : [],
              suppliers: t.merchantId ? [t.merchantId] : [],
              policyType: t.policyType || "",
              productPin: t.productType ? [t.productType] : []
            }
          })),
          T = {
            channel: "852",
            source: 1,
            unionId: B.getStorage("tongcheng.unionid") || "",
            openId: B.getStorage("tongcheng.openid") || "",
            memberId: B.getStorage("tongcheng.memberid") || "",
            pageId: "BOOK_1_5",
            invoker: "BOOK1_5",
            tools: ["mz"],
            traceId: this.data.itemId,
            flightTrainType: 1,
            flightTrainFlag: !1,
            trainTicket: {
              departureDate: j.format(f.trainDate, "yyyy-MM-DD"),
              trainNumber: f.trafficNo,
              startTime: f.fromDateTime,
              startStation: f.fromStationCode,
              endStation: f.toStationCode,
              endTime: f.toDateTime,
              seat: this.selectedSeatCode
            },
            flight: {
              carrier: [c.airlineCode],
              operateCarrier: [l],
              departureCityCode: c.fromCityCode,
              arriveCityCode: c.toCityCode,
              departureDate: h,
              arriveDate: u,
              airlineType: "1",
              departure: c.fromStationCode,
              arrival: c.toStationCode,
              products: p
            },
            isTagSwitch: s
          };
        (0, d.getTFActivityList)(T).then((function(i) {
          if ((0, g.checkIsSuccess)(i)) {
            var a = i.data && i.data.promotions,
              r = e.data.combinationSeats,
              o = [];
            if (o.length = p.length, !Array.isArray(a)) return;
            a.forEach((function(t) {
              var e = m.get(t.id);
              r[e].productsRequest || (r[e].productsRequest = [p[e]]), t.goodsInfos && t.goodsInfos.map((function(t) {
                t.contentText = t.newGoodsDesc && t.newGoodsDesc.replace(/\<\/?p([^>]*)\>/g, "") || t.goodsDesc && t.goodsDesc.replace(/\<\/?p([^>]*)\>/g, "")
              })), o[e] && o[e].length || (o[e] = []), o[e].push(t)
            })), o = o.map((function(t) {
              return (t || []).sort((function(t, e) {
                return e.speciallyDisplayType - t.speciallyDisplayType
              }))
            })), t ? e.setData({
              flightProducts: o,
              combinationSeats: r
            }) : e.setData({
              flightProducts: o
            })
          }
        }))
      }, L.seatingSelected = function(t) {
        var e = t.detail.seatClassIndex,
          i = this.data,
          a = i.trafficInfos,
          r = void 0 === a ? [] : a,
          o = 0;
        "FT" === i.transferType && (o = 1);
        var n = (r[o] || {}).seatList,
          s = void 0 === n ? [] : n;
        s[e] && (this.selectedSeatCode = (s[e] || {}).seatClassCode), this.getMarketData()
      }, L.loadProductAb = r(t().mark((function e() {
        var i, a, r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = {
                keys: ["PinProductTypeConfig"]
              }, t.next = 3, (0, d.getConfiguration)(i);
            case 3:
              a = t.sent, (0, g.checkIsSuccess)(a) && (r = B.shortObj(a, "data.iTrainConfig.PinProductTypeConfig", []), this.setData({
                productTypeConfigList: r
              }));
            case 5:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.trackOriginData = function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        B.pushEvent("hxwx-new-book15-selectednew", {
          planInfo: {
            fromCity: t.fromCity,
            fromDateTime: t.fromDateTime,
            fromStation: t.fromStation,
            totalPrice: t.totalPrice,
            planId: t.planId,
            tdName: t.tdName,
            toCity: t.toCity,
            toStation: t.toStation,
            trafficType: t.trafficType,
            trafficInfos: (t.trafficInfos || []).map((function(t) {
              return {
                fromCity: t.fromCity,
                fromCityCode: t.fromCityCode,
                fromCityId: t.fromCityId,
                fromDateTime: t.fromDateTime,
                fromStation: t.fromStation,
                fromStationCode: t.fromStationCode,
                fromTime: t.fromTime,
                pullInByIdCard: t.pullInByIdCard,
                routeType: t.routeType,
                runTimeSpan: t.runTimeSpan,
                toCity: t.toCity,
                toCityCode: t.toCityCode,
                toCityId: t.toCityId,
                toDateTime: t.toDateTime,
                toStation: t.toStation,
                toStationCode: t.toStationCode,
                toTime: t.toTime,
                trafficNo: t.trafficNo,
                trainClass: t.trainClass,
                trainCode: t.trainCode,
                trainDate: t.trainDate
              }
            }))
          },
          seating: {
            firstSeat: e.firstSeat,
            secondSeat: e.secondSeat,
            thirdSeat: e.thirdSeat,
            totalPrice: e.totalPrice,
            trueUnionFlightFlag: e.trueUnionFlightFlag
          }
        })
      }, L.getTFActivityCode = r(t().mark((function e() {
        var i, a, r, o, n = this;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = {
                key: "TFPlanCode"
              }, t.next = 3, (0, l.getCommonConfig)(i);
            case 3:
              if (a = t.sent, !(0, g.checkIsSuccess)(a)) {
                t.next = 16;
                break
              }
              if (!(r = a.data.TFPlanCode || {}).isOpen) {
                t.next = 10;
                break
              }
              return t.abrupt("return", !0);
            case 10:
              if (!r.planCode || !this.data.planCode) {
                t.next = 13;
                break
              }
              return o = r.planCode.find((function(t) {
                return t == n.data.planCode
              })), t.abrupt("return", !!o);
            case 13:
            case 16:
              return t.abrupt("return", !1);
            case 17:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.loadTTSeat = function(t) {
        this.setData({
          ttSeatLoad: t.detail.load
        })
      }, L.handleBackFromVitamin = function() {
        var e = r(t().mark((function e(i, a) {
          var r, o, n, c, f, d, h, u, m, T, g, y, C, S, b, v, I, x;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (r = p.default.get("hxH5Data") || {}, o = r.orderInfo, n = r.from, p.default.remove("hxH5Data"), o && n) {
                  t.next = 4;
                  break
                }
                return t.abrupt("return");
              case 4:
                if (f = (c = o || {}).transferType, d = c.refId, h = c.airlineType, u = c.tag, m = c.secTag, T = c.item, !(["FF", "FT", "TF"].indexOf(f) < 0)) {
                  t.next = 7;
                  break
                }
                return t.abrupt("return");
              case 7:
                if (wx.showLoading(), L.options = i, a.setData({
                    options: i
                  }), g = void 0, "FF" !== f) {
                  t.next = 16;
                  break
                }
                return t.next = 14, (0, l.createTempOrderBook)({
                  pid: "852",
                  client: "train.smarttravel",
                  channel: 852,
                  airlineType: h,
                  tag: u,
                  secTag: m,
                  _hxFChannel: "F",
                  refId: d || ""
                });
              case 14:
                (y = t.sent) && 200 === y.code && y.data && y.data.data && y.data.data.serialId && (C = y.data.data || {}, g = {
                  tempSerialId: C.serialId,
                  tempInfos: C.tempInfos,
                  seating: T,
                  studentAuthType: C.studentAuthType
                });
              case 16:
                if ("FT" !== f && "TF" !== f) {
                  t.next = 22;
                  break
                }
                return S = T.firstSeat.tag || T.secondSeat.tag || "", t.next = 20, (0, l.createTempOrderBook)({
                  pid: "852",
                  client: "train.smarttravel",
                  channel: 852,
                  airlineType: 1,
                  tag: S,
                  _hxFChannel: "F",
                  refId: d || ""
                });
              case 20:
                (b = t.sent) && 200 === b.code && b.data && b.data.data && b.data.data.serialId && (v = b.data.data || {}, I = T.firstSeat.isSaleBabyTicket || T.secondSeat.isSaleBabyTicket, g = {
                  tempSerialId: v.serialId,
                  seating: T,
                  minPriceFlightProduct: L.data.minPriceFlightProduct,
                  tempInfos: v.tempInfos,
                  restMin: T.restMin,
                  isSaleBabyTicket: I
                });
              case 22:
                if (wx.hideLoading(), g) {
                  t.next = 25;
                  break
                }
                return t.abrupt("return");
              case 25:
                return x = g, a.handleNextStep({
                  detail: x
                }), t.abrupt("return", !0);
              case 28:
              case "end":
                return t.stop()
            }
          }), e, s)
        })));
        return function(t, i) {
          return e.apply(this, arguments)
        }
      }(), L.getLaosStations = r(t().mark((function e() {
        var i;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, new Promise((function(t) {
                return f.default.getLAOSTrainStations(t)
              }));
            case 2:
              i = t.sent, this.setData({
                laosStations: i
              });
            case 4:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.checkCrossBorderStation = function(t) {
        if (t && t.length) {
          var e = t.some((function(t) {
            return t.internationalTraffic
          }));
          this.setData({
            isLaosTrain: e
          })
        }
      }, L.userAccountCodeCheck = r(t().mark((function e() {
        var i;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (i = u.default.getTrainUser() && u.default.getTrainUser().accountName || "") {
                t.next = 3;
                break
              }
              return t.abrupt("return", !1);
            case 3:
              return t.next = 5, (0, l.userAccountCodeCheck)({
                accountName: i
              }).then((function(t) {
                return ((t || {}).data || {}).status || !1
              }));
            case 5:
              return t.abrupt("return", t.sent);
            case 6:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.changeTansferInfoTab = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).type;
        this.setData({
          transferInfoAnchor: e,
          transferInfoAnchorCss: e + "_active"
        })
      }, L.showMoreEnjoyTips = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).index,
          i = this.data.enJoyModalList || [];
        i[e] && (i[e].collapsed = !1, this.setData({
          enJoyModalList: i
        }))
      }, L.flightChangeFreeRefund = function(t) {
        var e = t.detail.hasFlightChangeFreeRefund,
          i = this.data,
          a = i.enjoyList,
          r = i.kkhbmftg;
        (a = a || []).find((function(t) {
          return "TRANS_NO_WARRY" == t.serviceType
        })) && (e = !1), r || (e = !1), this.setData({
          hasFlightChangeFreeRefund: e
        })
      }, L.setHXTimeNotFitFunc = function() {
        var t = this.data,
          e = t.spanTime,
          i = t.transferType,
          a = t.trafficInfos,
          r = t.hxTransferTime;
        if (a && a.length) {
          var o = a[0].sameTrain;
          "TT" == i && !o && r && r > e && this.showHXTimeNotFitFunc()
        }
      }, L.showHXTimeNotFitFunc = function(t) {
        var e = this.selectComponent("#notFitWxModal");
        B.pushEvent("hxwx-new-lby-hcts-show"), e && e.show({
          type: "A",
          title: "换乘提示",
          isSlot: !0,
          button: [{
            text: "我知道了",
            style: "font-weight: bold",
            fn: function() {}
          }]
        })
      }, L.getHxTransTime = r(t().mark((function e() {
        var i, a;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, l.getCommonConfig)({
                key: "HxTransferTimeConfig"
              });
            case 2:
              i = t.sent, (a = B.shortObj(i, "data.HxTransferTimeConfig", 0)) && 0 !== a || (a = null), this.setData({
                hxTransferTime: a
              });
            case 6:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.checkTrafficInfos = function(t, e) {
        var i = this;
        return !(!t || !t.length) || void B.showToast("来晚啦，该车次方案已变更，为您推荐其它方案～", "none", "2004" === e ? 1e3 : 2500, (function() {
          i.backList()
        }))
      }, L.getTICombinSeat = function() {
        var t = this,
          e = this.data.TIData,
          i = e.flightId,
          a = e.trainId,
          r = e.schemeType,
          o = e.requestId,
          n = e.adtNum,
          s = e.chdNum,
          c = e.infNum,
          f = e.basicProductCode,
          l = e.iFlightScene,
          h = e.iFlightRefId,
          u = {
            trainId: a,
            flightId: i,
            schemeType: r,
            requestId: o,
            passengers: [{
              type: 1,
              count: n
            }, {
              type: 2,
              count: s
            }, {
              type: 5,
              count: c
            }],
            requestTime: (new Date).getTime(),
            source: 852,
            refId: h
          };
        "iflight_mix" === l && f && (u.basicProductCode = f), (0, d.getTICombinSeat)(u).then((function(e) {
          wx.hideLoading();
          var i = [];
          if (200 == e.code && e && e.data) {
            var a = e.data.detail || {},
              r = [];
            a.trafficInfos && a.trafficInfos.length ? (r = a.combinationSeats, a.trafficInfos[0].transferTimeCosts = a.transferTimeCosts || 0) : t.checkTrafficInfos(a.trafficInfos, e.code), r && r.length && (i = r.filter((function(t) {
              return !(!t.trainSeat || !r[0].trainSeat) && t.trainSeat.classCode === r[0].trainSeat.classCode
            }))), t.setData({
              isTtTrafficLoaded: !0,
              combinationSeats: i,
              trafficInfos: a.trafficInfos
            }), t.getNoticeData(t.options), t.getTISubData(r)
          } else if (!t.dealTimeOut) {
            B.showToast("来晚啦，该车次方案已变更，为您推荐其它方案～", "none", 2500, (function() {
              t.dealTimeOut || (t.dealTimeOut = !0, t.backList())
            }))
          }
        }))
      }, L.getTISubData = function() {
        var e = r(t().mark((function e(i) {
          var a, r, o, s, c, f, l, h, u, m, p, T, g, y, C, S, b, v, I, x;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (a = this.data || {}, r = a.trafficInfos, o = void 0 === r ? [] : r, i && i.length && o && o.length) {
                  t.next = 3;
                  break
                }
                return t.abrupt("return");
              case 3:
                return s = o.find((function(t) {
                  return "T" === t.routeType
                })), c = o.find((function(t) {
                  return "I" === t.routeType
                })), f = this.data.TIData, l = f.requestId, h = f.iFlightRefId, u = i.map((function(t) {
                  var e = (t.flightSeat || {}).product || {};
                  return {
                    detailKey: e.detailKey,
                    resourceId: e.resourceId,
                    productId: e.id
                  }
                })), m = {
                  trainNo: s.trainCode,
                  trainCode: s.trainNo
                }, s = n({}, s, m), p = {
                  trainSegment: s,
                  flightSegment: c,
                  requestTime: (new Date).getTime(),
                  requestId: l,
                  productInfos: u,
                  source: 852,
                  refId: h
                }, T = [], t.next = 13, (0, d.getTICombinSeatSubData)(p);
              case 13:
                (g = t.sent) && 200 == g.code && g.data && g.data.subInfo && (y = g.data.subInfo, S = (C = y || {}).productSubInfos, b = C.transferServices, v = "TI" === this.data.transferType, S && S.length && (I = i.map((function(t) {
                  var e = v ? t.secondSeat : t.firstSeat;
                  if (e && e.product) {
                    var i = S.find((function(t) {
                        return t.detailKey === e.product.detailKey
                      })) || {},
                      a = i.labels || {},
                      r = t.labels || [];
                    r = [].concat([], a, r);
                    var o = n({}, e.product, i);
                    o.labels = r, t.product = e.product = o
                  }
                  return t
                })), x = (b || []).map((function(t) {
                  return t.type = "enjoy", t
                })), I && I.length && (T = I.filter((function(t) {
                  return !(!t.trainSeat || !I[0].trainSeat) && t.trainSeat.classCode === I[0].trainSeat.classCode
                }))), this.setData({
                  selfChooseCombinationSeats: I,
                  combinationSeats: T.slice(0, 4),
                  enjoyList: x
                }), this.data.TIData && "iflight_mix" === this.data.TIData.iFlightScene && this.trackBySeatsLoaded()));
              case 15:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), L.getLogoVersion = r(t().mark((function e() {
        var i, a, r, o;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = ["logoVersion"], t.next = 3, (0, l.getCommonConfig)({
                key: i
              });
            case 3:
              if (t.t0 = t.sent, t.t0) {
                t.next = 6;
                break
              }
              t.t0 = {};
            case 6:
              a = t.t0, r = a && a.data || {}, o = r.logoVersion || "", this.setData({
                logoV: o
              });
            case 10:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.onTransferInfoScroll = r(t().mark((function e() {
        var i = this;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!this.infoTabObserver) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              try {
                this.infoTabObserver = this.createIntersectionObserver(), this.infoTabObserver && this.infoTabObserver.relativeTo("#info-czw", {
                  bottom: 1
                }).observe("#tansfer-info-tips-new", (function(t) {
                  ((t || {}).intersectionRatio || 0) > 0 && i.setData({
                    transferInfoAnchorCss: "tansfer-info-tips-new_active"
                  })
                })), this.infoTab2Observer = this.createIntersectionObserver(), this.infoTab2Observer && this.infoTab2Observer.relativeTo("#info-czw", {
                  bottom: 1
                }).observe("#tansfer-info-enjoy-new", (function(t) {
                  ((t || {}).intersectionRatio || 0) > 0 && i.setData({
                    transferInfoAnchorCss: "tansfer-info-enjoy-new_active"
                  })
                }))
              } catch (t) {
                console.log(t)
              }
            case 3:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), L.checkOptions = function(t) {
        t && Object.keys(t).forEach((function(e) {
          var i = t[e];
          if ("string" == typeof i && i) try {
            var a = decodeURIComponent(i);
            t[e] = a
          } catch (t) {
            console.warn("参数 " + e + " 解码失败:", t)
          }
        }))
      }, L.onShowNightAlert = function() {
        var t = this.data.trafficInfos || [],
          e = this.data.workTimeMsg || {},
          i = (t[0] || {}).fromTime,
          a = e.restTime || "",
          r = e.beginSellTime || "";
        this.setData({
          showNightAlert: !0,
          nightAlertData: {
            fromDateTime: i,
            restTime: a.replace(/\-/g, "~"),
            beginSellTime: r || ""
          }
        })
      }, L.showTtTransportInfoPop = function(t) {
        var e = (t.detail || {}).fs;
        this.setData({
          transportPopInfo: e
        });
        var i = this.selectComponent("#sameTrainGuidance");
        i && i.setConfig({
          closeTouch: !0,
          closeStyle: "left: 12rpx; bottom: 12rpx;",
          boxStyle: "overflow: inherit; z-index: 121;background-color: #EFF1F4;",
          zIndex: 110,
          buttons: [{
            txt: "知道了"
          }]
        }).show()
      }, L.stopOverClickFun = function(t) {
        var e = (t.detail || {}).train;
        e && this.selectComponent("#stopOver") && this.selectComponent("#stopOver").open(e)
      }, L
    }
    return function(t, i) {
      if ("function" != typeof i && null !== i) throw new TypeError("Super expression must either be null or a function, not " + e(i));
      t.prototype = Object.create(i && i.prototype, {
        constructor: {
          value: t,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), i && (Object.setPrototypeOf ? Object.setPrototypeOf(t, i) : t.__proto__ = i)
    }(_, L.BasePage), s(_, [{
      key: "onLoad",
      value: function() {
        var e = r(t().mark((function e(i) {
          var a, r, o;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (!i.scene || i.transferType) {
                  t.next = 5;
                  break
                }
                return t.next = 3, this.getCodeOptions(i);
              case 3:
                "share" === (a = t.sent).from && (i = a);
              case 5:
                return this.checkOptions(i), this.createSessionId(), r = {
                  channelCode: "",
                  segmentType: this.getSegmentType(i)
                }, M.page(B.getCurrPageUrl() + B.jsonToQueryString(i), 2049, B.getPrevPageUrl(), "", "", "", "", i.refid || "", "", "", "", "", JSON.stringify(r)), i.isLogin = this.isLogin() ? 1 : 0, B.pushEvent("hxwx-new-book1-5-show", JSON.stringify(i)), B.removeStorage("seatingTTandTBIndex"), O.globalData.hx_trafficInfos_data = null, O.globalData.hxFFResearchBtn, O.globalData.hxFlightSpeFieldHide = null, m.trainStore.clearStore("BOOK15_FTPRODUCTS"), m.trainStore.clearStore("BOOK15_FTPRODUCTS_REQUEST"), B.removeStorage("hx_detail_12306channel_verify_data"), getApp().globalData._hxGoToVerify = void 0, o = B.findMuchPageUrlAt(["/preload/list/list"]), B.findMuchPageUrlAt(["/newbus/src/pages/book1/book1"]) > -1 && this.setData({
                  outRefid: (i || {}).outRefid || ""
                }), o > -1 && (this.prePage = getCurrentPages()[o], this.setData({
                  outRefid: ((this.prePage || {}).options || {}).wxrefid || ((this.prePage || {}).options || {}).outRefid || ""
                })), !i.tfTransferVip || "TF" !== i.transferType && "FT" !== i.transferType || this.setData({
                  tfTransferVip: !0
                }), T.default.buildTraceId(), t.next = 27, this.getAllAbAndSwitch(i.transferType);
              case 27:
                this.initOnLoad(i, "onload"), B.removeStorage("_flight_passenger_book2PassengerRule"), B.removeStorage("_flight_passenger_originalPassengers"), B.removeStorage("_flight_passenger_domesticbook2Passengers"), this.getLogoVersion();
              case 32:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }()
    }, {
      key: "onShow",
      value: function() {
        var e = r(t().mark((function e() {
          var i;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (this.handleBackFromVitamin(this.options, this), this.unifiedVerifySuccessCallBack(), !O.globalData || 2 != O.globalData.hxFFResearchBtn) {
                  t.next = 6;
                  break
                }
                return O.globalData.hxFFResearchBtn = null, this.handleRefresh(), t.abrupt("return");
              case 6:
                if ("TT" !== this.data.transferType && "TTT" !== this.data.transferType || this.isgetTTCombinSeat2 || (this.getTTCombinSeat2(), this.isgetTTCombinSeat2 = !1), "TT" !== this.options.transferType && "TTT" !== this.options.transferType) {
                  t.next = 12;
                  break
                }
                return t.next = 10, this.userAccountCodeCheck();
              case 10:
                i = t.sent, this.setData({
                  showTicktGuidePop: i
                });
              case 12:
                ["FT", "TF", "TB", "BT"].includes(this.data.transferType) ? this.handleTransportLoginBack() : this.handleLoginBack(), this._ffShowTime = Date.now(), this.pageOnUserCaptureScreen();
              case 15:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function() {
          return e.apply(this, arguments)
        }
      }()
    }, {
      key: "onHide",
      value: function() {
        wx.tcUtil.offUserCaptureScreen(), "FF" === this.data.transferType && this._ffShowTime && (B.pushEvent("book1.5_空空页面", {
          time_on_page: Math.round((Date.now() - this._ffShowTime) / 1e3) + "s"
        }, "页面停留时长", "xcx_1"), this._ffShowTime = 0)
      }
    }, {
      key: "onUnload",
      value: function() {
        this.dealTimeOut = !0, this.comInnerObserver && this.comInnerObserver.disconnect(), this._observer && this._observer.disconnect(), this.data.options, wx.tcUtil.offUserCaptureScreen(), "FF" === this.data.transferType && this._ffShowTime && (B.pushEvent("book1.5_空空页面", {
          time_on_page: Math.round((Date.now() - this._ffShowTime) / 1e3) + "s"
        }, "页面停留时长", "xcx_1"), this._ffShowTime = 0), this._fftraceIdOpen && (m.trainStore.setStore("tTraceId", ""), this._fftraceIdOpen = !1)
      }
    }, {
      key: "onPageScroll",
      value: function(t) {}
    }]), _
  }();
(0, _.tPage)(new q);