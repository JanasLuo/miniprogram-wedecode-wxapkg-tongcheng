require("../../../@babel/runtime/helpers/Arrayincludes"), require("../../../@babel/runtime/helpers/Objectvalues");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../@babel/runtime/helpers/typeof");

function i(e) {
  if (Array.isArray(e)) {
    for (var t = 0, i = Array(e.length); t < e.length; t++) i[t] = e[t];
    return i
  }
  return Array.from(e)
}

function a(e, t, i) {
  return t in e ? Object.defineProperty(e, t, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = i, e
}

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function a(n, r) {
        try {
          var o = t[n](r),
            s = o.value
        } catch (e) {
          return void i(e)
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
var r, o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (e[a] = i[a])
    }
    return e
  },
  s = function() {
    function e(e, t) {
      for (var i = 0; i < t.length; i++) {
        var a = t[i];
        a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(e, a.key, a)
      }
    }
    return function(t, i, a) {
      return i && e(t.prototype, i), a && e(t, a), t
    }
  }(),
  u = (require("./../../mergeTraincommon/new/script/shuntSet"), require("../../mergeTraincommon/new/script/base")),
  c = require("../../mergeTraincommon/new/script/tPage"),
  l = require("../../mergeTraincommon/new/script/utils"),
  d = (r = l) && r.__esModule ? r : {
    default: r
  },
  h = require("../../mergeTraincommon/new/script/config"),
  p = require("../../mergeTraincommon/new/model/passenger/index"),
  f = require("../../mergeTraincommon/new/script/enum"),
  g = require("../../../util/util.js"),
  m = require("../../mergeTraincommon/script/tUtil"),
  y = require("../../traincommon/script/common.js"),
  T = require("../../../util/common.js"),
  v = require("./common/common.js"),
  S = require("../../mergeTraincommon/new/script/masterFlow"),
  C = require("../../mergeTraincommon/new/store/store").trainStore,
  b = require("../../mergeTraincommon/new/store/storage.js").storage,
  D = require("../../mergeTraincommon/script/user.js"),
  w = (require("../../../util/regenerator-runtime.js"), getApp()),
  x = require("./revision/revision.js"),
  k = require("../../mergeTraincommon/script/codeVerify"),
  P = {
    disabled: "",
    book: "",
    rob: "",
    preRob: "",
    change: ""
  };
for (var _ in P) P[_] = _;
var N, I = 1,
  B = 2,
  A = 6,
  E = 3,
  L = 8,
  M = "trainHotelAd",
  O = "trainX",
  U = {
    TRAIN_X_CAR_HOTEL: "trainXChannel"
  },
  q = "follow",
  R = 0,
  G = 2,
  F = 3,
  V = "O",
  j = 1,
  H = 2,
  X = function(r) {
    function c(r) {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, c);
      var s = function(e, i) {
        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !i || "object" != t(i) && "function" != typeof i ? e : i
      }(this, (c.__proto__ || Object.getPrototypeOf(c)).call(this, r));
      s.data = {
        isIphoneX: wx.tcValidate.isIPhoneX(),
        intelligenSearchOpen: !0,
        queryDateF: "",
        trainData: {
          trainNo: "",
          fromName: "",
          toName: "",
          fromDate: "",
          toDate: "",
          fromTime: "",
          toTime: ""
        },
        resetScroll: !1,
        pageStyle: "",
        revision3: !1,
        revision4: !1,
        templateVersion: "revision2",
        exShelfs: {},
        xgSellData: {},
        tdInfo: null,
        isFitTrainType: !1,
        sellOutData: null,
        preRateLv: "",
        yxConfig: {
          color: "",
          group: "Z"
        },
        revCurrSeatIdx: 0,
        revSeats: [],
        revCurrSeat: null,
        revHxRecommendFlag: 0,
        revGrabTextCfg: {},
        revPreGrabTextCfg: {},
        revHoubuTextCfg: {},
        revZigouTextCfg: {},
        zrqpGroup: "",
        train: null,
        noResult: !0,
        noResultImg: m.imgRoot + "numbersearch/noResult.png",
        seats: [],
        isLess2hour: !1,
        noTicketSeatNum: -1,
        sellSolutionConfig: null,
        isWork: !0,
        isPreRob: !1,
        preRobText: "",
        preRobDate: "",
        preGrabCountdown: "",
        isStopSale: !1,
        preDuoMaiData: null,
        isHkStation: !1,
        hxPlanTabData: [],
        hxCombinationPlans: {},
        ticketScene: "",
        topPsInfo: null,
        isDuomaiSearch: !1,
        duomaiItem: null,
        sleepDownConfig: {},
        stuTipConfig: {
          mainTitle: "",
          subTitle: "",
          seatNameArr: []
        },
        wxstudentV2: !1,
        isStu: !1,
        showShareBtn: !1,
        menuBtnWidth: 0,
        userCollect: !1,
        isShowSalesReminder: !1,
        isCollect: !1,
        isShowMyFavoritesTrain: !1,
        showShopCart: !1,
        lowerPriceSeat: {},
        noVerify12306: null,
        trainWithHotel: {
          isShow: !1,
          text: ""
        },
        showShelfConfig: !1,
        showSeatsConfig: !1,
        isFitTime: !1,
        showCalendarCp: !1,
        totalTopHeight: 0,
        calendarMode: j,
        navbar: {
          isCustom: !1,
          image1: "/image/Back.white.svg",
          size1: "width: 10px; height: 18px;",
          background1: "#06C584",
          color1: "#FFFFFF",
          image2: "https://file.40017.cn/trainwechat/icon/icon_back.png",
          background2: "url(https://file.40017.cn/trainwechat/icon/navbar.png) no-repeat",
          color2: "#333333",
          size2: "width: 44rpx; height: 44rpx;"
        },
        traceInfo: {
          projectId: "18",
          rootPageName: "车次详情页",
          rootPageCode: "121013"
        },
        trainHotelAd: {
          show: !1,
          code: "WX_Train_Ordinary_NoTrainDetailBanner",
          tourInfo: {
            orgCityCode: "",
            destCityCode: "",
            orgCityShortName: "",
            destCityShortName: "",
            departureDate: "",
            arrivalTime: ""
          },
          adDetail: {
            show: !1,
            titleUrl: "",
            imageUrl: ""
          }
        },
        h9slConfig: null,
        loveCare: !1,
        isCrossBorderStation: !1,
        crossCountryType: 0,
        nightObj: {
          start: "",
          end: "",
          tip: "",
          disable12306: !1,
          version: ""
        },
        grabChannelShelf: !1,
        b15DiscountMaxAb: "",
        qp_b15DiscountMaxAb: "",
        ccxqiNew: "",
        travelChannelPlans: [],
        trainX: m.getTrainXCommonParam(),
        hasPrebookSeat: !1
      };
      var l = {
        queryMemberShip: function() {
          var t = this;
          return n(e().mark((function i() {
            var a;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return e.next = 2, t.apiPost(t.tApi.memberShip, {
                    batchCode: "BCPZFHTB7R4JB"
                  });
                case 2:
                  a = e.sent, w.globalData.train.isTrainVip = I == (a || {}).status;
                case 4:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        queryUserCollect: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o, s, u, c, l, h, p, f, g;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (a = t.data, n = a.tdInfo, r = a.lowerPriceSeat, n) {
                    e.next = 3;
                    break
                  }
                  return e.abrupt("return");
                case 3:
                  return e.t0 = d.default, e.next = 6, v.getConfiguration("myFavoritesTrain");
                case 6:
                  if (e.t1 = e.sent, o = e.t0.getVal.call(e.t0, e.t1, "iTrainConfig.myFavoritesTrain")) {
                    e.next = 10;
                    break
                  }
                  return e.abrupt("return");
                case 10:
                  if (s = (n.limiter || {}).saleState, c = !1, (u = s == G || s == F) && (l = (n.limiter || {}).limitDate || "", h = m.getServerDate().getTime(), 18e5, (c = l && wx.tcDate(l).diff(h) > 18e5) && (t.preSaleDatetime = wx.tcDate(l).format("MM月DD日 HH:mm"))), !u || c) {
                    e.next = 16;
                    break
                  }
                  return e.abrupt("return");
                case 16:
                  return e.next = 18, t.apiPost(t.tApi.getUserCollectCheck, {
                    arriveStationCode: n.arrStationCode,
                    departStationCode: n.depStationCode,
                    departDate: n.depDate,
                    trainCode: n.trainCode
                  });
                case 18:
                  p = e.sent, f = (p || {}).result, t.setData({
                    isShowMyFavoritesTrain: o,
                    isShowSalesReminder: c,
                    isCollect: f,
                    userCollect: !0,
                    showShopCart: !!w.globalData.train.showShopCart
                  }), g = f ? "myCollection-show" : "collect-show", m.pushEvent(g, {
                    type: c ? 2 : r.num > 0 ? 0 : 1
                  });
                case 23:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        handleCollect: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o, s, u, c, l, d, h, p, g;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (a = t.data, n = a.tdInfo, r = a.isCollect, o = a.lowerPriceSeat, s = a.isShowSalesReminder, u = a.showShopCart, c = r ? "myCollection-click" : "collect-click", l = s ? f.COLLECT_SCENE_TYPE.PRE : o.num > 0 ? f.COLLECT_SCENE_TYPE.RM : f.COLLECT_SCENE_TYPE.AN, t.collectPoint(c), !r) {
                    e.next = 7;
                    break
                  }
                  return t.jumpToTrainUtils(), e.abrupt("return");
                case 7:
                  return m.showLoading(), d = n.feature || {}, e.next = 11, t.apiPost(t.tApi.getUserCollectAdd, {
                    intelligentTrainFlag: n._isIntellect ? 1 : 0,
                    scene: l,
                    saleTime: (n.limiter || {}).limitDate || "",
                    canChooseBerth: d.containSelectableBerth ? 1 : 0,
                    canRedeem: "Y" == d.payByPoint ? 1 : 0,
                    departTime: n.depTime,
                    trainCode: n.trainCode,
                    runtime: n.runTimeMin,
                    arriveTime: n.arrTime,
                    arriveStationCode: n.arrStationCode,
                    departStationCode: n.depStationCode,
                    arriveStation: n.arrStationName,
                    departStation: n.depStationName,
                    departDate: n.depDate,
                    seatClass: o.code
                  });
                case 11:
                  return h = e.sent, e.next = 14, t.showCollectBookPop(h || {}, l);
                case 14:
                  if (p = e.sent, m.hideLoading(), !p) {
                    e.next = 19;
                    break
                  }
                  return t.setData({
                    isCollect: !0
                  }), e.abrupt("return");
                case 19:
                  if ((h || {}).result) {
                    e.next = 22;
                    break
                  }
                  return e.abrupt("return", m.showToast((u ? "" : "关注失败，") + "请稍后重试"));
                case 22:
                  t.setData({
                    isCollect: !0
                  }), g = s ? "已开启提醒" : o.num > 0 ? "已关注，余票紧张时提醒您" : "已关注，有票时提醒您", u && (g = s ? "已加入，开售前提醒您" : o.num > 0 ? "已加入，余票紧张时提醒您" : "已加入，有票时提醒您"), t.selectComponent("#followModal").show({
                    title: g,
                    isSlot: !0,
                    button: [{
                      type: "cancel",
                      text: "知道了",
                      style: "font-weight: 400;color: #666;"
                    }, {
                      text: "了解详情",
                      style: "font-weight: 600;color: #06C584;",
                      fn: function() {
                        t.jumpToTrainUtils(), t.collectPoint("collectSuccess-detail")
                      }
                    }]
                  });
                case 27:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        showCollectBookPop: function(t, i) {
          var a = this;
          return n(e().mark((function n() {
            var r, o, s, u, c, l, d, h, p, f, g, y;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (r = a.data, o = r.tdInfo, s = void 0 === o ? {} : o, u = r.loveCare, c = r.isHkStation, l = r.lowerPriceSeat, d = r.noGrab, t.result && !d && m.getGlobalTrainData("collectMonitorBook") && s.trainCode && !u && !c) {
                    e.next = 3;
                    break
                  }
                  return e.abrupt("return", !1);
                case 3:
                  if (h = a.selectComponent("#collectBookPop")) {
                    e.next = 6;
                    break
                  }
                  return e.abrupt("return", !1);
                case 6:
                  return p = {
                    depDate: s.depDate,
                    depTime: s.depTime,
                    arrTime: s.arrTime,
                    trainCode: s.trainCode,
                    usedTime: s._usedTime,
                    arrivalDays: s.arrivalDays,
                    depStationName: s.depStationName,
                    arrStationName: s.arrStationName,
                    depCountryCode: s.depCountryCode,
                    arrCountryCode: s.arrCountryCode
                  }, f = (s.trainAvs || []).find((function(e) {
                    return e.seatClassCode == l.code
                  })) || {}, g = {
                    cn: l.cn,
                    code: l.code,
                    price: l.price,
                    num: l.num,
                    seatPrices: f.seatPrices
                  }, e.next = 11, h.show({
                    source: "trainDetail",
                    resData: t,
                    trainInfo: p,
                    seatInfo: g,
                    scene: i,
                    stuType: a.options.stu || "0",
                    h: a.options.h
                  });
                case 11:
                  return y = e.sent, e.abrupt("return", y);
                case 13:
                case "end":
                  return e.stop()
              }
            }), n, a)
          })))()
        },
        isShowOrderBookPop: function() {
          return this.orderBookPop && this.orderBookPop.isShowPop()
        },
        showOrderBookPop: function(t, i, a) {
          var r = this;
          return n(e().mark((function n() {
            var o, s, u, c, l, d, h, p, f, g, y, T, v, S, C, b, w, x, k, P;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (o = r.data, s = o.tdInfo, u = void 0 === s ? {} : s, c = o.isHkStation, l = o.isHKb, d = o.loveCare, h = o.isDuomaiSearch, p = D.getTrainUser(), f = p && p.username, g = m.getGlobalTrainData("noPasswordPaySigned"), y = m.getGlobalTrainData("zhilianmianmi"), "yudingtankuang", T = "yudingtankuang" === r._orderBookPopTag, v = t && t.identificationCode === U.TRAIN_X_CAR_HOTEL, S = !i || !i.code, C = !D.getTrainLogged() || !f, b = d || h, w = t && t.salePrice, !(b || C || S || v)) {
                    e.next = 15;
                    break
                  }
                  return a(), e.abrupt("return");
                case 15:
                  if (T || y) {
                    e.next = 18;
                    break
                  }
                  return a(), e.abrupt("return");
                case 18:
                  if (!y || T || g && 0 != w) {
                    e.next = 21;
                    break
                  }
                  return a(), e.abrupt("return");
                case 21:
                  if (r.orderBookPop = r.selectComponent("#orderBookPop"), r.orderBookPop) {
                    e.next = 25;
                    break
                  }
                  return a(), e.abrupt("return");
                case 25:
                  return e.next = 27, r.$getWorkTime();
                case 27:
                  if (x = e.sent, x.IsWorkTime) {
                    e.next = 32;
                    break
                  }
                  return a(), e.abrupt("return");
                case 32:
                  return e.prev = 32, k = (u.trainAvs || []).find((function(e) {
                    return e.seatClassCode === i.code
                  })) || {}, P = r.cloneData(r.getSeatPasswayShelfs(u, i, t.Type, t.skuCode) || [])[0] || {}, e.next = 37, r.orderBookPop.show({
                    account: f,
                    trainInfo: u,
                    seatInfo: k,
                    pageOptions: r.options,
                    channelInfo: P,
                    skuPostion: t.Position || 1,
                    isHkStation: c,
                    isHKb: l,
                    payAuthInfo: r.payAuthInfo
                  });
                case 37:
                  e.sent || a(), e.next = 44;
                  break;
                case 41:
                  e.prev = 41, e.t0 = e.catch(32), a();
                case 44:
                case "end":
                  return e.stop()
              }
            }), n, r, [
              [32, 41]
            ])
          })))()
        },
        jumpToTrainUtils: function() {
          if (this.options.trainSource != q) {
            var e = this.tWeb.utilsPrefix + (this.data.showShopCart ? "myShoppingCart" : "myTrainNumber"),
              t = this.data.showShopCart ? "#E5F6F1" : "#ECF8FD";
            wx.redirectTo({
              url: '/page/home/webview/webview?needwrap=1&navBg={"frontColor":"#000000", "backgroundColor":"' + t + '"}&src=' + encodeURIComponent(e)
            })
          } else wx.navigateBack()
        },
        canShowFollowPop: function() {
          var e = this.data,
            t = e.tdInfo,
            i = e.isCollect,
            a = e.lowerPriceSeat,
            n = e.isShowMyFavoritesTrain,
            r = e.isShowSalesReminder;
          if (!t || !n) return !1;
          var o = (t.limiter || {}).saleState == R,
            s = m.getStorage("followPopExpTime"),
            u = !s || m.getServerDate().getTime() > s;
          return (r || o && a.num <= 0) && u && !i
        },
        canShowTrainXAlert: function() {
          var e = this.data.trainX,
            t = m.getStorage("trainXAlertExpTime"),
            i = (!t || m.getServerDate().getTime() > t) && e.bannerPopCanShow;
          return i && m.setStorage("trainXAlertExpTime", m.getServerDate().setHours(23, 59, 59, 999)), i
        },
        goodsPoint: function(t, i, a) {
          var r = this;
          return n(e().mark((function n() {
            var o, s, u, c, l, h, p, g, y, T, S, b, x;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (Array.isArray(i) || (i = [i]), (o = i.filter((function(e) {
                      return e && e.shelfCode
                    }))).length) {
                    e.next = 4;
                    break
                  }
                  return e.abrupt("return");
                case 4:
                  if (s = r.data, u = s.tdInfo, c = s.revCurrSeat, l = s.loveCare, h = s.isWork, p = s.xgSellData, g = {}, o.forEach((function(e) {
                      var t = e.marketingDetails || {},
                        i = [U.TRAIN_X_CAR_HOTEL].includes(e.identificationCode),
                        n = t.discountGroups || {},
                        r = t.tagsV2 || [],
                        o = r.length > 0,
                        s = v.getDiscountsPrice(n, [f.DiscountType.Mileage, f.DiscountType.VipMileage]),
                        u = v.getDiscountsPrice(n, [f.DiscountType.Coupon]),
                        l = o ? r.find((function(e) {
                          return e.startsWith("返")
                        })) || "" : "trainXChannel" == e.identificationCode && e.saveMoneyAmount > 0 ? "返¥" + e.saveMoneyAmount : "",
                        h = o ? r.find((function(e) {
                          return e.startsWith("当单减")
                        })) || "" : e.discountAmount ? "当单减¥" + e.discountAmount : "",
                        m = l && parseFloat(l.replace("返¥", "")) || 0,
                        y = {
                          categoryType: e.categoryType,
                          spuCode: e.spuCode,
                          skuCode: e.skuCode,
                          salePrice: e.salePrice,
                          position: e.Position,
                          fromShelfcode: e.clickFromShelfcode || "",
                          tdID: e.mainTitle || e.productName || "",
                          tdShowPrice: t.finalPrice || "",
                          isFanXianTag: i,
                          youhuiTag: t.tags ? t.tags.join(",") : "",
                          isLichen: !!t.hasMileage,
                          isYouhuiquan: !!t.hasCoupon,
                          isLichengActivity: !!t.hasVipMileage,
                          youhuiList: t.discountList,
                          isLichenAmount: s,
                          isYouhuiquanAmount: u,
                          totalPromotionAmount: +((t.discountPrice || 0) + m).toFixed(2),
                          dangdanjianTag: h,
                          keyouhuiTag: r.find((function(e) {
                            return e.startsWith("可优惠")
                          })) || "",
                          shengqiantaskTag: l
                        };
                      if (e.isXGSell) {
                        var T = d.default.getVal(p, "" + c.cn, {});
                        y.button = T.showXGSell ? "收起" : e.xgBtnTxt, a && a.addsku && ("no" == a.addsku ? y.button = T.priceBottomButton : "add" == a.addsku && (y.button = T.selectBottomButton), y.btnTapFrom = a.addsku)
                      }
                      g[e.shelfCode] ? g[e.shelfCode].push(y) : g[e.shelfCode] = [y]
                    })), y = "", c && (y = c.cn + "-" + c.price + "-" + c.num), T = {
                      requestId: r.uuid,
                      traceId: C.getStore("tTraceId"),
                      tripSegments: [{
                        segmentIndex: 1,
                        depStationName: u.depStationName,
                        depStationCode: u.depStationCode,
                        depTime: u.depDate + " " + u.depTime + ":00",
                        arrStationName: u.arrStationName,
                        arrStationCode: u.arrStationCode,
                        arrTime: u.arrDate + " " + u.arrTime + ":00",
                        seatInfo: y,
                        trainNo: u.trainCode,
                        trainType: u.type
                      }],
                      isCareMode: l ? 1 : 0,
                      channel: "12306GuideDeskSheet-show" == t ? "12306购票-直接购票" : "",
                      isStudentTicket: 1 == r.options.stu ? 1 : 0,
                      newPriceStu: c.price_stu,
                      isNightTime: h ? 0 : 1
                    }, "wx-train-product-click" !== t) {
                    e.next = 25;
                    break
                  }
                  if ((S = (Object.values(g)[0] || [])[0]) && (b = w.globalData.train.marketingConfig, (x = void 0 === b ? {} : b).channelDiscountPoint = {
                      isLichenAmount: S.isLichenAmount,
                      isYouhuiquanAmount: S.isYouhuiquanAmount,
                      totalPromotionAmount: S.totalPromotionAmount,
                      dangdanjianTag: S.dangdanjianTag,
                      keyouhuiTag: S.keyouhuiTag,
                      shengqiantaskTag: S.shengqiantaskTag
                    }, w.globalData.train.marketingConfig = x), T.isLoginClick = D.getTrainLogged(), T.isAutoLoginSuccess = 0, T.isVerification = w.globalData.train.jumped_autologin_verify ? "Y" : "N", !r.autoLoginPromise) {
                    e.next = 25;
                    break
                  }
                  return e.next = 19, r.autoLoginPromise.then();
                case 19:
                  if (!e.sent) {
                    e.next = 23;
                    break
                  }
                  e.t0 = "Y", e.next = 24;
                  break;
                case 23:
                  e.t0 = "N";
                case 24:
                  T.isAutoLoginSuccess = e.t0;
                case 25:
                  Object.keys(g).map((function(e) {
                    var i = g[e];
                    i && (T.itemList = i, m.pushEvent(t, T, e, "trainDetailPage"))
                  }));
                case 26:
                case "end":
                  return e.stop()
              }
            }), n, r)
          })))()
        },
        getTimeConfig: function() {
          var e = this.data.tdInfo;
          this.lessThanTimes(e._depDateTime, 10) && (this.setData({
            isFitTime: !0
          }), this.setNewSeat(this.data.revCurrSeat, this.data.revSeats, this.data.revCurrSeatIdx))
        },
        convert2Train: function(e) {
          var t = (e.runTime || "").split(":"),
            i = e.limiter.limitDate || "";
          if (i) {
            var a = g.parseDate(i);
            i = g.format(a, "MM-dd hh:mm")
          }
          var n = e.trainAvs;
          if (!n || 0 == n.length) return this.disabledTrain = !0, void wx.showModal({
            title: "温馨提示",
            content: "来晚啦，该车次方案已变更，可返回列表页重新选择车次",
            showCancel: !1,
            confirmText: "返回列表",
            confirmColor: "#00C777",
            success: function(e) {
              e.confirm && wx.navigateBack()
            }
          });
          var r = {
              trainno: e._trainNo,
              fmtime: e.depTime,
              totime: e.arrTime,
              tocity: e.arrStationName,
              fmcity: e.depStationName,
              SaleFlag: e.limiter.saleState,
              accbyidcard: e.feature.checkInByIdCard,
              IsFuXin: e._isFuXin,
              CrossDay: e.arrivalDays,
              ticketstatus: [],
              TmpStop: null,
              CanSale: !0,
              fmcitypy: "",
              tocitypy: "",
              fmtype: 1,
              totype: 2,
              tIndex: null == e._tIndex ? -1 : e._tIndex,
              price: n.reduce((function(e, t) {
                return e.price > t.price ? t : e
              })).price,
              isbook: "Y" == e.limiter.canByNow ? 1 : 0,
              sort: e.type,
              HouBuTrainFlag: n.find((function(e) {
                return e.candidate
              })) ? 1 : 0,
              SeatFlag: e._trainFlags,
              usedtimeps: e.runTimeMin,
              usedtime: Number(t[0]) + "小时" + Number(t[1]) + "分钟",
              TrainLongNo: e.trainNo,
              SaleDatetime: i,
              ToDateTime: e._arrDateTime,
              fmtimeps: Number(e.depTime.replace(":", "")),
              uniqueId: "" + e.trainNo + e.depStationName + e.arrStationName,
              emergencyFlag: 0,
              PayByPoint: e.feature.payByPoint
            },
            s = !0,
            u = !1,
            c = void 0;
          try {
            for (var l, d = n[Symbol.iterator](); !(s = (l = d.next()).done); s = !0) {
              var h = l.value;
              r.ticketstatus.push(o({
                cn: h.seatClassName,
                name: h.seatClassName,
                price: h.price,
                num: h.num || 0,
                seats: String(h.num || 0),
                houBuSeatFlag: h.candidate ? "1" : "0",
                price_stu: "A" == w.globalData.train.newStudentPrice ? h.stuPrice : h.priceStu,
                upPrice: h.upPrice,
                midPrice: h.midPrice,
                downPrice: h.downPrice
              }, this.handleWopuStuprice(h), {
                state: 1,
                isOrder: "1",
                grabOrderType: 0
              }))
            }
          } catch (e) {
            u = !0, c = e
          } finally {
            try {
              !s && d.return && d.return()
            } finally {
              if (u) throw c
            }
          }
          return console.log("convert2Train...", r), r
        },
        handleWopuStuprice: function(e) {
          var t = {};
          if (!this.data.isStu || !e || !["3", "I", "J", "F", "A"].includes(e.seatClassCode)) return t;
          var i = e.seatPrices || {},
            a = i[2],
            n = i[3],
            r = i[4];
          return a && (t.upPriceStu = a.stuPrice), n && (t.midPriceStu = n.stuPrice), r && (t.downPriceStu = r.stuPrice), t
        },
        getTrainDetail: function(t, i) {
          var a = this;
          return n(e().mark((function n() {
            var r, o, s;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (r = void 0, t.trainId && ((r = S.getTrainDetailFromStore(t.trainId)) && r.depDate && a.options.queryDate != r.depDate && m.pushEvent("trainDetailErrorDate", {
                      type: 1,
                      queryDate: a.options.queryDate,
                      depDate: r.depDate
                    })), r) {
                    e.next = 7;
                    break
                  }
                  return e.next = 5, S.getTrainDetail(t, i);
                case 5:
                  (r = e.sent) && r.depDate && a.options.queryDate != r.depDate && m.pushEvent("trainDetailErrorDate", {
                    type: 2,
                    queryDate: a.options.queryDate,
                    depDate: r.depDate
                  });
                case 7:
                  if ((r || {}).id) {
                    e.next = 9;
                    break
                  }
                  return e.abrupt("return", null);
                case 9:
                  return (r = a.cloneData(r))._trainNo = r.trainCode, r._depDateTime = r.depDate + " " + r.depTime, r._arrDateTime = r.arrDate + " " + r.arrTime, 0 === (o = Math.floor(r.runTimeMin / 60) + "时" + r.runTimeMin % 60 + "分").indexOf("0时") && (o = o.substring(2)), o.indexOf("时0分") > 0 && (o = o.substring(0, o.indexOf("时") + 1)), r._usedTime = o, s = (r.feature.trainFlag || "").split(","), r._trainFlags = s, r._isFuXin = s.indexOf("1") > -1, r._isQuiet = s.indexOf("Q") > -1, r._isIntellect = s.indexOf("5") > -1, r.startMark = r.depStationName == r.startStationName, r.endMark = r.arrStationName == r.endStationName, r.depCountryCode && r.arrCountryCode && ("CHN" == r.depCountryCode && "CHN" != r.arrCountryCode ? (r.depTimeTag = "北京时间", r.arrTimeTag = "当地时间") : "CHN" != r.depCountryCode && "CHN" == r.arrCountryCode && (r.depTimeTag = "当地时间", r.arrTimeTag = "北京时间")), e.abrupt("return", r);
                case 26:
                case "end":
                  return e.stop()
              }
            }), n, a)
          })))()
        },
        setTrainXData: function(e) {
          this.setData({
            "trainX.bannerShow": !0,
            "trainX.odPair.ticketPrice": e.minPrice || void 0,
            "trainX.odPair.departureStationCode": e.depStationCode,
            "trainX.odPair.arrivalStationCode": e.arrStationCode,
            "trainX.odPair.departureDate": e.depDate,
            "trainX.odPair.departureCityName": e.depCityName,
            "trainX.odPair.departureCity": e.depCityName,
            "trainX.odPair.arrivalCityName": e.arrCityName,
            "trainX.odPair.arrivalCity": e.arrCityName,
            "trainX.odPair.departureStationName": e.depStationName,
            "trainX.odPair.departureStation": e.depStationName,
            "trainX.odPair.arrivalStationName": e.arrStationName,
            "trainX.odPair.arrivalStation": e.arrStationName,
            "trainX.traceInfo.rootPageName": "cxq",
            "trainX.traceInfo.rootPageCode": "cxq",
            "trainX.pageSource": "TrainDetail"
          })
        },
        trainXclose: function() {
          this.setData({
            "trainX.show": !1
          })
        },
        trainXbannerShow: function(e) {
          if (this.data.revSeats.length > 0 && e && e.detail) {
            var t = this.data.revSeats,
              i = !0,
              a = !1,
              n = void 0;
            try {
              for (var r, o = t[Symbol.iterator](); !(i = (r = o.next()).done); i = !0) {
                if (r.value.num > 0) {
                  this.setData({
                    "trainX.bannerShow": !0
                  });
                  break
                }
              }
            } catch (e) {
              a = !0, n = e
            } finally {
              try {
                !i && o.return && o.return()
              } finally {
                if (a) throw n
              }
            }
          } else this.setData({
            "trainX.bannerShow": !1
          })
        },
        trainXbannerClick: function() {
          this.setData({
            "trainX.show": !0
          })
        },
        trainXbannerPop: function(e) {
          this.setData({
            "trainX.bannerPopCanShow": e && e.detail || !1
          }), "A" == this.shengqianB15yingxiaotanchuang && this.canShowTrainXAlert() && this.setData({
            "trainX.bannerPopShow": !0
          })
        },
        trainXBannerPopClose: function() {
          this.setData({
            "trainX.bannerPopShow": !1
          })
        },
        trainXparticipate: function() {
          wx.showToast({
            title: "任务领取成功",
            icon: "none",
            duration: 2e3
          })
        },
        extendOptions: function(e, t) {
          var i = encodeURIComponent,
            a = {
              fromCity: i(t.depStationName),
              toCity: i(t.arrStationName),
              trainNo: t._trainNo,
              trainLongNo: t.trainNo
            };
          Object.assign(e, a), this.options = e
        },
        getOptsTrain: function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            t = e || this.options,
            i = t.train;
          if (!i) return null;
          if (this._trainStr !== i) {
            try {
              this._train = JSON.parse(decodeURIComponent(i))
            } catch (e) {
              return console.error("convert train", e), null
            }
            this._trainStr = i
          }
          return this._train
        },
        initTrain: function(t) {
          var i = this;
          return n(e().mark((function a() {
            var n, r, o, s, u, c, l, h, p, y, T, S, C, b, D, x, k, P, _, I, B, A, E, L, M, O;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return n = {}, r = t.trainId, i.data.isDuomaiSearch && (r = null, n.buyMoreFlag = !0, n.onlyTrain = !0), r ? n.trainId = r : (o = decodeURIComponent, s = i.getOptsTrain(t), u = i.data.queryDateF, c = void 0, l = void 0, h = void 0, p = void 0, (s || {}).trainno ? (c = s.trainno, l = s.TrainLongNo, h = s.fmcity, p = s.tocity) : (c = t.trainNo, l = t.trainLongNo, h = o(t.fromCity), p = o(t.toCity)), i.data.isDuomaiSearch && i.data.duomaiItem && (h = 5 == i.data.duomaiItem.flag ? i.data.duomaiItem.maxFromStation : i.data.duomaiItem.From, p = 4 == i.data.duomaiItem.Type ? i.data.duomaiItem.MiddleStation : i.data.duomaiItem.To), Object.assign(n, {
                    trainCode: c,
                    trainNo: l || "",
                    depDate: u,
                    depStation: h,
                    arrStation: p,
                    abTest: "A",
                    tmpVersion: 2
                  })), e.next = 6, i.getTrainDetail(n, !0);
                case 6:
                  if (((y = e.sent) || {}).id) {
                    e.next = 9;
                    break
                  }
                  return e.abrupt("return", !1);
                case 9:
                  if (!i.data.noGrab) {
                    e.next = 19;
                    break
                  }
                  if (T = y.limiter || {}, S = T.saleState, C = T.saleFlags, ![f.LimiterSaleState.NotSale, f.LimiterSaleState.TemporarySale].includes(S)) {
                    e.next = 16;
                    break
                  }
                  return i._preGrabFlag = !0, e.abrupt("return", !1);
                case 16:
                  if (S != f.LimiterSaleState.Normal || !(C || []).includes(f.LimiterSaleState.NOTICKET)) {
                    e.next = 19;
                    break
                  }
                  return i._noTicketFlag = !0, e.abrupt("return", !1);
                case 19:
                  return e.t0 = d.default, e.next = 22, v.getConfiguration("GrabLimitHour");
                case 22:
                  return e.t1 = e.sent, i._grabLimitHour = e.t0.getVal.call(e.t0, e.t1, "iTrainConfig.GrabLimitHour"), b = "false" != t.isWorkTime, N = decodeURIComponent(t.serverTime) || g.format(new Date, "yyyy-MM-dd hh:mm:ss"), D = [y.depStationName, y.arrStationName], x = D.some((function(e) {
                    return e && e.indexOf("香港") > -1
                  })), k = b, P = m.getDateTime(N), _ = i.data.nightObj.end, I = i.data.nightObj.version, B = y.trainCode && y.trainCode.match(/^[A-Z]/), A = B && ["K", "T", "Z", "D", "G", "C"].includes(B[0]), E = {
                    tdInfo: y,
                    isStopSale: 1 == y.limiter.saleState,
                    noResult: !1,
                    trainData: i.getTrainData(P, y),
                    noTicketSeatNum: i.getNoTicketSeatNum(y),
                    isLess2hour: i.lessThan2hours(y._depDateTime),
                    isWork: k,
                    train: i.convert2Train(y),
                    BeginType: t.BeginType,
                    BeginId: t.BeginId,
                    ArrType: t.ArrType,
                    ArrId: t.ArrId,
                    BeginBizType: t.BeginBizType,
                    ArrBizType: t.ArrBizType,
                    fromCityName: t.fromCityName,
                    toCityName: t.toCityName,
                    loveCare: w.globalData.train.isCareMode || !k && "1" != t.nightListToDetail,
                    isHKb: x && k && w.globalData.train.HKGuideDeskSwitch,
                    isHkStation: x,
                    wxstudentV2: !!w.globalData.train.wxstudentV2,
                    "nightObj.disable12306": I && "A" != I,
                    isFitTrainType: A
                  }, t.h != f.HModes.h9 || E.loveCare || x || (E.revision3 = !0, E.revision4 = !0, E.templateVersion = "revision4", E.pageStyle = "height: 100vh; overflow: hidden;"), _ && (E["nightObj.tip"] = "", I && (E["nightObj.tip"] = "A" != I ? "当前为12306官方系统维护时间段，" + _ + "后恢复正常运行，您可选择12306夜间预约购票或夜间有票立即出" : "当前为12306官方系统维护时间段，您可选择夜间预约购票，订单将在" + _ + "后出票。", L = g.parseDate(y._depDateTime + ":00").getTime(), M = m.getServerDate().getTime(), 18e5, 18e5 >= L - M && (E["nightObj.disable12306"] = !0, E["nightObj.tip"] = "当前为12306官方系统维护时间段，" + _ + "后恢复正常运行"), O = i.nightLessThanTimes(y._depDateTime, 30), "A" == I && (E["nightObj.disable12306"] = O))), i.setData(E, (function() {
                    i.checkCrossBorderStation()
                  })), i.extendOptions(t, y), e.abrupt("return", !0);
                case 40:
                case "end":
                  return e.stop()
              }
            }), a, i)
          })))()
        },
        nightLessThanTimes: function(e, t) {
          e = e || this.data.tdInfo._depDateTime;
          var i = this.data.nightObj.end;
          return !!i && g.parseDate(e).getTime() - g.parseDate(g.format(m.getServerDate(), "yyyy-MM-dd") + " " + i).getTime() < 60 * t * 1e3
        },
        pushShowEvt: function() {
          var e = this.data,
            t = e.tdInfo,
            i = e.nightListToDetail,
            a = e.loveCare,
            n = e.duomaiItem,
            r = e.isStu,
            s = e.nearStartTip,
            u = e.isStopSale,
            c = e.hasPrebookSeat,
            l = e.revSeats,
            d = 0,
            h = (l || []).length;
          if (l.length) {
            var p = !0,
              f = !1,
              g = void 0;
            try {
              for (var y, T = l[Symbol.iterator](); !(p = (y = T.next()).done); p = !0) {
                y.value.showPreBookType && d++
              }
            } catch (e) {
              f = !0, g = e
            } finally {
              try {
                !p && T.return && T.return()
              } finally {
                if (f) throw g
              }
            }
          }
          var v = this.options,
            S = {
              dptloc: t.depStationName,
              arrloc: t.arrStationName,
              endtime: t._arrDateTime,
              statime: t._depDateTime,
              trainno: t._trainNo,
              usedtimeps: t.runTimeMin,
              isLogin: D.getTrainLogged(),
              seatinfo: this.data.seats.map((function(e) {
                return e.name + "-" + e.price + "-" + e.num + "-" + e._btnText
              })).join("|"),
              uuid: this.uuid,
              isNightTime: i ? 1 : 0,
              isAppointment: c ? 1 : 0,
              isDuoMai: v.isDuomai || 0,
              dmRefid: v.dmRefid || "",
              refid: v.refid || "",
              outrefid: v.outRefid || "",
              isCareMode: a ? 1 : 0,
              isPointAvailable: "Y" == v.payByPoint ? 1 : 0,
              duomaitype: n && n.flag || "",
              isStudentTicket: r ? 1 : 0,
              isDepartureApproaching: s ? 1 : 0,
              isNoSelling: u ? 1 : 0,
              onlyShareFrom: v.onlyShareFrom,
              onlyShareKey: v.onlyShareKey,
              isStudentAppointment: r && c ? 1 : 0,
              isWorkerAppointment: !r && c ? 1 : 0,
              appointmentSeatNum: h + "," + d
            };
          m.pushEvent("wx-cxq-show", S), v.detailActive && m.pushEvent("裂变_ccxq_show", {
            "实验号": "20251208_invite_hy_zyq",
            "实验分组": v.detailActive,
            fromid: v.onlyShareKey
          }), t._isFuXin && m.pushEvent("ccxq-lcxx-show"), this.autoLoginPromise && this.autoLoginPromise.then((function(e) {
            var t = m.getStorage("train_kyfwResultNew");
            m.pushEvent("xqy_12306autoLogin_show", o({}, S, {
              isSuccess: e ? "Y" : "N",
              autoLoginCode: t && t.code,
              isVerification: w.globalData.train.jumped_autologin_verify ? "Y" : "N"
            }))
          }))
        },
        showPriceDetail: function(e) {
          var t, i = e.currentTarget.dataset.index;
          t = this.data.seats[i], this.showPrice(t);
          m.pushEvent("ccxqy-wpxq-click", {
            ab: "A"
          })
        },
        showPrice: function(e) {
          this.setData({
            seatPriceDetail: e
          });
          var t = this.selectComponent("#pricePop");
          t && t.setConfig({
            title: "座席价格"
          }).show()
        },
        getCurrentPageUrlWithArgs: function(e) {
          e = e || 1;
          var t = getCurrentPages(),
            i = t[t.length - e],
            a = i.route,
            n = i.options,
            r = "/" + a + "?";
          for (var o in n) {
            r += o + "=" + n[o] + "&"
          }
          return r.substring(0, r.length - 1)
        },
        duomaiSearch: function(e) {
          if (e && "duomaiSearch" == e.type) {
            var t = e.detail || {},
              i = t;
            if (t.combinationType) {
              var a = (t.tickets || {}).recommendedSeat,
                n = void 0 === a ? {} : a,
                r = "BuyLessTicket" === t.combinationType;
              i = {
                originTrainSign: this.data.tdInfo.sign || "",
                Type: r ? 4 : 3,
                Title: t.trainNo + (r ? " 补票几站" : "多买几站"),
                TagList: ["原直达车次"],
                FromTime: r ? t.fromTime : 3 == n.flag ? n.departureStartTime : t.fromTime,
                ToTime: r ? t.toTime : 2 == n.flag || 5 == n.flag ? n.toTime : t.toTime,
                FromDateTime: r ? t.fromDateTime : 3 == n.flag ? n.fromDataTime : t.fromDateTime,
                ToDateTime: r ? t.toDateTime : 3 == n.flag ? n.toDateTime : t.toDateTime,
                From: r ? t.fromStation : 3 == n.flag ? n.maxToStation : t.fromStation,
                fromCity: t.fromCity,
                fromCityId: t.fromCityId,
                To: r ? t.toStation : 2 == n.flag || 5 == n.flag ? n.maxToStation : t.toStation,
                toCity: t.toCity,
                toCityId: t.toCityId,
                TrainNo: t.trainNo,
                MiddleStation: 1 == n.flag ? n.midToStation || n.maxToStation : 2 == n.flag || 5 == n.flag ? t.toStation : 3 == n.flag ? t.fromStation : n.maxToStation,
                diffSequence: n.diffSequence,
                TimeContent: (1 == n.flag ? "补票" : "多买") + n.diffSequence + "站",
                TimeContentInt: t.runTimeSpan,
                Price: n.price.replace(".0", ""),
                PayUponArrivalType: 1 == n.flag ? 1 : 2 == n.flag ? 3 : 2,
                Content: 1 == n.flag ? "建议您先购买@" + t.fromStation + "-" + (n.midToStation || n.maxToStation) + "@，剩余" + n.diffSequence + "站向乘务员补票" : "建议您多买" + n.diffSequence + "站，购买@" + (3 == n.flag ? n.maxToStation : t.fromStation) + "-" + (2 == n.flag ? n.maxToStation : n.toStation) + "@，在@" + (2 == n.flag ? t.toStation : 3 == n.flag ? t.fromStation : n.maxToStation) + "@" + (2 == n.flag ? "下" : "上") + "车",
                MiddleStationTime: r ? n.toTime : 2 == n.flag || 5 == n.flag ? t.toTime : 3 == n.flag ? t.fromTime : n.toTime,
                itemId: t.itemId,
                itemIdWithDate: t.itemId + this.data.queryDateF,
                buyMoreSeat: (t.__render || {}).tickets || [],
                tickets: t.tickets,
                CrossDay: t.day,
                dmRefid: t.dmRefid,
                flag: n.flag,
                totalUsedTime: d.default.tTimeFormat(t.runTimeSpan),
                fromDateTimeStr: 3 == n.flag ? n.fromDateTime : t.fromDateTime,
                MiddleStationTimeStr: r ? n.toTime : 2 == n.flag || 5 == n.flag ? t.toDateTime : 3 == n.flag ? t.fromDateTime : n.toDateTime,
                _pageFrom: 1,
                _traceId: t._traceId || "",
                transferPlanId: t.transferPlanId || "",
                position: t.position,
                requestid: t.requestid,
                afterDiffSequence: n.afterDiffSequence,
                beforeDiffSequence: n.beforeDiffSequence,
                maxFromStation: n.maxFromStation,
                maxFromStationCode: n.maxFromStationCode,
                maxFromTime: n.departureStartTime,
                recommendedSeatInfo: n.seatName + "-" + n.price + "-" + n.payMoreMoney
              }
            }
            if (e.getParam) return i;
            this.setData({
              duomaiItem: i
            });
            var o = {
              duomaiItem: i
            };
            getApp().globalData.train = getApp().globalData.train || {}, getApp().globalData.train.duomaiOrderData = o;
            var s = 1 == e.from ? 2 : 1,
              u = i.dmRefid || "";
            wx.navigateTo({
              url: this.getCurrentPageUrlWithArgs(s) + "&isDuomai=1&dmRefid=" + u
            })
          }
        },
        clearHxDuomaiTrainCache: function(e) {
          e && (S.clearSeatPasswayShelfProducts(e), C.clearStore(e + "_trainDetail"), C.clearStore(e + "_detail_duomaiOrderData"))
        },
        hxDuoMaigoBook: function(t) {
          var i = this;
          return n(e().mark((function a() {
            var n, r, o, s, u, c, l, h, p, f, g, y, T;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (n = t.detail || {}, r = n.trainInfo, o = n.shelfInfo, s = "查询异常，请稍后重试", u = i.duomaiSearch({
                      getParam: !0,
                      type: "duomaiSearch",
                      detail: r
                    })) {
                    e.next = 6;
                    break
                  }
                  return m.showToast(s), e.abrupt("return");
                case 6:
                  return i._hxDuomaiTrainId && r.trainId && i._hxDuomaiTrainId != r.trainId && i.clearHxDuomaiTrainCache(i._hxDuomaiTrainId), e.next = 9, i.getTrainDetail({
                    trainId: r.trainId,
                    onlyTrain: !0,
                    showLoading: !0
                  }, !0);
                case 9:
                  if (((c = e.sent) || {}).id) {
                    e.next = 13;
                    break
                  }
                  return m.showToast(s), e.abrupt("return");
                case 13:
                  if (i._hxDuomaiTrainId = c.id, l = d.default.getVal(r, "tickets.recommendedSeat.seatClassCode"), h = i.handleSort(c).find((function(e) {
                      return e.code == l
                    }))) {
                    e.next = 19;
                    break
                  }
                  return m.showToast(s), e.abrupt("return");
                case 19:
                  p = 2, f = "", g = "", o && o.data && (y = 0, "9504" == o.categoryType ? y = (o.extendInfo || {}).attach12306 ? 2 : 6 : "9049" == o.categoryType && (y = 8), y && (p = y, f = o.skuCode, g = o.shelfCode, i.setSeatPasswayShelfs2Store(c, h, y, o, !0))), C.setStore(c.id + "_detail_duomaiOrderData", {
                    duomaiItem: i.cloneData(u)
                  }), T = i.buildDuomaiBookUrlParams({
                    tdInfo: c,
                    type: p,
                    seat: h,
                    skuCode: f,
                    shelfCode: g,
                    refid: "2000915041"
                  }), wx.navigateTo({
                    url: "/page/mergeTrain/webapp/bookFirst/bookFirst" + T
                  });
                case 26:
                case "end":
                  return e.stop()
              }
            }), a, i)
          })))()
        },
        buildDuomaiBookUrlParams: function(e) {
          var t = e || {},
            i = t.tdInfo,
            a = t.type,
            n = t.seat,
            r = t.refid,
            o = t.skuCode,
            s = t.shelfCode,
            u = encodeURIComponent,
            c = n.cn.indexOf("卧") > -1,
            l = 6 != a && 2 != a || !c ? n.price : n.downPrice,
            d = m.toUrlArgs({
              isDuoMaiFlag: 1,
              stu: 1 == this.options.stu ? 1 : 0,
              refid: r,
              trainId: i.id,
              seatClassCode: n.code,
              fromCityCode: i.depStationCode,
              toCityCode: i.arrStationCode,
              buyTicketType: a,
              fromCity: u(i.depStationName),
              toCity: u(i.arrStationName),
              trainNo: i._trainNo,
              seatType: n.cn,
              arrTime: i.arrTime,
              dateTime: u(i._depDateTime),
              newPrice: l > 0 ? l : 0,
              trainType: i.type,
              ticketsNum: n.seats,
              toTime: u(i._arrDateTime),
              newPriceStu: n.price_stu > 0 ? n.price_stu : 0,
              trainLongNo: i.trainNo,
              runtime: i.runTimeMin,
              outRefid: this.options.outRefid || "",
              downPrice: n.downPrice,
              upPrice: n.price,
              skuCode: o,
              startMark: i.startMark ? 1 : 0,
              endMark: i.endMark ? 1 : 0,
              shelfCode: s,
              templateVersion: this.data.templateVersion,
              h: this.options.h || "",
              dzkpType: a,
              stayTime: ((new Date).getTime() - this.entryTime).toString(),
              payByPoint: i.feature.payByPoint
            });
          return this.data.nightListToDetail && (this.data.nightObj.tip = "", d += "&nightObj=" + JSON.stringify(this.data.nightObj)), d
        },
        getTrainData: function(e, t) {
          var i = this.cloneData(this.data.trainData),
            a = g.parseDate(t.depDate);
          i.fromDate = g.format(a, "MM月dd日") + " " + m.getDateAssistStr(e, a), i.fromDateCn = g.format(a, "yyyy-MM-dd") + " " + t.depTime + ":00", i.fromTime = t.depTime;
          var n = m.getDateTime(t._arrDateTime);
          return i.toDate = g.format(n, "MM月dd日") + " " + m.getDateAssistStr(e, n), i.toDateCn = g.format(n, "yyyy-MM-dd") + " " + t.arrTime + ":00", i.toTime = t.arrTime, i.trainNo = t._trainNo, i.fromName = t.depStationName, i.toName = t.arrStationName, i
        },
        setSeats: function() {
          var e = this,
            t = m.getDateTime(N || g.format(new Date, "yyyy-MM-dd hh:mm:ss")),
            i = this.data,
            a = i.tdInfo,
            n = i.isStopSale,
            r = i.nightListToDetail,
            o = (i.isHKb, this.handleSort(a)),
            s = [],
            u = this._queryDate,
            c = g.parseDate(a._depDateTime),
            l = this.options.fromSource,
            h = a.limiter.saleState,
            p = a.limiter.limitDate;
          if (p && ("2" == h || "3" == h)) {
            var f = g.parseDate(p);
            p = g.format(f, "MM-dd hh:mm")
          }
          var y = w.globalData.train.Appointment12306Switch,
            T = "A" == this.data.zrqpGroup,
            v = !1;
          for (var S in o) {
            var b = o[S],
              x = {
                dptloc: a.depStationName,
                arrloc: a.arrStationName,
                endtime: a._arrDateTime,
                startime: a._depDateTime,
                trainno: a._trainNo,
                usedtimeps: a.runTimeMin,
                isLogin: D.getTrainLogged(),
                seatinfo: b.cn + "-" + b.price + "-" + b.seats,
                uuid: this.uuid,
                unionId: m.getStorage('"tongcheng.unionid"') || "",
                requistId: this.uuid,
                isNightTime: r ? 1 : 0
              };
            b._number = this.getSeatNumStr(b.seats), b._btnText = "预订", b._btnTextV3 = "订", b._saleFlag = h;
            var k = function() {
              b._type = P.disabled
            };
            b.showPreBookType = !1;
            var _ = this.data.isStu ? "student" : "worker";
            if (t >= c) k();
            else if (m.dateMinus(u, m.getDateOnly(t)).day > 29 || ["2", "3"].includes(h))
              if (1 == l) k(), b._btnText = "未开售", b._btnTextV3 = "抢";
              else {
                if (b._type = P.preRob, b._preRobText = "3" == h ? "暂售至" + p.replace("-", "月").replace(" ", "日").split("日")[0] + "日，可预约抢票，开售自动抢" : "该车次" + p.replace("-", "月").replace(" ", "日") + "开售，您可预约抢票", w.globalData.train.isCareMode || this.data.loveCare ? b._btnText = "预约抢票" : b._btnText = "预约", T && (b._showBtnText = "预约"), b._btnTextV3 = "预约", y && b.prebookAbleType && b.prebookAbleType.split(",").indexOf(_) > -1 && (b.showPreBookType = !0, v = !0), v) {
                  var I = d.default.getVal(a, "limiter", {}).limitDate;
                  b._preGrabDate = g.format(g.parseDate(m.getNewTime(I, -1)), "MM月dd日");
                  var B = w.globalData.train.wxstudentV2 && b._preGrabDate;
                  b._preRobText = B ? "现在下单预约，预计" + b._preGrabDate + "可查看结果" : "正常" + g.format(g.parseDate(I), "MM月dd日hh:mm") + "开售，立即下单，提前兑现车票"
                }
                x.isSale = !1, this.setPoint("wx-stdccxqqiangpiao-show", JSON.stringify(x)), this.setData({
                  isPreRob: !0,
                  preRobText: b._preRobText,
                  hasPrebookSeat: v,
                  preRobDate: b._preGrabDate
                })
              }
            else if (0 == b.num)
              if (1 == l) k(), b._btnText = "售完", b._btnTextV3 = "售完";
              else {
                b._type = P.rob;
                var A = !0;
                if (this.data.isLess2hour) this.lessThanTimes(a._depDateTime, 10) && (A = !1);
                A ? (b._btnText = 1 == b.houBuSeatFlag ? "候补抢票" : "抢票", x.isSale = !0, this.setPoint("wx-stdccxqqiangpiao-show", JSON.stringify(x))) : (b._bupiao = !0, b._btnText = "抢票", this.setPoint("wx-stdccxqbupiao-show", JSON.stringify(x))), T && (b._showBtnText = "抢票"), b._btnTextV3 = "抢", this.data.noGrab && (k(), b._btnText = "售罄", b._btnTextV3 = "售罄", b._showBtnText = "")
              }
            else b._type = P.book;
            n && (k(), b._btnText = "停售", b._btnTextV3 = "停售", b._showBtnText = ""), s.push(b)
          }
          if (s.length < 1) this.setData({
            noResult: !0
          });
          else {
            var E = this.handleIncrements(a, s),
              L = C.getStore(a.id + "_grabTextConfig") || {},
              M = L.grabConfig || {},
              O = L.reserveGrabConfig || {},
              U = L.alternateGrabConfig || {};
            T && (U.title = M.title = "抢票", U.content = M.content = "12306官方候补+余票监控", O.title = "预约抢票", O.content = "可先预约，开售自动抢"), v && (O.topContent = (this.data.isStu ? "学生票" : "") + "可提前1天预约出票，未约上开售后自动抢");
            var q = L.zigouConfig || {};
            if (this.data.isHKb) {
              var R = !0,
                G = !1,
                F = void 0;
              try {
                for (var V, j = E[Symbol.iterator](); !(R = (V = j.next()).done); R = !0) {
                  var H = V.value;
                  if ("sameTrain" == H._type) {
                    this.data.revCurrSeatIdx = H._revIndex;
                    break
                  }
                }
              } catch (e) {
                G = !0, F = e
              } finally {
                try {
                  !R && j.return && j.return()
                } finally {
                  if (G) throw F
                }
              }
            }
            this.setDefaultSeatFn = function() {
              var t = E[e.data.revCurrSeatIdx];
              e.revChooseSeat({
                currentTarget: {
                  dataset: {
                    revindex: t._revIndex,
                    index: t._index,
                    isDefault: !0
                  }
                }
              })
            }, console.log("revSeats", E);
            var X = null;
            if (this.data.isPreRob && 1 == this.options.preGrabDuoMai && w.globalData.train.preGrabDuoMai) {
              var z = "";
              if ((X = JSON.parse(JSON.stringify(w.globalData.train.preGrabDuoMai))).saleDateTime) {
                var J = m.getDateTime(X.saleDateTime),
                  K = J.getHours(),
                  W = J.getMinutes();
                K && (z += K + "点"), W && (z += (W = 10 > W ? "0" + W : W) + "分")
              }
              X.formatSaleDateTime = z, X.isOpen = !0, m.pushEvent("traindetail-QPduomai-show")
            }
            this.setData({
              seats: s,
              revSeats: E,
              revGrabTextCfg: M,
              revPreGrabTextCfg: O,
              revHoubuTextCfg: U,
              revZigouTextCfg: q,
              revCurrSeat: E[this.data.revCurrSeatIdx],
              noResult: !1,
              preDuoMaiData: X
            }), this.initBaseSeatInfo(E)
          }
          v && y && m.pushEvent("12306AppointmentTipsTrainDetail-show"), this.getTimeConfig(), this.setData({
            showSeatsConfig: !0
          }), this.setHighPoit(1), this.setHighPoit(2)
        },
        getMiniPrice: function(e) {
          var t = 0;
          if (!e) return t;
          var i = !0,
            a = !1,
            n = void 0;
          try {
            for (var r, o = e[Symbol.iterator](); !(i = (r = o.next()).done); i = !0) {
              var s = r.value;
              (s.price < t || !t) && (t = s.price)
            }
          } catch (e) {
            a = !0, n = e
          } finally {
            try {
              !i && o.return && o.return()
            } finally {
              if (a) throw n
            }
          }
          return t
        },
        initBaseSeatInfo: function(e) {
          if (e.length) {
            var t = e[0];
            if (e.length > 1) {
              var i = e.filter((function(e) {
                return "无座" != e.cn && e.price >= 0
              }));
              if (!i.length) return;
              t = i.reduce((function(e, t) {
                return e.price < t.price ? e : t
              }), i[0])
            }
            this.setData({
              lowerPriceSeat: t
            })
          }
        },
        setNewSeat: function(e, t, i) {
          if (!e.num)
            for (var a = 0; a < t.length; a++)
              if (t[a].num) {
                t[a].open = this.revCurrSeatOpen, this.setData({
                  revCurrSeatIdx: a,
                  revCurrSeat: t[a]
                });
                break
              }
        },
        setDuomaiSeat: function() {
          var e = this.data,
            t = e.isDuomaiSearch,
            i = e.duomaiItem,
            a = e.revSeats,
            n = e.revCurrSeat;
          if (t) {
            var r = m.shortObj(i, "tickets.recommendedSeat");
            if (r && a.length && (!n || n.code != r.seatClassCode)) {
              var o = a.find((function(e) {
                return e.code == r.seatClassCode
              }));
              this.data.noGrab && o.num <= 0 || o && this.revChooseSeat({
                currentTarget: {
                  dataset: {
                    revindex: o._revIndex,
                    index: o._index,
                    isDefault: !0,
                    num: o.num
                  }
                }
              })
            }
          }
        },
        callSetDefaultSeatFn: function() {
          this.setDefaultSeatFn && (this.setDefaultSeatFn(), this.setDefaultSeatFn = null)
        },
        getSeatNumStr: function(e) {
          return w.globalData.train.isCareMode || this.data.loveCare || this.data.revision4 ? "21" == e ? "有票" : e + "张" : this.data.revision3 ? "21" == e ? "有" : e + "张" : "21" == e ? "有票" : 10 > e && e > 0 ? "仅剩" + e + "张" : e + "张"
        },
        handleIncrements: function(e, t) {
          for (var i = this, a = [], n = 0; n < t.length; n++) {
            var r = t[n];
            r._index = n, r._revIndex = n, r._isStu = this.data.stuTipConfig.seatNameArr.includes(r.cn), a.push(r)
          }
          var o = C.getStore(e.id + "_increment") || {},
            s = function(e) {
              for (var t = 0; t < a.length; t++) {
                var i = a[t];
                if (i.price > e.price || "无座" === i.cn) return a.splice(t, 0, e), t
              }
              return a.push(e), a.length - 1
            },
            c = o.combinationPlanData || {},
            l = c.planIndex,
            d = void 0 === l ? -1 : l,
            h = c.selectSeat,
            p = void 0 === h ? -1 : h,
            f = c.combinationPlans,
            g = c.tabs,
            m = c.ticketScene;
          this.setData({
            ticketScene: m + ""
          }), this.data.revision4 || (f = (f || []).filter((function(e) {
            return e && "TRANSFER" == e.projectCategory
          })), g = []);
          var y = f && f.length > 0,
            T = function() {
              if (!y) return !1;
              var e = i.data.revCurrSeatIdx;
              return d > -1 && (a.splice(d, 0, {
                _type: "sameTrain",
                num: 1
              }), p > -1 && (e = p)), i.setData({
                revCurrSeatIdx: e,
                hxCombinationPlans: o.combinationPlanData
              }), !0
            }(),
            v = function(a) {
              if (a || i.data.revision3) return !1;
              var n = i._shelfs.find((function(e) {
                  return "1" == e.shelfType
                })),
                r = n && n.productCategories.find((function(e) {
                  return "9503" == e.categoryType
                })),
                o = null;
              if (r) r.products.length > 0 && (r.products[0].shelfCode = n.shelfCode);
              else if (n && n.productCategories) {
                var u = !0,
                  c = !1,
                  l = void 0;
                try {
                  for (var d, h = n.productCategories[Symbol.iterator](); !(u = (d = h.next()).done); u = !0) {
                    var p = d.value;
                    if ("9049" == p.categoryType) {
                      if ((o = p.products.filter((function(e) {
                          return (e.extendInfo.subSkuInfos || []).some((function(e) {
                            return ["9503"].includes(e.cateCode)
                          }))
                        }))) && o.length > 0) {
                        o.shelCode = n.shelfCode;
                        break
                      }
                      o = null
                    }
                  }
                } catch (e) {
                  c = !0, l = e
                } finally {
                  try {
                    !u && h.return && h.return()
                  } finally {
                    if (c) throw l
                  }
                }
              }
              var f = r && i.getTopPsInfo(r.products[0], t) || o && i.getTopPsInfo(o[0], t);
              if (!f) return !1;
              var g = {
                  sleepDownConfig: {
                    IsShow: !0
                  },
                  topPsInfo: f
                },
                m = f.seat.num,
                y = {
                  _type: "berthDown",
                  cn: f.mainTitle,
                  name: f.mainTitle,
                  price: f.TicketAmt,
                  num: m,
                  _number: 20 >= m ? "余票紧张" : i.getSeatNumStr(m)
                };
              return g.revCurrSeatIdx = s(y), i.setData(g), r ? i.setSeatPasswayShelfs2Store(e, f.seat, 7, r.products[0]) : i.setSeatPasswayShelfs2Store(e, f.seat, 7, o[0]), !0
            }(T);
          v && this.sleepDownEVS("yingwoxiapu-show");
          var S = function() {
            if (!i.isHightValueUser) return !1;
            var e = [u.tEnum.SEAT_CLASS_CODE_ENUM.SWZ, u.tEnum.SEAT_CLASS_CODE_ENUM.YDZ],
              t = -1;
            return e.forEach((function(e) {
              t > -1 || a.forEach((function(i, a) {
                i.code === e && i.num > 0 && (t = a)
              }))
            })), t > -1 && (i.setData({
              revCurrSeatIdx: t
            }), !0)
          }();
          g && g.length && (g.forEach((function(e) {
            a.push({
              _type: "hxPlanTab",
              category: e.type,
              num: 1
            })
          })), this.setData({
            hxPlanTabData: g
          }));
          for (var b = 0; b < a.length; b++) a[b]._revIndex = b;
          if (!S && !T && !v && p > -1 && this.setData({
              revCurrSeatIdx: p
            }), this.data.noGrab) {
            var D = a[this.data.revCurrSeatIdx];
            if (D && D.num <= 0) {
              for (var w = -1, x = null, k = 0; k < a.length; k++) {
                var P = a[k];
                P.num > 0 && (null === x || P.price < x) && (x = P.price, w = k)
              }
              w > -1 && this.setData({
                revCurrSeatIdx: w
              })
            }
          }
          return a
        },
        handleSort: function(e) {
          var t, i = this,
            a = [],
            n = e.trainAvs,
            r = function() {
              if (!n[s]) return "continue";
              var e = n[s],
                r = "";
              if (!i.data.isStu && !i.data.loveCare && e.seatPrices && w.globalData.train.showSeatsDiscount) {
                var c = Object.keys(e.seatPrices).map((function(t) {
                  return e.seatPrices[t]
                }));
                c.length && (r = 1 == c.length ? (c[0] || {}).discount : (c.find((function(e) {
                  return e && 2 == e.seatCode
                })) || {}).discount)
              }
              return "无座" == (u = Object.assign(o({
                cn: e.seatClassName,
                name: e.seatClassName,
                code: e.seatClassCode,
                state: 1,
                isOrder: "1",
                grabOrderType: 0,
                downPrice: e.downPrice,
                houBuSeatFlag: e.candidate ? "1" : "0",
                midPrice: e.midPrice,
                num: e.num || 0,
                price: e.price,
                price_stu: "A" == w.globalData.train.newStudentPrice ? e.stuPrice : e.priceStu,
                seats: String(e.num || 0),
                upPrice: e.upPrice
              }, i.handleWopuStuprice(e), {
                prebookAbleType: e.prebookAbleType,
                minDiscount: r
              }))).cn ? (t = u, "continue") : void a.push(u)
            };
          for (var s in n) {
            var u;
            r()
          }
          return a.sort((function(e, t) {
            return e.price > t.price ? 1 : e.price == t.price ? 0 : -1
          })), t && a.push(t), a
        },
        grabJumpFn: function(e, t, i) {
          if (this.data.isDuomaiSearch) e && e();
          else {
            var a = this.selectComponent("#travelRecommendNew");
            a ? a.showPop(t, e, i) : e && e()
          }
        },
        getBdUuid: function(e) {
          var t = (new Date).getTime();
          return (e || "xxxxxxxx-xxxx-xxxx-yxxx-xxxxxxxxxxxx").replace(/[xy]/g, (function(e) {
            var i = (t + 16 * Math.random()) % 16 | 0;
            return t = Math.floor(t / 16), ("x" === e ? i : 3 & i | 8).toString(16)
          }))
        },
        goToLogin: function() {
          var e = this;
          return new Promise((function(t) {
            var i = "/page/mergeTrain/12306/login/login",
              a = {
                seatPrice: e.getSeatPrice()
              };
            i += m.toUrlArgs(a), e.goLoginBack = function() {
              e.goLoginBack = null, t()
            }, wx.navigateTo({
              url: i
            })
          }))
        },
        seatBtnTap: function(t, i) {
          var a, r = this,
            o = this.data.seats;
          a = i ? null : t.currentTarget.dataset;
          var s = i || o[a.index],
            u = this.data,
            c = u.tdInfo,
            l = u.nightListToDetail,
            h = u.revision3,
            p = {
              dptloc: c.depStationName,
              arrloc: c.arrStationName,
              endtime: c._arrDateTime,
              startime: c._depDateTime,
              trainno: c._trainNo,
              usedtimeps: c.runTimeMin,
              isLogin: D.getTrainLogged(),
              seatinfo: s.cn + "-" + s.price + "-" + s.seats,
              uuid: this.uuid,
              unionId: m.getStorage("tongcheng.unionid") || "",
              shelfItemList: this.shelfItemList || [],
              isNightTime: l ? 1 : 0,
              isCareMode: this.data.loveCare ? 1 : 0
            };
          if (s._type != P.disabled) {
            if (h) {
              var g = this.selectComponent("#exGoodsPop");
              g && g.hide()
            }
            var y = c._depDateTime;
            if (this.data.loveCare && this.data.isWork && m.pushEvent("caremode-ccxqy-seat-click", p), m.pushEvent("ccxqy-seat-click", p), s._type == P.rob || s._type == P.preRob) {
              s._type == P.rob && this.setHighPoit(3, s);
              var T = "A" == this.data.zrqpGroup,
                v = null;
              if (T && a && (v = a.sku || a.opt)) {
                w.globalData.train.identificationCode = v.identificationCode;
                var S = v.Position || 1;
                this.goodsPoint("wx-train-product-click", [v]), (v = this.cloneData(this.getSeatPasswayShelfs(c, s, v.Type, v.skuCode) || [])[0]) && (v._position = S, v.freeLightSpeed = "MFJSB" == m.shortObj(v, "extendInfo.configTextList.sceneIdentification"))
              }
              v && (p.skucode = v.skuCode, p.spucode = v.spuCode, p.categoryType = v.categoryType, p.shelfcode = v.shelfCode, w.globalData.train.routeName = v.productName || "抢票"), this.grabJumpFn(function() {
                var t = n(e().mark((function t(i) {
                  var a, n, o, u, l, h, g, S, b;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        if (p.isSale = s._type != P.preRob, v ? (a = "", r.checkCateCode(v, "9524") ? a = "ccxqy-qbdbptongdao-click" : r.checkCateCode(v, "9513") && (a = "wx-stdccxqzzqiangpiao-click"), a && m.pushEvent(a, p)) : m.pushEvent("wx-stdccxqqiangpiao-select", p), !s._bupiao || s._type != P.rob) {
                          e.next = 5;
                          break
                        }
                        return wx.showToast({
                          title: "因邻近发车时间无法抢票，请选择其他座席或其他出行方案",
                          icon: "none",
                          duration: 2e3
                        }), e.abrupt("return");
                      case 5:
                        if (n = "", 1 == s.grabOrderType && (n = "587677126"), n = r._isHXRefid ? r._refid : n, o = s._type == P.preRob ? "预约抢票" : 1 == s.houBuSeatFlag ? "候补抢票" : "抢票", u = r.getGrabUrl(c, s, y, n, o, i), "预约抢票" === o && (m.pushEvent("checiliebiao-dianjicheci-yuyueqiangpiao", {
                            scene: "h6"
                          }), r.revEvent("ccxqy-yyqptd-click")), "候补抢票" === o && r.revEvent("ccxqy-hbqptd-click"), "抢票" === o && (m.pushEvent("checiliebiao-dianjicheci-keqiangpiao", {
                            scene: "h6"
                          }), r.revEvent("ccxqy-tcqptd-click")), l = null, !T) {
                          e.next = 28;
                          break
                        }
                        if (u += "&zrqpGroup=" + r.data.zrqpGroup, v && (l = v), h = !1, (r.data.crossCountryType == f.CrossCountryType.Laos || l && l.freeLightSpeed) && (h = !0), !h && r.forceLoginAB && (l && l.extendInfo && !d.default.getVal(l, "extendInfo.attach12306") || (h = !0)), !h || D.getTrainLogged()) {
                          e.next = 27;
                          break
                        }
                        return r.setLoginEvtArg(l), e.next = 25, r.grabGoToLogin(s);
                      case 25:
                        if (D.getTrainLogged()) {
                          e.next = 27;
                          break
                        }
                        return e.abrupt("return");
                      case 27:
                        l && (u += "&hasSkuData=" + (l ? 1 : 0));
                      case 28:
                        C.setStore(c.id + "_detail_grab_sku", {
                          sku: l ? JSON.parse(JSON.stringify(l)) : null
                        }), g = {
                          url: u
                        }, s._type == P.preRob || (S = "wxccliebiao-qiangpiao-click", b = "", 1 == s.houBuSeatFlag && (S = "wxccliebiao-houbuqiangpiao-click", b = {
                          date: y
                        }), m.pushEvent(S, b)), wx.navigateTo(g);
                      case 31:
                      case "end":
                        return e.stop()
                    }
                  }), t, r)
                })));
                return function(e) {
                  return t.apply(this, arguments)
                }
              }(), s, {
                freeLightSpeed: v && v.freeLightSpeed
              })
            } else if (s._type == P.book) {
              if (m.pushEvent("wx-stdccxqbooking-select", p), 1 == this.options.fromSource) return void wx.navigateTo({
                url: this.getBasicBookUrl(c, s) + "&fromSource=1"
              });
              m.pushEvent("checixiangqin-zhankai", {
                scene: "h6"
              });
              var b = this.data.sellSolutionConfig[s.cn],
                x = this.data,
                k = x.h9slConfig,
                _ = x.revCurrSeat;
              if (b.length > 0 && !this.data.loveCare && !this.data.isHKb) {
                b.find((function(e) {
                  return 2 == e.Type
                })) && m.pushEvent("wx-stdccxq12306-show", p), b.find((function(e) {
                  return 6 == e.Type
                })) && this.setElePoint("mianheyantd-ccxq-show", s.price, p);
                var N = [];
                b.map((function(e) {
                  "CHANNEL_F" != e.interactionStyleCode && "CHANNEL_F2" != e.interactionStyleCode ? N.push(e) : "CHANNEL_F" != e.interactionStyleCode && "CHANNEL_F2" != e.interactionStyleCode || 2 != e.Type || N.push(e)
                })), N.length > 0 && N.forEach((function(e, t) {
                  e.Position = t + 1
                }));
                var I = !0,
                  B = !1,
                  A = void 0;
                try {
                  for (var E, L = N[Symbol.iterator](); !(I = (E = L.next()).done); I = !0) {
                    var M = E.value,
                      O = JSON.parse(JSON.stringify(p));
                    O.skucode = M.skuCode, O.spucode = M.spuCode, O.categoryType = M.categoryType, O.shelfCode = M.shelfCode, O.position = M.Position, O.isNightTime = this.data.nightListToDetail ? 1 : 0, 2 == M.Type && M.attach12306 && m.pushEvent("xqy-12306tongdao-show", O), 8 != M.Type || M.attach12306 || ("9049009" == M.spuCode ? this.setElePoint("mianheyantd-ccxq-show", s.price, O) : m.pushEvent("xqy-BJXtongdao-show", O))
                  }
                } catch (e) {
                  B = !0, A = e
                } finally {
                  try {
                    !I && L.return && L.return()
                  } finally {
                    if (B) throw A
                  }
                }
                var U = N;
                if (k && _ && _.open && k[_.cn]) {
                  U = U.concat(k[_.cn]);
                  var q = !0,
                    R = !1,
                    G = void 0;
                  try {
                    for (var F, V = k[_.cn][Symbol.iterator](); !(q = (F = V.next()).done); q = !0) {
                      var j = F.value,
                        H = JSON.parse(JSON.stringify(p));
                      H.skucode = j.skuCode, H.spucode = j.spuCode, H.position = j.Position, H.categoryType = j.categoryType, H.shelfCode = j.shelfCode, H.channel = j.mainTitle, m.pushEvent("xqy-12306zztongdao-show", H)
                    }
                  } catch (e) {
                    R = !0, G = e
                  } finally {
                    try {
                      !q && V.return && V.return()
                    } finally {
                      if (R) throw G
                    }
                  }
                }
                h ? setTimeout((function() {
                  r.goodsPoint("wx-train-product-show", b);
                  var e = b.filter((function(e) {
                    return "youxiangExchange" == e.identificationCode && e.salePrice
                  }));
                  r.goodsPoint("wx-train-HXP15HG-show", e)
                }), 0) : (U = U.filter((function(e) {
                  return !e.isAddDefault
                })), this.goodsPoint("wx-train-product-show", U));
                var X = b.filter((function(e) {
                  return !!e.stickText
                }));
                X.length && this.goodsPoint("wx-train-subordinate-show", X)
              } else if (this.data.loveCare || this.data.isHKb)
                if (this.data.isWork) {
                  var z = this.getBasicBookUrl(c, s) + "&h=2&buyTicketType=2";
                  if (this.data.isHKb && (z += "&isHK=1", this.hongKongTrainLoginAb && !D.getTrainLogged())) return void this.navigateToLogin(z, z);
                  wx.navigateTo({
                    url: z
                  })
                } else wx.navigateTo({
                  url: this.getBasicBookUrl(c, s) + "&buyTicketType=2&h=1"
                });
              else wx.navigateTo({
                url: this.getBasicBookUrl(c, s) + "&c=1&h=1"
              })
            }
          }
        },
        getGrabUrl: function(e, t, i, a, n, r) {
          var o = "",
            s = "";
          "预约抢票" == n && (s = "&noteTime=" + e.limiter.limitDate + "&qsGrab=1", this.data.preDuoMaiData && this.data.preDuoMaiData.isOpen && (s += "&preGrabDuoMai=1", a = this.data.preDuoMaiData.refid));
          (r || this.options.outRefid) && (o += "&outRefid=" + (this.options.outRefid || r));
          var u = 2;
          t._type == P.preRob ? (u = 1, 1 == t.houBuSeatFlag && (u = 3)) : 1 == t.houBuSeatFlag && (u = 3);
          var c = "/page/mergeTrain/skyline/grab/book/book";
          return (c += m.toUrlArgs({
            trainId: e.id,
            seatClassCode: t.code,
            student: this.data.isStu ? 1 : 0,
            grabType: u,
            refid: a,
            fromChannel: this.options.fromChannel || "",
            vipMilePromoCode: this.options.vipMilePromoCode || "",
            vipMilePromoSource: this.options.vipMilePromoSource || ""
          })) + (s + o + "&scene=h6")
        },
        getBasicBookUrl: function(e, t, i) {
          i = i || this.options.refid || "";
          var a = this.options.outRefid || "",
            n = encodeURIComponent,
            r = m.toUrlArgs({
              trainId: e.id,
              seatClassCode: t.code,
              fromCityCode: e.depStationCode,
              toCityCode: e.arrStationCode,
              seatType: t.cn,
              fromCity: n(e.depStationName),
              toCity: n(e.arrStationName),
              trainNo: e._trainNo,
              dateTime: n(e._depDateTime),
              arrTime: e.arrTime,
              newPrice: t.price > 0 ? t.price : 0,
              trainType: e.type,
              ticketsNum: t.seats,
              refid: i,
              outRefid: a,
              toTime: n(e._arrDateTime),
              payByPoint: e.feature.payByPoint,
              startMark: e.startMark ? 1 : 0,
              endMark: e.endMark ? 1 : 0,
              fromChannel: this.options.fromChannel || "",
              navTitle: this.data.isDuomaiSearch ? this.data.trainTopTitle : "",
              templateVersion: this.data.templateVersion,
              recordCode: this.options.recordCode || this.recordCode || "",
              vipMilePromoCode: this.options.vipMilePromoCode || "",
              vipMilePromoSource: this.options.vipMilePromoSource || ""
            });
          return this.data.nightListToDetail && (this.data.nightObj.tip = "", r += "&nightObj=" + JSON.stringify(this.data.nightObj)), "/page/mergeTrain/webapp/bookFirst/bookFirst" + r
        },
        getBookUrl: function(e, t, i, a, n, r, o, s) {
          var u = this.options.outRefid || "",
            c = encodeURIComponent,
            l = t,
            d = this.options.h || "",
            h = e.runTimeMin,
            p = i.cn.indexOf("卧") > -1,
            f = o || {},
            g = f.isRealSleepDown,
            y = f.skuCode,
            T = f.shelfCode,
            v = void 0 === T ? "" : T,
            S = f.Position,
            C = void 0 === S ? 1 : S,
            b = f.tempFromChannel,
            D = f.marketingDetails,
            x = f.mileagePromotion,
            k = f.saleReduce;
          g = g || !1;
          var P = (7 == t && g || 6 == t || 2 == t) && p ? i.downPrice : i.price,
            _ = this.options.refid,
            N = this.data.nightListToDetail;
          w.globalData.train.routeName = o.mainTitle;
          var I = w.globalData.train.marketingConfig,
            B = void 0 === I ? {} : I;
          B.channelTrackVal = o.marketingTrackVal, w.globalData.train.marketingConfig = B;
          var A = m.toUrlArgs({
            stu: 1 == this.options.stu ? 1 : 0,
            isNewUser: o.newUser || 0,
            bookForceLogin: o.bookForceLogin || 0,
            oldUserLogin: o.oldUserLogin || 0,
            refid: this.options.isDishonestLimit ? _ : r,
            trainId: e.id,
            seatClassCode: i.code,
            fromCityCode: e.depStationCode,
            toCityCode: e.arrStationCode,
            buyTicketType: l,
            fromCity: c(e.depStationName),
            toCity: c(e.arrStationName),
            fromCityName: this.options.fromCityName || "",
            toCityName: this.options.toCityName || "",
            trainNo: e._trainNo,
            seatType: i.cn,
            arrTime: e.arrTime,
            dateTime: c(a),
            newPrice: P > 0 ? P : 0,
            trainType: e.type,
            ticketsNum: i.seats,
            toTime: c(n),
            newPriceStu: i.price_stu > 0 ? i.price_stu : 0,
            trainLongNo: e.trainNo,
            runtime: h,
            outRefid: u,
            downPrice: i.downPrice,
            upPrice: i.price,
            skuCode: y,
            startMark: e.startMark ? 1 : 0,
            endMark: e.endMark ? 1 : 0,
            fromChannel: this.options.fromChannel || b || "",
            shelfCode: v,
            skuPostion: C,
            saleReduce: k,
            tdshowPrice: D && D.finalPrice || "",
            tdshowTag: D ? (D.tags || []).join(",") : "",
            navTitle: this.data.isDuomaiSearch ? this.data.trainTopTitle : "",
            reduceAmount: D && D.tag || "",
            templateVersion: this.data.templateVersion,
            recordCode: this.options.recordCode || this.recordCode || "",
            vipMilePromoCode: this.options.vipMilePromoCode || "",
            vipMilePromoSource: this.options.vipMilePromoSource || "",
            milePromoCode: x ? x.code : "",
            hasShelfSubsidy: D && D.hasShelfSubsidy ? 1 : 0
          });
          return 7 == t && (A += "&xzxp=1", N && (A += "&nightBj=1")), N && (this.data.nightObj.tip = "", A += "&nightObj=" + JSON.stringify(this.data.nightObj)), A += "&stayTime=" + ((new Date).getTime() - this.entryTime).toString(), A += "&payByPoint=" + e.feature.payByPoint, A += "&h=" + d + "&dzkpType=" + t, (o || {}).isDmV2 && (A += "&isDmV2=1"), s ? A : "/page/mergeTrain/webapp/bookFirst/bookFirst" + A
        },
        optBtnTap: function(e) {
          var t = this;
          if (!e || !e.detail || e.detail.sellData || !this.isLocked("optBtnTap")) {
            var i = this.data,
              n = i.tdInfo,
              r = i.revCurrSeat,
              s = i.h9slConfig,
              u = i.countEnd,
              c = i.nightListToDetail,
              l = i.isWork,
              h = i.revision3,
              p = i.nightObj;
            if (!u) {
              if (this.diffTime || (this.diffTime = 0), g.parseDate(n._depDateTime) - ((new Date).getTime() + this.diffTime) < 42e4) return m.showToast(m.miniAppTipsData.list.endBuyTip, this.handleTimeDone), void m.pushEvent("trains_near_departure_interceptor_show", {
                content: m.miniAppTipsData.list.endBuyTip,
                scene: "车次详情-停留过久"
              });
              if (h) {
                var f = this.selectComponent("#exGoodsPop");
                f && f.hide()
              }
              var y = h ? e.currentTarget.dataset : e.target.dataset,
                T = y.seat,
                v = y.opt,
                C = y.btn,
                b = y.disabled,
                x = y.tapfrom,
                k = e.detail || {};
              v && v.identificationCode == U.TRAIN_X_CAR_HOTEL && (v = o({}, v, {
                tempFromChannel: "trainX"
              })), k.sellData && (T = k.seat, v = k);
              var P = {
                dptloc: n.depStationName,
                arrloc: n.arrStationName,
                endtime: n._arrDateTime,
                statime: n._depDateTime,
                trainno: n._trainNo,
                usedtimeps: n.runTimeMin,
                isLogin: D.getTrainLogged(),
                seatinfo: T.cn + "-" + T.price + "-" + T.seats,
                uuid: this.uuid,
                skucode: "",
                spucode: "",
                position: 0,
                status: "",
                isNightTime: c ? 1 : 0,
                isNewUser: this.isNewUser,
                isCommuteUser: this._isCommuteUser,
                isCareMode: this.data.loveCare ? 1 : 0
              };
              if (2 == v.Type && ("1" == b || !l && !c)) return m.pushEvent("wx-stdccxq12306-select", P), void wx.showToast({
                title: "12306官网夜间时段系统维护",
                icon: "none",
                mask: !0
              });
              w.globalData.train.gateWay = v.Type, w.globalData.train.gateWayAttach12306 = v.attach12306, w.globalData.train.identificationCode = v.identificationCode;
              var _ = n._depDateTime,
                N = n._arrDateTime;
              if (!s) {
                var I = this.cloneData(this.getSeatPasswayShelfs(n, T, v.Type, v.skuCode) || []);
                if (I.length > 1) {
                  var B = I.findIndex((function(e) {
                    return v.skuCode === e.skuCode
                  }));
                  I.unshift(I[B]), I.splice(B + 1, 1), S.replaceSeatPasswayShelfProduct(n.id, T.name, v.Type, I)
                }
              }
              if (s && 6 != v.Type) {
                var A = this.data,
                  E = A.duomaiItem,
                  L = A.isDuomaiSearch,
                  M = A.trainData;
                getApp().globalData.inVitationFriendOrder = {
                  tdInfo: n,
                  seat: T,
                  trainData: M,
                  dateTime: _,
                  toDateTime: N,
                  isDuomaiSearch: L,
                  duomaiItem: E
                }
              }
              if (!C && s && 2 != v.Type) {
                var O = this.cloneData(this.getSeatPasswayShelfs(n, T, v.Type, v.skuCode) || []);
                O.length && (O[0].H = 9, S.replaceSeatPasswayShelfProduct(n.id, T.name, v.Type, O[0]))
              }
              var q = D.getTrainLogged(),
                R = (D.getTrainUser() || {}).accountName || "";
              v.seat = T || {}, P.skucode = v.skuCode, P.spucode = v.spuCode, P.categoryType = v.categoryType, P.shelfCode = v.shelfCode, P.channel = v.mainTitle, v.isLogin = q;
              var G = "exChange" == x ? "wx-train-HXP15HG-book-click" : "wx-train-product-click",
                F = {};
              v.isXGSell && (F.addsku = v._addsku || d.default.getVal(e, "currentTarget.dataset.addsku")), this.goodsPoint(G, [k.sellData ? v.sellData : v], F);
              if (this.is12306NoGood = !1, this.newForceLoginAB && !this.channelNoGoodLogin && (this.is12306NoGood = v.identificationCode && /^12306N\d+/.test(v.identificationCode)), m.pushEvent("is12306Login", {
                  isLogin: q ? "1" : "0",
                  isWorkTime: "false" != this.options.isWorkTime ? "1" : "0"
                }), p && p.disable12306 && v.attach12306) return void this.selectComponent("#nightPop").show();
              if (2 == v.Type) {
                if (C && s) {
                  if (this.setData({
                      "revCurrSeat.open": !r.open
                    }), m.pushEvent(r.open ? "ZhanKai_click1" : "ShouQi_click1"), r.open ? P.status = "展开" : P.status = "收起", m.pushEvent("xqy-12306tongdao-click", P), r.open && s[T.cn]) {
                    var V = !0,
                      j = !1,
                      H = void 0;
                    try {
                      for (var X, z = s[T.cn][Symbol.iterator](); !(V = (X = z.next()).done); V = !0) {
                        var J = X.value,
                          K = JSON.parse(JSON.stringify(P));
                        K.skucode = J.skuCode, K.spucode = J.spuCode, K.position = J.Position, K.channel = J.mainTitle, m.pushEvent("xqy-12306zztongdao-show", K)
                      }
                    } catch (e) {
                      j = !0, H = e
                    } finally {
                      try {
                        !V && z.return && z.return()
                      } finally {
                        if (j) throw H
                      }
                    }
                    var W = (s[T.cn] || []).filter((function(e) {
                      return !e.isAddDefault
                    }));
                    this.goodsPoint("wx-train-product-show", W)
                  }
                  return
                }
                if (v.isXGSell)
                  if ("channel" == d.default.getVal(e, "currentTarget.dataset", {}).addsku) {
                    var Q = this.data.xgSellData[T.cn],
                      Y = !Q.showXGSell;
                    if (!Y || this.canShowXGSell(Q)) {
                      if (this.setData(a({}, "xgSellData." + T.cn + ".showXGSell", Y)), this._lockData && (this._lockData.optBtnTap = !1), Y) {
                        var Z = this.guideProduct.guideSellGood,
                          $ = this.getSeatPasswayShelfs(n, T, Z.passwayType, Z.skuCode);
                        $ && $[0] && this.goodsPoint("wx-train-product-show", $[0])
                      }
                      return
                    }
                  } m.pushEvent("wx-stdccxq12306-select", P);
                var ee = s ? "1817829625" : "716692378";
                ee = this._isHXRefid ? this._refid : ee, e.detail.sellData && (v.skuCode = this.guideProduct.guideSellGood.skuCode);
                var te = this.getBookUrl(n, v.Type, T, _, N, ee, v),
                  ie = this.data,
                  ae = ie.duomaiItem,
                  ne = ie.isDuomaiSearch,
                  re = ie.trainData;
                getApp().globalData.inVitationFriendOrder = {
                  tdInfo: n,
                  seat: T,
                  trainData: re,
                  dateTime: _,
                  toDateTime: N,
                  isDuomaiSearch: ne,
                  duomaiItem: ae
                }, s && (P.position = v.Position, m.pushEvent("xqy-12306zztongdao-click", P));
                var oe = this.guideProduct.guideSellGood;
                if (this.sellGood = this.getSeatPasswayShelfs(this.data.tdInfo, v.seat, oe.passwayType, oe.skuCode), this.isNeedVerify(e, v, T, ee)) return;
                if (q && R) this.guide321(v, e, te, n, T, _, N, R);
                else if (this.sellGood && this.sellGood.length && v.identificationCode != U.TRAIN_X_CAR_HOTEL) {
                  var se = 3;
                  if (e.detail.sellData && (se = oe.passwayType, v.skuCode = oe.skuCode), this.isNeedToBook(n, v.Type, T, _, N, ee, v)) return;
                  var ue = this.getBookUrl(n, se, T, _, N, ee, v);
                  this.navigateToLogin(te, ue, v)
                } else {
                  if (this.isNeedToBook(n, v.Type, T, _, N, ee, v)) return;
                  ue = this.getBookUrl(n, 3, T, _, N, ee, v);
                  this.navigateToLogin(te, ue, v)
                }
              } else if (6 == v.Type) {
                var ce = v.Type,
                  le = this.getBookUrl(n, ce, T, _, N, "1052257345", v);
                if (this.willJumpUrl = le, this.data.nightListToDetail && (this.willJumpUrl = this.willJumpUrl + "&nightBj=1"), v.showPop) {
                  var de = this.cloneData(v.popData);
                  this.IsGuidePrivateDomain = de.isGuidePrivateDomain, this.GuidePrivateUrl = de.linkUr, this.BiItemId = de.biItemId, this.IsGuidePrivateDomain && !de.leftBtnText && (de.leftBtnText = "免登录购票"), this.setData({
                    noVerifyTD: de
                  }), this.selectComponent("#noVerifyTDLayer").show(), this.setElePoint("mianheyantd-ccxqtk-show")
                } else this.showOrderBookPop(v, T, (function() {
                  wx.navigateTo({
                    url: t.willJumpUrl
                  })
                }));
                this.noVerifyEvVal = {
                  unionId: m.getStorage("tongcheng.unionid") || "",
                  shelfItemList: [{
                    itemId: this.BiItemId,
                    skuPrice: v.salePrice
                  }],
                  startStation: n.depStationName,
                  endStation: n.arrStationName,
                  dptDate: this.data.queryDateF,
                  dptTime: n.depTime,
                  arrTime: n.arrTime,
                  period: n.runTimeMin,
                  trainNo: n._trainNo,
                  unitPrice: T.price,
                  seatClass: T.cn,
                  restSeats: T.num,
                  refid: "1052257345",
                  source: D.getTrainLogged() ? 1 : 0,
                  categoryType: P.categoryType,
                  skucode: P.skucode,
                  spucode: P.spucode,
                  shelfCode: P.shelfCode,
                  uuid: this.uuid,
                  isNightTime: P.isNightTime
                }, m.pushEvent("mianheyantd-ccxq-click", this.noVerifyEvVal), m.pushEvent("xqy-tongdao-click", P)
              } else if (8 == v.Type) {
                if (T && T.cn && this.data.sellSolutionConfig[T.cn]) this.data.sellSolutionConfig[T.cn].filter((function(e) {
                  return !e.attach12306
                })).forEach((function(e, t) {
                  v.spuCode == e.spuCode && (v.Position1 = t + 2)
                }));
                var he = s ? 1 == v.Position ? "1817828959" : "1817828967" : "1768022111";
                if ("ywjpzhb" == v.identificationCode) {
                  he = {
                    1: "1817829375",
                    2: "1816638380"
                  } [v.Position]
                }
                var pe = this.getBookUrl(n, v.Type, T, _, N, he, v);
                if (this.willJumpUrl = pe, s && v.attach12306) {
                  if (P.position = v.Position, m.pushEvent("xqy-12306zztongdao-click", P), this.isNeedVerify(e, v, T, he)) return;
                  if (q && R) this.guide321(v, e, pe, n, T, _, N, R);
                  else {
                    if (this.isNeedToBook(n, v.Type, T, _, N, he, v)) return;
                    var fe = this.getBookUrl(n, 3, T, _, N, he, v);
                    this.navigateToLogin(pe, fe, v)
                  }
                } else this.showOrderBookPop(v, T, (function() {
                  t.data.nightListToDetail && (t.willJumpUrl = t.willJumpUrl + "&nightBj=1"), wx.navigateTo({
                    url: t.willJumpUrl
                  }), m.pushEvent("xqy-tongdao-click", P)
                }));
                v.attach12306 || ("9049009" != v.spuCode ? (P.position = v.Position1, m.pushEvent("xqy-BJXtongdao-click", P)) : m.pushEvent("mianheyantd-ccxq-click", P))
              } else if (9 == v.Type) {
                var ge = s ? 1 == v.Position ? "1817829171" : "1816638178" : "1768007961",
                  me = this.getBookUrl(n, v.Type, T, _, N, ge, v);
                if (this.willJumpUrl = me, s) {
                  if (v.attach12306 && this.isNeedVerify(e, v, T, ge)) return;
                  if (P.position = v.Position, m.pushEvent("xqy-12306zztongdao-click", P), q && R) this.guide321(v, e, me, n, T, _, N, R);
                  else {
                    if (this.isNeedToBook(n, v.Type, T, _, N, ge, v)) return;
                    var ye = this.getBookUrl(n, 3, T, _, N, ge, v);
                    this.navigateToLogin(me, ye, v)
                  }
                } else this.showOrderBookPop(v, T, (function() {
                  wx.navigateTo({
                    url: t.willJumpUrl
                  }), m.PEVT(17745, "Heijingka-bianjiebook_click", P), m.pushEvent("xqy-tongdao-click", P)
                }))
              } else if (12 == v.Type || 17 == v.Type) {
                var Te = s ? 1 == v.Position ? "1816638068" : "1817829093" : "1816638068";
                17 == v.Type && (Te = "");
                var ve = this.getBookUrl(n, v.Type, T, _, N, Te, v);
                if (this.willJumpUrl = ve, s) {
                  if (v.attach12306 && this.isNeedVerify(e, v, T, Te)) return;
                  if (P.position = v.Position, m.pushEvent("xqy-12306zztongdao-click", P), q && R) this.guide321(v, e, ve, n, T, _, N, R);
                  else {
                    if (this.isNeedToBook(n, v.Type, T, _, N, Te, v)) return;
                    var Se = this.getBookUrl(n, 3, T, _, N, Te, v);
                    this.navigateToLogin(ve, Se, v)
                  }
                } else this.showOrderBookPop(v, T, (function() {
                  wx.navigateTo({
                    url: t.willJumpUrl
                  }), m.pushEvent("xqy-tongdao-click", P)
                }))
              } else if (13 == v.Type) {
                var Ce = "1816638428";
                s && ("9011_8" == v.spuCode && (Ce = 1 == v.Position ? "1816638428" : "1817829183"), "9011_3" == v.spuCode && (Ce = 1 == v.Position ? "1817830019" : "1816637796"));
                var be = this.getBookUrl(n, v.Type, T, _, N, Ce, v);
                if (this.willJumpUrl = be, s) {
                  if (P.position = v.Position, m.pushEvent("xqy-12306zztongdao-click", P), v.attach12306 && this.isNeedVerify(e, v, T, Ce)) return;
                  if (q && R) this.guide321(v, e, be, n, T, _, N, R);
                  else {
                    if (this.isNeedToBook(n, v.Type, T, _, N, Ce, v)) return;
                    var De = this.getBookUrl(n, 3, T, _, N, Ce, v);
                    this.navigateToLogin(be, De, v)
                  }
                } else this.showOrderBookPop(v, T, (function() {
                  wx.navigateTo({
                    url: t.willJumpUrl
                  }), m.pushEvent("xqy-tongdao-click", P)
                }))
              } else if (14 == v.Type) {
                var we = "1816637798",
                  xe = this.getBookUrl(n, v.Type, T, _, N, we, v);
                if (this.willJumpUrl = xe, s) {
                  if (P.position = v.Position, m.pushEvent("xqy-12306zztongdao-click", P), v.attach12306 && this.isNeedVerify(e, v, T, we)) return;
                  if (q && R) this.guide321(v, e, xe, n, T, _, N, R);
                  else {
                    if (this.isNeedToBook(n, v.Type, T, _, N, we, v)) return;
                    var ke = this.getBookUrl(n, 3, T, _, N, we, v);
                    this.navigateToLogin(xe, ke, v)
                  }
                } else this.showOrderBookPop(v, T, (function() {
                  wx.navigateTo({
                    url: t.willJumpUrl
                  }), m.pushEvent("xqy-tongdao-click", P)
                }))
              }
            }
          }
        },
        goNewVerify: function(e, t) {
          this.verifyKp = null;
          var i = null;
          if (t && t.seat && this.loginVerifyShelf) {
            var n = this.loginVerifyShelf[t.seat.cn];
            n && n.length > 0 && (i = {}, this.verifyKp = n[0], this.verifyKp._uuid = this.loginVerifyShelf.uuid || "", i.SalePrice = this.verifyKp.salePrice, i.TagText = this.verifyKp.mainTitle, i.ExplainOne = this.verifyKp.selectPointSummary, i.showTag = this.verifyKp.productServiceTags || [], i.BtnText = "去购票", i.isDemo = !0, i.isDemo2 = !0, i.isKp = 1, i._DownBtn = "+" + this.verifyKp.salePrice + "/张", i.shelfCode = this.verifyKp.shelfCode, i.skuCode = this.verifyKp.skuCode, i.spuCode = this.verifyKp.spuCode, i.categoryType = this.verifyKp.categoryType, i._uuid = this.verifyKp._uuid)
          }
          var r = e.code,
            o = e.username,
            s = this.newVerifyPackage,
            u = new s.VerifyArgs,
            c = ["A", "B"].includes(w.globalData.train.norenlianheyan);
          if (u.faceVerifyMethod = s.FaceVerifyMethods.LoginIn, u.username = o, u.verifyCode = r, u.verifyScene = s.VerifyScenes.PassagewayLogin, u.fromPage = "直达车次详情页", u.closedFace = c ? 1 : 0, i && c) {
            var l = new s.HandleDataArgs;
            l.handleSceneFlag = s.HandleSceneFlags.Login, l.handleData = a({}, s.newVerify.goodsShelfKey, [i]), u.handleDataArgs = l
          }
          t && (u.skuDetail = {
            b15_sku_code: t.skuCode,
            b15_shelf_code: t.shelfCode,
            position: t.Position
          }), s.newVerify.goVerify(u)
        },
        isNeedVerify: function(e, t, i, a) {
          var n = this.data.tdInfo,
            r = b.get("train_detail_12306channel_verify_data"),
            o = D.getTrainLogged();
          if (r && !o && (!this.jumped_autologin_verify && (this.forceLoginAB || this.is12306NoGood) || !w.globalData.train.jumped_autologin_verify && !this.newForceLoginAB)) {
            var s = ["A", "B"].includes(w.globalData.train.norenlianheyan),
              u = r.code,
              c = r.username,
              l = r.mobile;
            if (u == f.VerifyCode[1429] && s) return !1;
            if (this.optBtnTapEventTemp = e, (this.forceLoginAB || this.is12306NoGood || s) && this.newVerifyPackage && this.newVerifyPackage.newVerify && !this.jumped_autologin_verify) {
              if (s) {
                var d = this.getBookUrl(n, t.Type, i, n._depDateTime, n._arrDateTime, a, t),
                  h = this.getBookUrl(n, E, i, n._depDateTime, n._arrDateTime, a, t);
                this.setVerifyBackUrl(d, h)
              }
              return this.goNewVerify(r, t), this.jumped_autologin_verify = !0, !0
            }
            if (!(this.forceLoginAB || this.is12306NoGood || this.newForceLoginAB || this.jumped_autologin_verify || w.globalData.train.jumped_autologin_verify)) {
              var p = "";
              return u == f.VerifyCode[1218] && (p = "mobile"), u == f.VerifyCode[1429] && (p = "face"), k.goCheck({
                isAutoLogin: 1,
                verifyCode: u,
                pcVerifyCode: u,
                type: 666,
                verifyType: 1,
                sceneCode: "1000",
                scene: 1,
                scene2: "通道自动登录",
                username: c,
                phone: l,
                category: p,
                project: 1,
                from: "channelAutoLogin"
              }, {
                shortChannel: 1,
                shortCode: "",
                shortSource: "login",
                handleData: {
                  type: 0,
                  username: c,
                  "lake:goods-shelves-forverify": []
                },
                handleSceneFlag: "3074e24e736c"
              }), w.globalData.train.jumped_autologin_verify = !0, b.remove("train_detail_12306channel_verify_data"), !0
            }
          }
          return !1
        },
        setVerifyBackUrl: function(e, t) {
          m.setStorage("tmp_loginBackMaybethisUrl", e), m.setStorage("tmp_loginCallbackUrl", t)
        },
        verifyBuyKp: function() {
          this.verifyBuyKpBack = !0;
          var e = this.data,
            t = e.tdInfo,
            i = e.revCurrSeat,
            a = [{
              key: "skuCode",
              value: this.verifyKp.skuCode
            }, {
              key: "buyTicketType",
              value: E
            }];
          this.setCheckKpToBookUrl(a), S.replaceSeatPasswayShelfProduct(t.id, i.cn, E, this.shelfStorageOrigin[this.verifyKp.uuid]), m.setStorage("login_btn_code", E)
        },
        setCheckKpToBookUrl: function(e) {
          var t = m.getStorage("tmp_loginCallbackUrl"),
            i = m.getStorage("tmp_loginBackMaybethisUrl");
          t = this.getTransferUrl(t, e), i = this.getTransferUrl(t, e), m.setStorage("tmp_loginCallbackUrl", t), m.setStorage("tmp_loginBackMaybethisUrl", i)
        },
        getTransferUrl: function(e, t) {
          var i = this;
          return t.forEach((function(t) {
            e = i.changeUrlValue(e, t.key, t.value)
          })), e
        },
        changeUrlValue: function(e, t, i) {
          var a = new RegExp("([&?]" + t + "=)[^&]*(?=&?)");
          return e.replace(a, "$1" + i)
        },
        isNeedToBook: function(e, t, i, a, n, r, o) {
          return !(D.getTrainLogged() || !(this.newForceLoginAB && !this.is12306NoGood || this.isNewUser && !this.forceLoginAB || this.oldUserLogin && !this.isNewUser)) && (1 == this.isNewUser && (o.newUser = 1), this.oldUserLogin && !this.isNewUser && (o.oldUserLogin = 1), o.bookForceLogin = 1, wx.navigateTo({
            url: this.getBookUrl(e, t, i, a, n, r, o)
          }), !0)
        },
        guide321: function(e, t, i, a, n, r, o, s) {
          var u = this,
            c = function() {
              u.showOrderBookPop(e, n, (function() {
                u.loginedToBook(i, e)
              }))
            },
            l = this.getSeatPasswayShelfs(a, n, 10, this.guideProduct.cancelMaxTimes.skuCode) || [];
          this._cancelTagFrontConfig && l.length ? this.apiGet(this.tApi.userAccountCodeCheck, {
            accountName: s
          }).then((function(e) {
            if ((e || {}).status) {
              var t = l[0],
                s = t.extendInfo.configTextList,
                d = {
                  mainTitle: t.productName,
                  subTitle: u.replaceProductKeys(s.proBriefDes, t, n),
                  tips: s.recommendPoint,
                  tipsIcon: s.recommendIconUrl,
                  confirmBtn: s.bookingButton
                };
              u.setData({
                noVerify12306: d
              }), u.selectComponent("#cancelMaxKpTemp").init(), u.goodsPoint("wx-train-product-show", l), u.cancelMaxTimesSkuInfo = l;
              var h = {
                skuCode: u.guideProduct.cancelMaxTimes.skuCode,
                isRealSleepDown: !1,
                mainTitle: t.productName
              };
              u.noVerify12306Url = u.getBookUrl(a, 10, n, r, o, "1775145579", h), u.noVerify12306CancelUrl = i, m.pushEvent("is12306ThreeCancel", "1")
            } else m.pushEvent("is12306ThreeCancel", "0"), c()
          })) : c()
        },
        setHighPoit: function(e, t) {
          var i = {
              1: "wx-traininfo-show",
              2: "wx-traininfoqiangpiao-show",
              3: "wx-traininfoqiangpiao-click"
            },
            a = this.data.seats || [];
          if (a.length) {
            2 == e && (a = a.filter((function(e) {
              return "抢票" == e._btnText || "候补抢票" == e._btnText || "补票" == e._btnText
            }))), 3 == e && (a = [t]);
            var n = this.options,
              r = a.map((function(t) {
                var i = t.name + "-" + t.price + "-" + t.num + "-" + t._btnText;
                return 1 == e && (i += "-" + (t.minDiscount || 10)), i
              })).join("|"),
              o = {
                trainnumber: n.trainNo,
                startstation: decodeURIComponent(n.fromCity),
                tostation: decodeURIComponent(n.toCity),
                seatinfo: r,
                starttime: (this.data.tdInfo || {})._depDateTime || n.fromDateTime || n.queryDate
              };
            if (1 == e) {
              var s = this.data,
                u = s.isDuomaiSearch,
                c = s.duomaiItem,
                l = 0,
                d = "",
                h = "",
                p = "",
                f = "";
              u && c && (delete o.startstation, delete o.tostation, l = 1, p = c.flag || "", f = c.recommendedSeatInfo || "", 5 == p || 2 == p ? d = c.From + "-" + c.MiddleStation : 3 == p && (d = c.MiddleStation + "-" + c.To), h = 5 == p ? c.maxFromStation + "-" + c.To : c.From + "-" + c.To), Object.assign(o, {
                isDuoMai: l,
                duomaitype: p,
                originalStation: d,
                buymoreStation: h,
                recommendedSeat: f
              })
            }(2 != e && i[e] || 2 == e && a.length > 0) && m.pushEvent(i[e], JSON.stringify(o))
          }
        },
        changePara: function(e, t, i) {
          var a = new RegExp("[&? ](" + t + "=([^&]*))&?");
          if (a.test(e) ? RegExp.$1 : "") return a = new RegExp("([&?]" + t + "=)[^&]*(?=&?)"), e.replace(a, "$1" + i);
          var n = e.split("?");
          return e + (n.length > 1 ? "&" : "?") + t + "=" + i
        },
        isNeedNavigateToBookPage: function() {
          var e = m.getStorage("train_login_options") || "",
            t = D.getTrainLogged(),
            i = w.globalData.train._buyKpRefid;
          if (w.globalData.train._buyKpRefid = null, e && "1" == e.isNewXList || this.verifyBuyKpBack) {
            this.verifyBuyKpBack && (this.verifyBuyKpBack = !1);
            var a = m.getStorage("tmp_loginCallbackUrl"),
              n = m.getStorage("tmp_loginBackMaybethisUrl"),
              r = m.getStorage("login_btn_code");
            if (!r) return m.setStorage("tmp_loginCallbackUrl", ""), m.setStorage("train_login_options", ""), void m.setStorage("tmp_loginBackMaybethisUrl", "");
            if (a) {
              if (m.setStorage("tmp_loginCallbackUrl", ""), m.setStorage("train_login_options", ""), m.setStorage("tmp_loginBackMaybethisUrl", ""), m.setStorage("login_btn_code", ""), (t && [1, 13, 15, 16].indexOf(r) > -1 || 8 == r) && (13 == r ? (a = a.replace("716692378", "1693523348"), (a = (a += "&register=1").replace("1817829625", "1770667443")).indexOf("1693523348") > -1 && m.pushEvent("reg-suc-1693523348")) : 15 == r ? a = a.replace("716692378", "1775146713") : 16 == r && (a = a.replace("716692378", "1774058928")), wx.navigateTo({
                  url: a
                }), this.removePssStorage()), [3, 4, 5, 6, 7, 9, 10, 11, 12, 14, 17].indexOf(r) > -1) {
                if (3 == r) n = n.replace("716692378", "716692382");
                else if (4 == r || 11 == r || 12 == r) {
                  var o = 11 == r ? "1693526150" : 12 == r ? "1694345981" : "716692412";
                  n = n.replace("716692378", o)
                } else if (5 == r) n = n.replace("716692378", "1693517534");
                else if (6 == r) n += "&loginKp=1", i && (n = this.changePara(n, "refid", i));
                else if (7 == r || 9 == r || 10 == r || 14 == r) {
                  var s = 9 == r ? "1694363225" : 10 == r ? "1693515592" : "1694347989";
                  14 == r && (s = "1694362319"), n = (n += "&loginKp=2").replace("716692378", s), 7 == r && (n = n.replace("1817829625", "1769444558")), i && (n = this.changePara(n, "refid", i))
                } else 17 == r && (n = (n += "&cancelMax=1").replace("716692378", "1775145579"));
                n = n.replace("716692378", "716692414"), wx.navigateTo({
                  url: n + "&scene=h6_12306noland"
                })
              }
            } else m.setStorage("train_login_options", "")
          } else m.setStorage("train_login_options", "")
        },
        lessThanTimes: function(e, t) {
          return e = e || this.data.tdInfo._depDateTime, g.parseDate(e).getTime() - m.getServerDate().getTime() < 60 * t * 1e3
        },
        lessThan2hours: function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            t = this._grabLimitHour || 1;
          return e = e || this.data.tdInfo._depDateTime, g.parseDate(e).getTime() - g.parseDate(N).getTime() < 60 * t * 60 * 1e3
        },
        getNoTicketSeatNum: function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            t = e || this.data.tdInfo,
            i = t.trainAvs,
            a = 0,
            n = !0,
            r = !1,
            o = void 0;
          try {
            for (var s, u = i[Symbol.iterator](); !(n = (s = u.next()).done); n = !0) {
              var c = s.value;
              c.num || "无座" == c.seatClassName || a++
            }
          } catch (e) {
            r = !0, o = e
          } finally {
            try {
              !n && u.return && u.return()
            } finally {
              if (r) throw o
            }
          }
          return a
        },
        currencyGetShelf: function(t) {
          var i = this,
            a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return n(e().mark((function n() {
            var r, o, s, u, c, l, d;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return a = a || {
                    shelfType: void 0,
                    sceneCode: void 0,
                    seatName: null,
                    paramExt: {}
                  }, r = [], o = t.trainAvs, s = [], a.seatName ? (u = o.find((function(e) {
                    return e.seatClassName == a.seatName
                  }))) && s.push(u) : s = o, s.map((function(e) {
                    r.push({
                      cabinClass: e.seatClassCode,
                      cabinPrices: Object.values(e.seatPrices || {}).map((function(e) {
                        return {
                          cabinCode: e.seatCode,
                          seats: e.num,
                          price: e.price
                        }
                      })),
                      freeXp: e.berthSelectable,
                      frontShowPrice: i.data.isStu && e.price_stu || e.price
                    })
                  })), c = {
                    businessScope: 50,
                    reqSource: 2,
                    shelfType: a.shelfType,
                    sceneCodes: a.sceneCodes,
                    saleState: t.limiter.saleState,
                    tripSegments: [{
                      segmentIndex: 1,
                      depStationCode: t.depStationCode,
                      depTime: t.depDate + " " + t.depTime + ":00",
                      arrStationCode: t.arrStationCode,
                      arrTime: t.arrDate + " " + t.arrTime + ":00",
                      runtime: t.runTimeMin,
                      segmentExt: {
                        trainNo: t.trainCode,
                        trainType: t.type
                      },
                      cabins: r,
                      trainId: t.id,
                      carryNo: t.trainCode
                    }],
                    abTests: a.abTests || [],
                    exChangeSearch: a.exChangeSearch || !1,
                    paramExt: a.paramExt || {}
                  }, l = a.api || i.tApi.shelfSearch, e.next = 10, i.apiPost(l, c);
                case 10:
                  return d = e.sent, e.abrupt("return", d);
                case 12:
                case "end":
                  return e.stop()
              }
            }), n, i)
          })))()
        },
        getMoreGoods: function(t) {
          var i = this;
          return n(e().mark((function a() {
            var n, r, o, s, u, c, l, d, h, p, f, g;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (n = i.data, r = n.tdInfo, o = n.revCurrSeat, s = void 0 === o ? {} : o, u = n.exShelfs, c = s.cn, l = t.currentTarget.dataset.item, c && l && l.mutexCode) {
                    e.next = 5;
                    break
                  }
                  return e.abrupt("return");
                case 5:
                  if (i.goodsPoint("wx-train-HXP15HG-click", l), u[c] && u[c].length) {
                    e.next = 19;
                    break
                  }
                  return m.showLoading(), e.next = 10, i.currencyGetShelf(r, {
                    seatName: c,
                    sceneCodes: i.detailShelfSwitching ? ["H9GPMS_NEW"] : ["H9GPMS"],
                    exChangeSearch: !0,
                    paramExt: {
                      skuPrices: [l.salePrice + ""],
                      mutex: l.mutexCode,
                      topSkuCodes: [l.skuCode],
                      newH9GPMSShelf: i.detailShelfSwitching
                    }
                  });
                case 10:
                  if (d = e.sent, m.hideLoading(), (h = (d || {}).shelfDetails || []).length) {
                    e.next = 16;
                    break
                  }
                  return m.showToast("暂无可换商品"), e.abrupt("return");
                case 16:
                  for (f in p = i.getSeatPassway(h, r, [s], null, !1, !0))(p[f] || []).map((function(e, t) {
                    e.Position = t + 1
                  }));
                  i.setData({
                    exShelfs: Object.assign(u, p)
                  });
                case 19:
                  (g = i.selectComponent("#exGoodsPop")) && g.setConfig({
                    showTouchBar: !1,
                    popBgColor: "#EFF1F4"
                  }).show();
                case 21:
                case "end":
                  return e.stop()
              }
            }), a, i)
          })))()
        },
        getSeatPasswayShelfs: function(e, t, i, a) {
          return S.getSeatPasswayShelfProducts(e.id, t.name, i, a)
        },
        setSeatPasswayShelfs2Store: function(e, t, i, a, n, r) {
          S.setSeatPasswayShelfProduct(e.id, t.name, i, a, n, r)
        },
        checkCateCode: function(e, t) {
          return !!e && ("9049" == e.categoryType ? wx.tcUtil.get(e, "extendInfo.subSkuInfos", []).some((function(e) {
            return e.cateCode == t
          })) : e.categoryType == t)
        },
        initGoodsData: function() {
          var e = {},
            t = this.data,
            i = t.tdInfo,
            a = t.seats,
            n = t.nightListToDetail,
            r = t.isPreRob,
            o = function(e, t) {
              return e.findIndex((function(e) {
                return t.sceneCodes.includes(e)
              })) > -1
            },
            s = a.filter((function(e) {
              return e.num > 0
            }));
          if (s.length) {
            var u = this.getPasswaySceneCodes();
            n && !this.nightShelf && (u = ["YJGP"]);
            var c = this._shelfs.filter((function(e) {
                return e.shelfType == f.ShelfType.channel && o(u, e)
              })),
              l = this._shelfs.find((function(e) {
                return e.shelfType == f.ShelfType.pop && o(u, e)
              })) || {};
            e = this.getSeatPassway(c, i, s, l), e = this.addDefaultPassway(e, s)
          }
          var d = a.filter((function(e) {
            return e._type == P.preRob || e._type == P.rob
          }));
          if (d.length) {
            var h = [r ? "H9QPCCXQYY" : "H9QPCCXQHB", "MFJSB"],
              p = this._shelfs.filter((function(e) {
                return o(h, e)
              })),
              g = this.getSeatPassway(p, i, d, [], !0);
            g = this.addDefaultGrabPassway(g, d), Object.assign(e, g)
          }
          var m = function(t) {
            var i = e[t] || [];
            if (!i.length) return "continue";
            var a = [],
              n = [];
            i.map((function(e) {
              e.shelfType == f.ShelfType.channel ? a.push(e) : (e.Position = 1, n.push(e))
            })), a.map((function(e, t) {
              e.Position = t + 1
            })), e[t] = a.concat(n)
          };
          for (var y in e) m(y);
          this.setData({
            showShelfConfig: !0,
            sellSolutionConfig: e,
            h9slConfig: {}
          }), this.callSetDefaultSeatFn(), this.setDuomaiSeat(), this.initGuideSell(s)
        },
        initSellSolution: function() {
          var e = this;
          if (this.data.revision3) this.initGoodsData();
          else {
            var t = {},
              i = null,
              a = {},
              n = this.data,
              r = n.tdInfo,
              o = n.seats,
              s = n.nightListToDetail,
              u = n.grabChannelShelf,
              c = n.isPreRob,
              l = o.filter((function(e) {
                return e.num > 0
              }));
            if (l.length) {
              var d = this.getPasswaySceneCodes();
              s && !this.nightShelf && (d = ["YJGP"]);
              var h = function(e) {
                  return d.findIndex((function(t) {
                    return e.sceneCodes.indexOf(t) > -1
                  })) > -1
                },
                p = this._shelfs.filter((function(e) {
                  return "2" == e.shelfType && h(e)
                })),
                f = this._shelfs.find((function(e) {
                  return "3" == e.shelfType && h(e)
                })) || {};
              t = this.getSeatPassway(p, r, l, f), t = this.addDefaultPassway(t, l)
            }
            if (9 == this.options.h) {
              var g = o.filter((function(e) {
                return e._type == P.preRob || e._type == P.rob
              }));
              if (g.length) {
                var y = ["H9YYQBP", "H9ZRQP"];
                if (u) y = [c ? "H9QPCCXQYY" : "H9QPCCXQHB"];
                y.push("MFJSB");
                var T = this._shelfs.filter((function(e) {
                  return y.findIndex((function(t) {
                    return e.sceneCodes.indexOf(t) > -1
                  })) > -1
                }));
                if (T.length) {
                  var v = this.getSeatPassway(T, r, g, [], !0);
                  Object.assign(t, v);
                  var S = {
                    dptloc: r.depStationName,
                    arrloc: r.arrStationName,
                    endtime: r._arrDateTime,
                    startime: r._depDateTime,
                    trainno: r._trainNo,
                    usedtimeps: r.runTimeMin,
                    isLogin: D.getTrainLogged(),
                    uuid: this.uuid,
                    unionId: m.getStorage('"tongcheng.unionid"') || "",
                    requistId: this.uuid
                  };
                  g.map((function(t) {
                    var i = v[t.cn] || [];
                    i.length && i.map((function(i) {
                      if (i) {
                        S.seatinfo = t.cn + "-" + t.price + "-" + t.seats, S.skucode = i.skuCode, S.spucode = i.spuCode, S.categoryType = i.categoryType, S.shelfcode = i.shelfCode, S.isSale = t._type != P.preRob;
                        var a = (e.getSeatPasswayShelfs(r, t, i.Type, i.skuCode) || [])[0];
                        if (a) {
                          var n = "";
                          e.checkCateCode(a, "9524") ? n = "ccxqy-qbdbptongdao-show" : e.checkCateCode(a, "9513") && (n = "wx-stdccxqzzqiangpiao-show"), n && e.setPoint(n, JSON.stringify(S))
                        }
                      }
                    }))
                  }))
                }
              }
            }
            if (9 == this.options.h) {
              i = {};
              var C = function(n) {
                a[n] = [], i[n] = [];
                var r = {};
                t[n] && t[n].map((function(t) {
                  "CHANNEL_F" == t.interactionStyleCode || "CHANNEL_F2" == t.interactionStyleCode ? (2 != t.Type ? i[n].push(t) : r = e.cloneData(t), 2 == t.Type && a[n].push(t)) : a[n].push(t)
                })), i[n].length && (r.isAddDefault = !0, r.mainTitle = "直接购票", r.subTitle = "CHANNEL_F2" == r.interactionStyleCode ? "" : "普通购票，无额外服务", r.clickFromShelfcode = "T-TC-JPXQ-C4", i[n].push(r), i[n].forEach((function(e, t) {
                  e.Position = t + 1
                }))), a[n].length && a[n].forEach((function(e, t) {
                  e.Position = t + 1
                }))
              };
              for (var b in t) C(b)
            }
            this.setData({
              showShelfConfig: !0,
              sellSolutionConfig: t,
              h9slConfig: i
            }), this.data.loveCare || (this.callSetDefaultSeatFn(), this.setDuomaiSeat()), this.initGuideSell(l)
          }
        },
        initGuideSell: function(e) {
          this.guideProduct = {
            cancelMaxTimes: {
              sceneCode: "QX3CJS",
              passwayType: 10,
              skuCode: ""
            },
            guideSellGood: {
              sceneCode: this.dsSceneCode || "",
              passwayType: 2,
              skuCode: ""
            }
          };
          var t = this.guideProduct;
          this.initGuidProduct(e, t.cancelMaxTimes.sceneCode, t.cancelMaxTimes.passwayType), this.initSellProduct(e, t.guideSellGood.sceneCode, t.guideSellGood.passwayType)
        },
        initGuidProduct: function(e, t, i) {
          var a = this.data.tdInfo;
          if (e && e.length) {
            var n = this._shelfs && this._shelfs.find((function(e) {
                return e.sceneCodes.indexOf(t) > -1
              })) || {},
              r = d.default.getVal(n, "productCategories.0.products") || [],
              o = !0,
              s = !1,
              u = void 0;
            try {
              for (var c, l = r[Symbol.iterator](); !(o = (c = l.next()).done); o = !0) {
                var h = c.value;
                if (!h.extendInfo.attach12306) {
                  var p = !0,
                    f = !1,
                    g = void 0;
                  try {
                    for (var m, y = e[Symbol.iterator](); !(p = (m = y.next()).done); p = !0) {
                      var T = m.value;
                      this.isFitProductSeat(T, h) && (h.shelfCode = n.shelfCode, this.setSeatPasswayShelfs2Store(a, T, i, h), this.guideProduct.cancelMaxTimes.skuCode = h.skuCode)
                    }
                  } catch (e) {
                    f = !0, g = e
                  } finally {
                    try {
                      !p && y.return && y.return()
                    } finally {
                      if (f) throw g
                    }
                  }
                }
              }
            } catch (e) {
              s = !0, u = e
            } finally {
              try {
                !o && l.return && l.return()
              } finally {
                if (s) throw u
              }
            }
          }
        },
        initSellProduct: function(e, t, i) {
          var a = this.data,
            n = a.tdInfo,
            r = a.sellSolutionConfig,
            o = {};
          if (e && e.length) {
            var s = !1,
              u = this._shelfs && this._shelfs.find((function(e) {
                return e.sceneCodes.indexOf(t) > -1
              })) || {},
              c = d.default.getVal(u, "productCategories.0.products") || [],
              l = !0,
              h = !1,
              p = void 0;
            try {
              for (var g, m = c[Symbol.iterator](); !(l = (g = m.next()).done); l = !0) {
                var y, T = g.value;
                y = T.extendInfo.attach12306 ? i : T.categoryType === f.shelfEnum.ticketChannel ? A : L;
                var v = !0,
                  S = !1,
                  C = void 0;
                try {
                  for (var b, D = e[Symbol.iterator](); !(v = (b = D.next()).done); v = !0) {
                    var w = b.value;
                    if (this.isFitProductSeat(w, T) && (T.shelfCode = u.shelfCode, this.setSeatPasswayShelfs2Store(n, w, y, T), this.guideProduct.guideSellGood.skuCode = T.skuCode, this.guideProduct.guideSellGood.passwayType = y, "12306-XG" == t)) this.handleXgSell(o, r, T, w) && (s = !0)
                  }
                } catch (e) {
                  S = !0, C = e
                } finally {
                  try {
                    !v && D.return && D.return()
                  } finally {
                    if (S) throw C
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
            s && this.setData({
              sellSolutionConfig: r,
              xgSellData: o
            })
          }
        },
        fillObj: function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
            i = {};
          return t.map((function(t) {
            i[t] = e[t]
          })), i
        },
        handleXgSell: function(e, t, i, a) {
          var n = t[a.cn],
            r = d.default.getVal(i, "extendInfo.configTextList");
          if (n && r) {
            var o = !0,
              s = !1,
              u = void 0;
            try {
              for (var c, l = n[Symbol.iterator](); !(o = (c = l.next()).done); o = !0) {
                var h = c.value;
                if (h.Type == B && h.attach12306) {
                  var p = r.passageButton || "订";
                  Object.assign(h, {
                    isXGSell: !0,
                    xgBtnClass: p.length > 1 ? "font-28" : "",
                    xgBtnTxt: p
                  });
                  var f = this.fillObj(r, ["packHeadImgUrl", "packHeadImgUrl1", "productDetailChooseSale", "productDetailsScene", "chooseSalePointSummary12306", "basicSellingPrice12306", "priceBottomButton", "selectBottomButton"]);
                  return f.showXGSell = "selected_expand_auto" == i.interactionStyleCode, f.interactionStyleCode = i.interactionStyleCode, f.priceBottomButton || (f.priceBottomButton = "订"), f.selectBottomButton || (f.selectBottomButton = "订"), e[a.cn] = f, !0
                }
              }
            } catch (e) {
              s = !0, u = e
            } finally {
              try {
                !o && l.return && l.return()
              } finally {
                if (s) throw u
              }
            }
          }
        },
        canShowXGSell: function(e) {
          if ("show_only_1" != e.interactionStyleCode) return !0;
          var t = m.getStorage("trainShow12306XgCount") || {},
            i = m.getServerDate().getTime();
          (!t.expTime || i > t.expTime) && (t = {
            count: 0,
            expTime: m.getServerDate().setHours(23, 59, 59, 999)
          });
          var a = t.count < 1;
          return a && (t.count = t.count + 1, m.setStorage("trainShow12306XgCount", t)), a
        },
        addDefaultGrabPassway: function(e, t) {
          e || (e = {});
          var i = !0,
            a = !1,
            n = void 0;
          try {
            for (var r, o = t[Symbol.iterator](); !(i = (r = o.next()).done); i = !0) {
              var s = r.value;
              if (!(e[s.name] || []).length) {
                e[s.name] = [{
                  goodsTicketPrice: this.handleGoodsSeatPrice(s),
                  goodsTicketPriceV2: this.handleGoodsSeatPrice(s),
                  sellingPoints: [{
                    t: "需登录12306账号"
                  }, {
                    t: "仅支持5:00-23:00抢票出票"
                  }],
                  shelfType: f.ShelfType.channel,
                  Type: 19,
                  buttonText: "抢"
                }]
              }
            }
          } catch (e) {
            a = !0, n = e
          } finally {
            try {
              !i && o.return && o.return()
            } finally {
              if (a) throw n
            }
          }
          return e
        },
        addDefaultPassway: function(e, t) {
          e || (e = {});
          var i = this.data.revZigouTextCfg || {},
            a = !0,
            n = !1,
            r = void 0;
          try {
            for (var o, s = t[Symbol.iterator](); !(a = (o = s.next()).done); a = !0) {
              var u = o.value;
              if (!(e[u.name] || []).length) {
                var c = {
                    offical: 2
                  },
                  l = [{
                    subTitle: i.content || "12306支持05:00-次日01:00出票",
                    image: i.iconUrl || "https://file.40017.cn/trainwechat/miniapp/login-train-icon.png",
                    mainTitle: i.title || "12306购票",
                    Type: c.offical,
                    buttonText: "预订"
                  }];
                this.data.revision3 && (l = [{
                  goodsTicketPrice: this.handleGoodsSeatPrice(u),
                  goodsTicketPriceV2: this.handleGoodsSeatPrice(u),
                  sellingPoints: [{
                    t: "需登录12306账号"
                  }, {
                    t: "仅支持5:00-23:00出票"
                  }],
                  shelfType: f.ShelfType.channel,
                  Type: c.offical,
                  buttonText: "订"
                }]), e[u.name] = l
              }
            }
          } catch (e) {
            n = !0, r = e
          } finally {
            try {
              !a && s.return && s.return()
            } finally {
              if (n) throw r
            }
          }
          return e
        },
        handleRichText: function(e) {
          return (e || "").replace(/\$(.*?)\$/g, "<span style='color:#333;'>$1</span>")
        },
        replaceProductKeys: function(e, t) {
          var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            a = function(e) {
              return "¥" + (0 >= e ? "--" : e)
            };
          return e = e || "", i && (e = e.replace(/\@ticketPrice/g, a("9503" == t.categoryType ? i.downPrice : i.price))), (e = (e = (e = e.replace(/\@salePrice/g, a(t.salePrice))).replace(/\@productName/g, t.productName)).replace(/\@marketPrice/g, a(t.marketPrice || ""))).replace(/\@coverage/g, a(t.extendInfo.coverage || ""))
        },
        parseMoney: function(e) {
          return "number" == typeof e && (e = Number(e.toFixed(2))), e
        },
        handleGoodsSeatPrice: function(e, t) {
          if (!e) return "--";
          var i = e.price || 0;
          if (0 > i) return "--";
          var a = this.data,
            n = a.isStu,
            r = a.newStudentPrice;
          return a.revision3 && (n && r && e.price_stu != e.price && e.price_stu > 0 && (i = e.price_stu), t && (i -= t), 0 > i && (i = 0), i = this.parseMoney(i)), i
        },
        replaceSkuEmptyStr: function(e) {
          return ["-", " "].includes(e) ? "" : e
        },
        getCurrencyPassway: function(e, t, i) {
          var a = this,
            n = t.extendInfo.configTextList || {},
            r = n.salePointSummaryRich,
            o = n.salePointSummary,
            s = n.packHeadImgUrl,
            u = n.channelRecommendIconTag,
            c = n.specialOffer,
            l = n.selectPointSummary,
            h = this.getSalePointSummary(r || o || ""),
            p = t.productName,
            f = t.salePrice,
            g = t.marketPrice,
            m = t.interactionStyleCode,
            y = t.skuCode,
            T = t.spuCode,
            v = t.categoryType,
            S = t.priority,
            C = t.shelfCode,
            b = t.shelfType,
            D = !(!Array.isArray(c) || !c.length || "CHANNEL_F2" != m),
            x = "9504" != v,
            k = t.extendInfo,
            P = k.identificationCode,
            _ = void 0 === P ? "" : P,
            N = k.configTextList,
            I = k.saveMoneyAmount,
            B = k.productServiceTags;
          h = this.replaceProductKeys(h, t, e), h = this.handleRichText(h);
          var A = {
              9055: "heijingi",
              9030: "daijinquanbaoi",
              9037: "miandan",
              9049: "chuxingbaozhangi",
              9011: {
                3: "yanwuxiani",
                8: "tuigaixiani"
              } [t.insuranceType]
            },
            E = {
              9011: "rev-top-bg-height",
              9055: "rev-top-bg-height",
              9030: "rev-top-bg-max-width"
            } [v] || "rev-top-bg-low",
            L = d.default.uuid();
          this.shelfStorageOrigin[L] = t;
          var M = {
            uuid: L,
            Type: i,
            buttonText: this.data.revision3 ? "订" : "预订",
            image: s,
            mainTitle: p,
            salePrice: f,
            marketPrice: ["9030"].indexOf(v) > -1 ? g : null,
            subTitle: h,
            showPop: !1,
            tag: [],
            interactionStyleCode: m,
            skuCode: y,
            spuCode: T,
            categoryType: v,
            shelfCode: C,
            shelfType: b,
            channelRecommendIconTag: u,
            salePointSummaryRich: r,
            bgClass: E,
            specialOffer: c,
            isShowSpecialOffer: D,
            isShowI: x,
            evs: A[v] || "",
            priority: S,
            attach12306: t.extendInfo.attach12306,
            productServiceDes: (N || {}).productServiceDes,
            identificationCode: _,
            saveMoneyAmount: I,
            selectPointSummary: l,
            productServiceTags: B,
            productTag3: (N || {}).productTag3,
            tagPic: (N || {}).tagPic || "",
            stickText: (N || {}).stickText || "",
            channelHighlightA1: (N || {}).ChannelHighlightA1 || ""
          };
          if (this.data.revision3) {
            var O = n.sellingPoints || [];
            O.length && O.map((function(e) {
              e && (e.i = a.replaceSkuEmptyStr(e.i))
            }));
            var U = (n.packageBenefits || []).length;
            U && n.packageBenefits.forEach((function(i) {
              i.saleInfo = a.replaceProductKeys(i.saleInfo, t, e)
            }));
            var q = this.getChannelDiscounts(t, e, this.data.tdInfo),
              R = q.amount,
              G = q.saleReduce,
              F = q.salePriceAndSaleReduce,
              V = q.marketingDetails,
              j = q.marketingTrackVal,
              H = q.mileagePromotion,
              X = w.globalData.train.marketingConfig,
              z = X;
            Object.assign(M, {
              addPriceItemSwitch: X && X.addPriceItemSwitch,
              removeSeatPriceReduce: z,
              discountAmount: R,
              goodsTicketPrice: this.handleGoodsSeatPrice(e, z ? 0 : R),
              goodsTicketPriceV2: this.handleGoodsSeatPrice(e),
              recommendTag: this.replaceSkuEmptyStr(n.recommendTag),
              channelColors: n.channelColors || "",
              saleReduce: G,
              salePriceAndSaleReduce: F,
              sellingPoints: O,
              packageBeneNum: U,
              mutexCode: t.mutexCode || "",
              isShowI: !(!U && !n.productDetail),
              marketingDetails: V,
              marketingTrackVal: j,
              mileagePromotion: H
            })
          }
          return M
        },
        getChannelDiscounts: function(e, t, i) {
          var a = e.extendInfo,
            n = a.saleReduce,
            r = a.salePriceAndSaleReduce,
            o = {
              amount: Number(n || 0),
              saleReduce: Number(n || 0),
              salePriceAndSaleReduce: Number(r || 0),
              marketingTrackVal: null
            },
            s = this.getMarketingDiscount(e, t, i),
            u = s.discount,
            c = s.trackVal;
          return c && (o.marketingTrackVal = c), u.marketingDetails ? Object.assign({}, o, u) : (u = this.getShelfSubsidyDiscount(e)).amount > 0 ? Object.assign({}, o, u) : (u = this.getMileageDiscount(e)).amount > 0 ? Object.assign({}, o, u) : o
        },
        getShelfSubsidyDiscount: function(e) {
          var t = {
              amount: 0
            },
            i = e.extendInfo.ancillarySubsidy;
          return i ? (i.discountType == u.tEnum.AncillarySubsidyDiscountType.Subsidy && (t.amount = Number(i.discountAmount)), i.giftType == u.tEnum.AncillarySubsidyGiftType.Mileage && (t.amount = Number(i.giftAmount)), t) : t
        },
        getMileageDiscount: function(e) {
          var t = {
            amount: 0
          };
          try {
            var i = e.extendInfo.mileagePromotion;
            if (!i) return t;
            var a = i.mileageBqInfo,
              n = Number(a.valuePrice || 0);
            return t.amount = n, t.saleReduce = 0, t.salePriceAndSaleReduce = 0, t.mileagePromotion = {
              code: i.code,
              name: i.name,
              amount: n
            }, m.mileageAddRecordCheck(f.MilesActivityCode.ChannelBonus, !0) || this.apiPost(this.tApi.milesAdd, {
              activityCode: f.MilesActivityCode.ChannelBonus,
              balance: a.exchangedMileageAmount
            }), t
          } catch (e) {
            return t
          }
        },
        getMarketingDiscount: function(e, t, i) {
          var a = {
              amount: 0
            },
            n = {},
            r = this.makeMarketingDetails(e, t);
          if (r && (n = {
              type: i.type,
              from: i.depStationName,
              to: i.arrStationName,
              depDateTime: i.depDate + " " + i.depTime,
              arrDateTime: i.arrDate + " " + i.arrTime,
              runtime: i.runTimeMin,
              trainCode: i.trainCode,
              seat: t.cn,
              price: r.ticketPrice,
              categoryType: e.categoryType,
              spuCode: e.spuCode,
              skuCode: e.skuCode,
              salePrice: e.salePrice,
              title: e.mainTitle || e.productName || "",
              showPrice: r.finalPrice,
              youhuiTag: r.discountPrice,
              isLichengActivity: r.hasMileage,
              youhuiList: r.discountList
            }, m.pushEvent("book15-yh-show", n), w.globalData.train.marketingConfig)) {
            a.amount = r.discountApplied, a.marketingDetails = r;
            var o = e.extendInfo.mileagePromotion;
            if (o) {
              var s = o.mileageBqInfo,
                u = Number(s.valuePrice || 0);
              a.mileagePromotion = {
                code: o.code,
                name: o.name,
                amount: u
              }, m.mileageAddRecordCheck(f.MilesActivityCode.ChannelBonus, !0) || this.apiPost(this.tApi.milesAdd, {
                activityCode: f.MilesActivityCode.ChannelBonus,
                balance: o.mileageBqInfo.exchangedMileageAmount
              })
            }
          }
          return {
            discount: a,
            trackVal: n
          }
        },
        showV3Explain: function(e, t) {
          var i = this;
          if (!d.default.getVal(e, "currentTarget.dataset.disabled")) {
            var a = null,
              n = e.currentTarget.dataset,
              r = n.opt,
              o = n.tapfrom;
            if (t) a = t.shelf, this.goodsPoint("wx-train-detail-click", [a]);
            else if (e && e.detail && e.detail.sellGood) a = e.detail.sellGood, this.goodsPoint("wx-train-detail-click", [a]);
            else {
              if (!r.isShowI) return;
              if (!(a = this.shelfStorageOrigin[r.uuid])) return;
              var s = "exChange" == o ? "wx-train-HXP15HG-detail-click" : "wx-train-detail-click";
              this.goodsPoint(s, r)
            }
            a = JSON.parse(JSON.stringify(a));
            var u = wx.tcUtil.get(a, "extendInfo.configTextList") || {},
              c = u.packageBenefits,
              l = void 0 === c ? [] : c,
              h = u.headSalePoint,
              p = u.productPicture,
              g = a.extendInfo || {};
            Object.assign(g, {
              productName: a.productName,
              salePrice: a.salePrice,
              marketPrice: a.marketPrice
            }), l.length ? g.configTextList.equityInfoList = l.map((function(e, t) {
              var a = e.code || "",
                n = e.saleDetail;
              return a && a.includes(f.shelfEnum.insurance) && "@compensateClause" == e.saleDetail && (n = f.shelfEnum.insurance), {
                equityCode: e.code,
                equityDetail: n,
                equityName: e.name,
                equityOrder: t + 1,
                equityPhoto: "A" == i.data.ccxqiNew ? e.picture1 : e.picture,
                equityPhoto2: e.picture,
                equitySalePoint: e.saleInfo,
                equitySummray: e.summary,
                recomPic: e.recomPic,
                productName: e.productName,
                productTag1: e.productTag1,
                productTag2: e.productTag2,
                productIntro: e.productIntro,
                productImg: e.productImg,
                productDetail: e.saleDetail,
                proDetailImg: e.proDetailImg,
                topTipText: e.tipText,
                headSalePoint: e.headSalePoint,
                productPicture: e.productPicture
              }
            })) : Object.assign(g.configTextList, {
              salePoint: h,
              productPhoto: p
            }), r && this.setData({
              curOpt: {
                Type: r.Type,
                buttonText: r.buttonText
              }
            }), this.skuDesc = this.selectComponent("#skuDescV2"), this.skuDesc.init({
              productName: a.productName,
              extendInfo: g,
              isV3: !0,
              categoryType: a.categoryType,
              sellGoodNewStyle: a.sellGoodNewStyle,
              closeFn: function() {
                i.popStashOpt = null, t && t.cancelFn && t.cancelFn()
              }
            }), this.popStashEvent = e, this.popStashOpt = t, this.skuDesc.show()
          }
        },
        sellGoodDetailPopShow: function(e) {
          e && e.detail && (this.skuDescV2Pop = this.selectComponent("#skuDescV2Pop"), this.skuDescV2Pop.init(e.detail), this.skuDescV2Pop.show())
        },
        showPasswayExplain: function(e) {
          var t = e.currentTarget.dataset.item,
            i = this.shelfStorageOrigin[t.uuid];
          if (i) {
            this.goodsPoint("wx-train-detail-click", i), m.pushEvent("ccxq-" + t.evs + "-click");
            var a = wx.tcUtil.get(i, "extendInfo.configTextList") || {},
              n = a.productServiceDes,
              r = a.proServiceDes,
              o = n || r || "";
            o = o.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
            var s = {};
            if (!(s = i.extendInfo) && i.products && i.products.length) s = (i.products.find((function(e) {
              return e.isInsurance
            })) || i.products[0] || {}).extendInfo;
            s = Object.assign(s || {}, {
              productName: i.productName,
              salePrice: i.salePrice,
              marketPrice: i.marketPrice
            });
            var u = "";
            "9049" == i.categoryType && s.subSkuInfos && s.subSkuInfos.some((function(e) {
              return "33" == e.spuCode
            })) && (u = "9011_33");
            var c = this.data,
              l = (c.revSeats || [])[c.revCurrSeatIdx || 0] || {},
              d = [P.rob, P.preRob].includes(l._type);
            !s.attach12306 || d ? (this.skuDesc = this.selectComponent("#skuDesc"), this.skuDesc.init({
              type: i.categoryType,
              insuranceType: i.insuranceType,
              title: i.productName,
              desc: o,
              extendInfo: s,
              spuCode: u || i.spuCode
            })) : (this.skuDesc = this.selectComponent("#skuDescV2"), this.skuDesc.init({
              productName: i.productName,
              extendInfo: i.extendInfo
            }), this.popStashEvent = e), this.skuDesc.show()
          }
        },
        popOrderBook: function() {
          if (this.popStashEvent) {
            this.skuDescV2Pop && this.skuDescV2Pop.closePop();
            var e = this.popStashEvent.target.dataset,
              t = e.action,
              i = e.tapfrom;
            this.data.revision3 && (this.skuDesc && this.skuDesc.closePop(), t = ["rob", "preRob"].includes(this.data.revCurrSeat._type) ? "seatBtnTap" : "optBtnTap");
            var a = this.selectComponent("#cash-back");
            if ("trainX" === i && a) return a.goBook(), void(this.popStashEvent = void 0);
            if (this.popStashOpt) return this.popStashOpt.callback(), this.popStashOpt = null, void(this.popStashEvent = null);
            t && (this[t](this.popStashEvent), this.popStashEvent = void 0)
          }
        },
        sellGoodOrderBook: function() {
          var e = this.selectComponent("#sellGoodTemp");
          e && e.closePop(), this.sellGoodJumpFn && this.sellGoodJumpFn()
        },
        getSalePointSummary: function(e) {
          var t = "";
          if (Array.isArray(e)) {
            var i = [];
            e.map((function(e) {
              if (e.highLight) {
                var t = new RegExp(e.highLight, "g");
                e.text = (e.text || "").replace(t, '<span style="color:#00C777">' + e.highLight + "</span>")
              }
              i.push(e.text)
            })), t = i.join(" | ")
          } else t = e;
          return t
        },
        getSeatPassway: function(e, t, i) {
          var a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            n = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            r = this,
            o = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            s = arguments[6];
          Array.isArray(e) || (e = [e]);
          var u = {
            9504: 2,
            9049: 8,
            9055: 9,
            9053: 7,
            9011: 13,
            9030: 12,
            9037: 14,
            9513: 16,
            9523: 17,
            9524: 18,
            9509: 20
          };
          this.data.grabChannelShelf && (u[9529] = 19);
          var c = {},
            l = function(e, i, a) {
              var n = r.getCurrencyPassway(e, i, a);
              return c[e.cn] || (c[e.cn] = []), c[e.cn].push(n), r.detailShelfSwitching && Array.isArray(i.sceneCodes) && i.sceneCodes.includes("H9GPMS_NEW") || c[e.cn].length && c[e.cn].sort((function(e, t) {
                return e.priority - t.priority
              })), !s && r.setSeatPasswayShelfs2Store(t, e, a, i, !1, o), n
            },
            h = function(e, t) {
              return r.isFitProductSeat(e, t)
            },
            p = function(e) {
              if (!a) return [];
              var t = (a.productCategories || []).find((function(t) {
                return t.categoryType === e.categoryType
              }));
              return t && t.products || []
            };
          return e.map((function(e) {
            var a = (e = e || {}).productCategories || [],
              o = !0,
              f = !1,
              g = void 0;
            try {
              for (var m, y = a[Symbol.iterator](); !(o = (m = y.next()).done); o = !0) {
                var T = m.value,
                  v = T.products || [];
                if (v.length) {
                  var S = u[T.categoryType];
                  if (S) {
                    var C = !0,
                      b = !1,
                      D = void 0;
                    try {
                      for (var w, x = function() {
                          var i = w.value;
                          if (!n && i.num < 1) return "continue";
                          if (2 == S) {
                            var a = !0,
                              o = !1,
                              u = void 0;
                            try {
                              for (var f, g = v[Symbol.iterator](); !(a = (f = g.next()).done); a = !0) {
                                var m = f.value;
                                if ((m = m || {}).shelfCode = e.shelfCode, m.shelfType = e.shelfType, m.sceneCodes = e.sceneCodes || [], h(i, m))
                                  if (m.extendInfo.attach12306) l(i, m, 2);
                                  else {
                                    var y = l(i, m, 6),
                                      T = p(m).find((function(e) {
                                        return !e.extendInfo.attach12306 && h(i, e)
                                      }));
                                    if (T) {
                                      var C = T.extendInfo,
                                        b = C.configTextList,
                                        D = void 0 === b ? {} : b,
                                        x = C.packAuxiliary,
                                        k = void 0 === x ? "" : x,
                                        P = D.popTitle,
                                        _ = D.subTitle,
                                        N = D.popLButton,
                                        I = D.popRButton,
                                        B = D.popLinkUrl;
                                      y.showPop = !0, y.popData = {
                                        title: P,
                                        subTitle: _,
                                        price: T.salePrice,
                                        leftBtnText: N,
                                        rightBtnText: I,
                                        linkUr: B,
                                        isGuidePrivateDomain: "sy" == k || "gjAsy" == k,
                                        biItemId: d.default.getVal(T, "oldSkuInfo.id", "")
                                      }
                                    }
                                  }
                              }
                            } catch (e) {
                              o = !0, u = e
                            } finally {
                              try {
                                !a && g.return && g.return()
                              } finally {
                                if (o) throw u
                              }
                            }
                          } else
                            for (var A = 0; A < v.length; A++) {
                              var E = v[A] || {};
                              if (h(i, E)) {
                                E.shelfCode = e.shelfCode, E.shelfType = e.shelfType, E.sceneCodes = e.sceneCodes || [];
                                var L = l(i, E, S);
                                if (7 == S) {
                                  var M = r.data.revSeats,
                                    O = r.getTopPsInfo(E, M);
                                  if (O) {
                                    var U = {
                                      sleepDownConfig: {
                                        IsShow: !0
                                      },
                                      topPsInfo: O
                                    };
                                    if (t.runTimeMin > 360) {
                                      var q = M.findIndex((function(e) {
                                        return e.cn === i.cn
                                      }));
                                      q > -1 && (U.revCurrSeatIdx = q)
                                    }!s && r.setData(U)
                                  } else(c[i.cn] || []).pop()
                                } else if (8 == S && E.extendInfo.configTextList.specialOffer) {
                                  var R = !0,
                                    G = !1,
                                    F = void 0;
                                  try {
                                    for (var V, j = E.extendInfo.configTextList.specialOffer[Symbol.iterator](); !(R = (V = j.next()).done); R = !0) {
                                      var H = V.value;
                                      H.t = r.replaceProductKeys(H.t, E, i), L.tag.push(H.t)
                                    }
                                  } catch (e) {
                                    G = !0, F = e
                                  } finally {
                                    try {
                                      !R && j.return && j.return()
                                    } finally {
                                      if (G) throw F
                                    }
                                  }
                                }
                              }
                            }
                        }, k = i[Symbol.iterator](); !(C = (w = k.next()).done); C = !0) x()
                    } catch (e) {
                      b = !0, D = e
                    } finally {
                      try {
                        !C && k.return && k.return()
                      } finally {
                        if (b) throw D
                      }
                    }
                  }
                }
              }
            } catch (e) {
              f = !0, g = e
            } finally {
              try {
                !o && y.return && y.return()
              } finally {
                if (f) throw g
              }
            }
          })), c
        },
        isFitProductSeat: function(e, t) {
          return !(t.suitCabinCodes || []).length || t.suitCabinCodes.indexOf(e.code) > -1
        },
        getTopPsInfo: function(e, t) {
          if ("9503" == (e || {}).categoryType || "9049" == (e || {}).categoryType) {
            var i = (t || []).find((function(e) {
              return "硬卧" == e.name || "二等卧" == e.name || "动卧" == e.name
            }));
            if (!i) return null;
            var a = e.extendInfo.configTextList,
              n = a.salePointSummary || "";
            n = this.replaceProductKeys(n, e, i), n = this.handleRichText(n);
            var r = e.salePrice;
            return {
              mainTitle: e.productName,
              subTitleTwo: n,
              TicketAmt: i.downPrice,
              sleepDownPrice: r || "",
              seat: i,
              imgSrc: a.packHeadImgUrl || "",
              showPop: !1,
              skuCode: e.skuCode || "",
              shelfCode: e.shelfCode,
              categoryType: e.categoryType
            }
          }
          return null
        },
        topPsJump: function() {
          this.revEvent("ccxqy-zdxptd-click", {
            isNightTime: this.data.nightListToDetail ? 1 : 0
          }), this.data.topPsInfo.showPop ? (this.selectComponent("#sleepDownPop").show(), m.pushEvent("wx-ccxqywxptk-show")) : this.jumpToSleepDownBook()
        },
        sleepDownEVS: function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          if (e) {
            var t = this.data.tdInfo,
              i = this.data.topPsInfo,
              a = i.seat,
              n = i.skuCode,
              r = i.shelfCode,
              o = i.categoryType;
            m.pushEvent(e, {
              dptloc: t.depStationName,
              arrloc: t.arrStationName,
              endtime: t._arrDateTime,
              statime: t._depDateTime,
              trainno: t._trainNo,
              usedtimeps: t.runTimeMin,
              isLogin: D.getTrainLogged(),
              seatinfo: a.cn + "-" + a.price + "-" + a.seats,
              uuid: this.uuid,
              skucode: n,
              spucode: "",
              position: 0,
              status: "",
              categoryType: o,
              shelfCode: r,
              unionId: m.getStorage("tongcheng.unionid") || ""
            })
          }
        },
        jumpToSleepDownBook: function() {
          var e = this.data.topPsInfo,
            t = this.data.tdInfo,
            i = this.getBookUrl(t, 7, e.seat, t._depDateTime, t._arrDateTime, "1774063658", {
              isRealSleepDown: !0,
              skuCode: e.skuCode
            });
          wx.navigateTo({
            url: i
          }), this.sleepDownEVS("yingwoxiapu-click")
        },
        setLoginEvtArg: function(e, t) {
          var i = {
            fromPage: "直达车次详情页"
          };
          if (e && e.skuCode && (i.skuDetail = {
              b15_sku_code: e.skuCode,
              b15_shelf_code: e.shelfCode,
              position: e._position
            }), t) {
            var a = ["A", "B"].includes(this.noBianjieEntrance);
            (!["A", "B", "C", "D"].includes(this.noBianjieEntrance) || a) && (i.showPreferentialGuid = !0, i.incrementAmount = Number(t.incrementAmount), i.depStationCode = t.depStationCode, i.arrStationCode = t.arrStationCode, i.isBackLogin = !1, a && (i.ticketAmount = Number(t.ticketAmount), i.reductionAmount = Number(t.reductionAmount)))
          }
          var n = this.data.tdInfo;
          n && (i.depStationCode = n.depStationCode, i.arrStationCode = n.arrStationCode, i.depDate = n.depDate, i.loadUseCar = !0), w.globalData.train.extLoginPageArgs = i
        },
        grabGoToLogin: function(e) {
          var t = this;
          return new Promise((function(i) {
            var a = "/page/mergeTrain/12306/login/login",
              n = t.data.crossCountryType,
              r = {
                isNewXList: 1,
                seatName: e.name || "",
                from: "trainDetail",
                crossCountryType: n,
                isZrqp: "A" == t.data.zrqpGroup ? 1 : 0
              };
            a += m.toUrlArgs(r), t.grabGoLoginBack = function() {
              t.grabGoLoginBack = null, i()
            }, wx.navigateTo({
              url: a
            })
          }))
        },
        getSeatPrice: function(e) {
          var t = this.data.revCurrSeat;
          return (e || {}).price || (t || {}).price || ""
        },
        navigateToLogin: function(e, t, i) {
          var a = this.data,
            n = a.tdInfo,
            r = a.revCurrSeat,
            o = a.crossCountryType;
          if (i) {
            var s = {
                skuCode: i.skuCode,
                shelfCode: i.shelfCode,
                _position: i.Position
              },
              u = {
                showPreferentialGuid: !0,
                ticketAmount: r && r.price,
                incrementAmount: i.salePrice,
                reductionAmount: i.mileagePromotion && i.mileagePromotion.amount,
                depStationCode: n.depStationCode,
                arrStationCode: n.arrStationCode
              };
            this.setLoginEvtArg(s, u)
          }
          var c = "/page/mergeTrain/12306/login/login",
            l = {
              isNewXList: 1,
              trainId: n.id,
              seatPrice: this.getSeatPrice(),
              seatName: (r || {}).name,
              from: "trainDetail",
              crossCountryType: o,
              dptloc: n.depStationName,
              arrloc: n.arrStationName,
              endtime: n._arrDateTime,
              statime: n._depDateTime,
              trainno: n._trainNo,
              usedtimeps: n.runTimeMin,
              seatClassCode: (r || {}).code
            };
          c += m.toUrlArgs(l), this.data.noVerify12306 && (c += "&noVerify12306=" + JSON.stringify(this.data.noVerify12306)), m.setStorage("tmp_loginBackMaybethisUrl", t), m.setStorage("tmp_loginCallbackUrl", e), wx.hideLoading(), wx.navigateTo({
            url: c
          })
        },
        listPageRefresh: function() {
          if (+new Date - this.loadTime > 18e4 || this.disabledTrain) {
            this.disabledTrain && (this.disabledTrain = !1);
            var e = this.getPrePage();
            e && e.onListRefresh && setTimeout((function() {
              e.onListRefresh()
            }), 150)
          }
        },
        openStopOver: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return a = t.data.tdInfo, n = {
                    fromCityCode: a.depStationCode,
                    toCityCode: a.arrStationCode,
                    fromCity: a.depStationName,
                    toCity: a.arrStationName,
                    trainNo: a.trainNo,
                    trainCode: a.trainCode,
                    fromDate: a.depDate,
                    startStationCode: a.startStationCode
                  }, m.pushEvent("ccxq-jtz-click"), e.next = 5, t.getSeatNoTicket(a);
                case 5:
                  if (e.t0 = e.sent, e.t0) {
                    e.next = 8;
                    break
                  }
                  e.t0 = {};
                case 8:
                  if (r = e.t0, !Array.isArray(r.plans)) {
                    e.next = 15;
                    break
                  }
                  return t.selectComponent("#newStopOverBuyMore").open(n), t.setData({
                    buyMoreArr: r.plans
                  }), m.pushEvent("stopStation-youpiaofangan-show"), e.abrupt("return");
                case 15:
                  t.selectComponent("#newStopOver").open(o({}, n, {
                    isPreRob: t.data.isPreRob
                  }));
                case 17:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        getSeatNoTicket: function(t) {
          var i = this;
          return n(e().mark((function a() {
            var n, r, o, s, u, c, l, d;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (n = t.trainAvs, r = t.depStationCode, o = t.arrStationCode, s = t.depStationName, u = t.arrStationName, c = t.trainCode, l = t.depDate, !(n.filter((function(e) {
                      return "W" != e.seatClassCode && 0 == +e.num
                    })).length > 0 && i.stopStationRecDuomaiSwitch)) {
                    e.next = 7;
                    break
                  }
                  return e.next = 5, i.apiPost(i.tApi.hxPlans, {
                    depStation: s,
                    depStationCode: r,
                    arrStation: u,
                    arrStationCode: o,
                    depDate: l.replace(/-/g, ""),
                    trainNo: c,
                    keyword: "HX_STOP_OVER",
                    abList: {
                      "20240605_stopStationRecDuomai": "A"
                    },
                    platId: 852
                  });
                case 5:
                  return d = e.sent, e.abrupt("return", d);
                case 7:
                  return e.abrupt("return", null);
                case 8:
                case "end":
                  return e.stop()
              }
            }), a, i)
          })))()
        },
        setPoint: function(e, t) {
          m.pushEvent(e, t)
        },
        cancelNoVerifyTD: function() {
          this.IsGuidePrivateDomain && wx.navigateTo({
            url: "/page/mergeTrain/webapp/h5webview/h5webview?needwrap=1&src=" + encodeURIComponent(this.GuidePrivateUrl)
          }), this.selectComponent("#noVerifyTDLayer").hide(), this.noVerifyEvVal.shelfItemList[0].buttonContext = this.data.noVerifyTD.leftBtnText, m.pushEvent("mianheyantd-ccxqtkbuxuyao-click", this.noVerifyEvVal)
        },
        acceptNoVerifyTD: function() {
          wx.navigateTo({
            url: this.willJumpUrl
          }), this.selectComponent("#noVerifyTDLayer").hide();
          var e = {
            ab: "A"
          };
          this.noVerifyEvVal.shelfItemList[0].buttonContext = this.data.noVerifyTD.rightBtnText, m.pushEvent("mianheyantd-ccxqtkjixugoupiao-click", Object.assign(e, this.noVerifyEvVal))
        },
        cancelSleepPop: function() {
          m.pushEvent("wx-ccxqgtjtcfq-click"), this.selectComponent("#sleepDownPop").hide()
        },
        acceptSleepPop: function() {
          this.jumpToSleepDownBook(), m.pushEvent("wx-ccxqywxptkjxgp-click"), this.selectComponent("#sleepDownPop").hide()
        },
        setElePoint: function(e, t, i) {
          var a = {
            refid: "1052257345",
            source: D.getTrainLogged() ? 1 : 0,
            uuid: this.uuid
          };
          i && Object.assign(a, i), t && (a.price = t), m.pushEvent(e, a)
        },
        showStuW: function() {
          m.pushEvent("ccxq-xuesheng-click");
          var e = "https://wx.17u.cn/hcpzt/vitamin/instructions/tc?type=xs";
          this.data.noGrab && (e += "&hiddenGrab=1 "), wx.navigateTo({
            url: "/page/home/webview/webview?src=" + encodeURIComponent(e)
          })
        },
        goToSutNotice: function() {
          var e = "https://wx.17u.cn/hcpzt/vitamin/instructions/tc?type=xs";
          this.data.noGrab && (e += "&hiddenGrab=1 "), m.pushEvent("ccxq-xuesheng-click"), wx.navigateTo({
            url: "/page/home/webview/webview?src=" + encodeURIComponent(e)
          })
        },
        gotoPreStuNotice: function() {
          var e = this.tWeb.utilsPrefix + "stuReservation";
          m.pushEvent("wx-stubanner-click", {
            scene: "student"
          }, "学生专享banner点击"), wx.navigateTo({
            url: "/page/home/webview/webview?needwrap=1&src=" + encodeURIComponent(e)
          })
        },
        bottomLink: function(e) {
          var t = e.currentTarget.dataset.type;
          this.data.isDuomaiSearch ? t = "dm" : "jf" !== t && (t = 1 == this.data.crossCountryType ? "zlkj" : this.data.isCrossBorderStation ? "kj" : t);
          var i = "https://wx.17u.cn/hcpzt/vitamin/instructions/tc?type=" + t;
          this.data.noGrab && (i += "&hiddenGrab=1 "), wx.navigateTo({
            url: "/page/home/webview/webview?src=" + encodeURIComponent(i)
          }), m.pushEvent("goupiaoxuzhi-click")
        },
        getPrePage: function() {
          var e = m.findMuchPageUrlAt("preload/list/list");
          return getCurrentPages()[e] || ""
        },
        jumpToBd: function(e) {
          var t = this.data,
            n = t.tdInfo,
            r = t.isStu,
            s = e.detail || {},
            u = s.isBanner,
            c = s.plan,
            l = s.travelPlans,
            d = s.travelPopPlans,
            h = s.trainMap,
            p = s.isChannel,
            f = s.travelChannelPlans;
          u = u && !p;
          var g = c || {},
            y = g.curPlan,
            T = g.defaultSeat,
            v = g._type,
            S = g._traceId,
            C = g.requestid,
            b = g.refId;
          if ("train" == v) {
            b = b || y.refId;
            var D = function(e) {
                return (e || []).filter((function(e) {
                  return "train" == e._type
                }))
              },
              w = D(l),
              x = D(d),
              k = D(f),
              P = [].concat(i(w), i(x), i(k)),
              _ = [];
            P.map((function(e) {
              var t = (e.detailSchema || {}).item;
              t && (0 > _.findIndex((function(e) {
                return e && e.recommendSeatClass == t.recommendSeatClass && e.relatedTrainId == t.relatedTrainId
              })) && _.push(t))
            })), this.trainStore.setStore("xcx_train_detail_grab_info", {
              trainMap: o(a({}, n.id, n), h),
              guaranteeSchemaPlan: _,
              _traceId: S,
              _requestId: C || ""
            });
            var N = m.toUrlArgs({
              trainId: n.id,
              date: n.depDate,
              seatClassCode: y.grabSeatCode,
              student: r,
              grabType: "4",
              guaranteeTrainId: y.relatedTrainId,
              guaranteeSeatClass: y.recommendSeatClass,
              outRefid: this.options.outRefid,
              _refid: b,
              fromChannel: this.options.fromChannel || ""
            });
            wx.navigateTo({
              url: "/page/mergeTrain/skyline/guarantee/guaranteeBook/guaranteeBook" + N
            })
          } else if ("bus" == v) {
            this.trainStore.setStore("xcx_train_other_bdplans", {
              trainMap: n,
              guaranteeSchemaPlan: c
            });
            var I = m.toUrlArgs({
              trainId: n.id,
              date: n.depDate,
              seatClassCode: T.seatClassCode,
              student: r,
              _refid: b,
              pageFrom: 1
            });
            wx.navigateTo({
              url: "/page/mergeTrain/baodi/grabBaodiPlan/grabBaodiPlan" + I
            })
          }
        },
        forceLogin12306: function() {
          if (6 != this.options.h) {
            var e = {
              beforeGrabSelfBuyGuide: !1,
              grabTicket: !0,
              guaranteeGrabSelfBuyGuide: !0
            };
            w.globalData.train.grabForceLogin12306 = e.guaranteeGrabSelfBuyGuide, w.globalData.train.normalGrabForceLogin12306 = e.beforeGrabSelfBuyGuide, w.globalData.train.getLinkerFailLoginOrRefresh = !0, v.getConfiguration("h1_force_login_config").then((function(e) {
              var t = d.default.getVal(e, "iTrainConfig.h1_force_login_config");
              w.globalData.train.h1h6ForceLogin = null == t || t
            })), v.getUnionIdAb("signOutGuideConfig").then((function(e) {
              w.globalData.train.exit12306ToLogin = e
            }))
          }
        },
        noVerify12306Confirm: function() {
          wx.navigateTo({
            url: this.noVerify12306Url
          }), m.pushEvent("zgxd-qxscydbjxzljyd -click"), this.goodsPoint("wx-train-product-click", this.cancelMaxTimesSkuInfo || [])
        },
        noVerify12306Cancel: function() {
          wx.navigateTo({
            url: this.noVerify12306CancelUrl
          }), this.removePssStorage(), w.globalData.train.routeName = "继续12306购票", m.pushEvent("zgxd-qxscydbjxz12306gp-click"), this.goodsPoint("wx-train-product-cancel", this.cancelMaxTimesSkuInfo || [])
        },
        noVerify12306Close: function() {
          this.goodsPoint("wx-train-product-cancel", this.cancelMaxTimesSkuInfo || [])
        },
        loginedToBook: function(e) {
          wx.navigateTo({
            url: e
          }), this.removePssStorage()
        },
        removePssStorage: function() {
          p.passStore.getCheckedHandler(p.PassConsts.tCKey).remove(), p.passStore.getWXFriendsHandler().remove()
        },
        addSellSku: function(e) {
          var t = this,
            i = d.default.getVal(e, "currentTarget.dataset", {}),
            a = i.opt,
            n = i.seat,
            r = i.pop;
          if (a && n) {
            a.seat = n || {};
            var o = this.guideProduct.guideSellGood;
            this.sellGood = this.getSeatPasswayShelfs(this.data.tdInfo, a.seat, o.passwayType, o.skuCode) || [];
            var s = this.sellGood[0];
            if (!s) {
              if (r) return;
              return void this.optBtnTap(e)
            }
            return s.sellGoodNewStyle = !1, s.sellGoodUpdatedStyle = !0, s.isXGSell = !0, a.sellData = s, a.Type = o.passwayType, a.skuCode = o.skuCode, a.shelfCode = s.shelfCode, a.attach12306 = s.extendInfo && s.extendInfo.attach12306, a._addsku = r ? "pop" : "add", r ? s.categoryType == f.shelfEnum.specialized ? void this.showV3Explain(e, {
              shelf: s,
              cancelFn: function() {
                t.goodsPoint("wx-train-product-cancel", [s])
              },
              callback: function() {
                t.sellGoodJump(a)
              }
            }) : (this.setData({
              sellGood: s
            }), this.selectComponent("#sellGoodTemp").setConfig({
              isCardLayout: !0,
              whiteCross: !1,
              barStyle: "background: #B2B2B2;",
              boxStyle: "background: #EFEFF4;overflow: visible;",
              altHold: !1,
              showTouchBar: !1,
              closeFn: function() {
                t.goodsPoint("wx-train-product-cancel", [s])
              },
              buttons: [{
                txt: "+¥" + s.salePrice + "预订",
                style: "font-size: 32rpx",
                fn: function() {
                  return t.sellGoodJump(a)
                }
              }]
            }), void this.goodsPoint("wx-train-detail-click", [s])) : void(this.isLocked("addSellSku") || this.sellGoodJump(a))
          }
        },
        sellGoodJump: function(e) {
          this.optBtnTap({
            currentTarget: {
              dataset: {}
            },
            detail: e
          })
        },
        jumpToTrainDetailH5: function(e) {
          m.pushEvent("ccxq-lcxx-click");
          var t = this.data.tdInfo,
            i = e.target.dataset.type,
            a = this.tWeb.h5Prefix + "coachDetail";
          a += m.toUrlArgs({
            depDate: t.depDate,
            depStation: t.depStationCode,
            arrStation: t.arrStationCode,
            trainCode: t.trainCode,
            type: encodeURIComponent(i)
          }), wx.navigateTo({
            url: '/page/home/webview/webview?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(a)
          })
        },
        findHotelCrossText: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (a = t.data, n = a.isDuomaiSearch, r = a.tdInfo, !n) {
                    e.next = 3;
                    break
                  }
                  return e.abrupt("return");
                case 3:
                  t.apiPost(t.tApi.getCityCodeByStationName, {
                    names: [r.depStationName, r.arrStationName]
                  }).then((function(e) {
                    if (e) {
                      var i = e[0] || "",
                        a = e[1] || "",
                        n = t.data.trainHotelAd;
                      Object.assign(n.tourInfo, {
                        orgCityCode: i,
                        destCityCode: a,
                        orgCityShortName: "",
                        destCityShortName: "",
                        departureDate: r.depDate,
                        arrivalTime: r.arrDate,
                        refId: t.options.refid || ""
                      }), t.setData({
                        trainHotelAd: n
                      })
                    }
                  }));
                case 4:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        handleBack: function() {
          var e = this;
          if ((getCurrentPages() || []).length > 1) {
            if (this.isShowOrderBookPop()) return void wx.navigateBack();
            if ("B" == this.shengqianB15yingxiaotanchuang && this.canShowTrainXAlert()) return void this.setData({
              "trainX.bannerPopShow": !0
            });
            if (this.canShowFollowPop()) {
              this.collectPoint("collectGuidePop-show"), m.setStorage("followPopExpTime", m.getServerDate().setHours(23, 59, 59, 999));
              var t = this.data || {},
                i = t.showShopCart,
                a = t.isShowSalesReminder,
                n = "",
                r = "";
              return i ? (n = "暂无余票，建议先加购物车", r = '车次暂无余票，建议加入购物车，<span style="color: #06C584;">实时监控余票动态，无需重新查找</span>，便于多方案对比挑选', a && (n = "车次即将开售，建议先加购物车", r = "本车次将于" + this.preSaleDatetime.replace(/\s/g, "") + '开售。建议提前加入购物车，<span style="color: #06C584;">无需重新查找，便于秒杀下单</span>')) : (n = "有票提示", r = "设置有票提示，余票24小时查询，有票实时通知", a && (n = "是否为车次设置开售提醒？", r = this.preSaleDatetime + "开售，提前20分钟通知，预约开售信息不错过")), void this.showWxModal({
                type: i ? "B" : "A",
                title: n,
                content: r,
                richText: i,
                contentStyle: i ? "font-size:28rpx;" : "",
                button: [{
                  type: "cancel",
                  text: i ? "继续返回" : "暂不添加",
                  style: "font-weight: 400;color: #666;",
                  fn: function() {
                    e.collectPoint("collectGuidePop-back"), wx.navigateBack()
                  }
                }, {
                  text: i ? "加入购物车" : "添加提醒",
                  style: i ? "" : "font-weight: 600;color: #06C584;",
                  fn: function() {
                    e.collectPoint("collectGuidePop-collect"), e.handleCollect()
                  }
                }]
              })
            }
            wx.navigateBack()
          } else m.pushEvent("seatgobackhome-click"), wx.reLaunch({
            url: "/page/home/index/index?wxrefid=" + (this.options.outRefid || "")
          })
        },
        collectPoint: function(e) {
          var t = this.data || {},
            i = t.lowerPriceSeat,
            a = t.isShowSalesReminder,
            n = t.seats;
          m.pushEvent(e, {
            type: a ? f.COLLECT_SCENE_TYPE.PRE : (i || {}).num > 0 ? f.COLLECT_SCENE_TYPE.RM : f.COLLECT_SCENE_TYPE.AN,
            seatinfo: (n || []).map((function(e) {
              return e.name + "-" + e.num
            })).join("|")
          })
        },
        toLinkH5: function(e) {
          var t = e.currentTarget.dataset.type,
            i = "https://wx.17u.cn/hcpzt/vitamin/instructions/tc?type=" + t;
          this.data.noGrab && (i += "&hiddenGrab=1 "), wx.navigateTo({
            url: "/page/home/webview/webview?src=" + encodeURIComponent(i)
          }), "dm" === t ? m.PEVT(18432, "ccqqy-dmxi-click") : "tc" === t && m.PEVT(18437, "ccqqy-tcxi-click")
        },
        cloneData: function(e) {
          return JSON.parse(JSON.stringify(e))
        },
        isLocked: function(e) {
          var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3e3,
            i = this._lockData;
          return i || (this._lockData = i = {}), !!i[e] || (i[e] = !0, setTimeout((function() {
            i[e] = !1
          }), t), !1)
        },
        loadAbCfgs: function(e) {
          var t = this;
          v.getUnionIdAbs(["GetCacheConfigUnionIdArray", "loginTrueIsShowPopup", "cancelTagFrontConfig"]).then((function(e) {
            var i = e.GetCacheConfigUnionIdArray ? "0" : "1";
            w.globalData.train.request12306ContactsType = i, t.loginedPop = e.loginTrueIsShowPopup || !1, t._cancelTagFrontConfig = e.cancelTagFrontConfig || !1
          })), this.forceLogin12306(), m.getPassMobileNoVerifyAb()
        },
        initHxDuomai: function(e) {
          if (w.globalData.train.h5DuomaiRefid = null, "1" == e.isDuomai && e.duomaiItem && (e.h5duomaiDeatilUrl || w.globalData.train.duomaiDeatilUrl)) {
            var t = e.dmRefid || e.refid || "1506619340",
              i = decodeURIComponent(e.h5duomaiDeatilUrl || "");
            (e = Object.assign(e, m.queryStringToJson(i || w.globalData.train.duomaiDeatilUrl))).refid = t, e.dmRefid && (e.outRefid = t), w.globalData.train.h5DuomaiRefid = t, w.globalData.train.duomaiOrderData = {
              duomaiItem: JSON.parse(decodeURIComponent(e.duomaiItem))
            }, delete e.duomaiItem, this.options = e
          } else if ("1" == e.isDuomai) {
            var a = e.dmRefid || "560635549";
            w.globalData.train.h5DuomaiRefid = a
          }
          if ("1" == e.isDuomai) {
            var n = w.globalData.train.duomaiOrderData.duomaiItem;
            this.setData({
              duomaiItem: n,
              isDuomaiSearch: !0
            }), m.pushEvent("duomai-ccxqgonggao-show", JSON.stringify({
              itemid: n.itemId
            }))
          }
          this._refid = e.refid || "", ["367347881", "367347882", "367347892", "405736311", "367347841", "367347846", "367347856", "405736261", "367347896", "1769436970", "1769454002"].indexOf(this._refid) > -1 ? this._isHXRefid = !0 : this._isHXRefid = !1
        },
        initStu: function(e) {
          var t = this;
          1 == e.stu && (this.setData({
            trainTopTitle: "车次详情（学生票）"
          }), m.loadStuSellCfg(e.queryDate).then((function(e) {
            if (e) {
              var i = e;
              i.subTitle = "A" != w.globalData.train.newStudentPrice ? "学生票暂显成人价，实际以占座成功后为准" : i.subTitle, t.setData({
                stuTipConfig: i
              }), m.pushEvent("ccxq-xuesheng-show")
            }
          })))
        },
        showAdDetail: function(e) {
          e.detail.type == M && this.trainHotelAdShowDetail(e)
        },
        willShow: function(e) {
          var t = {},
            i = e.detail,
            a = i.type,
            n = i.val;
          a == M && (t[M + ".show"] = n), a == O && (t[O + ".bannerShow"] = n), this.setData(t)
        },
        trainHotelAdShown: function() {
          this.setData({
            "trainHotelAd.show": !0
          })
        },
        trainHotelAdShowDetail: function(e) {
          this.setData({
            "trainHotelAd.adDetail": {
              show: !0,
              titleUrl: e.detail.titleUrl,
              imageUrl: e.detail.imageUrl
            }
          })
        },
        clearCache: function() {
          w.globalData.train.bdErQiList && delete w.globalData.train.bdErQiList, w.globalData.train._buyKpRefid = null, m.setStorage("tmp_loginCallbackUrl", ""), m.setStorage("tmp_loginBackMaybethisUrl", ""), m.setStorage("train_login_options", ""), m.setStorage("login_btn_code", ""), b.remove("train_detail_12306channel_verify_data")
        },
        getPasswaySceneCodes: function() {
          var e = void 0,
            t = 9;
          return e = [this.options.h == t ? "H9GPMS" : "NORMAL"], this.detailShelfSwitching && this.options.h == t && (e = ["H9GPMS_NEW"]), this.data.nightListToDetail && !this.nightShelf && (e = []), e
        },
        loadShelfs: function() {
          var t = this;
          return n(e().mark((function a() {
            var n, r, o, s, u, c, l, d, h, p;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return m.pushEvent("wx-cxq-shelf-islogin", {
                    isLogin: D.getTrainLogged()
                  }), n = t.data, r = n.tdInfo, o = n.nightListToDetail, s = n.revision3, (u = t.getPasswaySceneCodes()).push("QX3CJS"), 9 == t.options.h && (c = w.globalData.train.freeLightSpeed, l = r.limiter || {}, u = c && 0 == l.saleState ? [].concat(i(u), ["MFJSB"]) : [].concat(i(u), ["H9ZRQP", "H9YYQBP", "H9QPCCXQHB", "H9QPCCXQYY"])), o && !t.nightShelf && u.push("YJGP"), t.shelfStorageOrigin = {}, d = [], s && (t.dsSceneCode = "12306-XG", u.push(t.dsSceneCode)), e.next = 11, t.needGetMarketingDetails();
                case 11:
                  return h = e.sent, e.next = 14, t.currencyGetShelf(r, {
                    abTests: d,
                    sceneCodes: u,
                    paramExt: {
                      login12306: D.getTrainLogged(),
                      grabTrainScene: 2,
                      newH9GPMSShelf: t.detailShelfSwitching
                    },
                    api: h ? t.tApi.trainDetailShelf : t.tApi.shelfSearch
                  });
                case 14:
                  p = e.sent, t.uuid = (p || {}).uuid || "", t._shelfs = (p || {}).shelfDetails || [], t._trainXShelfs = t.tUtils.cloneDeep(t._shelfs), s && (t._shelfs = t._shelfs.filter((function(e) {
                    return "T-TC-JPXQ-C4" != e.shelfCode
                  }))), C.setStore("channelShelfUuid", t.uuid);
                case 20:
                case "end":
                  return e.stop()
              }
            }), a, t)
          })))()
        },
        h9openConfig: function() {
          var e = this,
            t = D.getTrainLogged(),
            i = (D.getTrainUser() || {}).accountName || "";
          if (t && i) {
            var a = {
              url: this.tApi.getUnionIdAbTest,
              params: {
                keyNames: "hNineThreeChannelsIsOpenArray"
              },
              type: "GET"
            };
            this.$ajax(a).then((function(t) {
              e.revCurrSeatOpen = !!t.hNineThreeChannelsIsOpenArray && !e.data.nightObj.disable12306, m.pushEvent(e.revCurrSeatOpen ? "ShouQi_show1" : "ZhanKai_show1")
            }))
          }
        },
        fitItem: function(e) {
          var t = [],
            i = !1;
          return e.trainAvs.map((function(e) {
            t.push(e.price), e.cn = h.seatClassEnum[e.seatClassCode], e.houBuSeatFlag = e.candidate, e.candidate && (i = e.candidate)
          })), t.sort((function(e, t) {
            return e - t
          })), {
            tType: e.type,
            trainno: e.trainCode,
            fmtime: e.depTime,
            totime: e.arrTime,
            tocity: e.arrStationName,
            fmcity: e.depStationName,
            depStationCode: e.depStationCode,
            arrStationCode: e.arrStationCode,
            SaleFlag: e.limiter.saleState,
            SaleFlags: e.limiter.saleFlags,
            note: e.limiter.note,
            accbyidcard: e.feature.checkInByIdCard,
            IsFuXin: e.feature.trainFlag.indexOf("1") > -1,
            CrossDay: e.arrivalDays,
            ticketstatus: e.trainAvs,
            isbook: "Y" == e.limiter.canByNow ? 1 : 0,
            CanSale: "Y" == e.limiter.canByNow ? 1 : 0,
            HouBuTrainFlag: i,
            SeatFlag: (e.feature.trainFlag || "0").split(","),
            usedtimeps: e.runTimeMin,
            TrainLongNo: e.trainNo,
            SaleDatetime: e.limiter.limitDate,
            ToDateTime: e.arrDate + " " + e.arrTime,
            StartDateTime: e.depDate + " " + e.depTime,
            price: t[0] || 0,
            fmtimeps: 1 * e.depTime.replace(/:/g, ""),
            uniqueId: e.id,
            PayByPoint: e.feature.payByPoint
          }
        },
        isOverSaleTime: function(e) {
          var t = m.getServerDate().getTime();
          return 42e4 > g.parseDate(decodeURIComponent(e.fromDateTime) + ":00").getTime() - t && (m.showAlert("车次已过售票时间，重新查询", "知道了", "#00C777", (function() {
            var t = decodeURIComponent,
              i = {
                date: e.queryDate,
                fromcity: t(e.fromCityName),
                tocity: t(e.toCityName),
                BeginType: e.BeginType,
                ArrType: e.ArrType,
                BeginId: e.BeginId,
                ArrId: e.ArrId,
                fromShare: "shareCard"
              };
            wx.redirectTo({
              url: "/page/mergeTrain/preload/list/list" + m.toUrlArgs(i)
            })
          }), "车次信息获取失败"), !0)
        },
        nearTicketCountDown: function() {
          this.countDownTimeOut && clearTimeout(this.countDownTimeOut);
          var e = g.parseDate(this.data.tdInfo._depDateTime + ":00").getTime(),
            t = m.getServerDate().getTime();
          this.diffTime = t - (new Date).getTime();
          var i = 42e4,
            a = e - t;
          a > i && 18e5 > a && (m.pushEvent("countdown_bar_show"), this.setData({
            nearStartTip: m.miniAppTipsData.list.nearStartTip
          }), this.changeTime(a - i))
        },
        changeTime: function(e) {
          var t = this,
            i = void 0,
            a = void 0,
            n = void 0;
          if (e > 0) {
            i = parseInt(e / 1e3 / 60 / 60), a = parseInt(e / 1e3 / 60 % 60), i = 10 > i ? "0" + i + "时" : i + "时", n = 10 > (n = parseInt(e / 1e3 % 60)) ? "0" + n + "秒" : n + "秒", e -= 1e3;
            var r = (a = 10 > a ? "0" + a + "分" : a + "分").toString() + n.toString();
            this.setData({
              countdown: r
            }), this.countDownTimeOut = setTimeout((function() {
              t.changeTime(e)
            }), 1e3)
          } else clearTimeout(this.countDownTimeOut), this.setData({
            countdown: "00分00秒",
            countEnd: !0
          }, (function() {
            m.pushEvent("countdown_zero_show"), this.handleTimeDone()
          }))
        },
        handleTimeDone: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (!t.waitPageShow) {
                    e.next = 3;
                    break
                  }
                  return e.next = 3, t.waitPageShow;
                case 3:
                  (a = m.findMuchPageUrlAt("preload/list/list")) > -1 && (n = getCurrentPages(), (r = n[a]) && r.onListRefresh && setTimeout((function() {
                    r.onListRefresh()
                  }), 150), wx.navigateBack({
                    delta: n.length - a - 1
                  }));
                case 5:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        checkCrossBorderStation: function() {
          var e = this,
            t = this.data.trainData,
            i = {
              fromStation: t.fromName,
              toStation: t.toName
            };
          this.apiGet(this.tApi.checkCrossBorderStation, i).then((function(t) {
            var i = t || {},
              a = i.fromStaionCrossBorder,
              n = i.toStationCrossBorder,
              r = i.crossCountryType;
            e.setData({
              isCrossBorderStation: a || n,
              crossCountryType: r || 0
            })
          }))
        },
        getConfigAb: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o, s, u, c, l, d, h, p, f, g, y, T, v, S, C, b, D, x, k, P;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return a = ["channelNameOrder", "channelNameColor", "detailShareButton", "detailActive", "HEGUIqiangpiaojiasutiaozshiyan", "yejian", "noBianjieEntrance", "ccxqiNew", "norenlianheyan", "shengqianB15yingxiaotanchuang", "oldUserLogin", "qiangpiaohegui", "WXC13shelfSwitching", "noGrab", "openNopasswordPayAb", "zhilianmianmi", "B15_discountMax", "QP_B15_discountMax", "caichanzengxian"], e.next = 3, t.apiPost(t.tApi.configuration, {
                    keys: a,
                    raw: !0
                  });
                case 3:
                  n = e.sent, r = n && n.iTrainSwitch || {}, o = r.channelNameOrder, s = r.channelNameColor, u = r.detailShareButton, c = r.detailActive, l = r.HEGUIqiangpiaojiasutiaozshiyan, d = r.yejian, h = r.noBianjieEntrance, p = r.ccxqiNew, f = r.norenlianheyan, g = r.shengqianB15yingxiaotanchuang, y = r.oldUserLogin, T = r.qiangpiaohegui, v = r.WXC13shelfSwitching, S = r.noGrab, C = r.openNopasswordPayAb, b = r.zhilianmianmi, D = r.B15_discountMax, x = r.QP_B15_discountMax, k = r.caichanzengxian, Object.assign(w.globalData.train, {
                    oldUserLoginAb: y,
                    grabMatchRule: "A" == l,
                    noBianjieEntrance: h,
                    norenlianheyan: f,
                    grabFitRule: ["B", "C", "D", "E", "F"].includes(T),
                    openNopasswordPayAb: "A" == C,
                    zhilianmianmi: "B" == b,
                    caichanzengxian: "A" == k
                  }), t.channelNameOrder = o || "Z", t.channelNameColor = s || "Z", t.detailShelfSwitching = "B" == v, t.shengqianB15yingxiaotanchuang = g, t.nightShelf = "A" == d, t.showShareBtn = "A" == u, t.detailActive = c, P = 9 == t.options.h, t.forceLoginAB = ["B", "D"].includes(h), t.noBianjieEntrance = h, t.newForceLoginAB = ["A", "C"].includes(h), t.oldUserLogin = ["A", "B", "C"].includes(y), t.setData({
                    b15DiscountMaxAb: D,
                    b15DiscountMax: ["A", "B", "C", "D", "E", "F"].includes(D),
                    qp_b15DiscountMaxAb: x,
                    qp_b15DiscountMax: ["A", "B", "C", "D", "E", "F"].includes(x),
                    noGrab: "A" == S,
                    ccxqiNew: p,
                    grabChannelShelf: P,
                    grabFitRule: m.getGlobalTrainData("grabFitRule")
                  });
                case 19:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        getCommonCfg: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o, s, u;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return a = ["T_HightValueUser", "channelNameColorConfig", "sellOutTipConfig"], e.next = 3, t.apiPost(t.tApi.getConfiguration, {
                    keys: a
                  });
                case 3:
                  n = e.sent, (r = (n || {}).iTrainConfig || {}).T_HightValueUser && (o = d.default.getVal(r.T_HightValueUser, "unionId", []), s = m.getStorage("tongcheng.unionid"), t.isHightValueUser = o.includes(s)), u = r.channelNameColorConfig || {}, t.sellOutTipEnabled = !!r.sellOutTipConfig, t.setData({
                    yxConfig: {
                      color: u[t.channelNameColor] || "",
                      group: t.channelNameOrder
                    }
                  });
                case 9:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        nightPopClose: function() {
          this.selectComponent("#nightPop").hide()
        },
        showBuyLessPop: function() {
          this.selectComponent("#buyLessPop").setConfig({
            title: "上车补票"
          }).show()
        },
        getIsOldUser: function() {
          var e = this;
          this.apiGet(this.tApi.getIsOldUser, {}).then((function(t) {
            t && (0 == t.data ? ((w.globalData.train || {}).isNewUser = 1, e.isNewUser = 1) : ((w.globalData.train || {}).isNewUser = 0, e.isNewUser = 0))
          }))
        },
        queryOrderBookPopTag: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return a = ["TRAIN_B15yudingtankuang"], e.next = 3, t.apiPost(t.tApi.queryUserTags, {
                    scenes: a
                  });
                case 3:
                  if (e.t0 = e.sent, e.t0) {
                    e.next = 6;
                    break
                  }
                  e.t0 = {};
                case 6:
                  n = e.t0, r = {}, a.map((function(e) {
                    var t = (n[e] || {}).properties || {};
                    r[e] = {
                      userTag: m.shortObj(t, "OUT_PLACE_ITEMS.0", ""),
                      pointData: {
                        OUT_AB_RECORD: t.OUT_AB_RECORD,
                        OUT_PLACE_ITEMS: t.OUT_PLACE_ITEMS
                      }
                    }
                  })), o = r.TRAIN_B15yudingtankuang || {}, t._orderBookPopTag = o.userTag, m.pushEvent("rulai-B15yudingtankuang-show", o.pointData);
                case 12:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        paramsToString: function(e) {
          var t = "";
          for (var i in e) t += "&" + i + "=" + e[i];
          return t.slice(1)
        },
        jumpTrainUtils: function() {
          var e = this.data.tdInfo;
          m.pushEvent("trainDetailTrainTag-click", {
            type: e.feature.trainFlag
          });
          var t = this.tWeb.utilsPrefix + "coachDetail";
          t += m.toUrlArgs({
            depDate: e.depDate,
            depStation: e.depStationCode,
            arrStation: e.arrStationCode,
            trainCode: e.trainCode
          }), wx.navigateTo({
            url: '/page/home/webview/webview?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(t)
          })
        },
        showWxModal: function(e) {
          var t = this.selectComponent("#wxModal");
          t && t.show(e)
        },
        clearTimes: function() {
          var e = this;
          ["countDownTimeOut", "preGrabTimer"].map((function(t) {
            e[t] && clearTimeout(e[t])
          }))
        },
        sleep: function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e3;
          return new Promise((function(t) {
            setTimeout((function() {
              t()
            }), e)
          }))
        },
        initPreGrabTip: function() {
          this.preGrabTimer && clearTimeout(this.preGrabTimer);
          var e = this.data,
            t = e.tdInfo,
            i = void 0 === t ? {} : t,
            a = e.isPreRob,
            n = e.revision3,
            r = e.preGrabCountdown,
            o = d.default.getVal(i, "limiter", {}),
            s = o.limitDate,
            u = o.saleState;
          if (1 == this.options.preGrabFlag) {
            delete this.options.preGrabFlag;
            var c = 1;
            return u == f.LimiterSaleState.Normal && (c = 0, m.showToast("车次已开售，抓紧预订吧")), void m.pushEvent("trainDetail-AutoRefresh", {
              isCache: c
            })
          }
          if (a && n && s && u == f.LimiterSaleState.NotSale && 1 != this.options.fromWxSearch) {
            var l = m.getServerDate(),
              h = m.getDateTime(s) - l;
            return 0 >= h || h >= 3e5 ? void(r && this.setData({
              preGrabCountdown: ""
            })) : (this.setData({
              preRobText: g.format(g.parseDate(s), "MM月dd号hh:mm") + "开售",
              preGrabCountdown: this.formatLeftTime(h)
            }), void this.grabCountDown(h))
          }
          r && this.setData({
            preGrabCountdown: ""
          })
        },
        formatLeftTime: function(e) {
          var t = Math.floor(e / 1e3 / 60 % 60),
            i = Math.floor(e / 1e3 % 60),
            a = "";
          return t && (a += t + "分"), a + ((i = 10 > i ? "0" + i : i) + "秒")
        },
        grabCountDown: function(t) {
          var i = this;
          return n(e().mark((function a() {
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (i.pageShow || !i.waitPageShow) {
                    e.next = 5;
                    break
                  }
                  return e.next = 3, i.waitPageShow;
                case 3:
                  return i.initPreGrabTip(), e.abrupt("return");
                case 5:
                  i.preGrabTimer = setTimeout((function() {
                    return 0 >= (t -= 1e3) ? (i.preGrabTimer && clearTimeout(i.preGrabTimer), void i.reloadPage()) : (i.setData({
                      preGrabCountdown: i.formatLeftTime(t)
                    }), void i.grabCountDown(t))
                  }), 1e3);
                case 6:
                case "end":
                  return e.stop()
              }
            }), a, i)
          })))()
        },
        reloadPage: function() {
          var e = this.data.tdInfo || {};
          C.clearStore(e.id + "_trainDetail");
          var t = this.options;
          t.preGrabFlag = 1, t.serverTime = encodeURIComponent(g.format(m.getServerDate(), "yyyy-MM-dd hh:mm:ss")), m.redirectToUrl("/page/mergeTrain/detail/detail", t)
        },
        initGrabRate: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o, s, u, c, l, h, p, f, T, v;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (a = t.data, n = a.tdInfo, r = void 0 === n ? {} : n, o = a.isPreRob, s = a.hasPrebookSeat, a.isStu, u = a.preRobDate, c = w.globalData.train || {}, l = c.prebookSuccessGroup, h = c.wxstudentV2, p = d.default.getVal(r, "limiter", {}), f = p.limitDate, ["A", "C"].includes(l) && o && f) {
                    e.next = 5;
                    break
                  }
                  return e.abrupt("return");
                case 5:
                  return e.next = 7, t.apiPost(t.tApi.newGrabSuccessRate, {
                    depStationCode: r.depStationCode,
                    arrStationCode: r.arrStationCode,
                    trainNoList: [r.trainCode]
                  });
                case 7:
                  if ((T = e.sent) && T.successRateInfo && !y.isEmptyObject(T.successRateInfo)) {
                    e.next = 10;
                    break
                  }
                  return e.abrupt("return");
                case 10:
                  v = g.format(g.parseDate(f), "MM月dd号hh:mm") + "开售", h && s && u ? v = "现在下单预约，预计" + u + "可查看结果" : s && (v = "正常" + g.format(g.parseDate(f), "MM月dd日hh:mm") + "开售，立即下单，提前兑现车票"), t.setData({
                    preRobText: v,
                    preRateLv: m.grabRateTxt(100 * T.successRateInfo[r.trainCode])
                  });
                case 13:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        querySellOutData: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return a = t.data.tdInfo, n = void 0 === a ? {} : a, e.next = 3, v.getSoldoutTips({
                    enabled: t.sellOutTipEnabled,
                    tdInfo: n
                  });
                case 3:
                  (r = e.sent) && t.setData({
                    sellOutData: r
                  });
                case 5:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        switchPreGrabDuomai: function() {
          this.setData({
            "preDuoMaiData.isOpen": !this.data.preDuoMaiData.isOpen
          }), this.data.preDuoMaiData.isOpen ? m.pushEvent("traindetail-QPduomai-click") : m.pushEvent("traindetail-QPduomai-cancel")
        },
        handleTravelPlan: function(e) {
          var t = (e.detail || {}).travelChannelPlans || [];
          this.setData({
            travelChannelPlans: t
          })
        },
        getCodeOptions: function(t) {
          var i = this;
          return n(e().mark((function a() {
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return e.abrupt("return", new Promise((function(e) {
                    T.bQRCode(t.scene, (function(t) {
                      var i = (t || {}).PathJson || {};
                      e(i)
                    }), (function() {
                      e({})
                    }))
                  })));
                case 1:
                case "end":
                  return e.stop()
              }
            }), a, i)
          })))()
        },
        handleCardShow: function() {
          m.pushEvent("xqjpcard-show", this.getShareEventData()), m.pushEvent("裂变_ccxq_jieping_show", {
            "实验号": "20251208_invite_hy_zyq",
            "实验分组": this.detailActive
          }, "裂变_分享者老截屏弹窗曝光")
        },
        initUserInfo: function() {
          var t = this;
          return n(e().mark((function i() {
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return e.prev = 0, e.next = 3, new Promise((function(e) {
                    return m.getUserInfo(e)
                  }));
                case 3:
                  e.next = 8;
                  break;
                case 5:
                  e.prev = 5, e.t0 = e.catch(0), m.pushEvent("trainDetail_initUserInfo_error", String(e.t0));
                case 8:
                case "end":
                  return e.stop()
              }
            }), i, t, [
              [0, 5]
            ])
          })))()
        },
        unifiedVerifySuccessCallBack: function() {
          var e = this,
            t = m.getH5PostData("faceVerifyResult"),
            i = m.getH5PostData("goods-shelves-forverify");
          this.optBtnTapEventTemp && ((t || i && i.verifyResult) && D.getTrainLoggedWithAutologin("trainDetail").then((function() {
            e.optBtnTapEventTemp && e.optBtnTap(e.optBtnTapEventTemp), e.optBtnTapEventTemp = null
          })), i && 1 == i.isKp && (i.kpRefid && (w.globalData.train._buyKpRefid = i.kpRefid), this.verifyBuyKp(), this.optBtnTapEventTemp = null))
        },
        getActiveInfo: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o, s, u;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (a = t.data, n = a.tdInfo, r = a.revCurrSeat, n && r && r.code && r.price) {
                    e.next = 3;
                    break
                  }
                  return e.abrupt("return", !1);
                case 3:
                  if (o = (n.trainAvs || []).find((function(e) {
                      return e.seatClassCode === V
                    })) || {}, !(n.gdc && 21 == o.num && o.price >= 30 && "A" == t.detailActive)) {
                    e.next = 13;
                    break
                  }
                  return s = {
                    depTime: n.depDate + " " + n.depTime + ":00",
                    depStationCode: n.depStationCode,
                    depStationName: n.depStationName,
                    arrTime: n.arrDate + " " + n.arrTime + ":00",
                    arrStationCode: n.arrStationCode,
                    arrStationName: n.arrStationName,
                    trainCode: n.trainCode,
                    seatClass: r.code,
                    ticketPrice: String(r.price)
                  }, e.next = 8, t.apiPost(t.tApi.participate, s);
                case 8:
                  if (!(u = e.sent) || !u.recordCode) {
                    e.next = 13;
                    break
                  }
                  return t.recordCode = u.recordCode, t.actCode = u.actCode, e.abrupt("return", !0);
                case 13:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        getShareEventData: function() {
          var e = this.data,
            t = e.revSeats,
            i = e.revCurrSeatIdx,
            a = this.data.trainData,
            n = this.data.tdInfo || {},
            r = "";
          return (n.trainAvs || []).forEach((function(e) {
            r += e.seatClassName + (e.num > 0 ? "有票" : "无票") + "|"
          })), {
            fromName: a.fromName,
            toName: a.toName,
            trainNo: a.trainNo,
            fromDateCn: a.fromDateCn,
            trainSeats: r,
            currentSeat: ((t || [])[i] || {}).cn
          }
        },
        needGetMarketingDetails: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o, s;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (e.prev = 0, a = t.data, n = a.tdInfo, r = a.revision3, o = a.isStu, s = a.qp_b15DiscountMax, !o) {
                    e.next = 4;
                    break
                  }
                  return e.abrupt("return", !1);
                case 4:
                  if (r) {
                    e.next = 6;
                    break
                  }
                  return e.abrupt("return", !1);
                case 6:
                  if (s) {
                    e.next = 11;
                    break
                  }
                  if (0 == n.limiter.saleState) {
                    e.next = 9;
                    break
                  }
                  return e.abrupt("return", !1);
                case 9:
                  if (n.trainAvs.some((function(e) {
                      return e.num > 0
                    }))) {
                    e.next = 11;
                    break
                  }
                  return e.abrupt("return", !1);
                case 11:
                  return e.abrupt("return", !0);
                case 14:
                  return e.prev = 14, e.t0 = e.catch(0), e.abrupt("return", !1);
                case 17:
                case "end":
                  return e.stop()
              }
            }), i, t, [
              [0, 14]
            ])
          })))()
        },
        makeMarketingDetails: function(e, t) {
          var i = (w.globalData.train || {}).marketingConfig;
          if (!e.discountInfo || !e.discountInfo[t.code]) return null;
          var a = this.data,
            n = a.isStu,
            r = a.newStudentPrice,
            o = n && r,
            s = t.price,
            u = t.price_stu;
          !o || u && s != u || (o = !1);
          var c = e.discountInfo[t.code],
            l = c.discountDetails,
            d = c.discountPrice;
          return v.getMarketingDiscountDetails({
            discountDetails: l,
            discountPrice: d,
            ticketPrice: o ? u : s,
            stuFlag: o,
            abGroup: i && i.group || ""
          })
        },
        showMarketingPop: function(e) {
          var t = this,
            i = e.currentTarget.dataset.opt,
            a = this.cloneData(i.marketingDetails),
            n = a.stuFlag,
            r = a.ticketPrice,
            s = a.discountGroups,
            u = a.finalPrice,
            c = a.abGroup,
            l = this.selectComponent("#marketingDetailsPop");
          if (l) {
            var d = this.data.revCurrSeat,
              h = d && ("rob" == d._type || "preRob" == d._type);
            l.show({
              stuFlag: n,
              finalPrice: u,
              ticketPrice: r,
              discountGroups: s,
              abGroup: c,
              btnTxt: h ? "抢" == d._btnTextV3 ? "抢票" : d._btnTextV3 : "立即预订",
              callback: function() {
                h ? t.seatBtnTap({
                  currentTarget: {
                    dataset: o({
                      index: d._index
                    }, e.currentTarget.dataset)
                  }
                }) : t.optBtnTap({
                  currentTarget: {
                    dataset: e.currentTarget.dataset
                  },
                  detail: e
                }), t.goodsPoint("ccxq-lichengTagtk-click", [i])
              }
            })
          }
          this.goodsPoint("ccxq-lichengTagtk-show", [i])
        },
        initShareBtn: function() {
          if (!this.data.showCalendarCp) {
            var e = 0;
            try {
              var t = wx.getMenuButtonBoundingClientRect();
              t && t.width && (e = t.width)
            } catch (e) {
              m.pushEvent("getMenuButtonBoundingClientRectError")
            }
            this.showShareBtn && this.setData({
              menuBtnWidth: e,
              showShareBtn: !0,
              "navbar.isCustom": !0
            })
          }
        },
        trackTrainXEvent: function(e) {
          var t = e.detail,
            i = e.currentTarget;
          this.goodsPoint(t.action, [i.dataset.opt])
        },
        initCalendar: function() {
          var t = this;
          return n(e().mark((function i() {
            var a, n, r, o, s, u, c, l, d;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (a = t.selectComponent("#calendar")) {
                    e.next = 3;
                    break
                  }
                  return e.abrupt("return");
                case 3:
                  return e.next = 5, t.apiGet(t.tApi.querySaleDays);
                case 5:
                  (n = e.sent) && n.preB || (n = {
                    preB: {
                      preDays: "15",
                      preSaleDay: "45"
                    }
                  });
                  try {
                    r = n.preB, o = +r.preDays, s = m.getServerDate(), u = s.getTime(), c = new Date(u), l = new Date(u), d = l.getDate(), c.setDate(d + o + (r.preSaleDay - 1)), l.setDate(d + o - 1), a.init({
                      srvtime: s,
                      queryDate: g.format(t._queryDate, "yyyy-MM-dd"),
                      endDate: c,
                      endBookDate: l,
                      dTip: {
                        calendarTip: r.calendarNotic || ""
                      }
                    }), t.setData({
                      "navbar.isCustom": !0
                    })
                  } catch (e) {}
                case 8:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })))()
        },
        showCalendar: function() {
          this.setData({
            calendarMode: H
          }), m.pushEvent("ccxqdate")
        },
        hideCalendar: function() {
          this.setData({
            calendarMode: j
          })
        },
        chooseDate: function(e) {
          this.hideCalendar();
          var t = d.default.getVal(e, "detail.data");
          if (t) {
            var i = encodeURIComponent,
              a = this.options;
            delete a.trainId, a.lastQueryDate = a.queryDate;
            var n = this.data.tdInfo || {};
            n.depTime ? a.fromDateTime = t + " " + n.depTime : a.fromDateTime && (a.fromDateTime = a.fromDateTime.replace(a.queryDate, t)), a.queryDate = t, a.serverTime = i(g.format(m.getServerDate(), "yyyy-MM-dd hh:mm:ss")), m.redirectToUrl("/page/mergeTrain/detail/detail", a)
          }
        },
        jumpTrainList: function() {
          var e = m.findMuchPageUrlAt("preload/list/list");
          if (e > -1) {
            var t = getCurrentPages();
            wx.navigateBack({
              delta: t.length - e - 1
            })
          } else {
            var i = this.options,
              a = decodeURIComponent,
              n = {
                date: i.queryDate,
                fromcity: a(i.fromCity),
                tocity: a(i.toCity),
                BeginType: i.BeginType,
                ArrType: i.ArrType,
                fromCityName: i.fromCityName || "",
                toCityName: i.toCityName || "",
                h: i.h
              };
            m.redirectToUrl("/page/mergeTrain/preload/list/list", n)
          }
        },
        getLoginShelf: function() {
          var e = this,
            t = this.data.tdInfo,
            i = [];
          t.trainAvs.forEach((function(e) {
            i.push({
              cabinClass: e.seatClassCode,
              cabinPrices: Object.values(e.seatPrices || {}).map((function(e) {
                return {
                  cabinCode: e.seatCode,
                  seats: e.num,
                  price: e.price
                }
              }))
            })
          }));
          var a = {
            businessScope: 50,
            reqSource: 62,
            shelfType: 1,
            tripSegments: [{
              segmentIndex: 1,
              depStationCode: t.depStationCode,
              depTime: t.depDate + " " + t.depTime + ":00",
              arrStationCode: t.arrStationCode,
              arrTime: t.arrDate + " " + t.arrTime + ":00",
              runtime: t.runTimeMin,
              segmentExt: {
                trainNo: t.trainCode,
                trainType: t.type
              },
              cabins: i,
              trainId: t.id,
              carryNo: t.trainCode
            }],
            sceneCodes: ["NORMAL"]
          };
          this.apiPost(this.tApi.shelfSearch, a).then((function(t) {
            var i = (t || {}).shelfDetails || [];
            e.initLoginShelf(i, t && t.uuid)
          }))
        },
        initLoginShelf: function(e, t) {
          var i = this.data,
            a = i.seats,
            n = i.tdInfo;
          this.loginVerifyShelf = {};
          var r = a.filter((function(e) {
            return e.num > 0
          }));
          if (r.length) {
            var o = ["NORMAL"];
            e = e.filter((function(e) {
              return e.shelfType == f.ShelfType.page && function(e, t) {
                return e.findIndex((function(e) {
                  return t.sceneCodes.includes(e)
                })) > -1
              }(o, e)
            })), this.loginVerifyShelf = this.getSeatPassway(e, n, r, null), this.loginVerifyShelf.uuid = t
          }
        },
        queryNoPasswordPay: function() {
          var e = this;
          this.apiPost(this.tApi.getPayAuthorize, {
            isNormal: !0
          }).then((function(t) {
            var i = t || {},
              a = i.code,
              n = i.data;
            1 == a && n && n.contractStatus && (w.globalData.train.noPasswordPaySigned = n.contractStatus == u.tEnum.PayAuthorizeContractStatus.Signed, e.payAuthInfo = n, m.pushEvent("B15Mianmi-show", {
              kaitongmianmi: w.globalData.train.noPasswordPaySigned ? "1" : "0"
            }))
          }))
        }
      };
      return s.onShareAppMessage = function(e) {
        var t = u.tEnum.OnlyShareFrom,
          i = u.tEnum.ShareType,
          a = u.tEnum.PageId,
          n = this.options,
          r = this.data.trainData,
          o = {
            trainId: n.trainId,
            ArrBizType: n.ArrBizType,
            ArrId: n.ArrId,
            ArrType: n.ArrType,
            BeginBizType: n.BeginBizType,
            BeginId: n.BeginId,
            BeginType: n.BeginType,
            fromCity: n.fromCity,
            fromCityName: n.fromCityName,
            fromDateTime: n.fromDateTime,
            fromSource: n.fromSource,
            h: n.h,
            isNewUser: this.isNewUser,
            isWorkTime: n.isWorkTime,
            outRefid: n.outRefid,
            queryDate: n.queryDate,
            refid: n.refid,
            schemeType: n.schemeType,
            serverTime: n.serverTime,
            stu: n.stu,
            toCity: n.toCity,
            toCityName: n.toCityName,
            trainNo: n.trainNo,
            fromShare: "shareCard",
            detailActive: this.detailActive
          },
          s = this.getShareEventData(),
          c = m.getDateTime(r.fromDateCn),
          l = g.format(c, "MM月dd日") + " " + r.fromTime + "出发的火车";
        if (o.onlyShareFrom = e.from == i.MENU ? t.SGD_SHARE : d.default.getVal(e, "target.dataset.sharetype", "") == i.CUTSCREEN ? t.JIEPING_SHARE : t.OTHER_SHARE, d.default.getVal(e, "target.dataset.sharetype", "") == t.BTN_SHARE && (o.onlyShareFrom = t.BTN_SHARE, s.shareFrom = t.BTN_SHARE), o.onlyShareKey = m.getOnlyShareKey(a.DETAIL, o.onlyShareFrom), m.pushEvent("xqshare-click", s), d.default.getVal(e, "target.dataset.sharetype", "") == i.SHARE_FRIEND) {
          var h = this.selectComponent("#shareMask");
          h && h.handleCloseShareMask();
          var p = "https://wx.17u.cn/tripactivities/sitTogether/home?actCode=" + this.actCode + "&shareCode=" + this.recordCode,
            f = "/page/home/webview/webview?src=" + encodeURIComponent(p) + '&needwrap=1&isSocket=TravelTrainH5&navBg={"frontColor":"#000000", "backgroundColor":"#FFE3E7"}';
          return m.pushEvent("裂变_ccxq_sharepopup_click", {
            "活动名称": "火车票行程分享",
            "实验号": "20251208_invite_hy_zyq",
            "实验分组": "A",
            "来源名称": "车次详情页",
            fromid: (m.getStorage("tongcheng.unionid") || "") + "_" + m.getServerDate().getTime(),
            "是否关键性点击": "是"
          }, "裂变_车次详情页坐一起分享弹窗点击"), {
            title: r.fromName + "到" + r.toName + "，跟我组队抢连座票！",
            path: f,
            imageUrl: "https://file.40017.cn/trainwechat/miniapp/detail/share/share_friend_bg-v2.png"
          }
        }
        return {
          title: r.fromName + " - " + r.toName + " " + l,
          path: "/page/mergeTrain/detail/detail?" + this.paramsToString(o),
          imageUrl: "https://file.40017.cn/trainwechat/miniapp/detail/share/share_bg_v2.png"
        }
      }, x.mixins(s), Object.assign(s, l), s
    }
    return function(e, i) {
      if ("function" != typeof i && null !== i) throw new TypeError("Super expression must either be null or a function, not " + t(i));
      e.prototype = Object.create(i && i.prototype, {
        constructor: {
          value: e,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), i && (Object.setPrototypeOf ? Object.setPrototypeOf(e, i) : e.__proto__ = i)
    }(c, u.BasePage), s(c, [{
      key: "onLoad",
      value: function() {
        var t = n(e().mark((function t(i) {
          var a, n, r, o, s, u, c, l, h, p, S, b, x, k, P, _, N, I, B, A, E, L, M, O, U, q = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (C.getStore("tTraceId") || (C.setStore("tTraceId", d.default.uuid()), this._storeTraceIdFlag = !0), !i.scene || i.fromCity || i.trainId) {
                  e.next = 6;
                  break
                }
                return e.next = 4, this.getCodeOptions(i);
              case 4:
                "shareImage" === (a = e.sent).fromShare && (i = a);
              case 6:
                if (!["shareCard", "shareImage"].includes(i.fromShare)) {
                  e.next = 10;
                  break
                }
                if (!this.isOverSaleTime(i)) {
                  e.next = 10;
                  break
                }
                return e.abrupt("return");
              case 10:
                if (this.options = i, this.loadTime = +new Date, w.globalData.train = w.globalData.train || {}, this.trainStore.clearStore("trainBookingToOrderDetail"), this.clearCache(), this.initHxDuomai(i), d.default.getVal(y, "userInfo.unionId")) {
                  e.next = 19;
                  break
                }
                return e.next = 19, this.initUserInfo();
              case 19:
                return this.initStu(i), e.next = 22, this.getConfigAb();
              case 22:
                return e.next = 24, this.getCommonCfg();
              case 24:
                if (this.getIsOldUser(), this.queryOrderBookPopTag(), this.queryNoPasswordPay(), m.pageEvent(), m.getMiniAppTipsData(), n = decodeURIComponent, this._queryDate = m.getDateTime(n(i.queryDate)), r = g.format(this._queryDate, "MM月dd日") + " " + m.getDateAssistStr(new Date, this._queryDate), w.globalData.train.isCareMode && (r = g.format(this._queryDate, "MM月dd日") + m.getDateAssistStr(new Date, this._queryDate)), this.autoLoginPromise = D.getTrainLoggedWithAutologin("trainDetail"), o = {
                    urlOptions: i,
                    zrqpGroup: 9 == i.h ? "A" : "",
                    trainTopTitle: r + "出发",
                    queryDateF: g.format(this._queryDate, "yyyy-MM-dd"),
                    queryDateStr: g.format(this._queryDate, "MM-dd") + " " + m.getDateAssistStr(new Date, this._queryDate),
                    "trainData.fromDate": g.format(this._queryDate, "MM月dd日") + " " + m.getDateAssistStr(new Date, this._queryDate),
                    isStu: 1 == i.stu,
                    loveCare: w.globalData.train.isCareMode || "false" == i.isWorkTime && "1" != i.nightListToDetail,
                    "navbar.background2": w.globalData.train.isCareMode || "false" == i.isWorkTime && "1" != i.nightListToDetail ? "url(https://file.40017.cn/iflight/common/booking-nav.png) no-repeat center bottom / cover" : "url(https://file.40017.cn/trainwechat/icon/navbar.png) no-repeat",
                    countEnd: !1,
                    countdown: "",
                    newStudentPrice: w.globalData.train.newStudentPrice,
                    isHKb: w.globalData.train.HKGuideDeskSwitch && "false" != i.isWorkTime,
                    nightListToDetail: "1" == i.nightListToDetail,
                    nightObj: i.nightObj && JSON.parse(i.nightObj) || {},
                    showCalendarCp: 1 == i.fromWxSearch && i.h == f.HModes.h9 && !this.data.isDuomaiSearch,
                    totalTopHeight: w.globalData.totalNavHeightNew || 0
                  }, 1 >= (getCurrentPages() || []).length && (o["navbar.image2"] = "https://file.40017.cn/trainwechat/product/miniapp/common/home-white.png", o["navbar.size2"] = "width:60rpx; height:60rpx; margin: 0 20rpx;", m.pushEvent("seatgobackhome-show")), this.setData(o), 1 != this.options.preGrabFlag) {
                  e.next = 41;
                  break
                }
                return e.next = 41, this.sleep(3e3);
              case 41:
                return e.next = 43, this.initTrain(i);
              case 43:
                if (e.sent) {
                  e.next = 56;
                  break
                }
                if (!this._noTicketFlag && !this._preGrabFlag) {
                  e.next = 48;
                  break
                }
                return this._autoBackTimer = setTimeout((function() {
                  q._autoBackTimer = null;
                  var e = q._preGrabFlag ? "车次暂未开售" : "该车次已无票";
                  m.showToast(e, (function() {
                    getCurrentPages().length > 1 ? wx.navigateBack() : wx.reLaunch({
                      url: "/page/home/index/index?wxrefid=" + (q.options.outRefid || "")
                    })
                  }))
                }), 1e3), e.abrupt("return");
              case 48:
                if (!this.options.lastQueryDate) {
                  e.next = 51;
                  break
                }
                return this.showWxModal({
                  title: "温馨提示",
                  content: "暂无同时段可售车次，建议重新选择车次",
                  button: [{
                    type: "cancel",
                    text: "查看原车次",
                    style: "color:#00C777;",
                    fn: function() {
                      q.chooseDate({
                        detail: {
                          data: q.options.lastQueryDate
                        }
                      })
                    }
                  }, {
                    text: "返回列表",
                    style: "color: #333;",
                    fn: function() {
                      q.jumpTrainList()
                    }
                  }]
                }), e.abrupt("return");
              case 51:
                return 2e3, "系统开了小差请重新搜索", m.showToast("系统开了小差请重新搜索", null, 2e3, (function() {
                  wx.navigateBack()
                })), wx.hideShareMenu && wx.hideShareMenu(), e.abrupt("return");
              case 56:
                return 9 == i.h && this.h9openConfig(), this.nearTicketCountDown(), e.next = 60, this.loadShelfs();
              case 60:
                return this.setSeats(), this.getLoginShelf(), this.initPreGrabTip(), this.pushShowEvt(), this.initSellSolution(), this.loadAbCfgs(i), this.initGrabRate(), this.initShareBtn(), s = w.globalData.train || {}, this.queryMemberShip(), this._isCommuteUser = s._userFlag, u = this.data, c = u.tdInfo, l = u.isPreRob, h = this.getMiniPrice(this.data.revSeats), c.minPrice = h, this.setTrainXData(c), this.queryUserCollect(), this.querySellOutData(), p = {}, l && (S = c.limiter.limitDate || "", p = {
                  depDate: c.depDate,
                  trainNo: c._trainNo,
                  depStationName: c.depStationName,
                  depStationCode: c.depStationCode,
                  saleDatetime: S,
                  arrStationCode: c.arrStationCode,
                  arrStationName: c.arrStationName
                }), m.pushEvent("ccxqy-show", Object.assign(p, {
                  revAb: "A",
                  outrefid: i.outRefid,
                  isNewUser: this.isNewUser,
                  isCommuteUser: this._isCommuteUser
                })), "trainBack" == i.trainSource && (b = getCurrentPages(), x = encodeURIComponent(this.tWeb.h5OrderDetail + "?orderNo=" + i.orderNo + "&newapp=1&back=1"), k = '/page/home/webview/webview?needwrap=1&isSocket=TravelTrainH5&navBg={"frontColor":"#ffffff","backgroundColor":"#06c584"}&src=' + x, (P = getCurrentPages()[b.length - 2]) && (P._redirectUrl = k)), e.next = 83, this.apiPost(this.tApi.getConfiguration, {
                  keys: ["ConcatOptimize", "changlvRepeat", "hongKongTrainLoginAb", "channelNoGoodLogin", "loginCutFareConfig"]
                });
              case 83:
                if (e.t0 = e.sent, e.t0) {
                  e.next = 86;
                  break
                }
                e.t0 = {};
              case 86:
                return _ = e.t0, N = _.iTrainConfig, I = m.shortObj(N, "changlvRepeat"), w.globalData.train.changlvRepeat = I, s.ConcatOptimize = m.shortObj(N, "ConcatOptimize.T432582"), s.loginCutFareConfig = m.shortObj(N, "loginCutFareConfig"), e.t1 = d.default, e.next = 95, v.getConfiguration("stopStationRecDuomaiSwitch");
              case 95:
                e.t2 = e.sent, this.stopStationRecDuomaiSwitch = e.t1.getVal.call(e.t1, e.t2, "iTrainConfig.stopStationRecDuomaiSwitch"), this.hongKongTrainLoginAb = m.shortObj(N, "hongKongTrainLoginAb"), this.channelNoGoodLogin = m.shortObj(N, "channelNoGoodLogin"), w.globalData.train.extLoginPageArgs = void 0, this.verifyBuyKpBack = !1;
                try {
                  A = (B = i).fromCity, E = B.toCity, L = B.trainNo, M = [decodeURIComponent(A), decodeURIComponent(E), decodeURIComponent(this.data.tdInfo._depDateTime), decodeURIComponent(L)], O = m.getCurrPageUrl() + decodeURIComponent(m.jsonToQueryString(i)), T.page(O, 2016, m.getPrevPageUrl(), "", "", "", "", "", "", "", "", "", M.join("_"))
                } catch (e) {
                  console.log(e)
                }
                this.data.isFitTrainType && m.pushEvent("trainDetailTrainTag-show", {
                  type: c.feature.trainFlag
                }), ["shareCard", "shareImage"].includes(i.fromShare) && (U = "shareImage" === i.fromShare ? "xqjpshare-show" : "xqshare-show", m.pushEvent(U, this.getShareEventData())), this.data.isDuomaiSearch && wx.hideShareMenu && wx.hideShareMenu(), require("../12306/newVerify", (function(e) {
                  q.newVerifyPackage = e
                }));
              case 106:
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
      key: "onReady",
      value: function() {
        this.tpageAppear(this, "tpt")
      }
    }, {
      key: "onShow",
      value: function() {
        var t = this;
        return this.pageShow = !0, this.pageShowResolve && this.pageShowResolve(), this.queryUserCollect(), this._redirectUrl ? (wx.redirectTo({
          url: this._redirectUrl
        }), void(this._redirectUrl = null)) : this.trainStore.getStore("trainBookingToOrderDetail") ? (this.trainStore.clearStore("trainBookingToOrderDetail"), void wx.reLaunch({
          url: "/page/home/ordernew/order"
        })) : (this.unifiedVerifySuccessCallBack(), w.globalData.train.gateWay = null, this.data.isDuomaiSearch || (w.globalData.train.duomaiOrderData = void 0), getApp().globalData.inVitationFriendOrder = null, this.entryTime = (new Date).getTime(), this.grabGoLoginBack && this.grabGoLoginBack(), this.goLoginBack && this.goLoginBack(), this.isNeedNavigateToBookPage(), this.setHighPoit(1), this.setHighPoit(2), void wx.tcUtil.onUserCaptureScreen(function() {
          var i = n(e().mark((function i(a) {
            var n, r, s, u;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (!t.isShowOrderBookPop()) {
                    e.next = 2;
                    break
                  }
                  return e.abrupt("return");
                case 2:
                  return n = t.data.tdInfo, r = t.selectComponent("#shareMask"), e.next = 6, t.getActiveInfo();
                case 6:
                  if (!e.sent || !r) {
                    e.next = 10;
                    break
                  }
                  return r.showActivePop(), e.abrupt("return");
                case 10:
                  if (s = m.getServerDate().getTime(), u = m.getStorage("traindetail_shareMask_time"), (!u || s > u) && !t.data.isDuomaiSearch && (n || {}).id) {
                    e.next = 15;
                    break
                  }
                  return e.abrupt("return");
                case 15:
                  r && r.init(o({}, t.options, {
                    detailActive: t.detailActive
                  }));
                case 16:
                case "end":
                  return e.stop()
              }
            }), i, t)
          })));
          return function(e) {
            return i.apply(this, arguments)
          }
        }()))
      }
    }, {
      key: "onHide",
      value: function() {
        var e = this;
        this.pageShow = !1, this.waitPageShow = new Promise((function(t) {
          e.pageShowResolve = function() {
            t(), e.pageShowResolve = null
          }
        }));
        var t = Date.now() - this.entryTime;
        t > 1e3 && m.PEVT(18424, "ccqqy-ymtlsc", {
          time: t
        }), wx.tcUtil.offUserCaptureScreen()
      }
    }, {
      key: "onUnload",
      value: function() {
        this._autoBackTimer && clearTimeout(this._autoBackTimer), this.listPageRefresh();
        var e = this.data.tdInfo;
        e && S.clearSeatPasswayShelfProducts(e.id), this._hxDuomaiTrainId && this.clearHxDuomaiTrainCache(this._hxDuomaiTrainId), this.clearTimes(), this._storeTraceIdFlag && C.clearStore("tTraceId"), wx.tcUtil.offUserCaptureScreen(), C.clearStore("channelShelfUuid")
      }
    }]), c
  }();
(0, c.tPage)(new X);