require("../../../../@babel/runtime/helpers/Arrayincludes"), require("../../../../@babel/runtime/helpers/Objectentries");
var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../@babel/runtime/helpers/typeof");

function a(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function i(t, e, a) {
  return e in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t
}

function r(t) {
  if (Array.isArray(t)) {
    for (var e = 0, a = Array(t.length); e < t.length; e++) a[e] = t[e];
    return a
  }
  return Array.from(t)
}

function n(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function i(r, n) {
        try {
          var s = e[r](n),
            o = s.value
        } catch (t) {
          return void a(t)
        }
        return s.done ? void t(o) : Promise.resolve(o).then((function(t) {
          i("next", t)
        }), (function(t) {
          i("throw", t)
        }))
      }("next")
    }))
  }
}
var s = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  o = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var a = [],
        i = !0,
        r = !1,
        n = void 0;
      try {
        for (var s, o = t[Symbol.iterator](); !(i = (s = o.next()).done) && (a.push(s.value), !e || a.length !== e); i = !0);
      } catch (t) {
        r = !0, n = t
      } finally {
        try {
          !i && o.return && o.return()
        } finally {
          if (r) throw n
        }
      }
      return a
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  c = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  h = function() {
    function t(t, e) {
      for (var a = 0; a < e.length; a++) {
        var i = e[a];
        i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, i.key, i)
      }
    }
    return function(e, a, i) {
      return a && t(e.prototype, a), i && t(e, i), e
    }
  }(),
  l = a(require("../../../mergeTraincommon/new/script/utils")),
  u = (require("../../../mergeTraincommon/new/script/shuntSet"), require("../../../mergeTraincommon/new/script/enum")),
  d = a(require("./collect")),
  f = require("../../../mergeTraincommon/new/script/base"),
  p = require("../../../mergeTraincommon/new/script/tPage.js"),
  m = require("../common/privacyAuth.js"),
  g = a(require("../common/popStack")),
  y = getApp(),
  T = require("../../../../util/common.js"),
  b = require("../../../mergeTraincommon/script/tUtil.js"),
  C = require("../../../../util/util.js"),
  S = require("../../../mergeTraincommon/script/user.js"),
  v = require("../../../traincommon/script/common.js"),
  D = require("../../../mergeTraincommon/script/commonReq.js"),
  w = require("./searchPageApi"),
  k = (require("../../../../util/regenerator-runtime.js"), b.getSystemInfoSync()),
  x = require("./behaviors/hackSplitList"),
  I = require("./behaviors/vipMileage"),
  F = require("./behaviors/marketing"),
  P = require("../wistrain/common/common.js"),
  L = 333,
  N = 3,
  A = 2003,
  _ = "trainHotelAd",
  O = "trainX",
  B = "trainSign",
  M = "shown",
  R = "hidden",
  q = "TRAIN_LIST_FILTER_NO_TICKET_SEAT_CLASS",
  H = "919b3054154e4f31be3b554c9045fbee",
  E = function(a) {
    function p(a) {
      var h = this;
      ! function(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
      }(this, p);
      var S = function(t, a) {
        if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !a || "object" != e(a) && "function" != typeof a ? t : a
      }(this, (p.__proto__ || Object.getPrototypeOf(p)).call(this, a));
      return S.behaviors = [x, I, F], S.getTmpKey = function(t) {
        return w.getTmpKey(t, this._pageId)
      }, S.data = {
        hasOnReady: !1,
        isNewUI: !0,
        navbar: {
          isCustom: !1,
          from: "",
          to: "",
          title: "",
          image: "https://file.40017.cn/trainwechat/icon/icon_back.png",
          background: "url(https://file.40017.cn/trainwechat/miniapp/listv1/v1-head.png?v=1) no-repeat 0 0/cover",
          size: "width: 44rpx; height: 44rpx;",
          color: "#333333",
          iconChange: "https://file.40017.cn/trainwechat/miniapp/listv1/icon-change.png"
        },
        totalTopHeight: (y.globalData || {}).totalNavHeightNew || 0,
        nearCityTrain: {
          refId: "2000037443",
          fromCity: "",
          toCity: "",
          from: "",
          to: "",
          light: "",
          urlOptions: null,
          len: 0,
          showAll: !1
        },
        showShopCart: !1,
        listUIAB: !0,
        showTrainPointFilter: !1,
        showPreBook: !1,
        preOrder: null,
        showPreRecBanner: !1,
        hasGetPreRate: !1,
        isOverBuyTime: !1,
        hasRenderList: !1,
        showHxFs: !1,
        showHxFilter: !1,
        tabIndex: 1,
        isShowTab: !1,
        showTabPH: !0,
        isWorkTime: !0,
        serverTime: C.format(new Date, "yyyy-MM-dd hh:mm:ss"),
        fromCityName: "",
        toCityName: "",
        isIphoneX: wx.tcValidate.isIPhoneX(),
        queryDate: (new Date).getTime(),
        beginDate: "",
        placeholder: new Array(10).fill(null),
        list: [],
        offlineList: [],
        offLineShow: !1,
        listCacheLength: 0,
        canShowNoTicketRec: !1,
        hideCrossRecHX: !1,
        isAllNoTicket: !1,
        PageSize: 20,
        curPage: 1,
        totalPage: 0,
        showTrainQuick: !1,
        showBusQuick: !1,
        quickScrollLeft: 0,
        quickBusScrollLeft: 0,
        trainQuickFilterList: [],
        hotToplist: [],
        hotScrollLeft: 0,
        transfer: {
          reqIng: !0,
          hasData: !0
        },
        listInfo: {
          fromDate: "",
          pageId: "",
          fromCity: "",
          toCity: "",
          isDescFmtime: !1,
          onlyDirect: !1
        },
        B1bannerab: "Z",
        adjacentAirportCity: "",
        adjacentAirportIndex: 0,
        scopeData: {},
        needToDetail: !1,
        hasStuGrabTrain: !1,
        hasWorkGrabTrain: !1,
        hasPreFillTrain: !1,
        wxstudentV2: !1,
        studentTicketType: 0,
        isStuFromIndex: !1,
        stuTipConfig: {
          mainTitle: "",
          subTitle: ""
        },
        flightIsResult: !1,
        accurateMatchType: 0,
        accurateMatchNum: 0,
        calendarMode: 1,
        scrollTop: 0,
        isAllOutOfService: !1,
        isNewFilter: !1,
        quickFilterLeastNum: 1,
        transFilters: [],
        transferTime: [],
        scrollIntoView: "",
        filtering: !0,
        listAfF: 0,
        sellOutCount: 0,
        ffDataList: null,
        isFFDataLoaded: !1,
        ffTabIndex: 0,
        urlOptions: {},
        lastSelectedTrain: "",
        triggered: !1,
        isShowHxFilter: !1,
        isHasBottomHxTransfer: !1,
        flyMiniPrice: 0,
        fromTrainTab: !0,
        showMore: !1,
        trainFlightData: [],
        hxBusData: 0,
        isFlightTabZhiDaBiaoQian: !1,
        traceInfo: {
          projectId: "18",
          rootPageName: "车次列表页",
          rootPageCode: "121014"
        },
        trainHotelAd: {
          show: !1,
          code: "WX_Train_Ordinary_NoTrainListBanner",
          directTrip: -1,
          adDetail: {
            show: !1,
            titleUrl: "",
            showSharePop: !1,
            shareInfo: {},
            shareTapped: !1,
            imageUrl: ""
          }
        },
        activeInfo: {
          minTicketPrice: 0,
          price: 0,
          reduceCost: 0,
          leastCost: 0
        },
        trainsInfo: null,
        showRoundTripPH: !0,
        hasClickKnowBtn: 0,
        fitFunc: 0,
        nearTime: null,
        isShowNoticeSplitLine: !1,
        isCareMode: !1,
        busListCount: 0,
        isShowIflightTip: !1,
        bannerCarData: [],
        fxDeductPopInfo: {},
        showMultiBanner: !1,
        busDataFilters: [],
        bugtagClicked: [],
        trainX: b.getTrainXCommonParam(),
        specialTrain: null,
        length_transfers_nonearStationPlan: 0,
        leadGenerationBaseInfo: {},
        shareCheckStatus: !1,
        shareCheckVote: !1,
        shareCheckedList: [],
        shareMaxLength: 10,
        searchParamInfo: {},
        trainListScreenShortToupiaoConfig: {},
        shareCheckedHasDiscount: !1,
        blockMixSFC: !1,
        hxListMixItemIds: [],
        showCommuteMilePop: !0,
        collectChangeData: null,
        tabLoaded: !1,
        festivalPreBookConfig: {},
        trainSign: {
          bannerShow: !0,
          show: !1
        },
        noGrab: !1,
        fcAdSwiperBanner: {
          trainXBannerShowFinally: !1,
          trainHotelAdBannerShowFinally: !1,
          trainSignBannerShowFinally: !1
        }
      }, S.HKNearRecommend = function(t) {
        var e = this,
          a = t && t.detail || {},
          i = a.train,
          r = a.cancelFn,
          n = this.data.list.map((function(t) {
            return {
              fmtime: t.fmtime,
              tranformFmtime: C.parseDate(i.depDate + " " + t.fmtime).getTime(),
              tIndex: t.tIndex
            }
          })).sort((function(t, e) {
            return t.tranformFmtime - e.tranformFmtime
          })),
          s = 0;
        n.forEach((function(t, e) {
          t.tIndex == i.tIndex && (s = e + 1)
        }));
        var o = function t(a) {
          var i = n[a] && n[a].tIndex,
            r = i && e.selectComponent("#train-item-temp_" + i);
          if (i && r) {
            var s = r.data || {},
              o = s.trainFilter,
              c = s.HKDepartureDesc;
            return o && 1 != o.trainType || c ? t(a + 1) : r
          }
        }(s);
        o ? (o._train, this.hkNear = this.selectComponent("#hkNear"), this.hkNear && this.hkNear.setConfig({
          trainInfo: c({
            cancelFn: r
          }, o.data),
          closeTouch: !0,
          showCloseBtn: !0,
          isCardLayout: !0,
          whiteCross: !0,
          safeAreaStyle: "background: #fff;",
          closeFn: function() {
            r && r(), e.hkNear.timer && clearInterval(e.hkNear.timer)
          },
          buttons: [{
            txt: "再看看",
            fn: function() {
              r && r(), e.hkNear.timer && clearInterval(e.hkNear.timer)
            }
          }, {
            txt: "立即预订",
            fn: function() {
              o.skipHkNear = !0, o.trainItemClickFn(), o.skipHkNear = !1, r && r(), e.hkNear.timer && clearInterval(e.hkNear.timer)
            }
          }]
        })) : r && r()
      }, S.checkQueryDate = function(t) {
        var e = b.getServerDate(),
          a = C.format(e, "yyyy-MM-dd");
        C.parseDate(a) - C.parseDate(t.date) > 0 && (t.date = a, t.shareCheckedList && wx.showToast({
          title: "好友分享的车次日期已过期，为你推荐最近日期的车次～",
          icon: "none",
          duration: 1500
        }))
      }, S.decodeOptions = function(t) {
        ["fromcity", "tocity"].forEach((function(e) {
          var a = t[e];
          if (a) try {
            t[e] = decodeURIComponent(a)
          } catch (t) {}
        }))
      }, S.loadComponents = function() {
        this.trainFilter = this.selectComponent("#trainFilter"), this.flightFilter = this.selectComponent("#flightFilter"), this.crossRecommend = this.selectComponent("#crossRecHX")
      }, S.getQuerySaleDays = n(t().mark((function e() {
        var a, i, r, n, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, this.apiGet(this.tApi.querySaleDays);
            case 2:
              return (a = t.sent) && a.preA && a.preB || (a = {
                preA: {
                  buyDate: "2021-01-28 23:59:59",
                  calendarNotic: "1月28日前只发售乘车日期为2月11日（除夕）及以前的车票"
                },
                preB: {
                  preDays: "15",
                  effectivePreDate: "2021-01-29",
                  calendarNotic: "当前预售期为15天，您可提前预约购票",
                  preSaleDay: "45"
                }
              }), i = a.preB, r = +i.preDays, n = b.getServerDate(), s = n.getDate(), n.setDate(s + r - 1), this._endBookDate = n, t.abrupt("return", a);
            case 11:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.getPredictUserScene = n(t().mark((function e() {
        var a, i, r, n, s, c, h, l, u, d, f;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, Promise.all([this.apiPost(this.tApi.predictUserScene, {
                sceneId: "128562"
              }), this.apiPost(this.tApi.getConfiguration, {
                keys: ["FestivalPrebookConfig"]
              })]);
            case 2:
              a = t.sent, i = o(a, 2), r = i[0], n = i[1], s = n && n.iTrainConfig || {}, c = s.FestivalPrebookConfig, h = c && c.dates || {}, l = b.getServerDate().getTime(), u = Object.keys(h).some((function(t) {
                return new Date(t.replace(/-/g, "/")).getTime() > l
              })), d = r && r.success && r.isMatched, f = Object.assign(c || {}, {
                isMatched: d,
                showSpecial: d && u
              }), Object.assign(y.globalData.train, {
                festivalPreBookConfig: f
              }), this.setData({
                festivalPreBookConfig: f
              });
            case 14:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.initCalendar = n(t().mark((function e() {
        var a, i, r, n, s, o, c, h, l, u, d, f, p;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return this.getPredictUserScene(), t.next = 3, this.getQuerySaleDays();
            case 3:
              a = t.sent, i = a.preA, r = a.preB, n = new Date(i.buyDate.replace(/-/g, "/")), s = {}, o = new Date(r.effectivePreDate.replace(/-/g, "/")), c = +r.preDays, h = b.getServerDate(), (l = h.getTime()) <= n.getTime() ? (s.calendarTip = i.calendarNotic, s.changeCalendarTip = i.changeCalendarNotic) : o.getTime() <= l && (s.calendarTip = r.calendarNotic, s.changeCalendarTip = r.changeCalendarNotic), u = new Date(l), d = new Date(l), f = d.getDate(), u.setDate(f + c + (r.preSaleDay - 1)), d.setDate(f + c - 1), (p = this.selectComponent("#newCalendar")) && p.init({
                srvtime: h,
                queryDate: this.options.date,
                endDate: u,
                endBookDate: d,
                dTip: s
              }, (function() {
                b.pushEvent("calendar_switching_show")
              }));
            case 15:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.removeSpaces = function(t) {
        return t ? t.replace(/\s+/g, "") : t
      }, S.initPageList = function() {
        var e = n(t().mark((function e(a, i) {
          var r, n, s, o, c, h, l, u, d, f, p;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                this.widgetAndWxParamInit(a), r = a.fromCityName ? decodeURIComponent(a.fromCityName) : "", n = a.toCityName ? decodeURIComponent(a.toCityName) : "", s = a.fromcity, o = a.tocity, c = C.parseDate(a.date).getTime(), this.tabQueryDate = {
                  train: c
                }, "reload" != i && (this._pageId = "t" + Date.now()), y.globalData.train.isCareMode && (a.h = 2), h = this.data, l = h.navbar, u = h.isNewUI, d = h.listUIAB, l.from = this.removeSpaces(a.fromcity), l.to = this.removeSpaces(a.tocity), l.title = l.from + "-" + l.to + (y.globalData.train.isStuFromIndex ? "（学生票）" : ""), this.setData({
                  "listInfo.pageId": this._pageId,
                  "listInfo.fromCity": s,
                  "listInfo.toCity": o,
                  totalTopHeight: y.globalData.totalNavHeightNew || 0,
                  queryDate: c,
                  beginDate: C.format(new Date(c), "yyyy-MM-dd"),
                  fromCity: s,
                  toCity: o,
                  fromCityName: r,
                  toCityName: n,
                  urlOptions: a,
                  scopeData: {
                    service_type: 44,
                    from_loc: r,
                    to_loc: n
                  },
                  navbar: l,
                  listUIAB: d,
                  isNewUI: u,
                  isStuFromIndex: 1 == a.stu,
                  isCareMode: y.globalData.train.isCareMode
                }), 1 == a.onlyHighRail && b.pushEvent("checiliebiao-zhikangaotie"), 1 == a.stu && b.pushEvent("student", {
                  search_startcity: s,
                  search_endcity: o,
                  search_fromtime: C.format(new Date(c), "yyyy-MM-dd")
                }), b.pushEvent("start_stationid", {
                  type: 9 == a.BeginType ? "站点" : "城市",
                  id: 9 == a.BeginType ? a.BeginId : a.fromCityId,
                  name: 9 == a.BeginType ? a.fromcity : a.fromCityName
                }), b.pushEvent("end_stationid", {
                  type: 9 == a.ArrType ? "站点" : "城市",
                  id: 9 == a.ArrType ? a.ArrId : a.toCityId,
                  name: 9 == a.ArrType ? a.tocity : a.toCityName
                }), this.initTrainList("init", i), (0, m.showPrivacyAuthorization)(), this.tabConfig();
                try {
                  f = s + "_" + o + "_" + a.date || a.fromDateTime, p = b.getCurrPageUrl() + decodeURIComponent(b.jsonToQueryString(a)), T.page(p, 2016, b.getPrevPageUrl(), "", "", "", "", "", "", "", "", "", f)
                } catch (t) {
                  console.log(t)
                }
              case 22:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a) {
          return e.apply(this, arguments)
        }
      }(), S.preloadConfigure = function() {
        this.loadLocationCfg(), this.getHXCommonConfig(), b.getPassMobileNoVerifyAb()
      }, S.getHXCommonConfig = function() {
        var t = this;
        P.getCommonConfig(["delayTabChangeTime"]).then((function(e) {
          var a = b.shortObj(e, "delayTabChangeTime", 500);
          t.setData({
            delayTabChangeTime: a
          })
        }))
      }, S.loadLocationCfg = function() {
        var t = getApp().globalData;
        if (t && !t.trainGps) {
          var e = t.locationInfo;
          if (e) {
            var a = e.nameShort || e.ShortName || e.Name;
            a && (t.trainGps = {
              cityname: a,
              cityName: a,
              latitude: e.latitude || 0,
              longitude: e.longitude || 0,
              guid: b.getSessionId()
            }, b.pushEvent("dlwz-cclby-huoqu", t.trainGps))
          }
        }
      }, S.handleGoBack = n(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (2 != this.data.calendarMode) {
                t.next = 3;
                break
              }
              return this.setCalendarMode(1), t.abrupt("return");
            case 3:
              if (b.pushEvent("trainListGoBack"), !this.options.smtNeedBack) {
                t.next = 7;
                break
              }
              return wx.switchTab({
                url: "/page/home/index/index"
              }), t.abrupt("return");
            case 7:
              (getCurrentPages() || []).length > 1 ? wx.navigateBack() : wx.reLaunch({
                url: "/page/home/index/index?wxrefid=" + (this.options.wxrefid || "")
              });
            case 9:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.changeStationSearch = function() {
        if (!(this.data.placeholder.length > 0 || this.renderCallBackTime && Date.now() - this.renderCallBackTime < 1e3)) {
          var t = JSON.parse(this.originalOptions),
            e = {
              BeginType: "ArrType",
              BeginBizType: "ArrBizType",
              BeginId: "ArrId",
              fromCityName: "toCityName",
              fromCityId: "toCityId",
              fromcity: "tocity",
              fromStationCode: "toStationCode"
            };
          for (var a in e) {
            var i = e[a],
              r = t[a],
              n = t[i];
            t[a] = n, t[i] = r, null == n && delete t[a], null == r && delete t[i]
          }
          t.date = C.format(new Date(this.data.queryDate), "yyyy-MM-dd"), this.pageReLoad(t), b.pushEvent("lby-od-switch-click")
        }
      }, S.toggleCommonCalendar = function() {
        1 == this.data.calendarMode ? this.setCalendarMode(2) : 2 == this.data.calendarMode && this.setCalendarMode(1);
        var t = this.data.festivalPreBookConfig || {},
          e = t.showSpecial,
          a = t.bottomText;
        e && a && b.pushEvent("calendarPromotion-show"), b.pushEvent("checiliebiao-rili-quanburiqi")
      }, S.widgetAndWxParamInit = function(t) {
        var e = wx.getLaunchOptionsSync ? wx.getLaunchOptionsSync().scene : "";
        1 != t.fromWxSearch && "1053" != e || 1 == t.isChangeOrder || (t.fromcity = t.fromcity && t.fromcity.replace(/市$/, ""), t.tocity = t.tocity && t.tocity.replace(/市$/, ""))
      }, S.toggleMyCalendar = function(t) {
        var e = this.data.calendarMode;
        2 == this.data.calendarMode && this.setCalendarMode(1);
        var a = (t.detail || {}).data || "",
          i = a;
        if ((a = new Date(a.replace(/-/g, "/")).getTime()) != this.data.queryDate) {
          this.setData({
            queryDate: a
          });
          var r = (this.data || {}).tabIndex;
          this.delayCalendarTabChange && clearTimeout(this.delayCalendarTabChange), 1 !== r && r ? this.calChangeTabByHX(r) : (this.switchTab(1), this.getMultiTabs(this.data.urlOptions)), this.listSetHomeDate(), this.getStuTime(C.format(new Date(this.data.queryDate), "yyyy-MM-dd"))
        }
        var n = {
          type: 2 == e ? "浮层" : "日历栏",
          date: i
        };
        b.pushEvent("checiliebiao-rili-choosedate", n)
      }, S.calChangeTabByHX = function() {
        var e = n(t().mark((function e(a) {
          var i, r, n, s, o = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return i = this.data.delayTabChangeTime || 500, r = !1, this.delayCalendarTabChange = setTimeout((function() {
                  r || (r = !0, o.switchTab(1), o.getMultiTabs(o.data.urlOptions))
                }), i), this.multiTabs && this.multiTabs._abort(), this.multiTabs = this.getMultiTabsPromise() || {}, t.next = 7, this.multiTabs;
              case 7:
                n = t.sent, s = (n || {}).TabInfo || [], this.delayCalendarTabChange && clearTimeout(this.delayCalendarTabChange), r || (r = !0, this.switchTab(a && s.find((function(t) {
                  return t.Type === a
                })) ? a : 1));
              case 11:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.getMultiTabsPromise = function() {
        var e = this;
        return this.cancelablePromise(function() {
          var a = n(t().mark((function a(i) {
            return t().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  e.getMultiTabs(e.data.urlOptions, (function(t) {
                    i(t)
                  }));
                case 1:
                case "end":
                  return t.stop()
              }
            }), a, e)
          })));
          return function(t) {
            return a.apply(this, arguments)
          }
        }())
      }, S.moreTabListTop = function(t) {
        var e = this.data.tabIndex,
          a = null;
        2 == e || 6 == e ? a = this.selectComponent("#flightListForTab") : [3, 7].includes(e) && (a = this.selectComponent("#busList")), a && a.listScroll(t)
      }, S.onScroll = function(t) {
        this.TransferList && this.TransferList.getScrollTop(t.detail), this.moreTabListTop(t.detail), this.FastScreen && this.FastScreen.setStatus(t.detail), this.HxCopyFilter || (this.HxCopyFilter = this.selectComponent("#copyNewFilter")), this.HxCopyFilter && this.HxCopyFilter.setStatus(t.detail, this.TransferList), this.shareBtnScrolling(), this.couponBtnScrolling(), this.shopCartScrolling(), this.flightListForTab || (this.flightListForTab = this.selectComponent("#flightListForTab")), this.flightListForTab && this.flightListForTab.watchScroll(t.detail)
      }, S.setTabShowPoint = function(t, e) {
        for (var a = [], i = this.data.urlOptions, r = i.fromCityId, n = i.toCityId, s = i.fromCityName, o = i.toCityName, h = [], l = this.data.list || [], u = {
            refid: t.channelId,
            fmstation: this.data.fromCity,
            tostation: this.data.toCity,
            startdate: wx.tcDate(this.data.queryDate).format(),
            sceneid: "001001",
            crossrequestid: t.crossrequestid || "",
            fromcityid: r,
            tocityid: n
          }, d = [], f = c({}, u, {
            fromcityname: s,
            tocityname: o,
            directTrain: l.length ? 1 : 0
          }, t.extTrack || {}), p = 0; p < t.TabInfo.length; p++) {
          t.TabInfo[p].Price && (e = !0), a[t.TabInfo[p].Type] = p + 1;
          var m = t.TabInfo[p].Price ? t.TabInfo[p].Price.replace("起", "").replace("¥", "") : "",
            g = m ? Number(m) : "",
            y = t.TabInfo[p].Type,
            T = t.TabInfo[p].tabName,
            C = t.TabInfo[p].subType || "";
          d.push({
            type: y,
            typename: T,
            typeRank: p + 1,
            subType: C,
            lowprice: g
          }), h.push({
            type: y,
            subType: C
          })
        }
        var S = c({
          types: h
        }, u);
        return f.tabList = d, f.busFeatureList = this.getBusTabFeatureList(t), b.pushEvent("wx-jiaochatabshunxu-show", JSON.stringify(S)), b.pushEvent("wx-jiaochatab-show", JSON.stringify(f)), {
          tmpArr: a,
          hasPrice: e
        }
      }, S.getScrollTop = n(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.abrupt("return", new Promise((function(t) {
                try {
                  var e = wx.createSelectorQuery();
                  e.select("#scroll-view").scrollOffset(), e.exec((function(e) {
                    var a = 0;
                    e && e[0] && (a = e[0].scrollTop || 0), t(a)
                  }))
                } catch (e) {
                  t(0)
                }
              })));
            case 1:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.flightTab = function(t, e, a) {
        this.setData({
          tabIndex: e
        }), this.flightTabForSplit(a)
      }, S.busTab = function(t, e) {
        var a = this,
          i = this.data.queryDate;
        this.setData({
          showHxFs: !1,
          showHxFilter: !1,
          scrollTop: 0,
          tabIndex: t,
          busListCount: 0
        }, (function() {
          var t = a.selectComponent("#busList"),
            r = t ? t.data.busList.length : 0;
          (a.tabQueryDate.bus != i || !r || e) && (a.tabQueryDate.bus = i, a.initBus(), a.setBusQuickObserver())
        }))
      }, S.transferTab = function() {
        var t = this.data.queryDate;
        this.setData({
          showHxFs: !1,
          showHxFilter: !1,
          scrollTop: 0,
          tabIndex: 5
        }), this.tabQueryDate.trans != t && (this.tabQueryDate.trans = t), this.initTransferTab(null, !0)
      }, S.trainTab = function() {
        var t = this.data.queryDate;
        this.tabQueryDate.train != t && (this.lastScrollTop = 0, this.tabQueryDate.train = t, this.data.hxRecMixCount = 0, this.setData({
          hxRecMixCount: 0,
          hxRecMixCountLoaded: !1
        }), this.initTrainList("calendar")), this.setData({
          showHxFs: !1,
          showHxFilter: !1,
          scrollTop: this.lastScrollTop || 0,
          tabIndex: 1
        }), this.lastScrollTop = 0
      }, S.switchTab = function() {
        var e = n(t().mark((function e(a) {
          var i, r, n, s, o, h, l, u, d, f, p, m, g, y, T, S, v, D, w, k, x, I, F, P, L, N, A, _, O, B, M, R, q;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (i = !!a.currentTarget, r = a.currentTarget ? a.currentTarget.dataset.index : a, n = a.currentTarget ? a.currentTarget.dataset.subtype : a, s = this.data.queryDate, o = this.data.tabsInfo, h = this.data.list || [], l = a.currentTarget ? a.currentTarget.dataset.order : a, i && o && (u = r, d = (o.TabInfo || []).find((function(t) {
                    return t.Type === r
                  })), f = (o.TabInfo || []).findIndex((function(t) {
                    return t.Type === r
                  })), p = d && d.Price ? d.Price.replace("起", "").replace("¥", "") : "", m = p ? Number(p) : "", g = d && d.tabName ? d.tabName : "", y = this.data.urlOptions || {}, T = y.fromCityId, S = void 0 === T ? "" : T, v = y.fromcity, D = void 0 === v ? "" : v, w = y.toCityId, k = void 0 === w ? "" : w, x = y.tocity, I = void 0 === x ? "" : x, F = y.date, P = void 0 === F ? "" : F, L = y.fromCityName, N = void 0 === L ? "" : L, A = y.toCityName, _ = void 0 === A ? "" : A, O = c({
                    refid: o.channelId,
                    fmstation: this.data.fromCity,
                    tostation: this.data.toCity,
                    startdate: C.format(new Date(s), "yyyy-MM-dd"),
                    sceneid: "001001",
                    crossrequestid: o.crossrequestid || "",
                    directTrain: h.length ? 1 : 0
                  }, o.extTrack || {}), 2 === u && (B = {
                    fromcity: D,
                    fromcityid: S,
                    tocity: I,
                    tocityid: k,
                    startdate: P,
                    directTrainNum: o.directTrainNum,
                    directTrain: h.length ? 1 : 0
                  }, b.pushEvent("wx-lbyfeijitablist-transfertab-click", B)), (O = Object.assign({}, O, {
                    fromcityid: S,
                    tocityid: k,
                    fromcityname: N,
                    tocityname: _,
                    tabList: [{
                      type: u,
                      typename: g,
                      typeRank: l,
                      subType: n || "",
                      lowprice: m
                    }]
                  })).busFeatureList = this.getBusTabFeatureList(o), b.pushEvent("wx-jiaochatab-click", JSON.stringify(O)), b.pushEvent("wx-jiaochatabshunxu-click", JSON.stringify(c({}, O, {
                    tabPositon: f
                  })))), 1 != this.data.tabIndex || 1 == r) {
                  t.next = 13;
                  break
                }
                return this.recordFilterInfo(), t.next = 12, this.getScrollTop();
              case 12:
                this.lastScrollTop = t.sent;
              case 13:
                -1 == [1, 5, 6].indexOf(r) && this.clearObserver(), [2, 6].includes(r) ? (this.setData({
                  flightFlag: 1
                }), this.flightTab(o, r)) : [3, 7].includes(r) ? this.busTab(r, !0) : 5 == r ? this.transferTab() : (M = this.data.tabIndex, this.trainTab(), 1 == r && 1 != M && (R = this.data.queryDate, this.tabQueryDate.train == R && ((q = this.selectComponent("#transfer-list")) && q.initFastScreen()))), this.fixIosScroll(this.data.scrollTop), 1 != r && this.clearShareCheckedStatus();
              case 17:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.fixIosScroll = function(t) {
        var e = this;
        setTimeout((function() {
          e.setData({
            scrollTop: t || 0
          })
        }), 100)
      }, S.listSetHomeDate = function() {
        try {
          var t = getCurrentPages();
          t[0].route.indexOf("page/home/index/index") >= 0 && t[0].listSetHomeDate({
            type: 0,
            fromDate: C.format(new Date(this.data.queryDate), "yyyy-MM-dd")
          })
        } catch (t) {}
      }, S.reqHxPlans = function() {
        var e = this,
          a = this.tApi.hxQueryDirectMixingv2,
          i = this.options,
          r = i.fromStationCode,
          s = i.toStationCode,
          o = i.fromCityName,
          c = i.toCityName,
          h = i.fromCityId,
          l = i.toCityId,
          u = i.BeginType,
          d = i.ArrType,
          f = i.fromcity,
          p = i.tocity,
          m = {
            from: this.data.fromCity,
            to: this.data.toCity,
            date: C.format(new Date(this.data.queryDate), "yyyyMMdd"),
            minVersion: 1,
            depDate: C.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
            depCityName: o || ("0" == u || "1" == u ? f : ""),
            depCityId: h || "",
            depStationName: "9" == u && f || "",
            depStationCode: r || "",
            arrCityName: c || ("0" == d || "1" == d ? p : ""),
            arrCityId: l || "",
            arrStationName: "9" == d && p || "",
            arrStationCode: s || "",
            abList: {},
            stu: 1 == (this.options || {}).stu,
            gdc: 1 == (this.options || {}).onlyHighRail,
            depType: (this.data.urlOptions || {}).BeginType || "",
            arrType: (this.data.urlOptions || {}).ArrType || ""
          };
        return m.depCityName || m.arrCityName || m.depStationName || m.arrStationName || (m.depStationName = f, m.arrStationName = p), this.cancelablePromise(function() {
          var i = n(t().mark((function i(r) {
            var n;
            return t().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  return t.next = 2, e.apiPost(a, m);
                case 2:
                  n = t.sent, r(n);
                case 4:
                case "end":
                  return t.stop()
              }
            }), i, e)
          })));
          return function(t) {
            return i.apply(this, arguments)
          }
        }())
      }, S.getHxPlas = function() {
        var e = n(t().mark((function e(a, i) {
          var r, n, s, o, c, h, l, u, d, f, p, m = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return "init" != a && (w.cleanHxPlanData(this._pageId), this.setData({
                  hasGetHxPlan: !1
                })), this._hasGetHxPlanBack = !1, this.reqHxPlansTask && this.reqHxPlansTask._abort(), this.reqHxPlansTask = this.reqHxPlans(), t.next = 6, this.reqHxPlansTask;
              case 6:
                r = t.sent, s = (n = r || {}).hasData, o = n.hxTranData, c = n.hxTranDataForList, h = n.traceId, l = n.wukongRequestId, u = n.styleType, d = n.style, f = n.blockSFCBanner, p = n.itemIds, this.hxTranDataForList = c || [], y && y.globalData && (y.globalData.hx_bk1_mix_traceId = h, y.globalData.hx_bk1_mix_wukongRequestId = l), s && (this._hxUuId = r.wukongRequestId || "", w.saveHxPlanData(this._pageId, o), this.getHxPlanDiscountData(o).then((function() {
                  m.data.hxMixDiscountTags || m.setData({
                    hxMixDiscountTags: {}
                  })
                }))), this.setData({
                  hasGetHxPlan: s,
                  hxListMixStyleType: u,
                  hxListMixStyle: d || 1,
                  blockSFCBanner: f,
                  hxListMixItemIds: p || []
                }), this._hasGetHxPlanBack = !0, this._awaitHxlistFn && (this._awaitHxlistFn(), this._awaitHxlistFn = null);
              case 14:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a) {
          return e.apply(this, arguments)
        }
      }(), S.formatSaleTime = function(t) {
        if (!t) return "";
        var e = "",
          a = b.getDateTime(t),
          i = a.getHours(),
          r = a.getMinutes();
        return i && (e += i + "点"), r && (e += "" + (r = 10 > r ? "0" + r : r)), e
      }, S.formatUsedTime = function(t) {
        var e = Math.floor(t / 60),
          a = t % 60;
        return (e ? e + "时" : "") + (a ? a + "分" : "")
      }, S.initTrainList = function(t, e) {
        this.abortTask(), this.trainStore.setStore("tTraceId", ""), "init" == t && "reload" != e || !this.crossRecommend || (this.setData({
          hxRecMixCount: 0
        }), this.crossRecommend.hideCross()), this.queryPreGrabTrainsFlag = !1, this.hasPreGrabTrain = !1, this.appointmentNum = 0, this.isSameCitySearch = !1, this.hasTrainTickets = !1, this._quickScrollLeft = 0, this._hotToplist = [], this._hasOlderSeat = !1, this._hasStudentPreBook = !1, this.hasInitTransfer = !1;
        var a = null;
        if ("init" != t || "reload" == e) {
          w.cleanData(this._pageId), w.cleanTmpData("preRate_" + this._pageId), w.cleanMarketingData(this._pageId), w.cleanTmpData(this.getTmpKey("cashBack")), a = {
            curPage: 1,
            showPreBook: !1,
            preOrder: null,
            hasGetPreRate: !1,
            showPreRecBanner: !1,
            hasStuGrabTrain: !1,
            hasWorkGrabTrain: !1,
            hasPreFillTrain: !1,
            showTrainQuick: !1,
            showHxFs: !1,
            showHxFilter: !1,
            offLineShow: !1,
            hotToplist: [],
            hotScrollLeft: 0,
            placeholder: new Array(10).fill(null),
            list: [],
            listCacheLength: 0,
            totalPage: 0,
            listAfF: 0,
            sellOutCount: 0,
            offlineList: [],
            isAllNoTicket: !1,
            canShowNoTicketRec: !1,
            hideCrossRecHX: !1,
            "transfer.reqIng": !0,
            "transfer.hasData": !0,
            isOverBuyTime: !1,
            filtering: !0,
            trainFlightData: [],
            hxBusData: 0,
            nearCityTrain: {
              fromCity: "",
              toCity: "",
              from: "",
              to: "",
              light: "",
              urlOptions: null,
              len: 0,
              showAll: !1
            },
            "listInfo.onlyDirect": !1,
            specialTrain: null,
            trainX: b.getTrainXCommonParam(),
            fcAdSwiperBanner: {
              trainXBannerShowFinally: !1,
              trainHotelAdBannerShowFinally: !1,
              trainSignBannerShowFinally: !1
            },
            hasGetMarketingData: !1
          };
          var i = this.selectComponent("#transfer-list");
          if ("reload" == e) {
            var r = this.selectComponent("#hxCustomerCities");
            a.calendarMode = 1, a["trainHotelAd.show"] = !1, a.showTabPH = !0, a.tabIndex = 1, a.scrollTop = 0, this.lastScrollTop = 0, this.trainFilter && this.trainFilter.clean(e), this.hkNear && this.hkNear.hide();
            var n = this.selectComponent("#collectBookPop");
            n && n.hide(), r && r.closePop(), i && i.resetFilter()
          }
          this.data.nearCityTrain.urlOptions && this.trainFilter && this.trainFilter.init("reset", {}), i && i.resetRender(), this.__adjacentFlyTimer && clearTimeout(this.__adjacentFlyTimer), this.resetCrossRecInit()
        }("calendar" == t || "reload" == e) && (a.isFFDataLoaded = !1, a.flightIsResult = !1), a && this.setData(a), "reload" == e && this.fixIosScroll(), this.getTrainList(t), this.getHxPlas(t)
      }, S.initFlightForAdjacentAirport = function(t, e, a) {
        var i = this.data.flightSort;
        void 0 !== a && (i = a), wx.showLoading({
          mask: !0,
          title: b.miniAppTipsData.public.loadingTip
        }), this.getMultiTabList(1, "adjacentAirport", null, i, {
          item: t,
          flightRefid: e,
          isNearCity: !0
        })
      }, S.initFlight = function(t, e, a, i) {
        var r = (i || {}).AdjacentAirportInfo || [],
          n = (i || {}).TabInfo || [],
          s = i && i.ShowAdjacentAirport && i.AdjacentAirportInfo && i.AdjacentAirportInfo.length > 0;
        if (n.find((function(t) {
            return 6 === t.Type
          }))) {
          var o = i.departureCityCode,
            c = i.arriveCityCode;
          return this.setData({
            queryTraceId: "",
            loadingForFlightTab: !0
          }), void this.getIflightDataList(o, c)
        }
        this.setData({
          loadingForFlightTab: !0
        }), this.getMultiTabList(1, t, (function() {
          e && e()
        }), a, {
          item: r.length ? r[0] : {},
          isNearCity: s
        })
      }, S.initBus = function(t, e) {
        this.getMultiTabList(2, t, e), this._quickBusScrollLeft = 0
      }, S.initTransferTab = function(t, e) {
        var a = this,
          i = {
            platId: 852,
            needNearStationPlan: !0,
            transferType: ["TF", "TT", "TB", "FT", "BT", "FF", "AF", "FA", "BB"],
            from: this.data.fromCity,
            to: this.data.toCity,
            fromDataType: this.data.urlOptions && this.data.urlOptions.BeginType || "",
            toDataType: this.data.urlOptions && this.data.urlOptions.ArrType || "",
            fromId: this.data.urlOptions && this.data.urlOptions.BeginId || "",
            toId: this.data.urlOptions && this.data.urlOptions.ArrId || "",
            fromStationType: this.data.urlOptions && this.data.urlOptions.BeginBizType || "",
            toStationType: this.data.urlOptions && this.data.urlOptions.ArrBizType || "",
            date: C.format(new Date(this.data.queryDate), "yyyyMMdd"),
            chooseDay: C.format(new Date(this.data.queryDate), "yyyy-MM-dd")
          },
          r = this.selectComponent("#tab-transfer-list");
        this.setData({
          isShowHxFilter: !1
        }, (function() {
          r && (r.data.requestParam = i, r.init((function() {
            if (!a.data.isShowHxFilter) {
              var t = r.data.transfers && r.data.transfers.length >= 4;
              a.setData({
                isShowHxFilter: t
              }, (function() {
                if (t && y && y.initFilterInfo) {
                  var e = y.initFilterInfo;
                  a.copyFilterInit({
                    fs: e.fs,
                    ts: e.ts,
                    trs: e.trs,
                    trsTime: e.trsTime
                  })
                }
              }))
            }
          }), "cache" == t, e))
        }))
      }, S.getQueryParam = function() {
        var t = (getApp().globalData || {}).locationInfo || {},
          e = this.options,
          a = e.BeginId,
          i = e.ArrId,
          r = e.BeginType,
          n = e.ArrType,
          s = e.fromCityName,
          o = e.fromCityId,
          c = e.toCityName,
          h = e.toCityId,
          l = e.depStation,
          u = e.arrStation,
          d = e.h;
        return {
          from: this.data.fromCity,
          to: this.data.toCity,
          date: C.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
          oby: "0",
          isstu: !1,
          IsCacheData: !1,
          PageSize: 999,
          PageIndex: 1,
          BeginType: r || 0,
          ArrType: n || 0,
          BeginId: a || 0,
          ArrId: i || 0,
          fromCityName: s || "",
          fromCityId: o || 0,
          toCityName: c || "",
          toCityId: h || 0,
          SkyLadderSecondFilter: this.guid || "",
          Version: 6 == d ? "h=6" : "",
          SystemVersion: k.system,
          FilterTrainType: [],
          SortType: 1,
          FilterStartTime: [],
          FilterEndTime: [],
          FilterStartStation: [],
          FilterEndStation: [],
          HaveTickets: !1,
          longitude: (t.longitude || "").toString(),
          latitude: (t.latitude || "").toString(),
          searchEmergencyFlag: 1,
          depStation: l,
          arrStation: u
        }
      }, S.getStationCode = function() {
        var e = n(t().mark((function e(a) {
          var i, r, s, o, c, h, l, u, d, f, p = this;
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (i = this.options, r = i.BeginId, s = i.BeginType, o = i.ArrId, c = i.ArrType, h = i.fromStationCode, l = i.toStationCode, !(this.queryStationCodeSwitch && h && l)) {
                  e.next = 3;
                  break
                }
                return e.abrupt("return", [h, l]);
              case 3:
                return u = a.from, d = a.to, f = {
                  items: [{
                    name: u,
                    type: s,
                    id: r
                  }, {
                    name: d,
                    type: c,
                    id: o
                  }]
                }, e.abrupt("return", this.cancelablePromise(function() {
                  var e = n(t().mark((function e(a) {
                    var i;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          return t.next = 2, p.apiPost(p.tApi.getCodeByStationName, f);
                        case 2:
                          if (t.t0 = t.sent, t.t0) {
                            t.next = 5;
                            break
                          }
                          t.t0 = [];
                        case 5:
                          i = t.t0, a(i);
                        case 7:
                        case "end":
                          return t.stop()
                      }
                    }), e, p)
                  })));
                  return function(t) {
                    return e.apply(this, arguments)
                  }
                }()));
              case 6:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.getTrainList = function() {
        var e = n(t().mark((function e(a) {
          var i, r, n, s, o, c = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (this.apiGet(this.tApi.getWorkTime).then((function(t) {
                    t && (c.data.isWorkTime = t.IsWorkTime), t && (c.nightEndTime = t.beginWorkTime), t && (c.nightStartTime = t.endWorkTime)
                  })), i = this.getQueryParam(), r = i.date, n = i.depStation, s = i.arrStation, this.options.h, this.intelligentSearchCacheKey = "train-" + l.default.uuid(), Object.assign(i, {
                    traceId: "",
                    depDate: r,
                    intelligentSearchCacheKey: this.intelligentSearchCacheKey,
                    type: "0X00"
                  }), this.listParams = i, n && s) {
                  t.next = 17;
                  break
                }
                return this.stationCodeTask = this.getStationCode(i), t.next = 11, this.stationCodeTask;
              case 11:
                o = t.sent, i.depStation = o[0] || "", i.arrStation = o[1] || "", i.depStation && i.arrStation ? (this.trainSearch({
                  param: i,
                  tag: a
                }, N), this.setData({
                  searchParamInfo: {
                    depStation: i.depStation,
                    arrStation: i.arrStation
                  }
                })) : (this.setData({
                  filtering: !1,
                  placeholder: [],
                  list: [],
                  hasRenderList: !0,
                  triggered: !1
                }), this.renderCallBack({
                  tag: a
                })), t.next = 18;
                break;
              case 17:
                this.trainSearch({
                  param: i,
                  tag: a
                }, N);
              case 18:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.setTrainXData = function(t) {
        this.setData({
          "trainX.bannerShow": "A" != this.data.B1bannerab,
          "trainX.odPair.ticketPrice": t.minPrice,
          "trainX.odPair.departureStationCode": t.depStation,
          "trainX.odPair.arrivalStationCode": t.arrStation,
          "trainX.odPair.departureDate": t.date,
          "trainX.odPair.departureCityName": t.fromCityName,
          "trainX.odPair.departureCity": t.fromCityName,
          "trainX.odPair.arrivalCityName": t.toCityName,
          "trainX.odPair.arrivalCity": t.toCityName,
          "trainX.odPair.departureStationName": t.from,
          "trainX.odPair.departureStation": t.from,
          "trainX.odPair.arrivalStationName": t.to,
          "trainX.odPair.arrivalStation": t.to,
          "trainX.traceInfo.rootPageName": "lby",
          "trainX.traceInfo.rootPageCode": "lby",
          "trainX.pageSource": "TrainList",
          "trainX.timestamp": null == this.data.trainX.timestamp ? 0 : Date.now()
        })
      }, S.trainXrule = function(t) {
        var e = this;
        if (this.trainXtagNum = 0, t && t.minTicketPrice) {
          var a = t.minTicketPrice;
          this.setData({
            "trainX.minTicketPrice": a
          }), setTimeout((function() {
            var t = e.options || {},
              i = w.getNormalList(e._pageId);
            if (i && i.length) {
              var r = !0,
                n = !1,
                s = void 0;
              try {
                for (var o, c = i[Symbol.iterator](); !(r = (o = c.next()).done); r = !0) {
                  var h = o.value;
                  1 == h._trainType && h.price >= a && e.trainXtagNum++
                }
              } catch (t) {
                n = !0, s = t
              } finally {
                try {
                  !r && c.return && c.return()
                } finally {
                  if (n) throw s
                }
              }
              b.pushEvent("lbyyxhdbq-show", {
                num: e.trainXtagNum,
                fromCity: t.fromcity,
                toCity: t.tocity,
                fromStationCode: t.fromStationCode,
                tocityid: t.toStationCode,
                startdate: t.date
              })
            }
          }), 500)
        }
      }, S.trainXcanShow = function(t) {
        t && t.detail && this.setData({
          "trainX.show": !0
        })
      }, S.trainXclose = function() {
        this.data.trainX.show && this.setData({
          "trainX.show": !1
        })
      }, S.trainXbannerShow = function(t) {
        t && t.detail ? this.setData({
          "trainX.bannerShow": !0
        }) : this.setData({
          "trainX.bannerShow": !1
        })
      }, S.trainXpreInfo = function(t) {
        if (t && t.detail) {
          var e = t.detail,
            a = e.preParticipateStatus,
            i = e.amount,
            r = e.tra;
          this.setData({
            "trainX.backMoney": i,
            "trainX.type": r
          }), a && this.trainXruleRequest()
        }
      }, S.trainXbannerClick = function() {
        this.setData({
          "trainX.show": !0
        })
      }, S.trainXparticipate = function() {
        wx.showToast({
          title: "任务领取成功",
          icon: "none",
          duration: 2e3
        }), this.trainXruleRequest()
      }, S.trainXruleRequest = n(t().mark((function e() {
        var a, i, r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = this.data.trainX.odPair || {}, i = {
                depStation: a.departureStationCode,
                pageId: "BOOK_1",
                arrStation: a.arrivalStationCode,
                date: a.departureDate
              }, t.next = 4, b.trainXrule(i);
            case 4:
              r = t.sent, this.trainXrule(r);
            case 6:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.getHotTopTrainAndGrabSuccRate = function() {
        var e = n(t().mark((function e(a) {
          var i, r, s, o, c, h, l, u, d, f = this;
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (this.reqHotTopTrainAndGrabSuccRate && this.reqHotTopTrainAndGrabSuccRate._abort(), i = this.queryPreGrabTrainsFlag, r = !(this.data.isCareMode || !this.data.listCacheLength || this.isSameCitySearch), i || r) {
                  e.next = 5;
                  break
                }
                return e.abrupt("return");
              case 5:
                if ("filter" != a) {
                  e.next = 8;
                  break
                }
                return r && this.setData({
                  hotToplist: w.getRenderList(this._hotToplist),
                  hotScrollLeft: 0
                }), e.abrupt("return");
              case 8:
                return this.reqHotTopTrainAndGrabSuccRate = this.cancelablePromise(function() {
                  var e = n(t().mark((function e(a) {
                    var n, s, o, c, h, l, u, d;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          return n = f.listParams, s = n.depStation, o = n.arrStation, c = n.BeginType, h = n.ArrType, l = n.fromCityId, u = n.toCityId, t.next = 3, f.apiPost(f.tApi.queryHotTopTrainAndGrabSuccRate, {
                            intelligentSearchCacheKey: f.intelligentSearchCacheKey,
                            trainNum: f.data.listCacheLength,
                            xcxVer: 1,
                            extra: {
                              depType: c,
                              arrType: h,
                              depCityId: l,
                              arrCityId: u,
                              depStationCode: s,
                              arrStationCode: o,
                              isChooseStudent: 1 == f.options.stu,
                              isChooseGD: 1 == f.options.onlyHighRail,
                              depBizType: f.options.BeginBizType || "",
                              arrBizType: f.options.ArrBizType || ""
                            },
                            queryHotTrainFlag: r,
                            queryGrabSuccRateFlag: i
                          });
                        case 3:
                          d = t.sent, a(d);
                        case 5:
                        case "end":
                          return t.stop()
                      }
                    }), e, f)
                  })));
                  return function(t) {
                    return e.apply(this, arguments)
                  }
                }()), e.next = 11, this.reqHotTopTrainAndGrabSuccRate;
              case 11:
                if (e.t0 = e.sent, e.t0) {
                  e.next = 14;
                  break
                }
                e.t0 = {};
              case 14:
                s = e.t0, this.queryPreGrabTrainsFlag = !1, o = b.shortObj(s, "hotTrainRes.data.trains", []), c = [], h = [], o.length && (l = w.getNormalList(this._pageId), o.map((function(t) {
                  if (t)
                    for (var e = 0; e < l.length; e++) {
                      var a = l[e] || {};
                      if (a.uniqueId == t.id) {
                        a.hotScore = t.hotScore;
                        var i = (t.intelligentSearchFeature || [])[0] || {},
                          r = i.tag,
                          n = i.tagAs;
                        if (r) {
                          var s = "commuter" == n;
                          s || (h.push(r), a._tagInfo = {
                            _tag: s ? "通勤推荐" : r,
                            commute: s
                          }, c.push(a))
                        }
                        break
                      }
                    }
                }))), c.length && (u = ["1", "O"], d = ((c[0].ticketstatus || []).filter((function(t) {
                  return u.includes(t.seatClassCode)
                }))[0] || {}).num || 0, b.pushEvent("trainRecommend-show", {
                  num: c.length,
                  tag: h,
                  ticketNum: d,
                  trace_id: this.trainStore.getStore("tTraceId") || "",
                  planid: c[0].uniqueId || "",
                  score: c[0].hotScore || ""
                })), this._hotToplist = c, this.setData({
                  hotToplist: w.getRenderList(c),
                  hotScrollLeft: 0
                }), this.getPreGrabRate(s.grabSuccRateRes);
              case 24:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.getPreGrabRate = function(t) {
        if (t) {
          var e = {},
            a = !0,
            i = !1,
            r = void 0;
          try {
            for (var n, s = Object.entries(t)[Symbol.iterator](); !(a = (n = s.next()).done); a = !0) {
              var c = o(n.value, 2),
                h = c[0],
                l = c[1];
              e[h] = b.grabRateTxt(100 * l)
            }
          } catch (t) {
            i = !0, r = t
          } finally {
            try {
              !a && s.return && s.return()
            } finally {
              if (i) throw r
            }
          }
          w.setTmpData("preRate_" + this._pageId, e), this.setData({
            hasGetPreRate: !0
          })
        }
      }, S.getSpecialPriceTrain = function(t) {
        var e = this.data,
          a = e.isCareMode,
          i = e.listCacheLength,
          r = this.options || {},
          n = r.teno,
          s = r.teprice;
        if (!a && i && n && s && "filter" != t)
          for (var o = w.getNormalList(this._pageId), c = function(t) {
              var e = null;
              return (t || []).forEach((function(t) {
                var a = t && t.price;
                a && (e = null === e ? a : Math.min(e, a))
              })), e
            }, h = 0, l = o.length; l > h; h++) {
            var u = o[h];
            if (u.trainno == n && 1 == u._trainType) {
              var d = c(u.ticketstatus);
              if (null !== d && d == s) {
                u._tagInfo = {
                  _tag: "折扣车票"
                }, this.setData({
                  specialTrain: w.getRenderList([u])[0]
                });
                break
              }
            }
          }
      }, S.trainSearchApi = function() {
        var e = n(t().mark((function e(a, i) {
          var r, n, s, o, c, h;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (3 != i) {
                  t.next = 6;
                  break
                }
                this.reqTrainTask && this.reqTrainTask._abort(), this.sleepTask && this.sleepTask._abort(), this.trainStore.setStore("tTraceId", ""), t.next = 9;
                break;
              case 6:
                return this.sleepTask = this.reqSleep(L * i), t.next = 9, this.sleepTask;
              case 9:
                return this.reqTrainTask = this.reqSearch(this.tApi.trainSearch, a), t.next = 12, this.reqTrainTask;
              case 12:
                if (r = t.sent, n = r.resData || {}, s = n.fresh, o = n.data, c = n.errorCode, h = n.traceId, this.trainStore.setStore("tTraceId", h || ""), !(s || o && o.trains && o.trains.length || c == A || 1 == i)) {
                  t.next = 17;
                  break
                }
                return t.abrupt("return", r);
              case 17:
                return t.abrupt("return", this.trainSearchApi(a, i - 1));
              case 18:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a) {
          return e.apply(this, arguments)
        }
      }(), S.abortTask = function() {
        var t = this;
        ["stationCodeTask", "reqTrainTask", "sleepTask", "reqHxPlansTask", "reqNearTrainTask", "reqHotTopTrainAndGrabSuccRate", "reqSameCityTrainTask", "multiTabs", "preOrderTask", "reqMarketingListTask"].map((function(e) {
          t[e] && t[e]._abort && t[e]._abort()
        }))
      }, S.reqSleep = function(t) {
        return this.cancelablePromise((function(e) {
          setTimeout(e, t)
        }))
      }, S.reqSearch = function(t, e) {
        var a = this;
        return this.cancelablePromise((function(i) {
          a.defRequest({
            url: t,
            data: e,
            header: {
              "content-type": "application/json",
              "tc-token": "tcMiniProgram"
            },
            method: "POST",
            projectId: "",
            complete: function(t) {
              var e = t || {},
                a = e.data,
                r = e.header;
              i({
                srvtime: (r || {}).srvtime || Date.now() + "",
                resData: a || {}
              })
            }
          })
        }))
      }, S.isCrossStation = function(t) {
        return ["香港西九龙"].indexOf(t) > -1
      }, S.onAllNoResultPoint = function() {
        var t = this;
        ! function() {
          var e = t.data,
            a = e.fromCity,
            i = e.toCity,
            r = e.fromCityName,
            n = e.toCityName,
            s = {
              queryData: b.formatDate(t.data.queryDate, "yyyy-MM-dd"),
              fromStation: a,
              toStation: i,
              fromCityName: r,
              toCityName: n
            },
            o = t.isCrossStation(s.fromStation) || t.isCrossStation(s.toStation);
          b.pushEvent("railway_no_results", s, "", o ? "cross_border" : "others")
        }()
      }, S.getSearchRefid = function() {
        var t = "",
          e = this.data,
          a = e.nearCityTrain,
          i = e.listCacheLength;
        return a && a.len > 0 ? t = a.refId : this.isSameCitySearch && i && (t = "1769454006"), t
      }, S.getSameCityTrainList = function() {
        var e = n(t().mark((function e(a) {
          var i, r, s, o, c, h = this;
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return this.reqSameCityTrainTask && this.reqSameCityTrainTask._abort(), this.data.navbar.isCustom && this.setData({
                  "navbar.isCustom": !1
                }), i = a.depStation, r = a.arrStation, s = a.BeginType, o = a.ArrType, c = a.depDate, this.reqSameCityTrainTask = this.cancelablePromise(function() {
                  var e = n(t().mark((function e(a) {
                    var n, l, u;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          return t.next = 2, h.apiPost(h.tApi.trainSameCity, {
                            date: c,
                            fromStationCode: i,
                            fromLocationType: s,
                            toStationCode: r,
                            toLocationType: o
                          });
                        case 2:
                          n = t.sent, l = [], u = "", n && (n.success && n.plans && n.plans.length && (l = n.plans), u = n.srvtime), a({
                            resData: {
                              data: {
                                trains: l
                              }
                            },
                            srvtime: u
                          });
                        case 7:
                        case "end":
                          return t.stop()
                      }
                    }), e, h)
                  })));
                  return function(t) {
                    return e.apply(this, arguments)
                  }
                }()), e.abrupt("return", this.reqSameCityTrainTask);
              case 5:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.trainSearch = function() {
        var e = n(t().mark((function e(a, i) {
          var r, n, s, o, c, h, l, u;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (r = a.param, n = a.tag, s = {}, this.isSameCitySearch = r.depStation == r.arrStation, !this.isSameCitySearch) {
                  t.next = 9;
                  break
                }
                return t.next = 6, this.getSameCityTrainList(r);
              case 6:
                s = t.sent, t.next = 12;
                break;
              case 9:
                return t.next = 11, this.trainSearchApi(r, i);
              case 11:
                s = t.sent;
              case 12:
                if (!y.globalData.train.listCollectSwitch) {
                  t.next = 18;
                  break
                }
                return t.next = 15, d.default.getCollectList(r.depStation, r.arrStation, r.depDate);
              case 15:
                o = t.sent, this.data.showShopCart && (this._shopCartComp = this.selectComponent("#shopCart"), this._shopCartComp && (this._shopCartComp.setNum(o.totalCount), b.pushEvent("listCart-show", {
                  count: o.totalCount
                }))), o.list.length && b.pushEvent("collectList-Query", {
                  departStation: r.depStation,
                  arriveStation: r.arrStation,
                  departDate: r.depDate,
                  count: o.list.length
                });
              case 18:
                if (h = (c = s).resData, l = c.srvtime, u = (h || {}).data || {}, this.data.serverTime = wx.tcDate(l || b.getServerDate()).format("YYYY-MM-DD HH:mm:ss"), this.formatData(u, n, r), this.getShareCheckedList(), b.pushEvent("lby_searchresult", {
                    from: this.data.fromCity,
                    to: this.data.toCity,
                    formdatetype: this.options.BeginType || 0,
                    todatetype: this.options.ArrType || 0,
                    type: n,
                    trainsNum: this.data.listCacheLength,
                    line: this.data.fromCity + "-" + this.data.toCity,
                    date: b.formatDate(this.data.queryDate, "yyyy-MM-dd"),
                    pointtime: b.formatDate(new Date, "yyyy-MM-dd hh:mm:ss"),
                    outRefid: b.getCurrentPageArgs("outRefid") || b.getCurrentPageArgs("wxrefid") || "",
                    traceid: this.trainStore.getStore("tTraceId"),
                    isCommuteUser: y.globalData.train._userFlag || 0,
                    tongcheng: this.isSameCitySearch ? 1 : 0,
                    appointmentNum: this.appointmentNum,
                    isStudentTicket: 1 == this.options.stu ? "1" : "0",
                    olderseat: this._hasOlderSeat ? 1 : 0,
                    studentprebook: this._hasStudentPreBook ? 1 : 0
                  }), !this.hasTrainTickets) {
                  t.next = 30;
                  break
                }
                if (!r.depStation || !r.arrStation) {
                  t.next = 29;
                  break
                }
                return t.next = 28, this.getTrainsMinPrice(r.depStation, r.arrStation);
              case 28:
                r.minPrice = t.sent;
              case 29:
                this.setTrainXData(r);
              case 30:
                this.data.navbar.isCustom && b.pushEvent("lby-od-switch-show");
              case 31:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a) {
          return e.apply(this, arguments)
        }
      }(), S.onListRefresh = function() {
        this._isUnload || (b.pushEvent("trainPullListRefresh", b.formatDate(this.data.queryDate, "yyyy-MM-dd")), this.initQueue(), this.initTrainList("refresh"), b.showToast("车次信息可能有变，已为您重新加载", "", 1e3), this.onRefreshHX())
      }, S.onRefreshHX = function() {
        var t = this.data || {},
          e = t.tabIndex,
          a = t.tabsInfo; - 1 == [2, 5, 6].indexOf(e) && this.clearObserver(), [2, 6].includes(e) ? (this.setData({
          adjacentAirportIndex: 0
        }), this.flightTab(a, e, !0)) : [3, 7].includes(e) ? this.busTab(e, !0) : 5 == e && this.transferTab()
      }, S.tabConfig = function() {
        var e = this,
          a = this.options;
        this.getMultiTabs(a, (function(a) {
          setTimeout(n(t().mark((function i() {
            var r, n, s, o, c, h, l, u, d;
            return t().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (r = !0, !(a && a.TabInfo && a.TabInfo.length)) {
                    t.next = 10;
                    break
                  }
                  if (!(n = a.TabInfo.find((function(t) {
                      return 2 == t.Type
                    })))) {
                    t.next = 8;
                    break
                  }
                  return t.next = 6, e.awaitRender();
                case 6:
                  (s = e.selectComponent("#airTicketRecommend")) ? (r = !1, s.getData(v.signParam(Object.assign(e.listParams)))) : setTimeout((function() {
                    var t = e.selectComponent("#airTicketRecommend");
                    t ? (r = !1, t.getData(v.signParam(Object.assign(e.listParams)))) : setTimeout((function() {
                      var t = e.selectComponent("#airTicketRecommend");
                      t && (r = !1, t.getData(v.signParam(Object.assign(e.listParams))))
                    }), 4e3)
                  }), 2e3);
                case 8:
                  o = a.TabInfo.find((function(t) {
                    return 3 == t.Type
                  })), n && n.Label || !o || !o.Label || (c = e.data.fromCity, h = e.data.toCity, l = wx.tcDate(e.data.queryDate).format(), u = o.Price, d = o.Label, b.pushEvent("wx-hcbs-show", JSON.stringify({
                    fmstation: c,
                    tostation: h,
                    startdate: l,
                    tabprice: u,
                    subscript: d
                  })));
                case 10:
                  r && g.default.push("preloadList", 0);
                case 11:
                case "end":
                  return t.stop()
              }
            }), i, e)
          }))), 500)
        }))
      }, S.initQueue = function() {
        if (!this._hasInitQueue) {
          this._hasInitQueue = !0;
          var t = this.options;
          this.preloadConfigure(), this.getQuickFilterConfig(), this.getStuTime(t.date), b.getMiniAppTipsData(), this.getNoticeConfig(), this.forceLogin12306(), wx.tcDate().format() === t.date && this.getTimeConfig(), this.getKpMoreConfig(), getApp().globalData.train.duomaiOrderData = void 0, t.wxrefid && b.pushEvent("wangfandancheng-transfer", t.wxrefid)
        }
      }, S.getFligtListAB = function() {
        var e = n(t().mark((function e(a) {
          var i, r = this;
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, this.getHxLionConfig();
              case 2:
                if (i = e.sent, "init" != a) {
                  e.next = 7;
                  break
                }
                P.getHXAbtestNew(function() {
                  var e = n(t().mark((function e() {
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          if (r.setData({
                              isFlightTabZhiDaBiaoQian: i.moreSchemeSeachNewDomain
                            }), !r.data.listCacheLength && !r.data.isOverBuyTime) {
                            t.next = 3;
                            break
                          }
                          return t.abrupt("return");
                        case 3:
                        case "end":
                          return t.stop()
                      }
                    }), e, r)
                  })));
                  return function() {
                    return e.apply(this, arguments)
                  }
                }()), e.next = 9;
                break;
              case 7:
                if (!this.data.listCacheLength && !this.data.isOverBuyTime) {
                  e.next = 9;
                  break
                }
                return e.abrupt("return");
              case 9:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.renderCallBack = function() {
        var e = n(t().mark((function e(a) {
          var i, r, n, s, o, c;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (this.resolveRender(), this.renderCallBackTime = Date.now(), "init" != (i = a.tag) && "calendar" !== i && this.setIntoView(1), r = this.data || {}, n = r.totalPage, s = r.curPage, o = r.isStuFromIndex, this.setPreBookEntery(), y.globalData.train.noGrab || this.preBookRecBanner(), this.canShowNoTicketByLimit(), this.getHotTopTrainAndGrabSuccRate(i), this.getSpecialPriceTrain(i), this.getMarketingList(i), this.getCityCodeByStationName(), 1 >= n) try {
                  this.initTransfers(i)
                } catch (t) {}
                return this.initQueue(), "init" != i && this.getSomeConfigWhenStudent(i), t.next = 17, this.getFligtListAB(i);
              case 17:
                if (c = this.data.hxRecMixCount, !(0 != n && 1 != s || o || "init" !== i && "calendar" !== i && "refresh" !== i)) try {
                  c || this.crossRender(i)
                } catch (t) {}
                "init" == i && this.data.listCacheLength > 4 && b.pushEvent("lby_filterex", JSON.stringify({
                  type: 1,
                  trainsNum: this.data.listCacheLength,
                  line: this.data.fromCity + "-" + this.data.toCity,
                  date: b.formatDate(this.data.queryDate, "yyyy-MM-dd"),
                  pointtime: b.formatDate(new Date, "yyyy-MM-dd hh:mm:ss")
                })), this.preLoadSubPackage();
              case 21:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.preLoadSubPackage = n(t().mark((function e() {
        var a, i, r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              a = ["page/mergeTrain/detail/common/common.js", "page/mergeTrain/12306/helper.js", "page/mergeTrain/newpassenger/pUtil.js", "page/mergeTrain/skyline/grab/preload.js", "page/mergeTrain/skyline/guarantee/preload.js", "page/mergeTrain/baodi/grabBaodiPlan/grabInitData.js", "page/mergeTrain/subBook/preload.js", "page/flight/order/preload.js"], i = 0;
            case 2:
              if (!(i < a.length)) {
                t.next = 12;
                break
              }
              return r = a[i], t.next = 6, this.loadPackage(r);
            case 6:
              if (t.sent) {
                t.next = 9;
                break
              }
              return t.abrupt("break", 12);
            case 9:
              i++, t.next = 2;
              break;
            case 12:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.loadPackage = function(t) {
        return new Promise((function(e) {
          C.requireJsAsync({
            path: "../" + t,
            cb: function(t) {
              e(t)
            }
          })
        }))
      }, S.loadMoreCache = function() {
        var t = this;
        if (!this.loadData) {
          this.loadData = !0;
          for (var e = this.listCache[this.data.curPage] || [], a = this.data.curPage * this.data.PageSize, i = {}, r = a, n = 0; r < a + this.data.PageSize; r++) e[n] && (i["list[" + r + "]"] = e[n]), n++;
          i.curPage = this.data.curPage + 1, this.setData(i, (function() {
            t.loadData = !1
          })), this.data.totalPage - this.data.curPage <= 0 && this.initTransfers()
        }
      }, S.toggleOfflineList = function() {
        var t = this,
          e = {},
          a = !this.data.offLineShow;
        e.offLineShow = a, a ? this.getScrollTop().then((function(e) {
          t.saveOffScrollTop = e || 0
        })) : e.scrollTop = this.saveOffScrollTop || 0, this.setData(e), b.pushEvent("checiliebiao-stopsale-" + (a ? "zhankai" : "shouqi"))
      }, S.getInitTrainFilter = function(t) {
        var e = {};
        return "near" != t && (9 == this.options.BeginType && (e.from = this.data.fromCity), 9 == this.options.ArrType && (e.to = this.data.toCity)), 1 == this.options.onlyHighRail && (e.onlyHighRail = !0), 1 == this.options.onlySleepSeat && (e.onlySleepSeat = !0), 1 == this.options.filtrateOrder && (e.filtrateOrder = !0), e
      }, S.filterTrainList = function(t) {
        var e = (t.detail || {}).from;
        this.initLocalPage("filter", null, e), this.fixIosScroll()
      }, S.filterFlightList = function() {
        var t = this.flightFilter;
        t || (t = this.selectComponent("#flightFilter"), this.flightFilter = t), t && this.filterFlightListForTab()
      }, S.initLocalPage = function(t, e, a) {
        this.clearSeatItemEntity(), this.data.filtering || this.setData({
          filtering: !0
        });
        var i = w.getNormalList(this._pageId),
          r = this.trainFilter.goFilterData(i, t),
          n = r.list,
          s = r.accurateMatchType,
          o = r.accurateMatchNum,
          c = (r.filterNum, r.otherNum, r._onlyDirect),
          h = r._AllFilter,
          l = r.isDescFmtime;
        if ("near" == t || "filter" == t && this.data.nearCityTrain.len > 0) {
          var u = {
            curPage: 1,
            totalPage: 1,
            listCacheLength: i.length,
            listAfF: n.length,
            accurateMatchType: s,
            accurateMatchNum: o,
            filtering: !1,
            "listInfo.isDescFmtime": l,
            "listInfo.onlyDirect": c,
            list: w.getRenderList(n)
          };
          return "near" == t && (u["nearCityTrain.len"] = n.length), void this.setData(u)
        }
        var d = Math.ceil(n.length / this.data.PageSize);
        this.listCache = w.chunk(n, this.data.PageSize);
        var f = this.listCache[0] || [],
          p = {
            hasRenderList: !0,
            placeholder: [],
            curPage: 1,
            totalPage: d,
            listCacheLength: i.length,
            listAfF: n.length,
            accurateMatchType: s,
            accurateMatchNum: o,
            "listInfo.isDescFmtime": l,
            "listInfo.onlyDirect": c,
            triggered: !1,
            filtering: !1,
            list: f,
            offlineList: w.getRenderList(w.getOffLineList(this._pageId)),
            trainsInfo: this.getTrainFilters(h, t, a),
            trainQuickFilterList: this.updateTrainQuickFilter({
              len: i.length
            })
          };
        e && (p = Object.assign(e, p)), this.setData(p), this.setTrainQuickObserver(), "init" == t && (y.globalData.train._listRenderTime = Date.now()), this.renderCallBack({
          tag: t
        })
      }, S.formatData = function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          e = this,
          a = arguments[1],
          i = arguments[2],
          r = this.data.isStuFromIndex ? "student" : "worker",
          n = !1,
          s = !1,
          o = !1,
          h = !1,
          l = !1,
          p = this.data.isStuFromIndex && !!this.data.wxstudentV2,
          m = 0,
          g = !1,
          T = 0,
          S = 0,
          v = wx.tcUtil.get(t, "trains", []),
          D = [],
          k = [],
          x = [],
          I = C.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
          F = new Date(this.data.serverTime.replace(/-/g, "/")),
          P = F.getTime(),
          L = 3,
          N = -1,
          A = [],
          _ = [],
          O = !1,
          B = !1,
          M = v.length,
          R = !1,
          q = {
            onlyDirect: ["A", "B", "C"].includes(this.partQuickFilter),
            seatList: [],
            hasIntell: !1,
            hasFuXing: !1,
            hasSilent: !1,
            hasCollected: !1,
            hasOlderSeat: !1,
            preCashIn: !1
          },
          H = C.format(new Date(this._endBookDate), "yyyy-MM-dd"),
          E = wx.tcDate(I).diff(H, "day"),
          j = [];
        this.options.shareCheckedList && this.options.onlyShareFrom == f.tEnum.OnlyShareFrom.BTN_SHARE && (j = JSON.parse(this.options.shareCheckedList)), j.length && v.sort((function(t, e) {
          var a = j.includes(t.id);
          return a === j.includes(e.id) ? 0 : a ? -1 : 1
        }));
        for (var G = function(t, a) {
            var i = v[t];
            if (i.limiter.saleState == u.LimiterSaleState.Normal) {
              var f = i.limiter.saleFlags || [],
                p = f.includes(u.LimiterSaleState.NOTICKET);
              if (p && f.includes(u.LimiterSaleState.NEAR_DEPART) && e.filterLessTimeTrain(i, P, 6e5)) return M--, "continue";
              T++, p && S++
            }
            if (((i = w.fitItem(i)).ticketstatus || []).find((function(t) {
                t.cn && !q.seatList.includes(t.cn) && q.seatList.push(t.cn)
              })), i.SeatFlag && i.SeatFlag.length && (q.hasFuXing = q.hasFuXing || i.SeatFlag.includes(u.TRAIN_FLAG.FUXING), q.hasIntell = q.hasIntell || i.SeatFlag.includes(u.TRAIN_FLAG.ZNDCZ), q.hasSilent = q.hasSilent || i.SeatFlag.includes(u.TRAIN_FLAG.SILENT), q.hasOlderSeat = q.hasOlderSeat || i.SeatFlag.includes(u.TRAIN_FLAG.ELDER)), !B && e.listQuickFilter && i.trainno) {
              var g = (i.trainno.match(/[A-Za-z]/) || [])[0];
              g && ["G", "D", "C"].indexOf(g.toUpperCase()) > -1 && (B = !0)
            }!R && e.data.showTrainPointFilter && 0 >= E && "Y" == i.PayByPoint && (R = !0), d.default.showCollect(i) && (i.collected = d.default.isTrainCollected(i.depStationCode, i.arrStationCode, i.fmtime, i.totime, i.trainno, i.depDate), !q.hasCollect && i.collected && (q.hasCollected = !0)), i._trainType = e._setTrainType(i, P, I), [3, 4].includes(i._trainType) && i.ticketstatus && (y.globalData.train.noGrab && (i.ticketstatus = i.ticketstatus.map((function(t) {
              return c({}, t, {
                prebookAbleType: ""
              })
            }))), e.showAppointment && (i._showPreBookType = i.ticketstatus.some((function(t) {
              return t.prebookAbleType && t.prebookAbleType.split(",").includes(r)
            })), !h && "student" == r && i._showPreBookType && (h = !0), !l && "worker" == r && i._showPreBookType && (l = !0), i._showPreBookType && m++), e.trainPreFillSwitch && !i._showPreBookType && (i.preFillSwitch = i.ticketstatus.some((function(t) {
              return t.prebookAbleType && t.prebookAbleType.split(",").includes("prefill")
            })), i.preFillSwitch && !o && (o = !0)), i._trainType == L && (s = !0), e.isFitRateGroup && (n = !0)), j.length && (i.showShareTag = j.includes(i.uniqueId)), 6 == i._trainType || 7 == i._trainType ? 1 == i.SaleFlag ? k.push(i) : D.push(i) : (i.tIndex = ++N, x.push(i), (1 == i._trainType || 5 == i._trainType) && (1 != i._trainType || e.hasTrainTickets || (e.hasTrainTickets = !0), O = !0)), A.find((function(t) {
              return t.code === i.depStationCode
            })) || A.push({
              name: i.fmcity,
              code: i.depStationCode
            }), _.find((function(t) {
              return t.code === i.arrStationCode
            })) || _.push({
              name: i.tocity,
              code: i.arrStationCode
            })
          }, U = 0, X = v.length; X > U; U++) G(U, X);
        g = T > 0 && T === S, this.hasPreGrabTrain = s, this.appointmentNum = m, this.queryPreGrabTrainsFlag = n;
        var Q = D.length && D.length === M;
        D = [].concat(k).concat(D).map((function(t, e) {
          return t.tIndex = e, t
        })), w.saveData(this._pageId, x, D);
        var z = y.globalData.train.cacheVistedTrain || "",
          J = p && h;
        this.hasStuPreBook = J;
        var V = {
          lastSelectedTrain: z,
          serverTime: this.data.serverTime,
          isWorkTime: this.data.isWorkTime,
          "urlOptions.h": this.data.urlOptions.h,
          "listInfo.fromDate": I,
          "listInfo.isSameCitySearch": this.isSameCitySearch,
          "listInfo.listCount": (v || []).length,
          needToDetail: this.data.isWorkTime && (6 == this.data.urlOptions.h || 9 == this.data.urlOptions.h),
          isAllOutOfService: Q,
          sellOutCount: k.length,
          nightObj: {
            start: this.nightStartTime,
            end: this.nightEndTime,
            tip: "",
            disable12306: !1,
            version: b.getGlobalTrainData("NightPreOrderSwitch") ? "A" : "D"
          },
          hasStuGrabTrain: h,
          hasWorkGrabTrain: l,
          hasPreFillTrain: o,
          isAllNoTicket: g
        };
        y.globalData.train.isCareMode && (V.needToDetail = !0), this.data.isWorkTime || (V["urlOptions.h"] = 9, V.needToDetail = !0), q.preCashIn = J || l, y.globalData.train.showShopCart && (q.hasCollected = !1), this._hasOlderSeat = q.hasOlderSeat, this._hasStudentPreBook = this.data.isStuFromIndex && h, this.isOlderSeatAB || (q.hasOlderSeat = !1), t.hasGDC = B, t.showHasTickets = O, t.fmlist = A, t.tolist = _, t.filterCd = q, t.hasStuPreBook = J, t.showPayByPoint = R, this.trainFilter || (this.trainFilter = this.selectComponent("#trainFilter")), this.trainFilter && this.trainFilter.init(a, t, this.getInitTrainFilter(a)), this.initLocalPage(a, V), i.depDate == I && this.getNearTrainList(M, a), (h || l || o) && b.pushEvent("12306AppointmentTipsList-show", {
          scene: l ? "worker" : h ? "student" : "reservation"
        }), this.hasTrainTickets || (this.trainXclose(), this.data.trainX.bannerShow && this.setData({
          "trainX.bannerShow": !1
        })), this.setData({
          "trainHotelAd.directTrip": v.length ? 1 : 0
        })
      }, S.getTrainFilters = function(t, e, a) {
        var i = JSON.parse(JSON.stringify(this.data.urlOptions));
        return Object.assign({}, i, {
          queryDate: this.data.queryDate,
          filterFrom: a || e,
          filterInfo: JSON.parse(JSON.stringify(t))
        })
      }, S.updateTrainQuickFilter = function(t) {
        if (this.isSameCitySearch) return [];
        var e = t.len,
          a = [],
          i = {
            GDC: 0,
            fromstation: 0,
            tostation: 0,
            points: 0,
            tickets: 0,
            fuxing: 0,
            quiet: 0,
            onlyDirect: 0,
            olderseat: 0,
            studentprebook: 0,
            expGroup: this.partQuickFilter,
            available: 0
          };
        if (this.trainFilter && this.listQuickFilter && this.trainQuickNum && e && e >= this.trainQuickNum) {
          var r = this.trainFilter.data.filter || {};
          if (r.recList) {
            var n = r.recList.find((function(t) {
              return "preCashIn" == t.value
            }));
            n && (a.push({
              name: n.name,
              key: "recList",
              checked: n.checked,
              pointType: n.pointType
            }), i[n.pointType] = 1, this.hasStuPreBook && (i.studentprebook = i.preCashIn)), r.recList.some((function(t) {
              return "onlySeats" == t.value
            })) && (i.available = 1)
          }
          if (r.trainType && this.trainFilter._hasGDC) {
            var s = {
              name: "高铁动车",
              key: "GDC",
              checked: r.trainType[0].checked && r.trainType[1].checked
            };
            i.GDC = 1, this.hasFirstPoint || (i.firstGDCCheck = s.checked ? 1 : 0), a.push(s)
          }
          if (["A", "B", "C"].includes(this.partQuickFilter) && r.recList) {
            var o = ["onlySeats", "onlyDirect"];
            "A" == this.partQuickFilter ? o = ["onlySeats"] : "B" == this.partQuickFilter && (o = ["onlyDirect"]), r.recList.forEach((function(t) {
              o.includes(t.value) && (a.push({
                name: t.name,
                key: "recList",
                checked: t.checked,
                pointType: t.pointType
              }), i[t.pointType] = 1)
            }))
          }
          if (r.recList) {
            var c = r.recList.find((function(t) {
              return "collected" == t.value
            }));
            c && (a.push({
              name: c.name,
              key: "recList",
              checked: c.checked,
              pointType: c.pointType
            }), i[c.pointType] = 1)
          }
          if (this.trainFilter._showPayByPoint && r.recList) {
            var h = r.recList.find((function(t) {
              return "payByPoint" == t.value
            })) || {};
            a.push({
              name: "积分兑换",
              key: "recList",
              checked: h.checked,
              pointType: h.pointType
            }), i[h.pointType] = 1, this.hasFirstPoint || (i.firstPoints = h.checked ? 1 : 0)
          }
          if (r.recList) {
            var l = r.recList.find((function(t) {
              return t.value == u.TRAIN_FLAG.ELDER
            }));
            l && (a.push({
              name: l.name,
              key: "recList",
              checked: l.checked,
              pointType: l.pointType
            }), i[l.pointType] = 1)
          }
          var d = (r.fmList || []).map((function(t) {
              return Object.assign({}, t, {
                _showName: t.showName + "站",
                key: "fmList"
              })
            })),
            f = (r.toList || []).map((function(t) {
              return Object.assign({}, t, {
                _showName: t.showName + "站",
                key: "toList"
              })
            }));
          d.length >= 2 && (i.fromstation = 1, this.hasFirstPoint || (i.firstfromstationCheck = d.find((function(t) {
            return t.checked
          })) ? 1 : 0), a = a.concat(d)), f.length >= 2 && (i.tostation = 1, this.hasFirstPoint || (i.firsttostationCheck = f.find((function(t) {
            return t.checked
          })) ? 1 : 0), a = a.concat(f)), this.hasFirstPoint = !0
        }
        return a.length && b.pushEvent("quickfilter-show", i), a
      }, S.updateScrollLeft = function(t) {
        this._quickScrollLeft = t.detail || 0
      }, S.updateBusScrollLeft = function(t) {
        this._quickBusScrollLeft = t.detail || 0
      }, S.trainQuickTap = function(t) {
        if (!this.data.filtering) {
          var e = (t.detail || {}).currentTarget.dataset.index,
            a = this.data.trainQuickFilterList[e] || {},
            i = a.key,
            r = a.name || "",
            n = !a.checked;
          this.trainFilter || (this.trainFilter = this.selectComponent("#trainFilter")), this.trainFilter && this.trainFilter.quickFilter({
            name: r,
            key: i,
            checked: n,
            pointType: a.pointType || ""
          })
        }
      }, S.chooseBusQuickFun = function(t) {
        var e = t.filter,
          a = void 0 === e ? {} : e,
          i = t.preChoose,
          n = this.data.busDataFilters,
          s = a.endStations,
          o = void 0 === s ? [] : s,
          c = a.startStations,
          h = void 0 === c ? [] : c,
          l = a.times,
          u = void 0 === l ? [] : l,
          d = a.otherTimeOptions,
          f = void 0 === d ? [] : d,
          p = [].concat(r(o), r(h), r(u), r(f));
        n.forEach((function(t) {
          if (4 == t.type) t.checked = i;
          else if (p.length) {
            var e = p.find((function(e) {
              return t.name == e.station || t.name == e.label || t.name == e.name
            }));
            t.checked = !!e
          } else t.checked = !1
        })), this.setData({
          busDataFilters: n
        })
      }, S.busQuickTap = function(t) {
        var e = t.detail,
          a = this.data.busDataFilters;
        if (a[e].checked = !a[e].checked, -1 == this.data.bugtagClicked.indexOf(a[e].name)) {
          this.data.bugtagClicked.push(a[e].name);
          var i = this.data.urlOptions || {};
          b.pushEvent("bustab-top-shaixuan-click", {
            fromCity: i.fromCityName,
            toCity: i.toCityName,
            fromcityid: i.fromCityId,
            tocityid: i.toCityId,
            startdate: i.date,
            tag: a[e].name || ""
          })
        }
        this.setData({
          busDataFilters: a
        }), this.busFilter || (this.busFilter = this.selectComponent("#busFilter")), this.busFilter && this.busFilter.quickFilter(this.data.busDataFilters[e])
      }, S.getNearTrainList = function() {
        var e = n(t().mark((function e(a, i) {
          var r, n, s, o, c, h, l, u, d, f, p, m;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (!(this.isSameCitySearch || this._isUnload || this.data.isCareMode || "near" == i || "filter" == i || a > 0)) {
                  t.next = 2;
                  break
                }
                return t.abrupt("return");
              case 2:
                if (r = this.listParams, n = r.from, s = r.to, !((o = ["香港", "香港西九龙"]).indexOf(n) > -1 || o.indexOf(s) > -1)) {
                  t.next = 27;
                  break
                }
                return this.setData({
                  filtering: !0
                }), c = JSON.parse(JSON.stringify(this.listParams)), this.reqNearTrainTask && this.reqNearTrainTask._abort(), this.reqNearTrainTask = this.getNearHkTransferPlan(c), t.next = 11, this.reqNearTrainTask;
              case 11:
                if ((h = t.sent) && h.trains) {
                  t.next = 15;
                  break
                }
                return this.setData({
                  filtering: !1
                }), t.abrupt("return");
              case 15:
                l = h.nearCity.replace(/市$/, ""), u = l, d = h.toStation, f = l, p = h.toCity || "", 2 == h.nearType && (u = h.fromStation, d = l, f = h.fromCity || "", p = l), m = JSON.parse(JSON.stringify(this.data.urlOptions)), Object.assign(m, {
                  _qFrom: c.from,
                  _qTo: c.to,
                  ArrId: "",
                  ArrType: "",
                  BeginId: "",
                  BeginType: "",
                  fromCityId: "",
                  toCityId: "",
                  fromCityName: f,
                  toCityName: p,
                  fromcity: u,
                  tocity: d,
                  fromStationCode: "",
                  toStationCode: ""
                }), this.setData({
                  "nearCityTrain.urlOptions": m,
                  "nearCityTrain.fromCity": f,
                  "nearCityTrain.toCity": p,
                  "nearCityTrain.from": u,
                  "nearCityTrain.to": d,
                  "nearCityTrain.light": l,
                  serverTime: wx.tcDate(h.srvtime || new Date).format("YYYY-MM-DD HH:mm:ss")
                }), this.data.nearCityTrain.pointVal = {
                  datetime: m.date,
                  query_departure_city: c.from,
                  query_arrival_city: c.to,
                  solution_departure_city: f,
                  solution_arrival_city: p
                }, this.formatData(h, "near", c), this.data.nearCityTrain.len > 0 && b.pushEvent("railways_neighboring_exposure", this.data.nearCityTrain.pointVal);
              case 27:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a) {
          return e.apply(this, arguments)
        }
      }(), S.getNearHkTransferPlan = function(e) {
        var a = this;
        return this.cancelablePromise(function() {
          var i = n(t().mark((function i(r) {
            var n, s;
            return t().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  return n = {
                    from: e.from,
                    to: e.to,
                    date: e.depDate,
                    fromId: e.fromCityId,
                    toId: e.toCityId
                  }, t.next = 3, a.apiPost(a.tApi.nearHkTransferPlan, n);
                case 3:
                  s = t.sent, r(s);
                case 5:
                case "end":
                  return t.stop()
              }
            }), i, a)
          })));
          return function(t) {
            return i.apply(this, arguments)
          }
        }())
      }, S.toggleShowList = function() {
        this.setData({
          "nearCityTrain.showAll": !0
        })
      }, S.setSelectedItem = function(t) {
        this.setData({
          lastSelectedTrain: t.detail
        }), y.globalData.train.cacheVistedTrain = t.detail
      }, S._setTrainType = function(t, e, a) {
        var i = 1;
        return 0 == t.SaleFlag ? (i = 1, t.SaleFlags.indexOf("100") > -1 && (i = 5)) : i = 2 == t.SaleFlag ? 3 : 3 == t.SaleFlag ? 4 : 6, i
      }, S.filterLessTimeTrain = function(t, e, a) {
        if (!t.depDate || !t.depTime) return !1;
        var i = t.depDate + " " + t.depTime;
        return new Date(i.replace(/-/g, "/")).getTime() - e < a
      }, S.lessThan1hours = function(t, e, a) {
        var i = a + " " + t.fmtime;
        return new Date(i.replace(/-/g, "/")).getTime() - e < 36e5
      }, S.lower = wx.tcUtil.debounce((function() {
        this.data.filtering || this.data.hasRenderList && (0 == this.data.totalPage || this.data.totalPage <= this.data.curPage || this.loadMoreCache())
      }), 100), S.noAction = function() {}, S.showPrice = function(t) {
        this.setData({
          showSeatPrice: !0,
          seatPriceDetail: t.detail
        })
      }, S.closePrice = function() {
        this.setData({
          showSeatPrice: !1
        })
      }, S.researchHome = function() {
        getApp().globalData.innerRefid = "399430", wx.switchTab({
          url: "/page/home/index/index?tab=0"
        })
      }, S.getQuickFilterConfig = function() {
        var t = this,
          e = {
            url: this.tApi.quickflutterConfig,
            params: {},
            type: "GET"
          };
        this.$ajax(e).then((function(e) {
          var a = e || {},
            i = a.quickFlutterOpen,
            r = void 0 !== i && i,
            n = a.transferContentList,
            s = void 0 === n ? [] : n,
            o = a.transferTime,
            c = void 0 === o ? [] : o,
            h = a.leastTrainNumber,
            l = void 0 === h ? 1 : h;
          s = s.map((function(t) {
            return {
              type: t.contentType,
              time: t.time,
              active: !1
            }
          })), t.setData({
            isNewFilter: r,
            transFilters: s,
            transferTime: c,
            quickFilterLeastNum: parseInt(l)
          })
        }))
      }, S.setIntoView = function(t) {
        if ("object" == (void 0 === t ? "undefined" : s(t)) && (t = t.detail || 1), 1 != t) {
          this.setData({
            scrollIntoView: {
              2: "transfer-list",
              3: "tab-transfer-list",
              4: "nearCityList"
            } [t]
          });
          var e = this.selectComponent("#copyFastScreen");
          e && e.setTmpHideStatus(!0)
        } else this.setData({
          scrollTop: 0
        })
      }, S.crossRender = function() {
        var e = n(t().mark((function e(a) {
          var i, r, n, s = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (i = this.data, r = {
                    platId: 852,
                    beginDate: C.format(new Date(i.queryDate), "yyyy-MM-dd"),
                    fromStation: i.fromCity,
                    toStation: i.toCity,
                    fromCityId: (i.trainsInfo || {}).fromCityId || this.options.fromCityId || "",
                    toCityId: (i.trainsInfo || {}).toCityId || this.options.toCityId || "",
                    fromCityName: i.fromCityName || "",
                    toCityName: i.toCityName || "",
                    fromDataType: i.urlOptions.BeginType || "",
                    toDataType: i.urlOptions.ArrType || "",
                    fromId: i.urlOptions.BeginId || "",
                    toId: i.urlOptions.ArrId || "",
                    fromStationType: i.urlOptions.BeginBizType || "",
                    toStationType: i.urlOptions.ArrBizType || ""
                  }, this.crossRecommend = this.selectComponent("#crossRecHX"), !this.crossRecommend) {
                  t.next = 8;
                  break
                }
                this.crossRecommend.data.requestParam = r, this.crossRecommend.init(a), t.next = 15;
                break;
              case 8:
                if (!this.crossRenderPromiseLock) {
                  t.next = 10;
                  break
                }
                return t.abrupt("return");
              case 10:
                return this.crossRenderPromiseLock = !0, n = new Promise((function(t) {
                  s._crossRenderResolve = t
                })), t.next = 14, n;
              case 14:
                this.crossRender(a);
              case 15:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.onCrossComponentReady = function() {
        this._crossRenderResolve && this._crossRenderResolve(), this.setData({
          hideCrossPH: !0
        })
      }, S.initTransfers = function(t) {
        var e = this;
        if (this._hasGetHxPlanBack) {
          if (!this.data.isOverBuyTime && !this.hasInitTransfer) {
            var a = this.data,
              i = a.urlOptions,
              r = {
                platId: 852,
                needNearStationPlan: !0,
                transferType: ["TF", "TT", "TB", "FT", "BT", "FF", "AF", "FA", "BB"],
                from: a.fromCity,
                to: a.toCity,
                fromDataType: i && i.BeginType || "",
                toDataType: i && i.ArrType || "",
                fromId: i && i.BeginId || "",
                toId: i && i.ArrId || "",
                fromStationType: i && i.BeginBizType || "",
                toStationType: i && i.ArrBizType || "",
                date: C.format(new Date(a.queryDate), "yyyyMMdd"),
                chooseDay: C.format(new Date(a.queryDate), "yyyy-MM-dd"),
                planCode: "010001",
                relateWukongRequestId: ""
              };
            this.TransferList = this.selectComponent("#transfer-list"), this.FastScreen = this.selectComponent("#copyFastScreen"), this.HxCopyFilter = this.selectComponent("#copyNewFilter"), this.setData({
              isShowHxFilter: !1
            }, (function() {
              e.TransferList && (e.TransferList.data.requestParam = r, e.TransferList.init((function() {
                var t = e.TransferList.data.transfers && e.TransferList.data.transfers.length >= 4;
                e.setData({
                  isShowHxFilter: t,
                  isHasBottomHxTransfer: e.TransferList.data.transfers && e.TransferList.data.transfers.length > 0
                }, (function() {
                  if (t && y && y.initFilterInfo) {
                    var a = y.initFilterInfo;
                    e.copyFilterInit({
                      fs: a.fs,
                      ts: a.ts,
                      trs: a.trs,
                      trsTime: a.trsTime
                    })
                  }
                }))
              })))
            }))
          }
        } else this._awaitHxlistFn = this.initTransfers
      }, S.setNoTransfer = function(t) {
        1 == this.data.tabIndex && (this.setData({
          "transfer.reqIng": !1,
          "transfer.hasData": !1
        }), this.crossRecommend && this.crossRecommend.filterBanner({
          isHxListLoad: !1
        }, "hxList")), 1 != this.data.tabIndex || this.data.listAfF || this.toggleOfflineList()
      }, S.setTransfer = function(t) {
        1 == this.data.tabIndex && (this.setData({
          "transfer.reqIng": !1,
          "transfer.hasData": !0
        }), this.crossRecommend && this.crossRecommend.filterBanner({
          isHxListLoad: !0
        }, "hxList"))
      }, S.grabIntercept = function(t) {
        var e = t.detail.url;
        b.pushEvent("wxccliebiao-qiangpiao-click"), wx.navigateTo({
          url: e
        })
      }, S.unlockJump = function() {
        y.globalData.train.jumpLocked = !1
      }, S.clearSeatItemEntity = function() {
        y.globalData.train.showSeatItemEntity && (y.globalData.train.showSeatItemEntity = null)
      }, S.getSomeConfigWhenStudent = function(t) {
        !this.data.isStuFromIndex || "init" != t && "calendar" != t || this.getStudentTicketType()
      }, S.getStuTime = function(t) {
        var e = this;
        b.loadStuSellCfg(t).then((function(t) {
          if (e.getSomeConfigWhenStudent("init"), t) {
            var a = t;
            a.subTitle = "A" != y.globalData.train.newStudentPrice ? "学生票暂显成人价，实际以占座成功后为准" : a.subTitle, e.setData({
              stuTipConfig: a
            })
          }
        }))
      }, S.getStudentTicketType = function() {
        return b.checkSTOnSaleMonth(this.data.queryDate) ? void this.setData({
          studentTicketType: "A" == y.globalData.train.newStudentPrice ? 1 : 2
        }) : void this.setData({
          studentTicketType: 0
        })
      }, S.getHxLionConfig = function() {
        return new Promise((function(t) {
          P.getWaConfig((function(e) {
            t(e)
          }))
        }))
      }, S.getMultiTabs = function() {
        var e = n(t().mark((function e(a, i) {
          var r, n, s, o, c, h, u, d, f, p, g, y, T, C, S, v, D, w, k, x, I = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return r = a.fromCityName, n = void 0 === r ? "" : r, s = a.fromcity, o = a.toCityName, c = void 0 === o ? "" : o, h = a.tocity, u = a.toCityId, d = void 0 === u ? "" : u, f = a.fromCityId, p = void 0 === f ? "" : f, g = a.BeginType, y = a.ArrType, T = a.BeginId, C = a.ArrId, S = getApp().globalData.locationInfo || {}, v = {
                  lat: S.latitude || "",
                  lng: S.longitude || "",
                  locationCity: S.Name || "",
                  locationCityId: S.Id || "",
                  locationName: S.Name || "",
                  locationLngLat: S.longitude && S.latitude ? S.longitude + "," + S.latitude : "",
                  fromCityId: p,
                  toCityId: d,
                  supportTabVer: 8
                }, D = function(t, e) {
                  I.setData({
                    adjacentAirportIndex: 0
                  });
                  var r = ((t || {}).data || {}).data || "";
                  if (r && r.TabInfo && r.TabInfo.length) {
                    var s = {
                        1: "火车",
                        2: "飞机",
                        3: "汽车",
                        4: "拼车",
                        5: "中转",
                        6: "飞机",
                        7: "顺风车"
                      },
                      o = [];
                    r.TabInfo = r.TabInfo.map((function(t) {
                      if (1 != t.Type) {
                        var e = 2 == t.Type && r.ShowAdjacentAirport && r.AdjacentAirportInfo && r.AdjacentAirportInfo.length;
                        o.push(e ? 6 : t.Type)
                      }
                      return 2 == t.Type && t.Label && (1 == t.LabelCategory && b.pushEvent("wx-fjtab-ssjb-show", "", "飞机tab省时-角标曝光", "飞机tab", 15885), 2 == t.LabelCategory && b.pushEvent("wx-fjtab-sqjb-show", "", "飞机tab省钱-角标曝光", "飞机tab", 15884)), 7 == t.Type && t.Label && b.pushEvent("shunfengche_tabtag_show", {
                        fromcity: n,
                        tocity: c,
                        fromcityid: p,
                        tocityid: d,
                        startdate: wx.tcDate(I.data.queryDate).format(),
                        tag: t.Label
                      }), t.tabName = s[t.Type] || "", t
                    })), r.TabInfo && r.TabInfo.length && (r.TabInfo = r.TabInfo.filter((function(t) {
                      return "拼车" != t.tabName
                    }))), o.length && b.pushEvent("rectab-show", {
                      type: o.join("-"),
                      fromCity: a.fromcity,
                      toCity: a.tocity
                    });
                    var h = I.setTabShowPoint(r, !1);
                    r.hasPrice = h.hasPrice, I.tabPvaluInfo = {
                      num: r.TabInfo.length,
                      sortArr: h.tmpArr
                    };
                    var l = {
                      showTabPH: !1,
                      isShowTab: !0,
                      tabsInfo: r
                    };
                    I.setData(l), i && i(r)
                  } else I.setData({
                    showTabPH: !1,
                    isShowTab: !1,
                    tabsInfo: null
                  }), i && i(null)
                }, t.next = 6, (0, m.showPrivacyAuthorization)(!1);
              case 6:
                return t.sent || (v.lat = "", v.lng = "", v.locationCity = ""), t.next = 10, new Promise((function(t) {
                  return b.getUserInfo(t)
                }));
              case 10:
                w = t.sent, k = decodeURIComponent((w || {}).memberId), v.hasIflight = !0, this.lastCrossTabReq = l.default.uuid(), x = "cross_tab_sort_v2", v = Object.assign(v, {
                  date: wx.tcDate(this.data.queryDate).format(),
                  fromCityName: n,
                  fromStationName: s || "",
                  fromStationId: 9 == g ? T : "",
                  toCityName: c,
                  toStationName: h || "",
                  toStationId: 9 == y ? C : "",
                  deviceId: getApp().fp,
                  refId: b.getCurrentPageArgs("wxrefid") || "",
                  platId: 852,
                  unionId: b.getStorage("tongcheng.unionid"),
                  memberId: k,
                  abTestExpFrontMap: {
                    "20251026_linjinzhifei": "C"
                  }
                }), this.lastCrossTabReq = l.default.uuid(), P.intelligenSearch(v, x, "tabSort", {
                  reqHeader: {
                    "Content-Type": "application/x-www-form-urlencoded; charset=utf-8"
                  },
                  qs: !1,
                  dataSign: this.lastCrossTabReq
                }).then((function(t) {
                  I.setData({
                    tabLoaded: !0
                  });
                  var e = (t || {}).dataSign || "";
                  return e && e !== I.lastCrossTabReq ? void(i && i(null)) : void D(t, !!t)
                }));
              case 18:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a) {
          return e.apply(this, arguments)
        }
      }(), S.getNoticeConfig = n(t().mark((function e() {
        var a, i, r, n = this;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, l.default.waitForAttached(this, "notice");
            case 2:
              a = this.options || {}, i = {
                from: a.fromcity,
                to: a.tocity,
                showName: 0
              }, (r = this.selectComponent("#notice")) && r.init(i, (function(t) {
                var e = [];
                t.epidemicNoticeInfos.forEach((function(t) {
                  (t.riskLevelTxt || "").indexOf("高") > -1 ? t.riskLevelStyle = "border-color: #ED3131; color: #ED3131" : (t.riskLevelTxt || "").indexOf("中") > -1 ? t.riskLevelStyle = "border-color: #FF7418; color: #FF7418" : (t.riskLevelTxt || "").indexOf("低") > -1 && (t.riskLevelStyle = "border-color: #00C777; color: #00C777");
                  var a = t.showAreaType,
                    i = t.priority,
                    r = t.showArea,
                    n = t.richText,
                    s = t.riskLevel,
                    o = t.riskLevelStyle,
                    c = t.riskLevelTxt,
                    h = void 0 === c ? "此地区暂无特殊疫情防控政策措施" : c,
                    l = t.expandText,
                    u = void 0 === l ? "展开" : l;
                  e.push({
                    title: 1 == a ? "到达" + r : "离开" + r,
                    priority: i,
                    expandText: u,
                    richText: n,
                    riskLevel: s,
                    riskLevelStyle: o,
                    riskLevelTxt: h
                  })
                })), t.noticeDataItemList.forEach((function(t) {
                  var a = t.title,
                    i = t.priority,
                    r = t.richText;
                  e.push({
                    title: a,
                    priority: i,
                    richText: r
                  })
                })), e.sort((function(t, e) {
                  return t.priority - e.priority
                })), e[0].active = !0, n.setData({
                  toView: "N0",
                  noticeArr: e
                });
                var a = n.selectComponent("#noticePop");
                a && a.setConfig({
                  title: t.mainTitle,
                  zIndex: 110,
                  headStyle: "padding-bottom: 12rpx; ",
                  buttons: [{
                    txt: "我知道了",
                    fn: function() {
                      b.pushEvent("orderdetail-policy_clickgetit")
                    }
                  }]
                }).show((function() {
                  wx.createSelectorQuery().select("#measuresId").boundingClientRect((function(t) {
                    n.setData({
                      toView: "N0"
                    })
                  })).exec();
                  for (var t = 36, a = function(a) {
                      wx.createSelectorQuery().select("#N" + a).fields({
                        size: !0
                      }, (function(i) {
                        e[a].top = t, t += i.height, e[a].bottom = t
                      })).exec()
                    }, i = 0; i < e.length; i++) a(i)
                })), b.pushEvent("policy_clickectrance", {
                  union_id: b.getStorage("tongcheng.unionid"),
                  click_time: C.format(new Date, "yyyy-MM-dd hh:mm:ss"),
                  page_name: "车次列表页",
                  msg_id: ""
                }), b.pushEvent("policy_layer", {
                  union_id: b.getStorage("tongcheng.unionid"),
                  click_time: C.format(new Date, "yyyy-MM-dd hh:mm:ss"),
                  page_name: "车次列表页",
                  msg_id: ""
                })
              }));
            case 6:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.onNoticeAttached = function() {
        l.default.notifyAttached(this, "notice")
      }, S.expand = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).measureindex;
        if (null != e) {
          var a;
          a = "收起" == (this.data.noticeArr[e] || {}).expandText ? "展开" : "收起", (this.data.noticeArr[e] || {}).expandText = a, this.setData({
            noticeArr: this.data.noticeArr
          })
        }
      }, S.selectNotice = function(t) {
        var e = (((t || {}).currentTarget || {}).dataset || {}).index;
        if (null != e) {
          var a = this.data.noticeArr;
          a.forEach((function(t) {
            t.active = !1
          })), a[e].active = !0, this.setData({
            noticeArr: a,
            toView: "N" + e
          }), b.pushEvent("orderdetail-policy-clicktab", {
            tab: a[e].title
          })
        }
      }, S.noticeHandelScroll = function(t) {
        var e = t.detail.scrollTop,
          a = this.data.noticeArr;
        a.map((function(t) {
          t.active = !1
        }));
        for (var i = 0; i < a.length; i++)
          if (e <= a[i].top) {
            a[i].active = !0, this.setData({
              noticeArr: a
            });
            break
          }
      }, S.setFlightMinPrice = function(t) {
        if ((t = t || this.data.flightData) && t.length) {
          var e = Math.min.apply(Math, t.map((function(t) {
              return t.Price
            }))),
            a = this.data.tabsInfo;
          if (a && a.TabInfo)
            for (var r = 0; r < a.TabInfo.length; r++)
              if (2 == a.TabInfo[r].type) {
                var n = "tabsInfo.TabInfo[" + r + "].price";
                this.setData(i({}, n, "¥" + e + "起"));
                break
              } this.crossRecommend && this.crossRecommend.setFlightMinPrice(e)
        }
      }, S.getMultiTabList = function() {
        var e = n(t().mark((function e(a, i, r, n, s) {
          var o, c, h, u, d, f, p, m, g, y, T, S, v, D = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (o = this.data.urlOptions || {}, c = C.format(new Date(Number(this.data.queryDate)), "yyyy-MM-dd"), h = this.data.tabsInfo, u = h && h.flightUnionResult || "", d = -1, h && h.TabInfo && h.TabInfo.some((function(t) {
                    return (3 == t.Type || 7 == t.Type) && (d = t.BusSituation), 3 == t.Type
                  })), f = {
                    Type: a,
                    Date: c,
                    FromCity: o.fromCityName || "",
                    FromStation: o.fromcity,
                    FromCityId: o.fromCityId || 0,
                    ToCity: o.toCityName || "",
                    ToStation: o.tocity,
                    ToCityId: o.toCityId || 0,
                    FlightSort: n || 1,
                    DeviceId: getApp().fp,
                    ChannelId: h && h.channelId || 0,
                    BusSituation: d,
                    fromDataType: o.BeginType || "",
                    toDataType: o.ArrType || "",
                    fromId: o.BeginId || "",
                    toId: o.ArrId || ""
                  }, s && (s.item && (f.FromCode = s.item.DepartAirportCode || "", f.ToCode = s.item.ArrivalAirportCode || ""), f.RefId = s.flightRefid || ""), f.RefId = f.RefId || "", 2 != a) {
                  t.next = 20;
                  break
                }
                if (f.RefId = "1910462319", p = this.selectComponent("#busList"), t.t0 = p, !t.t0) {
                  t.next = 16;
                  break
                }
                return t.next = 16, p.init(f, i, r);
              case 16:
                return this.setData({
                  busDataFilters: b.shortObj(p || {}, "data.busDataFilters", [])
                }, (function() {
                  if (D.data.busDataFilters.length) {
                    var t = D.data.urlOptions || {};
                    b.pushEvent("bustab-top-shaixuan-show", {
                      fromCity: t.fromCityName,
                      toCity: t.toCityName,
                      fromcityid: t.fromCityId,
                      tocityid: t.toCityId,
                      startdate: t.date,
                      tag: D.data.busDataFilters.map((function(t) {
                        return t.name
                      }))
                    })
                  }
                })), t.abrupt("return");
              case 20:
                1 == a && (f.queryType = ((h || {}).adjacentAirportInfoList || []).length ? 1 : 0);
              case 21:
                m = function(t, e) {
                  var n = t && t.data && t.data.crossrequestid || "";
                  if (e && t && t.data && t.data.data) {
                    var o = t.data.data;
                    if (1 == a) {
                      var c = o.FlightList || [],
                        h = o.nearFlightList || [],
                        l = 0,
                        d = o.flightRoundTripRes || [],
                        f = d && d.length > 0 ? d[0] : null;
                      c.forEach((function(t) {
                        var e = Number(t.Price);
                        (!l || l > e) && (l = e)
                      }));
                      var p = 0 == l ? "" : l;
                      if (0 === l && h.forEach((function(t) {
                          var e = Number(t.price);
                          (!l || l > e) && (l = e)
                        })), 2 != u) {
                        var m = t.data.cache_req,
                          g = t.data.cache_key;
                        D.getFFDataList(p, c, h, i, s, {
                          cache_req: m,
                          cache_key: g
                        })
                      }
                      D.setData({
                        ffTabIndex: 0,
                        flightData: c,
                        nearFlightList: h,
                        flightIsResult: !0,
                        flyMiniPrice: l,
                        showRoundTripPH: !1,
                        roundtripData: f,
                        requestid: n,
                        fullFlightData: c
                      }, (function() {
                        var t = D.selectComponent("#flightFilter");
                        t && t.init(c || [], h || [], [], i)
                      })), D.setFlightMinPrice(o.FlightList), D.getFlightVoucher(), r && r(o.FlightList)
                    }
                    if (0 == a) {
                      var y = o.FlightList || [],
                        T = o.RedirectUrl || "",
                        b = o.RefId || "1717199143",
                        C = o.TotalCount || 0;
                      D.setData({
                        trainFlightData: y,
                        trainRedirectUrl: T,
                        trainRefId: b,
                        showMore: C > 0
                      })
                    }
                  } else 1 == a ? (D.setData({
                    flightData: null,
                    flightIsResult: !0,
                    roundtripData: null
                  }), r && r(null)) : 0 == a && D.setData({
                    trainFlightData: []
                  })
                }, g = {
                  1: "flightTab",
                  2: "busTab",
                  3: "busTab",
                  0: "trainListRmd"
                }, y = {
                  1: "cross_tab_flight_direct",
                  2: "cross_tab_bus",
                  3: "cross_tab_bus",
                  0: "itravel_nodirect_flight"
                }, 0 != a && 1 != a && wx.showLoading({
                  title: "加载中...",
                  mask: !0
                }), this.lastTabListTabReq = l.default.uuid(), T = {
                  reqHeader: {
                    "Content-Type": "application/x-www-form-urlencoded; charset=utf-8"
                  },
                  qs: !0,
                  dataSign: this.lastTabListTabReq
                }, s && s.isNearCity || 2 === u || (T.cache_type = "set_and_send"), S = y[a], v = b.getApiPara(f, !1, !0), P.intelligenSearch(v, S, g[a], T).then((function(t) {
                  D.setData({
                    loadingForFlightTab: !1
                  });
                  var e = (t || {}).dataSign || "";
                  e && e !== D.lastTabListTabReq || (wx.hideLoading(), m(t, !!t))
                }));
              case 31:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a, i, r, n) {
          return e.apply(this, arguments)
        }
      }(), S.setFFPoint = function(t) {
        var e, a = {
          date: C.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
          fmcity: this.data.fromCityName,
          tocity: this.data.toCityName,
          number: 0
        };
        1 == (e = this.data.flightData && this.data.flightData.length ? this.data.flightData[0].IsShowNearInfo ? 2 : 1 : 3) && (a.number = this.data.flightData.length, b.pushEvent(t, a)), 3 == e && b.pushEvent(t, a)
      }, S.ffItemforwardTo = function(t) {
        var e = t && t.detail || {},
          a = e.item || {},
          i = a.redirectUrl,
          r = a.itemId,
          n = a.isIFlight,
          s = a.jumpUrl,
          o = a.totalPrice,
          c = !n && (i.indexOf("?") > -1 ? b.queryStringToJson(i) : {}),
          h = this.data,
          l = h.tabsInfo,
          u = void 0 === l ? {} : l,
          d = h.urlOptions,
          f = void 0 === d ? {} : d,
          p = f.fromCityId,
          m = void 0 === p ? "" : p,
          g = f.fromcity,
          y = void 0 === g ? "" : g,
          T = f.toCityId,
          C = void 0 === T ? "" : T,
          S = f.tocity,
          v = void 0 === S ? "" : S,
          D = f.date,
          w = void 0 === D ? "" : D,
          k = u && u.showAdjacentAirport && (u.adjacentAirportInfoList || []).length ? 1 : 0,
          x = {
            requestid: this.data.ffDataList[0].crossrequestid,
            union_id: b.getStorage("tongcheng.unionid"),
            item_id: r,
            refid: c.refid || "",
            havelinjin: k,
            fromcity: y,
            fromcityid: m,
            tocity: v,
            tocityid: C,
            startdate: w,
            label: e.traceLabel || "bottom",
            price: o,
            position: e.index || 0,
            directTrain: this.data.listCacheLength ? 1 : 0,
            directTrainNum: this.data.listCacheLength,
            score: (e.item || {}).score || ""
          };
        if (b.pushEvent("wx-lbyfeijitablist-transfer-click", x), n) return x.Flighttype = 2, x.lowprice = o || 0, b.pushEvent("wx-internationalflighttab-click", x), void wx.navigateTo({
          url: s
        });
        var I = e.item || {},
          F = I.secondFromDateTime && I.secondFromDateTime.split(" ")[1],
          L = I.firstToDateTime && I.firstToDateTime.split(" ")[1],
          N = [I.fromStation, I.transferStation, I.transferStation, I.toStation],
          A = [I.fromTime, L, F, I.toTime],
          _ = [I.firstAirlineName, I.secondAirlineName],
          O = [I.fromDateTime, I.secondFromDateTime],
          B = [I.firstTag, I.secondTag],
          M = [I.fromCityId || "", I.toCityId || "", I.transferCityId || "", I.fromCityCode || "", I.transferCityCode || "", I.transferCityCode || "", I.toCityCode || ""],
          R = (b.getDateTime(I.toDateTime) - b.getDateTime(I.fromDateTime)) / 1e3 / 60,
          q = (b.getDateTime(I.secondFromDateTime) - b.getDateTime(I.firstToDateTime)) / 1e3 / 60,
          H = (b.getDateTime(I.firstToDateTime) - b.getDateTime(I.fromDateTime)) / 1e3 / 60,
          E = (b.getDateTime(I.toDateTime) - b.getDateTime(I.secondFromDateTime)) / 1e3 / 60,
          j = P.countMToDayText(I.fromDateTime.split(" ")[1], H),
          G = P.countMToDayText(F, E),
          U = "&cities=" + JSON.stringify([I.fromCity, I.transferCity, I.toCity]) + "&refId=1501311126&planCode=090001&at=" + R + "&tt=" + q + "&transferType=FF&itemId=" + (I.itemId || "") + "&dataResource=" + (I.dataResource || "") + "&pl=" + JSON.stringify(N) + "&ti=" + JSON.stringify(A) + "&cityCode=" + JSON.stringify(M) + "&queryFromStation=" + (I.fromStation || "") + "&queryToStation=" + (I.toStation || "") + "&addDays=" + JSON.stringify([j, G]) + "&runTimeSpans=" + JSON.stringify([H, E]) + "&airline=" + JSON.stringify(_) + "&flyTime=" + JSON.stringify(O) + "&resourceType=47&newFromTrainFF=1&flightTag=" + JSON.stringify(B),
          X = {},
          Q = I.redirectUrl && I.redirectUrl.split("&");
        Q || (Q = []), Q.forEach((function(t) {
          var e = t.split("=");
          try {
            X[e[0]] = e[1] || ""
          } catch (t) {}
        }));
        var z = [X.dcc || I.fromCityCode, X.tcc || I.transferCityCode, I.fromDateTime && I.fromDateTime.split(" ")[0].replace(/-/g, ""), I.numbers[0]],
          J = [X.tcc || I.transferCityCode, X.acc || I.toCityCode, I.secondFromDateTime && I.secondFromDateTime.split(" ")[0].replace(/-/g, ""), I.numbers[1]],
          V = ("?ts1=" + JSON.stringify(z) + "&ts2=" + JSON.stringify(J) + "&seattype=B" + U).substring(1);
        console.log("跳转页面参数", JSON.stringify(V)), wx.navigateTo({
          url: "/page/mergeTrain/wisdomtravel/book1_5/book1_5?" + V
        })
      }, S.getFlightVoucher = function(t) {
        var e = this,
          a = this.selectComponent("#crossFlightVoucher");
        a && a.init("1", (function(t) {
          e.setData({
            isShowNoticeSplitLine: t
          })
        }))
      }, S.getFFDataList = function() {
        var e = n(t().mark((function e(a, i, r, n, s, o) {
          var h, u, d, f, p, m, g, y, T, S, v, D, w = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                h = this.options, u = h.BeginType, d = h.ArrType, f = h.BeginId, p = h.ArrId, m = h.fromCityId, g = h.toCityId, y = this.data.list || [], T = "cross_tab_flight_connect_v3", (S = {
                  beginDate: C.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
                  fromCityName: this.data.fromCityName,
                  toCityName: this.data.toCityName,
                  fromStation: this.data.fromCity,
                  toStation: this.data.toCity,
                  platId: "852",
                  refId: this.data.tabsInfo && this.data.tabsInfo.FlightRefId,
                  fromCityId: m,
                  toCityId: g,
                  fromDataType: u,
                  toDataType: d,
                  fromId: f,
                  toId: p,
                  contextId: this.trainStore.getStore("tTraceId"),
                  traceId: this.trainStore.getStore("tTraceId")
                }).flyMiniPrice = a, S = b.getApiPara(S), S = JSON.parse(S.para), v = {}, s && s.isNearCity || o && o.cache_req && o.cache_key && (v.cache_key = o.cache_key, v.cache_req = o.cache_req), D = function(t, e) {
                  var a = (t.data || {}).result || null,
                    o = a ? [a] : null,
                    h = w.flightFilter;
                  if (h || (h = w.selectComponent("#flightFilter"), w.flightFilter = h), !s || !s.isNearCity) {
                    var l = t.cache_res;
                    if (l) {
                      var u = b.shortObj(l, "data.FlightList", []);
                      w.setData({
                        flightData: u,
                        fullFlightData: u
                      }), i = u
                    }
                  }
                  h && h.init(i || [], r || [], o || [], n), w.setData({
                    ffDataList: o || [],
                    isFFDataLoaded: !0
                  }, (function() {
                    if (o && o.length >= 1) {
                      var t = w.data,
                        e = t.tabsInfo,
                        a = void 0 === e ? {} : e,
                        r = t.urlOptions,
                        n = void 0 === r ? {} : r,
                        s = t.listCacheLength,
                        h = n.fromCityId,
                        l = void 0 === h ? "" : h,
                        u = n.fromcity,
                        d = void 0 === u ? "" : u,
                        f = n.toCityId,
                        p = void 0 === f ? "" : f,
                        m = n.tocity,
                        g = void 0 === m ? "" : m,
                        T = n.date,
                        C = {
                          fromcity: d,
                          fromcityid: l,
                          tocity: g,
                          tocityid: p,
                          startdate: void 0 === T ? "" : T,
                          directTrainNum: s,
                          directTrain: y.length ? 1 : 0
                        };
                      b.pushEvent("wx-lbyfeijitablist-transfertab-show", C);
                      var S = o.map((function(t) {
                        return Array.isArray(t.plans) && t.plans.map((function(t, e) {
                          return {
                            itemId: t.itemId,
                            label: "bottom",
                            price: t.totalPrice,
                            position: e,
                            score: t.score
                          }
                        }))
                      })).flat();
                      if (i && i.length) i.filter((function(t) {
                        return "FF" === t.transferType
                      })).forEach((function(t, e) {
                        S.unshift({
                          itemId: t.itemId,
                          label: "top",
                          price: t.totalPrice,
                          position: e,
                          score: t.score
                        })
                      }));
                      var v = a && a.showAdjacentAirport && (a.adjacentAirportInfoList || []).length ? 1 : 0,
                        D = c({
                          requestid: o[0].crossrequestid,
                          union_id: b.getStorage("tongcheng.unionid"),
                          list: S,
                          havelinjin: v
                        }, C, {
                          directTrainNum: s,
                          directTrain: y.length ? 1 : 0
                        });
                      b.pushEvent("wx-lbyfeijitablist-transfer-show", D), w.setFFPoint("wuzhidalinjinpage-show"), w.selectComponent("#nearCity") && w.setScrollObserver({
                        detail: {
                          tabIndex: 2,
                          component: w.selectComponent("#nearCity")
                        }
                      })
                    }
                  }))
                }, this.lastFlightTabReq = l.default.uuid(), v && (v.dataSign = this.lastFlightTabReq), P.intelligenSearch(S, T, "flightTab", v).then((function(t) {
                  var e = (t || {}).dataSign || "";
                  e && e !== w.lastFlightTabReq || D(t, 0)
                })).catch((function(t) {
                  var e = w.flightFilter;
                  e || (e = w.selectComponent("#flightFilter"), w.flightFilter = e), e && e.init(i, r, [])
                }));
              case 13:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a, i, r, n, s) {
          return e.apply(this, arguments)
        }
      }(), S.getIflightDataList = function() {
        var e = n(t().mark((function e(a, i) {
          var n, s, o, c, h, u, d, f, p, m, g = this;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                n = this.options, s = n.fromCityId, o = n.toCityId, c = n.fromcity, h = n.tocity, u = n.date, d = C.format(new Date(Number(this.data.queryDate)), "yyyy-MM-dd"), f = "cross_tab_iflight", p = {
                  sceneName: "WECHAT_TRAIN_TAB",
                  fromCityCode: a,
                  toCityCode: i,
                  platId: 852,
                  sort: 1,
                  orderPlatId: 852,
                  date: d,
                  queryTraceId: this.data.queryTraceId || ""
                }, p = b.getApiPara(p), p = JSON.parse(p.para), m = function(t, e) {
                  var n = t.data || {} || {},
                    l = n.success,
                    d = n.finished,
                    f = n.queryTraceId,
                    p = n.sleepTime,
                    m = n.directPlanList,
                    y = void 0 === m ? [] : m,
                    T = n.transferPlanList,
                    C = void 0 === T ? [] : T;
                  if (!l) {
                    g._iFlightRequest && clearTimeout(g._iFlightRequest);
                    var S = g.data,
                      v = S.flightData,
                      D = S.ffDataList;
                    return g.setData({
                      flightIsResult: !0,
                      flightData: v || [],
                      ffDataList: D || [],
                      isFFDataLoaded: !0,
                      isShowIflightTip: !1
                    }), void g.setData({
                      loadingForFlightTab: !1
                    })
                  }
                  y = y.map((function(t) {
                    return t.FromTime = t.fromTime, t.Price = t.price, t.From = t.fromDesc, t.To = t.toDesc, t.FlyTime = t.flyTimeDesc, t.ToTime = t.toTime, t.ToTime = t.toTime, t.CrossDayLabel = Number(t.crossDayLabel) < 1 ? "" : t.crossDayLabel, t.CompanyCode = t.airCompanyCode, t.Company = t.airCompanyName, t.CraftName = t.equipmentName ? t.equipmentName + (t.modelTypeDesc ? "(" + t.modelTypeDesc + ")" : "") : "", t.FlightNo = t.flightNo, t.Discount = t.discountName, t.isShare = t.share ? 1 : 0, t.isIFlight = !0, t && t.stopInfoList && t.stopInfoList.length && (t.Son = t.stopInfoList[0].cityName), t
                  }));
                  var w = [];
                  (C = C.map((function(t) {
                    var e = t.segmentList[0] || {},
                      a = t.segmentList[1] || {},
                      i = t.transferInfoList[0] || {},
                      r = {
                        tags: [],
                        isIFlight: !0,
                        fromTime: e.fromTime,
                        fromDateTime: e.fromDateTime,
                        toTime: a.toTime,
                        toDateTime: a.toDateTime,
                        totalTimeStr: t.totalRunTimeDesc,
                        crossDay: t.crossDays < 1 ? "" : t.crossDays,
                        transferCity: i.transferCityName,
                        fromStation: e.fromDesc,
                        departureAirportTerminal: "",
                        waitTimeStr: i.intervalTimeDesc,
                        toStation: a.toDesc,
                        transferType: "FF",
                        sameTrainPlan: !1,
                        nearStationPlan: !1,
                        canBookNightTicket: !1,
                        totalPrice: t.totalPrice,
                        firstCompanyCode: e.airCompanyCode,
                        firstCompanyCodeAll: e.airCompanyCode,
                        firstAirlineName: e.airCompanyName,
                        firstAirlineNameAll: e.airCompanyName,
                        secondAirlineName: a.airCompanyName,
                        secondCompanyCodeAll: a.airCompanyCode,
                        secondAirlineNameAll: a.airCompanyName,
                        secondCompanyCode: a.airCompanyCode,
                        number: [e.trafficNo, a.trafficNo].join(",")
                      };
                    return Object.assign({}, t, r)
                  }))) && C.length && (w = [{
                    plans: C
                  }]);
                  var k = C.map((function(t) {
                      return t.totalPrice
                    })),
                    x = y.map((function(t) {
                      return t.price
                    })),
                    I = Math.min.apply(Math, r(x).concat(r(k)));
                  p = Number(p), g.setData({
                    flightData: y || [],
                    ffDataList: w || [],
                    flyMiniPrice: I,
                    queryTraceId: f
                  }, (function() {
                    var t = g.data,
                      e = t.flightData,
                      r = t.ffDataList;
                    if ((e.length || r.length || d) && g.setData({
                        loadingForFlightTab: !1
                      }), (e.length || r.length) && b.hideLoading(), !d && f && (g._iFlightRequest = setTimeout((function() {
                        g.getIflightDataList(a, i)
                      }), p)), d) {
                      if (e.length || r.length) {
                        var n = [];
                        e.length && n.push(1), e.length && n.push(2), b.pushEvent("wx-internationalflighttab-show", {
                          fromcity: c,
                          tocity: h,
                          startdate: u,
                          fromid: s,
                          toid: o,
                          lowprice: I,
                          Flighttype: n
                        })
                      }
                      b.hideLoading(), g.setData({
                        flightIsResult: !0,
                        flyMiniPrice: I,
                        showRoundTripPH: !1,
                        isFFDataLoaded: !0,
                        isShowIflightTip: 0 == g.data.flightData.length
                      });
                      var l = g.flightFilter;
                      l || (l = g.selectComponent("#flightFilter"), g.flightFilter = l), l && l.init(g.data.flightData || [], g.data.nearFlightList || [], g.data.ffDataList || [])
                    }
                  }))
                }, this.lastFlight2TabReq = l.default.uuid(), P.intelligenSearch(p, f, "flightTab", {
                  dataSign: this.lastFlight2TabReq
                }).then((function(t) {
                  var e = (t || {}).dataSign || "";
                  e && e !== g.lastFlight2TabReq || m(t, 0)
                })).catch((function() {
                  var t = g.flightFilter;
                  t || (t = g.selectComponent("#flightFilter"), g.flightFilter = t), t && t.init(g.data.flightData || [], g.data.nearFlightList || [], g.data.ffDataList || [])
                }));
              case 9:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t, a) {
          return e.apply(this, arguments)
        }
      }(), S.setCalendarMode = function(t) {
        "object" == (void 0 === t ? "undefined" : s(t)) && (t = t.detail), this.setData({
          calendarMode: t
        })
      }, S.clearTrainQuickObserver = function() {
        this.trainQuickObserver && this.trainQuickObserver.disconnect()
      }, S.clearBusQuickObserver = function() {
        this.BusQuickObserver && this.BusQuickObserver.disconnect()
      }, S.clearNearFlightTabObserver = function() {
        this.nearFlightTabObserver && this.nearFlightTabObserver.disconnect(), this.nearFlightTabObserver = void 0, this.setData({
          showTabFromHXFlight: !1
        })
      }, S.setTrainQuickObserver = function() {
        var t = this;
        if (this.data.trainQuickFilterList.length && !this.trainQuickObserver) try {
          var e = this.data.listUIAB ? "#bfcBox" : "#innerList",
            a = this.data.listUIAB ? 0 : 1;
          this.trainQuickObserver = this.createIntersectionObserver(), this.trainQuickObserver && this.trainQuickObserver.relativeTo("#czw", {
            bottom: a
          }).observe(e, (function(e) {
            var a = (e || {}).intersectionRatio || 0;
            t.setData({
              quickScrollLeft: t._quickScrollLeft || 0,
              showTrainQuick: a > 0
            })
          }))
        } catch (t) {}
      }, S.setNearFlightTabObserver = function() {
        var t = this;
        if (!this.nearFlightTabObserver) try {
          this.nearFlightTabObserver = this.createIntersectionObserver(), this.nearFlightTabObserver && this.nearFlightTabObserver.relativeTo("#czw", {
            bottom: 1
          }).observe("#flightListForTab >>> #nearCityList", (function(e) {
            var a = (e || {}).intersectionRatio || 0;
            t.setData({
              showTabFromHXFlight: a > 0
            }, (function() {
              var e = t.selectComponent("#flightListTab");
              t._todoScrollFormHXing || e && t.tabNearIndex && e.setTabIndex(t.tabNearIndex)
            }))
          }))
        } catch (t) {
          console.log(t)
        }
      }, S.setBusQuickObserver = function() {
        var t = this;
        if (!this.BusQuickObserver) try {
          this.BusQuickObserver = this.createIntersectionObserver(), this.BusQuickObserver && this.BusQuickObserver.relativeTo("#czw", {
            bottom: 1
          }).observe("#busItemList", (function(e) {
            var a = (e || {}).intersectionRatio || 0;
            t.setData({
              quickBusScrollLeft: t._quickBusScrollLeft || 0,
              showBusQuick: a > 0
            })
          }))
        } catch (t) {}
      }, S.showHxPopEvent = function(t) {
        var e = t.detail;
        if ("sameTrainTips" == e.type) return this.showSameTrainTipPop();
        if ("customerCities" == e.type) {
          var a = this.selectComponent("#hxCustomerCities");
          a && a.show(e)
        }
      }, S.clearObserver = function() {
        this.scrollBoxObserver && this.scrollBoxObserver.disconnect(), this.scrollFBoxObserver && this.scrollFBoxObserver.disconnect(), this.comInnerObserver && this.comInnerObserver.disconnect()
      }, S.showTFFFDeductInfo = function(t) {
        var e = this,
          a = ((t.detail || {}).extInfo || {}).tfDeductPrice;
        a && a.deductRemark && (this.tfDeductInfo = this.selectComponent("#tfDeductInfo-pop"), this.setData({
          fxDeductPopInfo: a
        }, (function() {
          e.tfDeductInfo.setConfig({
            title: "规则说明",
            zIndex: 108,
            buttons: [{
              txt: "知道了"
            }]
          }).show()
        })))
      }, S.showFFNewDeductInfo = function(t) {
        this.hxFFPriceDiscountPop = this.selectComponent("#hxFFPriceDiscountPop"), this.hxFFPriceDiscountPop && this.hxFFPriceDiscountPop.init(t)
      }, S.forwardFFTo = function(t) {
        if (t.detail && "train" == t.detail.from) {
          if (this.crossRecMix = this.selectComponent("#crossRecMix"), this.crossRecMix) {
            var e = t && t.detail.item || {};
            this.crossRecMix.goToFlight({
              currentTarget: {
                dataset: {
                  item: e
                }
              }
            })
          }
        } else this.flightListForTab = this.selectComponent("#flightListForTab"), this.flightListForTab && this.flightListForTab.ffItemforwardTo(t)
      }, S.setScrollObserver = function(t) {
        var e = this;
        if (t.detail.tabIndex == this.data.tabIndex && (this.clearObserver(), -1 != [1, 5].indexOf(this.data.tabIndex))) {
          var a = {
              1: "#transferList",
              11: "#transferList >>> .hh-near-city",
              5: "#tab-transfer-list"
            },
            i = t.detail.component,
            r = i.data.hhfiltertopHeight,
            n = 5 == this.data.tabIndex ? 0 : 1;
          a[1] = "#transferList >>> .transferListWrap", a[5] = "#tab-transfer-list >>> .transferListWrap", n += r || 0;
          var s = a[this.data.tabIndex],
            o = t.detail.innerSelector;
          this.transShowNear = !t.detail.resetTransShowNear && this.transShowNear;
          var c = this.selectComponent("#copyFastScreen");
          c && i && ([1, 5].indexOf(this.data.tabIndex) > -1 && c.setData({
            showNear: 1 == this.data.tabIndex && this.transShowNear || !1
          }), this.scrollBoxObserver = this.createIntersectionObserver(), this.scrollBoxObserver.relativeTo("#czw", {
            bottom: n
          }).observe(s, (function(t) {
            c.setTmpHideStatus(!1), t.intersectionRatio > 0 ? ([1, 5].indexOf(e.data.tabIndex) > -1 && c.setData({
              onlyThreeSegPlan: i.data.onlyThreeSegPlan,
              hasOnlyNear: i.data.hasOnlyNear,
              filterList: i.data.filterList
            }), 1 == e.data.tabIndex ? e.setData({
              showHxFs: !0
            }) : e.setData({
              showHxFs: !0,
              showHxFilter: !0
            })) : 1 == e.data.tabIndex ? e.setData({
              showHxFs: !1
            }) : e.setData({
              showHxFs: !1,
              showHxFilter: !1
            })
          })), 1 == this.data.tabIndex && (this.scrollFBoxObserver = this.createIntersectionObserver(), this.scrollFBoxObserver.relativeTo("#czw", {
            bottom: 1
          }).observe("#transferList", (function(t) {
            t.intersectionRatio > 0 ? e.setData({
              showHxFilter: !0
            }) : e.setData({
              showHxFilter: !1
            })
          }))), o && (this.comInnerObserver = this.createIntersectionObserver(), this.comInnerObserver.relativeTo("#czw", {
            bottom: 48
          }).observe(s + o, (function(t) {
            t.boundingClientRect.top >= t.relativeRect.bottom ? (c.setData({
              showNear: !1
            }), 1 == e.data.tabIndex && (e.transShowNear = !1)) : (c.setData({
              showNear: !0
            }), 1 == e.data.tabIndex && (e.transShowNear = !0))
          }))))
        }
      }, S.doHxFastFilter = function(t) {
        var e = this.selectComponent(5 == this.data.tabIndex ? "#tab-transfer-list" : "#transfer-list");
        e && e.doFastFilter(t)
      }, S.getRransferRec = function() {
        var t = this.selectComponent(5 == this.data.tabIndex ? "#tab-transfer-list" : "#transfer-list");
        return t && (this.copyConfirmOptsNew = function(e) {
          t.confirmOptsNew(e)
        }, this.copyFilterBarMD = function(e) {
          t.filterBarMD(e)
        }), t
      }, S.resetFilterInfo = function() {
        this.recordFromHide && (y.initFilterInfo = this.lastInitFilterInfo || {}, y.hxListFilter = this.lastHxFilterInfo || {}, this.lastInitFilterInfo = null, this.lastHxFilterInfo = null)
      }, S.recordFilterInfo = function(t) {
        y.initFilterInfo && (this.lastInitFilterInfo = JSON.parse(JSON.stringify(y.initFilterInfo || {})), this.lastHxFilterInfo = JSON.parse(JSON.stringify(y.hxListFilter || {})), this.recordFromHide = t || !1)
      }, S.copyFilterInit = function(t) {
        this.getRransferRec();
        var e = this.selectComponent("#copyNewFilter");
        if (e) {
          var a = t.detail;
          if (!y.initFilterInfo || "{}" == JSON.stringify(y.initFilterInfo)) return;
          1 == this.data.tabIndex && "refresh" == a && (a = this.lastInitFilterInfo || {}, y.initFilterInfo = a, y.hxListFilter = this.lastHxFilterInfo || {}, this.lastInitFilterInfo = null, this.lastHxFilterInfo = null), e.init(a || {})
        }
      }, S.onScrollLower = function() {
        return [3, 7].includes(this.data.tabIndex) ? void this.selectComponent("#busList").onReachBottom() : void([2, 6].includes(this.data.tabIndex) || 1 == this.data.tabIndex && this.lower())
      }, S.goToSutNotice = function() {
        var t = "cclb-xuesheng-click",
          e = "",
          a = "https://wx.17u.cn/hcpzt/vitamin/instructions/tc?type=xs";
        if (this.data.hasStuGrabTrain) a = this.tWeb.utilsPrefix + "stuReservation", t = "12306AppointmentTipsList-click", e = {
          scene: "student"
        };
        else if (this.data.hasWorkGrabTrain) a = "https://wx.17u.cn/hcpzt/studentQualifications?type=worker", t = "12306AppointmentTipsList-click", e = {
          scene: "worker"
        };
        else if (this.data.hasPreFillTrain) return;
        b.pushEvent(t, e), wx.navigateTo({
          url: "/page/home/webview/webview?needwrap=1&src=" + encodeURIComponent(a)
        })
      }, S.viewPlane = function(t) {
        this.data.tabsInfo && this.data.tabsInfo.TabInfo && this.data.tabsInfo.TabInfo.length > 0 && this.data.tabsInfo.TabInfo.some((function(t) {
          return 2 === t.Type
        })) && this.switchTab(2)
      }, S.reselect = function() {
        this.setData({
          "changeConfirm.isShow": !1
        }), this.reselectCallBack && this.reselectCallBack()
      }, S.forceLogin12306 = function() {
        var t = {
          url: this.tApi.getUnionIdAbTest,
          params: {
            keyNames: "guaranteeSelfBuyGuide|deskbook2pay"
          },
          type: "GET"
        };
        this.$ajax(t).then((function(t) {
          y.globalData.train.grabForceLogin12306 = t && t.guaranteeSelfBuyGuide, y.globalData.train.payFirstSwitch = t && t.deskbook2pay
        })), y.globalData.train.getLinkerFailLoginOrRefresh = !0;
        var e = {
          url: this.tApi.getConfiguration,
          params: {
            key: "h1_force_login_config"
          }
        };
        this.$ajax(e).then((function(t) {
          y.globalData.train.h1h6ForceLogin = wx.tcUtil.get(t, "iTrainConfig.h1_force_login_config", !0)
        })), D.newUnionidAbFn("signOutGuideConfig", (function(t) {
          y.globalData.train.exit12306ToLogin = t
        }))
      }, S.bannerShowFinally = function(t) {
        var e = t.detail,
          a = e.type,
          r = e.val;
        this.setData(i({}, "fcAdSwiperBanner." + a + "BannerShowFinally", r))
      }, S.willShow = function(t) {
        var e = {},
          a = t.detail,
          i = a.type,
          r = a.val;
        i == _ && (e[_ + ".show"] = r), i == O && (e[O + ".bannerShow"] = r), i == B && (e[B + ".show"] = r, e[B + ".bannerShow"] = r), this.setData(e)
      }, S.adShown = function(t) {
        t.detail.type == _ && this.trainHotelAdShown(t)
      }, S.showAdDetail = function(t) {
        t.detail.type == _ && this.trainHotelShowAdDetail(t)
      }, S.trainHotelAdShown = function(t) {
        y.globalData.train.trainHotelActData = {
          crossCodes: t.detail.crossCodes
        }
      }, S.trainHotelShowAdDetail = function(t) {
        this.setData({
          "trainHotelAd.adDetail": {
            show: !0,
            titleUrl: t.detail.titleUrl,
            imageUrl: t.detail.imageUrl
          }
        })
      }, S.checkIsAutoLogin = function() {}, S.receiveData = function(t) {}, S.getTimeConfig = function() {
        var t = this,
          e = {
            url: this.tApi.getConfiguration,
            params: {
              key: "GrabLimitHour"
            }
          };
        this.$ajax(e).then((function(e) {
          t.setData({
            nearTime: wx.tcUtil.get(e, "iTrainConfig.GrabLimitHour", 0)
          })
        }))
      }, S.hxDownEvent = function() {
        var t = this;
        this.hxTranDataForList && this.hxTranDataForList.length && this.hxTranDataForList.map((function(e) {
          e.arrStation = e.arrStationCode, e.depStation = e.depStationCode, e.type = t.data.isStuFromIndex ? "0X00" : "ADULT", t.$ajax({
            url: t.tApi.trainSearch,
            params: e
          })
        }))
      }, S.setShareEventData = function(t, e) {
        var a = f.tEnum.OnlyShareFrom,
          i = f.tEnum.ShareType,
          r = f.tEnum.PageId,
          n = C.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
          s = C.format(new Date(this._endBookDate), "yyyy-MM-dd"),
          o = wx.tcDate(n).diff(s, "day"),
          c = this.data.tabsInfo || {},
          h = this.data.tabIndex,
          u = (c.TabInfo || []).find((function(t) {
            return t.Type === h
          }));
        t.onlyShareFrom = e.from == i.MENU ? a.SGD_SHARE : l.default.getVal(e, "target.dataset.sharetype", "") == i.CUTSCREEN ? a.JIEPING_SHARE : a.OTHER_SHARE, t.onlyShareKey = b.getOnlyShareKey(r.LIST, t.onlyShareFrom), b.pushEvent("lby_sgd_click", "^当前tab[" + (u || {}).tabName + "]^是否预约场景[" + (0 > o ? "否" : "是") + "]", "列表页三个点点击", "微信火车票")
      }, S.onShareAppMessage = function(t) {
        var e = this.data.urlOptions;
        this.setShareEventData(e, t);
        var a = T.formatOptions(e),
          i = "/page/home/index/index?shareUrl=" + encodeURIComponent("/page/mergeTrain/webapp/list/list?" + a);
        if ("menu" == t.from) return {
          title: "我正在用火车票机票预订火车票",
          desc: e.fromcity + " - " + e.tocity + "   " + e.date,
          path: i
        };
        var r = t.target.dataset;
        if (r.sharetype && "cutscreen" == r.sharetype) {
          b.pushEvent("checiliebiao-jiepingfenxiang-click");
          var n = r.link,
            s = r.image,
            o = r.title,
            c = C.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
            h = "【" + this.data.fromCity + "站 - " + this.data.toCity + "站，" + c.substr(5, 2) + "月" + c.substr(8) + "日出发】火车票车次查询";
          return {
            title: o || h,
            imageUrl: s || "",
            path: n || i
          }
        }
        return "button" == t.from && r.shareInfo ? r.shareInfo : void 0
      }, S.getCommonGetConfig = n(t().mark((function e() {
        var a, i, r, n, s, o, c, h, l, u, d, f, p, m, g, T, b, C, S, v, D, w, k, x, I, F, P, L, N;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = ["Appointment12306Switch", "HKGuideDeskSwitch", "HKDepartureTimeSwitch", "HKGuideNoPwdPaidSwitch", "HK12306GuideNoPwdPaidSwitch", "trainPagePaySuccessSwitch", "changlvRepeat", "listFilterNum", "TrainAndCarConfig", "trainListQuickFilterSwitch", "queryStationCodeSwitch", "trainPreFillSwitch", "trainListGrabTxt", "freeLightSpeedSwitch", "prefilledOrderSwitch", "collectMonitorBookSwitch", "grabPreRateConfig", "myFavoritesTrain", "listPresaleRecSwitch", "DisplayCouponAndMiles", "NightPreOrderSwitch"], i = ["香港", "香港西九龙"], r = this.options || {}, n = r.fromCityName ? decodeURIComponent(r.fromCityName) : "", s = r.toCityName ? decodeURIComponent(r.toCityName) : "", !y.globalData.train.isCareMode && (i.indexOf(n) > -1 || i.indexOf(s) > -1) && a.push("HKDepartureTime"), t.next = 8, this.apiPost(this.tApi.getConfiguration, {
                keys: a
              });
            case 8:
              o = t.sent, c = o && o.iTrainConfig || {}, h = c.Appointment12306Switch, l = c.HKGuideDeskSwitch, u = c.HKDepartureTimeSwitch, d = c.HKGuideNoPwdPaidSwitch, f = c.HK12306GuideNoPwdPaidSwitch, p = c.trainPagePaySuccessSwitch, m = c.changlvRepeat, g = c.HKDepartureTime, T = c.listFilterNum, b = c.TrainAndCarConfig, C = c.trainListQuickFilterSwitch, S = c.queryStationCodeSwitch, v = c.trainPreFillSwitch, D = c.trainListGrabTxt, w = c.freeLightSpeedSwitch, k = c.prefilledOrderSwitch, x = c.collectMonitorBookSwitch, I = c.grabPreRateConfig, F = c.myFavoritesTrain, P = c.listPresaleRecSwitch, L = c.DisplayCouponAndMiles, N = c.NightPreOrderSwitch, Object.assign(y.globalData.train, {
                Appointment12306Switch: h,
                HKGuideDeskSwitch: l,
                HKDepartureTimeSwitch: u,
                HKGuideNoPwdPaidSwitch: d,
                HK12306GuideNoPwdPaidSwitch: f,
                trainPagePaySuccessSwitch: p,
                changlvRepeat: m,
                HKDepartureTime: g,
                trainListGrabTxt: D,
                collectMonitorBook: x || !1,
                freeLightSpeed: w,
                trainyutian: k,
                grabPreRateConfig: I,
                listCollectSwitch: !y.globalData.train.isCareMode && F,
                DisplayCouponAndMiles: !!L,
                NightPreOrderSwitch: !!N
              }), this.trainPreFillSwitch = v, this.showAppointment = h, this.trainQuickNum = T || 0, this.trainAndCarConfig = b, this.listQuickFilter = !!C, this.queryStationCodeSwitch = S, this.listPresaleRecSwitch = !!P;
            case 18:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.getKpMoreConfig = n(t().mark((function e() {
        var a, i, r, n, s, o, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, this.apiPost(this.tApi.getConfiguration, {
                keys: ["GuideMultiPersonPurchaseConfig"]
              });
            case 2:
              (a = t.sent) && a.iTrainConfig && (i = a.iTrainConfig.GuideMultiPersonPurchaseConfig, r = !!i, s = (n = i || {}).newPopNum, o = n.newCheckedLimitNum, c = {
                open: r,
                num: r ? s : 5,
                maxNum: r ? o : 5
              }, this.trainStore.setStore("kpMoreConfig", c));
            case 4:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.onCrossFlightShow = function(t) {
        this.setData({
          isShowCrossPlan: t.detail.isShowCrossPlan
        })
      }, S.setPreBookEntery = n(t().mark((function e() {
        var a, i, r, n, s, o, c, h, l, u, d, f;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!y.globalData.train.noGrab) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              if (!(y.globalData.train.trainyutian && this._endBookDate && this.hasPreGrabTrain)) {
                t.next = 29;
                break
              }
              return t.next = 5, this.apiPost(this.tApi.getConfiguration, {
                key: "trainPreBookConfig"
              });
            case 5:
              if (t.t0 = t.sent, t.t0) {
                t.next = 8;
                break
              }
              t.t0 = {};
            case 8:
              if (a = t.t0, i = a.iTrainConfig, r = b.shortObj(i, "trainPreBookConfig.dayRange"), n = C.format(this.data.queryDate, "yyyy-MM-dd"), s = wx.tcDate(n), o = wx.tcDate(C.format(this._endBookDate, "yyyy-MM-dd")), c = s.diff(o, "day"), !(r && c >= r[0] && c <= r[1])) {
                t.next = 29;
                break
              }
              if (h = null, l = this.listParams, u = l.depStation, d = l.arrStation, !u || !d) {
                t.next = 28;
                break
              }
              return this.preOrderTask = this.queryPrefillOrderList(u, d, n), t.next = 23, this.preOrderTask;
            case 23:
              if (t.t1 = t.sent, t.t1) {
                t.next = 26;
                break
              }
              t.t1 = {};
            case 26:
              (f = t.t1).prefillOrderInfos && (h = f.prefillOrderInfos[0]);
            case 28:
              this.setData({
                showPreBook: !0,
                preOrder: h
              });
            case 29:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.preBookRecBanner = function() {
        var t = !1,
          e = this.data || {},
          a = e.hasStuGrabTrain,
          i = e.hasWorkGrabTrain,
          r = e.hasPreFillTrain;
        if (!(a || i || r) && this.listPresaleRecSwitch && this.data.list.length) {
          var n = wx.tcDate(C.format(this.data.queryDate, "yyyy-MM-dd")),
            s = wx.tcDate(C.format(this._endBookDate, "yyyy-MM-dd"));
          t = n.diff(s, "day") > 0
        }
        t != this.data.showPreRecBanner && (this.setData({
          showPreRecBanner: t
        }), t && b.pushEvent("listPresaleRec-show"))
      }, S.queryPrefillOrderList = function(e, a, i) {
        var r, s = this;
        return this.cancelablePromise((r = n(t().mark((function r(n) {
          var o;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return t.next = 2, s.apiPost(s.tApi.queryPrefillOrderList, {
                  departCode: e,
                  arriveCode: a,
                  departDate: i
                });
              case 2:
                o = t.sent, n(o);
              case 4:
              case "end":
                return t.stop()
            }
          }), r, s)
        }))), function(t) {
          return r.apply(this, arguments)
        }))
      }, S.getPageObserver = function(t) {
        var e = (t.detail || {}).fn,
          a = this.createIntersectionObserver();
        a && e && e(a)
      }, S.showPreBookTip = function(t) {
        b.pushEvent("prefilledEntrance-notice");
        var e = this.selectComponent("#preBookiPop");
        e && e.setConfig({
          showTouchBar: !1,
          title: "预填秒杀功能说明"
        }).show()
      }, S.goPreBookList = function() {
        b.pushEvent("prefilledEntrance-click");
        var t = w.getNormalList(this._pageId);
        this.trainStore.setStore("tPreBookTrainList", t);
        wx.navigateTo({
          url: "/page/mergeTrain/subtrain/skyline/preBookTrainList/preBookTrainList"
        })
      }, S.getNewStyleAB = function() {
        var t = 1 >= (getCurrentPages() || []).length,
          e = this.data.navbar;
        if (y.globalData.train.isCareMode) {
          var a = {
            image: "/image/Back.white.svg",
            background: "#06C584",
            size: "width: 10px; height: 18px;",
            color: "#FFFFFF",
            iconChange: "https://file.40017.cn/trainwechat/product/miniapp/icon-change-white.png"
          };
          t && (a.image = "https://file.40017.cn/trainwechat/product/miniapp/common/home-black.png", a.size = "width:60rpx; height:60rpx; margin: 0 20rpx;", b.pushEvent("listgobackhome-show")), Object.assign(e, a), this.data.navbar = e, this.data.isNewUI = !1, this.data.listUIAB = !1
        } else t && (Object.assign(e, {
          image: "https://file.40017.cn/trainwechat/product/miniapp/common/home-white.png",
          size: "width:60rpx; height:60rpx; margin: 0 20rpx;"
        }), this.data.navbar = e, b.pushEvent("listgobackhome-show"))
      }, S.getConfigurationAB = n(t().mark((function e() {
        var a, i, r, n, s, o, c, h, l, d, f, p, m, g, T, C, S, v, D, w, k;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = ["noGrab", "NewVerBookSecond", "ShowTrainPointFilter", "B15bannerNew", "lby_ypzd_kuaishai", "qiangpiaohegui", "listGuanggao", "cartV1", "WXolderseat"], i = this.options || {}, r = [i.fromcity, i.tocity], this.isHkTrain = r.some((function(t) {
                return t && t.indexOf("香港") > -1
              })), y.globalData.train.isCareMode || (i.h != u.HModes.h9 && a.push("trainh1_h9"), a.push("prebookSuccessRate"), 1 == i.stu && a.push("wxstudentV2")), 1 == i.checkin && a.push("huocheXqiandao"), t.next = 8, this.apiPost(this.tApi.configuration, {
                keys: a,
                raw: !0
              });
            case 8:
              if (t.t0 = t.sent, t.t0) {
                t.next = 11;
                break
              }
              t.t0 = {};
            case 11:
              n = t.t0, s = n.iTrainSwitch, o = s || {}, h = (c = s || {}).noGrab, l = c.NewVerBookSecond, d = c.prebookSuccessRate, f = c.trainh1_h9, p = c.ShowTrainPointFilter, m = c.B15bannerNew, g = c.lby_ypzd_kuaishai, T = c.qiangpiaohegui, C = c.wxstudentV2, S = c.huocheXqiandao, v = c.listGuanggao, D = c.cartV1, "A" == f && (this.options.h = u.HModes.h9), this.isOlderSeatAB = "A" == o.WXolderseat, this.partQuickFilter = g || "Z", w = "", this.data.listUIAB && (w = D || ""), k = "A" == C, this.setData({
                noGrab: "A" == h,
                showTrainPointFilter: "A" == p,
                B1bannerab: m || "Z",
                grabFitRule: ["B", "C", "D", "E", "F"].includes(T),
                wxstudentV2: k,
                huocheXqiandao: S,
                listGuanggao: "A" == v
              }), this._shopCartAB = w, "train_useCar" != this.options.storageArgKey && (this.data.navbar.isCustom = !0, b.pushEvent("OD_switching_show")), Object.assign(y.globalData.train, {
                noGrab: "A" == h,
                NewVerBookSecond: l,
                prebookSuccessGroup: d || "",
                grabFitRule: this.data.grabFitRule,
                isOlderSeatAB: this.isOlderSeatAB,
                wxstudentV2: k
              }), this.isFitRateGroup = ["A", "C"].includes(d);
            case 26:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.applyAbWithSwitches = function() {
        y.globalData.train.listCollectSwitch || (this._shopCartAB = "");
        var t = ["A", "B", "C"].includes(this._shopCartAB);
        y.globalData.train.showShopCart = t, y.globalData.train.shopCartAB = this._shopCartAB, t && (this.setData({
          showShopCart: t
        }), y.globalData.train.collectMonitorBook = !1), this.data.noGrab && (y.globalData.train.collectMonitorBook = !1)
      }, S.queryUserTags = n(t().mark((function e() {
        var a, i, r, n;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (y.globalData.train.showSeatsDiscount = !1, y.globalData.train.stuDiscountInfo = {}, !y.globalData.train.isCareMode) {
                t.next = 4;
                break
              }
              return t.abrupt("return");
            case 4:
              return a = ["TRAIN_user_tag_ticketPriceDiscount", "TRAIN_discounted_ticket_filter"], t.next = 7, this.apiPost(this.tApi.queryUserTags, {
                scenes: a,
                timeout: 200
              });
            case 7:
              if (t.t0 = t.sent, t.t0) {
                t.next = 10;
                break
              }
              t.t0 = {};
            case 10:
              i = t.t0, r = {}, a.map((function(t) {
                var e = i[t] || {};
                r[t] = {
                  hasUserTags: (e.userTags || []).length > 0,
                  abNo: b.shortObj(e, "properties.OUT_AB_RECORD.0", "")
                }
              })), y.globalData.train.showSeatsDiscount = r.TRAIN_user_tag_ticketPriceDiscount.hasUserTags, y.globalData.train.isStuFromIndex || (n = r.TRAIN_discounted_ticket_filter, y.globalData.train.showSeatsDiscount = n.hasUserTags && ["A", "B"].includes(n.abNo) || y.globalData.train.showSeatsDiscount, y.globalData.train.stuDiscountInfo = {
                quickFilterShow: n.hasUserTags && "A" == n.abNo
              });
            case 15:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.onCrossCarData = function() {
        var e = n(t().mark((function e(a) {
          var i;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                i = a.detail || [], this.setData({
                  bannerCarData: i
                });
              case 2:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.onCrossMixSFC = function(t) {
        var e = t.detail || !1;
        this.setData({
          blockMixSFC: e
        })
      }, S.onCrossCarClick = function(t) {
        var e = b.shortObj(t, "currentTarget.dataset.link", ""),
          a = b.shortObj(t, "currentTarget.dataset.event", "");
        b.pushEvent("wx-lbykcx-click", a), e && wx.navigateTo({
          url: e
        })
      }, S.showBusNotice = function() {
        var t = this.selectComponent("#busNoticePop");
        t && t.setConfig({
          title: "什么是中转车",
          showTouchBar: !1,
          zIndex: 110
        }).show()
      }, S.resolveRender = function() {
        this.awaitRenderResolve && this.awaitRenderResolve(), this.awaitRenderResolve = ""
      }, S.awaitRender = function() {
        var t = this;
        return this.data.hasRenderList ? Promise.resolve() : this.awaitRenderPromise ? this.awaitRenderPromise : void(this.awaitRenderPromise = new Promise((function(e) {
          t.awaitRenderResolve = e
        })))
      }, S.pageReLoad = function(t) {
        this.originalOptions = JSON.stringify(t), y.globalData.train._listRenderTime = 0, y.globalData.train.trainHotelActData = null, this.options = t, g.default.init("preloadList"), this._hasInitQueue = !1, this.initPageList(t, "reload")
      }, S.getReturnStrategy = function() {
        var t = {
          url: this.tApi.returnStrategy,
          params: {}
        };
        this.$ajax(t).then((function(t) {
          t && (y.globalData.train._userFlag = t.flag, y.globalData.train._userSeat = t.seat)
        }))
      }, S.getIsSearchAuth = n(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!(wx && wx.tcCommon && wx.tcCommon.getPrivacyAuthorization)) {
                t.next = 9;
                break
              }
              return t.next = 3, wx.tcCommon.getPrivacyAuthorization(1);
            case 3:
              if (t.t1 = t.sent, t.t1) {
                t.next = 6;
                break
              }
              t.t1 = {};
            case 6:
              t.t0 = t.t1.agree, t.next = 10;
              break;
            case 9:
              t.t0 = !0;
            case 10:
              y.globalData.train.isSearchAuth = t.t0;
            case 11:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.getLoveCareAb = n(t().mark((function e() {
        var a, i;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = {
                keyNames: "loveCareMode"
              }, t.next = 3, this.apiGet(this.tApi.getUnionIdAbTest, a);
            case 3:
              i = t.sent, y.globalData.train.isCareMode = i && i.loveCareMode && !!y.globalData.isCareMode;
            case 5:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.showAdSharePop = function(t) {
        this.setData({
          "trainHotelAd.adDetail.show": !1,
          "trainHotelAd.adDetail.imageUrl": t.detail.imageUrl,
          "trainHotelAd.adDetail.showSharePop": !0,
          "trainHotelAd.adDetail.shareInfo": t.detail.shareInfo
        })
      }, S.adShareTapped = function(t) {
        this.setData({
          "trainHotelAd.adDetail.shareTapped": !0
        })
      }, S.onScreenShot = n(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, this.awaitRender();
            case 2:
              wx.tcUtil.onUserCaptureScreen(this.captureScreenCb);
            case 3:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.captureScreenCb = n(t().mark((function e() {
        var a, i, r, n, s, o, c, h, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!this.hideCutScreen || !this.data.showCommuteMilePop) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              return t.next = 4, this.initCouponShare();
            case 4:
              if (!t.sent) {
                t.next = 7;
                break
              }
              return t.abrupt("return");
            case 7:
              return a = "B", t.next = 10, this.$ajax({
                url: this.tApi.getConfiguration,
                params: {
                  key: "trainListScreenShortConfig"
                }
              });
            case 10:
              return i = t.sent, r = wx.tcUtil.get(i, "iTrainConfig.trainListScreenShortConfig", {}) || {}, n = r[a] || {
                image: "https://file.40017.cn/huochepiao/tinyAuto/1j32wywod.tiny01.png",
                title: "你选哪趟？我跟着一起订!"
              }, (s = this.selectComponent("#screenShotAlert")) && (o = this.data.tabsInfo || {}, c = o.TabInfo || [], h = this.data.tabIndex, l = c.find((function(t) {
                return t.Type == h
              })) || {}, s.show({
                list: [],
                options: this.options,
                queryDate: this.data.queryDate,
                shareConfig: n,
                tabName: l.tabName || ""
              })), t.abrupt("return");
            case 16:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.initCouponShare = n(t().mark((function e() {
        var a, i, r, n, s, o, c, h, l, u;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (1 != this.data.tabIndex || !this.data.list.length) {
                t.next = 36;
                break
              }
              return a = this.options, i = a.fromStationCode, r = a.toStationCode, n = this.data.activeInfo, t.next = 5, this.apiPost(this.tApi.checkActivityEligibility, {
                pageId: "S_BOOK_1",
                arrStationCode: r,
                depStationCode: i,
                depDate: C.format(new Date(this.data.queryDate), "yyyy-MM-dd")
              });
            case 5:
              if ((s = t.sent) && s.isEligible) {
                t.next = 8;
                break
              }
              return t.abrupt("return");
            case 8:
              return n.minTicketPrice = s.minTicketPrice, n.price = s.price, t.next = 12, this.apiPost(this.tApi.configuration, {
                keys: ["couponShare"],
                raw: !0
              });
            case 12:
              if (t.t0 = t.sent, t.t0) {
                t.next = 15;
                break
              }
              t.t0 = {};
            case 15:
              if (o = t.t0, c = o.iTrainSwitch, h = (c || {}).couponShare, ["A", "B", "C"].includes(h)) {
                t.next = 21;
                break
              }
              return t.abrupt("return");
            case 21:
              return t.next = 23, this.apiPost(this.tApi.getCouponShare, {
                actId: H,
                shareId: "",
                groupName: "group_" + h.toLowerCase()
              });
            case 23:
              if (l = t.sent) {
                t.next = 26;
                break
              }
              return t.abrupt("return");
            case 26:
              if (!(l.reduceCost > 0 && l.leastCost > 0)) {
                t.next = 36;
                break
              }
              if (n.reduceCost = l.reduceCost, n.leastCost = l.leastCost, n.groupName = h, n.actId = H, n.shareId = l.shareId, !(u = this.selectComponent("#screenShotAlertCoupon"))) {
                t.next = 36;
                break
              }
              return u.show(n), t.abrupt("return", !0);
            case 36:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), S.showCouponBtn = function() {
        var t = this.selectComponent("#couponBtnModel");
        t && t.show()
      }, S.couponBtnScrolling = function() {
        var t = this;
        this.couponBtnModel || (this.couponBtnModel = this.selectComponent("#couponBtnModel")), this.couponBtnModel && (clearTimeout(this.scrollingCouponTimer), this.scrollingCouponTimer = null, this.couponBtnModel.setScrollingState(!0), this.scrollingCouponTimer = setTimeout((function() {
          t.couponBtnModel.setScrollingState(!1)
        }), 2e3))
      }, S.shopCartScrolling = function() {
        this._shopCartComp && this._shopCartComp.onScroll()
      }, S.showCarUserPop = function(t) {
        var e = t.detail,
          a = e.mainTitle,
          i = e.productDes,
          r = e.titleText,
          n = this.selectComponent("#hxUseCarPop");
        this.setData({
          useCarText: i,
          subUseCarText: r
        }), n && n.setConfig({
          title: a || "详情",
          showTouchBar: !1,
          zIndex: 110,
          buttons: [{
            color: "#fff",
            bgColor: "#00C777",
            txt: "知道了"
          }]
        }).show()
      }, S.setScrollTopFormHX = function() {
        var e = n(t().mark((function e(a) {
          var i, r, s = this;
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (i = a.detail || {}, r = i.viewId, i.tabSort, !this._todoScrollFormHXing) {
                  e.next = 3;
                  break
                }
                return e.abrupt("return");
              case 3:
                r && (this._todoScrollFormHXing = !0, this.setData({
                  scrollIntoView: "#flightListForTab >>> #" + r
                }, (function() {
                  setTimeout(n(t().mark((function e() {
                    var a, i, n;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          return t.next = 2, s.getScrollTop();
                        case 2:
                          a = t.sent, i = "", n = 1, "nearDayDirect" === r ? n = -16 : "near-flight-tabs_line" === r && (n = -46), i = a + n, s.isNeedScroll || (i = a), s.setData({
                            scrollTop: i
                          }), s._todoScrollFormHXing = !1;
                        case 10:
                        case "end":
                          return t.stop()
                      }
                    }), e, s)
                  }))), 100)
                })));
              case 4:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.setFlightTabFromHX = function(t) {
        var e = this.selectComponent("#flightListTab"),
          a = t.detail || {};
        e && (a.tabSort ? (this.tabSort = a.tabSort, e.updateData(a)) : ("click" === a.type || "click" === a.type) && e.setTabIndex(a.tabNearIndex))
      }, S.scrollToNearFromHX = function(t) {
        var e = this.selectComponent("#flightListForTab");
        e && e.scrollToNear(t || {})
      }, S.cancelablePost = function(e, a) {
        var i = this;
        return this.cancelablePromise(function() {
          var r = n(t().mark((function r(n) {
            var s;
            return t().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  return t.next = 2, i.apiPost(e, a);
                case 2:
                  s = t.sent, n(s);
                case 4:
                case "end":
                  return t.stop()
              }
            }), r, i)
          })));
          return function(t) {
            return r.apply(this, arguments)
          }
        }())
      }, S.getMarketingList = function() {
        var e = n(t().mark((function e(a) {
          var i, r, n, s, o, c, h, l, u, d, f, p, m;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return t.prev = 0, t.next = 3, this.getMarketingConfig();
              case 3:
                if (i = t.sent, r = i.marketingConfig, y.globalData.train.marketingConfig = r, this.hasTrainTickets) {
                  t.next = 8;
                  break
                }
                return t.abrupt("return");
              case 8:
                if (!this.data.isStuFromIndex) {
                  t.next = 10;
                  break
                }
                return t.abrupt("return");
              case 10:
                if ("onShow" == a && (w.cleanMarketingData(this._pageId), w.cleanTmpData(this.getTmpKey("cashBack")), this.setData({
                    hasGetMarketingData: !1
                  })), n = this.listParams, s = n.date, o = n.depStation, c = n.arrStation, o && c) {
                  t.next = 14;
                  break
                }
                return t.abrupt("return");
              case 14:
                return this.reqMarketingListTask && this.reqMarketingListTask._abort(), h = [], r && h.push(q), this.reqMarketingListTask = this.cancelablePost(this.tApi.trainListMarket, {
                  depDate: s,
                  arrStation: c,
                  depStation: o,
                  type: "0X00",
                  marketCustomizedScenes: h,
                  stuPriceFlag: this.data.isStuFromIndex,
                  traceId: this.trainStore.getStore("tTraceId")
                }), t.next = 20, this.reqMarketingListTask;
              case 20:
                l = t.sent, u = l.discountInfo, d = l.cashBackInfo, f = !(!u && !d), w.setMarketingData(this._pageId, u), w.setTmpData(this.getTmpKey("cashBack"), d), this.setData({
                  hasGetMarketingData: f
                }), f && r && (p = Object.keys(u || {}).length, m = {
                  from: this.data.fromCity,
                  to: this.data.toCity,
                  formdatetype: this.options.BeginType || 0,
                  todatetype: this.options.ArrType || 0,
                  type: a,
                  trainsNum: this.data.listCacheLength,
                  line: this.data.fromCity + "-" + this.data.toCity,
                  date: s,
                  totalNum: p,
                  lichengNum: l.discountMileageNum,
                  youhuiNum: l.discountCouponNum,
                  lichengActivityNum: l.discountVipMileageNum,
                  isshengqianNum: d ? this.data.listCacheLength : 0
                }, b.pushEvent("lby-lichengTag-show", m)), t.next = 33;
                break;
              case 30:
                t.prev = 30, t.t0 = t.catch(0), this.setData({
                  hasGetMarketingData: !1
                });
              case 33:
              case "end":
                return t.stop()
            }
          }), e, this, [
            [0, 30]
          ])
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.showMarketingPop = function(t) {
        var e = this.selectComponent("#marketingPop");
        e && e.show(t.detail)
      }, S.setTransFilters = function(t) {
        this.setData({
          length_transfers_nonearStationPlan: t.detail
        })
      }, S.setNoTransferRec = function() {
        this.setData({
          length_transfers_nonearStationPlan: 0
        })
      }, S.clearHxTransferCache = function() {
        var t = P.localStore.get("transfer_data_request_key");
        t && (P.localStore.remove("transfer_data_" + t), P.localStore.remove("transfer_data_request_key"))
      }, S.checkStatusToggle = function() {
        this.checkStatusToggleWithVote(!1)
      }, S.getShareMaxLength = function(t) {
        var e = t.detail || 10;
        this.setData({
          shareMaxLength: e
        })
      }, S.itemCheckedFlagChange = function(t) {
        var e = t.detail || {},
          a = e.checkedFlag,
          i = e.trainId,
          r = e.minDiscount,
          n = this.data.shareCheckedList || [],
          s = this.hasMinDiscountData || {};
        if (a) n.push(i), s[i] = !!r;
        else {
          var o = n.indexOf(i); - 1 !== o && n.splice(o, 1), null != s[i] && delete s[i]
        }
        var c = n.some((function(t) {
          return s[t]
        }));
        this.hasMinDiscountData = s;
        var h = b.formatDate(this.data.queryDate, "yyyy-MM-dd");
        this.historyShareCheckedData && (this.historyShareCheckedData[h] = n), this.setData({
          shareCheckedList: n,
          shareCheckedHasDiscount: c
        })
      }, S.clearShareCheckedStatus = function() {
        this.setData({
          shareCheckStatus: !1,
          shareCheckedList: []
        })
      }, S.shareBtnScrolling = function() {
        var t = this;
        this.data.shareCheckStatus || (this.shareBtnModel || (this.shareBtnModel = this.selectComponent("#shareBtnModel")), this.shareBtnModel && (clearTimeout(this.scrollingShareTimer), this.scrollingShareTimer = null, this.shareBtnModel.setScrollingState(!0), this.scrollingShareTimer = setTimeout((function() {
          t.shareBtnModel.setScrollingState(!1)
        }), 1e3)))
      }, S.hasJingZhuiData = function(t) {
        this.setData({
          jingZhuiDataLen: t.detail || 0
        })
      }, S.hideAdPop = function() {
        this.setData({
          showCommuteMilePop: !1
        })
      }, S.shown = function(t) {
        t && t.type === M && (this.hideCutScreen = !0)
      }, S.hiddenPop = function(t) {
        t && t.type === R && (this.hideCutScreen = !1)
      }, S.getCityCodeByStationName = function() {
        var t = this,
          e = this.data,
          a = e.fromCity,
          i = e.toCity,
          r = {
            departureDate: b.formatDate(this.data.queryDate, "yyyy-MM-dd HH:mm:ss")
          };
        if (a && i) {
          var n = {
            from: a,
            to: i
          };
          this.apiPost(this.tApi.getCityCodeByStationName, {
            names: [n.from, n.to]
          }).then((function(e) {
            if (e) {
              var a = {
                orgCityCode: e[0] || "",
                destCityCode: e[1] || "",
                orgCityShortName: "",
                destCityShortName: "",
                departureDate: "",
                expectedDepartureDate: "",
                refId: t.data.urlOptions.wxrefid || t.data.urlOptions.refid || ""
              };
              t.data.queryDate && (a.expectedDepartureDate = b.formatDate(t.data.queryDate, "yyyy-MM-dd HH:mm:ss"), a.departureDate = a.expectedDepartureDate), t.setData({
                tourInfo: a
              })
            } else t.setData({
              tourInfo: a
            })
          }))
        } else this.setData({
          tourInfo: r
        })
      }, S.getTrainsMinPrice = function(t, e) {
        var a = {
          depDate: this.listParams.date,
          depStationCode: t,
          arrStationCode: e
        };
        return this.apiPost(this.tApi.trainListMinPirce, a).then((function(t) {
          return t && t.minPrice || void 0
        }))
      }, S.getCodeOptions = function() {
        var e = n(t().mark((function e(a) {
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return t.abrupt("return", new Promise((function(t) {
                  T.bQRCode(a, (function(e) {
                    var a = (e || {}).PathJson || {};
                    t(a)
                  }), (function() {
                    t({})
                  }))
                })));
              case 1:
              case "end":
                return t.stop()
            }
          }), e, h)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.checkStatusToggleWithVote = function(t) {
        this.historyShareCheckedData = {}, this.setData({
          shareCheckStatus: !this.data.shareCheckStatus,
          shareCheckedList: [],
          shareCheckVote: t
        })
      }, S.handleShareFriends = function() {
        b.pushEvent("裂变_votelist_show", {
          from: this.options.fromcity,
          to: this.options.tocity,
          date: b.formatDate(this.data.queryDate, "yyyy-MM-dd")
        }), this.checkStatusToggleWithVote(!0)
      }, S.getShareCheckedList = function() {
        if (this.data.shareCheckStatus) {
          this.historyShareCheckedData || (this.historyShareCheckedData = {});
          var t = b.formatDate(this.data.queryDate, "yyyy-MM-dd"),
            e = this.historyShareCheckedData[t] || [];
          this.setData({
            shareCheckedList: e
          })
        }
      }, S.showCollectBookPop = function() {
        var e = n(t().mark((function e(a) {
          var i, r, n, s, o, c, h, l, u, d, f;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (i = a.detail || {}, r = i.train, n = void 0 === r ? {} : r, s = i.scene, o = i.resData, c = i.seatData, h = i.callback, (l = this.selectComponent("#collectBookPop")) && n.trainno && !this.data.isCareMode && !this.isHkTrain) {
                  t.next = 5;
                  break
                }
                return h && h(!1), t.abrupt("return");
              case 5:
                return b.showLoading(), u = {
                  depDate: n.depDate,
                  depTime: n.fmtime,
                  arrTime: n.totime,
                  trainCode: n.trainno,
                  usedTime: this.formatUsedTime(n.usedtimeps),
                  arrivalDays: n.CrossDay,
                  depStationName: n.fmcity,
                  arrStationName: n.tocity,
                  depCountryCode: n.depCountryCode,
                  arrCountryCode: n.arrCountryCode
                }, d = {
                  cn: c.cn,
                  code: c.seatClassCode,
                  price: c.price,
                  num: c.num,
                  seatPrices: c.seatPrices
                }, t.next = 10, l.show({
                  source: "trainList",
                  resData: o,
                  trainInfo: u,
                  seatInfo: d,
                  scene: s,
                  stuType: this.options.stu || "0",
                  h: this.options.h
                });
              case 10:
                f = t.sent, b.hideLoading(), h && h(f);
              case 13:
              case "end":
                return t.stop()
            }
          }), e, this)
        })));
        return function(t) {
          return e.apply(this, arguments)
        }
      }(), S.collectChangeCallback = function(t) {
        var e = t && t.detail || {};
        this.setData({
          collectChangeData: e
        }), this.data.showShopCart && this._shopCartComp && this._shopCartComp.onCollectChange(e)
      }, S.setAdjacentAirportInfo = function(t) {
        var e = wx.tcUtil.get(this.data, "tabsInfo.AdjacentAirportInfo", []);
        e.length > 0 && this.setData({
          "tabsInfo._OrgAdjacentAirportInfo": e || [],
          "tabsInfo.AdjacentAirportInfo": t.detail || []
        })
      }, S.onTabTap = function(t) {
        var e = t.detail && t.detail.currentTarget || {};
        this.switchTab({
          currentTarget: e
        })
      }, S.getScrollHeight = function() {
        var t = this;
        wx.createSelectorQuery().select(".scroll-view").boundingClientRect().exec((function(e) {
          e && e[0] && t.setData({
            searchViewHeight: e[0].height || 0
          })
        }))
      }, S
    }
    return function(t, a) {
      if ("function" != typeof a && null !== a) throw new TypeError("Super expression must either be null or a function, not " + e(a));
      t.prototype = Object.create(a && a.prototype, {
        constructor: {
          value: t,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(t, a) : t.__proto__ = a)
    }(p, f.BasePage), h(p, [{
      key: "onLoad",
      value: function() {
        var e = n(t().mark((function e(a) {
          var i, r, n;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (!a.scene) {
                  t.next = 5;
                  break
                }
                return t.next = 3, this.getCodeOptions(a.scene);
              case 3:
                (i = t.sent).onlyShareFrom && (a = i);
              case 5:
                return a.h || (a.h = u.HModes.h9), this.decodeOptions(a), this.checkQueryDate(a), this.awaitRender(), this.originalOptions = JSON.stringify(a), y.globalData.train = y.globalData.train || {}, this.getReturnStrategy(), 1 == a.stu && (y.globalData.train.newStudentPrice = "A"), y.globalData.train.isStuFromIndex = 1 == a.stu, y.globalData.train._listRenderTime = 0, y.globalData.train._maxSellDate = "", y.globalData.train.trainHotelActData = null, y.initFilterInfo = null, y.hxListFilter = null, y.globalData.train._listOptions = a, this.onloadTime = "", this.loadsearchapi = "", this.renderTime = "", this.options = a, this.onloadTimeValue = 0, this.loadsearchapiValue = 0, this.guid = b.getStorage("tongcheng.unionid") + "|" + (new Date).getTime(), this.train_toListTime = b.getStorage("train_toListTime"), this.train_toListTime && (this.onloadTime = (new Date).getTime(), r = this.onloadTime - this.train_toListTime, this.onloadTimeValue = r, n = {
                  guid: this.guid,
                  startStation: a.fromcity,
                  endStation: a.tocity,
                  date: a.date,
                  useTime: r + "毫秒"
                }, b.pushEvent("shouyeliebiaojiazaionload", n)), b.pushEvent("lby_show", "角色[" + (a.onlyShareKey ? "接收者" : "其他") + "]^来源[" + a.onlyShareFrom + "]^唯一标识[" + a.onlyShareKey + "]^出发地[" + a.fromcity + "]^目的地[" + a.tocity + "]^出发日期[" + a.date + "]", "列表页曝光", "微信火车票"), b.pushEvent("裂变_lby_show", {
                  scene: a.onlyShareFrom,
                  fromid: a.onlyShareKey,
                  refid: a.wxrefid
                }), t.next = 33, Promise.all([this.getLoveCareAb(), this.getIsSearchAuth()]);
              case 33:
                return this.getNewStyleAB(), t.next = 36, Promise.all([this.getConfigurationAB(), this.getCommonGetConfig(), this.getQuerySaleDays(), this.queryUserTags(), this.getAllAbAndSwitch(), this.getAllCommonConfig()]);
              case 36:
                this.applyAbWithSwitches(), this.getSplitTabListAB(), g.default.init("preloadList"), this.loadComponents(), this.initPageList(a), 6 != a.h && 9 != a.h && S.getTrainLoggedWithAutologin("trainList"), this.clearHxTransferCache(), console.log("----------组件切分包版本----------");
              case 44:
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
      key: "onReady",
      value: function() {
        this.setData({
          hasOnReady: !0
        }), this.tpageAppear(this, "tdct")
      }
    }, {
      key: "onShow",
      value: function() {
        return this._redirectUrl ? (wx.redirectTo({
          url: this._redirectUrl
        }), void(this._redirectUrl = null)) : (this.unlockJump(), y.globalData.train._buyKpRefid = null, y.globalData.train.duomaiDeatilUrl && !getApp().globalData.train.duomaiDeatilUrlSave && (y.globalData.train.duomaiDeatilUrl = null), getApp().globalData.train.duomaiDeatilUrlSave = !1, y.globalData.train.h5DuomaiRefid && (y.globalData.train.h5DuomaiRefid = null), this.resetFilterInfo(), y.globalData.train.listEntryTime = Date.now(), this.TransferList && this.TransferList.stayTimeTrace && this.TransferList.stayTimeTrace(), b.pushEvent("policy_entrance", {
          union_id: b.getStorage("tongcheng.unionid"),
          click_time: C.format(new Date, "yyyy-MM-dd hh:mm:ss"),
          page_name: "车次列表页",
          msg_id: ""
        }), this.onScreenShot(), void(this.data.hasOnReady && this.getMarketingList("onShow")))
      }
    }, {
      key: "onHide",
      value: function() {
        1 == this.data.tabIndex && this.recordFilterInfo(!0);
        var t = Date.now() - y.globalData.train.listEntryTime,
          e = this.options,
          a = e.BeginType,
          i = e.ArrType,
          r = {
            stoptime: t + "ms",
            search_startcity: this.data.fromCity + (9 == a ? "站" : ""),
            search_endcity: this.data.toCity + (9 == i ? "站" : ""),
            startdate: C.format(new Date(this.data.queryDate), "yyyy-MM-dd")
          };
        b.pushEvent("checiliebiaotingliushichang", r), wx.tcUtil.offUserCaptureScreen()
      }
    }, {
      key: "onUnload",
      value: function() {
        this._isUnload = !0, this.abortTask(), this.__adjacentFlyTimer && clearTimeout(this.__adjacentFlyTimer), this.scrollingCouponTimer && clearTimeout(this.scrollingCouponTimer), w.cleanData(this._pageId), w.cleanHxPlanData(this._pageId), w.cleanMarketingData(this._pageId), w.cleanTmpData(this.getTmpKey("cashBack")), w.cleanTmpData("preRate_" + this._pageId), this.clearTrainQuickObserver(), this.clearBusQuickObserver(), this.clearNearFlightTabObserver(), this.clearObserver(), this.clearSeatItemEntity(), this.trainStore.setStore("tTraceId", ""), b.pushEvent("list_close"), y.globalData.train.trainHotelActData = null, wx.tcUtil.offUserCaptureScreen(), d.default.clearCache()
      }
    }]), p
  }();
(0, p.tPage)(new E);