require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/typeof");

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function n(e, t) {
  var a = {};
  for (var n in e) t.indexOf(n) >= 0 || Object.prototype.hasOwnProperty.call(e, n) && (a[n] = e[n]);
  return a
}

function i(e) {
  if (Array.isArray(e)) {
    for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
    return a
  }
  return Array.from(e)
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function n(i, r) {
        try {
          var s = t[i](r),
            o = s.value
        } catch (e) {
          return void a(e)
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

function s(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}
var o, c = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var a = [],
        n = !0,
        i = !1,
        r = void 0;
      try {
        for (var s, o = e[Symbol.iterator](); !(n = (s = o.next()).done) && (a.push(s.value), !t || a.length !== t); n = !0);
      } catch (e) {
        i = !0, r = e
      } finally {
        try {
          !n && o.return && o.return()
        } finally {
          if (i) throw r
        }
      }
      return a
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  u = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  d = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  l = function() {
    function e(e, t) {
      for (var a = 0; a < t.length; a++) {
        var n = t[a];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
      }
    }
    return function(t, a, n) {
      return a && e(t.prototype, a), n && e(t, n), t
    }
  }(),
  h = a(require("../common/js/common")),
  f = require("../common/js/api/common"),
  p = require("../common/js/util"),
  g = require("../common/js/http/tool"),
  T = require("../common/js/api/index"),
  m = require("../common/js/trackEvent"),
  C = a(require("../common/js/storage")),
  y = require("../common/js/bookOrder"),
  b = require("../common/js/workTime"),
  k = a(require("../common/js/config")),
  v = require("../common/js/shelf"),
  x = require("../common/js/autoBindShelf"),
  S = require("../common/js/math"),
  P = require("../../../mergeTraincommon/new/store/store"),
  D = require("../common/js/api/book1_5"),
  I = a(require("../../../../util/userInfo.js")),
  w = a(require("./behaviors/shelfMarketingActivity")),
  A = a(require("./behaviors/validateSeatShelf")),
  F = a(require("./behaviors/payment")),
  N = a(require("./behaviors/abCache")),
  _ = a(require("./behaviors/ttMiles.js")),
  B = a(require("./behaviors/customizedCarriageAlert")),
  X = a(require("./behaviors/studentTicketValid")),
  M = a(require("./behaviors/predictPrice.js")),
  E = a(require("../book1_5/behaviors/sessionId.js")),
  H = a(require("../book1_5/behaviors/pushEventFF.js")),
  L = a(require("./behaviors/ffPostOrderInsurance.js")),
  O = a(require("./behaviors/passengerMatchShelf")),
  j = require("./components/passenger/ffpassengernew/commom/scripts/util.js"),
  R = a(require("./behaviors/grabEndTimeEvent")),
  W = a(require("./behaviors/promotionInfo.js")),
  V = require("../common/js/book2Store"),
  U = require("../../../mergeTraincommon/new/script/enum"),
  q = a(require("../common/js/priceDetail/index")),
  G = require("../common/js/activityAdHelper"),
  z = a(require("./behaviors/bookCommon.js")),
  K = require("../../../mergeTraincommon/new/script/base"),
  Y = require("../../../mergeTraincommon/new/script/tPage.js"),
  Q = (require("../../../../util/regenerator-runtime.js"), require("../common/js/passenger")),
  Z = require("./components/passenger/travelTogether"),
  J = (require("../../../mergeTraincommon/script/commonReq.js"), require("../../../mergeTraincommon/script/codeVerify")),
  $ = require("../../../../util/util.js"),
  ee = require("../../../../util/md5.js"),
  te = require("../../../../util/common"),
  ae = require("../../../mergeTraincommon/script/user.js"),
  ne = require("../../../mergeTraincommon/script/tUtil"),
  ie = require("../../../traincommon/script/common");
o = ne.isProduct ? "https://train.17u.cn/smarttravel/wxmp/#/share/completeOrder" : "https://train.t.17u.cn/smarttravel/wxmp/#/share/completeOrder";
var re = getApp() || {},
  se = {
    1: "第1程",
    2: "第2程",
    3: "第3程"
  },
  oe = {
    1: "第一程",
    2: "第二程",
    3: "第三程"
  },
  ce = function(a) {
    function Y(a) {
      var l;
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, Y);
      var I = function(e, a) {
        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !a || "object" != t(a) && "function" != typeof a ? e : a
      }(this, (Y.__proto__ || Object.getPrototypeOf(Y)).call(this, a));
      return I.behaviors = [w.default, A.default, F.default, N.default, _.default, M.default, B.default, E.default, X.default, z.default, W.default, L.default, H.default, R.default, O.default], I.data = (s(l = {
        trackCache: {},
        book2SameTrainDuomaiConfig: {},
        segmentConfigKey: "",
        b2bendanyouhuiAB: !1,
        backLoginAlert: {},
        richTextContent: "",
        navTitle: "填写订单",
        refId: "",
        planCode: "",
        tempSerialId: "",
        allShelfPageInfoList: {},
        shelfETicketSeat: [],
        isCombineBook: !1,
        insuranceShelfData: [],
        increaseProducts: [],
        showIncreaseData: [],
        options: {},
        trains: [],
        isQueryShelf: !1,
        passengers: [],
        phone: "",
        planInfo: {},
        routes: [],
        transferType: "",
        bookType: "",
        is12306Split: !1,
        isNightOrder: !1,
        routeIndex: 1,
        loginInfo: {
          isLogin: !1
        },
        splitShelf: [],
        popVisible: !1,
        isTongche: !1,
        allAddValue: [],
        combinationSeats: [],
        choosedSeatShelf: [],
        isShowProgress: !1,
        orderProgress: {},
        prebookShelf: [],
        conflictInfos: null,
        trainCoupon: "",
        isShowTrainCoupon: !1,
        trainCouponText: "",
        isShowStudentPop: !1,
        studentType: 1,
        studentMessage: "",
        flightCouponVisible: !1,
        trainInfo: [],
        mzTips: [],
        trafficType: "",
        tdName: "",
        crossrequestid: "",
        isShowLogin: !1,
        flightCoupon: "",
        flightCouponText: "",
        flightCouponCount: 0,
        tempInfos: [],
        insuranceRecommend: "",
        policyholder: "",
        loginShelf: "",
        reduceAmount: 0,
        ffPackageYxPrice: 0,
        packageOrderForm: "",
        packageSalePrice: 0,
        packageName: "",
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
        restMin: 0,
        packageProduct: 0,
        isSaleBabyTicket: -1,
        isShowFailConfirm: !1,
        failConfirmConfig: {},
        failConfirmMsg: "下单失败",
        trueUnionFlightFlag: !1,
        adultNum: 0,
        multiPersonPurchaseConfig: {
          trainNum12306: 9,
          trainNumEticket: 9,
          trainOtherNum: 9,
          notShowSeatNum: 5,
          busNum: 3,
          threeTrainKpNum: 3
        },
        busServiceFee: {
          price: 0,
          tip: ""
        },
        shelfMultiOrder: null,
        flightProducts: [],
        convenientStatus: "",
        airMidendConfig: null,
        registerMembers: [],
        synRegisterMembers: [],
        isCloseTogetherChild: !0,
        skipRepeat: 0,
        pushActivePoint: {},
        authoMember: {},
        needGetSelf: !1,
        twoWordVerfiyType: [],
        milePrice: 0,
        mileRules: {},
        configTCMile: {},
        isFilghtMemberRisky: 0,
        filghtMemberTags: [],
        trielementsPassengers: null,
        airlinesCode: "",
        AirMember3KeyConfig: !1,
        isPassengerChange: !0,
        ffbook2OrderAB: "A",
        recommandShelf: null,
        recommandPopMask: {
          visible: !1,
          shelfInfo: null
        },
        tfCashBackInfo: null,
        isAddSubSutdentPass: !1,
        foreHideBeancurd: !1,
        showAddPassenger: -1,
        beancurdCubePassengers: [],
        startLoadPassengerCom: !1,
        bianjiePassengerPVal: null,
        cacheAcceptOtherSeat: {
          1: !1,
          2: !1
        },
        isCrossBorder: 0,
        isLaosTrain: !1,
        laosStations: [],
        ffMobileValid: 0,
        HKKuajingchuanshuShowAB: !1,
        togetherToken: "",
        togetherSerialId: "",
        vserifyConfigMsg: {
          cancelText: "放弃核验",
          confirmText: "去核验",
          slotTitle: !0,
          slotMsg: !0
        },
        isShowVerifyConfirm: 0,
        nickName: "",
        avatarUrl: ""
      }, "ffMobileValid", 0), s(l, "canjunTypeConfig", !1), s(l, "tfDeductInfo", {}), s(l, "ftButieganzhiAB", !1), s(l, "submitType", ""), s(l, "btnServiceData", {}), s(l, "doubleBtnIsInit", !1), s(l, "flightProductSystem", 0), s(l, "saleModel", 0), s(l, "isThreePopShelf", !1), s(l, "kkb2xctj", !1), s(l, "TIData", {}), s(l, "email", ""), s(l, "rightsStopPopAB", ""), s(l, "navTop", re.globalData.hideNavBar ? 0 : re.globalData.totalNavHeightNew), s(l, "errorFFModel", {}), s(l, "splitToMerge", !1), s(l, "clickedPriceDetail", 0), s(l, "airCodes", []), s(l, "showMailInput", !1), s(l, "mailError", ""), s(l, "monthCard", null), s(l, "isDetailgaiban", !1), s(l, "wXxieyi", !1), s(l, "wXxieyiAB", ""), s(l, "cardNoLoseAB", !1), s(l, "isCloseCoupon", !1), s(l, "isCloseMiles", !1), s(l, "ffB2priceStyle", "Z"), l), I.onShareAppMessage = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, c, u, d, l;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n = this, "menu" != a.from) {
                  e.next = 5;
                  break
                }
                return e.abrupt("return", ne.getShareArgs());
              case 5:
                if (i = (ae.getTrainUser() || {}).username || "", r = this.togetherToken, Z.isShared = !0, r) {
                  e.next = 21;
                  break
                }
                return e.next = 11, this.createAddPassengerShareInfo();
              case 11:
                if (e.t0 = e.sent, e.t0) {
                  e.next = 14;
                  break
                }
                e.t0 = {};
              case 14:
                if (!(s = e.t0).token) {
                  e.next = 19;
                  break
                }
                r = s.token, e.next = 21;
                break;
              case 19:
                return this.sharingFail(s.status), e.abrupt("return");
              case 21:
                return c = (0, y.getIsEticketStatus)(n.getShelfAll()), u = n.data.planInfo.trafficInfos, d = (u || []).map((function(e) {
                  return ((e || {}).seating || {}).seatClassCode || ""
                })).join("_"), this.options.seatClassCode = d, l = ne.jsonToQueryString({
                  token: r,
                  cabinClass: d,
                  avatarUrl: this.data.avatarUrl,
                  nickName: this.data.nickName,
                  memberId: ne.getStorage("tongcheng.memberid") || "",
                  unionId: ne.getStorage("tongcheng.unionid") || "",
                  openId: ne.getStorage("tongcheng.openid") || "",
                  userName: i,
                  aesUnionId: ne.getStorage("tongcheng.aesUnionId") || "",
                  aesOpenId: ne.getStorage("tongcheng.aesOpenId") || "",
                  isBuyKp: c
                }), this.shareData && !this.shareData.isShared && (this.shareData.isShared = !0), e.abrupt("return", {
                  title: "我正在帮你买车票，快加入行程",
                  imageUrl: "https://file.40017.cn/trainwechat/product/miniapp/ttogether-share-join.png",
                  path: '/page/home/webview/webview?needwrap=1&isSocket=smarttravel&navBg={"frontColor":"#000000","backgroundColor":"#f3f7ff"}&src=' + encodeURIComponent(o + l)
                });
              case 28:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.showShareComplete = function(e) {
        ne.showAlertMsg({
          title: ne.miniAppTipsData.passenger.waitConfirmTip,
          msg: ne.miniAppTipsData.passenger.backNoticeFriendTip,
          btnText: ne.miniAppTipsData.btn.knowBtnText
        })
      }, I.upDynamicMessage = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.shareData && this.shareData.isShared && (e || this.upDynamicMessagePassLen !== this.data.passengers.length)) {
          this.upDynamicMessagePassLen = this.data.passengers.length;
          var t = this.data.planInfo.trafficInfos,
            a = (t || []).map((function(e) {
              return ((e || {}).seating || {}).seatClassCode || ""
            })).join("_");
          (0, T.upAddPassengerDynamicMessageAPI)({
            activity_id: this.shareData.activity_id,
            target_state: e ? 1 : 0,
            member_count: this.upDynamicMessagePassLen,
            room_limit: 5,
            version_type: "object" === ("undefined" == typeof __wxConfig ? "undefined" : d(__wxConfig)) && __wxConfig.envVersion || "release",
            cabinClass: a,
            token: this.togetherToken || this.data.togetherToken || ""
          })
        }
      }, I.createAddPassengerShareInfo = r(e().mark((function t() {
        var a, n, r, s, o, c, d, l, f, p, g, m, C, y, b, k, v, x, S, P, D, I, w, A, F, N, _, B;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!this.togetherRes || "Succ" !== this.togetherRes.status) {
                e.next = 2;
                break
              }
              return e.abrupt("return", this.togetherRes);
            case 2:
              for (a = this.options, n = Object.keys(a).map((function(e) {
                  return e + "=" + a[e]
                })).join("&"), r = ae.getTrainUser(), s = r && r.username || "TC", o = ne.getStorage("train.selectPassengerListNew_" + s), c = [].concat(i(o)), d = !0, l = !1, f = void 0, e.prev = 11, p = c[Symbol.iterator](); !(d = (g = p.next()).done); d = !0)(m = g.value).passSource = 0, m.passengerName = m.name, m.passenger12306 = m.is12306, m.import12306Passenger = m.isImport12306Passenger, m.accountOwner = m.IsAccountOwner || 0, m.checkType = m.isChecked, m.passengerType = m.pType, m.lid = m.Lid, m.addType = 0;
              e.next = 19;
              break;
            case 15:
              e.prev = 15, e.t0 = e.catch(11), l = !0, f = e.t0;
            case 19:
              e.prev = 19, e.prev = 20, !d && p.return && p.return();
            case 22:
              if (e.prev = 22, !l) {
                e.next = 25;
                break
              }
              throw f;
            case 25:
              return e.finish(22);
            case 26:
              return e.finish(19);
            case 27:
              return C = (this.shareData || {}).activity_id || "", y = this.options.bookType, b = this.data, k = b.is12306Split, v = b.routeIndex, x = b.planInfo, S = void 0 === x ? {} : x, P = b.trafficType, D = b.nickName, I = b.avatarUrl, w = S.trafficInfos, A = (w || []).map((function(e) {
                return {
                  trainNo: e.trafficNo,
                  startDateTime: e.fromDateTime,
                  startCity: e.fromCity,
                  startStationName: e.fromStation,
                  trainSeat: e.seating.seatName,
                  endDateTime: e.toDateTime,
                  endStationName: e.toStation,
                  endCity: e.toCity,
                  ticketPrice: e.seating.price
                }
              })), F = (new Date).getTime(), N = {
                trafficType: P,
                bookType: y,
                trafficInfos: A,
                activityId: C,
                passengerList: c,
                nickName: D,
                avatarUrl: I,
                url: "/page/mergeTrain/wisdomtravel/book2/book2?" + n + "&shareID=" + F
              }, k && (N.routeIndex = v - 1), N.nickName = N.nickName.replace(/(?:\uD83C[\uDC00-\uDFFF])|(?:\uD83D[\uDC00-\uDFFF])|[\u2600-\u27FF]/g, ""), _ = k ? A[v - 1].startDateTime : A[0].startDateTime, e.next = 39, (0, T.createAddPassengerShareInfoAPI)(u({}, this.getSharingParams(), {
                data: N,
                depDateTime: _
              }));
            case 39:
              if (e.t1 = e.sent, e.t1) {
                e.next = 42;
                break
              }
              e.t1 = {};
            case 42:
              return (B = e.t1) && B.data && B.data.token && "Succ" == B.data.status && (this.togetherRes = B.data, this.resetPassengerPassSource(), h.default.localStore.set("shareStore" + F, this.book1_5)), e.abrupt("return", B.data);
            case 45:
            case "end":
              return e.stop()
          }
        }), t, this, [
          [11, 15, 19, 27],
          [20, , 22, 26]
        ])
      }))), I.resetPassengerPassSource = function() {
        var e = ae.getTrainUser(),
          t = "train.selectPassengerListNew_" + (e && e.username || "TC"),
          a = "train.selectPassengerListNew_WX_Friends",
          n = ne.getStorage(t),
          i = ne.getStorage(a) || [];
        ne.setStorage(t, n.map((function(e) {
          return e.passSource || e.addType || (e.passSource = 0, e.addType = 0), e
        }))), ne.setStorage(a, i.map((function(e) {
          return e.passSource || e.addType || (e.passSource = 0, e.addType = 0), e
        })))
      }, I.isTogetherIng = function() {
        var e = this,
          t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          a = this.getSharingParams();
        (0, T.refreshAddPassengerShareInfoAPI)(a).then((function(a) {
          var n = a.data || {};
          if (e.togetherToken = n.token || "", n && n.token) {
            if (Z.isShared = !0, e.passengerCmp.setIsShared(), e.togetherOrderDetail(n.token), e.togetherSerialId = n.token, e.setData({
                togetherSerialId: e.togetherSerialId,
                togetherToken: e.togetherToken
              }), !t) return e.updateShareMenu(n.activityId, !0), void(Z.isShared = !0)
          } else t ? (e.isRemoveWxFriends(), e.createTogetherOrder()) : e.isRemoveWxFriends();
          !t && n.activityId && e.updateShareMenu(n.activityId, !1)
        }))
      }, I.createTogetherOrder = r(e().mark((function t() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, this.createAddPassengerShareInfo();
            case 2:
              (a = e.sent) && a.token && "Succ" == a.status ? (this.togetherOrderDetail(a.token), this.togetherSerialId = a.token, this.togetherToken = a.token, a.activityId && (this.updateShareMenu(a.activityId, !0), Z.isShared = !0)) : this.sharingFail(a.status);
            case 4:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.togetherOrderDetail = function(e) {
        var t = this,
          a = this.getSharingParams();
        (0, T.refreshAddPassengerShareInfoAPI)(a).then((function(e) {
          var a = e.data || {};
          if (a && ("Timeout" == a.status || a.expire < 0)) return Z.isShared = !1, void t.togetherOrderFailModal();
          if (a && a.expire && ["CheckedIn", "Uncheckin"].indexOf(a.status) > -1) {
            var n = {
              nowTime: Number(a.srvtime),
              expireTime: a.expire,
              interval: a.interval
            };
            if (t.refreshTogetherOrder(n, a.serialId), "CheckedIn" == a.status && a.info && a.info.length) {
              var i = a.info.filter((function(e) {
                return !e.del
              }));
              t.updatePassenger(i)
            }
          }
        }))
      }, I.refreshTogetherOrder = function(e, t) {
        var a = e.nowTime,
          n = e.expireTime;
        if (0 > n) this.togetherOrderFailModal();
        else {
          var i = a - Date.now();
          if (Z.isUserTrigger())
            if (Z.setUserTrigger(!1), Z.shareCallback) {
              var r = Z.shareCallback;
              Z.shareCallback = null, r(e)
            } else if (Z.isToShare()) {
            this.setData({
              isShowTogetherConfirm: 1
            });
            var s = this.selectComponent("#wxTogetherConfirm");
            this.wxTogetherConfirm = s.show({
              type: "A",
              modalStyle: "padding-top: 0;",
              isSlot: !0,
              button: [{
                color: "#00C777",
                text: "知道了",
                fn: this.confirmTogetherModal
              }]
            })
          } else this.passengerCmp.goFXPassenger();
          this.togetherOrderFail(n, i), this.passengerPolling || (this.passengerPollingFlag = !0, this.easyPolling(e))
        }
      }, I.updateShareMenu = function(e, t) {
        ne.compareVersion("2.4.0") < 0 || !e || "develop" == (__wxConfig || {}).envVersion || (wx.updateShareMenu({
          withShareTicket: !0,
          isUpdatableMessage: !0,
          activityId: e,
          templateInfo: {
            parameterList: [{
              name: "member_count",
              value: this.data.passengers.length + ""
            }, {
              name: "room_limit",
              value: "5"
            }]
          }
        }), this.shareData = {
          activity_id: e,
          isShared: t
        })
      }, I.getSharingParams = function() {
        var e = this.data.planInfo,
          t = e.itemId,
          a = e.trafficInfos,
          n = e.fromDateTime,
          i = (a || []).map((function(e) {
            return ((e || {}).seating || {}).seatClassCode || ""
          })).join("_"),
          r = t + n.replace(/ /g, "-"),
          s = getApp() || {};
        return s.globalData.train = s.globalData.train || {}, {
          itemId: r,
          cabinClassCodes: i,
          trainDate: n,
          type: !s.globalData.train.isHxEticketsUseTcPassenger && this.isLogin() ? 1 : 2,
          token: this.togetherToken || this.data.togetherToken || ""
        }
      }, I.isRemoveWxFriends = r(e().mark((function t() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!((ne.getStorage("train.selectPassengerListNew_WX_Friends") || []).length > 0)) {
                e.next = 6;
                break
              }
              return ne.removeStorage("train.selectPassengerListNew_WX_Friends"), this.filterTCPassengersList(), e.next = 6, this.initPassengers(!1, "onLoad");
            case 6:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.removeDuplicates = function(e) {
        if (null == e || 0 == e.length) return [];
        var t = 0,
          a = 1;
        if (e.length > 1) {
          for (; a < e.length;)(1 == e[t].cardType && 1 == e[a].cardType && e[a].cardNo.replace(/^(.{4}).*(.{3})$/, "$1***********$2") != e[t].cardNo.replace(/^(.{4}).*(.{3})$/, "$1***********$2") || e[t].cardNo !== e[a].cardNo || e[t].name !== e[a].name || e[t].buyType !== e[a].buyType) && (e[t + 1] = e[a], t++), a++;
          return e.slice(0, t + 1)
        }
        return e
      }, I.passengerAdd = function(e) {
        var t = this,
          a = {
            name: e.name,
            type: e.pType,
            cardType: e.cardType,
            cardNo: e.cardNo,
            expiryDate: "",
            OperationTypeId: "1",
            country: "CN",
            bornDate: e.birthday || e.cardNo.slice(6, 10) + "-" + e.cardNo.slice(10, 12) + "-" + e.cardNo.slice(12, 14),
            sex: parseInt(e.cardNo.substr(16, 1)) % 2 == 1 ? "M" : "F",
            username: this.isLogin() ? ae.getTrainUser().username : "",
            email: "",
            postcode: "",
            Address: "",
            telephone: e.contactPhone,
            mobile: e.contactPhone,
            StuInfo: null
          };
        (0, T.passengerAddAPI)(a).then((function(e) {
          e && e.success && e.passenger && -1 != e.passenger.mobileStatus && ne.setStorage("train_getkyfwlist_type", 1), t.isTogetherIng()
        }))
      }, I.isHaveDuplicates = function(e, t) {
        return e.some((function(e) {
          return e.cardType == t.cardType == 1 ? e.cardNo.replace(/^(.{4}).*(.{3})$/, "$1***********$2") == t.cardNo.replace(/^(.{4}).*(.{3})$/, "$1***********$2") && e.name == t.name : e.cardType == t.cardType && (e.cardNo == t.cardNo && e.name == t.name)
        }))
      }, I.updatePassenger = function() {
        var t = r(e().mark((function t(a) {
          var n, r, s, o, c, u, d, l, h, f, p, g = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n = ae.getTrainUser(), r = [], s = "", n && n.username && (s = "train.selectPassengerListNew_" + n.username, r = ne.getStorage(s) || []), o = ne.getStorage("train.selectPassengerListNew_WX_Friends") || [], c = ne.getStorage("train.selectPassengerListNew_TC") || [], !(5 > [].concat(i(r), i(c), i(o)).length)) {
                  e.next = 35;
                  break
                }
                u = !0, d = !1, l = void 0, e.prev = 11, h = function() {
                  var e = p.value,
                    t = g.isHaveDuplicates([].concat(i(c), i(o)), e.raw);
                  if (g.isLogin() && !e.tvbCode && 1 == e.type && (t = g.isHaveDuplicates([].concat(i(r)), e.raw)), t) return "continue";
                  var a = e.raw,
                    n = void 0,
                    s = void 0,
                    u = void 0;
                  if (1 == e.type) n = String(a.type || 1), s = a.mobileStatus, u = g.get12306CheckStatus(a.status);
                  else {
                    n = {
                      0: "1",
                      1: "2",
                      5: "3"
                    } [a.linkerType], s = a.mobile && !a.mobile.includes("*") ? 1 : 0, u = g.get12306CheckStatus(1)
                  }
                  var d = (a.listNos || []).find((function(t) {
                      return t.certNo == e.cardNo
                    })) || {},
                    l = {
                      passSource: 1,
                      addType: 1,
                      name: e.name,
                      cardNo: e.cardNo,
                      cardType: a.cardType || d.certType,
                      checkStatus: a.status,
                      showStatus: u,
                      Lid: e.id,
                      sex: "M" == e.sex ? 1 : "F" == e.sex ? 2 : 0,
                      pType: n,
                      buyType: n,
                      birthday: a.bornDate || a.birthday,
                      is12306: 1 == e.type,
                      IsAccountOwner: e.slef ? 1 : 0,
                      enableEncryptedCom: !1,
                      provinceCode: "",
                      provinceName: "",
                      schoolCode: "",
                      schoolName: "",
                      studentNo: "",
                      schoolSystem: "",
                      enterYear: "",
                      preFromStationName: "",
                      preFromStationCode: "",
                      preToStationName: "",
                      preToStationCode: "",
                      isImport12306Passenger: e.isImport12306Passenger || 0,
                      importFromAccountName: e.importFromAccountName || "",
                      nationalityCode: e.nationalcode,
                      contactPhone: a.mobile,
                      contactEmail: a.email || "",
                      mobileStatus: s,
                      forceMobileCheck: !1,
                      certActiveTimeStr: "",
                      age: e.age,
                      enableContactCom: !1,
                      enableInputEmail: !1,
                      verifyInPassListConfig: {},
                      isFromNoVerifyTD: "0",
                      isChecked: 1,
                      faceVerifyCode: e.tvbCode
                    };
                  2 == e.type && (l.IsEncrypted = -1 != l.cardNo.indexOf("*"), l.hasFullStuInfo = !0, l.forceMobileCheck = !0, l.LinkerNoList = a.listNos || [], l.checkStatus = 1), 1 == l.is12306 && !l.faceVerifyCode && g.isLogin() && r.push(l), 1 == l.is12306 && l.faceVerifyCode && o.push(l), l.is12306 || g.isLogin() || c.push(l)
                }, f = a[Symbol.iterator]();
              case 14:
                if (u = (p = f.next()).done) {
                  e.next = 21;
                  break
                }
                if ("continue" !== h()) {
                  e.next = 18;
                  break
                }
                return e.abrupt("continue", 18);
              case 18:
                u = !0, e.next = 14;
                break;
              case 21:
                e.next = 27;
                break;
              case 23:
                e.prev = 23, e.t0 = e.catch(11), d = !0, l = e.t0;
              case 27:
                e.prev = 27, e.prev = 28, !u && f.return && f.return();
              case 30:
                if (e.prev = 30, !d) {
                  e.next = 33;
                  break
                }
                throw l;
              case 33:
                return e.finish(30);
              case 34:
                return e.finish(27);
              case 35:
                return s && ne.setStorage(s, r), ne.setStorage("train.selectPassengerListNew_TC", c), ne.setStorage("train.selectPassengerListNew_WX_Friends", o), this.filterTCPassengersList(), e.next = 41, this.initPassengers(!1, "onLoad");
              case 41:
                this.passengerCmp.getShareJoinCount();
              case 42:
              case "end":
                return e.stop()
            }
          }), t, this, [
            [11, 23, 27, 35],
            [28, , 30, 34]
          ])
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.get12306CheckStatus = function(e) {
        var t;
        switch (e = Number(e)) {
          case -1:
            t = "未通过";
            break;
          case 0:
            t = "待核验";
            break;
          case 1:
            t = "已通过";
            break;
          case 2:
            t = "预通过";
            break;
          case 3:
            t = "请报验";
            break;
          default:
            t = "待核验"
        }
        return t
      }, I.togetherOrderFail = function(e, t) {
        var a = this;
        e > 0 ? (this.setData({
          togetherOrderEndtime: Z.millisecondToDate(1e3 * e)
        }), this.sTimer = setTimeout((function() {
          clearTimeout(a.sTimer), a.togetherOrderFail(--e, t)
        }), 1e3)) : (this.sTimer && clearTimeout(this.sTimer), this.togetherOrderFailModal(), 1 === this.data.isShowTogetherConfirm && (this.setData({
          isShowTogetherConfirm: 0
        }), this.wxTogetherConfirm._hide()))
      }, I.easyPolling = function(e) {
        var t = this,
          a = (e || {}).interval,
          n = void 0 === a ? 1e4 : a;
        this.passengerPolling = setInterval((function() {
          t.passengerPollingFlag ? t.togetherOrderDetail() : clearInterval(t.passengerPolling)
        }), n)
      }, I.confirmTogetherModal = function() {
        this.setData({
          isShowTogetherConfirm: 0
        })
      }, I.togetherOrderFailModal = function() {
        var e = this;
        if (this.passengerPollingFlag) {
          this.passengerPollingFlag = !1;
          var t = ne.getCurrPageUrl();
          (t.indexOf("/book2/book2") > -1 || t.indexOf("/newpassenger/list/list") > -1) && !this.options.serialId && (this.data.isShowVerifyConfirm && this.setData({
            isShowVerifyConfirm: 0
          }), wx.showModal({
            title: "",
            content: "邀请已失效，您的好友已无法加入，您可以继续下单！",
            showCancel: !1,
            confirmText: "知道了",
            confirmColor: "#00C777",
            success: function(t) {
              t.confirm ? e.isRemoveWxFriends() : t.cancel
            }
          })), Z.isShared = !1, this.togetherToken = "", this.togetherRes = null, this.passengerCmp && this.passengerCmp.getShareJoinCount(!0)
        }
      }, I.sharingFail = function(e) {
        wx.showModal({
          title: "",
          content: {
            TvbUnlogin: "请登录您的12306账号",
            TvbNumLimit: "您的乘客列表已达上限，好友无法加入，如需添加，请删除不常用的联系人后继续邀请"
          } [e] || "邀请失败，请重新邀请",
          showCancel: !1,
          confirmText: "知道了",
          confirmColor: "#00C777",
          success: function(t) {
            t.confirm && "TvbUnlogin" == e && wx.navigateTo({
              url: "/page/mergeTrain/12306/login/login?from=book2"
            })
          }
        })
      }, I.initData = function(e) {
        var t = this,
          a = C.default.get("book1_5") || {},
          n = null;
        this.options.shareID && (a = h.default.localStore.get("shareStore" + this.options.shareID) || a), this.book1_5 = a;
        var i = this.data,
          r = i.bookType,
          s = i.transferType,
          o = i.is12306Split,
          c = i.multiFlag,
          d = a.planInfo || {};
        d.trafficType || (d.trafficType = (0, m.getTrafficType)(d.trafficInfos, s)), d.tdName || (d.tdName = o ? "12306分开预订" : r);
        var l = 0,
          f = a.tempInfos || [];
        f.length && f.forEach((function(e) {
          l = (0, S.add)(l, e.cabin.reduceAmount)
        }));
        var p = [];
        d.trafficInfos && d.trafficInfos.length && d.trafficInfos.map((function(e) {
          if ("F" === e.routeType) {
            e.seating.cabinName = ["", "经济舱", "商务舱", "头等舱"][e.seating.cabinClass], e.seating && e.seating.deductInfo && ["FT", "TF"].indexOf(s) > -1 && t.setData({
              tfDeductInfo: e.seating.deductInfo || {}
            }), p.push(e.airlineCode)
          }
          return "B" === e.routeType && (e.seating.seatName = "客车座席"), e
        }));
        var g = [];
        if ("FT" === s || "TF" === s) {
          if ((g = P.trainStore.getStore("BOOK15_FTPRODUCTS")) && g.length) {
            var y = g.map((function(e) {
              return e.name
            }));
            this.setData({
              pushActivePoint: {
                trafficType: s,
                productType: a.packageProductType,
                marketingTag: y
              }
            })
          }
          n = a.tfCashBackInfo
        }
        s.indexOf("F") > -1 && (0, T.getConfiguration)({
          keys: ["configTCMile", "SmartTravelAirlineCodeConfig", "flightHeaderConfig"]
        }).then((function(e) {
          var a = ne.shortObj(e, "data.iTrainConfig.configTCMile", {
              FF: !1,
              FT: !1,
              TF: !1
            }),
            n = ne.shortObj(e, "data.iTrainConfig.SmartTravelAirlineCodeConfig", null),
            i = ne.shortObj(e, "data.iTrainConfig.flightHeaderConfig", {});
          t.setData({
            configTCMile: a,
            airlineCodeConfig: n,
            flightHeaderConfig: i
          })
        })), this.passengerCmp = this.selectComponent("#passenger");
        var b = this.get9532Goods(a.allAddValue);
        this.setData({
          isQueryShelf: !0,
          planInfo: d,
          goods9532: b,
          routes: d.trafficInfos,
          isNightOrder: a.isNightOrder,
          allAddValue: a.allAddValue || [],
          combinationSeats: a.combinationSeats || [],
          trafficType: d.trafficType,
          tdName: d.tdName,
          ffDeductInfo: a.ffDeductInfo,
          reduceAmountText: a.reduceAmountText,
          crossrequestid: a.crossrequestid || "",
          tempInfos: f,
          numberOfTickets: d.numberOfTickets || "",
          reduceAmount: l,
          ffPackageYxPrice: a.packageYxPrice,
          smartFlightReducePrice: a.smartFlightReducePrice,
          packageOrderForm: a.packageOrderForm,
          packageSalePrice: a.packageSalePrice || 0,
          packageName: a.packageName || "优享礼包",
          flightProductSystem: a.flightProductSystem || 0,
          saleModel: a.saleModel,
          restMin: a.restMin,
          packageProduct: a.packageProduct,
          isSaleBabyTicket: void 0 !== a.isSaleBabyTicket ? a.isSaleBabyTicket : -1,
          trueUnionFlightFlag: a.trueUnionFlightFlag || !1,
          flightProducts: g,
          choosedFFShelf: a.choosedFFShelf,
          packageProductType: a.packageProductType,
          isCloseTogetherChild: a.isCloseTogetherChild,
          enjoyList: (a.enjoyList || []).concat(a.itemEnjoyList || []),
          studentAuthType: a.studentAuthType,
          fromPassengerType: a.fromPassengerType,
          childTicketPrice: a.childTicketPrice,
          infantTicketPrice: a.infantTicketPrice,
          childBabyCount: a.childBabyCount,
          avgTicketPrice: a.avgTicketPrice,
          tfCashBackInfo: n,
          threeSameTrain: a.threeSameTrain,
          ruleCode: a.ruleCode,
          forderid: a.forderid,
          isDifferentStation: a.isDifferentStation,
          fourthTrainAB: e ? "A" : a.fourthTrainAB || "Z",
          isTI: ["TI", "IT"].includes(s),
          TIData: a.TIData || {},
          airCodes: p,
          showDiscountStreng: a.showDiscountStreng || !1,
          preferentialItems: a.preferentialItems || [],
          channelCode: this.options.channelCode,
          noBianjieEntranceTTVal: a.noBianjieEntranceTTVal,
          noBianjieEntranceYejianAB: !!a.noBianjieEntranceYejianAB,
          workTimeMsg: a.workTimeMsg || {},
          noBianjieEntranceTTBoolean: ["A", "B"].includes(a.noBianjieEntranceTTVal)
        }, (function() {
          if ("FF" === s && (C.default.set("ff-track-cache-for-pay", {
              productType: a.packageProductType,
              airtype: a.trueUnionFlightFlag ? "真联程" : "假联程",
              label: t.data.options.label || "",
              trafficsource: "2" == t.data.options.isFromFlight,
              traceid: k.default.traceId
            }), ne.setStorage("ff-track-cache-for-pay", {
              productType: a.packageProductType,
              airtype: a.trueUnionFlightFlag ? "真联程" : "假联程",
              label: t.data.options.label || "",
              trafficsource: "2" == t.data.options.isFromFlight,
              traceid: k.default.traceId
            }), (0, G.fetchActivityAdHeadUrl)({
              positionCode: "WX_Flight_Multi_B2FCKK",
              positionKey: "B2FCKK"
            }, d.trafficInfos || []).then((function(e) {
              e && t.setData({
                activityAdHeadUrl: e
              })
            }))), (c || ["TB", "BT", "TF", "FT", "FF", "TTT"].indexOf(s) > -1) && t.getSeatList(), ["TF", "FT"].indexOf(s) > -1 && t.fareRuleDetail(f, s, d.trafficInfos), ["TB", "BT"].indexOf(s) > -1 && t.getTBServiceCharge(), t.initCoupon(), t.data.isTI && t.initTISeatProduct(a, d), "TT" !== s || c || t.init9504Product(a.allAddValue), t.data.noBianjieEntranceYejianAB && t.data.isNightOrder && ("TT" === s || "TTT" === s)) {
            var e = (t.data.workTimeMsg.beginSellTime || "").split(":")[0] || "5",
              n = Number(e);
            t.setData({
              beginSellTimeHour: n,
              isNewNightOrder: !0
            }), "12306split" === r && t.setData({
              is12306Split: !1,
              bookType: "12306splitToCombine",
              splitToMergeFalg: !1,
              isCombineBook: !1,
              splitToMerge: !1
            })
          }
          t.data.splitToMerge && "12306split" === r && t.new12306SplitToMerge()
        })), "FF" === s && this.fareRuleDetail(f, s, d.trafficInfos), this.getAncillaryActivities(a.ancillaryActivities), this.setData({
          pushActivePoint: u({}, this.data.pushActivePoint, {
            revenueTag: this.getSegmentsActivityNames()
          })
        })
      }, I.get9532Goods = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          t = e.find((function(e) {
            return "9532" === e.categoryType
          }));
        return t || null
      }, I.showGood9532Desc = function() {
        var e = ne.shortObj(this.data.goods9532, "extendInfo.configTextList", {}),
          t = e.productDetail,
          a = e.productName;
        a && t && this.showRichTextPop(a, t)
      }, I.showRichTextPop = function(e, t) {
        var a = this;
        this.setData({
          richTextContent: t
        }, (function() {
          var t = a.selectComponent("#richTextPopMask");
          t && t.setConfig({
            title: e
          }).show()
        }))
      }, I.backToB1 = function() {
        this.setData({
          b2NoSeatPop: {
            message: "当前行程车票已售空，请选购其他推荐方案",
            visible: !1
          }
        }, (function() {
          var e = ne.findMuchPageUrlAt(["page/mergeTrain/preload/list/list"]);
          if (e > -1) {
            var t = getCurrentPages();
            wx.navigateBack({
              delta: t.length - e - 1
            })
          }
        }))
      }, I.getOldTBServiceCharge = r(e().mark((function t() {
        var a, n, i, r, s, o, c, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = this.data, n = a.routes, a.passengers, i = n.find((function(e) {
                  return "B" === e.routeType
                }))) {
                e.next = 4;
                break
              }
              return e.abrupt("return");
            case 4:
              return r = i.seating || {}, s = {
                departure: i.fromCity,
                departureStation: i.fromStation,
                destination: i.toCity,
                destinationStation: i.toStation,
                supplierId: r.supplierId,
                priceItem: {
                  adultTicketPrice: r.ticketPrice,
                  ticketPrice: r.ticketPrice,
                  payPrice: r.price
                }
              }, e.next = 8, (0, f.queryBusServiceFee)(s);
            case 8:
              ((o = e.sent) || {}).data && (c = o.data, u = {
                price: c.adjustPrice || 0,
                tip: c.tip || ""
              }, this.setData({
                busServiceFee: u
              }), this.setPriceDetail());
            case 10:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.getTBServiceCharge = r(e().mark((function t() {
        var a, n, i, r, s, o, c, u, d, l, h, p, g, T;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = this.data, n = a.routes, i = void 0 === n ? [] : n, r = a.planInfo, s = (void 0 === r ? {} : r).trafficInfos, o = void 0 === s ? [] : s, c = i.findIndex((function(e) {
                  return "B" === e.routeType
                })), ne.shortObj(o[c], "seating.routeId", "")) {
                e.next = 7;
                break
              }
              return this.getOldTBServiceCharge(), e.abrupt("return");
            case 7:
              if (u = i[c]) {
                e.next = 10;
                break
              }
              return e.abrupt("return");
            case 10:
              return d = u.seating || {}, l = {
                reqSource: 9,
                channel: 852,
                bookingType: 1,
                subBizType: 1,
                businessScope: 90,
                bizEntrance: "train",
                price: d.price,
                totalPrice: d.price,
                supplierId: d.supplierId,
                userInfo: {
                  memberId: ne.getStorage("tongcheng.memberid") || "",
                  wxUnionId: ne.getStorage("tongcheng.unionid"),
                  openId: ne.getStorage("tongcheng.openid") || ""
                },
                tripSegments: [{
                  segmentIndex: c + 1,
                  depCityCode: u.busFromCityId || 0,
                  depCityName: u.fromCity || "",
                  depStationCode: u.fromStationCode,
                  depStationName: u.fromStation,
                  depTime: u.fromDateTime,
                  arrCityCode: u.busToCityId || 0,
                  arrCityName: u.toCity || "",
                  arrStationCode: u.toStationCode,
                  arrStationName: u.toStation,
                  arrTime: u.toDateTime,
                  carryNo: u.scheduleNo,
                  price: d.price,
                  segmentExt: "{}"
                }],
                paramExt: "{}"
              }, e.next = 14, (0, f.queryBusServiceFee)(l);
            case 14:
              ((h = e.sent) || {}).data && (p = h.data, g = (p.shelfDetails || []).find((function(e) {
                return "QCP-SERVICE-FEE-SHELF" == e.shelfCode
              })), T = wx.tcUtil.get(g, "products.[0].salePrice") || 0, this.setData({
                busServiceFee: {
                  price: T,
                  tip: "服务费包含供应商手续费、技术支持费等基础服务保障费用，如出票失败，将自动退还至原账户"
                }
              }), this.setPriceDetail());
            case 16:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.initTrackEvent = function() {
        var e = this.data,
          t = e.bookType,
          a = (e.multiFlag, e.planInfo),
          n = e.transferType,
          i = e.refId,
          r = e.planCode,
          s = (e.ffPackageYxPrice, e.routes),
          o = e.routeIndex,
          c = e.orderType,
          d = e.fromPassengerType,
          l = e.childBabyCount,
          h = e.ffDeductInfo,
          f = e.reduceAmountText,
          g = e.tempInfos,
          T = void 0 === g ? [] : g,
          m = this.options,
          C = this.getShelfAll(),
          b = 0,
          k = !1;
        if (s && s.length > 1 && s.forEach((function(e) {
            ("2" == e.saleFlag || "3" == e.saleFlag) && (b += 1)
          })), b > 0 && (k = !0, 1 == b && (k = 2)), this.pushEventParams = {
            sameTraffic: s && s.length > 1 && s[0].sameTrain,
            isSale: k,
            orderIndex: "12306split" === t ? this.data.isTTAndAllSameTrain ? o > 1 ? 2 : 1 : o : "",
            freeSeat: (s || []).map((function(e) {
              return (e.seating || {}).berthSelectable
            })),
            orderID: this.data.planInfo && this.data.planInfo.linkOrderNo || null,
            product: C && C.map((function(e) {
              return {
                skucode: e.skuCode,
                spucode: e.spuCode,
                categoryType: e.categoryType,
                shelfcode: e.shelfCode
              }
            })),
            tdName: a && a.tdName || "",
            productType: this.data.packageProductType,
            ruleCode: this.data.ruleCode
          }, ["TT", "T", "FF", "FT", "TF", "TB", "BT", "TTT"].includes(n)) {
          var v = u({
            channelType: (0, y.getIsEticketStatus)(C) ? "电子客票" : "12306电子票",
            trafficType: a.trafficType,
            tdName: a.tdName,
            refId: i,
            planCode: r
          }, this.pushEventParams, {
            orderType: c
          });
          "2" === m.isFromFlight && (v.kktraceid = m.kktraceid, v.position = m.position, v.label = m.label, v.pt = d, Object.assign(v, u({}, l))), a.tcDuomaiInfo && a.tcDuomaiInfo.buyMoreCity && (v.buyMoreCity = a.tcDuomaiInfo.buyMoreCity, v.sameTraffic = !0, v.trafficType = 1 == a.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), "FF" === n && (v.inrefid = this.options.inrefid || "");
          var x = "";
          if (["TT", "TTT"].includes(n)) {
            var S = "";
            Array.isArray(s) && s.length > 0 && s.every((function(e) {
              return e && e.sameTrain
            })) && (S = 2 == s.length ? "same_train" : "three_same_train", s[0].seating && [2, 3].includes(s[0].seating.flag) && (S = "buymore_" + S), s[s.length - 1].seating && [2, 3].includes(s[s.length - 1].seating.flag) && (S += "_buymore")), this.data.trackCache.category = S
          }
          v.category = this.data.trackCache.category, ne.pushEvent("hxwx-new-txy-submit-show", v), x = "12306电子票", C.some((function(e) {
            return e.extendInfo && !e.extendInfo.attach12306
          })) && (x = "电子客票");
          var D = u({
            fromCity: a.fromCity,
            trafficType: a.trafficType,
            toCity: a.toCity,
            fromDate: (a.fromDateTime || "").split(" ")[0],
            channelType: x,
            tdName: a.tdName,
            refId: i,
            planCode: r
          }, this.pushEventParams, {
            orderType: c,
            product: C.map((function(e) {
              return {
                skucode: e.skuCode,
                spucode: e.spuCode,
                categoryType: e.categoryType,
                shelfcode: e.shelfCode
              }
            })),
            outrefId: this.options.outRefid || "",
            internationalTraffic: this.data.isLaosTrain,
            subType: this.options.subType || "",
            seatType: (a.trafficInfos || []).map((function(e) {
              return (e.seating || {}).seatName || ""
            })),
            inrefid: this.options.inrefid || "",
            category: this.data.trackCache.category
          });
          if ("FF" == n) {
            var I = this.book1_5 && this.book1_5.pVal || {};
            if (D = u({}, D, I, {
                deductPrice: h && h.deduction ? h.deduction : 0
              }), "2" === m.isFromFlight) {
              var w = T.filter((function(e) {
                  return e.cabin && e.cabin.marketingSubsidyInfo && e.cabin.marketingSubsidyInfo.subsidyAmount > 0
                })) || [],
                A = T.map((function(e) {
                  return e.cabin && e.cabin.marketingSubsidyInfo && e.cabin.marketingSubsidyInfo.strategyId
                })) || [],
                F = T.map((function(e) {
                  return e.cabin && e.cabin.marketingSubsidyInfo && e.cabin.marketingSubsidyInfo.ruleUniqueCode
                })) || [];
              D.kktraceid = m.kktraceid, D.kktraceid = m.kktraceid, D.position = m.position, D.label = m.label, D.flightNumber = m.flightNumber || "", D.flightMinPrice = m.flightMinPrice || "", D.trafficNo1 = s[0].trafficNo || "", D.trafficNo2 = s[1].trafficNo || "", D.fromStationCode1 = s[0].fromStationCode || "", D.toStationCode1 = s[0].toStationCode || "", D.fromStationCode2 = s[1].fromStationCode || "", D.toStationCode2 = s[1].toStationCode || "", D.fromDateTime1 = s[0].fromDateTime || "", D.toDateTime1 = s[0].toDateTime || "", D.fromDateTime2 = s[1].fromDateTime || "", D.toDateTime2 = s[1].toDateTime || "", D.pt = d, D.qzTag = h && h.deduction ? 2 : 1, D.Tag = f, D.marketingSubsidy = w.length ? "Y" : "N", D.strategyId = A, D.ruleUniquecode = F, Object.assign(D, u({}, l, {
                trafficType: a.trafficType
              }))
            }
            D.lsd = T.map((function(e) {
              return e.serialNo
            }))
          }
          if (["TT", "TTT"].includes(n)) {
            var N = this.addTTEventParams() || {},
              _ = (a.trafficInfos || []).some((function(e) {
                return e.oldFlag
              })),
              B = P.trainStore.getStore("commonTrack") || {};
            B.loginDetail = (0, p.getLoginDetailTrack)(), D = u({}, D, {
              isSale: k
            }, N, {
              segmentType: m.segmentType || "",
              channelCode: m.channelCode || ""
            }, B, {
              olderseat: _
            })
          }
          this.data.isTTAndAllSameTrain && (D.trafficType = "TT_TT"), a.tcDuomaiInfo && a.tcDuomaiInfo.buyMoreCity && (D.buyMoreCity = a.tcDuomaiInfo.buyMoreCity, D.sameTraffic = !0, D.trafficType = 1 == a.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), a.isT_TG && (D.trafficType = 3 === (a.trafficInfos || []).length ? "T_T_G" : "TG", D.planCode = "050002"), s && 3 == s.length && (D.allTicketInfo = s.map((function(e) {
            return {
              ticketPrice: (e.seating || {}).price + ""
            }
          }))), getApp().globalData._hxBk1MaxDiscountAmount && (D.B1youhuiTag = "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元"), this.pushCommonEvent("hxwx-new-txy-show", D)
        }
        "prebook" !== t && ["TT", "TTT", "FF"].includes(n) || ne.pushEvent("hxwx-new-txy-yhmk-hcpdjq-show", {
          trafficType: a.trafficType
        }), this.trackByIflightLoaded()
      }, I.initCoupon = r(e().mark((function t() {
        var a, n, i, r, s, o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = this.data, n = a.bookType, i = a.transferType, r = a.multiFlag, s = a.isPriceNormalization, o = a.is12306Split, c = a.splitToMerge, !o || c) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              "prebook" === n || ["TB", "BT", "TTT"].includes(i) || r || "TT" === i && this.data.noBianjieEntranceTTBoolean || s ? this.initTrainCoupon() : i.indexOf("F") > -1 ? ("FF" !== i && this.initTrainCoupon(), this.initFlightCoupon()) : ["TI", "IT"].includes(i) && (this.initTrainCoupon(), this.initFlightCoupon());
            case 4:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.initTrainCoupon = r(e().mark((function t() {
        var a, n, r, s, o, c, d, l, h, f, p, g, T, m, C, y;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = this.data, n = a.routes, r = a.is12306Split, s = a.routeIndex, o = a.bookType, c = a.isTTAndAllSameTrain, a.multiFlag, d = a.planInfo, l = a.transferType, h = (d || {}).isT_TG, this.setData({
                  trainCoupon: ""
                }), n && Array.isArray(n) && n.length) {
                e.next = 5;
                break
              }
              return e.abrupt("return");
            case 5:
              return f = new Map([
                ["1", "1"],
                ["5", "B"],
                ["3", "C"],
                ["6", "H"],
                ["4", "G"],
                ["9", "P"],
                ["8", "K"],
                ["7", "A"]
              ]), p = this.data.passengers.map((function(e) {
                return u({}, e, {
                  cardType: f.get(e.cardType) || ""
                })
              })), g = ae.getTrainUser() || {}, T = this.selectComponent("#trainCoupon"), e.next = 11, T.getTrainCoupon({
                passengers: p,
                loginInfo: g,
                routes: [].concat(i(n.filter((function(e) {
                  return "T" === e.routeType
                })))),
                is12306Split: r,
                routeIndex: s,
                bookType: o,
                isTTAndAllSameTrain: c,
                transferType: l,
                isT_TG: h,
                allAddValue: this.getShelfAll()
              });
            case 11:
              m = "暂无可用", (C = T.data.voucherList.filter((function(e) {
                return !e.isDisabled
              }))).length && (m = C.length + "张可用"), this.setData({
                trainCouponText: m,
                enableCouponCount: C
              }), ("TTT" == l || "TT" == l) && (C.sort((function(e, t) {
                return t.price - e.price
              })), (y = this.selectComponent("#submitOrder")) && ne.pushEvent("hxwx-new-txy-yhmk-hcpdjq-show", {
                isUsable: C.length ? 1 : 0,
                maxUsableAmount: C.length ? C[0].price : 0,
                Price: {
                  Total: y.data.totalPrice,
                  coupondiscount: 0,
                  milediscount: 0
                },
                trafficType: d.trafficType
              }));
            case 16:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.initFlightCoupon = r(e().mark((function t() {
        var a, n, r, s, o, c, u, d, l, h, f, p, g, T, m, C, y, b = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = this.data, n = a.passengers, r = void 0 === n ? [] : n, s = a.routes, o = a.tempSerialId, c = a.flightCoupon, u = a.packageProduct, d = a.trueUnionFlightFlag, l = a.planInfo, h = a.flightCouponStatus, f = a.packageProductType, p = a.tempInfos, !h) {
                e.next = 5;
                break
              }
              return (g = this.selectComponent("#coupon")) && g.initFlightComPonent(r, s, o, f, d, l, p, this.getPsgType), e.abrupt("return");
            case 5:
              if (T = this.selectComponent("#flightCoupon")) {
                e.next = 9;
                break
              }
              return this.setData({
                flightCoupon: "",
                flightCouponText: "暂无可用",
                flightCouponCount: 0
              }), e.abrupt("return");
            case 9:
              return e.prev = 9, m = ["TI", "IT"].includes(this.data.transferType) ? "I" : "F", e.next = 13, T.getFlightCoupon({
                passengers: r,
                routes: [].concat(i(s.filter((function(e) {
                  return e.routeType === m
                })))),
                tempSerialId: o,
                packageProduct: u,
                tempInfos: p,
                cb: this.getPsgType
              });
            case 13:
              C = "暂无可用", y = 0, T.data.voucherList.length && (C = T.data.voucherList.length + "张可用", y = T.data.voucherList.length), this.setData({
                flightCoupon: "",
                flightCouponText: C,
                flightCouponCount: y
              }, (function() {
                "" != c && b.setPriceDetail()
              })), e.next = 23;
              break;
            case 19:
              e.prev = 19, e.t0 = e.catch(9), console.error("获取机票代金券失败:", e.t0), this.setData({
                flightCoupon: "",
                flightCouponText: "暂无可用",
                flightCouponCount: 0
              });
            case 23:
            case "end":
              return e.stop()
          }
        }), t, this, [
          [9, 19]
        ])
      }))), I.initTISeatProduct = function() {
        var t = r(e().mark((function t(a, n) {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                this.setData({
                  iflightSeatProduct: n.iflightSeatProduct || {}
                });
              case 1:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, a) {
          return t.apply(this, arguments)
        }
      }(), I.handleCheckTrainCoupon = function() {
        this.setData({
          isShowTrainCoupon: !0
        })
      }, I.handleChooseCoupon = function(e) {
        var t = this,
          a = this.data,
          n = a.transferType,
          i = (a.multiFlag, a.enableCouponCount),
          r = a.useTTMiles,
          s = a.loginProSelectedData,
          o = e.detail || "",
          c = "暂不使用优惠券";
        if (o) {
          this.guideToDiscoutAfterCoupon(), c = "-" + o.unit + o.price;
          var d = this.data.priceData || [],
            l = this.data.useTTMiles,
            h = this.data.bookType,
            f = this.data.routeIndex,
            g = this.data.splitToMerge,
            T = this.data.isTTAndAllSameTrain,
            m = (0, y.computeDiscountsRouteIndex)({
              priceData: d,
              coupon: o,
              mileDiscount: l,
              bookType: h,
              routeIndex: f,
              loginPromition: s,
              splitToMerge: g,
              isTTAndAllSameTrain: T
            });
          if (m ? this._discountsList = m : (m = this._discountsList).couponUseIndex = -1, -1 === m.couponUseIndex) return void(0, p.toast)("当前已选优惠总金额超过票价，无法选择优惠");
          var C = m.ttMilesUseIndex,
            b = m.couponUseIndex,
            k = m.loginPromitionIndex;
          b > 0 && (o.segmentIndex = b), C > 0 && this.setData({
            "useTTMiles.routeIndex": C
          }), k > 0 && this.setData({
            "loginProSelectedData.routeIndex": k
          })
        }
        var v = {
          trafficType: this.data.trafficType
        };
        if ("TTT" == n || "TT" == n) {
          var x = i || [];
          x.sort((function(e, t) {
            return t.price - e.price
          }));
          var S = this.selectComponent("#submitOrder");
          S && (v = u({
            isUsable: x.length ? 1 : 0,
            maxUsableAmount: x.length ? x[0].price : 0,
            Price: {
              Total: S.data.totalPrice,
              coupondiscount: o.price || 0,
              milediscount: (r || {}).discount || 0
            }
          }, v))
        }
        ne.pushEvent("hxwx-new-txy-yhmk-hcpdjq-click", v), this.setData({
          trainCoupon: o,
          trainCouponText: c
        }, (function() {
          t.setPriceDetail()
        }))
      }, I.handleChooseFlightCoupon = function(e) {
        var t = this,
          a = e.detail || "",
          n = "暂不使用优惠券",
          i = "CASH" == a.goodsType;
        a && (n = (i ? "乘机后返" : "-") + a.unit + a.price), "FF" === this.data.transferType && ne.pushEvent("book2_空空B2填写页", {}, "B2优惠金额变化", "book2"), this.setData({
          flightCoupon: a,
          flightCouponText: n
        }, (function() {
          t.setPriceDetail()
        }))
      }, I.handleNewChooseCoupon = function(e) {
        var t = this,
          a = this.data.routes,
          n = e.detail || "",
          i = a.filter((function(e) {
            return "F" == e.routeType || "I" == e.routeType
          }));
        n && (n.segmentIndex = i[0].stageNo), this.setData({
          flightCoupon: n
        }, (function() {
          t.setPriceDetail()
        }))
      }, I.isNeedPriceDetail = function() {
        var e = this.data,
          t = e.transferType,
          a = e.bookType,
          n = e.multiFlag,
          i = e.isTTAndAllSameTrain,
          r = e.planInfo;
        return "TT" !== t || "prebook" === a || n || !!i || ["TTT", "TT"].includes(t) && this.data.noBianjieEntranceTTBoolean || r.isT_TG || r.isHxYuYue
      }, I.parseShelfData = function(e) {
        var t = e.shelfCode,
          a = e.products;
        if (a.length) {
          var n = a[0] || {},
            i = n.salePrice,
            r = n.extendInfo,
            s = n.skuCode,
            o = n.spuCode,
            c = n.categoryType,
            d = r || {},
            l = d.maxDay,
            h = d.minDay,
            f = d.unit,
            p = d.configTextList,
            g = d.insuranceIntroduce,
            T = d.compensateNotice,
            m = d.compensateNoticeUrl,
            C = void 0 === m ? "" : m;
          return "9011" === c && T && ["FT", "TF", "BT", "TB"].includes(this.data.transferType) ? p.productServiceDes = T + C : g && (p.productServiceDes = r.insuranceIntroduce = (0, v.handleInsuranceIntroduce)({
            insuranceIntroduce: g,
            shelfCode: t
          })), u({}, n, {
            products: a,
            shelfCode: t,
            saleInfo: [{
              salePrice: i,
              unit: f,
              maxDay: l,
              minDay: h,
              skuCode: s,
              spuCode: o
            }],
            configTextList: p || {}
          })
        }
      }, I.onClearAllAddValue = function() {
        var e = this.data,
          t = e.allShelfPageInfoList,
          a = e.allAddValue;
        if (!e.passengers.length) {
          a = a.filter((function(e) {
            return !t[e.shelfCode]
          }));
          var n = this.selectComponent("#topService");
          n && n.onClearShowIncreaseData(), this.__autoBindShelf = [], this.__autoBindSign = "", this.setData({
            allAddValue: a
          })
        }
      }, I.setHuoxShowPoint = function() {
        var e = this.data,
          t = e.transferType,
          a = e.passengers,
          n = e.insuranceShelfData,
          i = e.increaseProducts;
        if (a && a.length > 0 && ["TF", "FT", "BT", "TB"].indexOf(t) > -1) {
          var r = n.concat(i);
          if (r.length) {
            var s = r.map((function(e) {
              return e.products && e.products.length ? e.products[0] : e
            }));
            this.sethuoxPoint("hxwx-new-txyzengzhi-show", s, !0)
          }
          if (i.length) {
            var o = i.map((function(e) {
              return e.products && e.products.length ? e.products[0] : e
            }));
            this.sethuoxPoint("huox-zengzhi-show", o, !0, {
              position: 3
            })
          }
        }
      }, I.findShelfCode = function(e, t, a) {
        var n = "";
        for (var i in a = a || {})
          if (a[i] && a[i].length && a[i][0].showPosition == e && a[i][0].sceneCodes && a[i][0].sceneCodes.length && a[i][0].sceneCodes.indexOf(t) > -1) {
            n = i;
            break
          } return n
      }, I.fetchAutoBindShelf = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c, u, d, l, h, f, p, g, T;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n = this.data, i = n.passengers, r = void 0 === i ? [] : i, s = n.routes, o = void 0 === s ? [] : s, c = n.loginInfo, u = n.bookType, d = n.planInfo, l = void 0 === d ? {} : d, h = o.length > 0 && o.every((function(e) {
                    return "T" === e.routeType
                  })), f = !this.isNeedPriceDetail || this.isNeedPriceDetail(), h && r.length && f && !(0, x.isGrabOrPrebookScene)({
                    bookType: u,
                    planInfo: l,
                    routes: o
                  })) {
                  e.next = 7;
                  break
                }
                return this.__autoBindShelf = [], this.__autoBindSign = "", e.abrupt("return");
              case 7:
                if (p = r.map((function(e) {
                    return e.cardNo
                  })).join(",") + "|" + o.map((function(e) {
                    return e.trafficNo
                  })).join(","), this.__autoBindSign !== p || !(this.__autoBindShelf || []).length) {
                  e.next = 10;
                  break
                }
                return e.abrupt("return");
              case 10:
                return this.__autoBindSign = p, g = r.map((function(e) {
                  return {
                    passengerType: e.buyType || e.pType,
                    birthday: e.birthday,
                    idType: e.cardType,
                    idCard: e.cardNo
                  }
                })), e.next = 14, (0, x.requestAutoBindShelf)({
                  shelfCode: x.AUTO_BIND_SHELF_CODE.BOOK2,
                  reqSource: 3,
                  passengers: g,
                  tripSegments: this.getRouteInfo(),
                  login12306: c && c.isLogin ? 1 : 0
                });
              case 14:
                T = e.sent, this.__autoBindShelf = T || [], !a && this.setPriceDetail && this.setPriceDetail();
              case 17:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.initShelfInfo = function() {
        var t = r(e().mark((function t(a, n) {
          var i, r, s, o, c, d, l, h, f, p, g, T, C, y, b, k, x, S, P, D, I, w, A, F, N, _, B, X, M, E, H, L, O, j, R = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (this.onClearAllAddValue(), this.setHuoxShowPoint(), i = this.data.multiFlag && !this.data.planInfo.threeTrainSplit || "TTT" === this.data.transferType, !(this.__isInit && this.isNeedPriceDetail() || i) || this.data.isTI) {
                  e.next = 7;
                  break
                }
                if ("A" === this.data.fourthTrainAB && this.data.isTTAndAllSameTrain || this.data.doubleBtn3AB) {
                  e.next = 7;
                  break
                }
                return this.setData({
                  doubleBtnIsInit: !0
                }), e.abrupt("return");
              case 7:
                return this.data.treeRoutesShelfProducts && this.data.treeRoutesShelfProducts.length && (r = this.data.treeRoutesShelfProducts[0] || {}, s = r.products || [], this.selectTRShelf({
                  detail: {
                    item: s[0],
                    curChecked: !1,
                    skipRefresh: !0
                  }
                })), e.next = 10, this.getShelfInfoData();
              case 10:
                if (e.t0 = e.sent, e.t0) {
                  e.next = 13;
                  break
                }
                e.t0 = {};
              case 13:
                for (o = e.t0, c = this.data, d = c.is12306Split, l = c.transferType, h = c.bookType, f = c.multiFlag, p = c.passengers, g = c.choosedSeatShelf, c.shelfETicketSeat, T = c.isTTAndAllSameTrain, C = c.isTI, c.allAddValue, y = [], b = [], k = [], d && !T && (y = o["HX-WECHAT-CX-HX-DDTX-P3"] || []), ("prebook" === h || this.data.planInfo.isT_TG || this.data.planInfo.isHxYuYue) && (b = (o["HX-WECHAT-CX-HX-DDTX-W13"] || []).map((function(e) {
                    return R.parseShelfData(e)
                  })), console.log("prebookShelf", b)), "TT" != l || T || (k = (o["HX-WECHAT-CX-HX-DDTX-P19"] || []).map((function(e) {
                    return (e.products || []).map((function(e) {
                      e.acceptOtherSeat = !0
                    })), R.parseShelfData(e)
                  }))), x = [], S = [], P = [], D = void 0, I = void 0, "FF" == l && o ? (this.book1_5 && "B" == this.book1_5.huixingSceneChange ? (w = this.findShelfCode("Tile", "NORMAL_XG", o), x = o[w] && o[w][0] && o[w][0].products, A = this.findShelfCode("Products", "NORMAL_XG", o), S = o && o[A] && o[A]) : (x = o["HX-WECHAT-CX-HX-DDTX-P1"] && o["HX-WECHAT-CX-HX-DDTX-P1"][0] && o["HX-WECHAT-CX-HX-DDTX-P1"][0].products, S = o && o["HX-WECHAT-CX-HX-DDTX-P2"] && o["HX-WECHAT-CX-HX-DDTX-P2"]), S && S.sort((function(e, t) {
                    return e.priority - t.priority
                  })), S && S.map((function(e) {
                    e.products.sort((function(e, t) {
                      return e.priority - t.priority
                    })), P.push({
                      products: e.products,
                      shelfCode: e.shelfCode,
                      categoryType: e.categoryType,
                      categoryName: e.categoryName
                    })
                  }))) : "TB" == l || "BT" == l || "TF" == l || "FT" == l ? (["HX-WECHAT-CX-HX-DDTX-P10", "HX-WECHAT-CX-HX-DDTX-P11"].forEach((function(e) {
                    var t = o && o[e] && o[e][0] && o[e][0].products && o[e][0].products[0];
                    t && x.push(u({
                      shelfCode: e
                    }, t))
                  })), o && o["HX-WECHAT-CX-HX-DDTX-W12"] && o["HX-WECHAT-CX-HX-DDTX-W12"][0] && (D = this.parseShelfData(o["HX-WECHAT-CX-HX-DDTX-W12"][0])), o && o["HX-WECHAT-CX-HX-DDTX-W14"] && o["HX-WECHAT-CX-HX-DDTX-W14"][0] && (I = this.parseShelfData(o["HX-WECHAT-CX-HX-DDTX-W14"][0])), ("FT" == l || "TF" == l) && ((F = o && o["HX-WECHAT-CX-HX-DDTX-P15"]) && F.map((function(e) {
                    var t = e.products && e.products[0] || {};
                    R.setFFPoint("hjlcfy-book2-show", t), P.push({
                      products: e.products,
                      shelfCode: e.shelfCode,
                      categoryType: e.categoryType,
                      categoryName: e.categoryName
                    })
                  })))) : C && ((N = o["HX-TC-HX-DDTX-P1"]) && N.length && (_ = [], N.forEach((function(e) {
                    ne.shortObj(e, "products", []).forEach((function(t) {
                      _.push(u({}, e, t))
                    }))
                  })), this.setData({
                    allAddValue: _
                  }))), B = x && x.map((function(e) {
                    var t = e || {},
                      a = t.salePrice,
                      n = t.extendInfo,
                      i = t.skuCode,
                      r = t.spuCode,
                      s = t.shelfCode,
                      c = t.segmentKeys,
                      d = t.categoryType,
                      h = n || {},
                      f = h.maxDay,
                      p = h.minDay,
                      g = h.unit,
                      T = h.configTextList,
                      m = h.insuranceIntroduce,
                      C = h.compensateNotice,
                      y = h.compensateNoticeUrl,
                      b = void 0 === y ? "" : y;
                    if ("9011" === d && C && ["FT", "TF", "BT", "TB"].includes(l) ? T.productServiceDes = C + b : m && (T.productServiceDes = n.insuranceIntroduce = (0, v.handleInsuranceIntroduce)({
                        insuranceIntroduce: m,
                        shelfCode: e.shelfCode
                      })), T.salePointSummary && ["HX-WECHAT-CX-HX-DDTX-P10", "HX-WECHAT-CX-HX-DDTX-P11"].indexOf(e.shelfCode) > -1) {
                      var k = T.salePointSummary.match(/(￥?\d*.)$/);
                      k && (e.customSalePointSummary = {
                        before: T.salePointSummary.substr(0, T.salePointSummary.length - k[0].length),
                        after: k[0]
                      })
                    }
                    R.book1_5 && "B" == R.book1_5.huixingSceneChange ? [R.findShelfCode("Tile", "NORMAL_XG", o), R.findShelfCode("Products", "NORMAL_XG", o)].includes(s) && "FF" === l && Array.isArray(c) && (e.emptyDay = !0) : ["HX-WECHAT-CX-HX-DDTX-P1", "HX-WECHAT-CX-HX-DDTX-P2"].includes(s) && "FF" === l && Array.isArray(c) && (e.emptyDay = !0);
                    return u({
                      saleInfo: [{
                        salePrice: a,
                        unit: g,
                        maxDay: f,
                        minDay: p,
                        skuCode: i,
                        spuCode: r
                      }],
                      configTextList: T
                    }, e)
                  })) || [], X = [], M = new Map, this.insuranceTypes = B, E = function(e) {
                    if (M.has(B[e].insuranceType)) {
                      var t = X.findIndex((function(t) {
                        return t.insuranceType == B[e].insuranceType
                      }));
                      X[t].saleInfo.push(B[e].saleInfo[0]), X[t].saleInfo[0].checked = !0
                    } else M.set(B[e].insuranceType, !0), X.push(B[e])
                  }, H = 0; H < B.length; H++) E(H);
                L = this.data.routes && this.data.routes.filter((function(e) {
                  return "4" == e.seating.flag
                })).length > 0, X.forEach((function(e) {
                  var t = {
                    salePointSummary: e.configTextList.salePointSummary || "",
                    salePointSummary1: e.configTextList.salePointSummary1 || "",
                    salePointSummary2: e.configTextList.salePointSummary2 || ""
                  };
                  if (e.extendInfo.sellingPoint)
                    for (var a in e.extendInfo.sellingPoint)
                      for (var n in t) t[n] && (t[n] = t[n].replace(a, '<span class="light-txt">' + e.extendInfo.sellingPoint[a] + "</span>"));
                  for (var i in e.subTitleInfo = [], t) t[i] && ("salePointSummary" == i && "FF" == l ? e.salePointSummaryFFSubTitle = t[i] : e.subTitleInfo.push(t[i]));
                  if (e.configTextList && e.configTextList.salePointSummaryV1) {
                    e.subTitleInfo = [];
                    var r = e.configTextList.salePointSummaryV1 || [],
                      s = r.map((function(e) {
                        return e.text
                      })).join(" | ");
                    r.forEach((function(e) {
                      var t = e.highLight;
                      s = s.replace(t, '<span class="light-txt">' + t + "</span>")
                    })), e.salePointSummaryV1 = s
                  }
                })), p && p.length > 0 && ["TF", "FT", "BT", "TB"].indexOf(l) > -1 && (X || []).concat(P || []).forEach((function(e) {
                  (0, m.setTrackPoint)("huox-tianxiepagezenzhi-show", "火+x填写页增值-曝光", e.products && e.products.length ? e.products[0] : e)
                })), y && y.length && this.trackNewShelfSeat("show", y[0].products, y[0].shelfCode), k && k.length && this.trackNewShelfSeat("show", k[0].products, k[0].shelfCode), O = !(this.data.planInfo || {}).isT_TG && o["HX-WECHAT-CX-HX-DDTX-P23"], this.setData({
                  allShelfPageInfoList: o,
                  splitShelf: y,
                  insuranceShelfData: X,
                  increaseProducts: P,
                  isTongche: L,
                  prebookShelf: b,
                  insuranceRecommend: D,
                  loginShelf: I,
                  sameVanShelf: k,
                  isChoosedSameVan: !1,
                  shelfMultiOrder: !T && o && o["HX-WECHAT-CX-CKLB-W1"] && o["HX-WECHAT-CX-CKLB-W1"][0] || null,
                  treeRoutesShelfProducts: O
                }), j = [], (g = g || []).forEach((function(e, t) {
                  e.value = e.value || [];
                  var a = 0;
                  e.value.forEach((function(e) {
                    a += e.num
                  })), e.freeXp && 3 == e.type && (a > p.length && n && (e.value = []), j.push(e))
                })), this.setData({
                  choosedSeatShelf: j
                }), this.setPriceDetail(), this.handleDoubleBtn(o), (!f && -1 === ["TB", "BT", "TF", "FT"].indexOf(l) || this.data.isTTAndAllSameTrain && "A" === this.data.fourthTrainAB || this.data.planInfo.isT_TG && "TTT" === l) && this.getSeatList();
              case 46:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, a) {
          return t.apply(this, arguments)
        }
      }(), I.getSeatList = function() {
        var e = this,
          t = [];
        ["HX-WECHAT-CX-HX-DDTX-P4", "HX-WECHAT-CX-HX-DDTX-P5", "HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7", "HX-WECHAT-CX-HX-DDTX-P8", "HX-WECHAT-CX-HX-DDTX-P20"].map((function(a) {
          e.data.allShelfPageInfoList[a] && e.data.allShelfPageInfoList[a].length > 0 && t.push(e.data.allShelfPageInfoList[a][0])
        }));
        var a = this.data,
          n = a.choosedSeatShelf,
          i = a.is12306Split,
          r = (a.transferType, a.isTTAndAllSameTrain, a.trafficType, a.passengers),
          s = void 0 === r ? [] : r,
          o = a.routeIndex,
          c = void 0 === o ? 1 : o,
          d = a.isCombineBook,
          l = void 0 !== d && d,
          h = a.splitToMergeFalg,
          f = void 0 !== h && h,
          p = [],
          g = [],
          T = [],
          m = [];
        t.map((function(e) {
          var t = e || {},
            a = t.shelfCode,
            i = t.categoryType;
          e.products.map((function(e) {
            var t = ((e || {}).extendInfo || {}).configTextList,
              r = 0,
              s = 0,
              o = 0,
              c = 0;
            (n = n || []).forEach((function(t) {
              3 == t.type && t.freeXp && (t.value = t.value || [], t.value.forEach((function(a) {
                a.skuCode == e.skuCode && a.spuCode == e.spuCode && a.categoryType == e.categoryType && (1 == t.routeIndex ? r = a.num : 2 == t.routeIndex ? s = a.num : 3 == t.routeIndex ? o = a.num : 4 == t.routeIndex && (c = a.num))
              })))
            }));
            var d = u({
              configTextList: t,
              shelfCode: a,
              categoryType: i
            }, e);
            e.segmentKeys.map((function(e) {
              1 == e.segmentIndex ? (r && (d.num = r), p.push(d)) : 2 == e.segmentIndex ? (s && (d.num = s), g.push(d)) : 3 == e.segmentIndex ? (o && (d.num = o), T.push(d)) : 4 == e.segmentIndex && (c && (d.num = c), m.push(d))
            }))
          }))
        }));
        var C = this.data.routes || [],
          y = [p, g, T, m],
          b = i ? this.data.routeIndex > 1 ? [
            [],
            [], T, m
          ] : [p, g, [],
            []
          ] : y,
          k = C.map((function(t, a) {
            var n = 0;
            !["无座", "一等卧", "二等卧", "一人软包", "包厢硬卧", "动卧"].includes(t.seating.seatName) && t.trainClass && "GDC".indexOf(t.trainClass) >= 0 ? n = 1 : ["硬座"].indexOf(t.seating.seatName) > -1 && e.isSameStr("KTZ", t.trainClass) >= 0 ? n = 2 : ["硬卧", "软卧"].indexOf(t.seating.seatName) > -1 && e.isSameStr("KTZ", t.trainClass) >= 0 && (n = 3), ("T" !== t.routeType || t.seating.seats < 1) && (n = 0);
            var i = e.data || {},
              r = i.routeIndex,
              s = i.bookType,
              o = i.isTTAndAllSameTrain,
              c = (i.is12306Split, []);
            c = "12306split" == s && r > 1 ? 3 > r ? g || [] : T || [] : 0 == a ? p || [] : 1 == a ? g || [] : T || [];
            var u = "12306split" == s && e.data.routeIndex > 1 && t.stageNo != e.data.routeIndex ? [] : c;
            o && (u = (b[t.stageNo - 1] || []).filter((function(e) {
              return e.extendInfo && e.extendInfo.attach12306
            })));
            var d = (e.data.planInfo || {}).trafficInfos || [];
            return 3 === d.length && d.every((function(e) {
              return "T" === e.routeType
            })) && (u = c.filter((function(e) {
              return "HX-WECHAT-CX-HX-DDTX-P5" !== e.shelfCode && "HX-WECHAT-CX-HX-DDTX-P4" !== e.shelfCode
            }))), {
              routeIndex: "12306split" == s && e.data.routeIndex > 1 && !e.data.isTTAndAllSameTrain ? e.data.routeIndex : t.stageNo,
              seating: t.seating,
              trafficNo: t.trafficNo,
              trainClass: t.trainClass,
              type: n,
              shelfInfo: u,
              onlineSeatShow: 1 == n && e.onlineSeatShow(t.seating.seatName),
              routeType: t.routeType,
              _isSwitchSeatService: !1
            }
          })),
          v = [];
        if (2 == k.filter((function(e) {
            return 1 == e.type
          })).length ? v = ["优先按指定座席出票，若指定座席无票，将自动分配其他座席"] : (2 == k.filter((function(e) {
            return 2 == e.type
          })).length || 2 == k.filter((function(e) {
            return 3 == e.type
          })).length) && (v = ["无指定座位将转购其他座席(退选座费),退改手续费需自行承担"]), this._mzTipsInfo = v, s && s.length) {
          var x = 1;
          k.filter((function(e) {
            return !(i && !l && !f) || e.routeIndex === c
          })).map((function(e) {
            return e && e.shelfInfo && e.shelfInfo.length ? (e.shelfInfo.forEach((function(e) {
              e._trackPosition = x, x += 1
            })), e) : void 0
          })).reduce((function(e, t) {
            return t && t.shelfInfo && t.shelfInfo.length ? (t.shelfInfo.forEach((function(t) {
              var a = e.find((function(e) {
                return e.some((function(e) {
                  return e.shelfCode == t.shelfCode
                }))
              }));
              a ? a.push(t) : e.push([t])
            })), e) : e
          }), []).forEach((function(t) {
            t && t.length && e.trackNewShelfSeat("show", t, t[0].shelfCode)
          }))
        }
        this.setData({
          shelfETicketSeat: k,
          mzTips: v
        })
      }, I.onlineSeatShow = function(e) {
        var t = {};
        return "一等座" == e || "多功能座" == e || "优选一等" == e ? (t.seatList1 = [{
          seat: "A",
          checked: 0,
          submitSeat: "1A"
        }, {
          seat: "C",
          checked: 0,
          submitSeat: "1C"
        }, {
          seat: "过道"
        }, {
          seat: "D",
          checked: 0,
          submitSeat: "1D"
        }, {
          seat: "F",
          checked: 0,
          submitSeat: "1F"
        }], t.seatList2 = [{
          seat: "A",
          checked: 0,
          submitSeat: "2A"
        }, {
          seat: "C",
          checked: 0,
          submitSeat: "2C"
        }, {
          seat: "过道"
        }, {
          seat: "D",
          checked: 0,
          submitSeat: "2D"
        }, {
          seat: "F",
          checked: 0,
          submitSeat: "2F"
        }]) : "商务座" == e || "特等座" == e ? (t.seatList1 = [{
          seat: "A",
          checked: 0,
          submitSeat: "1A"
        }, {
          seat: "C",
          checked: 0,
          submitSeat: "1C"
        }, {
          seat: "过道"
        }, {
          seat: "F",
          checked: 0,
          submitSeat: "1F"
        }], t.seatList2 = [{
          seat: "A",
          checked: 0,
          submitSeat: "2A"
        }, {
          seat: "C",
          checked: 0,
          submitSeat: "2C"
        }, {
          seat: "过道"
        }, {
          seat: "F",
          checked: 0,
          submitSeat: "2F"
        }]) : "二等座" == e && (t.seatList1 = [{
          seat: "A",
          checked: 0,
          submitSeat: "1A"
        }, {
          seat: "B",
          checked: 0,
          submitSeat: "1B"
        }, {
          seat: "C",
          checked: 0,
          submitSeat: "1C"
        }, {
          seat: "过道"
        }, {
          seat: "D",
          checked: 0,
          submitSeat: "1D"
        }, {
          seat: "F",
          checked: 0,
          submitSeat: "1F"
        }], t.seatList2 = [{
          seat: "A",
          checked: 0,
          submitSeat: "2A"
        }, {
          seat: "B",
          checked: 0,
          submitSeat: "2B"
        }, {
          seat: "C",
          checked: 0,
          submitSeat: "2C"
        }, {
          seat: "过道"
        }, {
          seat: "D",
          checked: 0,
          submitSeat: "2D"
        }, {
          seat: "F",
          checked: 0,
          submitSeat: "2F"
        }]), ne.pushEvent("hxtianxiepage-gdcxuanzuo-show"), t
      }, I.isSameStr = function(e, t) {
        var a = !1;
        for (var n in t)
          if (e.indexOf(t[n]) > -1) {
            a = !0;
            break
          } return a
      }, I.execAutoLogin = function() {
        var e = this;
        return new Promise((function(t) {
          ae.getTrainLogged() && ae.getTrainUser() ? t() : ae.newtrainlogin1({
            type: 6,
            password: "********",
            isloading: !1
          }, (function() {
            t()
          }), {
            scope: e
          })
        }))
      }, I.split12306RouteIndex2 = function() {
        var t = r(e().mark((function t(a) {
          var i = this;
          return e().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return wx.showLoading(), t.next = 3, (0, f.handleTempData)({
                  handleType: 1,
                  soleKey: a.soleKey
                }).then(function() {
                  var t = r(e().mark((function t(a) {
                    var r, s, o, c, u, d, l;
                    return e().wrap((function(e) {
                      for (;;) switch (e.prev = e.next) {
                        case 0:
                          if (wx.hideLoading(), r = a.data, 200 !== a.code || !r || !r.handleData) {
                            e.next = 15;
                            break
                          }
                          return s = ae.getTrainUser(), (o = s && s.username) && ne.setStorage("train.selectPassengerListNew_" + o, []), c = r.handleData || {}, u = c.allAddValue, d = n(c, ["allAddValue"]), l = (d || {}).sessionId, i.resetSessionId(l), C.default.set("book1_5", {
                            allAddValue: u || [],
                            planInfo: d,
                            isNightOrder: !1,
                            threeSameTrain: c.orderTags && c.orderTags.indexOf("107") > -1
                          }), e.next = 13, i.execAutoLogin();
                        case 13:
                          e.next = 16;
                          break;
                        case 15:
                          wx.showToast({
                            title: "来晚啦，第二程订单已失效～",
                            icon: "none"
                          });
                        case 16:
                        case "end":
                          return e.stop()
                      }
                    }), t, i)
                  })));
                  return function(e) {
                    return t.apply(this, arguments)
                  }
                }());
              case 3:
              case "end":
                return t.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.goto12306PassengerList = function() {
        this.setData({
          backLoginAlert: {
            visible: !1
          }
        }), this.passengerCmp && this.passengerCmp.goFXPassenger(!0)
      }, I.checkTC12306Passenger = r(e().mark((function t() {
        var a, n, i, r, s, o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = this.selectedPassengerCache, wx.showLoading(), n = ae.getTrainUser() || {}, e.next = 5, (0, T.get12306PassengerList)({
                username: n.username
              }).then((function(e) {
                return ne.shortObj(e, "data.passengerList", [])
              }));
            case 5:
              if (i = e.sent, r = i.filter((function(e) {
                  return 1 == e.status && 1 == e.mobileStatus
                })), s = [], Array.isArray(a) && Array.isArray(r) && (o = r.map((function(e) {
                  var t = e.cardNo || "",
                    a = e.passengerType || "",
                    n = e.passengerName || "",
                    i = t.indexOf("*") > -1,
                    r = t.slice(0, 4),
                    s = t.slice(-3);
                  return {
                    cardNo: t,
                    noMaskStart: r,
                    noMaskEnd: s,
                    passengerType: a,
                    passengerName: n,
                    isMasked: i
                  }
                })), a.forEach((function(e) {
                  var t = e.cardNo || "",
                    a = e.cardType || "",
                    n = e.pType || "",
                    i = e.name || "",
                    r = t.slice(0, 4),
                    c = t.slice(-3),
                    u = !1;
                  o.forEach((function(e) {
                    if (1 == a && e.isMasked) {
                      if (n === e.passengerType && i === e.passengerName && r === e.noMaskStart && c === e.noMaskEnd) return void(u = !0)
                    } else if (t && e.cardNo && t === e.cardNo && n === e.passengerType && i === e.passengerName) return void(u = !0)
                  })), u || s.push(e)
                }))), c = {
                  max: {
                    title: "12306乘客已达上限",
                    mainText: "前往乘客列表",
                    message: "12306乘客人数已达上限无法下单，如需继续下单，请前往乘客列表页重新添加乘客"
                  },
                  err: {
                    title: "添加乘客异常",
                    mainText: "前往乘客列表",
                    message: "添加12306乘客异常，如需继续下单，请前往乘客列表页重新添加或进行乘客核验"
                  }
                }, !(s.length > 0)) {
                e.next = 33;
                break
              }
              if (!(s.length > 4)) {
                e.next = 18;
                break
              }
              return wx.hideLoading(), this.setData({
                backLoginAlert: u({
                  visible: !0
                }, c.err)
              }), this.clearPassengers(), e.abrupt("return", !1);
            case 18:
              if (!(i.length + s.length > 15)) {
                e.next = 25;
                break
              }
              return wx.hideLoading(), this.setData({
                backLoginAlert: u({
                  visible: !0
                }, c.max)
              }), this.clearPassengers(), e.abrupt("return", !1);
            case 25:
              return e.next = 27, this.registerTC12306Passenger(s);
            case 27:
              if (e.sent.success) {
                e.next = 33;
                break
              }
              return wx.hideLoading(), this.setData({
                backLoginAlert: u({
                  visible: !0
                }, c.err)
              }), this.clearPassengers(), e.abrupt("return", !1);
            case 33:
              return wx.hideLoading(), e.abrupt("return", !0);
            case 35:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.registerTC12306Passenger = function(e) {
        if (!Array.isArray(e) || 0 === e.length) return Promise.resolve({
          success: !0,
          results: []
        });
        var t = this.isLogin() ? ae.getTrainUser().username : "";
        return Promise.all(e.map((function(e) {
          return function(e) {
            var a = {
              name: e.name,
              type: e.pType,
              cardType: e.cardType,
              cardNo: e.cardNo,
              expiryDate: e.certActiveTimeStr || "",
              OperationTypeId: "1",
              country: e.nationalityCode || "CN",
              bornDate: e.birthday || (e.cardNo && e.cardNo.length >= 14 ? e.cardNo.slice(6, 10) + "-" + e.cardNo.slice(10, 12) + "-" + e.cardNo.slice(12, 14) : ""),
              sex: e.sex ? 1 == e.sex ? "M" : "F" : e.cardNo && e.cardNo.length > 16 ? parseInt(e.cardNo.substr(16, 1)) % 2 == 1 ? "M" : "F" : "",
              username: t,
              email: "",
              postcode: "",
              Address: "",
              telephone: e.contactPhone,
              mobile: e.contactPhone,
              StuInfo: null
            };
            return (0, T.passengerAddAPI)(a)
          }(e)
        }))).then((function(e) {
          return {
            success: e.every((function(e) {
              if (!e || !e.data) return !1;
              var t = e.data,
                a = t.success,
                n = t.passenger;
              return !1 !== a && n && "1" === String(n.mobileStatus) && "1" === String(n.status)
            })),
            results: e
          }
        })).catch((function(e) {
          return {
            success: !1,
            results: [],
            error: e
          }
        }))
      }, I.handleLoginBack = r(e().mark((function t() {
        var a, n, r, s, o, c, d, l, h = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!this.data.isBackLogin || !this._isFromBackLogin) {
                e.next = 16;
                break
              }
              if (this._isFromBackLogin = !1, this._isFromPassengerList = !1, !this.isLogin()) {
                e.next = 15;
                break
              }
              return e.next = 6, this.handleQueryPromotionInfo();
            case 6:
              return e.next = 8, this.checkTC12306Passenger();
            case 8:
              if (!e.sent) {
                e.next = 15;
                break
              }
              a = ae.getTrainUser(), n = a && a.username || "TC", this.selectedPassengerCache.forEach((function(e) {
                e.is12306 = !0
              })), ne.setStorage("train.selectPassengerListNew_" + n, this.selectedPassengerCache), this.setData({
                foreHideBeancurd: !0,
                passengers: this.selectedPassengerCache,
                isPassengerChange: !1
              }), this._hxHandleBackSubmit ? (this._hxHandleBackSubmit = !1, r = this._hxHandleBackSubmitEvent, this._hxHandleBackSubmitEvent = void 0, this.handleSubmit(r)) : this._hxHandleBackNext && (this._hxHandleBackNext = !1, this.handleNextStep());
            case 15:
              return e.abrupt("return");
            case 16:
              if (!(s = ne.getStorage("hx_cache_kyfw_shelf")) || "hxLoginKp_forgetpswd" !== s._from || "HX-WECHAT-CX-HX-12306PG-P4" !== s.shelfCode) {
                e.next = 34;
                break
              }
              if (o = s.productCategories || [], c = o && o.length ? o[0].products : [], d = this.data.allAddValue || [], !(c && c.length && c[0])) {
                e.next = 34;
                break
              }
              if (!c[0].extendInfo || c[0].extendInfo.attach12306 || this.isLogin()) {
                e.next = 34;
                break
              }
              return l = d.filter((function(e) {
                return e && "5y12306yjyd" !== e.huiXingMutexCode && "0y12306fkyd" !== e.huiXingMutexCode
              })), c.forEach((function(e) {
                return e.shelfCode = s.shelfCode
              })), this.data.bookType = "12306login", this.data.is12306Split = !1, this.data.is12306splitToCombine = !1, this.data.allAddValue = [].concat(i(l), i(c)), this.data.splitToMergeFalg = !1, this.setData({
                bookType: this.data.bookType,
                is12306Split: this.data.is12306Split,
                is12306splitToCombine: this.data.is12306splitToCombine,
                allAddValue: this.data.allAddValue,
                splitToMergeFalg: this.data.splitToMergeFalg
              }), ne.removeStorage("hx_cache_kyfw_shelf"), this.initTitle(this.data.transferType), e.abrupt("return");
            case 34:
              if (!this.__isToLogin) {
                e.next = 41;
                break
              }
              if (this.__isToLogin = !1, s || this.isLogin()) {
                e.next = 38;
                break
              }
              return e.abrupt("return");
            case 38:
              this.setData({
                isShowLogin: !1
              }, (function() {
                if (s) {
                  ne.removeStorage("hx_cache_kyfw_shelf");
                  var e = s.shelfCode,
                    t = s.productCategories;
                  if (t.length) {
                    var a = t[0].products;
                    if (a.length) {
                      var n = a[0] || {},
                        i = (n.extendInfo || {}).configTextList;
                      return h.__tempLoginShelf = u({}, n, {
                        products: a,
                        shelfCode: e,
                        configTextList: i || {}
                      }), h.execBookOrder()
                    }
                  }
                }
                var r = h.data,
                  o = r.transferType,
                  c = r.bookType;
                ["TB", "BT", "TF", "FT"].indexOf(o) > -1 && (!h.selectPassenger && h.selectComponent("#passenger").addPassenger(), h.selectPassenger = !1), ["TT", "TTT"].includes(o) && "12306splitToCombine" == c && h.selectComponent("#passenger").addPassenger()
              })), e.next = 44;
              break;
            case 41:
              "bjgp" === this.data.convenientStatus && (this.__tempLoginShelfStatus = !0), this.selectPassenger = !1;
            case 44:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.handleInsuranceBack = function() {
        var e = this,
          t = C.default.get("hxH5Data") || {};
        if (!this.handleFFPostOrderInsuranceBack(t)) {
          var a = t.insuranceInfo,
            n = t.isNewSelf,
            i = t.isChooseInsSelf;
          if (ne.pushEvent("ins-back-listen", {
              page: "book2",
              insInfo: a,
              newShelf: n,
              isChoose: i
            }), a || !n || i) {
            if (this.__tempLoginShelfStatus) {
              this.__tempLoginShelfStatus = !1;
              var r = this.getShelfAll();
              r.find((function(t) {
                return e.__tempLoginShelf === t
              })) || (r.push(this.__tempLoginShelf), this.setData({
                allAddValue: r
              })), this.setPriceDetail()
            }
            var s = this.__insuranceInfo;
            if (s) {
              var o = this.data.popServiceData,
                c = void 0 === o ? {} : o;
              this.__insuranceInfo = null;
              var u = (C.default.get("hxH5Data") || {}).insuranceInfo;
              if (C.default.remove("hxH5Data"), !u && this.isThreePopShelf) return this.trackNewShelfSeat("cancel", [c], c.shelfCode), void this.execBookOrder();
              if (!u) return;
              var d = u.isBuy,
                l = u.type,
                h = u.policyholder,
                f = u.banSubmit;
              if (h && this.setData({
                  policyholder: h
                }), f) return;
              if ("FF" == this.data.transferType) return void this.handleSubmit({
                checkInsurance: !0
              });
              1 == l ? (this.isThreePopShelf && this.trackNewShelfSeat(d ? "click" : "cancel", [c], c.shelfCode), this.execBookOrder(d)) : 2 == l && s.checked != d && (s.checked = d, this.handleChoosedInsurance(s))
            }
          }
        }
      }, I.isLogin = function() {
        return ae.getTrainLogged() && ae.getTrainUser() && !this.getIsUserTc()
      }, I.setTfCashBackUI = function(e) {
        if (-1 != ["FT", "TF"].indexOf(this.data.transferType)) {
          var t = this.data,
            a = t.tfCashBackInfo,
            n = (t.refId, t.planCode, 0);
          e.length && a && a.amount && (n = e.filter((function(e) {
            return (1 == e.pType || 1 == e.buyType) && 1 == e.cardType
          })).length, this.setData({
            "tfCashBackInfo.passengerNum": n,
            "tfCashBackInfo.values": "包含：机票价格(实际以出票价格为准)"
          })), this.setData({
            "tfCashBackInfo.passengerNum": n
          })
        }
      }, I.getBeancurdCubePassengers = function(e, t, a, n) {
        var i = (e ? t : a) || [],
          r = [],
          s = this.getShelfAll(),
          o = (0, y.getIsEticketStatus)(s),
          c = this.data.canjunTypeConfig;
        n && (i = i.filter((function(e) {
          return 5 == e.cardType
        })));
        for (var u = (i = o ? i.filter((function(e) {
            return 4 != e.passengerType
          })) : i.filter((function(e) {
            return 4 != e.passengerType || c && "1" == e.cardType
          }))).length, d = 0; u > d; d++) e || 1 != i[d].mobileStatus ? e && 1 == i[d].status && r.push(i[d]) : r.push(i[d]);
        var l = Q.convertPassengers(r, e, !1, !0);
        l = l.filter((function(e) {
          return !(("CN" == e.nationalityCode || "CHN" == e.nationalityCode) && (e.cardNo.toUpperCase().startsWith("HA") || e.cardNo.toUpperCase().startsWith("MA")))
        }));
        var f = /^([A-Za-z]+\s?)*[A-Za-z]$/;
        l = (l = (l = (l = l.filter((function(e) {
          return !(3 == e.cardType && !e.cardNo.toUpperCase().startsWith("HA") && !e.cardNo.toUpperCase().startsWith("MA") && !h.default.isSimpleChinese(e.name, (0, V.getB2GlobalData)("traditionalChineseData")))
        }))).filter((function(e) {
          return !(3 == e.cardType && (e.cardNo.toUpperCase().startsWith("HA") || e.cardNo.toUpperCase().startsWith("MA")) && !h.default.isSimpleChinese(e.name, (0, V.getB2GlobalData)("traditionalChineseData")) && !f.test(e.name))
        }))).filter((function(e) {
          return !(3 == e.cardType && (e.cardNo.toUpperCase().startsWith("HA") || e.cardNo.toUpperCase().startsWith("MA")) && !f.test(e.name)) && !(8 == e.cardType && !/^8[1-2]0{2}\d{13}[0-9x]$/i.test(e.cardNo))
        }))).filter((function(e) {
          return !(5 == e.cardType && /^[A-Za-z]+$/.test(e.name))
        }));
        return l = l.filter((function(e) {
          var t = ((e.LinkerNoList || []).find((function(t) {
            return t.certType == e.certType
          })) || {}).certActiveTime || e.certActiveTimeStr || "";
          return !(["5", "7", "6", "3", "4", 5, 7, 6, 3, 4].indexOf(e.cardType) > -1 && function(e) {
            if (!e) return !1;
            var t = ne.setStorage("hx_minix_systime") || wx.tcDate(new Date).format("yyyy-MM-DD"),
              a = wx.tcDate(t).format("yyyy-MM-DD"),
              n = wx.tcDate(e).format("yyyy-MM-DD");
            return wx.tcDate(n).diff(a) < 0
          }(t))
        })), this.filterTCPassengersList(l)
      }, I.handlePassenger = function() {
        var t = r(e().mark((function t(a, n) {
          var i, r, s, o, c, u, d, l, h, f, g, m, C, y, b, k, v, x, S, P, D, I, w, A;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if ((i = getApp() || {}).globalData.train = i.globalData.train || {}, r = i.globalData.train.isBJAddPassengerToDetail, !(a && a.length > 4)) {
                  e.next = 6;
                  break
                }
                return this.setData({
                  foreHideBeancurd: !0
                }), e.abrupt("return", a);
              case 6:
                if ("onLoad" == n || r) {
                  e.next = 8;
                  break
                }
                return e.abrupt("return", a);
              case 8:
                if (delete i.globalData.train.isBJAddPassengerToDetail, s = this.data, o = s.planInfo, c = s.refId, u = s.planCode, d = s.isAddSubSutdentPass, l = this.data.isLaosTrain, h = this.isLogin(), f = 0, g = null, m = [], C = {
                    trafficType: o.trafficType,
                    refId: c,
                    planCode: u,
                    tdName: o.tdName,
                    cacheNumber: a.length + "",
                    cachePassenger: a.map((function(e) {
                      return e.name
                    })),
                    defaultPassenger: [],
                    listNumber: 0
                  }, !1, "0", [], y = "", b = "0", !["TT", "TTT"].includes(this.data.transferType)) {
                  e.next = 32;
                  break
                }
                if (k = null, v = null, x = ae.getTrainUser() || {}, !h) {
                  e.next = 27;
                  break
                }
                return e.next = 23, (0, T.get12306PassengerList)({
                  username: x.username
                }).then((function(e) {
                  return ne.shortObj(e, "data.passengerList", [])
                }));
              case 23:
                v = (v = e.sent).sort((function(e, t) {
                  return t.isOwner - e.isOwner
                })), e.next = 30;
                break;
              case 27:
                return e.next = 29, (0, T.getTcPassengerList)().then((function(e) {
                  return ne.shortObj(e, "data.passengerList", null)
                }));
              case 29:
                k = e.sent;
              case 30:
                m = this.getBeancurdCubePassengers(h, v, k, l), 0 == a.length ? (h ? v && v.length && (b = v.length + "", I = v.find((function(e) {
                  return e.isOwner
                })) || {}, w = (0, p.getAgeNumberNew)(I.bornDate, o.fromDateTime), I && "1" == I.cardType && ("1" == I.passengerType || d && "3" == I.passengerType) && 1 == I.status && w > 14 && (a = Q.convertPassengers([I], !0, !0), !0)) : (b = k && k.length ? k.length + "" : b, k && (!k || 0 != k.length) || l ? k && 1 == k.length && (S = k[0], P = ((k[0] || {}).certList || [])[0] || {}, D = (0, p.getAgeNumberNew)(S.bornDate, o.fromDateTime), ("1" == P.certType && "1" == S.passengerType && P.certNo && -1 == P.certNo.indexOf("*") && S.mobile && -1 == S.mobile.indexOf("*") && D > 14 || r) && (a = Q.convertPassengers(k, !1, !0), !r)) : (f = 1, ne.pushEvent("hxwx-new-txy-ckxx-tcclwck-show", {
                  trafficType: o.trafficType,
                  refId: c,
                  planCode: u,
                  tdName: o.tdName
                }), !0)), l && a && a.length && (a = a.filter((function(e) {
                  return 5 == e.cardType
                }))), a && a.length && (y = a[0].name)) : (l && a && a.length && (a = a.filter((function(e) {
                  return 5 == e.cardType
                }))), !0, a.length + "", a.map((function(e) {
                  return e.name
                })), b = h ? (v || []).length + "" : (k || []).length + "");
              case 32:
                return A = [], A = this.setBeanDefaultCheckStatus(m, a, 5), C.optionPassenger = A.map((function(e) {
                  return e.name
                })), C.optionNumber = A.length, C.defaultPassenger = y, C.listNumber = b, ne.pushEvent("hxwx-new-txy-ckxx-show", C), g = C, this.setData({
                  startLoadPassengerCom: !0,
                  showAddPassenger: f,
                  bianjiePassengerPVal: g,
                  beancurdCubePassengers: A
                }), e.abrupt("return", a);
              case 42:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, a) {
          return t.apply(this, arguments)
        }
      }(), I.handleUpdateBeancurdPassengers = function(e) {
        var t, a = this.data,
          n = a.beancurdCubePassengers,
          i = a.passengers;
        t = this.setBeanDefaultCheckStatus(n, i), this.setData({
          beancurdCubePassengers: t
        })
      }, I.setBeanDefaultCheckStatus = function(e, t, a) {
        e = e || [];
        for (var n = function(a) {
            var n = e[a],
              i = t.find((function(e) {
                return (0, p.compareWithAsterisk)(e.cardNo, n.cardNo, !0) && e.name == n.name && e.cardType == n.cardType && e.pType == n.pType
              }));
            n.isChecked = i ? 1 : 0
          }, i = 0; i < e.length; i++) n(i);
        if (a) {
          var r = e.filter((function(e) {
              return 1 == e.isChecked
            })),
            s = e.filter((function(e) {
              return 0 == e.isChecked
            }));
          (e = r.concat(s)).length > a && e.splice(a)
        }
        return e
      }, I.initPassengers = function() {
        var t = r(e().mark((function t(a, n, s, o) {
          var c, d, l, h, f, p, g, T, y, b, k, v, x, S, P, D, I, w, A, F, N, _, B, X, M, E, H, L, O, j, R, W = this;
          return e().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return c = this.data, d = c.refId, l = c.planCode, h = c.transferType, f = c.passengers, p = c.routes, g = c.insuranceShelfData, T = c.increaseProducts, y = c.trielementsPassengers, b = c.airMidendConfig, k = void 0 === b ? {} : b, v = c.filghtMemberTags, x = void 0 === v ? [] : v, S = c.AirMember3KeyConfig, c.tfCashBackInfo, P = c.planInfo, t.next = 3, this.getIsEticketsUseTcPassenger();
              case 3:
                if (D = [], I = [], w = C.default.get("book2_trainFlight") || [], ["TF", "FT"].includes(h) && w.filter((function(e) {
                    return p.some((function(t) {
                      e.routeType === t.routeType && e.fromStation === t.fromStation && e.toStation === t.toStation && e.toDateTime === t.toDateTime && e.trafficNo === t.trafficNo && (e.seating.seatCode ? e.seating.seatCode === t.seating.seatCode : e.seating.cabinCode === t.seating.cabinCode) && I.push(e)
                    }))
                  })), !(this.__loginStatusChange || ["TF", "FT"].includes(h) && 2 !== I.length)) {
                  t.next = 11;
                  break
                }
                Q.setPassengers(h, D), t.next = 22;
                break;
              case 11:
                if (!["TI", "IT"].includes(h)) {
                  t.next = 20;
                  break
                }
                return t.next = 14, Q.getIFlightPassengers(this.data.planInfo.passengers, n, this.data.routes);
              case 14:
                if (t.t0 = t.sent, t.t0) {
                  t.next = 17;
                  break
                }
                t.t0 = [];
              case 17:
                D = t.t0, t.next = 21;
                break;
              case 20:
                D = !a && Q.getPassengers(h, this.data.planInfo.passengers, o) || [];
              case 21:
                "FF" !== h && (A = {
                  1: "身份证",
                  5: "中国护照",
                  6: "外国人永久居留身份证",
                  3: "港澳居民往来内地通行证",
                  4: "台湾居民往来大陆通行证",
                  0: "港澳台居民居住证",
                  7: "外国护照",
                  8: "港澳居民居住证",
                  9: "台湾居民居住证"
                }, (F = ne.getStorage("train.selectPassengerListNew_WX_Friends") || []).forEach((function(e) {
                  e.certName = A[e.cardType], e.certNo = e.cardNo || "", e.certNoEncryption = (e.cardNo || "").replace(/^(.{2}).*(.{2})$/, "$1**************$2")
                })), D = this.removeDuplicates([].concat(i(D.concat(F)))));
              case 22:
                if (N = this.handleSameCompareByPassenger(f, D), _ = this.handleSameCompareByPassengerv2(f, D), !N || !f.length || "FF" != h || "onShow" != n) {
                  t.next = 26;
                  break
                }
                return t.abrupt("return");
              case 26:
                if (["TB", "BT"].indexOf(h) > -1 && (D = D.filter((function(e) {
                    return 2 != e.buyType
                  })), Q.setPassengers(h, D)), "FF" === h || this.data.isTI || (B = this.isLogin(), X = !1, D = D.filter((function(e) {
                    var t = B && e.is12306 || !B && !e.is12306;
                    return t || (X = !0), t
                  })), X && Q.setPassengers(h, D)), ["TF", "FT"].indexOf(h) > -1 && S && k && k.needAirMd && 1 === k.orderPassengerLimit && y && x.length < 1 && (M = y.certNo, E = void 0 === M ? "" : M, H = y.name, L = void 0 === H ? "" : H, O = y.phone, j = void 0 === O ? "" : O, E && D.forEach((function(e) {
                    e.cardNo === E && e.name === L && e.contactPhone === j && (e.tags && Array.isArray(e.tags) && !e.tags.includes(13) ? e.tags.push(13) : e.tags = [13])
                  }))), this.setTfCashBackUI(D), !["TT", "TTT"].includes(h)) {
                  t.next = 35;
                  break
                }
                return t.next = 33, this.handlePassenger(D, n);
              case 33:
                D = t.sent, "onShow" == n && (s && !_ && this.setData({
                  foreHideBeancurd: !0
                }), R = this.getPsgNumToPushEvent(D) || {}, ne.pushEvent("hxwx-new-txy-ckxx-yxck-show", u({
                  trafficType: P.trafficType,
                  refId: d,
                  planCode: l,
                  tdName: P.tdName,
                  selectPassenger: D.map((function(e) {
                    return {
                      name: e.name,
                      type: 1 == e.buyType ? "成人" : ["", "成人", "儿童", "学生", "残军"][e.pType],
                      card: e.certName
                    }
                  }))
                }, R)));
              case 35:
                D = this.filterTCPassengersList(D) || D, this.setData({
                  isPassengerChange: !N,
                  passengers: D
                }, r(e().mark((function t() {
                  var a;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        if (["TF", "FT"].includes(h) && W.triggerPsgListShowTrack(), D.length > 0 && (g || T) && g.concat(T).forEach((function(e) {
                            "FF" === h ? W.pushFFFlightEvent({
                              action: "hxzhifupage-yuekapop-show",
                              productCategories: e
                            }) : ["TF", "FT", "BT", "TB"].indexOf(h) > -1 && (0, m.setTrackPoint)("huox-tianxiepagezenzhi-show", "火+x填写页增值-曝光", e.products && e.products.length ? e.products[0] : e)
                          })), !(["TF", "FT", "TI", "IT"].indexOf(h) > -1)) {
                          e.next = 7;
                          break
                        }
                        if (!N || !f.length || ["TI", "IT"].includes(h)) {
                          e.next = 5;
                          break
                        }
                        return e.abrupt("return");
                      case 5:
                        return e.next = 7, W.getBookXReq(D);
                      case 7:
                        if (W.updateAuthoMemberStatus(n), N && W.__isInit) {
                          e.next = 16;
                          break
                        }
                        return a = !1, f.length > D.length && W.__isInit && (a = !0), e.next = 13, W.initShelfInfo(!1, a);
                      case 13:
                        W.initCoupon(), W.data.doubleBtnIsInit || W.setData({
                          doubleBtnIsInit: !0
                        }), W.setPriceDetail();
                      case 16:
                        W.__isInit = !0, W.initTTCouponBarObserver(D);
                      case 18:
                      case "end":
                        return e.stop()
                    }
                  }), t, W)
                }))));
              case 37:
              case "end":
                return t.stop()
            }
          }), t, this)
        })));
        return function(e, a, n, i) {
          return t.apply(this, arguments)
        }
      }(), I.initTTCouponBarObserver = function(e) {
        var t = this,
          a = this.data,
          n = a.transferType,
          i = a.b2bendanyouhuiAB;
        if ("FF" == n && 0 !== e.length && !this.ttCouponBarTracked) {
          this.ttCouponBarObserver && (this.ttCouponBarObserver.disconnect(), this.ttCouponBarObserver = null);
          var r = i ? "#tt-coupon-bar-ab" : "#tt-coupon-bar-no-ab";
          wx.nextTick((function() {
            try {
              t.ttCouponBarObserver = t.createIntersectionObserver(), t.ttCouponBarObserver && t.ttCouponBarObserver.relativeToViewport({
                top: 0,
                bottom: 0
              }).observe(r, (function(e) {
                if (((e || {}).intersectionRatio || 0) > 0 && !t.ttCouponBarTracked) {
                  t.ttCouponBarTracked = !0;
                  var a = t.selectComponent("#coupon");
                  a && a.trackShow(), t.ttCouponBarObserver && (t.ttCouponBarObserver.disconnect(), t.ttCouponBarObserver = null)
                }
              }))
            } catch (e) {
              console.error("初始化空空场景权益板块观察器失败:", e)
            }
          }))
        }
      }, I.handleSameCompareByPassenger = function(e, t) {
        var a = this;
        return e.length === t.length && t.every((function(t) {
          return e.find((function(e) {
            var n = e.name === t.name && e.pType === t.pType && e.cardType === t.cardType && e.cardNo === t.cardNo;
            if (a.data.isTI && n) {
              var i = (e.flightCard || {}).cardType === (t.flightCard || {}).cardType && (e.flightCard || {}).cardNo === (t.flightCard || {}).cardNo;
              n = n && i
            }
            return n
          }))
        }))
      }, I.handleSameCompareByPassengerv2 = function(e, t) {
        return e.length === t.length && t.every((function(t) {
          return e.find((function(e) {
            return e.name === t.name && e.Lid === t.Lid && e.pType === t.pType && e.cardType === t.cardType && e.cardNo === t.cardNo
          }))
        }))
      }, I.initComponent = function() {
        this.selectComponent("#passenger").init()
      }, I.batchRegisterAirMember = function() {
        for (var e = this.data, t = e.synRegisterMembers, a = (e.transferType, e.airMidendConfig, t || []), n = [], i = function(e) {
            var t = a[e],
              i = n.findIndex((function(e) {
                return e.airCode == t.airCode && e.idNo == t.idNo && e.ruleId == t.ruleId
              })); - 1 == i && n.push(t)
          }, r = 0; r < a.length; r++) i(r);
        return (0, T.batchRegisterAirMember)({
          registInfoList: n
        })
      }, I.handleRegisterMembers = function(e) {
        var t = e.detail,
          a = t.registerMembers,
          n = t.synRegisterMembers;
        this.setData({
          registerMembers: a,
          synRegisterMembers: n
        })
      }, I.updateRegisterMembers = function() {
        var e = this.selectComponent("#passenger");
        e && e.queryAirMember(this.data.passengers)
      }, I.checkShowMailInput = function(e) {
        return this.data.airCodes.includes("9C") && e.some((function(e) {
          return 1 != e.certType && "CN" != e.nationalCode
        }))
      }, I.handleUpdatePassengers = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c, u, d, l, h = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n = this.data, i = n.passengers, r = n.beancurdCubePassengers, s = n.transferType, o = a.detail, c = this.filterTCPassengersList(o) || o, !(u = this.handleSameCompareByPassenger(i, c)) || !i.length || "FF" != this.data.transferType) {
                  e.next = 6;
                  break
                }
                return e.abrupt("return");
              case 6:
                if (Q.setPassengers(this.data.transferType, c), d = [], ["TT", "TTT"].includes(s) && r.length && (d = this.setBeanDefaultCheckStatus(r, c)), this.setData({
                    isPassengerChange: !u,
                    passengers: c,
                    showMailInput: this.checkShowMailInput(c),
                    showAddPassenger: 0,
                    beancurdCubePassengers: d
                  }, (function() {
                    h.initTTCouponBarObserver(c)
                  })), this.setTfCashBackUI(c), l = !1, i.length > c.length && this.__isInit && (l = !0), this.initShelfInfo(!1, l), this.initCoupon(), !(["TI", "IT"].indexOf(s) > -1)) {
                  e.next = 20;
                  break
                }
                if (!u || !i.length) {
                  e.next = 18;
                  break
                }
                return e.abrupt("return");
              case 18:
                return e.next = 20, this.getBookXReq(c);
              case 20:
                if (this.setPriceDetail(), !(["TF", "FT"].indexOf(s) > -1)) {
                  e.next = 25;
                  break
                }
                if (!u || !i.length) {
                  e.next = 24;
                  break
                }
                return e.abrupt("return");
              case 24:
                this.getBookXReq(c);
              case 25:
                this.initFFInsuranceObserver(), this.initFFTopServiceObserver();
              case 27:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.handleUnselectPassengerShare = function(e) {
        var t = this,
          a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.togetherToken) {
          var n = [],
            i = e.detail;
          i.faceVerifyCode && 1 == i.passSource && 1 == i.addType && ne.removeStorage("train.selectPassengerListNew_WX_Friends"), a || i.delChild ? n = i.delChild.length ? i.delChild.map((function(e) {
            return e.Lid
          })) : i.map((function(e) {
            return e.Lid
          })) : n.push(i.Lid);
          var r = {
            ids: n,
            token: this.togetherToken
          };
          (0, T.unselectPassengerShareAPI)(r).then((function(e) {
            return t.passengerCmp.getShareJoinCount(), e.data
          }))
        }
      }, I.toSubmit = function() {
        this.selectComponent("#agreement").checkWhetherSelected()
      }, I.getLoginStatus = function() {
        var e = this.data.loginInfo,
          t = !!this.isLogin();
        this.__loginStatusChange = this.__isInit && this.__isToLogin && e.isLogin !== t, this.setData({
          loginInfo: {
            isLogin: t
          }
        })
      }, I.handleToLogin = function() {
        var e = this.data.noBianjieEntranceYejianAB && ("TT" === transferType || "TTT" === transferType);
        return this.data.isNightOrder && !e ? (0, p.toast)("夜间12306系统维护，暂无法购票") : (this.__isToLogin = !0, this.setData({
          convenientStatus: "12306"
        }), this.selectPassenger = !0, this.data.loginInfo && this.data.loginInfo.isLogin ? void this.selectComponent("#passenger").addPassenger() : void this.to12306Login())
      }, I.to12306Login = function() {
        var e = this.data,
          t = e.refId,
          a = e.planCode,
          n = e.transferType,
          i = e.trafficType,
          r = e.bookType,
          s = e.tdName,
          o = e.routes,
          c = e.planInfo;
        ne.setStorage("hx_trafficInfos_data", o), ne.setStorage("hx_trafficInfos_LoginPage", o);
        var u = (c || {}).isT_TG ? 1 : 0;
        wx.navigateTo({
          url: "/page/mergeTrain/12306/login/login?refId=" + t + "&planCode=" + a + "&transferType=" + n + "&trafficType=" + i + "&bookType=" + r + "&tdName=" + s + "&hxFrom=hx&hideKP=" + u,
          fail: function() {
            (0, p.toast)("跳转登录失败，请稍后重试")
          }
        })
      }, I.getRouteInfo = function() {
        var e = this.data.transferType,
          t = this.data.routes || [],
          a = {};
        return t.map((function(t, n) {
          var i, r = [{
            cabinClass: t.seating.seatClassCode || t.seating.cabinClass || "CAR",
            cabinPrices: [{
              cabinCode: "FF" == e ? t.seating.cabinCode : 0 == t.seating.seatCode ? 0 : t.seating.seatCode || "CAR",
              seats: t.seating.seats,
              price: t.seating.price
            }]
          }];
          return ["TT", "TTT"].includes(e) && (r[0].freeXp = t.seating.berthSelectable || t.seating.supportBerth || !1), "FF" == e && (a = {
            arrTerminal: t.toAirportTerminal,
            depTerminal: t.fromAirportTerminal
          }), i = "T" == t.routeType ? 4 : "F" == t.routeType ? 1 : "I" == t.routeType ? 2 : 3, u({
            segmentIndex: t.stageNo,
            segmentType: 1,
            tripIndex: t.stageNo,
            tripType: i,
            depStationCode: t.fromStationCode || t.fromStation,
            depStationName: t.fromStation,
            depTime: t.fromDateTime,
            arrStationCode: t.toStationCode || t.toStation,
            arrStationName: t.toStation,
            arrTime: t.toDateTime,
            carryNo: t.trafficNo,
            runtime: t.runTimeSpan,
            segmentExt: {
              trainNo: t.trafficNo || "",
              trainType: t.trainClass || ""
            },
            cabins: r
          }, a)
        }))
      }, I.getShelfInfoData = r(e().mark((function t() {
        var a, n, i, r, s, o, c, d, l, h, g, T, m, C, y, b, k, v, x, D, I, w, A, F, N, _, B, X, M, E, H, L, O, j, R, W, V, U, q, G, z, K, Y, Q, Z, J, $, ee = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              a = this.data, n = a.passengers, i = a.bookType, r = a.transferType, s = a.is12306Split, o = a.allAddValue, c = a.loginInfo, d = a.tempInfos, l = a.planInfo, a.orderType, a.isCombineBook, h = a.isTTAndAllSameTrain, g = a.multiFlag, T = a.doubleBtn3AB, m = a.doubleBtn4AB, a.isTI, a.trafficType, C = (l || {}).trafficInfos, y = n.map((function(e) {
                var t = {
                  passengerType: e.buyType || e.pType,
                  birthday: e.birthday,
                  idType: e.cardType,
                  idCard: e.cardNo
                };
                return l.passengers && l.passengers.map((function(e) {
                  t.idCard === e.cardNo && (t.seatInfos = e.seatInfo)
                })), t
              })), b = this.getRouteInfo(), k = ["HX-WECHAT-CX-HX-DDTX-P3", "HX-WECHAT-CX-HX-DDTX-P4", "HX-WECHAT-CX-HX-DDTX-P5", "HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7", "HX-WECHAT-CX-HX-DDTX-P8", "HX-WECHAT-CX-CKLB-W1"], v = ["HX-WECHAT-CX-HX-DDTX-P4", "HX-WECHAT-CX-HX-DDTX-P5", "HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7", "HX-WECHAT-CX-HX-DDTX-P8", "HX-WECHAT-CX-CKLB-W1"], x = ["HX-WECHAT-CX-HX-DDTX-P10", "HX-WECHAT-CX-HX-DDTX-P11", "HX-WECHAT-CX-HX-DDTX-W12", "HX-WECHAT-CX-HX-DDTX-W14"], D = ["HX-WECHAT-CX-HX-DDTX-P10", "HX-WECHAT-CX-HX-DDTX-P11", "HX-WECHAT-CX-HX-DDTX-W12", "HX-WECHAT-CX-HX-DDTX-W14", "HX-WECHAT-CX-HX-DDTX-P15"], I = (this.book1_5 || {}).huixingSceneChange || "", w = ["HX-WECHAT-CX-HX-DDTX-P1", "HX-WECHAT-CX-HX-DDTX-P2"], A = ["HX-WECHAT-CX-HX-DDTX-W13"], F = ["HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"], N = [], _ = ["NORMAL"], B = ["NORMAL_ZZFW"], e.t0 = r, e.next = "TTT" === e.t0 || "TT" === e.t0 ? 18 : "TB" === e.t0 || "BT" === e.t0 ? 20 : "TF" === e.t0 || "FT" === e.t0 ? 22 : "TI" === e.t0 || "IT" === e.t0 ? 24 : "FF" === e.t0 ? 26 : 28;
              break;
            case 18:
              return N = s && !h ? k : v, e.abrupt("break", 28);
            case 20:
              return N = x, e.abrupt("break", 28);
            case 22:
              return N = D, e.abrupt("break", 28);
            case 24:
              return _ = B, e.abrupt("break", 28);
            case 26:
              return "B" == I ? (N = [], _ = ["NORMAL_XG"]) : N = w, e.abrupt("break", 28);
            case 28:
              return "TT" == r && C && C.length && this.initShowNearCarShelf() && (N.push("HX-WECHAT-CX-HX-DDTX-P19"), o = o.filter((function(e) {
                return "HX-WECHAT-CX-HX-DDTX-P19" !== e.shelfCode
              })), this.setData({
                allAddValue: o
              })), ("prebook" == i || l.isT_TG || l.isHxYuYue) && (N = A, l.isT_TG && (X = N).push.apply(X, F)), M = "HX-WECHAT-CX-HX-DDTX-C21", "TTT" === r && T && !l.isT_TG && (N = [M]), g && !h && T && !l.isT_TG && (l.threeTrainSplit ? N.push(M) : N = [M]), h && m && N.push(M), (g && !h || "TTT" == r) && (y && 1 === y.length && N.indexOf("HX-WECHAT-CX-HX-DDTX-P5") < 0 && N.push("HX-WECHAT-CX-HX-DDTX-P5"), y && y.length >= 2 && N.indexOf("HX-WECHAT-CX-HX-DDTX-P4") < 0 && N.push("HX-WECHAT-CX-HX-DDTX-P4"), N.push("HX-WECHAT-CX-HX-DDTX-W22"), (this.data.curChannelShelf && this.data.curChannelShelfId || "12306split" === this.options.bookType && 1 === this.data.routeIndex) && N.push("HX-WECHAT-CX-HX-DDTX-P23")), this.data.isPriceNormalization && (N.push("HX-WECHAT-CX-HX-DDXQ1DZF-P1"), N.push("HX-WECHAT-CX-HX-DDXQ1DZF-W2")), E = ae.getTrainUser() || {}, H = o && o.map((function(e) {
                var t = !!E.accountName,
                  a = e.extendInfo && e.extendInfo.subSkuInfos || "";
                return {
                  categoryType: e.categoryType,
                  checkedSkuList: [{
                    attach12306: t,
                    spuCode: e.spuCode || "",
                    sellPrice: e.salePrice || 0,
                    skuCode: e.skuCode || "",
                    subSkuInfos: JSON.stringify(a)
                  }]
                }
              })), L = C.every((function(e) {
                return "T" === e.routeType
              })), O = L ? this.getIdentificationCode(s, h, this.options.bookType, this.options.channelCode) : void 0, j = "", l.isT_TG && (j = "T_TG", 3 === (l.trafficInfos || []).length && (j = "T_T_TG")), R = {
                businessScope: 70,
                reqSource: 2,
                sceneCodes: _,
                saleState: "0",
                paramExt: {
                  locCityName: "",
                  locLat: 0,
                  locLon: 0,
                  routeType: 4,
                  insRichText: "FF" === r,
                  login12306: c && c.isLogin ? 1 : 0,
                  identificationCode: O,
                  transferType: j
                },
                passengers: y,
                tripSegments: b,
                checkedProducts: H
              }, this.data.isTI && (W = this.data.enjoyList || [], R.checkedProducts = [], R.reqSource = 72, W.length && (V = [], U = [], W.map((function(e) {
                V.push(e.skuCode), U.push(e.serviceType)
              })), R.paramExt = u({}, R.paramExt, {
                airportServiceTypes: U,
                skuCodes: V
              }))), "FF" != r || "B" !== I ? (R.shelfCodes = N, R.shelfType = "1") : R.reqSource = 3, "FF" == r && 2 == d.length && (R.supplierId = (d[0].cabin || {}).supplierId, R.tripSegments[0].carrier = (d[0].cabin || {}).carrier, R.tripSegments[1].carrier = (d[1].cabin || {}).carrier), R.diyIsClosed = ne.getStorage("diyIsClosed"), (g && !h || "TTT" == r) && (R.shelfCodes = R.shelfCodes || [], R.shelfCodes.push("HX-WECHAT-CX-HX-DDXQ1DZF-P13"), R.shelfCodes.push("HX-WECHAT-CX-HX-DDXQ1DZF-W12")), e.next = 50, (0, f.getShelfInfo)(R);
            case 50:
              if (q = e.sent, !(0, p.checkIsSuccess)(q)) {
                e.next = 63;
                break
              }
              return G = q.data || {}, this.__shelfBook2Uuid = G.uuid || "", this.__shelfBook2TraceId = G.traceId || P.trainStore.getStore("tTraceId") || "", this.setData({
                shelfBook2TraceId: this.__shelfBook2TraceId
              }), z = {}, G.shelfDetails && G.shelfDetails.forEach((function(e) {
                var t = e && e.productCategories && e.productCategories.map((function(t) {
                  return t.mapType = t.categoryType, t.shelfCode = e.shelfCode, t.showPosition = e.showPosition, t.sceneCodes = e.sceneCodes, t.products = t.products.map((function(t) {
                    return t.shelfCode = e.shelfCode, t.requestId = ee.__shelfBook2Uuid, t
                  })), t
                }));
                z[e.shelfCode] = t
              })), ("TT" === r && !h || "TTT" === r) && (K = null, q.data.rightsList && q.data.rightsList.length && ((K = q.data.rightsList.find((function(e) {
                return "9520" === e.categoryType
              }))) && ((Y = K.products[0]).salePrice = 0, Q = Y.extendInfo.rights[0].rightsDeduction, K = u({
                _type: "monthCard"
              }, Y, {
                categoryType: K.categoryType,
                shelfCodes: "",
                products: K.products,
                salePointSummaryArr: [],
                configTextList: {},
                useExtJson: Q ? JSON.stringify({
                  discountDes: (0, S.multiply)(Q, 10) + "折优惠"
                }) : ""
              }), this.setData({
                monthCard: K
              })))), this.data.isPriceNormalization && q.data && q.data.rightsList && q.data.rightsList.length && ((Z = q.data.rightsList.find((function(e) {
                return "9520" === e.categoryType
              }))) && ((J = Z.products[0]).salePrice = 0, $ = J.extendInfo.rights[0].rightsDeduction, Z = u({
                _type: "monthCard"
              }, J, {
                shelfCodes: "",
                products: Z.products,
                salePointSummaryArr: [],
                configTextList: {},
                useExtJson: $ ? JSON.stringify({
                  discountDes: (0, S.multiply)($, 10) + "折优惠"
                }) : ""
              }), this.setData({
                monthCard: Z
              }))), e.abrupt("return", z);
            case 63:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.handleCancelChoose = function(e) {
        var t = this,
          a = e.detail.item,
          n = this.data,
          i = n.allAddValue,
          r = void 0 === i ? [] : i,
          s = n.insuranceShelfData,
          o = a.item.skuCode,
          c = !0,
          u = !0;
        if (r.forEach((function(e) {
            e.skuCode === o && (c = !1, u = e.isCancelChoose = !e.isCancelChoose, t.trackNewShelfSeat("click", [e], e.skuCode, "wx-wisdom-orderdetail-click"))
          })), !c) {
          var d = s.find((function(e) {
            return e.skuCode === o
          }));
          if (d) {
            d.checked = !u;
            var l = this.selectComponent("#insurance");
            l && l.handleChoosedInsurance(d)
          }
        }
        this.setPriceDetail()
      }, I.getShelfAll = function() {
        var e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          t = arguments[1],
          a = this.data,
          n = a.choosedSeatShelf,
          r = (a.is12306Split, a.monthCard),
          s = (a.multiFlag, a.transferType, a.isTTAndAllSameTrain),
          o = a.isCombineBook,
          c = a.splitToMergeFalg,
          u = t || this.data.allAddValue || [],
          d = [];
        u.forEach((function(t) {
          e && t.isCancelChoose || d.push(t)
        })), o && !c && (d = d.filter((function(e) {
          return !("0y12306fkyd" === e.huiXingMutexCode && "HX-WECHAT-CX-HX-CCXQ-P25" === e.shelfCode)
        })));
        var l, h = new Set;
        if (d.forEach((function(e) {
            if (e.skuCode && e.routeIndex) {
              var t = e.shelfCode + "_" + e.skuCode + "_" + e.routeIndex;
              h.add(t)
            }
          })), n.forEach((function(t) {
            t && t.value && t.value.forEach((function(a) {
              if (a.skuCode && a.num > 0 && (!e || !a.isCancelChoose)) {
                var n = a.shelfCode + "_" + a.skuCode + "_" + t.routeIndex;
                if (h.has(n)) return void console.warn("选座数据已存在，跳过重复添加:", n, a.productName);
                h.add(n), a.routeIndex = t.routeIndex, a._freeXp = !1, 3 == t.type && "HX-WECHAT-CX-HX-DDTX-P8" !== a.shelfCode && "HX-WECHAT-CX-HX-DDTX-P20" !== a.shelfCode && (a._freeXp = t.freeXp || !1), d.push(a)
              }
            }))
          })), r && d.length && !s) {
          d.push(r);
          var f = !1,
            p = ne.shortObj(r, "extendInfo.discountAncillaryProducts", "");
          p && (p = p.split(","), f = d.some((function(e) {
            return "monthCard" !== e._type && p.includes(e.skuCode)
          }))), f || (d = d.filter((function(e) {
            return "monthCard" != e._type
          })))
        }(this.data.isPriceNormalization && r && d.push(r), this.__autoBindShelf && this.__autoBindShelf.length) && (l = d = d.filter((function(e) {
          return !e._autoBind
        }))).push.apply(l, i(this.__autoBindShelf));
        return d
      }, I.shelfETicketSeatTempChange = function(e) {
        var t = [],
          a = this.data || {},
          n = a.trafficType,
          i = a.transferType,
          r = e.detail || {},
          s = (r.checked, r.data, r.acceptOtherSeat),
          o = !1,
          c = !1,
          d = !1,
          l = !1,
          h = !1,
          f = (t = e.detail.shelfETicketSeat.map((function(e) {
            var t = [];
            e.shelfInfo.map((function(a) {
              a.num > 0 && (t.push(a), a.acceptOtherSeat && "9515" !== a.categoryType && "HX-WECHAT-CX-HX-DDTX-P8" !== a.shelfCode && "HX-WECHAT-CX-HX-DDTX-P20" !== a.shelfCode && (1 == e.routeIndex ? o = !0 : 2 == e.routeIndex ? c = !0 : d = !0)), "HX-WECHAT-CX-HX-DDTX-P20" === a.shelfCode && (h = !0, a.acceptOtherSeat = !0, l = l || !!a._choosedCarriage && !!a._choosedCarriage.length)
            }));
            var a = e.onlineSeatShow || {},
              n = a.seatList1,
              i = a.seatList2;
            return n && n.map((function(e) {
              e.checked && t.push(u({}, e, {
                _type: "seatFree"
              }))
            })), i && i.map((function(e) {
              e.checked && t.push(u({}, e, {
                _type: "seatFree"
              }))
            })), {
              type: e.type,
              value: t,
              freeXp: (e.seating || {}).berthSelectable || !1,
              routeIndex: e.routeIndex
            }
          }))).filter((function(e) {
            return e.value && e.value.length
          })),
          p = {
            1: s || o,
            2: s || c,
            3: s || d
          },
          g = t.some((function(e) {
            return (e.value || []).some((function(e) {
              return e.extendInfo && !e.extendInfo.attach12306
            }))
          }));
        if (h) {
          this.setData({
            showMZTips: !0,
            mzTips: ["无指定座位将转购其他座席(退选座费),退改手续费需自行承担"]
          })
        }
        var T = t.some((function(e) {
          return (e.value || []).some((function(e) {
            return !(e.extendInfo && !e.extendInfo.attach12306)
          }))
        }));
        if ("T_TT" === n || "TT_T" === n || "TTT" === i) {
          var m = [];
          t.some((function(e) {
            return !!(e.value || []).length
          })) && (T && m.push("优先按指定座席出票，若指定座席无票，将自动分配其他座席"), g && m.push("无指定座位将转购其他座席(退选座费),退改手续费需自行承担")), this.setData({
            showMZTips: !!m.length,
            mzTips: m
          })
        }!g && h && this.setData({
          mzTips: ["优先按指定座席出票，若指定座席无票，将自动分配其他座席"]
        }), this.setData({
          choosedSeatShelf: t,
          shelfETicketSeat: e.detail.shelfETicketSeat,
          showMZTips: f.length,
          cacheAcceptOtherSeat: p,
          showPayMZTips: g,
          isChoosedCustomizedCarriage: l
        }), this.setPriceDetail()
      }, I.combineBook = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c, d, l, h, f;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n = a.detail.splitToCombine && a.detail.splitToCombine.isChecked) {
                  e.next = 7;
                  break
                }
                if ((0, p.toast)("您已放弃两程一键预订，出票后请预订第二程"), !this.data.splitToMerge) {
                  e.next = 5;
                  break
                }
                return e.abrupt("return", this.new12306SplitToMerge());
              case 5:
                e.next = 8;
                break;
              case 7:
                this.setData({
                  splitToMergeFalg: !1
                });
              case 8:
                return this.setData({
                  isCombineBook: n
                }), i = this.data.allAddValue || [], r = this.data.allShelfPageInfoList && this.data.allShelfPageInfoList["HX-WECHAT-CX-HX-DDTX-P3"] && this.data.allShelfPageInfoList["HX-WECHAT-CX-HX-DDTX-P3"][0] || {}, s = r.shelfCode, o = r.products, c = r.orderForm, d = o && o[0] || {}, l = d.extendInfo, h = (l || {}).configTextList, f = u({
                  shelfCode: s,
                  orderForm: c
                }, o && o[0], {
                  configTextList: h
                }), this.data.isCombineBook ? (i.push(f), this.trackNewShelfSeat("click", [f], f.shelfCode)) : (this.trackNewShelfSeat("cancel", [f], f.shelfCode), i = i.filter((function(e) {
                  return "HX-WECHAT-CX-HX-DDTX-P3" !== e.shelfCode && "HX-WECHAT-CX-HX-DDTX-P19" !== e.shelfCode
                }))), this.setData({
                  allAddValue: i,
                  showMZTips: 0
                }), this.handleQueryPromotionInfo(), e.next = 19, this.initShelfInfo();
              case 19:
                this.setPriceDetail(), this.initTitle(this.data.transferType);
              case 21:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.new12306SplitToMerge = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n = this.data.splitToMerge, i = {}, n && this.data.multiFlag && (i = {
                    "planInfo.threeTrainSplit": !0,
                    "planInfo.threeTrain12306": !0
                  }), r = (r = this.data.allAddValue || []).filter((function(e) {
                    return "HX-WECHAT-CX-HX-DDTX-P3" !== e.shelfCode && "HX-WECHAT-CX-HX-DDTX-P19" !== e.shelfCode
                  })), this.setData(u({
                    allAddValue: r,
                    isCombineBook: !0,
                    showMZTips: 0,
                    splitToMergeFalg: !0
                  }, i)), a) {
                  e.next = 10;
                  break
                }
                return e.next = 9, this.initShelfInfo();
              case 9:
                this.setPriceDetail();
              case 10:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.choosedInsurance = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c, u;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n = this.data, i = n.passengers, r = n.transferType, i && 0 !== i.length) {
                  e.next = 3;
                  break
                }
                return e.abrupt("return", (0, p.toast)("请先选择常旅"));
              case 3:
                if ((s = a.detail).checked || "FF" == r) {
                  e.next = 11;
                  break
                }
                return o = this.data, c = o.passengers, u = o.policyholder, e.next = 8, (0, v.skipInsConfirmPage)({
                  passengers: c,
                  policyholder: u,
                  shelfInfo: s,
                  transferType: r,
                  ticketPrice: this.data.planInfo.totalPrice,
                  provisionalorder: this.data.planInfo.tempSerialId,
                  ThreeTShelfNewEvent: this.ThreeTShelfNewEvent,
                  channelCode: this.options.channelCode,
                  segmentType: this.options.segmentType
                });
              case 8:
                if (!e.sent) {
                  e.next = 11;
                  break
                }
                return e.abrupt("return", this.__insuranceInfo = s);
              case 11:
                s.checked = !s.checked, s.__triggerEvent = a.type, this.handleChoosedInsurance(s);
              case 14:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.changeInsurance = function(e) {
        var t = this,
          a = this.data.allAddValue,
          n = void 0 === a ? [] : a,
          i = e.detail,
          r = i.saleInfo.find((function(e) {
            return e.checked
          }));
        if (r) {
          var s = this.insuranceTypes.find((function(e) {
              return e.skuCode == r.skuCode
            })),
            o = n.findIndex((function(e) {
              return e.shelfCode === i.shelfCode && e.spuCode === i.spuCode
            }));
          o > -1 && n.splice(o, 1), n.push(s), this.setData({
            allAddValue: n
          }, (function() {
            t.setPriceDetail()
          }))
        }
      }, I.handleChoosedInsurance = function(e) {
        var t = this,
          a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          n = this.data,
          i = n.allAddValue,
          r = void 0 === i ? [] : i,
          s = n.transferType,
          o = r.findIndex((function(t) {
            return t.shelfCode === e.shelfCode && t.skuCode === e.skuCode
          }));
        if (e.isCancelChoose = !1, o > -1 ? e.checked ? r[o] = e : r.splice(o, 1) : e.checked && r.push(e), "FF" == s && e.saleInfo.length > 1 && (e.checked ? this.changeInsurance({
            detail: e
          }) : (o = r.findIndex((function(t) {
            return t.shelfCode === e.shelfCode && t.spuCode === e.spuCode
          }))) > -1 && r.splice(o, 1)), !a) {
          var c = this.selectComponent("#insurance");
          c && c.handleChoosedInsurance(e)
        }
        if (this.setData({
            allAddValue: r
          }, (function() {
            t.setPriceDetail()
          })), a) {
          var u = {
            action: e.checked ? "hxzhifupage-yuekapop-sure" : "hxzhifupage-yuekapop-cancel",
            value: {
              scene: "selectAdditional" === e.__triggerEvent ? 1 : 0
            },
            productCategories: e
          };
          this.pushFFFlightEvent(u)
        }
      }, I.choosedIncrease = function(e) {
        var t = this,
          a = e.detail.productList,
          n = e.detail,
          i = (n.type, n.catetype, this.data),
          r = i.allAddValue,
          s = void 0 === r ? [] : r;
        i.increaseProducts, a.forEach((function(e) {
          var a = s.findIndex((function(t) {
            if ("9007" == e.categoryType) {
              var a = t.shelfCode === e.shelfCode && t.skuCode === e.skuCode && t.productName === e.productName && t.salePrice === e.salePrice;
              return e.checked && (t.passengerQuantities = e.passengerQuantities), a
            }
            var n = t.shelfCode === e.shelfCode && t.skuCode === e.skuCode;
            return t.segmentKeys ? n && t.segmentKeys[0].segmentIndex == e.segmentKeys[0].segmentIndex : n
          }));
          a > -1 ? e.checked || s.splice(a, 1) : e.checked && (t.sethuoxPoint("huox-zengzhi-buy", e, !1, {
            position: 3
          }), s.push(e))
        })), this.setData({
          allAddValue: s,
          showIncreaseData: e.detail.showIncreaseData || []
        }, (function() {
          t.setPriceDetail()
        }))
      }, I.chooseSameVan = function() {
        var e = this.data.allAddValue,
          t = void 0 === e ? [] : e;
        if (this.data.sameVanShelf && this.data.sameVanShelf.length) {
          var a = JSON.parse(JSON.stringify(this.data.sameVanShelf))[0],
            n = t.findIndex((function(e) {
              return "HX-WECHAT-CX-HX-DDTX-P19" == e.shelfCode
            }));
          a.checked = !a.checked, n > -1 ? a.checked ? t.splice(n, 1, a) : t.splice(n, 1) : a.checked && t.push(a), a.products && a.products.length && this.trackNewShelfSeat(a.checked ? "click" : "cancel", a.products, a.shelfCode), this.setData({
            allAddValue: t,
            sameVanShelf: [a],
            isChoosedSameVan: a.checked
          })
        }
      }, I.showSameVanInfo = function() {
        if (this.data.sameVanShelf && this.data.sameVanShelf.length) {
          var e = this.data.sameVanShelf[0];
          e.products && e.products.length && this.trackNewShelfSeat("detail-click", e.products, e.shelfCode)
        }
      }, I.changeSeating = function() {}, I.changeTrain = function() {}, I.getSelectSeatInfo = function() {
        var e = this.data.choosedSeatShelf,
          t = [],
          a = [];
        e.forEach((function(e, t) {
          e && 1 == e.type && (a[t] = e.value.map((function(e) {
            return e.submitSeat
          })).filter((function(e) {
            return void 0 !== e
          })))
        }));
        var n = [];
        e.filter((function(e, a) {
          e && 3 == e.type && (n[a] = e.value.filter((function(e) {
            return e.num > 0 && "HX-WECHAT-CX-HX-DDTX-P8" !== e.shelfCode && "HX-WECHAT-CX-HX-DDTX-P20" !== e.shelfCode
          })), t[a] = e.value.filter((function(e) {
            return e.num > 0 && "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfCode
          })))
        }));
        var i = [];
        return e.filter((function(e, t) {
          e && 1 !== e.type && 3 !== e.type && (i[t] = e.value.filter((function(e) {
            return e.num > 0 && "HX-WECHAT-CX-HX-DDTX-P8" !== e.shelfCode && "customizedCarriage" !== e._type
          })))
        })), {
          choosedSeats: a,
          selectedWo: n,
          chooseEleSeat: i,
          chooseSameBox: t
        }
      }, I.continueBook = function(e) {
        var t = e.detail.type;
        this.limitPassContinue = !0, "submit" == t ? this.handleSubmit() : this.handleNextStep()
      }, I._handleNextStepImpl = wx.tcUtil.debounce(r(e().mark((function t() {
        var a, n, r, s, o, c, d, l, h, f, g, T, m, v, x, S, D, I, w, A, F, N, _, B, X, M, E, H, L, O, j, R, W, V, U, q, G, z, K, Y, Q, Z, J, $, te, ie, re, se, oe, ce, ue, de, le, he, fe, pe, ge, Te, me, Ce, ye, be, ke, ve, xe, Se, Pe, De, Ie, we, Ae, Fe, Ne, _e, Be, Xe, Me, Ee, He, Le = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, this.preCheck();
            case 2:
              if (e.sent) {
                e.next = 6;
                break
              }
              return wx.hideLoading(), e.abrupt("return");
            case 6:
              if (!this.data.isBackLogin || this.isLogin()) {
                e.next = 11;
                break
              }
              return this._hxHandleBackNext = !0, this.passengerCmp.goFXPassenger(!0), wx.hideLoading(), e.abrupt("return");
            case 11:
              if (this.validateAddValuePassengerNum()) {
                e.next = 14;
                break
              }
              return wx.hideLoading(), e.abrupt("return");
            case 14:
              if (a = this.data, n = a.refId, r = a.planCode, s = a.passengers, o = a.phone, c = a.planInfo, d = a.routes, l = a.transferType, h = a.routeIndex, f = a.is12306Split, g = a.crossrequestid, T = a.tempInfos, m = a.ffPackageYxPrice, v = a.packageOrderForm, x = a.trueUnionFlightFlag, S = a.flightCoupon, D = a.packageProduct, I = a.promotionsList, w = a.airMidendConfig, A = a.registerMembers, F = a.synRegisterMembers, N = a.bookType, _ = a.milePrice, B = a.mileRules, X = a.orderType, M = a.flightActiveList, E = a.childBabyCount, H = a.isTTAndAllSameTrain, L = a.hxTicketcheck, O = a.threeSameTrain, j = a.splitToMergeFalg, R = a.trainCoupon, W = a.useTTMiles, V = a.noBianjieEntranceTTBoolean, U = a.noBianjieEntranceTTVal, q = a.loginProSelectedData, a.noBianjieEntranceYejianAB, a.isNightOrder, G = this.options, z = this.getShelfAll(), K = this.book1_5 && this.book1_5.pVal || {}, z && z.length && (Y = [], z.forEach((function(e) {
                  Y.push(e.skuCode + "-" + e.salePrice)
                })), K.selectedProduct2 = Y.join(";"), K.selectedProduct15 && (K.selectedProduct2 = K.selectedProduct2.replace(K.selectedProduct15, ""))), "2" === G.isFromFlight && (K.kktraceid = G.kktraceid, K.position = G.position, K.label = G.label, Object.assign(K, u({}, E))), ["TTT", "TT"].includes(l) && (K.channelCode = G.channelCode || "", K.segmentType = G.segmentType || ""), Q = this.getPsgNumToPushEvent(s) || {}, Z = [], J = this.addTTEventParams() || {}, c.tcDuomaiInfo && c.tcDuomaiInfo.buyMoreCity && (J.buyMoreCity = c.tcDuomaiInfo.buyMoreCity, J.sameTraffic = !0, J.trafficType = 1 == c.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), c.isT_TG && (J.trafficType = 3 === (c.trafficInfos || []).length ? "T_T_G" : "T_TG", J.planCode = "050002"), "FF" === l && (Z = T.map((function(e) {
                  return e.serialNo
                })) || []), ($ = P.trainStore.getStore("commonTrack") || {}).loginDetail = (0, p.getLoginDetailTrack)(), ie = (te = d || [])[f ? h - 1 : 0] || {}, re = te[f ? h - 1 : te.length - 1] || {}, ne.pushEvent("hxwx-new-txy-submit-click", u({
                  channelType: (0, y.getIsEticketStatus)(z) ? "电子客票" : "12306电子票",
                  trafficType: c.isT_TG ? "TG" : this.data.isTTAndAllSameTrain ? "TT_TT" : c.trafficType,
                  tdName: c.tdName,
                  fromCity: ie.fromCity,
                  toCity: re.toCity,
                  fromDate: ie.fromDateTime,
                  refId: n,
                  planCode: r
                }, K, this.pushEventParams, {
                  orderType: X,
                  checkedProductsList: z.map((function(e) {
                    return {
                      skucode: e.skuCode,
                      spucode: e.spuCode,
                      categoryType: e.categoryType,
                      shelfcode: e.shelfCode
                    }
                  })),
                  outrefId: this.options.outRefid || "",
                  internationalTraffic: this.data.isLaosTrain,
                  productType: this.data.packageProductType,
                  ruleCode: this.data.ruleCode,
                  subType: this.options.subType
                }, J, Q, {
                  lsd: Z
                }, $, {
                  category: this.data.trackCache.category,
                  B1youhuiTag: getApp().globalData._hxBk1MaxDiscountAmount ? "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元" : null
                })), se = this.selectComponent("#wxModal"), oe = s.every((function(e) {
                  var t = (e.buyType || "").toString();
                  return ["2", "3"].includes(t)
                })), !(s.length && oe && l.indexOf("F") > -1)) {
                e.next = 39;
                break
              }
              return se && se.show({
                type: "A",
                title: "温馨提示",
                content: "儿童不能单独下单，请添加成人后操作。",
                button: [{
                  text: "我知道了",
                  style: "font-weight:bold;"
                }]
              }), wx.hideLoading(), e.abrupt("return");
            case 39:
              if (this.checkBookOrderData(this.handleNextStep)) {
                e.next = 42;
                break
              }
              return wx.hideLoading(), e.abrupt("return");
            case 42:
              if (!this.isSpePassengerChoosedCustomizedCarriage()) {
                e.next = 45;
                break
              }
              return wx.hideLoading(), e.abrupt("return");
            case 45:
              if (this.limitPassContinue || !(l.indexOf("T") > -1)) {
                e.next = 58;
                break
              }
              if (ce = d.filter((function(e) {
                  return "T" == e.routeType
                })), ue = f ? H ? [ce[h - 1], ce[h - 0]] : [ce[h - 1]] : ce, de = this.selectComponent("#limitConsumePopMask"), e.t0 = de, !e.t0) {
                e.next = 54;
                break
              }
              return e.next = 53, de.bookingPassengerLimit(s, ue, n, r, l, c, "nextStep");
            case 53:
              e.t0 = e.sent;
            case 54:
              if (!e.t0) {
                e.next = 58;
                break
              }
              return wx.hideLoading(), e.abrupt("return");
            case 58:
              if ("FF" != l || !this.fareRuleCheckFunc()) {
                e.next = 61;
                break
              }
              return wx.hideLoading(), e.abrupt("return");
            case 61:
              if (this.data.noBianjieEntranceYejianAB && ("TT" === l || "TTT" === l) || (0, y.getIsEticketStatus)(z) || "FF" == l) {
                e.next = 73;
                break
              }
              return e.next = 65, (0, b.judgeNightOrder)();
            case 65:
              if (le = e.sent, he = le.isNightOrder, le.restTime, le.nextStartTime, !he) {
                e.next = 73;
                break
              }
              return wx.showModal({
                title: "",
                content: "夜间12306铁路局系统维护，可选择其他预定服务或等5点之后再预订",
                showCancel: !1,
                confirmText: "我知道了"
              }), wx.hideLoading(), e.abrupt("return");
            case 73:
              if (!((fe = ne.getStorage("train.selectPassengerListNew_WX_Friends") || []).length > 0)) {
                e.next = 104;
                break
              }
              pe = !0, ge = !1, Te = void 0, e.prev = 78, me = function() {
                var e = ye.value;
                return e.faceVerifyCode && ["LY0513000907", "LY0513000908", "LY0513000900", "LY0513000135"].indexOf(e.faceVerifyCode) > -1 ? (ne.pushEvent("hxwx-new-txy-dhy-show", {
                  trafficType: Le.data.transferType,
                  Scene: 0
                }), Le.setData({
                  isShowVerifyConfirm: 1,
                  verifyPass: e
                }), Le.verifySuccessCallback = function() {
                  ne.showToast("安全认证成功，正在为您新增乘客", (function() {
                    Le.handleUnselectPassengerShare({
                      detail: e
                    }), e.faceVerifyCode = null;
                    var t = ae.getTrainUser(),
                      a = t && t.username,
                      n = ne.getStorage("train.selectPassengerListNew_" + a);
                    ne.setStorage("train.selectPassengerListNew_" + a, [].concat(i(n), [e])), Le.isRemoveWxFriends(), Le.passengerAdd(e)
                  }))
                }, "break") : void 0
              }, Ce = fe[Symbol.iterator]();
            case 81:
              if (pe = (ye = Ce.next()).done) {
                e.next = 88;
                break
              }
              if ("break" !== me()) {
                e.next = 85;
                break
              }
              return e.abrupt("break", 88);
            case 85:
              pe = !0, e.next = 81;
              break;
            case 88:
              e.next = 94;
              break;
            case 90:
              e.prev = 90, e.t1 = e.catch(78), ge = !0, Te = e.t1;
            case 94:
              e.prev = 94, e.prev = 95, !pe && Ce.return && Ce.return();
            case 97:
              if (e.prev = 97, !ge) {
                e.next = 100;
                break
              }
              throw Te;
            case 100:
              return e.finish(97);
            case 101:
              return e.finish(94);
            case 102:
              return wx.hideLoading(), e.abrupt("return");
            case 104:
              if (be = [], d.length > 1 && d.forEach((function(e, t) {
                  "2" == e.saleFlag || "3" == e.saleFlag ? be.push("预约") : 0 == e.seating.seats ? be.push("抢票") : e.seating.queryKey && 2 != e.seating.flag && 3 != e.seating.flag ? be.push("补票") : 2 == e.seating.flag ? be.push("向后多买") : 3 == e.seating.flag ? be.push("向前多买") : be.push("有票")
                })), !(["FF", "TF", "FT"].indexOf(l) > -1 && w && w.registerType < 1 && (F || []).length)) {
                e.next = 120;
                break
              }
              return e.next = 109, this.batchRegisterAirMember();
            case 109:
              if ((ke = e.sent) && ke.data && ke.data.success && ke.data.values && ke.data.values.length && ke.data.values.every((function(e) {
                  return e.registSuccess
                }))) {
                e.next = 119;
                break
              }
              return ve = this.data.synRegisterMembers, xe = ve, this.batchRegisterFailHandle(xe, ke, 2), this.updateRegisterMembers(), wx.hideLoading(), e.abrupt("return");
            case 119:
              this.batchRegisterSuccessHandle(ke);
            case 120:
              if (Se = this.getSelectSeatInfo(), Pe = Se.selectedWo, De = Se.chooseEleSeat, Ie = Se.choosedSeats, we = Se.chooseSameBox, Ae = this.selectComponent("#tripSummary"), this.data.paymentSwitch && (c.paymentSwitch = this.data.paymentSwitch), Fe = {
                  passengers: s,
                  phone: o.replace(/\s+/g, ""),
                  planInfo: c,
                  ticketmode: be.join(""),
                  routes: d,
                  transferType: l,
                  choosedSeats: Ie,
                  allAddValue: z.filter((function(e) {
                    return !e._autoBind
                  })),
                  selectedWo: Pe,
                  refId: n,
                  planCode: r,
                  chooseEleSeat: De,
                  chooseSameBox: we,
                  crossrequestid: g,
                  tempInfos: T,
                  ffPackageYxPrice: m,
                  packageOrderForm: v,
                  trueUnionFlightFlag: x,
                  flightCoupon: S,
                  packageProduct: D,
                  promotionsList: I,
                  flightActiveList: M,
                  registerMembers: A,
                  milePrice: _,
                  mileRules: B,
                  orderType: X,
                  childBabyCount: E,
                  isLaosTrain: this.data.isLaosTrain,
                  ruleCode: this.data.ruleCode,
                  packageProductType: this.data.packageProductType,
                  bindingShelfs: this.data.bindingShelfs,
                  hxTicketcheck: L,
                  threeSameTrain: O,
                  userRightsData: {
                    trainCoupon: null,
                    useTTMiles: null,
                    loginPromition: null
                  },
                  relateRecallInfoList: JSON.parse(this.book1_5.relateRecallInfoList || "[]"),
                  noBianjieEntranceTTVal: U,
                  noBianjieEntranceTTBoolean: V,
                  noBianjieEntranceYejianAB: this.data.noBianjieEntranceYejianAB,
                  workTimeMsg: this.data.workTimeMsg,
                  cardNoLoseAB: this.data.cardNoLoseAB,
                  noPasswordPayEligible: this.data.noPasswordPayEligible,
                  comDirectDebit: this.data.comDirectDebit,
                  hXmianmiAB: this.data.hXmianmiAB,
                  isCloseMiles: this.data.isCloseMiles,
                  isCloseCoupon: this.data.isCloseCoupon,
                  stpBlockCodeList: this.data.stpBlockCodeList
                }, ["12306split", "12306youxiang"].includes(N) && (Fe.disclaimer = Ae && Ae.data && Ae.data.isNewTips ? "预定提示：若遇余票不足等情况，可能会出票失败，建议您购买其他车次，退改费用需自行承担" : ""), ["TTT", "TT"].includes(l) && V && (Fe.userRightsData = {
                  trainCoupon: R,
                  useTTMiles: W,
                  loginPromition: q
                }), Ne = this.selectComponent("#tripSummary"), _e = null, !Ne) {
                e.next = 138;
                break
              }
              return e.prev = 129, Be = Ne.createSelectorQuery(), e.next = 133, new Promise((function(e, t) {
                var a = setTimeout((function() {
                  t(new Error("Query timeout"))
                }), 1500);
                Be.select("#tripTrainDisclaimer").boundingClientRect((function(n) {
                  return clearTimeout(a), n ? void e(n) : void t(new Error("Element not found"))
                })).exec()
              }));
            case 133:
              _e = e.sent, e.next = 138;
              break;
            case 136:
              e.prev = 136, e.t2 = e.catch(129);
            case 138:
              _e && (Fe.disclaimer = "温馨提示：若遇余票不足等情况，可能会出票失败，建议您补买其他车次，退改费用需自行承担"), "FF" == l && (Fe.dynamicPackage = 2 == this.data.flightProductSystem && 2 == this.data.saleModel, Fe.flightProductSystem = this.data.flightProductSystem, Fe.saleModel = this.data.saleModel), Xe = ee.md5((new Date).getTime()), Fe.storeKey = Xe, C.default.set("book2", Fe), Me = this.data.bookType || "", this.data.is12306Split && this.data.isCombineBook && !this.data.isTTAndAllSameTrain && (Me = "12306youxiang"), "FF" == l && (Me = ""), Ee = k.default.hxMinPath + "/book2_5/index?bookType=" + Me + "&storeKey=" + Xe, this.data.routeIndex && (Ee = Ee + "&routeIndex=" + this.data.routeIndex), this.options.outRefid && (Ee = Ee + "&outRefid=" + this.options.outRefid), this.data.isDetailgaiban && (Ee += "&isDetailgaiban=1"), He = this.pushEventParams.isSale, ["TT", "TTT"].includes(l) && (Ee = Ee + "&isSale=" + He, this.data.multiFlag && (Ee += "&multiFlag=1"), "A" === this.data.fourthTrainAB && this.data.isTTAndAllSameTrain && (Ee += "&isMultiSameTrain=1")), Ee += "&subType=" + (this.options.subType || ""), this.data.splitToMerge && f && j && (Ee += "&splitToMergeFalg=1"), ["TTT", "TT"].includes(l) && (V && (Ee += "&supportBook2UserRights=1"), (this.options.channelCode || this.options.segmentType) && (Ee += "&channelCode=" + (this.options.channelCode || "") + "&segmentType=" + (this.options.segmentType || ""))), wx.hideLoading(), wx.navigateTo({
                url: Ee,
                fail: function() {
                  wx.showToast({
                    title: "跳转失败，请稍后重试",
                    icon: "none"
                  })
                },
                success: function() {
                  var e = Le.selectComponent("#passenger");
                  e && (e.data._router25 = !0)
                }
              });
            case 157:
            case "end":
              return e.stop()
          }
        }), t, this, [
          [78, 90, 94, 102],
          [95, , 97, 101],
          [129, 136]
        ])
      }))), 500), I.handleNextStep = function() {
        return wx.showLoading({
          title: "处理中",
          mask: !0
        }), this._handleNextStepImpl()
      }, I.getTrainShelfChannelCode = function() {
        var e = this.data,
          t = e.allAddValue,
          a = e.transferType,
          n = "";
        if ("TT" == a || "TTT" == a) {
          var i = (t = t || []).filter((function(e) {
            return e && e.extendInfo && e.extendInfo.identificationCode
          }));
          n = i.length ? i[i.length - 1].extendInfo.huiXingMutexCode : ""
        }
        return n || this.options.channelCode || ""
      }, I.addTTEventParams = function() {
        var e = this.data,
          t = e.allAddValue,
          a = void 0 === t ? [] : t,
          n = e.planInfo,
          i = void 0 === n ? {} : n,
          r = e.routes,
          s = void 0 === r ? [] : r,
          o = e.transferType,
          c = void 0 === o ? "" : o,
          u = e.bookType,
          d = void 0 === u ? "" : u,
          l = {
            "12306split": "0y12306fkyd",
            "12306youxiang": "5y12306yjyd",
            fast: "15dzkpbjsydzxxzy",
            normal: "10yptydzxxzy",
            prebook: "12306ydyyq"
          },
          h = a.find((function(e) {
            return e.huiXingMutexCode == l[d]
          })) || {};
        return "TT" != c && "TTT" != c ? {} : {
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
      }, I.cancelVerifyModal = function() {
        this.setData({
          isShowVerifyConfirm: 0
        }), ne.pushEvent("hxwx-new-txy-dhy-fqsh-click", {
          trafficType: this.data.transferType,
          Scene: 0
        });
        var e = ne.getStorage("train.selectPassengerListNew_WX_Friends");
        this.handleUnselectPassengerShare({
          detail: e
        }, !0), this.isRemoveWxFriends()
      }, I.confirmVerifyModal = function() {
        var e;
        this.setData({
          isShowVerifyConfirm: 0
        }), ne.pushEvent("hxwx-new-txy-dhy-qsh-click", {
          trafficType: this.data.transferType,
          Scene: 0
        });
        var t = this.data.verifyPass;
        this.handleVerifyCode((s(e = {
          code: t.faceVerifyCode,
          config: JSON.stringify({
            combo: 1,
            kp: 1,
            guideType: "LY0513000907" == t.faceVerifyCode ? 1 : 2,
            comboSort: 1,
            eleSort: 2
          })
        }, "code", t.faceVerifyCode), s(e, "faceVerifyCode", t.faceVerifyCode), s(e, "guideType", "LY0513000907" == t.faceVerifyCode ? 1 : 2), s(e, "verifyType", 8), s(e, "handleSceneFlag", "4fs8u3jfd0p9"), s(e, "hideFaceVerify", t.hideFaceVerify), e))
      }, I.handleVerifyCode = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c, d, l;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n = "", i = "tradeVerify", r = {}, "LY0513000907" == a.faceVerifyCode ? n = "mobile" : "LY0513000908" == a.faceVerifyCode && (n = "face"), "LY0513000135" != a.faceVerifyCode) {
                  e.next = 12;
                  break
                }
                return ne.showLoading(), i = "passenger", e.next = 9, this.getOwnerInfo();
              case 9:
                s = e.sent, ne.hideLoading(), s && (o = s.passengerName, c = s.cardNo, d = s.cardType, l = s.passengerId, r = {
                  name: o || "",
                  cardNo: c || "",
                  cardType: d || "",
                  passengerId: l || ""
                });
              case 12:
                J.goCheck(u({
                  sceneCode: a.code,
                  scene: "LY0513000135" == a.code && 8 == a.verifyType ? 33 : "LY0513000135" == a.code && 9 == a.verifyType ? 34 : "LY0513000135" == a.code && 10 == a.verifyType ? 35 : a.verifyType,
                  scene2: "登录",
                  username: this.isLogin() ? ae.getTrainUser().username : "",
                  pswd: "********",
                  phone: ne.getStorage("train_kyfwPhone") || "",
                  flag: i,
                  hideFaceVerify: a.hideFaceVerify,
                  category: n
                }, r), {
                  shortChannel: 2,
                  shortCode: a.code,
                  shortSource: "contacts",
                  handleSceneFlag: a.handleSceneFlag,
                  handleData: {
                    type: 3,
                    username: this.data.userName,
                    password: "********",
                    "lake:goods-shelves-forverify": []
                  }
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
      }(), I.getOwnerInfo = r(e().mark((function t() {
        var a, n, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = ae.getTrainLogged() && ae.getTrainUser() && ae.getTrainUser().username, e.next = 3, (0, T.get12306PassengerList)({
                username: a,
                real: !0
              });
            case 3:
              if (!((n = e.sent) && n.data && n.data.success && n.data.passengerList && n.data.passengerList.length)) {
                e.next = 8;
                break
              }
              if (!(i = n.data.passengerList.find((function(e) {
                  return e.isOwner
                })))) {
                e.next = 8;
                break
              }
              return e.abrupt("return", i);
            case 8:
              return e.abrupt("return", null);
            case 9:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.unifiedVerifySuccessCallBack = function() {
        var e = ne.getH5PostData("faceVerifyResult"),
          t = ne.getH5PostData("goods-shelves-forverify");
        (e || t && t.verifyResult) && (this.verifySuccessCallback && this.verifySuccessCallback(), this.verifySuccessCallback = null)
      }, I.handleCheckDesc = function(e) {
        var t = e.detail || {};
        if ("busServiceFee" !== t.type) {
          var a = t.categoryType,
            n = this.data.insMask;
          n.visible = !0, n.title = t.productName, n.content = t.configTextList.productServiceDes.replace(/&nbsp;/g, "");
          var i = t.extendInfo || {},
            r = this.data,
            s = r.transferType,
            o = (r.planInfo, t.shelfCode);
          if (["TT", "TTT"].indexOf(s) > -1) {
            var c = i.insuranceIntroduce,
              d = i.compensateNotice,
              l = i.compensateNoticeUrl,
              h = void 0 === l ? "" : l;
            if ("9011" == t.categoryType) {
              var f = d ? d + h : (0, v.handleInsuranceIntroduce)({
                shelfCode: o,
                insuranceIntroduce: c,
                products: [t]
              });
              n.content = f || n.content
            } else if (["HX-WECHAT-CX-HX-CCXQ-P25", "HX-WECHAT-CX-HX-CCXQ-P21", "HX-WECHAT-CX-HX-CCXQ-P9"].includes(t.shelfCode) && t && t.extendInfo && t.extendInfo.configTextList) {
              if (this.showV3Explain(t)) return
            } else if ("9049" == t.categoryType && i.subSkuInfos && i.subSkuInfos.length && i.subSkuInfos.find((function(e) {
                return "9011" == e.cateCode
              }))) {
              var p = d ? d + h : (0, v.handleInsuranceIntroduce)({
                shelfCode: o,
                insuranceIntroduce: c,
                products: [t]
              });
              a = "9011", n.content = p + n.content
            }
          }
          n.type = "default", n.currentData = {
            cancelBtnText: "",
            sureBtnText: "",
            showBtn: "FF" == s,
            spuCode: t.spuCode,
            checked: t.checked ? "1" : "0"
          }, "FF" === s || ["TI", "IT"].includes(s) || (n.currentData = u({}, n.currentData, {
            extendInfo: i,
            categoryType: a
          })), this.setData({
            insMask: n
          })
        } else {
          var g = t.tip || "";
          ne.showAlert(g, "知道了", "#06C584")
        }
      }, I.handlecheckTFdeductInfo = function(e) {
        var t = e.detail || {},
          a = this.data.insMask;
        a.visible = !0, a.title = "规则说明", a.content = t.deductRemark, a.type = "default", a.currentData = {
          cancelBtnText: "",
          sureBtnText: "知道了",
          showBtn: !0,
          checked: "2"
        }, this.setData({
          insMask: a
        })
      }, I.descMaskCancel = function() {
        var e = this.data.insMask;
        e.visible = !1, this.setData({
          insMask: e
        })
      }, I.selectAdditional = function(e) {
        var t = this.selectComponent("#insurance"),
          a = this.data.insMask,
          n = t.data.showList,
          i = n.findIndex((function(e) {
            return e.spuCode == a.currentData.spuCode
          }));
        a.currentData = u({}, a.currentData, {
          checked: e.detail
        }), a.visible = !1;
        var r = n[i];
        r.checked = !r.checked, r.__triggerEvent = e.type, this.handleChoosedInsurance(r), this.setData({
          insMask: a
        })
      }, I.setPriceDetail = r(e().mark((function t() {
        var a, n, i, r, o, c, d, l, h, f, p, g, T, m, C, b, k, v, x, S, P, D, I, w, A, F, N, _, B, X, M, E, H, L, O, j, R, W, V, U, G, z, K = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ((a = this.data.isPriceNormalization) || this.isNeedPriceDetail()) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              if (n = this.selectComponent("#submitOrder"), i = 0, !(n || ["TTT", "TT"].includes(this.data.transferType) && this.data.noBianjieEntranceTTBoolean || a)) {
                e.next = 35;
                break
              }
              if (r = this.data, o = r.busServiceFee, c = r.passengers, d = r.routes, l = r.trainCoupon, h = r.routeIndex, f = r.multiFlag, p = r.flightCoupon, g = r.tempInfos, T = r.trafficType, m = r.transferType, C = r.reduceAmount, b = r.milePrice, k = r.bookType, v = r.isCombineBook, x = r.useTTMiles, r.flightCouponStyle, r.planInfo, S = r.splitToMerge, P = r.splitToMergeFalg, D = r.ifilightActiveList, I = r.loginProSelectedData, w = [], A = [], T.indexOf("F") > -1 || ["TI", "IT"].includes(m) ? (C > 0 && (i = c.filter((function(e) {
                  return 1 == e.linkerType || 1 == e.buyType || 1 == e.pType
                })).length), l && A.push(u({}, l, {
                  title: l.typeName,
                  price: l.price,
                  count: 1
                })), p && "CASH" !== p.goodsType && A.push(u({}, p, {
                  title: p.typeName,
                  price: p.price,
                  count: 1,
                  type: "flightVoucher"
                })), b && w.push({
                  title: "同程里程抵现",
                  price: b,
                  type: "flightMiles"
                }), D && D.length && (F = D[0], w.push({
                  title: F.actOuterTitle,
                  price: F.discountPrice,
                  type: "iflightActivity"
                }))) : l && w.push(l), x && x.discount && w.push({
                  title: "里程优惠",
                  price: x.discount,
                  type: x.type
                }), I && I.valuePrice && w.push({
                  title: I.labelName,
                  price: I.valuePrice,
                  type: I.textType
                }), this.setData({
                  adultNum: i
                }), N = this.getShelfAll(!1), _ = f, B = (0, y.handleShelfAddValue)({
                  passengers: c,
                  allAddValue: N
                }), _ ? B = B : (f && "12306youxiang" !== k && "12306splitToCombine" !== k && !v || 0 === N.length) && (B = []), X = {}, ["FT", "TF"].includes(this.data.trafficType) && (M = this.data.planInfo.trafficInfos, E = void 0 === M ? [] : M, H = this.data.trafficType.indexOf("F"), X = ne.shortObj(E[H], "seating.deductInfo", {})), "A" === this.data.fourthTrainAB && this.data.isTTAndAllSameTrain || !S || "12306split" !== k || (k = "12306youxiang"), L = s({
                  TFdeductInfo: X,
                  busServiceFee: o,
                  passengers: c,
                  routes: d,
                  routeIndex: h,
                  multiFlag: f,
                  allAddValue: B,
                  discounts: w,
                  flightDiscounts: A,
                  tempInfos: g,
                  trafficType: T,
                  transferType: m,
                  bookType: k,
                  isCombineBook: v,
                  isMultiSameTrain: "A" === this.data.fourthTrainAB && this.data.isTTAndAllSameTrain,
                  splitToMerge: S,
                  is12306Split: !P && (!v && this.data.is12306Split)
                }, "routeIndex", this.data.routeIndex), n || !["TTT", "TT"].includes(m) || !this.data.noBianjieEntranceTTBoolean) {
                e.next = 25;
                break
              }
              return O = (0, q.default)(L) || {}, j = O.priceData, R = O.totalPrice, W = O.discountPrice, this.setData({
                priceData: j,
                kktotalPrice: R,
                discountReducePrice: W
              }), e.abrupt("return");
            case 25:
              if (n || !this.data.isPriceNormalization) {
                e.next = 31;
                break
              }
              return V = (0, q.default)(L) || {}, U = V.priceData, G = V.totalPrice, z = V.discountPrice, this.setData({
                priceData: U,
                kktotalPrice: G,
                discountReducePrice: z
              }), this.computeGuideDiscounts(), this.checkNoPasswordPay(G, "book2"), e.abrupt("return");
            case 31:
              if (n.setPriceDetail(L, (function(e) {
                  var t = e.priceData || [],
                    a = e.totalPrice,
                    n = e.discountPrice,
                    i = e.isTikcetPirceEqual1 || !1;
                  K.setData({
                    priceData: t,
                    kktotalPrice: a,
                    discountReducePrice: n,
                    isTikcetPirceEqual1: i
                  }), K.computeGuideDiscounts(), K.checkNoPasswordPay(e.totalPrice, "book2")
                })), "FF" != m) {
                e.next = 35;
                break
              }
              return e.next = 35, this.getBookXReq(c);
            case 35:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.handleToBookByLogin = function(e) {
        var t = e.detail;
        t && (this.__tempLoginShelf = t), this.setData({
          isShowLogin: !1
        });
        var a = this.data.transferType;
        return ["TB", "BT", "TF", "FT"].indexOf(a) > -1 ? (this.__tempLoginShelfStatus = !!t, this.setData({
          convenientStatus: "bjgp"
        }), void this.selectComponent("#passenger").addPassenger()) : void this.execBookOrder()
      }, I.get12306SensitiveTrackValue = function() {
        var e = this.data,
          t = e.passengers,
          a = void 0 === t ? [] : t,
          n = e.trafficType,
          i = e.trainCoupon,
          r = e.flightCoupon,
          s = e.milePrice,
          o = void 0 === s ? 0 : s,
          c = e.useTTMiles,
          u = e.loginProSelectedData,
          d = this.getShelfAll(),
          l = a.some((function(e) {
            return e && e.is12306 && e.cardNo && e.cardNo.indexOf("*") > -1
          })),
          h = !!(i || r || o > 0 || c && c.discount > 0 || u && u.valuePrice > 0);
        return {
          is12306chupiao: !(0, y.getIsEticketStatus)(d),
          chengketuomin: l,
          addyouhui: h,
          addProduct: d.length > 0,
          channelCode: this.options.channelCode || "",
          trafficType: n || (this.data.planInfo || {}).trafficType || ""
        }
      }, I.push12306SensitiveShowTrack = function() {
        ne.pushEvent("HX12306chengketuomin-show", this.get12306SensitiveTrackValue())
      }, I.hasCardNoLose = function() {
        var e = this,
          t = this.data,
          a = t.passengers,
          n = t.transferType,
          i = {},
          r = [];
        if (a.forEach((function(e) {
            e.is12306 && e.cardNo.indexOf("*") > -1 && !i[e.cardNo] && (i[e.cardNo] = !0, r.push(e))
          })), r && r.length) {
          var s = this.selectComponent("#setCertNoPop");
          return s && s.init(r, (function(t) {
            r.forEach((function(e, n) {
              a.forEach((function(a) {
                a.Lid === e.Lid && (a.cardNo = t[n])
              }))
            })), Q.setPassengers(n, a), e.setData({
              passengers: a
            }, (function() {
              e.handleSubmit()
            }))
          })), !0
        }
        return !1
      }, I._handleSubmitImpl = wx.tcUtil.debounce(function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c, d, l, h, f, g, T, m, C, b, k, v, x, S, D, I, w, A, F, N, _, B, X, M, E, H, L, O, j, R, W, V, U = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, this.fetchAutoBindShelf(!0);
              case 2:
                return e.next = 4, this.preCheck();
              case 4:
                if (e.sent) {
                  e.next = 8;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 8:
                if (!this.data.isBackLogin || this.isLogin()) {
                  e.next = 14;
                  break
                }
                return this._hxHandleBackSubmit = !0, this._hxHandleBackSubmitEvent = a, this.passengerCmp.goFXPassenger(!0), wx.hideLoading(), e.abrupt("return");
              case 14:
                if (this.validateAddValuePassengerNum()) {
                  e.next = 17;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 17:
                if (n = (a || {}).detail, i = this.data.btnServiceData, this.validateDoubleButtonStudent(this.getShelfAll(), this.data.passengers, this.data.btnServiceData, this.data.transferType, n)) {
                  e.next = 23;
                  break
                }
                return ne.showAlertMsg({
                  msg: "当前乘客不支持便捷购票，请选择普通预订",
                  btnText: "知道了"
                }), wx.hideLoading(), e.abrupt("return");
              case 23:
                if ((r = this.data.treeRoutesShelfProducts || []) && r.length && ((s = r[0].products || []) && s.length && this.trackNewShelfSeat("order-submit", s, s[0].shelfCode)), ["normal", "fast-btn"].includes(n) && i && i.shelfCode && (this.data.doubleBtn3AB || this.data.doubleBtn4AB) && this.setData({
                    submitType: n
                  }, (function() {
                    "fast-btn" === n && U.trackNewShelfSeat("click", i.products, i.shelfCode), "normal" === n && U.trackNewShelfSeat("cancel", i.products, i.shelfCode)
                  })), o = this.selectComponent("#wxModal"), c = this.data.passengers.every((function(e) {
                    var t = (e.buyType || "").toString();
                    return ["2", "3"].includes(t)
                  })), !(this.data.passengers.length && c && this.data.transferType.indexOf("F") > -1)) {
                  e.next = 33;
                  break
                }
                return o && o.show({
                  type: "A",
                  title: "温馨提示",
                  content: "儿童不能单独下单，请添加成人后操作。",
                  button: [{
                    text: "我知道了",
                    style: "font-weight:bold;"
                  }]
                }), this.pushFFFailEventBook2({
                  errorCode: "儿童不能单独下单",
                  errorMessage: "儿童不能单独下单，请添加成人后操作。"
                }), wx.hideLoading(), e.abrupt("return");
              case 33:
                if ((d = this.selectComponent("#submitOrder")) && d.hidePriceDetail(), l = this.data, h = l.refId, f = l.planCode, g = l.planInfo, l.bookType, T = l.routes, l.multiFlag, m = l.transferType, C = l.loginInfo, b = l.allAddValue, k = l.passengers, v = l.policyholder, x = l.orderType, l.trainInfo, S = l.routeIndex, D = l.is12306Split, I = l.childBabyCount, w = l.isTTAndAllSameTrain, A = l.tempInfos, l.noBianjieEntranceYejianAB, l.isNightOrder, F = this.options, !this.showNoPasswordPayGuidePopup(a)) {
                  e.next = 40;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 40:
                if (this.checkTIBookOrderData(this.handleSubmit)) {
                  e.next = 43;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 43:
                if (this.checkBookOrderData(this.handleSubmit)) {
                  e.next = 46;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 46:
                if (this.limitPassContinue || !(m.indexOf("T") > -1)) {
                  e.next = 59;
                  break
                }
                if (N = T.filter((function(e) {
                    return "T" == e.routeType
                  })), _ = D ? w ? [N[S - 1], N[S - 0]] : [N[S - 1]] : N, B = this.selectComponent("#limitConsumePopMask"), e.t0 = B, !e.t0) {
                  e.next = 55;
                  break
                }
                return e.next = 54, B.bookingPassengerLimit(k, _, h, f, m, g, "submit");
              case 54:
                e.t0 = e.sent;
              case 55:
                if (!e.t0) {
                  e.next = 59;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 59:
                if ("FF" != m) {
                  e.next = 79;
                  break
                }
                if (!this.fareRuleCheckFunc()) {
                  e.next = 63;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 63:
                if (e.t1 = !v, !e.t1) {
                  e.next = 68;
                  break
                }
                return e.next = 67, this.checkFFPostOrderInsuranceAdultSelection(b);
              case 67:
                e.t1 = e.sent;
              case 68:
                if (!e.t1) {
                  e.next = 71;
                  break
                }
                return wx.hideLoading(), e.abrupt("return");
              case 71:
                X = this.book1_5 && this.book1_5.pVal || {}, b && b.length && (M = [], b.forEach((function(e) {
                  M.push(e.skuCode + "-" + e.salePrice)
                })), X.selectedProduct2 = M.join(";"), X.selectedProduct15 && (X.selectedProduct2 = X.selectedProduct2.replace(X.selectedProduct15, ""))), "2" === F.isFromFlight && (X.kktraceid = F.kktraceid, X.position = F.position, X.label = F.label, Object.assign(X, u({}, I))), g.isT_TG && (X.trafficType = 3 === (g.trafficInfos || []).length ? "T_T_G" : "T_TG", X.planCode = "050002"), E = A.map((function(e) {
                  return e.serialNo
                })) || [], ne.pushEvent("hxwx-new-txy-submit-click", u({
                  trafficType: g.isT_TG ? "TG" : this.data.isTTAndAllSameTrain ? "TT_TT" : g.trafficType,
                  tdName: g.tdName,
                  fromCity: T[0].fromCity,
                  toCity: T[1].toCity,
                  fromDate: T[0].fromDateTime,
                  refId: h,
                  planCode: f
                }, X, {
                  orderType: x,
                  checkedProductsList: b.map((function(e) {
                    return {
                      skucode: e.skuCode,
                      spucode: e.spuCode,
                      categoryType: e.categoryType,
                      shelfcode: e.shelfCode
                    }
                  })),
                  outrefId: this.options.outRefid || "",
                  internationalTraffic: this.data.isLaosTrain,
                  productType: this.data.packageProductType,
                  subType: this.options.subType,
                  ruleCode: this.data.ruleCode,
                  lsd: E,
                  deductPrice: this.data.ffDeductInfo && this.data.ffDeductInfo.deduction ? this.data.ffDeductInfo.deduction : 0,
                  category: this.data.trackCache.category
                })), e.next = 91;
                break;
              case 79:
                H = this.getShelfAll(), L = {}, ["FT", "TF", "TB", "BT"].indexOf(m) > -1 && (O = [], (H || []).forEach((function(e) {
                  O.push({
                    skuCode: e.skuCode,
                    spuCode: e.spuCode,
                    categoryType: e.categoryType,
                    shelfCode: e.shelfCode
                  })
                })), L.checkedProductsList = O), j = this.getPsgNumToPushEvent(this.data.passengers) || {}, R = this.addTTEventParams() || {}, g.tcDuomaiInfo && g.tcDuomaiInfo.buyMoreCity && (R.buyMoreCity = g.tcDuomaiInfo.buyMoreCity, R.sameTraffic = !0, R.trafficType = 1 == g.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), W = g.trafficType, g.isT_TG ? W = "TG" : "TT_BASE_G" == this.options.subType ? W = "T_TG" : this.data.isTTAndAllSameTrain && (W = "TT_TT"), g.isT_TG && (W = 3 === (g.trafficInfos || []).length ? "T_T_G" : "T_TG", R.planCode = "050002"), (V = P.trainStore.getStore("commonTrack") || {}).loginDetail = (0, p.getLoginDetailTrack)(), ne.pushEvent("hxwx-new-txy-submit-click", u({
                  trafficType: W,
                  channelType: (0, y.getIsEticketStatus)(H) ? "电子客票" : "12306电子票",
                  tdName: g.tdName,
                  fromCity: T[0].fromCity,
                  toCity: T[1].toCity,
                  fromDate: T[0].fromDateTime,
                  refId: h,
                  planCode: f
                }, this.pushEventParams, {
                  orderType: x,
                  checkedProductsList: H.map((function(e) {
                    return {
                      skucode: e.skuCode,
                      spucode: e.spuCode,
                      categoryType: e.categoryType,
                      shelfcode: e.shelfCode
                    }
                  }))
                }, L, {
                  allAddValue: H,
                  outrefId: this.options.outRefid || "",
                  internationalTraffic: this.data.isLaosTrain,
                  productType: this.data.packageProductType,
                  ruleCode: this.data.ruleCode,
                  subType: this.options.subType
                }, j, R, {
                  payPrice: this.data.kktotalPrice
                }, V, {
                  category: this.data.trackCache.category,
                  B1youhuiTag: getApp().globalData._hxBk1MaxDiscountAmount ? "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元" : null
                }));
              case 91:
                if (C.isLogin || this.__tempLoginShelf || ["TT", "TTT", "TI", "IT"].includes(m) || !(m.indexOf("T") > -1)) {
                  e.next = 94;
                  break
                }
                return wx.hideLoading(), e.abrupt("return", this.setData({
                  isShowLogin: !0
                }));
              case 94:
                this.trackByIflightMixOrder(), wx.hideLoading(), this.execBookOrderBefore();
              case 97:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), 1500), I.handleSubmit = function(e) {
        return wx.showLoading({
          title: "处理中",
          mask: !0
        }), this._handleSubmitImpl(e)
      }, I.execBookOrderBefore = function() {
        var e = this.data,
          t = e.multiFlag,
          a = e.transferType,
          n = e.isTTAndAllSameTrain,
          i = e.bookType,
          r = e.planInfo,
          s = e.allAddValue,
          o = (0, y.getIsEticketStatus)(s),
          c = t && !n || "TTT" == a,
          u = "prebook" === i || r.isT_TG || r.isHxYuYue,
          d = this.data.cardNoLoseAB && (c || n || u) && !o;
        if (this.push12306SensitiveShowTrack(), !d && c) return this.recommendAddValue();
        if (["TB", "BT", "TF", "FT"].includes(a) || d) {
          if (this.hasCardNoLose()) return;
          return this.recommendAddValue()
        }
        return u ? this.recommendAddValue() : void this.execBookOrder()
      }, I.skipConvenient = function(e) {
        this.setData({
          isShowLogin: !1
        });
        var t = ne.getStorage("hx_passengerInfos_data");
        e && this.setData({
          passengers: t
        }), this.execBookOrderBefore()
      }, I.showConvenient = function() {
        this.setData({
          isShowLogin: !0
        })
      }, I.continueToOrder = function(e) {
        this.setData({
          conflictInfos: (e || {}).detail || [],
          isShowConflict: !1
        });
        var t = (e || {}).detail || [];
        this.operationTrack = {
          conflictFlag: !0,
          conflictOrderNo: t.map((function(e) {
            return e.conflictOrderSerialNo
          })).join(",") || ""
        };
        var a = this.isRecommendValue || !1;
        this.execBookOrder(a, this.operationTrack), this.isRecommendValue = !1
      }, I.verificationPassengers = function(e, t) {
        var a = this.data,
          n = a.bookType,
          i = a.is12306Split,
          r = a.isCombineBook,
          s = a.routeIndex,
          o = a.isTTAndAllSameTrain,
          c = e.filter((function(e) {
            return 1 != e.buyType && "3" == e.pType
          })),
          u = e.filter((function(e) {
            return 1 != e.buyType && "4" == e.pType
          }));
        if (!c.length && !u.length) return !0;
        var d = ["硬座", "硬卧", "二等座", "无座"],
          l = t.filter((function(e) {
            return d.includes(e.seating.seatName)
          })),
          h = ["normal", "fast"],
          f = ["HX-WECHAT-CX-HX-CKHY-P1", "HX-WECHAT-CX-HX-DDXQ6GPZD-P1", "HX-WECHAT-CX-HX-12306PG-P4", "HX-WECHAT-CX-HX-12306PG-P1", "HX-WECHAT-CX-HX-12306PG-P2", "HX-WECHAT-CX-HX-12306PG-W3", "HX-WECHAT-CX-HX-CCXQ-W3", "HX-WECHAT-CX-HX-CCXQ-W4", "HX-WECHAT-CX-HX-DDTX-P4", "HX-WECHAT-CX-HX-DDTX-P5", "HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7", "HX-WECHAT-CX-HX-DDTX2-W6", "HX-WECHAT-CX-HX-DDTX2-C5", "HX-WECHAT-CX-HX-DDTX2-W6", "HX-WECHAT-CX-HX-CCXQ-W14", "HX-WECHAT-CX-HX-CCXQ-W22"],
          p = ["HX-WECHAT-CX-HX-CCXQ-W3"],
          g = ["HX-WECHAT-CX-HX-CCXQ-W2"],
          T = this.getShelfAll(),
          m = T.filter((function(e) {
            var t = f.includes(e.shelfCode);
            return e._freeXp && (t = e.salePrice > 0), t
          })),
          C = T.filter((function(e) {
            return p.includes(e.shelfCode) && e.extendInfo && ("10dzkpbmdlydfkydtc" == e.extendInfo.huiXingMutexCode || "15dzkpbjsydzxxzy" == e.extendInfo.huiXingMutexCode || "10yptydzxxzy" == e.extendInfo.huiXingMutexCode)
          })),
          y = T.filter((function(e) {
            return g.includes(e.shelfCode)
          })),
          b = [];
        if (u.length && b.push("残军票"), c.length && b.push("学生票"), h.includes(n) || m.length || C.length || y.length) {
          var k = [];
          T.forEach((function(e) {
            (f.includes(e.shelfCode) || h.includes(n) || p.includes(e.shelfCode) || g.includes(e.shelfCode)) && (e._freeXp || k.push(e.productName))
          })), this.setData({
            studentMessage: b.join("/") + "不支持" + k.join("，") + "服务，如需" + k.join("，") + "服务将购买成人票（以全价票收取）",
            isShowStudentPop: !0,
            studentType: 2
          }), this.bpointXspjyShow(T, b)
        } else if (this.data.studentTicketConfigDate && t && t.length && c.length && this.checkTrainStartDate(t, this.data.studentTicketConfigDate, i, r, s, o)) {
          if (this.validateStudentSeat(this.data.studentTicketConfigDate, t, i, r, s, o, T)) return !0
        } else {
          if (l.length && !(l.length < t.length && (!i || i && this.validatePassOf12306Split(d, t, s, o)))) return !0;
          if (!c.length) return !0;
          this.setData({
            studentMessage: "学生票仅支持购买硬座/硬卧/二等座/无座，您选择的座席暂不支持购买学生票，建议您修改座席或购买全价成人票",
            isShowStudentPop: !0,
            studentType: 1
          }), this.bpointXspjyShow(T, b)
        }
      }, I.bpointXspjyShow = function(e, t) {
        var a = this.data;
        a.planInfo, a.refId, a.planCode
      }, I.handleStudentPassenger = function(e) {
        var t = (e.detail || {}).type,
          a = this.data,
          n = a.passengers,
          i = void 0 === n ? [] : n,
          r = a.studentType,
          s = a.planInfo,
          o = a.refId,
          c = a.planCode,
          u = a.transferType,
          d = a.multiFlag,
          l = a.isTTAndAllSameTrain,
          h = (i && i.find((function(e) {
            return "3" == e.pType
          })), i && i.find((function(e) {
            return "4" == e.pType
          })));
        if (2 == r && "other" === t) {
          this.setData({
            isShowStudentPop: !1
          });
          var f = this.getShelfAll(),
            p = {
              channelType: (0, y.getIsEticketStatus)(f) ? "电子客票" : "12306电子票",
              trafficType: s.trafficType,
              tdName: f && f[0] && f[0].productName,
              refId: o,
              planCode: c
            };
          h && ne.pushEvent("hxwx-new-txy-submit-cjpjy-tc-cxxz-click", p)
        } else if (1 == r && "other" === t || (2 == r || 3 == r) && "main" === t) {
          2 == r && "main" === t && i.forEach((function(e) {
            ("3" == e.pType || "4" == e.pType) && (e.buyType = "1")
          })), (1 == r && "other" === t || 3 == r && "main" === t) && i.forEach((function(e) {
            "3" == e.pType && (e.buyType = "1")
          })), Q.setPassengers(this.data.transferType, i), this.setData({
            passengers: i,
            isShowStudentPop: !1
          }), this.setPriceDetail(), "TF" === u || "FT" === u || "TTT" === u || d && !l ? this.handleSubmit() : this.handleNextStep()
        } else(1 == r && "main" === t || 3 == r && "other" === t) && wx.navigateBack()
      }, I.recommendAddValue = r(e().mark((function t() {
        var a, n, i, r, s, o, c, u, d, l, h, f, p, g, T, C, y, b, k, x, S, P, D, I, w, A, F;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = this.data, n = a.bookType, i = a.prebookShelf, r = a.transferType, s = a.insuranceRecommend, o = a.multiFlag, c = a.isTTAndAllSameTrain, u = a.allShelfPageInfoList, d = a.submitType, l = a.planInfo, h = this.getShelfAll(), "prebook" !== n && !l.isT_TG && !l.isHxYuYue) {
                e.next = 9;
                break
              }
              if (!i || !i.length) {
                e.next = 7;
                break
              }
              return f = i[0] || {}, p = f.skuCode, g = f.spuCode, T = f.salePrice, C = f.categoryType, y = f.shelfCode, (0, m.setTrackPoint)("qq-tianxiepagetc-show", "填写页增值-曝光", {
                skuCode: p,
                spuCode: g,
                salePrice: T,
                categoryType: C,
                shelfCode: y
              }), e.abrupt("return", this.setData({
                popVisible: !0,
                popServiceData: i[0]
              }));
            case 7:
              e.next = 38;
              break;
            case 9:
              if (!["TB", "BT", "TF", "FT"].includes(r) || !s) {
                e.next = 20;
                break
              }
              if (!h.every((function(e) {
                  return "HX-WECHAT-CX-HX-DDTX-P10" !== e.shelfCode
                }))) {
                e.next = 18;
                break
              }
              return b = this.data, k = b.passengers, x = b.policyholder, this.setData({
                popServiceData: s
              }), e.next = 15, (0, v.skipInsConfirmPage)({
                passengers: k,
                policyholder: x,
                shelfInfo: s,
                transferType: r,
                ticketPrice: this.data.planInfo.totalPrice,
                provisionalorder: this.data.planInfo.tempSerialId,
                channelCode: this.options.channelCode,
                segmentType: this.options.segmentType
              }, 1);
            case 15:
              if (!e.sent) {
                e.next = 18;
                break
              }
              return e.abrupt("return", this.__insuranceInfo = s);
            case 18:
              e.next = 38;
              break;
            case 20:
              if ((!o || c) && "TTT" != r || "fast-btn" == d) {
                e.next = 38;
                break
              }
              if (S = u["HX-WECHAT-CX-HX-DDTX-W22"], P = S && S.length && this.parseShelfData(S[0])) {
                e.next = 25;
                break
              }
              return e.abrupt("return", this.execBookOrder());
            case 25:
              if (this.setData({
                  popServiceData: P
                }), this.isThreePopShelf = !0, this.trackNewShelfSeat("show", [P], P.shelfCode), !this.isInsPubPid(P)) {
                e.next = 37;
                break
              }
              return D = this.data, I = D.passengers, w = D.policyholder, A = D.routeIndex, F = D.transferType, e.next = 32, (0, v.skipInsConfirmPage)({
                passengers: I,
                policyholder: w,
                routeIndex: A,
                shelfInfo: P,
                transferType: F,
                ThreeTShelfNewEvent: this.ThreeTShelfNewEvent,
                channelCode: this.options.channelCode,
                segmentType: this.options.segmentType
              }, 1);
            case 32:
              if (!e.sent) {
                e.next = 35;
                break
              }
              return e.abrupt("return", this.__insuranceInfo = P);
            case 35:
              e.next = 38;
              break;
            case 37:
              return e.abrupt("return", this.setData({
                popVisible: !0
              }));
            case 38:
              return e.abrupt("return", this.execBookOrder());
            case 39:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.isInsPubPid = function(e) {
        var t = e || {},
          a = t.categoryType,
          n = t.extendInfo;
        return "9011" == a || "9049" == a && !!(((n || {}).subSkuInfos || []).find((function(e) {
          return "9011" == e.cateCode
        })) || !1)
      }, I.handleShelfConfirm = function() {
        this.setData({
          popVisible: !1
        }), this.execBookOrder(!0);
        var e = this.data.popServiceData || {},
          t = e.skuCode,
          a = e.spuCode,
          n = e.salePrice,
          i = e.categoryType,
          r = e.shelfCode;
        this.trackNewShelfSeat("click", [this.data.popServiceData], r), (0, m.setTrackPoint)("qq-tianxiepagetc-click", "填写页增值-点击", {
          skuCode: t,
          spuCode: a,
          salePrice: n,
          categoryType: i,
          shelfCode: r
        })
      }, I.handleShelfCancel = function() {
        this.setData({
          popVisible: !1
        }), this.execBookOrder();
        var e = this.data.popServiceData || {},
          t = e.skuCode,
          a = e.spuCode,
          n = e.salePrice,
          i = e.categoryType,
          r = e.shelfCode;
        this.trackNewShelfSeat("cancel", [this.data.popServiceData], r), (0, m.setTrackPoint)("qq-tianxiepagetc-clickno", "填写页增值-点击", {
          skuCode: t,
          spuCode: a,
          salePrice: n,
          categoryType: i,
          shelfCode: r
        })
      }, I.checkServiceAgreement = function() {
        var e = this.data || {},
          t = e.btnServiceData,
          a = e.doubleBtn3AB,
          n = e.doubleBtn4AB,
          i = e.transferType,
          r = e.wXxieyi;
        if (t && t.shelfCode && !r && (a || n) || !r && "TT" == i || !r && "TTT" == i) {
          var s = this.selectComponent("#agreement");
          return s && s.checkWhetherSelected()
        }
        var o = this.isNeedPriceDetail() ? "#submitOrder" : "#nextStep",
          c = this.selectComponent(o);
        return r && !c && (c = this.selectComponent("#nextStep")), c && c.checkAgreement()
      }, I.checkBookOrderData = function(e) {
        var t = this.data,
          a = t.passengers,
          n = t.routes,
          i = t.phone,
          r = t.email,
          s = t.bookType,
          o = t.transferType,
          c = t.loginInfo,
          u = t.multiPersonPurchaseConfig,
          d = t.multiFlag,
          l = t.showMailInput,
          h = this.selectComponent("#passenger"),
          f = (0, y.handleDataValidation)({
            passengerComponent: h,
            routes: n,
            bookType: s,
            loginInfo: c,
            passengers: a,
            phone: i,
            transferType: o,
            multiPersonPurchaseConfig: u,
            isTdEticket: (0, y.getIsEticketStatus)(this.getShelfAll(), ["9049", "9504"]),
            multiFlag: d,
            email: r,
            showMailInput: l
          }),
          p = f.result,
          g = f.type;
        if (p) {
          if ("FF" != o && wx.setStorageSync("hx_minix_phone", i), ne.setStorage("hx_minix_email", r), this.checkServiceAgreement() && (!(this.data.transferType.indexOf("T") >= 0) || this.verificationPassengers(a, n)) && (this.clickChildTipSureBtn || !this.verificationChildPassengers(a, e))) return !0
        } else("mail-empty" == g || "mail-invalid" == g) && (wx.pageScrollTo({
          duration: 300,
          offsetTop: -200,
          selector: ".book2-page >>> #passengerMailInput"
        }), this.setData({
          mailError: "mail-empty" == g ? "*请填写邮箱" : "*请正确填写邮箱信息，如a@b.c"
        }), ne.pushEvent("hxwx-new-txy-yxbtts-show", {
          trafficType: o,
          code: g
        }))
      }, I.checkTIBookOrderData = function(e) {
        var t = this.data || {},
          a = t.isTI,
          n = t.passengers;
        return !a || !!this.checkIFlightCheckPop() && (!n.some((function(e) {
          return e.age >= 90
        })) || (wx.showModal({
          title: "温馨提示",
          content: "该乘机人年龄大于90岁，出于出行安全考虑，请联系客服95711或者联系航司",
          showCancel: !1,
          confirmText: "知道了"
        }), !1))
      }, I.confirmFail = function() {
        this.execConfirmFail && this.execConfirmFail(), this.setData({
          isShowFailConfirm: !1
        })
      }, I.cancelFail = function() {
        this.execCancelFail && this.execCancelFail(), this.setData({
          isShowFailConfirm: !1
        })
      }, I.getFFOrderFailConfigText = r(e().mark((function t() {
        var a, n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = {
                key: "FFOrderFailConfigText"
              }, e.next = 3, (0, f.getCommonConfig)(a);
            case 3:
              n = e.sent, (0, p.checkIsSuccess)(n) && (this.ffOrderFailConfigText = n.data.FFOrderFailConfigText || {});
            case 5:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.jumpToFlightBook1ByResearch = function() {
        var e = this.data.planInfo,
          t = void 0 === e ? {} : e,
          a = this.options,
          n = a.an,
          i = void 0 === n ? 1 : n,
          r = a.cn,
          s = void 0 === r ? "" : r,
          o = a.bn,
          c = void 0 === o ? "" : o,
          u = a.refId,
          d = void 0 === u ? "" : u,
          l = a.refid,
          h = void 0 === l ? "" : l,
          f = a.queryToStation,
          p = void 0 === f ? "" : f,
          g = a.queryFromStation,
          T = void 0 === g ? "" : g,
          m = t.trafficInfos,
          C = void 0 === m ? [] : m,
          y = C[0] || {},
          b = C[1] || {},
          k = {
            fromcitycode: y.fromCityCode,
            tocitycode: b.toCityCode,
            fromCode: y.fromStationCode || y.fromAirCode,
            toCode: b.toStationCode || b.CityCode,
            fromCity: y.fromStation || T,
            toCity: b.toStation || p,
            dcn: y.fromCity,
            acn: b.toCity,
            date: (y.fromDateTime || "").split(" ")[0],
            RefId: d || h,
            an: i,
            cn: s,
            baby: c
          },
          v = "/page/flight/views/book1/book1?" + wx.tcUtil.JsonToQuery(k);
        wx.navigateTo({
          url: v
        })
      }, I.showFlightBoardingExpiredModal = function() {
        var e = this,
          t = this.data.planInfo,
          a = void 0 === t ? {} : t,
          n = a.trafficInfos,
          i = void 0 === n ? [] : n,
          r = i[0] || {},
          s = i[i.length - 1] || {};
        ne.pushEvent("book2_空空B2填写页", {
          dcity: r.fromCity || "",
          acity: s.toCity || "",
          zzcity: r.toCity || "",
          allprice: a.totalPrice || "",
          traceid: k.default.traceId
        }, "已过登机时间拦截", "xcx_1");
        var o = this.selectComponent("#flightBoardingExpiredModal");
        return o ? void o.show({
          type: "B",
          isSlot: !0,
          modalStyle: "padding-top: 32rpx; background: linear-gradient(180deg, #E4F9F5 0%,#fff, 360rpx,#fff 100%);",
          scrollStyle: "margin: 0 0 36rpx; max-height: none;",
          button: [{
            text: "查看更多航班",
            fn: function() {
              e.jumpToFlightBook1ByResearch()
            }
          }]
        }) : void this.jumpToFlightBook1ByResearch()
      }, I.showConfirm = function(e, t, a) {
        var n = this;
        t = (this.ffOrderFailConfigText || {})[e] || t;
        var i = {
            confirmText: "知道了"
          },
          r = {
            code: e
          };
        if (this.execConfirmFail = null, this.execCancelFail = null, ["101210001", "101206201", "101206203"].indexOf(e) > -1) i = {
          cancelText: "查看订单",
          confirmText: "继续下单"
        }, ["继续下单", "查看订单"], this.execConfirmFail = function() {
          r.button = "继续下单", n.setData({
            skipRepeat: 1
          }), n.execBookOrder(!1, {
            conflictFlag: !0
          })
        }, this.execCancelFail = function() {
          r.button = "查看订单", wx.reLaunch({
            url: "/page/home/ordernew/order"
          })
        };
        else if (["101210002", "101206202", "101206204"].indexOf(e) > -1) i = {
          confirmText: "继续下单",
          cancelText: "我知道了"
        }, ["继续下单", "我知道了"], this.execConfirmFail = function() {
          r.button = "继续下单", n.setData({
            skipRepeat: 1
          }), n.execBookOrder(!1, {
            conflictFlag: !0
          })
        }, this.execCancelFail = function() {};
        else if ("1012057" == e) i = {
          confirmText: "预订其他行程",
          cancelText: "查看订单"
        }, this.execConfirmFail = function() {
          wx.navigateBack({
            delta: 2
          })
        }, this.execCancelFail = function() {
          wx.reLaunch({
            url: "/page/home/ordernew/order"
          })
        };
        else if ("101205601" == e || "50021" == e) i = {
          confirmText: "查看订单",
          cancelText: "我知道了"
        }, this.execConfirmFail = function() {
          wx.reLaunch({
            url: "/page/home/ordernew/order"
          })
        }, this.execCancelFail = function() {};
        else if ("11053" == e || "1012208" == e) i = {
          confirmText: "重新选择乘客",
          cancelText: "预订其他行程"
        }, ["重新选择乘客", "预订其他行程"], this.execConfirmFail = function() {
          n.selectComponent("#passenger").addPassenger()
        }, this.execCancelFail = function() {
          wx.navigateBack({
            delta: 2
          })
        };
        else if ("3011" == e || "3012" == e || "1012067" == e) i = {
          confirmText: "预订其他行程",
          cancelText: "我知道了"
        }, this.execConfirmFail = function() {
          wx.navigateBack({
            delta: 2
          })
        }, this.execCancelFail = function() {};
        else {
          if ("100083" == e) return void this.showFlightBoardingExpiredModal();
          this.execConfirmFail = function() {}
        }
        this.setData({
          isShowFailConfirm: !0,
          failConfirmConfig: i,
          failConfirmMsg: t || "下单失败，请重试"
        })
      }, I.showFFConfilctPop = function(e, t, a) {
        var n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          i = this.selectComponent("#flightConlictPop");
        i && i.init(e, t, a, n)
      }, I.checkIFlightCheckPop = function() {
        var e = this.selectComponent("#iflightOrderCheckTypePop"),
          t = this.data.TIData || {},
          a = (t.adtNum, t.chdNum),
          n = (t.infNum, t.iFlightScene),
          i = this.data,
          r = i.passengers,
          s = i.routes,
          o = r.filter((function(e) {
            return (0, p.getAgeNumberNew)(e.birthday, s[0].fromDateTime) >= 12
          })).length,
          c = r.filter((function(e) {
            return (0, p.getAgeNumberNew)(e.birthday, s[0].fromDateTime) < 12
          })).length,
          u = a > 0,
          d = c > 0 && u || !u && 0 == c;
        return o && c / o > 2 ? (wx.showModal({
          title: "温馨提示",
          content: "每名成人最多同时携带2名儿童或1名儿童，不支持携带婴儿登机，若有需要请联系客服（95711）预订",
          showCancel: !1,
          confirmText: "知道了"
        }), !1) : !(e && (!d || 0 >= o)) || (e.init(o, c, n), !1)
      }, I.execBookOrder = function() {
        var t = r(e().mark((function t(a, n) {
          var i, s, o, c, d, l, h, m, v, x, S, D, I, w, A, F, N, _, B, X, M, E, H, L, O, j, R, W, U, q, G, z, K, Y, Q, Z, J, $, ee, te, ie, se, oe, ce, ue, de, le, he, fe, pe, ge, Te, me, Ce, ye, be, ke, ve, xe, Se, Pe, De, Ie, we = this;
          return e().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (n = n || this.operationTrack, i = ae.getTrainUser() || {}, s = this.data, o = s.phone, c = s.passengers, d = s.bookType, l = s.routes, h = s.refId, m = s.planCode, v = s.routeIndex, x = s.is12306Split, S = s.multiFlag, D = s.trafficType, I = s.tdName, w = s.transferType, A = s.popServiceData, F = s.conflictInfos, N = s.trainCoupon, _ = s.crossrequestid, B = s.planInfo, X = s.flightCoupon, M = s.tempInfos, E = s.packageProduct, H = s.airMidendConfig, L = s.registerMembers, O = s.synRegisterMembers, j = s.promotionsList, R = s.mileRules, W = s.orderType, U = s.policyholder, q = s.flightActiveList, G = s.childBabyCount, z = s.threeSameTrain, K = s.isTTAndAllSameTrain, Y = s.submitType, Q = s.btnServiceData, Z = s.doubleBtn3AB, J = s.doubleBtn4AB, $ = s.forderid, ee = s.iflightSeatProduct, te = s.email, ie = s.splitToMergeFalg, se = s.numberOfTickets, oe = s.discountReducePrice, ce = s.ffDeductInfo, s.flightVoucherData, s.flightMilesData, ue = s.ifilightActiveList, de = s.grabDeadlineValue, le = s.stpBlockCodeList, he = s.ffB2priceStyle, fe = this.getShelfAll(), a && fe.push(A), "fast-btn" == Y && (Z || J) && fe.push(Q), this.__tempLoginShelf && (fe.find((function(e) {
                    return we.__tempLoginShelf === e
                  })) || (fe.push(this.__tempLoginShelf), this.setData({
                    allAddValue: fe
                  }))), pe = (0, y.getIsEticketStatus)(fe), this.data.noBianjieEntranceYejianAB && ("TT" === w || "TTT" === w) || pe || "FF" == w) {
                  t.next = 19;
                  break
                }
                return t.next = 12, (0, b.judgeNightOrder)();
              case 12:
                if (ge = t.sent, Te = ge.isNightOrder, ge.restTime, ge.nextStartTime, !Te) {
                  t.next = 19;
                  break
                }
                return wx.showModal({
                  title: "",
                  content: "夜间12306铁路局系统维护，可选择其他预定服务或等5点之后再预订",
                  showCancel: !1,
                  confirmText: "我知道了"
                }), t.abrupt("return");
              case 19:
                if (me = B && B.isHxYuYue && "prebook" != d && w.indexOf("T") > -1, t.t0 = this.data.twoWordVerfiyType.join(",").indexOf(w) > -1, !t.t0) {
                  t.next = 25;
                  break
                }
                return t.next = 24, this.handlePassengerVerifyByTx();
              case 24:
                t.t0 = !t.sent;
              case 25:
                if (!t.t0) {
                  t.next = 29;
                  break
                }
                return t.abrupt("return");
              case 29:
                if (t.t1 = pe && ["TT", "TTT"].includes(w) && S, !t.t1) {
                  t.next = 34;
                  break
                }
                return t.next = 33, this.handlePassengerVerifyByTx();
              case 33:
                t.t1 = !t.sent;
              case 34:
                if (!t.t1) {
                  t.next = 38;
                  break
                }
                return t.abrupt("return");
              case 38:
                if (t.t2 = pe && ["TB", "BT", "TF", "FT", "TI", "IT"].indexOf(w) > -1, !t.t2) {
                  t.next = 43;
                  break
                }
                return t.next = 42, this.handlePassengerVerifyByTx();
              case 42:
                t.t2 = !t.sent;
              case 43:
                if (!t.t2) {
                  t.next = 47;
                  break
                }
                return t.abrupt("return");
              case 47:
                if (t.t3 = me, !t.t3) {
                  t.next = 52;
                  break
                }
                return t.next = 51, this.handlePassengerVerifyByTx();
              case 51:
                t.t3 = !t.sent;
              case 52:
                if (!t.t3) {
                  t.next = 54;
                  break
                }
                return t.abrupt("return");
              case 54:
                if (!(w.indexOf("T") > -1 && (0, y.isPassengersHaveDuplicates)(this.data.passengers))) {
                  t.next = 57;
                  break
                }
                return wx.showToast({
                  title: "订单存在重复乘客，请核对后重新提交",
                  icon: "none"
                }), t.abrupt("return");
              case 57:
                if (!(["FF", "TF", "FT"].indexOf(w) > -1 && H && H.registerType < 1 && (O || []).length)) {
                  t.next = 70;
                  break
                }
                return t.next = 60, this.batchRegisterAirMember();
              case 60:
                if ((Ce = t.sent) && Ce.data && Ce.data.success && Ce.data.values && Ce.data.values.length && Ce.data.values.every((function(e) {
                    return e.registSuccess
                  }))) {
                  t.next = 69;
                  break
                }
                return ye = this.data.synRegisterMembers, be = ye, this.batchRegisterFailHandle(be, Ce, 1), this.updateRegisterMembers(), t.abrupt("return");
              case 69:
                this.batchRegisterSuccessHandle(Ce);
              case 70:
                ke = this.data.isTI, ve = this.getSelectSeatInfo(), xe = ve.selectedWo, Se = ve.chooseEleSeat, Pe = ve.choosedSeats, De = ve.chooseSameBox, Ie = (0, y.handleOrderProgress)({
                  routes: l,
                  is12306Split: x,
                  routeIndex: v,
                  passengers: c,
                  isTTAndAllSameTrain: K,
                  isTI: ke,
                  splitToMergeFalg: ie,
                  allAddValue: fe,
                  stpBlockCodeList: le
                }), this.setData({
                  isShowProgress: !0,
                  orderProgress: Ie
                }, r(e().mark((function t() {
                  var s, b, A, O, Y, Q, Z, J, ae, le, ge, Te, me, Ce, ye, be, ke, ve, Ie, Ae;
                  return e().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        if (s = (0, y.handleConflictParams)({
                            routeIndex: v,
                            is12306Split: x,
                            multiFlag: S,
                            routes: l,
                            passengers: c,
                            transferType: w,
                            phone: o,
                            loginInfo: i,
                            isTTAndAllSameTrain: K,
                            grabDeadlineValue: de
                          }), b = we.selectComponent("#conflict"), F || !b) {
                          t.next = 12;
                          break
                        }
                        return ("TTT" === w || "TT" == w && S) && (s.bookType = d, s.hxTicketcheck = "B", s.refId = h, s.planCode = m, s.planInfo = B), s.usePage = "B2", t.next = 7, b.init(s, we.pushCommonEvent);
                      case 7:
                        if (t.sent) {
                          t.next = 12;
                          break
                        }
                        return we.setData({
                          isShowProgress: !1,
                          isShowConflict: !0
                        }), we.isRecommendValue = a, t.abrupt("return");
                      case 12:
                        if (A = [], N && A.push(N), X && A.push(X), ["FF", "TF", "FT"].indexOf(w) > -1 && H && H.registerType, O = "", Y = we.selectComponent("#tripSummary"), ["12306split", "12306youxiang"].includes(d) && (O = Y && Y.data && Y.data.isNewTips ? "预定提示：若遇余票不足等情况，可能会出票失败，建议您购买其他车次，退改费用需自行承担" : ""), Q = we.selectComponent("#tripSummary"), Z = null, !Q) {
                          t.next = 31;
                          break
                        }
                        return t.prev = 22, J = Q.createSelectorQuery(), t.next = 26, new Promise((function(e, t) {
                          var a = setTimeout((function() {
                            t(new Error("Query timeout"))
                          }), 1500);
                          J.select("#tripTrainDisclaimer").boundingClientRect((function(n) {
                            return clearTimeout(a), n ? void e(n) : void t(new Error("Element not found"))
                          })).exec()
                        }));
                      case 26:
                        Z = t.sent, t.next = 31;
                        break;
                      case 29:
                        t.prev = 29, t.t0 = t.catch(22);
                      case 31:
                        return Z && (O = "温馨提示：若遇余票不足等情况，可能会出票失败，建议您补买其他车次，退改费用需自行承担"), we.data.is12306Split && we.data.isCombineBook && S && !we.data.isTTAndAllSameTrain && (d = "12306youxiang", x = !1), ae = B.trafficInfos, le = void 0 === ae ? [] : ae, ge = B.showFFTotalPrice, Te = void 0 !== ge && ge, me = we.data.trafficType.indexOf("F"), Ce = ne.shortObj(le[me], "seating.deductInfo", {}), ye = we.data.trafficType.indexOf("B"), be = ne.shortObj(le[ye], "seating.sign", ""), ke = ne.shortObj(le[ye], "seating.routeId", ""), fe = we.getShelfAll(!1, fe), ve = (0, y.handleBookOrderParams)({
                          routeIndex: v,
                          is12306Split: x,
                          multiFlag: S,
                          bookType: d,
                          routes: l,
                          phone: o.replace(/\s+/g, ""),
                          loginInfo: i,
                          refId: h,
                          planCode: m,
                          selectedWo: xe,
                          chooseEleSeat: Se,
                          choosedSeats: Pe,
                          chooseSameBox: De,
                          passengers: c,
                          transferType: w,
                          allAddValue: fe.length ? (0, y.handleShelfAddValue)({
                            passengers: c,
                            allAddValue: fe
                          }) : [],
                          couponList: A,
                          crossrequestid: _,
                          tempInfos: M,
                          packageProduct: E,
                          registerMembers: L,
                          promotionsList: j,
                          flightActiveList: q,
                          outRefid: we.options.outRefid || "",
                          mileRules: R,
                          policyholder: U,
                          tfCashBackInfo: we.data.tfCashBackInfo || null,
                          originLinkTracfficInfo: B && B.originLinkTracfficInfo || null,
                          bindingAncilaryActivities: we.data.bindingShelfs || [],
                          disclaimer: O,
                          isEticket: pe,
                          TFdeductInfo: Ce,
                          ffDeductInfo: ce,
                          useTTMiles: we.data.useTTMiles,
                          threeSameTrain: z,
                          isMultiSameTrain: we.data.isTTAndAllSameTrain && "A" === we.data.fourthTrainAB,
                          forderid: $,
                          planId: B.planId,
                          itemId: B.itemId ? decodeURIComponent(B.itemId) : "",
                          subType: we.options.subType || "",
                          tfTransferVipProducts: we.data.tfTransferVip ? we.data.enjoyList : [],
                          trafficType: D,
                          busSeatingSign: be,
                          busRouteId: ke,
                          iflightSeatProduct: ee,
                          email: te,
                          relateRecallInfoList: JSON.parse(we.book1_5.relateRecallInfoList || "[]"),
                          dynamicPackage: 2 == we.data.flightProductSystem && 2 == we.data.saleModel,
                          splitToMergeFalg: ie,
                          saleModel: we.data.saleModel,
                          flightProductSystem: we.data.flightProductSystem,
                          showMailInput: we.data.showMailInput,
                          channelCode: we.options.channelCode || "",
                          packageProductType: we.data.packageProductType,
                          ifilightActiveList: ue,
                          loginPromition: we.data.loginProSelectedData,
                          noBianjieEntranceYejianAB: we.data.noBianjieEntranceYejianAB,
                          inrefid: we.options.inrefid || "",
                          useNoPassPay: !!we.data.useNoPassPay,
                          noPasswordPayEligible: !!we.data.noPasswordPayEligible,
                          grabDeadlineValue: we.data.grabDeadlineValue,
                          stpBlockCodeList: we.data.stpBlockCodeList,
                          planInfo: B
                        }), F && (ve.checkConflictOrder = 1, ve.conflictInfos = F, ve.skyLogInfo = we.skyLogInfo, we.setData({
                          conflictInfos: null
                        })), "FF" == w && (ve.transferType = we.book1_5.trueUnionFlightFlag ? 1 : 0, ve.skipRepeat = we.data.skipRepeat), ve.polling = 2, n && (ve.operationTrack = n), w && w.indexOf("F") > -1 && (ve._hxFChannel = "F"), 2 == we.data.ffMobileValid && (ve.appendParam || (ve.appendParam = {}), ve.appendParam.ffPhoneAuthPass = 1), Te && (ve.appendParam || (ve.appendParam = {}), ve.appendParam.realLineFixedPrice = Te ? 1 : 0), t.next = 50, (0, T.bookOrder)(ve);
                      case 50:
                        Ie = t.sent, we.trackByNoPassPayFinalOption(), we.setData({
                          ffMobileValid: 0
                        }), (0, T.transferPlanRecord)([{
                          action: "createNew",
                          itemId: decodeURIComponent(B.itemId || ""),
                          planid: B.planId || "",
                          transferType: w,
                          unionId: k.default.unionId,
                          order_serial_no: ((Ie || {}).data || {}).orderSerialNo
                        }]), Ae = function() {
                          var t = r(e().mark((function t(a, n) {
                            var i, r, s, o, T, b, v, x, S, A, F, N, _, X, M, E, H, L, O, j, R, U, q, z, K, Y, Q, Z, J, $, ee, te, ae, ce, ue, de, le, pe, ge, Te, me, Ce, ye, be, ke, xe, Se, Pe, De, Ie, Ae, Fe;
                            return e().wrap((function(e) {
                              for (;;) switch (e.prev = e.next) {
                                case 0:
                                  if (i = (a || {}).data || {}, r = i.paymentType, s = i.productType, o = i.ffStatus, T = i.oldAmount, b = i.amount, v = i.failCode, x = i.failReason, S = i.errorMessage, A = i.msgInfo, F = i.errorCode, N = i.traceId, _ = i.errCompData, X = i.paymentMethod, M = (a || {}).data || {}, E = M.serialNo, (H = M.orderSerialNo) && ie && (E = H), L = ((a || {}).data || {}).failReason || "", O = 4 == s ? p.reasonMap[v] || L || "下单失败，请重试" : S || A || "", "FF" !== D) {
                                    e.next = 15;
                                    break
                                  }
                                  if (j = (0, V.getB2GlobalData)("book2Options-submitOrder-trackEvent"), ne.pushEvent("book2_空空B2填写页", u({}, j, {
                                      reumber: E
                                    }), "点击提交订单创单", "xcx_1"), "100082" !== v) {
                                    e.next = 11;
                                    break
                                  }
                                  return ne.showConfirm("尊敬的用户您好，您当前下单失败，您可联系客服帮您处理下单问题", "联系客服", "", "取消", (function(e) {
                                    e && wx.makePhoneCall({
                                      phoneNumber: "95711"
                                    })
                                  }), "温馨提示", ""), e.abrupt("return");
                                case 11:
                                  if (-1 == ["3011", "3020", "5007"].indexOf(v)) {
                                    e.next = 14;
                                    break
                                  }
                                  return we.showFFChangePop(v), e.abrupt("return");
                                case 14:
                                  we.setData({
                                    skipRepeat: 0
                                  });
                                case 15:
                                  if (R = B.trafficInfos, q = {}, (U = void 0 === R ? [] : R) && U.forEach((function(e, t) {
                                      var a = (e || {}).seating || {};
                                      q["armyManPrice" + (t + 1)] = a.armyManPrice || "", q["chdPrice" + (t + 1)] = a.chdPrice || "", q["stuPrice" + (t + 1)] = a.stuPrice || "", q["aduPrice" + (t + 1)] = a.downPrice || a.price || "", q["stuSource" + (t + 1)] = a.stuSource || "", q["chdSource" + (t + 1)] = a.chdSource || "", q["armyManSource" + (t + 1)] = a.armySource || ""
                                    })), ["TB", "BT", "TF", "FT", "FF", "TT", "TTT"].includes(w) && (z = {
                                      code: v || F || "200",
                                      refId: h,
                                      planCode: m,
                                      msg: "FF" == w ? O : S || A || "",
                                      fromCity: B.fromCity,
                                      toCity: B.toCity,
                                      fromDate: (B.fromDateTime || "").split(" ")[0],
                                      channelType: (0, y.getIsEticketStatus)(fe) ? "电子客票" : "12306电子票",
                                      tdName: I || "",
                                      trafficType: D,
                                      productType: we.data.packageProductType,
                                      ruleCode: we.data.ruleCode,
                                      orderID: E,
                                      sameTraffic: we.pushEventParams && we.pushEventParams.sameTraffic,
                                      subType: we.options.subType || "",
                                      fromStation: B.fromStation,
                                      toStation: B.toStation,
                                      firstTrainNo: U[0] ? U[0].trafficNo : "",
                                      secondTrainNo: U[1] ? U[1].trafficNo : ""
                                    }, ["TT", "TTT"].includes(w) && (K = we.data.useTTMiles || {}, Y = we.addTTEventParams() || {}, q = u({}, q, Y, {
                                      payPrice: we.data.kktotalPrice
                                    }), z = u({}, z, q, {
                                      code: F,
                                      lichengNum: K.useMiles,
                                      lichengPay: K.discount,
                                      category: we.data.trackCache.category
                                    }), (Q = P.trainStore.getStore("commonTrack") || {}).loginDetail = (0, p.getLoginDetailTrack)(), Q && (z = u({}, z, Q), q = u({}, q, Q))), "TT_T" === we.data.trafficType && 3 === U.length && (z.firstTrainNo = U[0] ? U[0].trafficNo : "", z.secondTrainNo = U[2] ? U[2].trafficNo : ""), "FF" == w && (z.flightNo = (l || []).map((function(e) {
                                      return e.trafficNo
                                    })).join(",")), we.data.isTTAndAllSameTrain && (z.trafficType = "TT_TT"), z.originSeatData = (we.data.planInfo || {})._originSeatData, Z = we.getPredictTrack(c, ve.frontUseChildrenForecastPriceFlag), z.useChdPriceRequest = Z.useChdPriceRequest, B.tcDuomaiInfo && B.tcDuomaiInfo.buyMoreCity && (z.buyMoreCity = B.tcDuomaiInfo.buyMoreCity, z.sameTraffic = !0, z.trafficType = 1 == B.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), B.isT_TG && (z.trafficType = 3 === (B.trafficInfos || []).length ? "T_T_G" : "T_TG", z.planCode = "050002"), getApp().globalData._hxBk1MaxDiscountAmount && (z.B1youhuiTag = "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元"), we.pushCommonEvent("hxwx-new-txy-submit-cdjkhd-tk-show", z), ["TT", "TTT"].includes(w) && (J = {
                                      orderid: E,
                                      itemid: decodeURIComponent(B.itemId || ""),
                                      planid: B.planId || "",
                                      traceid: N,
                                      requestid: B.requestid,
                                      position: B.fromPosition || "0"
                                    }, $ = ["010023", "050001", "012035", "011035", "020001"], m && B.planId && $.includes(m) && ("560635560" === h ? we.pushCommonEvent("book2-zhongzhuan-ordersuccess", J) : "560635552" === h && we.pushCommonEvent("book2-tongche-ordersuccess", J)))), "prebook" == we.data.bookType && we.pushCommonEvent("hxwx-new-txy-submit-cdjkhd-tk-show", u({
                                      code: v || F || "200",
                                      refId: h,
                                      planCode: m,
                                      msg: S || A || "",
                                      fromCity: B.fromCity,
                                      toCity: B.toCity,
                                      fromDate: (B.fromDateTime || "").split(" ")[0],
                                      isSale: we.pushEventParams.isSale,
                                      trafficType: B.isT_TG ? "TG" : we.data.isTTAndAllSameTrain ? "TT_TT" : D,
                                      productType: we.data.packageProductType,
                                      ruleCode: we.data.ruleCode,
                                      orderID: E,
                                      sameTraffic: we.pushEventParams && we.pushEventParams.sameTraffic,
                                      subType: we.options.subType || ""
                                    }, q, {
                                      originSeatData: (we.data.planInfo || {})._originSeatData,
                                      fromStation: B.fromStation,
                                      toStation: B.toStation,
                                      firstTrainNo: U[0] ? U[0].trafficNo : "",
                                      secondTrainNo: U[1] ? U[1].trafficNo : "",
                                      category: we.data.trackCache.category,
                                      B1youhuiTag: getApp().globalData._hxBk1MaxDiscountAmount ? "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元" : null
                                    })), !(0, p.checkIsSuccess)(a) || !a.data.success || 1 == n && !ie) {
                                    e.next = 95;
                                    break
                                  }
                                  if (we.destorySessionId(), ee = we.pushEventParams, te = ee.sameTraffic, ae = ee.isSale, ce = ee.orderIndex, ue = 1 === r && 1 !== X, de = we.data.fourthTrainAB || "Z", le = !!we.data.isTTAndAllSameTrain, ge = "https://train.17u.cn/smarttravel/wxmp/#/orderdetail?" + (pe = "sid=" + E + "&productType=" + s + "&transferType=" + w + "&refId=" + h + "&planCode=" + m), Te = we.getTrainShelfChannelCode(), me = we.data.noPasswordPayEligible ? "1" : "0", Ce = we.data.comDirectDebit ? "1" : "0", ye = we.data.hXmianmiAB, be = k.default.hxNewPath + "/beforePay/beforePay?tdName=" + I + "&trafficType=" + D + "&" + pe + "&sameTraffic=" + te + "&isSale=" + ae + "&orderIndex=" + ce + "&orderType=" + W + "&isLaosTrain=" + (we.data.isLaosTrain ? "1" : "0") + "&childBabyCount=" + JSON.stringify(G || "{}") + "&bookType=" + d + "&isMultiSameTrain=" + ("A" === de && le) + "&subType=" + (we.options.subType || "") + "&numberOfTickets=" + se + "&discountReducePrice=" + oe + "&channelCode=" + Te + "&noPasswordPayEligible=" + me + "&comDirectDebit=" + Ce + "&hXmianmiAB=" + ye, we.data.isDetailgaiban && (be += "&isDetailgaiban=1"), 4 != s) {
                                    e.next = 40;
                                    break
                                  }
                                  return e.next = 37, (0, f.getUnionConfig)({
                                    keys: ["20260313_paypage_wx_abtest"],
                                    raw: !0
                                  }).catch((function() {
                                    return {}
                                  }));
                                case 37:
                                  ke = e.sent, "A" === ne.shortObj(ke, "data.iTrainSwitch.20260313_paypage_wx_abtest", "Z") && (be = k.default.hxMinSkyPath + "/ff/beforePay/beforePay?tdName=" + I + "&trafficType=" + D + "&" + pe + "&sameTraffic=" + te + "&isSale=" + ae + "&orderIndex=" + ce + "&orderType=" + W + "&isLaosTrain=" + (we.data.isLaosTrain ? "1" : "0") + "&childBabyCount=" + JSON.stringify(G || "{}") + "&bookType=" + d + "&isMultiSameTrain=" + ("A" === de && le) + "&subType=" + (we.options.subType || "") + "&shelfNewV2=" + (we.data.shelfNewV2 ? "1" : "0") + "&numberOfTickets=" + se + "&discountReducePrice=" + oe + "&channelCode=" + Te + "&ffB2priceStyle=" + he);
                                case 40:
                                  if ("1" == we.options.isMileageActivity && (be += "&isMileageActivity=1"), xe = 1 == o && 4 == s, Se = [16, 17].includes(s), ((Pe = !ue && !xe) || Se) && (be = k.default.hxMinPath + "/webview/webview?src=" + encodeURIComponent((0, g.handleDomainMap)(ge))), Pe && (be = k.default.homeWebViewPath + '?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}&isSocket=smarttravel&src=' + encodeURIComponent((0, g.handleDomainMap)(ge))), we.data.isDetailgaiban && Pe && (be = k.default.homeWebViewPath + '?needwrap=1&navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&isSocket=smarttravel&src=' + encodeURIComponent((0, g.handleDomainMap)(ge))), we.trackByIflightMixOrdered(E), 4 != s || 1 != o || T == b) {
                                    e.next = 54;
                                    break
                                  }
                                  return be += "&oldAmount=" + T + "&formOparte=diffFFPrice", wx.navigateTo({
                                    url: be,
                                    fail: function() {
                                      (0, p.toast)("页面跳转失败")
                                    }
                                  }), e.abrupt("return");
                                case 54:
                                  if (4 != s || 2 != o) {
                                    e.next = 66;
                                    break
                                  }
                                  if (we.pushFFFailPayEventBook2(a.data || {}), "1012214" !== v) {
                                    e.next = 63;
                                    break
                                  }
                                  return we.setData({
                                    ffMobileValid: 1
                                  }), (De = we.selectComponent("#ffMobileCheck")) && De.init(), e.abrupt("return");
                                case 63:
                                  return Ie = a.data.conflictDTO, p.flightConlictMap[v] ? we.showFFConfilctPop(v, O, be, Ie || {}) : _ && _.comp ? (Ae = _.comp, we.setData({
                                    errorFFModel: u({}, Ae, {
                                      bookResult: {
                                        serialNo: E,
                                        amount: b,
                                        productType: s
                                      }
                                    })
                                  })) : ["1012250", "1012251"].includes(v) ? ((0, p.toast)(x || p.reasonMap[v]), wx.pageScrollTo({
                                    duration: 300,
                                    offsetTop: -200,
                                    selector: ".book2-page >>> #passengerMailInput"
                                  }), we.setData({
                                    mailError: "1012250" == v ? "*请填写邮箱" : "*请正确填写邮箱信息，如a@b.c"
                                  }), ne.pushEvent("hxwx-new-txy-yxbtts-show", {
                                    trafficType: w,
                                    code: v
                                  })) : we.showConfirm(v, O, be), e.abrupt("return");
                                case 66:
                                  if (["FT", "TF"].includes(w) && C.default.remove("book2_trainFlight"), ne.removeStorage("hx_passengerInfos_data"), "FF" !== w) {
                                    e.next = 75;
                                    break
                                  }
                                  return e.next = 71, we.skipFFPostOrderInsurancePage({
                                    miniPath: be,
                                    serialNo: E,
                                    paymentType: r,
                                    amount: b,
                                    productType: s,
                                    allAddValue: fe
                                  });
                                case 71:
                                  if (!e.sent) {
                                    e.next = 75;
                                    break
                                  }
                                  return we.setData({
                                    isShowProgress: !1
                                  }), e.abrupt("return");
                                case 75:
                                  if (!["TT", "TTT"].includes(w) || !ue) {
                                    e.next = 90;
                                    break
                                  }
                                  return e.next = 78, we.getPayOrderDetail(E);
                                case 78:
                                  if (!we.getPayAB(we.data.paymentOrderDetail, we.data.paymentSwitch) || we.data.useNoPassPay) {
                                    e.next = 87;
                                    break
                                  }
                                  return e.next = 82, we.execWechatPay(s, ae, "Book2", u({}, we.pushEventParams || {}, {
                                    channelType: (0, y.getIsEticketStatus)(fe) ? "电子客票" : "12306电子票"
                                  }));
                                case 82:
                                  if (e.sent) {
                                    e.next = 85;
                                    break
                                  }
                                  return e.abrupt("return");
                                case 85:
                                  e.next = 88;
                                  break;
                                case 87:
                                  we.setData({
                                    isShowProgress: !1
                                  });
                                case 88:
                                  e.next = 91;
                                  break;
                                case 90:
                                  we.setData({
                                    isShowProgress: !1
                                  });
                                case 91:
                                  console.log("miniPathbook2", be), wx.navigateTo({
                                    url: be,
                                    success: function() {
                                      Pe && (re.globalData.hxOrderBack = !0)
                                    },
                                    fail: function() {
                                      we.setData({
                                        isShowProgress: !1
                                      }), (0, p.toast)("页面跳转失败")
                                    }
                                  }), e.next = 101;
                                  break;
                                case 95:
                                  if (we.setData({
                                      isShowProgress: !1
                                    }), "LY0510000006" !== F || !["TT", "TTT"].includes(w)) {
                                    e.next = 99;
                                    break
                                  }
                                  return ne.showAlertMsg({
                                    msg: "当前乘客不支持便捷购票，请选择普通预订",
                                    btnText: "知道了"
                                  }), e.abrupt("return");
                                case 99:
                                  ["1012250", "1012251"].includes(v) ? ((0, p.toast)(p.reasonMap[v]), wx.pageScrollTo({
                                    duration: 300,
                                    offsetTop: -200,
                                    selector: ".book2-page >>> #passengerMailInput"
                                  })) : ne.showAlertMsg({
                                    msg: S || A || "下单失败",
                                    btnText: "知道了"
                                  }), "FF" === w && (Fe = a.data || {}, we.pushFFFailPayEventBook2(Fe));
                                case 101:
                                case "end":
                                  return e.stop()
                              }
                            }), t, we)
                          })));
                          return function(e, a) {
                            return t.apply(this, arguments)
                          }
                        }(), (0, p.checkIsSuccess)(Ie) && Ie.data.success && Ie.data && Ie.data.msgKey ? ("FF" === we.data.transferType && we.pushSnapshotDataToTrackPlatform(Ie), we.bookResult({
                          msgKey: Ie.data.msgKey,
                          traceId: Ie.data.traceId
                        }).then((function(e) {
                          ("TT" !== we.data.transferType || !we.data.is12306Split || we.isUnLoad) && we.setData({
                            isShowProgress: !1
                          }), we.isUnLoad || Ae(e)
                        }))) : (we.setData({
                          isShowProgress: !1
                        }), Ae(Ie, 1));
                      case 56:
                      case "end":
                        return t.stop()
                    }
                  }), t, we, [
                    [22, 29]
                  ])
                })))), ne.pushEvent("hxwx-new-txy-ddtjtc-show", {
                  routeIndex: v
                });
              case 75:
              case "end":
                return t.stop()
            }
          }), t, this)
        })));
        return function(e, a) {
          return t.apply(this, arguments)
        }
      }(), I.bookResult = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c = this;
          return e().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                n = this.data.transferType, i = function(e) {
                  return new Promise((function(t) {
                    setTimeout((function() {
                      t()
                    }), e)
                  }))
                }, r = void 0, s = 40, o = e().mark((function t() {
                  var o, u, d, l, h, f, p, g, m;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return e.next = 2, i(1e3);
                      case 2:
                        return e.next = 4, (0, T.bookResult)(a);
                      case 4:
                        o = e.sent, u = (o || {}).data || {}, d = u.productType, l = u.ffStatus, h = u.success, f = u.errorCode, p = u.status, g = u.paymentType, m = function() {
                          r = o, s = 0
                        }, h || "LY0510020007" == f ? 4 === d ? !h || 1 !== l && 2 !== l ? s -= 1 : m() : h ? ["TT", "TTT"].includes(n) && 1 == g && void 0 !== p ? 1 == p ? m() : s -= 1 : m() : s -= 1 : m();
                      case 8:
                      case "end":
                        return e.stop()
                    }
                  }), t, c)
                }));
              case 5:
                if (!(s > 0) || this.isUnLoad) {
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
      }(), I.viewOtherPrice = function() {
        var e = this;
        this.ffChangePop && this.ffChangePop.hideMask((function() {
          var t = e.data,
            a = t.ffsqOriginSeat,
            n = void 0 === a ? {} : a,
            i = t.planInfo,
            r = e.data.kksqPassNum,
            s = r.babyNum,
            o = r.adultNum,
            c = r.childrenNum;
          ne.pushEvent("hxwx-new-txy-xc-qt", {
            errorCode: n.errorCode,
            childrenNum: c,
            babyNum: s,
            adultNum: o
          });
          var u = i.trafficInfos,
            d = void 0 === u ? [] : u,
            l = e.options,
            h = l.refId,
            f = void 0 === h ? "" : h,
            p = l.refid,
            g = void 0 === p ? "" : p,
            T = l.queryToStation,
            m = void 0 === T ? "" : T,
            C = l.queryFromStation,
            y = void 0 === C ? "" : C,
            b = d[0] || {},
            k = d[1] || {},
            v = {
              fromcitycode: b.fromCityCode,
              tocitycode: k.toCityCode,
              fromCode: b.fromStationCode || b.fromAirCode,
              toCode: k.toStationCode || k.CityCode,
              fromCity: b.fromStation || y,
              toCity: k.toStation || m,
              dcn: b.fromCity,
              acn: k.toCity,
              date: (b.fromDateTime || "").split(" ")[0],
              RefId: f || g,
              an: o,
              cn: c,
              baby: s
            },
            x = "/page/flight/views/book1/book1?" + wx.tcUtil.JsonToQuery(v);
          wx.navigateTo({
            url: x
          })
        }))
      }, I.selectKKsqPlan = function() {
        var e = this.data,
          t = e.ffSqSeatInfo,
          a = void 0 === t ? {} : t,
          n = e.ffsqOriginSeat,
          i = void 0 === n ? {} : n,
          r = this.data.kksqPassNum,
          s = r.babyNum,
          o = r.adultNum,
          c = r.childrenNum,
          d = a.secondSeat,
          l = void 0 === d ? {} : d,
          h = a.firstSeat,
          f = void 0 === h ? {} : h;
        ne.pushEvent("hxwx-new-txy-xc-xzexfa", {
          errorCode: i.errorCode,
          FromToCity: f.fromCityName + "-" + l.toCityName,
          FromTOCityCode: f.fromCityCode + "-" + l.toCityCode,
          searchTime: ne.formatDate(f.fromDateTime, "yyyy/MM/dd ww"),
          time: ne.formatDate(new Date, "yyyy/MM/dd ww"),
          babyNum: s,
          adultNum: o,
          childrenNum: c
        }), this.ffChangePop && this.ffChangePop.hideMask((function() {
          var e = ne.findMuchPageUrlAt("/mergeTrain/wisdomtravel/book1_5/book1_5"),
            t = getCurrentPages()[e];
          t && t.kkSqBookFF({
            currentTarget: {
              dataset: {
                item: u({}, a, {
                  isFromKKsqPop: !0
                })
              }
            }
          })
        }))
      }, I.showFFChangePop = function() {
        var t = r(e().mark((function t(a) {
          var n, i, s, o, c, u, d, l, h = this;
          return e().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                n = this.data, i = n.kktotalPrice, s = void 0 === i ? 0 : i, o = n.planInfo, c = void 0 === o ? {} : o, u = n.passengers, d = void 0 === u ? [] : u, l = (this.book1_5.seatTagInfo || []).map((function(e) {
                  return [e[0], e[2], e[1]]
                })), this.setData({
                  ffsqOriginSeat: {
                    totalffPrice: s,
                    totalPerNum: d.length,
                    seatInfoArr: l,
                    errorCode: a,
                    trafficInfos: c.trafficInfos || []
                  },
                  kksqPassNum: {
                    adultNum: d.filter((function(e) {
                      return 1 == e.pType
                    })).length,
                    childrenNum: d.filter((function(e) {
                      return 2 == e.pType
                    })).length,
                    babyNum: d.filter((function(e) {
                      return 3 == e.pType
                    })).length
                  }
                }, r(e().mark((function t() {
                  var n, i, r, o, c, u, d, l, f, p, g, T, m, C, y, b;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return e.next = 2, h.getFF15PlanList();
                      case 2:
                        e.sent ? (n = h.data.kksqPassNum, i = n.babyNum, r = n.adultNum, o = n.childrenNum, c = h.data.ffSqSeatInfo, u = c.firstSeat, d = void 0 === u ? {} : u, l = c.secondSeat, f = void 0 === l ? {} : l, p = c.infantTicketPrice, g = void 0 === p ? 0 : p, T = c.discountedPrice, m = void 0 === T ? 0 : T, C = c.childTicketPrice, y = void 0 === C ? 0 : C, b = (0, S.add)((0, S.multiply)(i, g), (0, S.add)((0, S.multiply)(r, m), (0, S.multiply)(o, y))), h.ffChangePop = h.selectComponent("#ffChangePop"), h.ffChangePop && h.ffChangePop.showMask(), ne.pushEvent("hxwx-new-txy-xc-show", {
                          errorCode: a,
                          FromToCity: d.fromCityName + "-" + f.toCityName,
                          FromTOCityCode: d.fromCityCode + "-" + f.toCityCode,
                          searchTime: ne.formatDate(d.fromDateTime, "yyyy/MM/dd ww"),
                          time: ne.formatDate(new Date, "yyyy/MM/dd ww"),
                          childrenNum: o,
                          babyNum: i,
                          originPrice: s,
                          priceDiff: s - b
                        })) : wx.showToast({
                          title: "抱歉，目前舱位已经售完，请重新预订其他行程",
                          icon: "none"
                        });
                      case 4:
                      case "end":
                        return e.stop()
                    }
                  }), t, h)
                }))));
              case 3:
              case "end":
                return t.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.getFF15PlanList = r(e().mark((function t() {
        var a, n, i, r, o, c, u, d, l, h, p, g, T, m, C;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = this.data, i = n.planInfo, r = void 0 === i ? {} : i, o = n.passengers, c = void 0 === o ? [] : o, u = r.trafficInfos, l = (d = void 0 === u ? [] : u)[0] || {}, h = d[1] || {}, p = [(l.seating || {}).cabinCode || "", (h.seating || {}).cabinCode || ""], g = [(l.seating || {}).tag || "", (h.seating || {}).tag || ""], s(a = {
                scene: "VIRTUAL_CABIN",
                depDate: (l.fromDateTime || "").split(" ")[0],
                depTime: l.fromTime,
                depCity: l.fromCity,
                arrCity: h.toCity,
                depCityCode: l.fromCityCode,
                arrCityCode: h.toCityCode,
                depAirportCode: l.fromStationCode,
                arrAirportCode: h.toStationCode,
                platId: 852,
                flightNo: [l.trafficNo, h.trafficNo],
                cabinCode: p,
                snapshotId: g,
                transferPortCode: (d[0] || {}).toStationCode
              }, "scene", "B2_SAME_TRIP_CHEAPER_CABIN"), s(a, "passengerNum", c.length), T = a, e.next = 9, (0, f.getTransferFlight)(T);
            case 9:
              return m = e.sent, C = ne.shortObj(m, "data.plans", []), this.setData({
                ffSqSeatInfo: C[0]
              }), e.abrupt("return", C.length);
            case 13:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.ffChangeToBaggage = function(e) {
        var t = e.detail,
          a = t.findex,
          n = t.serviceinfo,
          i = t.isnewpop,
          r = this.data.ffSqSeatInfo,
          s = this.selectComponent("#tripSummary"),
          o = {
            findex: a
          };
        i && (o = {
          findex: a,
          serviceinfo: n,
          serviceinfotag: 1 == a ? "baggage" : "refund",
          segments: [u({
            routeType: "F"
          }, r.firstSeat, {
            seating: r.firstSeat
          }), u({
            routeType: "F"
          }, r.secondSeat, {
            seating: r.secondSeat
          })],
          isnewpop: i
        }), s.goBaggageStatementUrl(o)
      }, I.handleCheckCoupon = function(e) {
        var t = e.detail;
        "F" === t ? this.setData({
          flightCouponVisible: !0
        }) : "T" === t && this.setData({
          isShowTrainCoupon: !0
        })
      }, I.getCommonEventParams = function() {
        var e = this.data.planInfo;
        return {
          trafficType: e.isT_TG ? "TG" : e.trafficType
        }
      }, I.pushCommonEvent = function(e, t) {
        e && "pushCommonEvent" == e.type && (e = e.detail);
        var a = this.getCommonEventParams(),
          n = t ? u({}, a, t) : a;
        return "toBookConflictOrder" == e ? void(this.skyLogInfo = n) : void ne.pushEvent(e, n)
      }, I.pushCommonEventMore = function(e) {
        var t = e.detail,
          a = this.data,
          n = a.planInfo,
          i = a.refId,
          r = a.planCode,
          s = {
            trafficType: n.trafficType,
            tdName: n.tdName,
            refId: i,
            planCode: r
          };
        t.value && (s = u({}, s, {
          skuCode: t.value.skuCode,
          spuCode: t.value.spuCode,
          categoryType: t.value.categoryType,
          shelfCode: t.value.shelfCode
        })), this.pushCommonEvent(t.action, s)
      }, I.buyGoods = function() {
        var e = ne.getStorage("hx_cache_kyfw_shelf");
        if (e) {
          ne.setStorage("hx_cache_kyfw_shelf", "");
          var t = e.shelfCode,
            a = e.productCategories;
          if (a.length) {
            var n = a[0].products;
            if (n.length) {
              var i = n[0] || {},
                r = (i.extendInfo || {}).configTextList,
                s = (this.data.allAddValue || []).filter((function(e) {
                  return e && "5y12306yjyd" !== e.huiXingMutexCode && "0y12306fkyd" !== e.huiXingMutexCode
                }));
              s.push(u({}, i, {
                products: n,
                shelfCode: t,
                configTextList: r || {}
              })), this.data.bookType = "12306login", this.data.is12306Split = !1, this.data.is12306splitToCombine = !1, this.data.allAddValue = s, this.data.splitToMergeFalg = !1, this.setData({
                bookType: this.data.bookType,
                is12306Split: this.data.is12306Split,
                is12306splitToCombine: this.data.is12306splitToCombine,
                allAddValue: this.data.allAddValue,
                splitToMergeFalg: this.data.splitToMergeFalg
              }), this.initTitle(this.data.transferType)
            }
          }
        }
      }, I.clearPassengers = function() {
        var e = this.data,
          t = e.transferType,
          a = e.bookType,
          n = getApp() || {};
        n.globalData.train = n.globalData.train || {};
        var i = n.globalData.train.isHxEticketsUseTcPassenger;
        !(this.data.isBackLogin && this.isLogin() || !this.data.isBackLogin) || !["TT", "TTT"].includes(t) || "12306split" != a && "12306youxiang" != a && "prebook" != a || i || (ne.removeStorage("train.selectPassengerListNew_TC"), ne.removeStorage("train.selectPassengerListNew_WX_Friends"))
      }, I.handlePassengerVerifyByTx = function() {
        var e = this;
        return new Promise((function(t) {
          var a = e.data,
            n = a.passengers,
            i = a.transferType,
            r = a.refId,
            s = a.tdName,
            o = a.planCode,
            c = e.getShelfAll();
          if (n.length) {
            var u = e.selectComponent("#passengerVerify");
            if (u && u.init) {
              e.pushCommonEvent("hxwx-new-ty-submit-dzkpeysiy-tk-init", {
                type: "hxbook2"
              });
              var d = n.map((function(e, t) {
                  var a = e.cardNo;
                  return "string" == typeof a && a.indexOf("x") > -1 && (a = a.replace("x", "X")), {
                    _index: t,
                    creditType: e.cardType,
                    creditNo: e.cardNo,
                    passengerType: e.pType,
                    passengerName: e.name
                  }
                })),
                l = {
                  channelType: (0, y.getIsEticketStatus)(c) ? "电子客票" : "12306电子票",
                  trafficType: i,
                  tdName: s,
                  refId: r,
                  planCode: o,
                  type: "hxbook2"
                };
              u.init(d, "", (function(a) {
                a.length && (a.map((function(e) {
                  n[e._index].name = e.passengerName, n[e._index].cardNo = e.creditNo
                })), e.setData({
                  passengers: n
                })), t(!0)
              }), l, {
                orderType: "TRANSFER"
              })
            } else t(!1)
          } else t(!0)
        }))
      }, I.resetTempData = function() {
        var e = getApp() || {};
        e.globalData.train = e.globalData.train || {}, delete e.globalData.train.isBJAddPassengerToDetail, ne.setStorage("_iflight_passengers_id", void 0), ne.setStorage("_iflight_passengers_modifyAt", void 0), getApp().globalData.hx_commonConfig_cache_ttNormalizePriceSwitch = null
      }, I.removeCjPassenger = function() {
        if (!this.data.is12306Split) {
          var e = ae.getTrainUser(),
            t = "train.selectPassengerListNew_" + (e && e.username || "TC"),
            a = ne.getStorage(t) || [],
            n = [];
          for (var i in a) a[i].faceVerifyCode || 4 == a[i].pType || n.push(a[i]);
          ne.setStorage(t, n)
        }
      }, I.setRealNameInfo = function(e, t) {
        var a = this,
          n = this.data.passengerRule;
        (0, T.queryRealName)({}).then((function(i) {
          var r = (i || {}).data || {},
            s = r.success,
            o = r.data;
          return t ? void a.setData({
            "airMidendConfig.needAutho": !1 === s,
            "airMidendConfig.authoStatus": s,
            "airMidendConfig.authoedMember": o
          }) : void(a.data.airMidendConfig && e ? a.setData({
            "airMidendConfig.isVipPrice": e,
            "airMidendConfig.preNeedAutho": !0,
            "airMidendConfig.needAutho": !1 === s,
            "airMidendConfig.authoStatus": s,
            "airMidendConfig.authoedMember": o
          }) : (1 == n.MakeOrderUserType || 7 == n.MakeOrderPassengerType) && a.setData({
            airMidendConfig: {
              isVipPrice: e,
              preNeedAutho: !0,
              needAutho: !1 === s,
              authoStatus: s,
              authoedMember: o
            }
          }))
        }))
      }, I.queryAirMidendConfig = function(t, a) {
        var n = this,
          i = this.data,
          s = i.passengerRule,
          o = i.transferType,
          c = i.planInfo,
          d = i.tempInfos,
          l = (c || {}).trafficInfos,
          h = [],
          f = (s || {}).IsAirlineMemberPriceList || [],
          p = 0;
        if (f.indexOf(1) > -1)
          if ("FF" == o) {
            for (var g = function(e) {
                var a = d.findIndex((function(a) {
                  return (a.cabin || {}).fareRuleId == t[e]
                }));
                if (1 == f[e]) {
                  var n = {
                    airCode: l[a].airlineCode,
                    ruleId: ((d[a] || {}).cabin || {}).fareRuleId || "",
                    productSign: ((d[a] || {}).cabin || {}).opt || ""
                  };
                  h.push(n), p = a + 1
                }
              }, m = 0; m < f.length; m++) g(m);
            2 == h.length && (p = 3)
          } else {
            var C = {
              airCode: "FT" == o ? l[0].airlineCode : l[1].airlineCode,
              ruleId: ((d[0] || {}).cabin || {}).fareRuleId || "",
              productSign: ((d[0] || {}).cabin || {}).opt || ""
            };
            h.push(C), p = "FT" == o ? 1 : 2
          } return 0 == h.length ? void this.selectComponent("#passenger").initFFSource() : void(0, T.queryAirMidendConfig)({
          airlineInfoList: h
        }).then(function() {
          var t = r(e().mark((function t(i) {
            var r, c, d, l, f, g, m, C, y, b, k, v, x, S, P, D, I, w, A, F, N, _, B;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (r = ((i || {}).data || {}).data || {}, c = r.airCode, d = r.registerType, l = r.airCodes, f = r.registerConfig, g = r.showConfig, m = r.orderUserLimit, C = void 0 === m ? [] : m, y = r.orderPassengerLimit, C || (C = []), b = (f || {}).registerAll, k = (g || {}).airlineRuleList || [], v = (g || {}).copyWriterConfigList || [], x = (f || {}).reserveWxPhoneLimit, S = (f || {}).userIdLimitList || [], P = (f || {}).needTriElements, D = !1, I = "FF" == o ? 0 === d && P : 0 === d && (S.includes(1) || C.includes(2)), w = "FF" == o ? 1 === y : C.includes(1) || 1 === y, "FF" != o || !C.includes(1) || !h.every((function(e) {
                      return "9C" == e.airCode
                    }))) {
                    e.next = 17;
                    break
                  }
                  return e.next = 15, n.getAirMemberTag();
                case 15:
                  (A = e.sent) && A.length > 0 && (w = !1, I = !1);
                case 17:
                  return e.next = 19, (0, T.getConfiguration)({
                    keys: ["AirMember3KeyConfig"]
                  }).then((function(e) {
                    return ne.shortObj(e, "data.iTrainConfig.AirMember3KeyConfig", !1)
                  })).catch((function() {
                    return !1
                  }));
                case 19:
                  if (F = e.sent, n.setData({
                      AirMember3KeyConfig: F
                    }), F || (I = !1, w = !1), 7 == y && (D = !0), N = [], k.forEach((function(e) {
                      N = N.concat(e.airRules || [])
                    })), _ = {
                      limitAgeStart: (f || {}).limitAgeStart,
                      limitAgeEnd: (f || {}).limitAgeEnd,
                      needMobile: (f || {}).orderMobile
                    }, B = {
                      mobileLimit: u({}, _, {
                        userIdLimitList: (f || {}).userIdLimitList,
                        orderLimit: (f || {}).registerMobile || (f || {}).orderMobile,
                        orderMobile: (f || {}).orderMobile,
                        airCode: c,
                        uAirConfig: u({
                          flyerListText: a
                        }, _)
                      })
                    }, void 0 === d || void 0 === b) {
                    e.next = 39;
                    break
                  }
                  if (n.setData({
                      airMidendConfig: {
                        routerType: p,
                        registerType: d,
                        airCode: c,
                        airCodes: l,
                        registerAll: b,
                        airRules: N,
                        marketing: B,
                        reserveWxPhoneLimit: x,
                        orderPassengerLimit: y,
                        need3keyAutho: I,
                        needAirMd: w,
                        isVipPrice: !0,
                        copyWriterConfigList: v
                      }
                    }), ne.pushEvent("hxwx-new-txy-hszc-show", {
                      trafficType: o,
                      registerAll: b,
                      registerType: d,
                      requestID: n.options.kktraceid
                    }), !S.includes(2) || !F) {
                    e.next = 36;
                    break
                  }
                  return e.next = 33, n.queryRiskdecider();
                case 33:
                  if (!e.sent) {
                    e.next = 36;
                    break
                  }
                  return e.abrupt("return");
                case 36:
                  I ? n.getAirMemberLock() : n.selectComponent("#passenger").initFFSource(!1), e.next = 41;
                  break;
                case 39:
                  n.selectComponent("#passenger").initFFSource(!1), n.setData({
                    airMidendConfig: null
                  });
                case 41:
                  D || 1 == s.MakeOrderUserType || 7 == s.MakeOrderPassengerType ? n.setRealNameInfo(!0) : n.setData({
                    "airMidendConfig.needAutho": !1
                  });
                case 42:
                case "end":
                  return e.stop()
              }
            }), t, n)
          })));
          return function(e) {
            return t.apply(this, arguments)
          }
        }()).catch((function() {
          n.selectComponent("#passenger").initFFSource()
        }))
      }, I.fareRuleDetail = function(t, a, n) {
        var s = this,
          o = (n.filter((function(e) {
            return "F" == e.routeType
          })) || []).map((function(e) {
            return ne.shortObj(e, "seating.isSaleBabyTicket", 0)
          })),
          c = new Set;
        return t.forEach((function(e) {
          var t = ne.shortObj(e, "cabin.fareRuleId", "");
          (t.startsWith("OFR") || t.startsWith("FR") || t.startsWith("CFR") || t.startsWith("IFR")) && c.add(t)
        })), (c = [].concat(i(c))) && c.length < 1 ? void this.selectComponent("#passenger").initFFSource() : void(0, T.FareRuleDetailRequest)({
          ruleIds: c,
          isSaleBabyTicket: o
        }).then((function(t) {
          var n = (t || {}).data || {};
          s.setData({
            passengerRule: t.data
          }, r(e().mark((function t() {
            var i;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (!n.isVipPrice) {
                    e.next = 9;
                    break
                  }
                  if (i = "", "FF" != a) {
                    e.next = 6;
                    break
                  }
                  return e.next = 5, (0, V.getFlightMobileText)(s.data.tempInfos, s.data.planInfo);
                case 5:
                  i = e.sent;
                case 6:
                  s.queryAirMidendConfig(c, i), e.next = 11;
                  break;
                case 9:
                  (1 == n.MakeOrderUserType || 7 == n.MakeOrderPassengerType) && s.setRealNameInfo(!1), s.selectComponent("#passenger").initFFSource();
                case 11:
                case "end":
                  return e.stop()
              }
            }), t, s)
          })))), "FF" == a && ne.setStorage("_flight_passenger_book2PassengerRule", t.data)
        })).catch((function() {
          s.selectComponent("#passenger").initFFSource()
        }))
      }, I.fareRuleCheckFunc = function() {
        var e = this;
        if ("FF" != this.data.transferType) {
          if (!this.data.passengerRule) return !1;
          var t, a = this.data,
            n = a.passengers,
            i = a.passengerRule,
            r = "",
            s = 0,
            o = 0,
            c = i.PassengerType,
            u = i.MaxAdultNum,
            d = i.MinAdultNum,
            l = i.MinChildNum,
            h = i.MaxChildNum,
            f = i.LimitType;
          c = +c, u = +u, d = +d, l = +l, h = +h, n.forEach((function(e) {
            1 == e.pType ? s += 1 : 2 == e.pType && (o += 1)
          })), t = n.length;
          if (1 == f && u && d && (d > s || s > u) && (r = "此产品仅支持" + d + "-" + u + "位成人", d == u && (r = "此产品仅支持" + d + "位成人预订，请重新选择")), 2 == f && (u && d && (d > s || s > u) && (r = "此产品仅支持" + d + "-" + u + "位成人"), h && l && (l > o || o > h) && (r = "此产品仅支持" + l + "-" + h + "位儿童"), u && d && h && l && u / h == d / l && (r = "此产品仅支持" + d + "位成人，" + l + "位儿童预订，请重新选择")), 3 == f && (u && d && (d > t || t > u) && (r = "此产品成人和儿童仅可添加" + d + "-" + u + "位"), u && d && h && l && Number(u) + Number(h) == Number(d) + Number(l) && (r = "此产品成人和儿童仅可添加共" + d + "位，请重新选择")), r) {
            var p = this.selectComponent("#wxModal");
            return p && p.show({
              type: "A",
              title: "温馨提示",
              content: r,
              button: [{
                type: "cancel",
                text: "修改",
                fn: function() {
                  var t = e.selectComponent("#passenger");
                  t && t.goFFPassenger()
                }
              }, {
                text: "重新查询",
                style: "font-weight:bold;",
                fn: function() {
                  var e = ne.findMuchPageUrlAt("/mergeTrain/wisdomtravel/book1_5/book1_5");
                  if (e > -1) {
                    var t = getCurrentPages()[e];
                    t && t.handleRefresh && setTimeout((function() {
                      t.handleRefresh()
                    }), 300), wx.navigateBack()
                  }
                }
              }]
            }), !0
          }
        }
      }, I.getGuideMultiPersonPurchaseConfig = r(e().mark((function t() {
        var a, n, i, r, s, o, c, d, l, h;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = {
                key: "GuideMultiPersonPurchaseConfig"
              }, n = this.data, i = n.transferType, r = n.multiPersonPurchaseConfig, s = n.planInfo, o = ((void 0 === s ? {} : s).trafficInfos || []).find((function(e) {
                return "B" == e.routeType
              })), c = ne.shortObj(o, "busPassenger.maxTicket", 0), e.next = 6, (0, f.getCommonConfig)(a);
            case 6:
              d = e.sent, (0, p.checkIsSuccess)(d) && d.data.GuideMultiPersonPurchaseConfig ? (l = d.data.GuideMultiPersonPurchaseConfig, ["TB", "BT"].includes(i) && (h = c > 0 && c < l.busNum ? c : l.busNum, l.trainOtherNum = h), this.setData({
                multiPersonPurchaseConfig: u({}, this.data.multiPersonPurchaseConfig, l)
              })) : ["TB", "BT"].includes(i) && (r.trainOtherNum = c > 0 && c < multiPersonPurchaseConfig.busNum ? c : r.busNum, this.setData({
                multiPersonPurchaseConfig: u({}, r)
              }));
            case 8:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.handleChoosedShelfMultiOrder = function(e) {
        var t = this.data.allAddValue;
        t.some((function(t) {
          return t.shelfCode == e.shelfCode && t.skuCode == e.skuCode
        })) || (t.push(e), this.setData({
          allAddValue: t
        }))
      }, I.triggerPsgListShowTrack = function() {
        var e = this.data,
          t = e.passengers,
          a = e.routes,
          n = e.loginInfo,
          i = e.trafficType;
        if (t) {
          var r = [];
          t.forEach((function(e) {
            r.push(e.name + "，" + ["", "成人", "儿童", "学生", "残军"][e.pType] + "，" + e.certName)
          }));
          var s = {
            "默认曝光乘客": r.join("；"),
            "乘客数量": t.length,
            "常旅模块": n.isLogin ? "自购" : "电子客票",
            "行程类型": i,
            channel: "慧行",
            trafficType: i
          };
          a.forEach((function(e, t) {
            var a = 0 === t ? "第一程" : "第二程";
            s[a + "类型"] = "F" === e.routeType ? "飞机" : "火车", s[a + "行程"] = "F" === e.routeType ? e.fromStationCode + "，" + e.toStationCode : e.fromStation + "，" + e.toStation, s[a + "共享航班号"] = "F" === e.routeType && e.isCodeShareFlight && e.operateFlight && e.operateFlight.flightNo || null, s[a + "飞机经停站"] = "F" === e.routeType && e.stopCount > 0 ? e.stopAirports : null, s[a + "出发时间"] = e.fromDateTime
          })), ne.pushEvent("book2-ccr-show", s)
        }
      }, I.getIsUserTc = function() {
        var e = getApp() || {};
        return e.globalData.train = e.globalData.train || {}, e.globalData.train.isHxEticketsUseTcPassenger
      }, I.resetIsUserTcRule = function() {
        var e = getApp() || {};
        e.globalData.train = e.globalData.train || {}, delete e.globalData.train.isHxEticketsUseTcPassenger
      }, I.getIsEticketsUseTcPassenger = r(e().mark((function t() {
        var a, n, i = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = this.data.transferType, n = this.getShelfAll(), e.abrupt("return", new Promise((function(e, t) {
                if (!i.isSetHxEticketsUsePassengerRule && ["TT", "TTT"].includes(a) && (0, y.getIsEticketStatus)(n)) {
                  var r = getApp() || {};
                  r.globalData.train = r.globalData.train || {}, delete r.globalData.train.isHxEticketsUseTcPassenger, (0, f.getUnionIdAbTest)({
                    keyNames: "show12306Passenger"
                  }).then((function(t) {
                    r.globalData.train.isHxEticketsUseTcPassenger = !ne.shortObj(t, "data.show12306Passenger", !1), i.isSetHxEticketsUsePassengerRule = !0, e()
                  })).catch((function(t) {
                    i.isSetHxEticketsUsePassengerRule = !0, e()
                  }))
                } else i.isSetHxEticketsUsePassengerRule = !0, e()
              })));
            case 3:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.pushFFFlightEvent = function(e) {
        function t(e) {
          return {
            skuCode: e.skuCode || ne.shortObj(e, "products.0.skuCode", ""),
            spuCode: e.spuCode || ne.shortObj(e, "products.0.spuCode", ""),
            categoryType: e.categoryType || ne.shortObj(e, "products.0.categoryType", ""),
            salePrice: e.salePrice || ne.shortObj(e, "products.0.salePrice", ""),
            shelfCode: e.shelfCode || ne.shortObj(e, "products.0.shelfCode", "")
          }
        }
        var a = e.action,
          n = void 0 === a ? "" : a,
          i = e.value,
          r = void 0 === i ? {} : i,
          s = e.productCategories,
          o = void 0 === s ? {} : s,
          c = {};
        if (o.products && o.products.length > 1) {
          var d = [];
          o.products.forEach((function(e) {
            d.push(t(e))
          })), c = u({}, r, {
            popIncrements: d
          })
        } else c = u({}, r, {
          popIncrements: t(o)
        });
        ne.pushEvent(n, c)
      }, I.getABConvenient = r(e().mark((function t() {
        var a, n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, T.getConfiguration)({
                keys: ["isAddSubSutdentPass"]
              }).then((function(e) {
                return ne.shortObj(e, "data.iTrainConfig.isAddSubSutdentPass", !1)
              })).catch((function() {
                return !1
              }));
            case 2:
              return a = e.sent, n = ["TT", "TTT"].includes(this.data.transferType), this.setData({
                isAddSubSutdentPass: a,
                startLoadPassengerCom: !n,
                showAddPassenger: n ? -1 : 0
              }), re.globalData.train.exit12306ToLogin = !0, e.abrupt("return", ["TB", "BT", "TF", "FT", "FF"].indexOf(this.data.transferType) > -1);
            case 7:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.setFFPoint = function(e, t) {
        var a = t.products,
          n = void 0 === a ? [] : a,
          i = n.length ? n[0].skuCode : t.skuCode || "",
          r = {
            serialId: this.data.tempSerialId,
            shelfInfo: t.productName + "-" + i + "-" + t.salePrice
          };
        ne.pushEvent(e, r)
      }, I.sethuoxPoint = function(e, t, a, n) {
        var i = this.data.planInfo;
        if (-1 != ["FT", "TF", "TB", "BT"].indexOf(i.trafficType)) {
          n = n || {};
          var r, s = this.getCommonEventParams();
          r = a ? {
            product: t.map((function(e) {
              return {
                skuCode: e.skuCode,
                spuCode: e.spuCode,
                shelfCode: e.shelfCode,
                salePrice: e.salePrice,
                categoryType: e.categoryType
              }
            }))
          } : {
            skuCode: t.skuCode,
            spuCode: t.spuCode,
            shelfCode: t.shelfCode,
            salePrice: t.salePrice,
            categoryType: t.categoryType
          };
          var o = u({}, s, n, r);
          ne.pushEvent(e, o)
        }
      }, I.handlePassengersType = function(e) {
        var t = this.data,
          a = t.planInfo,
          n = t.transferType,
          i = (a || {}).trafficInfos;
        if ("FF" == n) return {
          1: "0",
          2: "1",
          3: "2"
        } [e.pType];
        var r = i.find((function(e) {
          return "F" == e.routeType || "I" == e.routeType
        })) || {};
        if (!e.birthday || !r.fromDateTime) return "";
        var s = (0, p.getAgeNumberNew)(e.birthday, r.fromDateTime);
        return 2 > s ? "2" : s >= 2 && 12 > s ? "1" : "0"
      }, I.convertCertTypeToServer = function(e) {
        var t = {
          1: 0,
          2: 1,
          4: 2,
          5: 3,
          6: 4,
          7: 5,
          11: 6,
          12: 7,
          13: 13,
          17: 14,
          18: 15
        };
        return null != t[e] ? t[e] : 9
      }, I.getBookXReq = function() {
        var t = r(e().mark((function t(a) {
          var n, r, s, o, d, l, h, f, g, T, m, C, y, b, k, v, x, S, P, I, w, A, F, N = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a.length) {
                  e.next = 3;
                  break
                }
                return this.setData({
                  showYdxTitle: "1",
                  promotionsList: [],
                  flightActiveList: []
                }), e.abrupt("return");
              case 3:
                return n = this.data.planInfo.trafficInfos, r = this.data || {}, s = r.tempInfos, o = r.packageProductType, d = r.flightProducts, l = r.tfCashBackInfo, h = r.transferType, f = ["FT", "TF"].indexOf(h) > -1, g = ["TI", "IT"].includes(h), T = f ? n.find((function(e) {
                  return "F" == e.routeType
                })) : n[1] || {}, m = f ? "1" : (this.book1_5 || {}).trueUnionFlightFlag ? "5" : "4", C = {
                  1: "Y",
                  2: "C",
                  3: "F",
                  4: "S"
                }, y = a.map((function(e) {
                  var t = e.flightCard || {};
                  return {
                    type: N.handlePassengersType(e),
                    name: e.name,
                    certType: N.convertCertTypeToServer(e.certType),
                    certNo: g ? t.cardNo : e.certNo,
                    birthday: e.birthday
                  }
                })), b = {
                  channel: "852",
                  source: g ? 2 : 1,
                  pageId: "BOOK_2",
                  invoker: "BOOK_2",
                  tools: g ? ["lj"] : ["mz"],
                  traceId: this.data.planInfo.itemId,
                  passengers: y
                }, k = function(e, t) {
                  return Array.isArray(e) ? e.map((function(e, a) {
                    var n = (e || {}).seating,
                      i = s && s.length > a && s[a].cabin || {},
                      r = (0, p.uuid)(),
                      c = {
                        routeNo: a + 1,
                        carrier: [e.airlineCode],
                        operateCarrier: [e.airlineCode],
                        departureCityCode: e.fromCityCode,
                        arriveCityCode: e.toCityCode,
                        departureDate: e.fromDateTime,
                        arriveDate: e.toDateTime,
                        airlineType: m,
                        departure: e.fromStationCode,
                        arrival: e.toStationCode,
                        products: [{
                          id: r,
                          cabinClass: [n.cabinClass],
                          flightNo: [e.trafficNo],
                          reimbursement: n.mailType,
                          cabinCode: n.cabinCode,
                          cabin: [n.cabinCode],
                          airlineType: m,
                          refundFee: n.lowestRefundPrice,
                          policyType: i.flightAgreementType || "",
                          suppliers: i.supplierId ? [i.supplierId] : [],
                          tags: i.fareRuleId ? [i.fareRuleId] : [],
                          productPin: o ? [o] : [],
                          fare: i.clientManPrice || 0
                        }],
                        aircraftCode: "FF" == t ? e.airCraftCode : void 0
                      };
                    return 2 == N.data.flightProductSystem && (c.specialTags = ["DYNAMIC_PACKAGE"], c.products[0].orderSaleType = N.data.saleModel), c
                  })) : []
                }, v = function(e) {
                  if (!Array.isArray(e)) return [];
                  var t = e.find((function(e) {
                      return "I" == e.routeType
                    })),
                    a = (t || {}).seating || {},
                    n = a.product || {},
                    i = (0, p.uuid)();
                  return [{
                    routeNo: 1,
                    carrier: [t.airlineCode],
                    flightNo: [t.trafficNo],
                    operateCarrier: [t.carrierAirlineCode],
                    departureCityCode: t.fromCityCode,
                    departureCityName: t.fromCity,
                    departureName: t.fromStation,
                    arriveCityCode: t.toCityCode,
                    departureDate: t.depDateTimeGmt8,
                    arriveDate: t.arrDateTimeGmt8,
                    airlineType: "1",
                    departure: t.fromStationCode,
                    arrival: t.toStationCode,
                    arrivalName: t.toStation,
                    arriveCityName: t.toCity,
                    products: [{
                      id: i,
                      cabinClass: [C[a.cabinClass]],
                      fare: a.price,
                      salePrice: a.adtPrice.price,
                      saleTotalPrice: a.adtPrice.totalPrice,
                      flightNo: [t.trafficNo],
                      reimbursement: a.mailType,
                      cabinCode: a.cabinCode,
                      cabin: [a.cabinCode],
                      airlineType: "1",
                      refundFee: a.lowestRefundPrice,
                      policyType: t.flightAgreementType || "",
                      suppliers: n.merchantId ? [n.merchantId] : [],
                      tags: n.code ? [n.code] : [],
                      productCode: n.basicProductCode ? [n.basicProductCode] : [],
                      productPin: o ? [o] : [],
                      airTerminal: t.depTerminal,
                      takeOffTime: t.depDateTimeGmt8
                    }],
                    segments: [{
                      id: t.flightId,
                      flightNo: t.trafficNo,
                      carrier: t.airlineCode,
                      operateCarrier: t.carrierAirlineCode,
                      departureCityCode: t.fromCityCode,
                      arriveCityCode: t.toCityCode,
                      departureDate: t.depDateTimeGmt8,
                      arriveDate: t.arrDateTimeGmt8,
                      departureAirportCode: t.fromStationCode,
                      arrivalAirportCode: t.toStationCode,
                      segmentIndex: 1,
                      modelType: t.equipmentType,
                      departureTerminal: t.depTerminal || "",
                      arrivalTerminal: t.arrTerminal || ""
                    }]
                  }]
                }, x = function(e) {
                  if (!Array.isArray(e)) return [];
                  var t = e.find((function(e) {
                      return "T" == e.routeType
                    })) || {},
                    a = (t || {}).seating || {};
                  return {
                    departureDate: t.fromDateTime,
                    trainNumber: t.trafficNo,
                    seat: a.classCode,
                    ticketNum: a.num || 0,
                    price: a.price,
                    startTime: t.fromDateTime,
                    startStation: t.fromStationCode,
                    endStation: t.toStationCode,
                    endTime: t.toDateTime,
                    days: t.crossDays || 0,
                    trainType: t.equipmentType || "",
                    transferType: "IT" === h ? 1 : 2,
                    trainTraceId: t.id || ""
                  }
                }, S = function(e) {
                  return Array.isArray(e) ? (e.filter((function(e) {
                    return "I" == e.routeType
                  })) || []).map((function(e, t) {
                    var a = (e || {}).seating,
                      n = a.product || {},
                      i = (0, p.uuid)();
                    return {
                      routeNo: 1,
                      carrier: [e.airlineCode],
                      operateCarrier: [e.carrierAirlineCode],
                      departureCityCode: e.fromCityCode,
                      arriveCityCode: e.toCityCode,
                      departureDate: e.depDateTimeGmt8,
                      arriveDate: e.arrDateTimeGmt8,
                      airlineType: "1",
                      departure: e.fromStationCode,
                      arrival: e.toStationCode,
                      products: [{
                        id: i,
                        cabinClass: [C[a.cabinClass]],
                        fare: a.price,
                        salePrice: a.adtPrice.price,
                        saleTotalPrice: a.adtPrice.totalPrice,
                        flightNo: [e.trafficNo],
                        reimbursement: a.mailType,
                        cabinCode: a.cabinCode,
                        cabin: [a.cabinCode],
                        airlineType: "1",
                        refundFee: a.lowestRefundPrice,
                        policyType: e.flightAgreementType || "",
                        suppliers: n.merchantId ? [n.merchantId] : [],
                        tags: n.code ? [n.code] : [],
                        productPin: o ? [o] : [],
                        airTerminal: e.depTerminal,
                        takeOffTime: e.depDateTimeGmt8
                      }]
                    }
                  })) : []
                }, "FF" === h ? (P = k(n, h), b.orderPayAmount = this.data.kktotalPrice || 0, b.extFlights = P, b.flight = P.length > 1 ? P[1] : {}) : g ? (I = v(n), w = x(n), A = S(n), b.flightTrainType = 1, b.tripFlights = I, b.trainTicket = w, b.flight = A[0]) : (F = k([T]), b.flight = F[0] || {}), e.abrupt("return", Promise.all([(0, D.getTFActivityList)(b), this.getBindingMarketingActivityDetails()]).then((function(e) {
                  var t = c(e, 1)[0].data || {},
                    a = [];
                  N.data.enjoyList.length && N.data.enjoyList.forEach((function(e) {
                    a.push(e.serviceName)
                  }));
                  var n = [];
                  if (t.success && t.promotions && t.promotions.length)
                    if (t.promotions.map((function(e) {
                        e.checked = !0, e.goodsInfos && e.goodsInfos.map((function(t) {
                          e.showQi = !1, t.contentText = t.newGoodsDesc && t.newGoodsDesc.replace(/\<\/?p([^>]*)\>/g, "") || t.goodsDesc && t.goodsDesc.replace(/\<\/?p([^>]*)\>/g, ""), n.push(t.awardName)
                        }))
                      })), f || g) {
                      var r;
                      t.promotions.map((function(e) {
                        return e.flightActive = !0
                      })), d && (r = t.promotions).unshift.apply(r, i(d));
                      var s = t.promotions.map((function(e) {
                        return e.goodsInfos && e.goodsInfos.map((function(e) {
                          return e.awardName
                        }))
                      })).join("、");
                      n = s ? s.split("、") : [], l && l.values && (l.values = l.values ? "包含：机票价格(实际以出票价格为准)、" + s : ""), t.promotions && t.promotions.length && (t.promotions = t.promotions.map((function(e, t) {
                        var a = 4 !== e.speciallyDisplayType;
                        if (e.flightActive = a, e.checked = a, g && e.passengerTypePrices && e.passengerTypePrices.length) {
                          var n = Number(e.passengerTypePrices[0].passengerTypePrice || 0),
                            i = e.passengerTypePrices.map((function(e) {
                              return e.passengerType
                            })),
                            r = (y.filter((function(e) {
                              return i.includes(Number(e.type))
                            })) || []).length;
                          e.discountPrice = r ? n * r : 0
                        }
                        return e
                      }))), g ? N.setData({
                        ifilightActiveList: t.promotions
                      }) : N.setData({
                        flightActiveList: t.promotions,
                        tfCashBackInfo: l
                      })
                    } else N.setData({
                      showYdxTitle: n.join("、"),
                      promotionsList: t.promotions
                    }), ne.pushEvent("book2_空空B2填写页", {}, "B2预定享模块曝光", "book2");
                  else N.setData({
                    showYdxTitle: "",
                    flightActiveList: [],
                    ifilightActiveList: [],
                    promotionsList: []
                  });
                  var p = N.data.labelsForYdx;
                  if (f) {
                    var T = p && p.length ? p.concat(n) : n;
                    N.setData({
                      showFtYdxTitle: T.join("、")
                    })
                  }
                  N.sortShelfLabels(n || [], h), N.setData({
                    pushActivePoint: {
                      trafficType: h,
                      productType: o,
                      marketingTag: n,
                      revenueTag: p || []
                    }
                  }), ne.pushEvent("hxwx-new-txy-ydx-show", u({}, N.data.pushActivePoint, {
                    serviceTag: a
                  }))
                })));
              case 18:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.expandDesc = function(e) {
        var t = e.detail,
          a = t.index,
          n = t.id,
          i = t.type,
          r = void 0 === i ? "" : i,
          s = this.data.promotionsList;
        return "TF" === r && (s = this.data.flightActiveList), s.map((function(e, t) {
          e.goodsInfos.map((function(e, i) {
            e.showQi = t == a && i == n && !e.showQi
          }))
        })), "TF" == r ? void this.setData({
          flightActiveList: s
        }) : void this.setData("TF" === r ? {
          flightProducts: s
        } : {
          promotionsList: s
        })
      }, I.bookEnjoyTap = function(e) {
        var t = e.detail,
          a = this.data,
          n = a.promotionsList,
          i = a.flightActiveList,
          r = a.transferType;
        return ["FT", "TF"].indexOf(r) > -1 ? (i[t].checked = !i[t].checked, void this.setData({
          flightActiveList: i
        })) : (n[t].checked = !n[t].checked, void this.setData({
          promotionsList: n
        }))
      }, I.checkRealName = function(e) {
        var t = this,
          a = e.detail.authoMember;
        this.isWechatPayOauthIng || (this.setData({
          authoMember: a
        }), this.isWechatPayOauthIng = !0, (0, T.wechatPayOauth)({
          sectoken: re.globalData.TCsectoken || ""
        }).then((function(e) {
          t.isWechatPayOauthIng = !1;
          var a = ((e || {}).data || {}).content;
          a ? (t.isWechatPayOnceOauth = !0, wx.navigateToMiniProgram({
            appId: "wx88736d7d39e2eda6",
            path: "pages/oauth/authindex",
            extraData: a
          })) : wx.showToast({
            title: "调起授权失败，请稍后再试",
            icon: "none",
            mask: !0,
            duration: 3e3
          })
        })).catch((function(e) {
          t.isWechatPayOauthIng = !1, wx.showToast({
            title: "调起授权失败，请稍后再试",
            icon: "none",
            mask: !0,
            duration: 3e3
          })
        })))
      }, I.addSelf = function() {
        this.setData({
          needGetSelf: !0
        })
      }, I.updateAuthoMemberStatus = function(e) {
        var t = this;
        if ("onShow" === e) {
          var a = this.data,
            n = a.transferType,
            i = a.needGetSelf,
            r = a.passengers;
          if (("FF" != n || !i) && i && ["FF", "FT", "TF"].indexOf(n) > -1) {
            this.setData({
              needGetSelf: !1
            });
            var s = ne.getStorage("_flight_passenger_autoSelectPid");
            wx.removeStorage("_flight_passenger_autoSelectPid"), s && setTimeout((function() {
              var e, a = t.selectComponent("#passenger"),
                i = a.data.adAutoMembers;
              e = "FF" == n ? r.findIndex((function(e) {
                return e.id == s
              })) : r.findIndex((function(e) {
                return e.name == s.name && (e.certNo == s.certNo || e.cardNo == s.cardNo)
              })), i = i || [];
              for (var o = 0; o < i.length; o++) i[o].checked = !1;
              try {
                var c = JSON.parse(JSON.stringify(r[e]));
                c.checked = !0, -1 == i.findIndex((function(e) {
                  return e.certNo == c.certNo || e.cardNo == c.cardNo
                })) && i.push(c)
              } catch (e) {}
              a.setData({
                adAutoMembers: i
              })
            }), 100)
          }
        }
      }, I.trielementsCheck = function() {
        var e = this.data,
          t = e.airMidendConfig,
          a = e.transferType,
          n = (t || {}).need3keyAutho;
        return !(["FF", "FT", "TF"].indexOf(a) > -1 && n) || (this.selectComponent("#passenger").showAdMemberVerify3keyPop(), !1)
      }, I.preCheck = r(e().mark((function t() {
        var a, n, i, r, s, o, c, u, d, l, h, f, g, T, m, C, b, k, v, x, S, P, D, I, w = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = this.data, n = a.airMidendConfig, i = a.transferType, r = a.passengers, s = a.passengerRule, o = a.trielementsPassengers, c = a.refId, u = a.planCode, d = a.showAddPassenger, l = a.routes, a.isTI, h = (n || {}).needAutho, this.validatePassLimit()) {
                e.next = 5;
                break
              }
              return this.pushFFFailEventBook2({
                errorCode: "机票携带儿童/婴儿数校验",
                errorMessage: "机票携带儿童/婴儿数校验不符合规则"
              }), e.abrupt("return", !1);
            case 5:
              if (f = this.selectComponent("#passenger"), g = this.getShelfAll(), T = (0, y.getIsEticketStatus)(g), !["TT", "TTT"].includes(i) || !T) {
                e.next = 13;
                break
              }
              if (!this.checkCardIsExpired(r, l)) {
                e.next = 13;
                break
              }
              return (0, p.toast)("证件有效期乘车当日失效，请重新填写"), e.abrupt("return", !1);
            case 13:
              if (!("TTT" === i && T && r.length > this.data.multiPersonPurchaseConfig.threeTrainKpNum)) {
                e.next = 16;
                break
              }
              return (0, p.toast)("最多只能添加" + this.data.multiPersonPurchaseConfig.threeTrainKpNum + "名乘客"), e.abrupt("return", !1);
            case 16:
              if (!(["FF", "FT", "TF"].indexOf(i) > -1)) {
                e.next = 33;
                break
              }
              if (!h) {
                e.next = 22;
                break
              }
              return (m = this.selectComponent("#wxModal")) && m.show({
                type: "A",
                title: "温馨提示",
                content: "帐号需完成本人实名认证才可享受会员优惠",
                button: [{
                  text: "立即认证",
                  style: "font-weight:bold;",
                  fn: function() {
                    f && f.showAirMemberAuthoList()
                  }
                }]
              }), this.pushFFFailEventBook2({
                errorCode: "未实名认证",
                errorMessage: "帐号需完成本人实名认证才可享受会员优惠"
              }), e.abrupt("return", !1);
            case 22:
              if (7 != (s || {}).MakeOrderPassengerType && 7 != (n || {}).orderPassengerLimit) {
                e.next = 31;
                break
              }
              if (C = (n || {}).authoedMember || {}, !(-1 == r.findIndex((function(e) {
                  return e.certNo == C.certNo
                })) && r.length && C && C.certNo)) {
                e.next = 31;
                break
              }
              return b = this.selectComponent("#realNameModal"), {
                trafficType: i,
                refId: c,
                planCode: u
              }, b && b.show({
                type: "A",
                title: "温馨提示",
                isSlot: !0,
                contentStyle: "",
                button: [{
                  text: "去添加",
                  style: "color:#333;",
                  fn: function() {}
                }, {
                  text: "更换产品",
                  style: "color:#06C584;",
                  fn: function() {
                    wx.navigateBack()
                  }
                }]
              }), this.pushFFFailEventBook2({
                errorCode: "未实名认证",
                errorMessage: "已实名，判断实名信息不在乘客列表中"
              }), e.abrupt("return", !1);
            case 31:
              if (!f || !1 !== f.showAuthoPop()) {
                e.next = 33;
                break
              }
              return e.abrupt("return", !1);
            case 33:
              if (k = (n || {}).need3keyAutho, !((n || {}).needAirMd && o && o.length && k)) {
                e.next = 44;
                break
              }
              if (r.filter((function(e) {
                  return o.find((function(t) {
                    return t.certNo == e.certNo
                  }))
                })).length) {
                e.next = 44;
                break
              }
              return v = this.get3keyEventData(), ne.pushEvent("hxwx-new-txy-hszc-sysxdlj-show", v), (x = this.selectComponent("#wx3keyBanModal")) && x.show({
                type: "A",
                title: "温馨提示",
                isSlot: !0,
                contentStyle: "",
                button: [{
                  text: "去添加",
                  style: "color:#333;",
                  fn: function() {
                    var e = w.get3keyEventData();
                    ne.pushEvent("hxwx-new-txy-hszc-sysxdlj-qtj-click", e)
                  }
                }, {
                  text: "更换产品",
                  style: "color:#06C584;",
                  fn: function() {
                    var e = w.get3keyEventData();
                    ne.pushEvent("hxwx-new-txy-hszc-sysxdlj-ghcp-click", e), wx.navigateBack()
                  }
                }]
              }), this.pushFFFailEventBook2({
                errorCode: "三要素认证",
                errorMessage: "三要素认证不通过"
              }), e.abrupt("return");
            case 44:
              if ("FF" != i) {
                e.next = 52;
                break
              }
              return e.next = 47, (0, j.queryDishonestyList)(r);
            case 47:
              if (!(S = e.sent) || !S.length) {
                e.next = 52;
                break
              }
              return P = S.map((function(e) {
                return e.name
              })).join("、"), wx.showModal({
                title: "温馨提示",
                content: P + "乘客被中国国家司法机关采取限制高消费措施、或被列为失信被执行人，暂时无法预订机票。如需帮助，建议至中国执行信息公开网进行查询，并联络相应司法机关协助解决。",
                showCancel: !1,
                confirmText: "知道了",
                confirmColor: "#06c584"
              }), e.abrupt("return");
            case 52:
              if (!["TT", "TTT"].includes(i)) {
                e.next = 61;
                break
              }
              if (!(D = this.selectComponent("#passenger"))) {
                e.next = 61;
                break
              }
              if (!D.handleNoFitAdults(r)) {
                e.next = 61;
                break
              }
              return "未满14周岁的儿童应当随同18周岁以上成年人旅客旅行，请添加成人旅客", (I = this.selectComponent("#wxModal")) && I.show({
                type: "A",
                title: "温馨提示",
                content: "未满14周岁的儿童应当随同18周岁以上成年人旅客旅行，请添加成人旅客",
                button: [{
                  text: "我知道了",
                  style: "font-weight:bold;"
                }]
              }), e.abrupt("return", !1);
            case 61:
              if (!["TT", "TTT"].includes(i) || 1 != d) {
                e.next = 64;
                break
              }
              return f && f.submitAddPassenger(!0), e.abrupt("return", !1);
            case 64:
              return e.abrupt("return", !0);
            case 65:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.showAdMember3keyPop = function(e) {
        var t = this.selectComponent("#passenger");
        t && t.showAdMember3keyPop(e)
      }, I.showRegisterFailModal = function(e) {
        var t = this.data;
        (t.transferType, t.airMidendConfig, (e || {}).data || {}).values, wx.showModal({
          title: "温馨提示",
          content: "抱歉，航司会员注册失败，您可以稍后重试，或重新选择其他资源方案预定",
          confirmText: "稍后重试",
          cancelText: "重新预定",
          confirmColor: "#06C584",
          cancelColor: "#333333",
          success: function(e) {
            e.cancel && wx.navigateBack()
          }
        })
      }, I.batchRegisterSuccessHandle = function(e) {
        var t = this.data;
        (t.transferType, t.airMidendConfig, (e || {}).data || {}).values
      }, I.batchRegisterFailHandle = function(e, t, a) {
        var n = this.data,
          i = (n.transferType, n.airMidendConfig, (t || {}).data || {}).values || [];
        if (i.length) {
          var r = i.findIndex((function(e) {
              return "9C" == e.airCode && 0 == e.registSuccess
            })),
            s = this.selectComponent("#passenger");
          if (-1 != r) {
            var o = e.find((function(e) {
              return "9C" == e.airCode
            })) || {};
            this.showAdMember3keyPop({
              name: o.cnLastName + o.cnFirstName,
              certNo: o.idNo,
              phone: o.mobile,
              type: a
            })
          } else i.find((function(e) {
            return "80024" === e.errorCode
          })) ? this.selectComponent("#filghtMemberRiskyTip").handleMaskPop(1) : i.find((function(e) {
            return "80023" === e.errorCode
          })) ? s.showVerifyBanTip() : this.showRegisterFailModal()
        } else this.showRegisterFailModal()
      }, I.airMemeberRegisterNow = function(e) {
        var t = this,
          a = e.detail.memeber,
          n = this.data.synRegisterMembers;
        n = n || [];
        for (var i = (a = a || {}).type, r = 0; r < n.length; r++) n[r].cnLastName = a.cnLastName, n[r].cnFirstName = a.cnFirstName, n[r].idNo = a.idNo, n[r].idType = 1, n[r].mobile = a.mobile, n[r].birthday = a.birthday;
        this.setData({
          synRegisterMembers: n
        }, (function() {
          1 == i ? t.execBookOrder() : t.handleNextStep()
        }))
      }, I.airMemeberVerifyNow = function(e) {
        var t = this,
          a = e.detail.memeber,
          n = void 0 === a ? {} : a,
          i = {
            airCode: (this.data.airMidendConfig || {}).airCode || "",
            passenger: n
          };
        (0, T.verifyTrielements)(i).then((function(e) {
          if (200 === e.code && e.data && e.data.success)(0, p.toast)("实名认证成功"), t.setData({
            verify3KeySuccess: !0,
            trielementsPassengers: [n]
          }), t.selectComponent("#passenger").hideVerifyPop();
          else {
            t.setData({
              verify3KeySuccess: !1
            });
            var a = e.data && e.data.errorCode || "0",
              i = e.data && e.data.errorMessage || "实名认证失败，请24小时后再试";
            if ("150004" === a) {
              t.selectComponent("#passenger").hideVerifyPop();
              var r = t.selectComponent("#wxModal");
              r && r.show({
                type: "A",
                title: "温馨提示",
                content: "实名认证失败，请24小时后再试。您可以更换无需实名认证的产品预订",
                contentStyle: "",
                button: [{
                  text: "更换产品",
                  style: "color:#06C584;",
                  fn: function() {
                    wx.navigateBack()
                  }
                }]
              })
            } else(0, p.toast)(i)
          }
        }))
      }, I.getConfigTwoWordVerfiy = r(e().mark((function t() {
        var a, n, i, r, s, o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = {
                key: "configTwoWordVerfiy"
              }, e.next = 3, (0, f.getCommonConfig)(a);
            case 3:
              n = e.sent, i = ne.shortObj(n, "data.configTwoWordVerfiy", {
                TB: !1,
                TF: !1,
                FF: !1
              }), r = i.TB, s = i.TF, o = i.FF, c = [], r && (c = [].concat(c, ["BT", "TB"])), s && (c = [].concat(c, ["TF", "FT"])), o && c.push("FF"), C.default.set("twoWordVerfiyType", c), this.setData({
                twoWordVerfiyType: c
              });
            case 11:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.getConfigOnOnLoad = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return n = ["canjunTypeConfig"], a && n.push("Book2_SameTrain_Duomai_Config"), e.next = 4, (0, f.getCommonConfig)({
                  key: n
                });
              case 4:
                i = e.sent, r = ne.shortObj(i, "data.canjunTypeConfig", !1), s = ne.shortObj(i, "data.Book2_SameTrain_Duomai_Config", {}), this.setData({
                  canjunTypeConfig: r,
                  book2SameTrainDuomaiConfig: s
                });
              case 8:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.setMileData = function(e) {
        var t = e.detail.mileRules;
        this.setData({
          milePrice: t.milePrice,
          mileRules: t
        }), this.setPriceDetail()
      }, I.updateFFRealNameStatus = function() {
        var e = this,
          t = this.data,
          a = t.transferType,
          n = t.airMidendConfig,
          i = this.selectComponent("#passenger"),
          r = i && i.data.showFFPassenger;
        "FF" == a && n && n.preNeedAutho && !1 === n.needAutho && r && (0, T.queryRealName)({}).then((function(t) {
          var a = (t || {}).data || {},
            n = a.success,
            i = a.data;
          e.data.airMidendConfig && e.setData({
            "airMidendConfig.needAutho": !1 === n,
            "airMidendConfig.authoStatus": n,
            "airMidendConfig.authoedMember": i
          })
        }))
      }, I.handleCouponMilesSwitch = function() {
        var e = this;
        this.data.transferType.indexOf("T") > -1 && (0, T.getConfiguration)({
          keys: ["isCloseCouponMilesSwtich"]
        }).then((function(t) {
          console.log("res", t);
          var a = ne.shortObj(t, "data.iTrainConfig.isCloseCouponMilesSwtich.isCloseCoupon", !1),
            n = ne.shortObj(t, "data.iTrainConfig.isCloseCouponMilesSwtich.isCloseMiles", !1);
          e.setData({
            isCloseCoupon: a,
            isCloseMiles: n
          })
        }))
      }, I.handleSwitch = function() {
        var e = this;
        return ["IT", "TI"].indexOf(this.data.transferType) > -1 ? void this.setData({
          flightCouponStatus: !0
        }) : void(0, f.getUnionConfig)({
          keys: ["flightCouponStatus"]
        }).then((function(t) {
          e.setData({
            flightCouponStatus: ne.shortObj(t, "data.iTrainSwitch.flightCouponStatus", !1)
          })
        }))
      }, I.getAirMemberLock = r(e().mark((function t() {
        var a, n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, this.getAirMemberTag();
            case 2:
              if (a = e.sent, n = ["FT", "TF", "FF"].includes(this.data.trafficType), !a.length) {
                e.next = 8;
                break
              }
              return this.setData({
                need3keyAutho: !1,
                needAirMd: !1
              }), this.selectComponent("#passenger").initFFSource(!0), e.abrupt("return");
            case 8:
              return e.next = 10, this.queryTrielements();
            case 10:
              e.sent || a.length || !n || this.trielementsCheck(), this.selectComponent("#passenger").initFFSource(!0);
            case 13:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.queryTrielements = r(e().mark((function t() {
        var a, n, i, s, o = this;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, new Promise((function(e) {
                return ne.getUserInfo(e)
              }));
            case 2:
              if ((a = t.sent) && a.memberId) {
                t.next = 10;
                break
              }
              return n = this.selectComponent("#wxModal"), i = this.get3keyEventData(), this.setData({
                need3keyAutho: !1,
                needAirMd: !1
              }), ne.pushEvent("hxwx-new-txy-hszc-sysmb-show", i), n && n.show({
                type: "A",
                title: "温馨提示",
                content: "抱歉，该航司会员价产品仅限同程老会员预订，请选择其他机票预订",
                contentStyle: "",
                button: [{
                  text: "更换产品",
                  style: "color: #06C584;",
                  fn: function() {
                    var t = r(e().mark((function t() {
                      var a;
                      return e().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            a = o.get3keyEventData(), ne.pushEvent("hxwx-new-txy-hszc-sysmb-ghcp-click", a), wx.navigateBack();
                          case 3:
                          case "end":
                            return e.stop()
                        }
                      }), t, o)
                    })));
                    return function() {
                      return t.apply(this, arguments)
                    }
                  }()
                }]
              }), t.abrupt("return", !0);
            case 10:
              return s = {
                traceId: this.data.planInfo.itemId
              }, t.abrupt("return", (0, T.queryTrielements)(s).then((function(e) {
                if (200 === e.code && e.data && e.data.success && e.data.data) {
                  var t = ne.shortObj(e, "data.data", []);
                  return o.setData({
                    trielementsPassengers: t.length ? t : null
                  }), t
                }
                return null
              })).catch((function(e) {
                return null
              })));
            case 12:
            case "end":
              return t.stop()
          }
        }), t, this)
      }))), I.getAirMemberTag = r(e().mark((function t() {
        var a, n, i, r, s = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return this.data.trafficType, a = this.data.planInfo.trafficInfos, n = (a || []).filter((function(e) {
                return "F" == e.routeType
              })) || [], i = (i = n.map((function(e) {
                return e.airlineCode
              }))).join(";"), r = {
                traceId: this.data.planInfo.itemId,
                tagTypes: [1],
                airline: i
              }, e.abrupt("return", (0, T.queryMemberTagFacade)(r).then((function(e) {
                if (200 === e.code && e.data && e.data.values) {
                  var t = ne.shortObj(e, "data.values", []);
                  return s.setData({
                    filghtMemberTags: t
                  }), t
                }
                return []
              })).catch((function(e) {
                return []
              })));
            case 7:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.queryRiskdecider = r(e().mark((function t() {
        var a, n, i = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = this.data.planInfo.itemId, n = {
                traceId: a,
                scenes: [{
                  sceneKey: "HO_RC",
                  ext: {
                    unionId: ne.getStorage("tongcheng.unionid") || "",
                    openId: ne.getStorage("tongcheng.openid") || "",
                    memberId: ne.getStorage("tongcheng.memberid") || "",
                    channel: "502"
                  }
                }],
                commonExt: {}
              }, e.abrupt("return", (0, T.queryRiskdecider)(n).then((function(e) {
                if (200 === e.code && e.data && e.data.details) {
                  var t = ne.shortObj(e, "data.details.0.isRisky", 0);
                  return i.setData({
                    isFilghtMemberRisky: t
                  }), t
                }
              })).catch((function() {
                return !1
              })));
            case 3:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.realnameSucceed = function(e) {
        var t, a = (e.detail || {}).passenger;
        t = Array.isArray(a) ? a : [a], this.setData({
          trielementsPassengers: t
        })
      }, I.get3keyEventData = function(e) {
        var t = this.data,
          a = t.transferType,
          n = t.airMidendConfig,
          i = t.routes,
          r = t.airlinesCode;
        !r && Array.isArray(i) && (r = (i.filter((function(e) {
          return "F" == e.routeType
        })) || []).map((function(e) {
          return e.airlineCode
        })).join(";"), this.setData({
          airlinesCode: r
        }));
        return {
          trafficType: a,
          registerAll: (n || {}).registerAll,
          requestID: this.options && this.options.kktraceid || "",
          airCode: r
        }
      }, I.filterTCPassengersList = function(e) {
        if ("FF" !== this.data.transferType) {
          var t = e || ne.getStorage("train.selectPassengerListNew_TC"),
            a = [];
          if (t && Array.isArray(t) && t.length) return t.forEach((function(e, t) {
            var n = e.cardNo,
              i = void 0 === n ? "" : n,
              r = e.name,
              s = void 0 === r ? "" : r,
              o = e.cardType,
              c = void 0 === o ? 0 : o,
              u = e.Lid,
              d = void 0 === u ? "0" : u;
            if (i && s && (c || 0 === c)) {
              var l = i.indexOf("*") > -1,
                h = a.find((function(e) {
                  if (!l && e.cardNo && e.cardNo.indexOf("*") < 0) return i.toUpperCase() == e.cardNo.toUpperCase();
                  var t = e.cardType == c && e.name === s,
                    a = !1;
                  return !!t && (a = (0, p.compareWithAsterisk)(e.cardNo, i, !0), t && a)
                }));
              if (h) {
                var f = h.Lid;
                if ((0, S.subtract)(d, f) > 0) {
                  var g = a.findIndex((function(e) {
                    return h === e
                  }));
                  a[g] = e
                }
              } else e.cardNo && (e.cardNo = e.cardNo.toUpperCase()), a.push(e)
            }
          })), e ? a : void ne.setStorage("train.selectPassengerListNew_TC", a)
        }
      }, I.getRecommandShelf = r(e().mark((function t() {
        var a, n, i, r, s, o, c, d, l, h, p, g, T, m, C, y, b, k, v, x, S, P, D, I, w;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = this.data, n = a.passengers, a.bookType, i = a.transferType, a.is12306Split, r = a.allAddValue, a.loginInfo, s = a.tempInfos, o = a.kktotalPrice, c = a.discountReducePrice, d = a.clickedPriceDetail, l = a.flightCoupon, "FF" === i) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              return h = n.map((function(e) {
                return {
                  passengerType: e.buyType || e.pType,
                  birthday: e.birthday,
                  idType: e.cardType,
                  idCard: e.cardNo
                }
              })), p = ["HX-WECHAT-CX-HX-DDTX-W16"], g = [52], T = 0, m = (this.data.routes || []).map((function(e) {
                var t = (s || []).find((function(t) {
                    return t.routeNo === e.stageNo
                  })) || {},
                  a = ((e.seating || {}).baggageInfos || []).find((function(e) {
                    return 0 === e.passengerType && "1" === e.hasCheckBaggage
                  })),
                  n = t.cabin || {};
                T += Number(n.airOilTax || 0) + Number(n.airPortTax || 0);
                var i = {};
                return a && a.baggage && (i.freeBaggageWeight = a.baggage), {
                  segmentExt: JSON.stringify(i),
                  arrAirport: e.toStation,
                  arrCityCode: e.toCityCode,
                  arrTerminal: e.toAirportTerminal,
                  depAirport: e.fromStation,
                  depCityCode: e.fromCityCode,
                  depTerminal: e.fromAirportTerminal,
                  supplierId: t.cabin && t.cabin.supplierId ? t.cabin.supplierId : "",
                  segmentIndex: e.stageNo,
                  segmentType: 1,
                  depAirportCode: e.fromStationCode || e.fromStation,
                  depTime: e.fromDateTime,
                  arrAirportCode: e.toStationCode || e.toStation,
                  arrTime: e.toDateTime,
                  carrier: e.airlineCode,
                  marketingFlightNo: e.trafficNo,
                  cabin: e.seating && e.seating.cabinCode ? e.seating.cabinCode : "",
                  cabinGrade: e.seating && e.seating.cabinClass ? String(e.seating.cabinClass) : "",
                  flightTempNo: t.serialNo
                }
              })), e.next = 10, new Promise((function(e) {
                return ne.getUserInfo(e)
              }));
            case 10:
              return C = e.sent, y = r && r.map((function(e) {
                var t = e.extendInfo && e.extendInfo.subSkuInfos || "";
                return {
                  categoryType: e.categoryType,
                  checkedSkuList: [{
                    spuCode: e.spuCode || "",
                    sellPrice: e.salePrice || 0,
                    skuCode: e.skuCode || "",
                    subSkuInfos: t ? JSON.stringify(t) : ""
                  }]
                }
              })), b = (s || []).reduce((function(e, t) {
                return t.cabin && t.cabin.clientManPrice ? e += t.cabin.clientManPrice : e
              }), 0), k = {
                reqSource: 3,
                channel: 852,
                businessScope: 70,
                userInfo: {
                  deviceId: "",
                  memberId: "",
                  openId: C.openId || "",
                  wxUnionId: C.unionId || ""
                },
                passengers: h,
                tripSegments: m,
                checkedProducts: y,
                price: b,
                tax: T,
                paramExt: JSON.stringify({
                  insRichText: "FF" === i,
                  routeType: this.data.trueUnionFlightFlag ? 5 : 4,
                  customerRealPrice: o,
                  preferentialPrice: c,
                  clickedPriceDetail: d,
                  couponAppliedAmount: (l || {}).price || 0
                })
              }, this.book1_5 && "B" == this.book1_5.huixingSceneChange ? (k.scene = g, k.businessTag = 1) : k.shelfCodes = p, e.next = 17, (0, f.getFlightShelfInfo)(k);
            case 17:
              if (e.t0 = e.sent, e.t0) {
                e.next = 20;
                break
              }
              e.t0 = {};
            case 20:
              if (v = e.t0, x = v.data || {}, S = x.shelfDetails || [], P = x.uuid || "", D = ne.shortObj(S, "0.shelfCode", ""), I = ne.shortObj(S, "0.productCategories.0", null)) {
                e.next = 28;
                break
              }
              return e.abrupt("return", this.setData({
                recommandShelf: null
              }));
            case 28:
              w = this.parseShelfData(u({}, I, {
                shelfCode: D
              })), this.setData({
                recommandShelf: w,
                shelfDetailsUuid: P
              });
            case 30:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.handleRecommand = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, this.preCheck();
              case 2:
                if (e.sent) {
                  e.next = 5;
                  break
                }
                return e.abrupt("return");
              case 5:
                if (this.checkBookOrderData(this.handleRecommand)) {
                  e.next = 7;
                  break
                }
                return e.abrupt("return");
              case 7:
                if (-1 != ["D", "E", "F"].indexOf(this.data.ffbook2OrderAB)) {
                  e.next = 10;
                  break
                }
                return this.handleSubmit({}), e.abrupt("return");
              case 10:
                return e.next = 12, this.getRecommandShelf();
              case 12:
                if (n = this.data.recommandShelf) {
                  e.next = 16;
                  break
                }
                return this.handleSubmit({}), e.abrupt("return");
              case 16:
                i = {
                  shelfInfo: n,
                  visible: !0
                }, this.setData({
                  recommandPopMask: i
                }), "newhxkk-book2pop-show", this.newhxkkTrack = this.handleNewhxkkTrack(), r = {
                  popIncrements: JSON.stringify({
                    skuCode: n.skuCode,
                    spuCode: n.spuCode,
                    categoryType: n.categoryType,
                    salePrice: n.salePrice,
                    shelfcode: n.shelfCode
                  }),
                  provisionalorder: this.data.tempSerialId,
                  ticketPrice: this.data.planInfo.totalPrice,
                  couponAppliedAmount: (this.data.flightCoupon || {}).price || 0,
                  uuid: this.data.shelfDetailsUuid,
                  passengers: this.data.passengers.length
                }, Object.assign(r, this.newhxkkTrack || {}), ne.pushEvent("newhxkk-book2pop-show", r);
              case 23:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.handleNewhxkkTrack = function() {
        try {
          var e = this.__shelfBook2Uuid,
            t = this.__shelfBook2TraceId,
            a = this.data,
            n = a.routes,
            i = a.tempInfos,
            r = a.kktotalPrice,
            s = a.discountReducePrice,
            o = {};
          if (n && n.length && i.length) {
            var c = n[0].seating || {},
              u = (n[1] || {}).seating || {},
              d = n[0] && (0, v.handleNewShelfTripEventData)(n[0], c) || {},
              l = n[1] && (0, v.handleNewShelfTripEventData)(n[1], u) || {},
              h = n.map((function(e) {
                return "F" === e.routeType
              })),
              f = function(e) {
                return {
                  airOilTax: e.airOilTax,
                  airPortTax: e.airPortTax,
                  clientManPrice: e.clientManPrice
                }
              };
            if (2 === h.length && 2 === i.length) Object.assign(d, f(i[0].cabin)), Object.assign(l, f(i[1].cabin));
            else if (h.length && i.length) {
              var p = n.findIndex((function(e) {
                return "F" === e.routeType
              }));
              Object.assign(p ? l : d, f(i[0].cabin))
            }
            o = {
              tripSegments: [d, l],
              requestId: e,
              traceId: t,
              customerRealPrice: r,
              preferentialPrice: s
            }
          }
          return o
        } catch (e) {}
      }, I.handleChooseRecommandIncrease = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                n = this.data.allAddValue, (r = (i = void 0 === n ? [] : n).findIndex((function(e) {
                  if ("9007" == a.categoryType) {
                    var t = e.shelfCode === a.shelfCode && e.skuCode === a.skuCode && e.productName === a.productName && e.salePrice === a.salePrice;
                    return a.checked && (e.passengerQuantities = a.passengerQuantities), t
                  }
                  var n = e.shelfCode === a.shelfCode && e.skuCode === a.skuCode;
                  return e.segmentKeys ? n && e.segmentKeys[0].segmentIndex == a.segmentKeys[0].segmentIndex : n
                }))) > -1 ? a.checked ? i[r] = a : i.splice(r, 1) : 0 > r && a.checked && i.push(a), this.setData({
                  allAddValue: i
                }, (function() {
                  s.setPriceDetail()
                }));
              case 4:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.handleCancelShelf = function() {
        this.setData({
          recommandPopMask: {
            visible: !1
          }
        });
        var e = this.data.recommandShelf;
        e.checked = !1, "9011" === e.categoryType ? this.handleChoosedInsurance(e, !0) : this.handleChooseRecommandIncrease(e);
        var t = {
          scene: 0,
          provisionalorder: this.data.tempSerialId,
          ticketPrice: this.data.planInfo.totalPrice,
          popIncrements: JSON.stringify({
            skuCode: e.skuCode,
            spuCode: e.spuCode,
            categoryType: e.categoryType,
            salePrice: e.salePrice,
            shelfcode: e.shelfCode
          }),
          passengers: this.data.passengers.length,
          couponAppliedAmount: (this.data.flightCoupon || {}).price || 0,
          uuid: this.data.shelfDetailsUuid
        };
        Object.assign(t, this.newhxkkTrack || {}), ne.pushEvent("newhxkk-book2pop-click", t), this.handleSubmit({})
      }, I.handleSubmitShelf = function() {
        this.setData({
          recommandPopMask: {
            visible: !1
          }
        });
        var e = this.data.recommandShelf;
        e.checked = !0, "9011" === e.categoryType ? this.handleChoosedInsurance(e, !0) : this.handleChooseRecommandIncrease(e);
        var t = {
          scene: 1,
          provisionalorder: this.data.tempSerialId,
          popIncrements: JSON.stringify({
            skuCode: e.skuCode,
            spuCode: e.spuCode,
            categoryType: e.categoryType,
            salePrice: e.salePrice,
            shelfcode: e.shelfCode
          })
        };
        Object.assign(t, this.newhxkkTrack || {}), ne.pushEvent("newhxkk-book2pop-click", t), this.handleSubmit({})
      }, I.setTempVale = function(e) {
        this._isFromPassengerList = !0, e && e.detail && e.detail.isBackLogin && (this._isFromBackLogin = !0, this.selectedPassengerCache = this.data.passengers || ne.getStorage("train.selectPassengerListNew_TC") || [])
      }, I.getLaosStations = r(e().mark((function t() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, new Promise((function(e) {
                return h.default.getLAOSTrainStations(e)
              }));
            case 2:
              a = e.sent, this.setData({
                laosStations: a
              });
            case 4:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.checkCrossBorderStation = function() {
        var t = r(e().mark((function t(a, n, i) {
          var r, s, o, c, u, d, l, h, p;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if ((r = a && a.trafficInfos || []) && r.length) {
                  e.next = 3;
                  break
                }
                return e.abrupt("return");
              case 3:
                if (s = void 0, o = void 0, c = !1, "12306split" !== i) {
                  e.next = 11;
                  break
                }
                1 === n && (s = r[0].fromStation, o = r[0].toStation, c = r[0].internationalTraffic), 2 === n && (s = r[1].fromStation, o = r[1].toStation, c = r[1].internationalTraffic), e.next = 17;
                break;
              case 11:
                if ((u = r.filter((function(e) {
                    return "T" === e.routeType
                  }))) && u.length) {
                  e.next = 14;
                  break
                }
                return e.abrupt("return");
              case 14:
                s = u[0].fromStation, o = u[u.length - 1].toStation, c = u.some((function(e) {
                  return e.internationalTraffic
                }));
              case 17:
                return d = {
                  fromStation: s,
                  toStation: o
                }, e.next = 20, (0, f.checkCrossBorderStation)(d);
              case 20:
                l = e.sent, h = l && l.data || {}, p = h.fromStaionCrossBorder || h.toStationCrossBorder, this.setData({
                  isCrossBorder: p,
                  isLaosTrain: c
                });
              case 24:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, a, n) {
          return t.apply(this, arguments)
        }
      }(), I.onMobileCOdeValidateSuccess = function(e) {
        this.setData({
          ffMobileValid: 2
        }), this.execBookOrder()
      }, I.checkCardIsExpired = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          a = t.find((function(e) {
            return e.hkTraffic
          })),
          n = a || {},
          i = n.fromDateTime,
          r = void 0 === i ? "" : i;
        return !(!a || !r) && e.filter((function(e) {
          var t = e.cardType,
            a = e.certActiveTimeStr,
            n = void 0 === a ? "" : a;
          return !![4, 5, 6, 7].includes(Number(t)) && (!n || "" == n || 0 > ne.calCrossDay(r, n))
        })).length > 0
      }, I.verificationChildPassengers = function() {
        var e = this,
          t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          a = arguments[1],
          n = this.options,
          i = t.filter((function(e) {
            return 2 == e.linkerType
          })),
          r = t.filter((function(e) {
            return 3 == e.linkerType
          })),
          s = this.data,
          o = s.transferType,
          c = s.avgTicketPrice,
          d = s.childBabyCount,
          l = d && d.childrenNum > 0 && !i.length,
          h = d && d.babyNum > 0 && !r.length;
        if ("FF" == o && c > 0 && (l || h)) {
          this.setData({
            showChildTip: l,
            showBabyTip: h
          });
          var f = u({
              trafficType: "FF",
              planCode: n.planCode,
              kktraceid: n.kktraceid,
              refId: n.refId
            }, d),
            p = this.selectComponent("#childTipModal");
          return p && p.show({
            type: "B",
            isSlot: !0,
            scrollStyle: "margin-top: -48rpx",
            button: [{
              text: "返回添加",
              style: "color:#00C777;background:#fff;border:1px solid #00C777;",
              fn: function() {}
            }, {
              text: "继续下单",
              style: "color:#fff;",
              fn: function() {
                e.clickChildTipSureBtn = !0, ne.pushEvent("hxwx-new-txy-ytljtxtk-jxxd-click", f), a()
              }
            }]
          }), !0
        }
      }, I.getHKChuanshuAB = r(e().mark((function t() {
        var a, n, i, r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, f.getSMTConfiguration)("2023_10_08_HK_kuajingchuanshu");
            case 2:
              a = e.sent, n = a && a.data || {}, i = n.iTrainSwitch || {}, r = i["2023_10_08_HK_kuajingchuanshu"], this.setData({
                HKKuajingchuanshuShowAB: r
              });
            case 7:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.validateAddValuePassengerNum = function() {
        var e = this.data.passengers || [],
          t = this.getSelectSeatInfo(),
          a = t.selectedWo;
        return !!(t.chooseEleSeat, t.choosedSeats, t.chooseSameBox, this.validateChooseWoShelfs(a, e)) || (wx.showToast({
          title: "请按照乘客数量选择铺位",
          icon: "none"
        }), !1)
      }, I.getPsgNumToPushEvent = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        if (!Array.isArray(e)) return {};
        var t = {
            passengerNumber: e.length,
            adultNumber: 0,
            studentNumber: 0,
            childrenNumber: 0,
            dis_solNumber: 0
          },
          a = {
            1: "adultNumber",
            2: "childrenNumber",
            3: "studentNumber",
            4: "dis_solNumber",
            0: "adultNumber"
          };
        return e.forEach((function(e) {
          t[a[e.pType] || "0"]++
        })), t
      }, I.initTitle = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.data.transferType,
          t = this.data.routes || [],
          a = this.data.isCombineBook,
          n = this.data.bookType,
          i = this.data.multiFlag && !this.data.isTTAndAllSameTrain || "TTT" == this.data.transferType;
        if (!(t.length && "12306split" !== n && ["TT", "TTT"].includes(this.data.transferType) || this.data.isTTAndAllSameTrain || this.data.isCombineBook)) return ["TT", "TTT"].includes(e) && !this.data.isTTAndAllSameTrain ? i ? "12306split" === n || this.data.is12306Split ? void this.setData({
          navTitle: ""
        }) : void this.setData({
          navTitle: "填写订单"
        }) : a || "12306split" != n ? void this.setData({
          navTitle: "填写订单"
        }) : void this.setData({
          navTitle: ""
        }) : void 0;
        var r = ne.formatDate(t[0].fromDateTime, "M月DD日 周w出发");
        this.setData({
          navTitle: r
        })
      }, I.handlePageBack = function() {
        var e = this;
        this.data.backLoginAlert && this.data.backLoginAlert.visible && this.setData({
          backLoginAlert: {
            visible: !1
          }
        });
        var t = this.selectComponent("#wxModal"),
          a = this.data,
          n = a.routeIndex,
          i = a.splitPopOrder,
          r = a.routes,
          s = this.showRightsStopPop();
        if (s) {
          var o = this.selectComponent("#rightsStopPop");
          o && o.init(s, (function(t, a) {
            t ? e.handleRightsStop(a) : wx.navigateBack({
              delta: 1
            })
          }))
        } else i && t ? ((r || []).map((function(e) {
          return {
            fromStation: e.fromStation,
            fromDateTime: e.fromDateTime,
            fromStationCode: e.fromStationCode,
            refId: e.refId,
            toStation: e.toStation,
            toDateTime: e.toDateTime,
            toStationCode: e.toStationCode
          }
        })), t.show({
          type: "A",
          title: (se[n] || "") + "还未预订，确定要离开吗？",
          content: "当前车票十分抢手，返回后可能无票，建议您继续预订" + (oe[n] || ""),
          button: [{
            showCross: !0,
            text: "确定离开",
            style: "color:#333;",
            fn: function() {
              wx.navigateBack({
                delta: 1
              })
            }
          }, {
            text: "继续预订",
            style: "font-weight:bold;color:#00C777;",
            fn: function() {}
          }]
        })) : wx.navigateBack({
          delta: 1
        })
      }, I.initShowNearCarShelf = function() {
        var e = this.data || {},
          t = e.planInfo,
          a = e.is12306Split,
          n = e.isCombineBook,
          i = e.orderType,
          r = e.isTTAndAllSameTrain,
          s = (t || {}).trafficInfos,
          o = this.options.soleKey,
          c = s.some((function(e) {
            return e.hktrain
          })),
          u = s.filter((function(e) {
            return 4 == e.seating.flag
          }));
        return !(!s[0].sameTrain || u.length || c || o && ("12" == i || t.changeFlag) || !o && a && !n && !r) || void 0
      }, I.trackNewShelfSeat = function(e, t, a) {
        var n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        try {
          var i = this.data.planInfo || {},
            r = i.trafficInfos,
            s = this.data,
            o = s.transferType,
            c = s.trafficType,
            u = s.submitType,
            d = s.is12306Split,
            l = s.routeIndex,
            h = void 0 === l ? 1 : l,
            f = s.splitToMergeFalg,
            p = void 0 !== f && f,
            g = s.isCombineBook,
            T = void 0 !== g && g,
            C = t || [],
            y = this.__shelfBook2Uuid,
            b = this.__shelfBook2TraceId,
            k = {
              TTT: 3,
              TT: 2,
              TF: 5,
              FT: 5,
              TB: 6,
              BT: 6
            },
            x = "T_TT" === c || "TT_T" === c ? 4 : k[o] || null,
            S = C.map((function(e, t) {
              var a = {
                position: e._trackPosition || t + 1,
                skuCode: e.skuCode,
                spuCode: e.spuCode,
                salePrice: e.salePrice,
                categoryType: e.categoryType
              };
              return "HX-WECHAT-CX-HX-CCXQ-P28" === e.shelfCode && (a.checked = e.isCancelChoose ? 1 : 2), a
            }));
          if (r && r.length && S.length) {
            var P = r[0].seating || {},
              D = (r[1] || {}).seating || {},
              I = (r[2] || {}).seating || {},
              w = d && !p && !T && h - 1 >= 0 ? [r[h - 1]] : r,
              A = {
                0: P,
                1: D,
                2: I
              },
              F = w.map((function(e, t) {
                return (0, v.handleNewShelfTripEventData)(e, A[t])
              })),
              N = (0, m.getSegmentType)(r, {
                firstSeat: P,
                secondSeat: D,
                thirdSeat: I
              }),
              _ = {
                tripSegments: F,
                itemList: S,
                requestId: y,
                traceId: b,
                wisdomType: x,
                segmentType: N,
                channelCode: this.options.channelCode || ""
              };
            if ("HX-WECHAT-CX-HX-DDTX-C21" == a && "fast-btn" == u || "HX-WECHAT-CX-HX-DDTX-W22" == a) {
              var B = this.getShelfAll() || [];
              if (_.checkedProductList = B.map((function(e) {
                  return {
                    skucode: e.skuCode,
                    spucode: e.spuCode,
                    categoryType: e.categoryType,
                    shelfcode: e.shelfCode
                  }
                })), "click" == e && t.length) {
                var X = t.map((function(e) {
                  return {
                    skucode: e.skuCode,
                    spucode: e.spuCode,
                    categoryType: e.categoryType,
                    shelfcode: e.shelfCode
                  }
                }));
                _.checkedProductList = X.concat(_.checkedProductList)
              }
              this.ThreeTShelfNewEvent = _
            }
            if ("order-submit" === e && "HX-WECHAT-CX-HX-DDTX-P23" === a) {
              var M = this.getShelfAll() || [];
              _.itemList = void 0, _.checkedProductList = M.map((function(e) {
                return {
                  skucode: e.skuCode,
                  spucode: e.spuCode,
                  categoryType: e.categoryType,
                  shelfcode: e.shelfCode
                }
              }))
            }
            var E = "wx-wisdom-" + ("detail-click" === e || "order-submit" === e ? "" : "product-") + e;
            ne.pushEvent(n || E, _, a, "wisdomOrderFormPage")
          }
        } catch (e) {}
      }, I.pushShelfEvent = function(e) {
        var t = (e || {}).detail || {},
          a = t.shelfInfo,
          n = t.type,
          i = void 0 === n ? "click" : n;
        a && a.length && this.trackNewShelfSeat(i, a, a[0].shelfCode)
      }, I.resetRealName = function() {
        this.setData({
          "airMidendConfig.needAutho": !1
        }), this.setRealNameInfo("", !0);
        var e = this.selectComponent("#passenger");
        e && e.closeAirMemberAuthoPop()
      }, I.listenRealName = function(e) {
        var t = this,
          a = this.data.transferType;
        ! function(e) {
          if (e) {
            var n = e.referrerInfo && e.referrerInfo.extraData && e.referrerInfo.extraData.auth_code || "";
            if (t.ff_authCode != n && n) {
              t.ff_authCode = n;
              var i = t.data.authoMember || {},
                r = {
                  unionId: k.default.unionId,
                  idNumber: i.certNo,
                  name: i.name,
                  mobile: i.mobile,
                  authCode: n,
                  sectoken: re.globalData.TCsectoken || ""
                };
              (0, T.wxVerifyWithMobile)(r).then((function(e) {
                var n = ((e || {}).data || {}).data || {},
                  i = n.isVerify,
                  r = n.errorCode;
                if (t.isBook2PageShow && ["TF", "FT", "FF"].indexOf(a) > -1)
                  if (i) t.resetRealName(), ne.showToast("认证成功"), t.hasVerified = !0;
                  else {
                    var s = "认证失败，请稍后重试";
                    ["10001", "10003", "10005", "10008", "20022"].indexOf(r) > -1 && (s = {
                      10001: "认证失败，请选择本人身份信息进行认证！",
                      10003: "认证失败，请选择本人身份信息进行认证！",
                      10005: "认证失败，证件已经实名其他会员",
                      10008: "正在实名认证，不要重复提交",
                      20022: "认证失败，请确认证件号与姓名是否正确"
                    } [r]), ne.showToast(s)
                  }
              }))
            }
          }
        }(e)
      }, I.handleDoubleBtn = function(e) {
        var t = "HX-WECHAT-CX-HX-DDTX-C21",
          a = e && e[t];
        a && a.length && (this.data.doubleBtn3AB || this.data.doubleBtn4AB) && (a = a.map((function(e) {
          var a = e.products || [];
          if ((a || []).length) {
            var n, i = a[0] || {},
              r = (i.extendInfo || {}).configTextList,
              s = (r || {}).salePointSummary;
            n = Array.isArray(s) ? s.map((function(e) {
              return e.text
            })) : s && s.split("<br/>");
            var o = u({}, i, {
              products: a,
              shelfCode: t,
              salePointSummaryArr: n,
              categoryName: e.categoryName,
              configTextList: r || {}
            });
            return o.configTextList.priceText = "¥" + i.salePrice + "/" + i.unit, o
          }
        })), this.trackNewShelfSeat("show", a[0].products, a[0].shelfCode), this.setData({
          btnServiceData: a[0]
        }))
      }, I.agreementSubmit = function(e) {
        this.handleSubmit()
      }, I.getPsgType = function(e, t, a) {
        var n = "",
          i = (0, p.getAgeNumberNew)(e.birthday, a[0].fromDateTime),
          r = this.data.transferType;
        if (["TF", "FT", "TI", "IT"].includes(r) && i >= 2 && 12 > i) n = 2;
        else if (["TF", "FT", "TI", "IT"].includes(r) && i >= 12) n = 1;
        else if ("FF" == r && e.tags && (e.tags.indexOf(0) > -1 || e.tags.indexOf("0") > -1)) n = "student";
        else if (2 == e.buyType) {
          var s = new Date(e.birthday.replace(/-/g, "/")),
            o = s.getFullYear(),
            c = s.getMonth(),
            u = s.getDate();
          n = new Date(o + 2 + "/" + (c + 1) + "/" + u).getTime() > Date.now() ? "baby" : e.buyType
        } else n = "FF" == r && 3 == e.buyType ? "baby" : e.buyType;
        return this.getPsgItem(n, t)
      }, I.getPsgItem = function(e) {
        var t = this,
          a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          n = 0;
        return a.forEach((function(a) {
          var i = a.cabin,
            r = ["TI", "IT"].includes(t.data.transferType);
          1 == e ? n += i.clientManPrice + (r && i.airTaxPirce || 0) : 2 == e ? n += i.clientChildPrice + (r && i.chdAirTaxPirce || 0) : "baby" == e ? n += i.clientBabyPrice + (r && i.infAirTaxPirce || 0) : "student" == e && (n += i.clientManPrice - i.mra)
        })), n
      }, I.ffConflictContinueBook = function(e) {
        (e.detail || {}).failCode, this.setData({
          skipRepeat: 1
        }), this.execBookOrder(!1, {
          conflictFlag: !0
        })
      }, I.getPredictPriceConf = r(e().mark((function t() {
        var a, n, i, r, s, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, f.getUnionConfig)({
                keys: ["20251010_HX_ChildrensPrice_V2"],
                raw: !0
              });
            case 2:
              return a = e.sent, n = "A" === ne.shortObj(a, "data.iTrainSwitch.20251010_HX_ChildrensPrice_V2", "Z"), i = n ? "hxPredictPriceTypeV2" : "hxPredictPriceType", e.next = 7, (0, f.getCommonConfig)({
                key: [i, "tt_normalizePrice_switch"]
              });
            case 7:
              r = e.sent, s = ne.shortObj(r, "data." + i, []), o = ne.shortObj(r, "data.tt_normalizePrice_switch"), this.setData({
                hxPredictPriceType: s
              }), getApp().globalData.hx_commonConfig_cache_hxPredictPriceType = s, getApp().globalData.hx_commonConfig_cache_ttNormalizePriceSwitch = o;
            case 13:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.getMaxDiscountMiles = function() {
        var e = this.selectComponent("#hxMiles");
        return e && e.data.maxDiscountMiles || 0 ? e.data : {}
      }, I.showRightsStopPop = function() {
        var e = this.data,
          t = e.enableCouponCount,
          a = e.useTTMiles,
          n = e.trainCoupon,
          i = e.transferType,
          r = e.multiFlag,
          s = this.getMaxDiscountMiles() || {},
          o = $.format(new Date, "yyyyMMdd"),
          c = ne.getStorage("_showRightsStopPop") == o,
          d = null,
          l = t || [];
        if (!c && (r || "TTTT" == i) && (l && l.length || s.maxDiscountMiles) && !n && !a) {
          l.sort((function(e, t) {
            return t.price - e.price
          }));
          var h = l.filter((function(e) {
            return e.price == (l[0] || {}).price
          })) || [];
          h.sort((function(e, t) {
            return new Date(e.endTime) - new Date(t.endTime)
          })), d = ((h[0] || {}).price || 0) < (s.maxDiscountMiles || 0) ? u({
            _type: "mile"
          }, s) : u({
            _type: "coupon"
          }, h[0]), ne.setStorage("_showRightsStopPop", o)
        }
        return d
      }, I.handleRightsStop = function(e) {
        var t = this.selectComponent("#hxMiles"),
          a = this.selectComponent("#trainCoupon"),
          n = this.selectComponent("#submitOrder");
        "coupon" == e._type ? a && a.setChooseCoupon(e.voucherCode) : t && t.onCheck(), n && n.showDiscountTips()
      }, I.traditionalChinese = r(e().mark((function t() {
        var a, n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, ne.getBffConfig();
            case 2:
              a = e.sent, n = wx.tcUtil.get(a, "TraditionalChineseData", ""), (0, V.setB2GlobalData)("traditionalChineseData", n);
            case 5:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.stripErrorCodeTrackText = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        return String(e).replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim()
      }, I.getErrorCodeTrackValue = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
          a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
          n = e.code || "",
          i = this.stripErrorCodeTrackText(wx.tcUtil.get(e, "TOP_TITLE.text", e.title || "")),
          r = this.stripErrorCodeTrackText(wx.tcUtil.get(e, "TOP_TEXT.text", e.text || wx.tcUtil.get(e, "KEY_TEXT.text", ""))),
          s = [i, r].filter(Boolean).join(" "),
          o = [wx.tcUtil.get(e, "BOTTOM_HIGHLIGHT_BUTTON.text", e._confirmText || ""), wx.tcUtil.get(e, "BOTTOM_NORMAL_BUTTON.text", e._cancelText || "")].filter(Boolean).join("，");
        return "错误码：[" + n + "]；状态:[" + t + "]^弹窗内容:[" + s + "]^弹窗按钮:[" + o + "]^操作:[" + a + "]"
      }, I.errorCodeShow = function() {
        var t = r(e().mark((function t(a) {
          var n;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                n = wx.tcUtil.get(a, "detail", {}), ne.pushEvent("hxwx-new-txy-ckxx-dcbc-show", this.getErrorCodeTrackValue(n, "曝光"));
              case 2:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.buttonHandle = function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c, u, d, l, h, f, g, T, m;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                n = a.detail.type, i = this.data, r = wx.tcUtil.get(a, "detail.errorModel", {}), s = r[n] || {}, o = s.text || "", c = this.selectComponent("#errorCode"), u = s.action || "", d = r.bookResult || {}, ne.pushEvent("hxwx-new-txy-ckxx-dcbc-show", this.getErrorCodeTrackValue(r, "点击", o)), c && c.close(), console.log(d, "bookResultData"), console.log(r, "errorModel"), e.t0 = u, e.next = "price_change_and_create_order" === e.t0 || "skip_passport_pattern_check" === e.t0 ? 15 : "close_popup_no_action" === e.t0 ? 17 : "close_popup_jump_passenger_mod" === e.t0 ? 18 : "jump_home_page" === e.t0 ? 20 : "jump_book1" === e.t0 ? 22 : "jump_book1.5" === e.t0 || "add_child_param_query_book1.5" === e.t0 ? 24 : "jump_order_list" === e.t0 ? 26 : "jump_order_detail" === e.t0 ? 28 : "jump_call_95711_page" === e.t0 ? 31 : "jump_online_customer_page" === e.t0 || "jump_call_Consultant_page" === e.t0 ? 33 : "jump_to_passengerlist" === e.t0 ? 37 : "add_child_param_query_book1" === e.t0 ? 39 : "add_child_and_inf_param_query_book1" === e.t0 ? 40 : "endorse_go_for_certification" === e.t0 ? 42 : 44;
                break;
              case 15:
                return this.ffConflictContinueBook({}), e.abrupt("break", 45);
              case 17:
                return e.abrupt("break", 45);
              case 18:
                return (0, j.scrollAssignArea)("#passenger", i.navTop), e.abrupt("break", 45);
              case 20:
                return (0, j.switchHome)({
                  tab: 1
                }), e.abrupt("break", 45);
              case 22:
                return this.jumpBook1(), e.abrupt("break", 45);
              case 24:
                return (0, j.backToPage)("page/mergeTrain/wisdomtravel/book1_5/book1_5"), e.abrupt("break", 45);
              case 26:
                return wx.reLaunch({
                  url: "/page/home/ordernew/order"
                }), e.abrupt("break", 45);
              case 28:
                return h = (l = d || {}).serialNo, (f = l.productType) && h && (g = "/page/mergeTrain/wisdomtravel/webview/webview?src=" + encodeURIComponent("https://train.17u.cn/smarttravel/wxmp/#/orderdetail?" + ("sid=" + h + "&productType=" + f + "&transferType=FF")), wx.navigateTo({
                  url: g,
                  fail: function() {
                    (0, p.toast)("页面跳转失败")
                  }
                })), e.abrupt("break", 45);
              case 31:
                return wx.makePhoneCall({
                  phoneNumber: "95711"
                }), e.abrupt("break", 45);
              case 33:
                return T = "https://livechat.ly.com/out/chat?ProductId=1&SourceType=16&PageId=1138&OrderId=" + d.serialNo + "&FPage=" + encodeURIComponent(k.default.hxMinPath + "/book2/book2"), m = "/page/home/webview/webview?src=" + encodeURIComponent(T), wx.navigateTo({
                  url: m,
                  fail: function() {
                    (0, p.toast)("页面跳转失败")
                  }
                }), e.abrupt("break", 45);
              case 37:
                return (0, j.jumpPassList)(), e.abrupt("break", 45);
              case 39:
                this.jumpBook1(1);
              case 40:
                return this.jumpBook1(3), e.abrupt("break", 45);
              case 42:
                return this.jumpIdentifyPage(3), e.abrupt("break", 45);
              case 44:
                return e.abrupt("break", 45);
              case 45:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), I.jumpBook1 = function(e) {
        var t = this.data,
          a = t.planInfo,
          n = t.passengers,
          i = 0,
          r = 0,
          s = 0,
          o = this.options,
          c = o.refId,
          u = void 0 === c ? "" : c,
          d = o.refid,
          l = void 0 === d ? "" : d,
          h = o.queryToStation,
          f = void 0 === h ? "" : h,
          p = o.queryFromStation,
          g = void 0 === p ? "" : p;
        n.forEach((function(e) {
          var t = e.linkerType;
          1 == t ? i++ : 2 == t ? r++ : 3 == t && s++
        }));
        var T = a.trafficInfos,
          m = void 0 === T ? [] : T,
          C = m[0] || {},
          y = m[1] || {},
          b = {
            fromcitycode: C.fromCityCode,
            tocitycode: y.toCityCode,
            fromCode: C.fromStationCode || C.fromAirCode,
            toCode: y.toStationCode || y.CityCode,
            fromCity: C.fromStation || g,
            toCity: y.toStation || f,
            dcn: C.fromCity,
            acn: y.toCity,
            date: (C.fromDateTime || "").split(" ")[0],
            RefId: u || l
          };
        if (i && e) {
          if (!(i && 2 * i >= r && i >= s)) {
            var k = (0, j.adjustPassNum)(i, r, s);
            i = k.adultNum, r = k.childNum, s = k.babyNum
          }
          b.pt = r > 0 && s > 0 ? 3 : s > 0 ? 2 : r > 0 ? 1 : 0, b.an = i, b.cn = r, b.baby = s
        }
        var v = "/page/flight/views/book1/book1?" + wx.tcUtil.JsonToQuery(b);
        wx.navigateTo({
          url: v
        })
      }, I.flightVoucherShow = function() {
        var e = this.selectComponent("#coupon");
        e && e.flightVoucherShow({
          from: "priceDetailShow"
        })
      }, I.flightMilesShow = function() {
        var e = this.selectComponent("#coupon");
        e && e.openDeductableSelect({
          from: "priceDetailShow"
        })
      }, I.getFlightMaxVoucher = function(e) {
        this.setData({
          flightVoucherData: e.detail
        })
      }, I.getFlightMaxMiles = function(e) {
        this.setData({
          flightMilesData: e.detail
        })
      }, I.toggleChecked = function(e) {
        var t = this.selectComponent("#coupon");
        t && e.detail && e.detail.data && t.toggleChecked({
          currentTarget: {
            dataset: u({}, e.detail.data, {
              from: "priceDetailShow"
            })
          }
        })
      }, I.priceDetailShow = function() {
        this.data.clickedPriceDetail || this.setData({
          clickedPriceDetail: 1
        });
        var e = this.selectComponent("#coupon");
        e && e.priceDetailShow()
      }, I.scrollToCoupon = function() {
        var e = wx.createSelectorQuery();
        e.select("#coupon").boundingClientRect(), e.selectViewport().scrollOffset(), e.exec((function(e) {
          var t = e[0],
            a = e[1];
          if (t) {
            var n = 200 * wx.getSystemInfoSync().windowWidth / 750;
            wx.pageScrollTo({
              scrollTop: t.top + a.scrollTop - n,
              duration: 300
            })
          }
        }))
      }, I.showV3Explain = function(e) {
        var t = e || {},
          a = wx.tcUtil.get(t, "extendInfo.configTextList") || {},
          n = a.packageBenefits,
          i = void 0 === n ? [] : n,
          r = a.headSalePoint,
          s = a.productPicture,
          o = a.productDetail,
          c = t.extendInfo || {};
        if (Object.assign(c, {
            productName: t.productName,
            salePrice: t.salePrice,
            marketPrice: t.marketPrice
          }), i.length) c.configTextList.equityInfoList = i.map((function(e, t) {
          var a = e.code || "",
            n = e.saleDetail;
          return a && a.includes(U.shelfEnum.insurance) && "@compensateClause" == e.saleDetail && (n = U.shelfEnum.insurance), {
            equityDetail: n,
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
      }, I.verifyTrainSeat = function() {
        var e = (C.default.get("book1_5") || {}).planInfo || {},
          t = {};
        if (e.fromTrainDetail && e.isNoSeating && !e.isT_TG) return this.setData({
          b2NoSeatPop: {
            message: "当前行程车票已售空，请选购其他推荐方案",
            visible: !0
          }
        }), !1;
        var a = e.trafficInfos || [],
          n = 3 === a.length,
          i = a.map((function(e) {
            return e.seating.seatName || ""
          })).join("+");
        e.isT_TG ? t = {
          plantype: n ? "grab_threesameTrain" : "grab_sameTrain",
          planseat: i
        } : a[0] && a[0].seating && 3 == a[0].seating.flag || a[a.length - 1] && a[a.length - 1].seating && 2 == a[a.length - 1].seating.flag ? t = {
          plantype: n ? "buymore_threesameTrain" : "buymore_sameTrain",
          planseat: i
        } : a[0] && a[0].sameTrain && (t = {
          plantype: n ? "threesameTrain" : "sameTrain",
          planseat: i
        });
        return ne.pushEvent("hx-b2-noticketPopup", t), !0
      }, I.onUserCaptureScreen = function() {
        return {
          query: "imgCaptureScreenUrl=" + encodeURIComponent("/page/home/index/index")
        }
      }, I.showTtTransportInfoPop = function(e) {
        if (!this.data.segmentConfigKey) {
          var t = (e.detail || {}).fs,
            a = 2 == t.length ? "twotrips" : "threetrips";
          a += t[0].seating && 3 == t[0].seating.flag || t[t.length - 1].seating && 2 == t[t.length - 1].seating.flag ? "plus" : "", this.data.segmentConfigKey = a, this.setData({
            segmentConfigKey: a
          })
        }
        if (this.data.book2SameTrainDuomaiConfig[this.data.segmentConfigKey]) {
          var n = this.selectComponent("#sameTrainDuomaiDetail");
          n && n.setConfig({
            closeTouch: !0,
            closeStyle: "left: 12rpx; bottom: 12rpx;",
            boxStyle: "overflow: inherit; z-index: 121;background-color: #EFF1F4;",
            zIndex: 110,
            buttons: [{
              txt: "知道了"
            }]
          }).show()
        }
      }, I.stopOverClickFun = function(e) {
        var t = (e.detail || {}).train;
        t && this.selectComponent("#stopOver") && this.selectComponent("#stopOver").open(t)
      }, I.init9504Product = function(e) {
        if (e && e.length) {
          var t = e.find((function(e) {
            return "9504" === e.categoryType && e.salePrice > 0 || ("9049" === e.categoryType ? !!(wx.tcUtil.get(e, "extendInfo.subSkuInfos") || []).find((function(t) {
              return "9504" === t.cateCode && Number(e.salePrice) > 0
            })) : void 0)
          }));
          t && this.setData({
            product9504: t
          })
        }
      }, I.showProduct9504Info = function() {
        var e = this.selectComponent("#product9504InfoPop");
        e && e.setConfig({
          title: (this.data.addValueChangePopConfig || {}).popTitle || "套餐选择",
          zIndex: 110,
          showTouchBar: !1,
          popBgColor: "#F0F3F8"
        }).show();
        var t = this.getProduct9504EventData();
        ne.pushEvent("hx-txy-changeSkuButton-click", t)
      }, I.hideProduct9504Info = function() {
        var e = this.selectComponent("#product9504InfoPop");
        e && e.hide();
        var t = this.getProduct9504EventData();
        ne.pushEvent("hx-txy-changeSkuTab-click", {
          value: t,
          siChangeSku: 0
        })
      }, I.handleProduct9504InfoBack = function() {
        wx.navigateBack({
          delta: 1
        });
        var e = this.getProduct9504EventData();
        ne.pushEvent("hx-txy-changeSkuTab-click", {
          value: e,
          siChangeSku: 1
        })
      }, I.getProduct9504EventData = function() {
        var e = (this.data.addValueChangePopConfig || {}).skuPrice,
          t = this.data.product9504 || {},
          a = t.salePrice,
          n = t.extendInfo,
          i = t.skuCode;
        return {
          refid: this.data.refId,
          newSkuPrice: e,
          oldSkuPrice: a,
          fromChannel: (n || {}).identificationCode,
          oldSkuCode: i
        }
      }, I.initFFInsuranceObserver = function() {
        var e = this,
          t = this.data,
          a = t.transferType,
          n = t.passengers;
        t.increaseProducts, "FF" !== a || 0 === n.length || this.ffInsuranceTracked || (this.ffInsuranceObserver && (this.ffInsuranceObserver.disconnect(), this.ffInsuranceObserver = null), wx.nextTick((function() {
          try {
            e.ffInsuranceObserver = e.createIntersectionObserver(), e.ffInsuranceObserver && e.ffInsuranceObserver.relativeToViewport({
              top: 0,
              bottom: 0
            }).observe("#insurance", (function(t) {
              if (((t || {}).intersectionRatio || 0) > 0 && !e.ffInsuranceTracked) {
                e.ffInsuranceTracked = !0;
                var n = e.selectComponent("#insurance"),
                  i = e.data.insuranceShelfData || [];
                if (n && i.length && "FF" === a) {
                  var r = i.map((function(e) {
                      return e.shelfCode
                    })).filter(Boolean).join(","),
                    s = i.map((function(e) {
                      return {
                        sku: e.skuCode || "",
                        price: e.salePrice || ""
                      }
                    }));
                  ne.pushEvent("book2_空空B2填写页", {
                    traceid: P.trainStore.getStore("tTraceId"),
                    trumber: (e.data.planInfo || {}).tempSerialId,
                    shelves: Array.from(new Set(r.split(","))).join(","),
                    tracklist: s
                  }, "保险货架有效曝光", "xcx_1")
                }
                e.ffInsuranceObserver && (e.ffInsuranceObserver.disconnect(), e.ffInsuranceObserver = null)
              }
            }))
          } catch (e) {
            console.error("初始化空空货架块观察器失败:", e)
          }
        })))
      }, I.initFFTopServiceObserver = function() {
        var e = this,
          t = this.data,
          a = t.transferType,
          n = t.passengers,
          i = t.increaseProducts;
        "FF" !== a || 0 === n.length || this.ffTopServiceTracked || (this.ffTopServiceObserver && (this.ffTopServiceObserver.disconnect(), this.ffTopServiceObserver = null), wx.nextTick((function() {
          try {
            e.ffTopServiceObserver = e.createIntersectionObserver(), e.ffTopServiceObserver && e.ffTopServiceObserver.relativeToViewport({
              top: 0,
              bottom: 0
            }).observe("#topService", (function(t) {
              if (((t || {}).intersectionRatio || 0) > 0 && !e.ffTopServiceTracked) {
                if (e.ffTopServiceTracked = !0, e.selectComponent("#topService") && i && i.length && "FF" === a) {
                  var n = i.map((function(e) {
                      return e.shelfCode
                    })).filter(Boolean).join(","),
                    r = i.reduce((function(e, t) {
                      return (t.products || []).forEach((function(t) {
                        e.push({
                          sku: t.skuCode || "",
                          price: t.salePrice || ""
                        })
                      })), e
                    }), []);
                  ne.pushEvent("book2_空空B2填写页", {
                    traceid: P.trainStore.getStore("tTraceId"),
                    trumber: (e.data.planInfo || {}).tempSerialId,
                    shelves: n,
                    tracklist: r
                  }, "辅营货架有效曝光", "xcx_1")
                }
                e.ffTopServiceObserver && (e.ffTopServiceObserver.disconnect(), e.ffTopServiceObserver = null)
              }
            }))
          } catch (e) {
            console.error("初始化空空辅营服务模块观察器失败:", e)
          }
        })))
      }, I.getSameTrainAB = r(e().mark((function t() {
        var a, n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, f.getUnionConfig)({
                raw: !0,
                keys: ["20260225_tchz_b2_newUI"]
              });
            case 2:
              return a = e.sent, n = "A" == ne.shortObj(a, "data.iTrainSwitch.20260225_tchz_b2_newUI", "Z"), e.abrupt("return", n);
            case 5:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.getPassengerAdjustSwitch = r(e().mark((function t() {
        var a = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, f.getUnionConfig)({
                keys: ["passengerAdjustSwitch"]
              }).then((function(e) {
                var t = ne.shortObj(e, "data.iTrainSwitch.passengerAdjustSwitch", !1);
                a.setData({
                  passengerAdjustSwitch: t
                })
              }));
            case 2:
              e.sent;
            case 3:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.pushSnapshotDataToTrackPlatform = function(e) {
        try {
          var t = "hx-ff-snapshot-data-price",
            a = "hx-ff-snapshot-data-tgg",
            i = (0, V.getB2GlobalData)(t),
            r = (0, V.getB2GlobalData)(a),
            s = ne.shortObj(e, "data.orderSerialNo");
          if (!s) return;
          if (i && ne.pushEvent(t, u({}, i, {
              orderSerialNo: s
            })), r) {
            var o = r || {},
              c = o.acity,
              d = o.dcity,
              l = o.snapshotData;
            if (!l) return;
            var h = l.products,
              f = l.combRules,
              p = n(l, ["products", "combRules"]);
            ne.pushEvent(a + "-products", {
              acity: c,
              dcity: d,
              products: h,
              orderSerialNo: s
            }), ne.pushEvent(a + "-combRules", {
              acity: c,
              dcity: d,
              combRules: f,
              orderSerialNo: s
            }), ne.pushEvent(a + "-resetData", u({}, p, {
              acity: c,
              dcity: d,
              orderSerialNo: s
            }))
          }(0, V.setB2GlobalData)(t, void 0), (0, V.setB2GlobalData)(a, void 0)
        } catch (e) {}
      }, I.getCardNoLoseAB = r(e().mark((function t() {
        var a = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, f.getUnionConfig)({
                raw: !0,
                keys: ["20260416_12306chengkejiaoyan"]
              }).then((function(e) {
                var t = "A" === ne.shortObj(e, "data.iTrainSwitch.20260416_12306chengkejiaoyan", "Z");
                a.setData({
                  cardNoLoseAB: t
                })
              }));
            case 2:
              e.sent;
            case 3:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), I.jumpIdentifyPage = function() {
        var e = "https://identity.ly.com/bj-frame/resolveIdentify" + (ne.isProduct ? "" : "Test") + "/index.html#/?from=planeWx&type=tapp ",
          t = "/page/mergeTrain/wisdomtravel/webview/webview?src=" + encodeURIComponent(e);
        wx.navigateTo({
          url: t,
          fail: function() {
            (0, p.toast)("页面跳转失败")
          }
        })
      }, I
    }
    return function(e, a) {
      if ("function" != typeof a && null !== a) throw new TypeError("Super expression must either be null or a function, not " + t(a));
      e.prototype = Object.create(a && a.prototype, {
        constructor: {
          value: e,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(e, a) : e.__proto__ = a)
    }(Y, K.BasePage), l(Y, [{
      key: "onLoad",
      value: function() {
        var t = r(e().mark((function t(a) {
          var n, i, r, s, o, c, u, d, l, h, g, T, m, y, v, x, S, P, D, w, A, F, N, _, B, X, M, E, H, L, O, j = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (a.segmentType && (a.segmentType = decodeURIComponent(a.segmentType)), this.options = a, (0, V.setB2GlobalData)("book2Options", a), this.options.shareID || this.checkStoreKey(C.default.get("book1_5")), Z.isShared = !1, n = a.transferType, i = a.routeIndex, r = a.bookType, s = a.refId, o = a.tempSerialId, c = a.planCode, u = a.multiFlag, d = a.orderType, l = a.soleKey, h = a.h5SplitVer, g = a.from, T = void 0 === g ? "" : g, m = a.splitMerge, void 0 === m ? 0 : m, y = a.noBianjieEntrance, v = a.isBackLogin, x = a.book15NewStyle, S = a.tg_Type, P = a.subType, a.cardNoLoseAB, D = "TTT_BASE_BASE_G" === P ? "T_T_TG" : S, w = "12306split" === r, A = "12306splitToCombine" === r, F = a.fenkaiyudingyindao || "Z", this.verifyTrainSeat()) {
                  e.next = 12;
                  break
                }
                return e.abrupt("return");
              case 12:
                if (re.globalData.hxOrderBack = !1, this.resetTempData(), ["TB", "BT", "TF", "FT"].includes(n) && 1 == y && (this.data.convenientStatus = "12306"), N = 1 == x, "sametrain" != T) {
                  e.next = 20;
                  break
                }
                return e.next = 19, this.getSameTrainAB();
              case 19:
                N = e.sent;
              case 20:
                if (N && this.getPassengerAdjustSwitch(), !["TT", "TTT"].includes(n)) {
                  e.next = 24;
                  break
                }
                return e.next = 24, this.getCardNoLoseAB();
              case 24:
                if (this.setData({
                    book15NewStyle: "TTT_BASE_BASE_G" === P || N,
                    isBackLogin: 1 == v,
                    convenientStatus: this.data.convenientStatus,
                    multiFlag: 1 == u || "TTT" === n,
                    transferType: n,
                    routeIndex: Number(i) || 1,
                    bookType: r,
                    is12306Split: w,
                    refId: s,
                    tempSerialId: o,
                    planCode: c,
                    ftButieganzhiAB: 1 == a.ftButieganzhiAB,
                    phone: ie.formatMobile(ne.getStorage("hx_minix_phone")),
                    email: ne.getStorage("hx_minix_email"),
                    orderType: d,
                    splitPopOrder: 1 == h,
                    fenkaiyudingyindao: F,
                    isTTAndAllSameTrain: !!a.isMultiSameTrain,
                    tfTransferVip: !!a.tfTransferVip,
                    options: a,
                    tg_Type: D
                  }), C.default.remove("twoWordVerfiyType"), this.getConfigTwoWordVerfiy(), this.getConfigOnOnLoad(this.data.book15NewStyle), this.getLoginStatus(), this._discountsList = {
                    couponUseIndex: -1,
                    ttMilesUseIndex: -1,
                    maxPriceRouteIndex: -1
                  }, !["book15", "sametrain"].includes(T) || !w) {
                  e.next = 36;
                  break
                }
                return e.next = 33, (0, f.getUnionConfig)({
                  raw: !0,
                  keys: ["20260509_HX_12306FKCDZF"]
                });
              case 33:
                _ = e.sent, B = !["B", "C", "D"].includes(ne.shortObj(_, "data.iTrainSwitch.20260509_HX_12306FKCDZF", "Z")), this.setData({
                  splitToMerge: B
                });
              case 36:
                if (!l || !A && !w || 2 != i && 3 != i) {
                  e.next = 43;
                  break
                }
                return k.default.buildTraceId(), this.setData({
                  routeIndex: i,
                  splitToMerge: !1
                }), e.next = 41, this.split12306RouteIndex2(a);
              case 41:
                e.next = 44;
                break;
              case 43:
                this.getSessionId();
              case 44:
                if (this.handleCouponMilesSwitch(), !(n.indexOf("F") > -1 || n.indexOf("I") > -1)) {
                  e.next = 48;
                  break
                }
                return e.next = 48, this.handleSwitch();
              case 48:
                if ("FF" !== n) {
                  e.next = 51;
                  break
                }
                return e.next = 51, (0, f.getUnionConfig)({
                  raw: !0,
                  keys: ["addCertChangeSwitch"]
                }).then((function(e) {
                  var t = "A" === ne.shortObj(e, "data.iTrainSwitch.addCertChangeSwitch", "");
                  getApp().globalData.hx_ffAddCertChangeSwitch_cache = t
                }));
              case 51:
                return this.resetIsUserTcRule(), this.initData(!!a.isMultiSameTrain), e.next = 55, Promise.all([this.getAllAbAndSwitch(n), this.getLaosStations(), this.checkCrossBorderStation(this.data.planInfo, this.data.routeIndex, this.data.bookType), this.getPredictPriceConf(), this.traditionalChinese(), (0, b.getWorkTime)(), this.queryNoPasswordPayEligibility()]);
              case 55:
                return this.getAllChannelPaySwitch(), this.getHKChuanshuAB(), this.initTrackEvent(), this.getPriceNormalizeConf("book2", this.data.bookType, this.data.routes), Q.removeChildCache(n, i, r, this.data.routes), ["TT", "TTT"].includes(n) || this.setData({
                  startLoadPassengerCom: !0,
                  showAddPassenger: 0
                }), e.next = 63, this.getABConvenient();
              case 63:
                if (X = e.sent, this.removeCjPassenger(), this.initPassengers(X, "onLoad", !1, this.data.cardNoLoseAB), this.initComponent(), this.getGuideMultiPersonPurchaseConfig(), (0, f.getUnionConfig)({
                    raw: !0,
                    keys: ["20251114_hxddxqy_v1_gaiban", "20260212_heguigouxuanluoji"]
                  }).then((function(e) {
                    var t = "A" == ne.shortObj(e, "data.iTrainSwitch.20251114_hxddxqy_v1_gaiban", "Z"),
                      a = "";
                    ["TT", "TTT", "TB", "BT"].includes(n) && (a = ne.shortObj(e, "data.iTrainSwitch.20260212_heguigouxuanluoji", "Z")), j.setData({
                      isDetailgaiban: t,
                      wXxieyiAB: a
                    })
                  })), "FF" != n) {
                  e.next = 75;
                  break
                }(0, f.getUnionConfig)({
                  raw: !0,
                  keys: ["ffbook2OrderAB", "20251215_b2bendanyouhui", "20260601_B2priceshow"]
                }).then((function(e) {
                  var t = ne.shortObj(e, "data.iTrainSwitch.ffbook2OrderAB", "A"),
                    a = "A" == ne.shortObj(e, "data.iTrainSwitch.20251215_b2bendanyouhui", "Z"),
                    n = ne.shortObj(e, "data.iTrainSwitch.20260601_B2priceshow", "Z"),
                    i = !!ne.shortObj(j, "data.planInfo.showFFTotalPrice", !1),
                    r = i || ["A", "B"].indexOf(n) > -1,
                    s = {
                      ffbook2OrderAB: t,
                      b2bendanyouhuiAB: a,
                      ffB2priceStyle: n
                    };
                  i !== r && (s["planInfo.showFFTotalPrice"] = r), j.setData(s)
                })), this.getFFOrderFailConfigText(), this.pushFFEventShow("b2"), e.next = 88;
                break;
              case 75:
                if (!["TT", "TTT"].includes(n)) {
                  e.next = 88;
                  break
                }
                if (M = ["doubleBtn3AB", "doubleBtn4AB", "20250618_HX_duilicheng", "20251114_hxddxqy_v1_gaiban", "20260202_wxb2Change", "20260323_HXmianmi", "20260416_12306chengkejiaoyan"], this.data.priceNormalizeConf && this.data.priceNormalizeConf.pageSwitch && this.data.priceNormalizeConf.channelSwitch && M.push("20250722_WXhhB2jiage"), (0, f.getUnionConfig)({
                    raw: !0,
                    keys: M
                  }).then((function(e) {
                    var t = "A" === ne.shortObj(e, "data.iTrainSwitch.doubleBtn3AB", !1),
                      a = "A" === ne.shortObj(e, "data.iTrainSwitch.doubleBtn4AB", !1),
                      i = ne.shortObj(e, "data.iTrainSwitch.20250618_HX_duilicheng", "Z"),
                      r = ne.shortObj(e, "data.iTrainSwitch.20250722_WXhhB2jiage", "Z"),
                      s = ne.shortObj(e, "data.iTrainSwitch.20260202_wxb2Change", "Z"),
                      o = ne.shortObj(e, "data.iTrainSwitch.20260323_HXmianmi", "Z");
                    j.setData({
                      hxTicketcheck: "TT" === n ? "B" : "Z",
                      doubleBtn3AB: t,
                      doubleBtn4AB: a,
                      coupon2MilesAB: i,
                      b2jiageAB: r,
                      wxb2ChangeAB: "TT" === n && ["B", "C", "D", "E"].includes(s),
                      hXmianmiAB: o
                    }), j.initTitle(n), j.getSeatServiceSwitch(), j.getPriceNormalization()
                  })), this.getTTMilesTrackParams(), this.initTRShelf(), E = C.default.get("book1_5") || {}, H = wx.tcUtil.get(this.data.curChannelShelf || {}, "extendInfo.attach12306") || w || !1, L = !["A", "B", "C", "D"].includes(E.noBianjieEntranceTTVal), !(this.data.noBianjieEntranceTTBoolean || H && L)) {
                  e.next = 88;
                  break
                }
                return this.setData({
                  noBianjieEntranceTTBoolean: !0
                }), e.next = 88, this.handleQueryPromotionInfo();
              case 88:
                ne.removeStorage("hx_passengerInfos_data"), getApp().globalData["hxwx-new-pageDetail"] && (getApp().globalData["hxwx-new-pageDetail"].bookType = r || "normal"), (0, p.pushHxEv)("hxwx-new-book2", JSON.stringify(this.options), getApp().globalData["hxwx-new-pageDetail"]), O = {
                  segmentType: a.segmentType || "",
                  channelCode: a.channelCode || ""
                }, te.page(ne.getCurrPageUrl() + ne.jsonToQueryString(a) + "&wxrefid=" + this.data.refId, 2049, ne.getPrevPageUrl(), "", "", "", "", this.data.refId, "", "", "", "", JSON.stringify(O)), I.default.getUserInfo1((function(e) {
                  j.setData({
                    nickName: e.nickName || "我",
                    avatarUrl: e.avatarUrl || ""
                  })
                })), this.isTogetherIng(), this.initValidatePassLimit(a, n), this.data.planInfo && this.data.planInfo.isT_TG ? this.getDefaultGrabDeadlineValue() : this.resetGrabDeadlineState && this.resetGrabDeadlineState();
              case 98:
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
      key: "onUnload",
      value: function() {
        "FF" === this.data.transferType && this._ffShowTime && (ne.pushEvent("book2_空空B2填写页", {
          time_on_page: Math.round((Date.now() - this._ffShowTime) / 1e3) + "s"
        }, "页面停留时长", "xcx_1"), this._ffShowTime = 0), ne.setStorage("_iflight_passengers_id", void 0), ne.setStorage("_iflight_passengers_modifyAt", void 0), this.isUnLoad = !0, this.passengerPollingFlag = !1, this.mileageTipTimeOut && clearTimeout(this.mileageTipTimeOut), this.ttCouponBarObserver && (this.ttCouponBarObserver.disconnect(), this.ttCouponBarObserver = null)
      }
    }, {
      key: "onHide",
      value: function() {
        this.isBook2PageShow = !1, wx.tcUtil.offUserCaptureScreen(), "FF" === this.data.transferType && this._ffShowTime && (ne.pushEvent("book2_空空B2填写页", {
          time_on_page: Math.round((Date.now() - this._ffShowTime) / 1e3) + "s"
        }, "页面停留时长", "xcx_1"), this._ffShowTime = 0)
      }
    }, {
      key: "onShow",
      value: function() {
        var t = r(e().mark((function t() {
          var a;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (this.isBook2PageShow = !0, this._ffShowTime = Date.now(), this.getLoginStatus(), this.data.isBackLogin && this._isFromBackLogin) {
                  e.next = 12;
                  break
                }
                if (!this.__isInit) {
                  e.next = 11;
                  break
                }
                return this.filterTCPassengersList(), a = this._isFromPassengerList, this._isFromPassengerList = !1, e.next = 10, this.initPassengers(!1, "onShow", a);
              case 10:
                this.updateFFRealNameStatus();
              case 11:
                this.clearPassengers();
              case 12:
                if (this.handleLoginBack(), this.handleInsuranceBack(), this.unifiedVerifySuccessCallBack(), !re.globalData.hxOrderBack) {
                  e.next = 19;
                  break
                }
                return re.globalData.hxOrderBack = !1, wx.reLaunch({
                  url: "/page/home/ordernew/order"
                }), e.abrupt("return");
              case 19:
                this.initTRShelf(), ["TF", "FT", "FF"].includes(this.data.transferType) && this.isWechatPayOnceOauth && this.listenRealName(re.globalData.appShowOptions);
              case 21:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function() {
          return t.apply(this, arguments)
        }
      }()
    }]), Y
  }();
(0, Y.tPage)(new ce);