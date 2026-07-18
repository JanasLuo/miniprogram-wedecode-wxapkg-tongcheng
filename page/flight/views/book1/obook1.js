function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t, e, a) {
  return e in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t
}

function a(t) {
  if (Array.isArray(t)) {
    for (var e = 0, a = Array(t.length); e < t.length; e++) a[e] = t[e];
    return a
  }
  return Array.from(t)
}

function i(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function i(r, o) {
        try {
          var n = e[r](o),
            s = n.value
        } catch (t) {
          return void a(t)
        }
        return n.done ? void t(s) : Promise.resolve(s).then((function(t) {
          i("next", t)
        }), (function(t) {
          i("throw", t)
        }))
      }("next")
    }))
  }
}
var r, o = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  n = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var a = [],
        i = !0,
        r = !1,
        o = void 0;
      try {
        for (var n, s = t[Symbol.iterator](); !(i = (n = s.next()).done) && (a.push(n.value), !e || a.length !== e); i = !0);
      } catch (t) {
        r = !0, o = t
      } finally {
        try {
          !i && s.return && s.return()
        } finally {
          if (r) throw o
        }
      }
      return a
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  s = t(require("../../fcommon/scripts/state")),
  c = t(require("../../../../util/regenerator-runtime")),
  l = t(require("../../fcommon/scripts/utils")),
  d = t(require("../../fcommon/scripts/ipage")),
  h = t(require("../../fcommon/scripts/pages")),
  f = require("../scripts/enum"),
  u = require("../../fcommon/scripts/storage"),
  g = t(require("../../../flightcommon/tq/tq")),
  p = t(require("./template/flightList/flightList")),
  m = t(require("./template/transferFlight/transferFlight")),
  b = t(require("./template/footer/footer")),
  k = t(require("./template/recCollection/recCollection")),
  v = t(require("./template/trainRec/trainRec")),
  w = require("../../fcommon/scripts/commonscript"),
  T = t(require("../common/common")),
  D = t(require("./book1Common")),
  y = t(require("./book1Util")),
  P = require("../../fcommon/scripts/privacyAuth"),
  C = t(require("../scripts/getdate")),
  S = t(require("./template/priceCalendar/priceCalendar")),
  F = t(require("./template/layerCollection/layerCollection")),
  x = t(require("./ntrack")),
  A = require("../../fcommon/scripts/staticwkconfig"),
  L = t(require("../../../../util/userInfo.js")),
  N = require("../../../flightcommon/recorder/index"),
  B = t(require("./modules/index.js")),
  M = getApp(),
  R = require("../../../../page/components/subscription/subscriptionCom.js"),
  _ = M.globalData.hideNavBar ? 0 : M.globalData.totalNavHeightNew,
  I = {
    oFlightList: [],
    oGrabList: [],
    oKKList: [],
    oKTList: [],
    flightListUsefulData: {
      flightList: {
        lists: [],
        page: 0
      },
      grabList: {
        lists: [],
        page: 0
      }
    },
    mhTCTopCount: 0,
    isHide: !1,
    firstBook1: !0,
    firstRender: !0,
    page: 1,
    refreshTimeConf: 12e4,
    dateSwitch: {
      type: "1"
    },
    noPage: !1,
    systemInfo: wx.getSystemInfoSync(),
    chunkDataType: {
      flight_straight: "flightListArr",
      flight_grab: "grabListArr"
    },
    kkToFlight: 0,
    kkNewSerFilterData: [],
    kkTransferData: [],
    giftUUID: "",
    locInfo: M.globalData.locationInfo || {},
    kkRequestId: "",
    sfi: {},
    isX: wx.tcValidate.isIPhoneX(),
    directDataCache: null,
    cacheId: "",
    remotePaging: !0,
    bwAgreementCache: {},
    scrollingTimer: 0,
    priceDiscountLabelAB: "",
    data: {
      pagePath: "page/flight/views/book1/book1",
      adSharePopDetail: {
        showSharePop: !1,
        imageUrl: "",
        shareInfo: {},
        shareTapped: !1
      },
      isIPhone: M.globalData.isIPhone,
      backPopupShow: !1,
      b1RecPos: 2,
      crossCodes: [],
      adDetail: {
        show: !1,
        imageUrl: "",
        titleUrl: ""
      },
      isShowNewGuest: !1,
      pageName: "book1",
      airLoadEnd: !0,
      pageData: {
        title: "同程旅行",
        navTop: _,
        name: "book1",
        url: h.default.book1,
        loading: !0,
        traceId: l.default.uuid(),
        perPageNum: 20
      },
      navTop: _,
      rpxR: 750 / wx.getSystemInfoSync().windowWidth,
      scopeData: {},
      searchParams: {},
      recModel: {
        posList: [],
        hideRec: !1
      },
      calendarList: [],
      listModel: {
        searchStatus: {
          type: 0
        },
        filterNum: -1,
        checkFlightKey: ""
      },
      abModel: {
        smartSortAB: !0
      },
      actionSheet: {},
      actionSheet2: {},
      actionSheet3: {},
      scrollConf: {
        topNum: 0,
        hasmore: !0,
        scrolling: !1,
        up: !0,
        scrollTop: 0,
        backTop: !1,
        viewId: ""
      },
      flightNum: {
        filter: 0,
        direct: 0,
        transfer: 0,
        kkTransfer: 0
      },
      priceModel: {
        all: 0,
        direct: 0
      },
      justDirect: !1,
      noSharing: !1,
      flightListArr: [],
      noDirectKkToDirect: !1,
      lessDirectInsertKk: !1,
      hasInsertFlight: !1,
      isKkProcessing: !0,
      grabListArr: [],
      transferFlightArr: [],
      transferTrainArr: [],
      sortParams: {},
      bottomFilter: {},
      filterHighCabin: !1,
      kkSerFilter: {
        kkFilters: [],
        checkList: []
      },
      kkNewSerFilter: {
        kkFilters: []
      },
      currentDialog: {},
      firstStrongWarn: !0,
      moreTabs: {
        show: !1,
        fixedShow: !1,
        type: "",
        showAllNearList: !1,
        showNearAndRecent: !0
      },
      showBottom: !0,
      scrolling: !1,
      heightRecords: [],
      scrollRecords: [],
      tabList: [],
      activeTab: 0,
      scrollWrapHeight: 0,
      wrapHeight: 0,
      adReqParams: null,
      trainCrossBannerShow: !0,
      adTraceInfo: {
        projectId: "1",
        rootPageName: "book1",
        rootPageCode: "1"
      },
      noticeConfig: {
        showTips: !0
      },
      footerExtra: {},
      isWorkTime: "",
      qkey: "",
      showTrainAb: "",
      activeTrainTab: "",
      trains: "",
      trainsTransitData: {},
      showTrains: [],
      showTransfers: [],
      trainPageSize: 10,
      trainTabFixedState: !1,
      scrollViewOffsetTop: 0,
      tabprice: {},
      trainTabList: [],
      carpoolParams: null,
      isShowCarpool: !1,
      quickFilter: {
        list: [],
        show: !1
      },
      netWorkType: "",
      kkInsertStyle: "",
      isShowBaggageInCard: !1,
      isGuest: 1,
      ad2Show: !1,
      quotePop: null,
      conf: {},
      isShowAttackPop: !1,
      showMoreTravelTrains: [],
      showMoreTravelTransfers: [],
      careModeFlag: !1,
      pkPopData: {
        show: !1
      },
      shiftOdModel: {
        isShow: !1,
        flightData: {},
        popShow: !1,
        tipShow: !1,
        tipPositionTop: 0,
        tipPositionLeft: 0
      },
      subscribeData: {
        result: "",
        config: {}
      },
      morseBaseCode: "",
      nearData: {},
      eduPopShow: !1,
      flLen: 0
    },
    cacheApiTracerId: {},
    kkAbModel: {}
  },
  U = {
    showTransferInfoDialog: function() {
      this.$setData({
        actionSheet: {
          show: !0,
          name: "中转说明",
          tName: "transferInfoDialog"
        }
      })
    },
    showTransferRuleDialog: function(t) {
      var e = t.currentTarget.dataset.tr;
      this.$setData({
        actionSheet: {
          show: !0,
          name: "规则说明",
          tName: "transferRuleDialog",
          confirmButtonText: "知道了",
          tData: {
            ruleDesc: e
          }
        }
      })
    },
    kkNewFilterChange: function(t) {
      var e = (t.detail.dataset || t.currentTarget.dataset || {}).index,
        a = this.data.kkNewSerFilter,
        i = a.kkFilters;
      wx.tcUtil.get(i, "[" + e + "]") && (i[e].check = !i[e].check, this.data.kkNewSerFilter = a, this.renderTotalFilter(1, !0), this.htTrackB1wb(35, {
        kkFilters: i,
        isNew: "1",
        ac: 4,
        transferCities: this.data.transferFilters
      }))
    },
    resetKKServiceFilter: function() {
      this.data.kkSerFilter.kkFilters.map((function(t) {
        t.check = 0
      })), this.data.kkSerFilter.checkList = []
    },
    resetKKFilter: function() {
      (wx.tcUtil.get(this, "data.kkNewSerFilter.kkFilters") || []).length && this.data.kkNewSerFilter.kkFilters.map((function(t) {
        t.check = 0
      }))
    },
    onLoad: function(t) {
      this.recommendStrategyId = t.strategyId || "";
      var e = L.default.getAbTestingFromCacheSync(["20240124_FENewRetroactiveInsProcessText"]);
      ["C", "D"].indexOf(e && e["20240124_FENewRetroactiveInsProcessText"]) > -1 && N.recorderStart && (0, N.recorderStart)(this, t, {
        productType: "flight",
        force: !0
      }), this.initCareMode(t), this.init(t), this.getNetWorkStatus(), t.custShare && wx.showToast({
        title: "好友为您推荐行程",
        icon: "none",
        duration: 2e3
      }), D.default.preloadTrainPkg()
    },
    onShow: function() {
      var t = this;
      s.default.recommendStrategyId = this.recommendStrategyId;
      var e = wx.tcfw.getStorageSync(u.STORAGE_KEY.flight_book_notice_dot);
      if (this.$setData({
          "noticeConfig.showTips": "1" != e
        }), s.default.currentPages = "book1", ["recentDir", "studentRz"].indexOf(this.backPage) > -1 && (s.default.b1RefreshTime = 0), this.isHide) {
        if (!this._isCalendarCall) {
          var a = this.jump.getPageParamsHistory(this.data.pageName);
          this.refreshPageWatch(a)
        }
        this._isCalendarCall = !1, this.isHide = !1
      }
      var i = this.selectComponent("#private-domain-cid");
      i && i.data && i.data.popShow && (this.isClosePrivateDomainPop = !0, i.close()), wx.tcUtil.onUserCaptureScreen((function() {
        var e = t.data.shareScreen;
        e && e.show || t.$setData({
          shareScreen: {
            show: !0,
            from: "book1"
          }
        }), t.htTrackB1(55), t.shareScreenTrack()
      })), l.default.pageTrack(), this.backPage = "", this.addListenerAppHide(), this.updateLastTimestamp()
    },
    onHide: function() {
      var t = this;
      this.isHide = !0, this.firstBook1 = !1, this.clearTimer(), setTimeout((function() {
        t.removeListenerAppHide()
      }), 500)
    },
    clearTimer: function() {
      this.passTimer && clearTimeout(this.passTimer)
    },
    onReady: function() {
      this.$setData({
        renderReady: !0
      })
    },
    onUnload: function() {
      var t = getCurrentPages(),
        e = 0;
      t && t.length > 0 && (e = t.filter((function(t) {
        return t && "page/flight/views/book1/book1" == t.route
      })).length), 1 >= e && this.clearNecessaryData(), this.clearTimer(), s.default.readSortConfig = !0, s.default.recommendStrategyId = "", this.removeListenerAppHide(), this.scrollingTimer && clearTimeout(this.scrollingTimer)
    },
    addListenerAppHide: function() {
      "function" == typeof wx.onAppHide && wx.onAppHide(this.bindAppHide)
    },
    removeListenerAppHide: function() {
      "function" == typeof wx.offAppHide && wx.offAppHide(this.bindAppHide)
    },
    bindAppHide: function() {
      this.htTrackB1wb && this.htTrackB1wb(202)
    },
    book1TouchStart: function() {
      this.hideShiftOdTip(), this.data.showPassengerTips && this.hidePassengerTips()
    },
    book1TouchMove: function() {
      this.wkTouchMove && this.wkTouchMove()
    },
    isDateEarlyThanToday: function(t) {
      var e = C.default.getTime().format("YYYY-MM-DD");
      return wx.tcDate(t).diff(e, "day") < 0
    },
    airLoadStart: function() {
      this.$setData({
        airLoadEnd: !1
      })
    },
    airLoadEnd: function() {
      this.$setData({
        airLoadEnd: !0
      })
    },
    initCareMode: function(t) {
      var e = "2" === t.isCareMode;
      s.default.careModeFlag = e, this.$setData({
        careModeFlag: e
      })
    },
    isTakeChildOrBaby: function(t) {
      var e = t.takeChildOrBaby,
        a = t.cn || 0,
        i = t.baby || 0;
      return !!(a || i || e)
    },
    init: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i, r, o, d, h, p, m, b, k, v, D, y, S, F, x, A, L, N, B, M, R, _, I, U, O, E;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.next = 2, C.default.init();
            case 2:
              return a.next = 4, e.initUrlParams(t);
            case 4:
              return i = a.sent, r = f.ENUM.abTest, o = r.insRetroactiveAB, d = r.changePckAB, h = r.passengerAB, p = r.smartSortAB, m = r.scrollHideSortAb, b = r.pckBareFlightPosi, k = r.hcpl, v = r.tcTopAB, D = r.pckFlightFilter, y = r.yhhTagAB, S = [o, d, h, p, m, b, k, v, D, y], a.next = 9, l.default.getAbData(S);
            case 9:
              return (F = a.sent) && (e.data.abModel = {
                insRetroactiveAB: F[o],
                changePckAB: F[d],
                pckBareFlightPosi: F[b],
                passengerAB: "A" === F[h],
                smartSortAB: "B" !== F[p],
                hcpl: "A" == F[k],
                tcTopAB: "A" === F[v],
                pckFlightFilter: "A" === F[D],
                yhhTagAB: "A" === F[y]
              }, e.scrollHideSortAb = "A" === F[m]), (x = !!(t && t.fromcitycode && t.tocitycode && t.dcn && t.acn)) && e.wkTrackBook1("1_67", "od栏加载", "1_67_1", "加载"), a.next = 15, (0, P.getPrivacyAuthStatus)();
            case 15:
              A = a.sent, e.data.isGuest = A && 1 == A.status ? 1 : 0, e.firstBook1 = e.judgeFirstBook1(i), s.default.readSortConfig = !0, e.data.calendarList = (0, w.calendarListHandler)(i.date, C.default.getTime(), C.default.showTodays()), e.data.sortParams = e.initSortParams(i, !0), e.data.bottomFilter = e.initFilterData(), wx.tcfw.setStorageSync(u.STORAGE_KEY.flight_book_share, 1 == t.custShare ? 1 : 0), wx.tcfw.setStorageSync(u.STORAGE_KEY.flight_book_notice_dot, ""), L = "";
              try {
                L = wx.tcUtil.get(wx.tcfw.getStorageSync("commonLocationCache"), "data.TcLocation.nameShort", "")
              } catch (t) {}
              if (e.getConfigs(i), a.prev = 27, void 0, N = void 0, B = void 0, M = void 0, 1 == e.data.isGuest) {
                a.next = 39;
                break
              }
              return a.next = 32, e.checkPreLoad(i);
            case 32:
              R = a.sent, _ = n(R, 2), _[0], I = n(_[1], 3), N = I[0], B = I[1], M = I[2];
            case 39:
              U = {
                searchParams: i,
                "pageData.title": e.initTitle(i),
                "pageData.sceneCode": (0, w.getSceneCode)(),
                abModel: e.data.abModel,
                logoV: wx.tcfw.getStorageSync(u.STORAGE_KEY.flight_logo_v) || "",
                posCityName: L,
                "noticeConfig.showTips": !0,
                "shiftOdModel.isShow": x
              }, O = !0, N ? (U["pageData.loading"] = !1, U = Object.assign(U, B)) : (U.calendarList = e.data.calendarList, O = e.checkParams(i, e.originUrlParams)), O && (e.$setData(U, (function() {
                e.initFlightData(N), e.setShiftOdTipPosition(), T.default.calendarLinkAge(e.data.searchParams, 0)
              })), e.cacheApiTracerId.directApi = M || ""), e.passInitTrack(), a.next = 51;
              break;
            case 46:
              a.prev = 46, a.t0 = a.catch(27), E = a.t0 ? a.t0.stack : "error", g.default.onAppError("book1 init " + E), console.error("init load data ", E);
            case 51:
            case "end":
              return a.stop()
          }
        }), a, e, [
          [27, 46]
        ])
      })))()
    },
    initReSearch: function(t, e) {
      var a = this;
      return i(c.default.mark((function i() {
        var r, n;
        return c.default.wrap((function(i) {
          for (;;) switch (i.prev = i.next) {
            case 0:
              if (r = void 0, !e) {
                i.next = 5;
                break
              }
              r = o({}, e), i.next = 8;
              break;
            case 5:
              return i.next = 7, a.initUrlParams(t);
            case 7:
              r = i.sent;
            case 8:
              a.firstBook1 = a.judgeFirstBook1(r), a.data.calendarList = (0, w.calendarListHandler)(r.date, C.default.getTime(), C.default.showTodays()), a.data.sortParams = a.initSortParams(r), a.data.bottomFilter = a.initFilterData(), n = wx.tcUtil.get(a.data.bottomFilter, "filterData.flightPrefer", []), a.data.justDirect = n.indexOf("5") > -1, a.data.noSharing = n.indexOf("7") > -1;
              try {
                a.$setData({
                  abModel: a.data.abModel,
                  searchParams: r,
                  "pageData.title": a.initTitle(r),
                  calendarList: a.data.calendarList
                }, (function() {
                  a.initFlightData()
                }))
              } catch (t) {
                g.default.onAppError("book1 initReSearch " + (t ? t.stack : "error"))
              }
              T.default.calendarLinkAge(a.data.searchParams, 0);
            case 17:
            case "end":
              return i.stop()
          }
        }), i, a)
      })))()
    },
    initFlightData: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (l.default.updateRId(!0), e.$setData({
                  "scrollConf.topNum": 0,
                  pad: null
                }), e._lap = 0, e.resetAddxParams(), e.setData({
                  trainTabList: []
                }), a.prev = 5, !t) {
                a.next = 11;
                break
              }
              return a.next = 9, e.flightListCallback(t.body);
            case 9:
              a.next = 13;
              break;
            case 11:
              return a.next = 13, e.fetchFlightList();
            case 13:
              a.next = 20;
              break;
            case 15:
              a.prev = 15, a.t0 = a.catch(5), i = a.t0 ? a.t0.stack : "error", g.default.onAppError("book1 initFlightData " + i), console.error("initFlightData ", i);
            case 20:
              e.searchAgain(), e.updateLastTimestamp();
            case 22:
            case "end":
              return a.stop()
          }
        }), a, e, [
          [5, 15]
        ])
      })))()
    },
    initUrlParams: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return t && (t.an = parseInt(t.an) || 1, t.cn = parseInt(t.cn) || 0, t.baby = parseInt(t.baby) || 0), t && 1 == t.positionRecommendClicked && e.$setData({
                positionRecommendClicked: 1
              }), e.originUrlParams = l.default.clone(t || {}), s.default.BOOK1_ORIGIN_URL_PARAMS = l.default.clone(t), i = D.default.searchParamsTransfer(t), e.refid = i.refid, e.crossrequestid = i.crossrequestid || "", "recentDir" == i.fromPage && (e.recentDirPrice = i.price, delete i.fromPage, delete i.price), e.setUrlParams(t, i), a.abrupt("return", i);
            case 10:
            case "end":
              return a.stop()
          }
        }), a, e)
      })))()
    },
    judgeFirstBook1: function(t) {
      var e = t.fromNear,
        a = t.fromGoBackModule,
        i = t.cf;
      return !(1 == e || a || "unionsearch" == (void 0 === i ? "" : i))
    },
    checkParams: function(t, e) {
      var a = this,
        i = C.default.getTime().format("YYYY-MM-DD"),
        r = t.formurl,
        o = t.date,
        n = t.fromCity,
        s = t.toCity,
        c = t.childticket,
        l = t.fromcitycode,
        d = t.tocitycode,
        f = t.frompage,
        u = t.an,
        g = t.cn,
        p = t.baby,
        m = t.isCareMode,
        b = t.dcn,
        k = t.acn;
      if (i > o) {
        if ("share" === r) this.$setData({
          currentDialog: {
            show: !0,
            title: "温馨提示",
            content: "您所查看的" + wx.tcDate(o).format("YYYY年MM月DD日") + "," + n + "飞往" + s + "的航班资源已售完，看看其他的航班信息吧！",
            confirmText: "确定",
            success: function() {
              a.jump.switchHome({
                tab: 1,
                fromcity: n,
                tocity: s,
                fromctc: e.fromCode,
                toctc: e.toCode,
                fromdate: C.default.getTime().add(1, "day").format("YYYY-MM-DD")
              })
            }
          }
        });
        else {
          var v = {
            fromCode: e.fromCode,
            toCode: e.toCode,
            fromCity: n,
            toCity: s,
            date: i,
            childticket: c,
            fromcitycode: l,
            tocitycode: d,
            frompage: f,
            an: u,
            cn: g,
            baby: p,
            isCareMode: m,
            dcn: b,
            acn: k
          };
          this.refid && (v.refid = v.RefId = this.refid), e && e.cheapflightid && (v.cheapflightid = e.cheapflightid), this.jump.replacePage(h.default.book1, v)
        }
        return !1
      }
      return !0
    },
    checkPreLoad: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i, r, o, s, d;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return d = function(t, e) {
                var a = t.body.fl || [],
                  i = t.body.pc || [],
                  r = t.body.abCollections || [];
                if (r && r.length && this.processAbTests(r), a.length) {
                  var o = D.default.calendarListPriceHandler(this.data.calendarList, i),
                    n = (a = D.default.priceAndTimeSort(a, this.data.sortParams, 0, {
                      pt: wx.tcUtil.get(this.data, "searchParams.takeChildOrBaby", 0),
                      abModel: this.data.abModel
                    })).slice(0, 6);
                  e && e(t, {
                    flightListArr: [n],
                    calendarList: o
                  })
                } else e && e()
              }, i = e, r = wx.tcUtil.get(t, "takeChildOrBaby", 0), o = "000", t.an && (o = t.an.toString() + t.cn.toString() + t.baby.toString()), s = new Promise((function(e, a) {
                var n = M.flightGlobalData && M.flightGlobalData.cachePreload || {};
                if (!wx.tcValidate.isempty(n) && -1 === y.default.trainRefId.indexOf(t.refid) && "1" != t.cabin) {
                  var s = n.preloadData,
                    c = n.preloadTime,
                    h = n.preloadKey,
                    f = n.preloadTracerid,
                    u = t.date && t.date.replace(/-/g, "/");
                  if (t.fromcitycode + t.fromCode + t.tocitycode + t.toCode + r + o + new Date(u).getTime() === h && (new Date).getTime() <= c) return s = l.default.clone(s), void d.call(i, s, (function(t, a) {
                    e([t, a, f])
                  }))
                }
                e([null, null, null])
              })), a.abrupt("return", s.then((function(t) {
                var e = n(t, 3);
                return [null, [e[0], e[1], e[2]]]
              })).catch((function(t) {
                return [t, [null, null, null]]
              })));
            case 7:
            case "end":
              return a.stop()
          }
        }), a, e)
      })))()
    },
    initTitle: function(t) {
      var e = t.dcn,
        a = t.acn,
        i = t.fromCity,
        r = t.toCity,
        o = (e || i) + "-" + (a || r);
      return M.globalData.hideNavBar && wx.setNavigationBarTitle({
        title: o
      }), o
    },
    initSortParams: function(t, e) {
      var a = t.fromNear,
        i = "",
        r = {
          type: "intelligence",
          order: "asc",
          def: e
        };
      if (!e) try {
        (i = wx.tcfw.getStorageSync(u.STORAGE_KEY.tc_flight_ptime_sort)) && "{}" != i && (r = {
          type: (i = JSON.parse(i)).type || "price",
          order: i.order || "asc"
        })
      } catch (t) {}
      return r.reserved = !1, r.hasFilter = !0, a && (r.trainFlight = "NO" == t.nearType ? t.nearCity + "-" + t.dcn : t.acn + "-" + t.nearCity), r
    },
    initFilterData: function() {
      return {
        filterData: {
          common: [],
          flyTimes: [],
          companys: [],
          cabins: [],
          flyAirports: [],
          arrAirports: [],
          transCitys: [],
          flightPrefer: [],
          depStation: [],
          arrStation: [],
          fsd: []
        },
        filterName: ["flyTimes", "companys", "cabins", "flyAirports", "arrAirports", "transCitys", "flightPrefer", "common", "depStation", "arrStation", "fsd"],
        checks: [],
        curIndex: 3
      }
    },
    changeDateCallback: function(t, e, a) {
      var i = this;
      this.data.abModel, this.ds.abort(), this.dateSwitch = {
        type: e,
        oldDate: a
      }, this._isCalendarCall = 3 == e, this.data.searchParams.date = t, this.$setData({
        "searchParams.date": t,
        "priceModel.all": 0,
        "moreTabs.fixedShow": !1,
        calendarList: (0, w.calendarListHandler)(t, C.default.getTime(), C.default.showTodays()),
        recModel: {},
        trains: "",
        trainsTransitData: {},
        showTrains: [],
        showTransfers: [],
        showMoreTravelTrains: [],
        showMoreTravelTransfers: [],
        activeTrainTab: "",
        carpoolParams: "",
        nearData: {}
      }, (function() {
        i.initFlightData(null, 1), T.default.calendarLinkAge(i.data.searchParams, 0), i.setUrlParams(i.originUrlParams, i.data.searchParams)
      }))
    },
    onShareAppMessage: function(t) {
      var e = "",
        a = "",
        i = "",
        r = wx.tcUtil.get(t, "target.dataset", {}),
        o = "strip" == r.type,
        n = r.shareInfo,
        s = this.data.searchParams,
        c = l.default.clone(s);
      return c.fromCode = this.originUrlParams.fromCode, c.toCode = this.originUrlParams.toCode, a = s.fromCity + "-" + s.toCity + "机票", o && (a = "我正在预订" + s.fromCity + "-" + s.toCity + "机票，也推荐给你~", c.isStrip = 1), c.custShare = 1, i = this.jump.buildUrl(h.default.book1, c), n && n.path && (e = n.imageUrl, a = n.title, i = n.path), {
        title: a,
        imageUrl: e,
        path: "/page/home/index/index?shareUrl=" + encodeURIComponent(i)
      }
    },
    getLowAirInfo: function() {
      var t = this,
        e = this.oFlightList.filter((function(e) {
          return e.atp === t.data.priceModel.direct
        }));
      return e.find((function(t) {
        return !t.icsf
      })) || e[0] || {
        fn: "",
        td: ""
      }
    },
    searchAgain: function() {
      var t = this,
        e = this.getRecParams(),
        a = D.default.collectSearchParams("FT", o({}, this.data.searchParams, {
          lp: this.data.priceModel.direct,
          dlvp: this._lap
        }));
      a.fct = !1, a.dfn = this.oFlightList.length;
      var i = this.getLowAirInfo();
      a.dlfn = i.fn, a.dltt = i.td, a.cache_key = this.cache_key || "", e.lpfn = i.fn, e.ldac = i.dac, e.laac = i.aac, e.ABTests = this.addABTestsParams();
      var r = [this.fetchRecData(e), this.fetchFTData(a)];
      (1 == this.data.positionRecommendClicked || "BYXLCWC" == this.data.searchParams.frompage) && this.$setData({
        "pageData.loading": !0,
        trains: "",
        trainsTransitData: {}
      }), Promise.all(r).then((function(e) {
        var a = n(e, 2),
          i = a[0],
          r = a[1],
          o = wx.tcUtil.get(r, "[1].body.riskTag", !1);
        (wx.tcUtil.get(i, "[1].body.riskTag", !1) || o) && (t.data.sortParams.type = "time"), t.dealFTData(r), t.dealRecData(i);
        var s = t.data,
          c = s.recModel.posList,
          l = void 0 === c ? [] : c,
          d = s.flightNum;
        parseInt(d.direct) + parseInt(d.kkTransfer) == 0 && (t.data.recModel.posList = l.filter((function(t) {
          return "b1_GNYX" != t.tName && "A" != t.pos
        }))), t.$setData({
          recModel: t.data.recModel
        }), t.searchFinishHandler()
      })).catch((function(e) {
        t.$setData({
          "pageData.loading": !1
        }), t.firstRender = !1, t.searchFinishHandler();
        var a = e ? e.stack : "error";
        g.default.onAppError("book1 searchAgain " + a), console.error("book1 searchAgain ", a)
      }))
    },
    getRecParams: function() {
      var t = this.data,
        e = t.searchParams,
        a = t.flightNum,
        i = t.bottomFilter,
        r = t.listModel.searchStatus,
        o = t.priceModel,
        n = t.pageData,
        s = D.default.getAirList(i.list),
        c = D.default.getDepAirPortList(i.list).join(","),
        d = D.default.recParamsHandler(e, this.originUrlParams, this.recTrainScene, a.direct),
        h = "";
      try {
        h = wx.tcUtil.get(wx.tcfw.getStorageSync("commonLocationCache"), "data.TcLocation.threeCode", "")
      } catch (t) {}
      h && (d.pcc = h), d.airways = s.map((function(t) {
        return t.fc
      })).join(","), d.acs = c || (e.fromCode && 3 != r.type ? this.originUrlParams.fromCode : ""), d.ptf = D.default.getPriceTrenFlight(this.oFlightList), d.lp = o.direct, d.lpt = this.directNot, d.scenecode = n.sceneCode, d.uuid = l.default.uuid1(), this.giftUUID = d.uuid;
      var f = this.locInfo || {},
        u = f.latitude,
        g = void 0 === u ? "" : u,
        p = f.longitude,
        m = void 0 === p ? "" : p;
      return d.lat = g + "", d.lon = m + "", d.FlightList = [{
        IndexId: 1,
        AirWays: d.airways,
        DepartureportCode: this.originUrlParams.fromCode,
        ArrivalportCode: this.originUrlParams.toCode,
        TakeoffDate: e.date
      }], e.an && (d.passengerInfo = {
        adultCount: e.an,
        childCount: e.cn,
        infantCount: e.baby
      }), d
    },
    fetchFlightListWithPaging: function() {
      var t = this;
      return i(c.default.mark((function e() {
        var a, i, r, o, s, d, h, f, u, g, p, m, b, k;
        return c.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = t.data, i = a.searchParams, r = a.calendarList, o = wx.tcUtil.get(t, "data.bottomFilter.checks", []), s = t.getDftAcc(), (o.length || s || i.cabin) && (t.remotePaging = !1), t.reqFlag = "-1", t.remotePaging ? t.cacheId ? t.reqFlag = "2" : t.reqFlag = "1" : t.reqFlag = "3", d = D.default.collectSearchParams("Dir", i, r, {
                cid: t.cacheId,
                paging: t.remotePaging
              }), {}.hasOwnProperty.call(i, "rtm") && delete i.rtm, d.__FLAG__ = t.reqFlag, d.ABTests = t.addABTestsParams(), e.next = 12, t.ds.requestPromise(t.URI.book1UrlApi.fetchDirList, d);
            case 12:
              return h = e.sent, f = n(h, 2), f[0], u = f[1], t.cacheApiTracerId.directApi = wx.tcUtil.get(u, "_tracerid", ""), t.cacheId = wx.tcUtil.get(u, "body.paging.cid", ""), g = wx.tcUtil.get(u, "body.isall"), wx.tcValidate.isObject(u) || (u = {}), wx.tcValidate.isObject(u.body) || (g = !0, u.body = {}), p = {}, t.remotePaging ? (u.body.isall = !u.body.hasOwnProperty("isall") || u.body.isall, m = wx.tcUtil.get(u, "body.fl", []), b = wx.tcUtil.get(u, "body.gfl", []), g ? (p = u, m.length || b.length || t.directDataCache && (p = {
                body: l.default.clone(t.directDataCache)
              })) : t.directDataCache ? (t.directDataCache.fl = t.directDataCache.fl || [], t.directDataCache.gfl = t.directDataCache.gfl || [], t.directDataCache.cid = "", (m.length || b.length) && (t.directDataCache.fl = t.directDataCache.fl.concat(m), t.directDataCache.gfl = t.directDataCache.gfl.concat(b)), p = {
                body: l.default.clone(t.directDataCache)
              }) : (p = u, t.directDataCache = l.default.clone(p.body || {}))) : (p = u, t.rePreload(p)), k = wx.tcUtil.get(p, "body", {}), e.next = 26, t.flightListCallback(k);
            case 26:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    fetchFlightList: function() {
      var t = this;
      return i(c.default.mark((function e() {
        return c.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (1 != t.data.positionRecommendClicked && "BYXLCWC" != t.data.searchParams.frompage) {
                e.next = 3;
                break
              }
              return t.$setData({
                "scrollConf.hasmore": !1,
                showBottom: !0
              }), e.abrupt("return");
            case 3:
              return t.oFlightList = [], t.oGrabList = [], t.remotePaging = !0, t.directDataCache = null, t.cacheId = "", t.$setData({
                "pageData.loading": !0
              }), e.next = 11, t.fetchFlightListWithPaging();
            case 11:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    recommendHighCabinTrack: function(t, e) {
      if (t.length && !e && this.firstBook1) {
        var a = [];
        t.forEach((function(t) {
          var e = t.lps || [],
            i = e.findIndex((function(t) {
              return 1 == t.ccid
            })),
            r = e.findIndex((function(t) {
              return 2 == t.ccid
            })); - 1 === i && -1 !== r && a.push(t.fn)
        })), a.length && this.htTrackB1wb(156, {
          targetFlightNos: a
        })
      }
    },
    rePreload: function(t) {
      if (t) {
        var e = t && t.body ? t.body : {},
          a = this.data.searchParams,
          i = wx.tcUtil.get(a, "takeChildOrBaby", 0),
          r = "000";
        if (a.an && (r = a.an.toString() + a.cn.toString() + a.baby.toString()), -1 === y.default.trainRefId.indexOf(a.refid)) {
          var o = e.dd && e.dd.replace(/-/g, "/") || "",
            n = e.d + e.dac + e.a + e.aac + i + r + new Date(o).getTime();
          M.flightGlobalData.cachePreload = {
            preloadTime: (new Date).getTime() + (e.cto || 6e4),
            preloadData: l.default.clone(t),
            preloadKey: n
          }
        }
      }
    },
    processAbTests: function(t) {
      var e = this;
      this.data.abModel = this.data.abModel || {}, t.forEach((function(t) {
        switch (t.expNo) {
          case "20241118_WX_PriceDiscountLabel":
            e.priceDiscountLabelAB = t.result;
            break;
          case "20241106_WX_B1_bottomLJ":
            e.data.abModel.ljAB = "A" === t.result;
            break;
          case "20250421_wx_collect_B1":
            e.data.abModel.showCollect = "A" === t.result
        }
      })), this.$setData({
        abModel: this.data.abModel
      })
    },
    flightListCallback: function(t) {
      var e = this;
      return i(c.default.mark((function i() {
        var r, n, s, l, d, h, f, u, g, p, m, b, k, v, w, T, y, P, C, S, F, x, A, L, N, B, M, R, _, I, U, O, E, q, K, $, H, Y, j, G, W;
        return c.default.wrap((function(i) {
          for (;;) switch (i.prev = i.next) {
            case 0:
              if (t = t || {}, r = e.data, n = r.calendarList, s = r.searchParams, l = r.moreTabs, d = r.abModel, l.fixedShow && e.$setData({
                  "moreTabs.fixedShow": !1
                }), f = (h = t).ec, u = h.pc, g = h.fl, p = void 0 === g ? [] : g, m = h.rt, b = h.lfn, k = void 0 === b ? 0 : b, v = h.gfl, w = void 0 === v ? [] : v, T = h.fs, y = void 0 === T ? [] : T, P = h.tabs, C = h.rft, S = h.rfdt, F = h.lp, x = void 0 === F ? 0 : F, A = h.not, L = h.cfs, N = void 0 === L ? [] : L, B = h.cache_key, M = h.abCollections, R = h.paging, _ = h.lap, I = h.riskTag, U = h.pad, e._lap = e._lap || _ || 0, (O = R || {}).cid, E = O.pageCount, O.ex, O.flCount, O.gflCount, e.data.pageData.perPageNum = E || 20, e.data.pad = e.data.pad || U || null, p.length ? e.data.flLen = p.length : e.showForceShowAddxPopup = !1, e.cache_key = B || "", M && M.length && e.processAbTests(M), e.data.listModel.searchStatus = {
                  type: 0
                }, 3 == f && p.length && (e.data.listModel.searchStatus = {
                  type: 3,
                  desc: "很抱歉, 未查询到符合条件的航班",
                  tips: "为您推荐同城的其他机场航班"
                }), e.cacheId || (e.data.calendarList = D.default.calendarListPriceHandler(n, u), e.data.priceModel = {
                  direct: x,
                  all: x
                }, e.directNot = A || ""), e.oFlightList = p || [], e.oGrabList = w || [], e.getCheckedData(y, P || []), e.getQuickFilterData(y, N), (q = e.data.searchParams.cabin) && y.length && e.firstBook1 && ((K = D.default.getHigherCabinListAndEconomyCabinList(y, q)).length ? ($ = [].concat(a(D.default.economyCabin), a(D.default.highCabin)), e.data.bottomFilter = D.default.updateCabinBottomFilter(e.data.bottomFilter, $, !1), e.data.bottomFilter = D.default.updateCabinBottomFilter(e.data.bottomFilter, K), e.data.bottomFilter = D.default.removewBaggage(e.data.bottomFilter)) : p.length && (e.data.listModel.searchStatus = {
                  type: 4,
                  desc: "很抱歉, 未查询到公务/头等舱的航班",
                  tips: "为您推荐以下经济舱直飞航班"
                })), y.length && (e.data.bottomFilter = e.linkageAirCompanys(e.data.bottomFilter), e.firstRender && (e.data.bottomFilter = e.linkageAirplay(e.data.bottomFilter))), I && e.$setData({
                  "sortParams.type": "time"
                }), e.renderTotalFilter(0), e.cacheId || (e.recTrainScene = m, H = "当天已无直飞航班，为您推荐以下出行方案", !s.cabin && k >= p.length ? e.data.listModel.searchStatus = {
                  type: p.length ? 2 : 1,
                  desc: p.length ? "直飞结果较少，您可以试试其他出行方案" : H,
                  tips: "为您推荐" + s.dcn + "-" + s.acn + "的其他出行方案"
                } : p.length + w.length == 0 && (e.data.listModel.searchStatus = {
                  type: 1,
                  desc: H
                }), e.data.flightNum.direct = p.length, e.refreshTimeConf = C || 12e4, e.updateRefreshTimeConfig && e.updateRefreshTimeConfig(S)), !1, Y = !(!e.remotePaging || !e.cacheId), j = {
                  calendarList: e.data.calendarList,
                  sortParams: e.data.sortParams,
                  listModel: e.data.listModel,
                  "pageData.loading": !Y && 0 == e.data.listModel.filterNum,
                  showSkeleton: Y,
                  "flightNum.direct": e.data.flightNum.direct,
                  moreTabs: {
                    show: !1,
                    fixedShow: !1,
                    type: ""
                  },
                  transferFlightArr: [],
                  trains: "",
                  trainsTransitData: {},
                  transferTrainArr: [],
                  showBottom: !0,
                  noDirectKkToDirect: !1,
                  lessDirectInsertKk: !1,
                  footerExtra: o({}, e.data.footerExtra, {
                    showFilterBubble: !1,
                    filterBubbleText: "",
                    showFilterBubbleAnimation: !1
                  }),
                  flLen: e.data.flLen,
                  pad: e.data.pad,
                  showCollectBase: d.showCollect && s && !(s.cn || s.baby)
                }, (1 == e.reqFlag || 3 == e.reqFlag) && (j["scrollConf.topNum"] = 0), e.$setData(j), e.cacheId || (G = e.getAdReqParams(s, e.oFlightList), W = e.getAddxOdPair(s), e.$setData({
                  adReqParams: G,
                  "addxParams.odPair": W
                }), e.recommendHighCabinTrack(p, q)), !e.remotePaging || !e.cacheId) {
                i.next = 33;
                break
              }
              return i.next = 33, e.fetchFlightListWithPaging();
            case 33:
              e.getShowPassengerTipsOrNot(), e.delayClosePassTips(), e.tipsShowTrack(), e.handleForcePopPriority("collection", !0);
            case 37:
            case "end":
              return i.stop()
          }
        }), i, e)
      })))()
    },
    getCheckedData: function(t, e) {
      if (t.length && e.length) {
        var a = this.data.bottomFilter,
          i = a.filterData,
          r = void 0 === i ? {} : i,
          o = a.filterName,
          n = void 0 === o ? [] : o,
          s = l.default.clone(t),
          c = l.default.clone(e),
          d = [];
        50 == s.ft && [4, 5, 9, 10].forEach((function(t) {
          var e = s.newfs.filter((function(e) {
            return e.ft == t
          }));
          e.length && d.push(e[0])
        })), s.newfs = d;
        var h = function(t, e, a, i) {
          var r = [4, 5, 9, 10].indexOf(a) > -1,
            o = r ? 50 : a,
            n = t.filter((function(t) {
              return t.ft == o
            }));
          if (n.length) {
            if (r) {
              var s = n[0].newfs.findIndex((function(t) {
                return t.ft == a
              }));
              if (s > -1) {
                var c = n[0].newfs[s].fis;
                c.forEach((function(t) {
                  t.checked = i.indexOf(t.fc) > -1
                })), n[0].newfs[s].unChecked = c.some((function(t) {
                  return t.checked
                }))
              }
            } else n[0].fis.forEach((function(t) {
              t.checked = i.indexOf(t.fc) > -1
            })), n[0].unChecked = n[0].fis.some((function(t) {
              return t.checked
            }));
            var l = e.filter((function(t) {
              return t.type == o
            }))[0];
            l && (l.circle = !0)
          }
          return {
            fs: t,
            tabs: e
          }
        };
        for (var f in r) {
          var u = r[f] || [];
          if ("fsd" != f && u.length) {
            var g = n.indexOf(f) + 1,
              p = h(s, c, g, u);
            s = p.fs, c = p.tabs
          }
        }
        this.data.bottomFilter.list = s, this.data.bottomFilter.tabs = c
      }
    },
    getDftAcc: function() {
      return ((this.originUrlParams || {}).defaultAirCompanysCode || "").replace(/\s*/g, "")
    },
    getAirplayQuery: function(t) {
      return (this.originUrlParams || {})[t ? "toCode" : "fromCode"] || ""
    },
    linkageAirCompanys: function(t) {
      var e = this.getDftAcc();
      return e ? ((e && e.split(",") || []).forEach((function(e) {
        t = D.default.linkageOther({
          bottomFilter: t,
          ft: 2,
          fc: e,
          name: "companys",
          itemChecked: !0
        })
      })), t) : t
    },
    linkageAirplay: function(t, e) {
      var a = this.originUrlParams.nametype && this.originUrlParams.nametype.split(",") || [0, 0],
        i = n(a, 2),
        r = i[0],
        o = void 0 === r ? "" : r,
        s = i[1],
        c = void 0 === s ? "" : s,
        l = 2 == o ? this.getAirplayQuery(0) : "",
        d = 2 == c ? this.getAirplayQuery(1) : "";
      return l || d ? ([l, d].forEach((function(e, a) {
        e && (t = D.default.linkageOther({
          bottomFilter: t,
          ft: a ? 5 : 4,
          fc: e,
          name: a ? "arrAirports" : "flyAirports",
          itemChecked: !0
        }))
      })), t) : t
    },
    getFilterData: function(t) {
      this.closeAs();
      var e = t.detail,
        a = e.bottomFilter,
        i = void 0 === a ? {} : a;
      e.from, i = i || {};
      var r = wx.tcUtil.get(i, "filterData.flightPrefer", []);
      this.data.justDirect = r.indexOf("5") > -1, this.data.noSharing = r.indexOf("7") > -1, i.curIndex = 3, this.data.bottomFilter = i, this.renderFilterAndSort()
    },
    checkFilterHaveHighCabins: function() {
      var t = this.data.bottomFilter;
      return !!(t.checks && t.checks.length && t.checks.some((function(t) {
        var e = parseInt(t.fc);
        return 3 == t.ft && -1 != [2, 3, 5, 6].indexOf(e)
      })))
    },
    renderFilterAndSort: function(t) {
      var e = t || {},
        a = e.isSort,
        i = void 0 !== a && a,
        r = e.from;
      "transferFilterClick" !== r && (this.resetKKServiceFilter(), this.resetKKFilter()), this.renderTotalFilter(0, !1, i), this.renderTotalFilter(1, !1, i, r);
      var o = this.data,
        n = o.listModel,
        s = o.recModel,
        c = o.justDirect,
        l = o.noSharing,
        d = o.bottomFilter,
        h = o.sortParams,
        f = o.moreTabs,
        u = o.transferFlightArr,
        g = o.transferTrainArr,
        p = o.abModel,
        m = o.searchParams;
      s.hideRec = D.default.checkHideRecHandler(d.filterData, h);
      var b = {
          "moreTabs.fixedShow": !1,
          listModel: n,
          justDirect: c,
          noSharing: l,
          "scrollConf.topNum": 0
        },
        k = s.near,
        v = void 0 === k ? [] : k,
        w = s.recentDirect,
        T = void 0 === w ? [] : w,
        y = s.recentDirectFlight,
        P = void 0 === y ? [] : y,
        C = s.nearFlight,
        S = void 0 === C ? [] : C,
        F = D.default.showNearRecent({
          abModel: p,
          searchParams: m,
          bottomFilter: d
        }),
        x = !this.firstRender && (u.length > 0 || g.length > 0 || v.length > 0 || T.length > 0 || F && (P.length > 0 || S.length > 0));
      x != f.show && (b["moreTabs.show"] = x), b["moreTabs.showNearAndRecent"] = F, b.recModel = s, this.$setData(b)
    },
    getFilterToast: function(t) {
      var e = this,
        a = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        i = t.detail.bottomFilter,
        r = this.data.searchParams.cabin,
        o = [this.oFlightList, this.oGrabList].map((function(t) {
          return D.default.getFilterFlight(t, i, r, 0, e.firstRender)
        })),
        s = n(o, 2),
        c = s[0],
        d = s[1],
        h = [this.oKKList, this.oKTList].map((function(t) {
          return D.default.getFilterFlight(t, i, r, 1, e.firstRender)
        })),
        f = n(h, 2),
        u = f[0],
        g = f[1],
        p = c.length + d.length + u.length + g.length;
      if (!a) return p;
      p || l.default.showToast("筛选无结果啦，删除一些条件试试");
      var m = this.selectComponent("#filterComponent");
      m && m.filterNoResult(!p)
    },
    renderTotalFilter: function(t, e, a, i) {
      var r = this,
        s = this.data,
        c = s.sortParams,
        d = s.bottomFilter,
        h = void 0 === d ? {} : d,
        f = s.kkSerFilter,
        u = s.kkNewSerFilter,
        g = s.pageData.perPageNum,
        p = s.listModel,
        m = s.searchParams,
        b = s.justDirect,
        k = s.noSharing,
        v = (s.abModel, s.isShowBaggageInCard);
      s.kkAbModel, h = h || {};
      var w = m.cabin,
        T = {
          sortParams: c,
          bottomFilter: h,
          kkSerFilter: f,
          kkNewSerFilter: u,
          justDirect: b,
          noSharing: k,
          isShowBaggageInCard: v
        },
        y = wx.tcUtil.get(h, "filterData.flightPrefer", []);
      T.isShowBaggageInCard = y.indexOf("11") > -1, c.hasFilter = h.checks && h.checks.length > 0;
      var P = l.default.clone(this.data.bottomFilter);
      if (P && P.filterData && (P.filterData.flyTimes = [], P.filterData.fsd = []), t) {
        var C = [this.oKKList, this.oKTList].map((function(e, a) {
            return D.default.getSortFilterFlight({
              list: e,
              sortConfig: c,
              filterConfig: h,
              isHighCabin: w,
              isTransfer: t,
              firstRender: r.firstRender,
              avParams: {
                pt: wx.tcUtil.get(r.data, "searchParams.takeChildOrBaby", 0),
                abModel: o({}, r.data.abModel, r.data.kkAbModel)
              }
            })
          })),
          S = n(C, 2),
          F = S[0],
          x = S[1];
        !a && x && x.length && x.forEach((function(t) {
          var e = wx.tcUtil.get(t, "newLps.bts", []);
          if (e.length) {
            var a = D.default.getBestLabelByTt(t, r.data.bottomFilter, 21, "min"),
              i = e.findIndex((function(t) {
                return 21 == t.tt
              }));
            a && i >= 0 && (e[i] = a)
          }
        })), this.data.sortParams.def && this.mhTCTopCount && !this.data.abModel.tcTopAB && (F = D.default.setTopKKMHTCFlight(F, this.mhTCTopCount)), this.kkNewSerFilterData && this.kkNewSerFilterData.length ? (D.default.getKKNewServiceFilterFlight(F, u.kkFilters), T.kkNewSerFilter = u) : T.kkNewSerFilter = {
          kkFilters: []
        }, this.data.listModel.filterNum = p.filterNum + F.length + x.length, T.transferFlightArr = F, T.transferTrainArr = x, T["flightNum.transfer"] = this.data.flightNum.transfer, T["listModel.filterNum"] = this.data.listModel.filterNum, this.$setData(T)
      } else {
        var A = [this.oFlightList, this.oGrabList].map((function(e, a) {
            return D.default.getSortFilterFlight({
              list: e,
              sortConfig: c,
              filterConfig: h,
              isHighCabin: w,
              isTransfer: t,
              firstRender: r.firstRender,
              hsf: 0 == a,
              avParams: {
                pt: wx.tcUtil.get(r.data, "searchParams.takeChildOrBaby", 0),
                abModel: r.data.abModel
              }
            })
          })),
          L = n(A, 2),
          N = L[0],
          B = L[1];
        !a && N && N.length && N.forEach((function(t, e) {
          var a = wx.tcUtil.get(t, "newLps.bts", []);
          if (a.length) {
            var i = D.default.getBestLabelByTt(t, r.data.bottomFilter, 21, "min"),
              o = a.findIndex((function(t) {
                return 21 == t.tt
              }));
            i && o >= 0 && (a[o] = i);
            var n = D.default.getBestLabelByTt(t, r.data.bottomFilter, 24, "max"),
              s = a.findIndex((function(t) {
                return 24 == t.tt
              }));
            n && s >= 0 && (a[s] = n)
          }
        })), this.cacheId || (this.data.listModel.filterNum = N.length + B.length, this.noPage = N.length <= g && B.length <= g), N = D.default.getPageList(N, g), B = D.default.getPageList(B, g), this.flightListUsefulData = {
          flightList: N,
          grabList: B
        }, this.noPage ? (T.flightListArr = N.lists, T.grabListArr = B.lists, T["scrollConf.hasmore"] = !1) : this.loaderMoreFn(1), T.filterHighCabin = this.checkFilterHaveHighCabins(), this.$setData(T), a || (this.bottomLinkTopFilter(), this.bottomLinkTransferFilter())
      }
    },
    loaderMoreFn: function(t) {
      var e = this,
        a = e.flightListUsefulData,
        i = a.flightList,
        r = a.grabList,
        o = {
          "scrollConf.hasmore": !0
        },
        n = i.page + r.page;
      if (0 !== n) {
        if (1 == t && (o.flightListArr = [], o.grabListArr = []), t > n) return o["scrollConf.hasmore"] = !1, void e.$setData(o);
        var s = [i, r],
          c = [e.chunkDataType.flight_straight, e.chunkDataType.flight_grab];
        e.page = t + function t(a, i, r, o) {
          var n = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
            s = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (!a.length) return e.$setData(o), s;
          var c = a.shift(),
            l = i.shift();
          if (r <= c.page) {
            s += 1;
            var d = c.lists[r - 1];
            if (n += d.length, 1 == r ? o[l] = [d] : o[l + "[" + (r - 1) + "]"] = d, n >= e.data.pageData.perPageNum) return e.$setData(o), s;
            r += 1
          }
          return t(a, i, r -= c.page, o, n, s)
        }(s, c, t, o)
      } else e.$setData({
        "scrollConf.hasmore": !1,
        flightListArr: [],
        grabListArr: []
      })
    },
    refreshPageWatch: function(t, e) {
      this.closeActionSheet(), this.$setData({
        "actionSheet2.show": !1
      });
      var a = D.default.getNewPassInfo(this.data.searchParams);
      if (s.default.inflated) this.initFlightData(), s.default.inflated = !1;
      else if (t && t.date && t.childticket) this.initReSearch(t);
      else if (a) {
        var i = o({}, this.originUrlParams, a);
        this.initReSearch(i)
      } else {
        var r = s.default.b1RefreshTime;
        (new Date).getTime() - r - this.refreshTimeConf > 0 || e ? this.initFlightData() : "reservePage" == this.backPage && this.getLowPriceReserve(this.data.searchParams, this.originUrlParams)
      }
    },
    forceRefreshPage: function() {
      this.refreshPageWatch(null, 1)
    },
    fetchFTData: function(t) {
      return this.ds.requestPromise(this.URI.book1UrlApi.fetchTFList, t)
    },
    dealFTData: function(t) {
      var e = wx.tcUtil.get(t, "[1].body", {}) || {},
        a = e.b1_rec_pos,
        i = e.fps,
        r = e.ftps,
        o = e.doc,
        n = e.fs,
        s = void 0 === n ? [] : n,
        c = e.tabs,
        d = void 0 === c ? [] : c,
        h = e.lp,
        f = void 0 === h ? 0 : h,
        u = e.ms,
        g = void 0 === u ? "" : u,
        p = e.moretabsseq,
        m = e.cls,
        b = void 0 === m ? [] : m,
        k = (e.filters, e.cfs),
        v = void 0 === k ? [] : k,
        w = e.gtctop,
        T = void 0 === w ? 0 : w,
        D = (e.tId, e.moretabsab),
        y = e.aBTests,
        P = e.ccfs,
        C = void 0 === P ? [] : P,
        S = e.comboConfigs;
      this.data.b1RecPos = a || 2, C = C || [], this.kkNewSerFilterData = [], this.data.kkNewSerFilter = {
        kkFilters: []
      }, this.kkRequestId = wx.tcUtil.get(t, "[1]._tracerid", ""), this.cacheApiTracerId.kkApi = this.kkRequestId, y = y || {};
      s.length && (v && v.length && (this.kkNewSerFilterData = l.default.clone(v), this.data.kkNewSerFilter = {
        kkFilters: v
      }), this.getTransferBottomFilter(s, d)), this.mhTCTopCount = T, this.oKKList = i || [], this.oKTList = r || [], "BYXLCWC" == this.data.searchParams.frompage && (this.oKTList = []), this.data.flightNum.transfer = this.oKKList.length + this.oKTList.length, this.data.flightNum.kkTransfer = this.oKKList.length, f && (this.data.priceModel.all && f < this.data.priceModel.all || !this.data.priceModel.all) && (this.data.priceModel.all = f), this.data.priceModel.tf = f, this.moreTravelTrainAB = D, !this.data.flightNum.direct && this.data.flightNum.transfer && (this.data.bottomFilter = this.linkageAirCompanys(this.data.bottomFilter));
      var F = this.kkTopProcess();
      F.length && (this.renderTotalFilter(0), this.b1TrackEntry("2", F)), this.renderTotalFilter(1), this.transferMs = g, this.moreTabsSeq = p;
      var x = {},
        A = "";
      o && (A = o.book1doc || "", (x = l.default.clone(o)).transfer = b.some((function(t) {
        return "fcfr" === t.code
      })) ? o.book1 : ""), this.$setData({
        kkAbModel: {},
        b1RecPos: this.data.b1RecPos,
        priceModel: this.data.priceModel,
        labelConfig: x,
        isKkProcessing: !1,
        book1Doc: A,
        transferFilters: [],
        comboConfigs: S
      }), C.length && this.bottomLinkTransferFilter(C)
    },
    getTransferBottomFilter: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        e = arguments[1],
        a = this.data,
        i = a.bottomFilter,
        r = void 0 === i ? {} : i,
        o = a.searchParams,
        n = r.list,
        s = void 0 === n ? [] : n,
        c = r.tabs,
        l = void 0 === c ? [] : c;
      if (s && s.length) {
        if (t && t.length) {
          var d = !0,
            h = !1,
            f = void 0;
          try {
            for (var u, g = function() {
                var t = u.value,
                  e = s.find((function(e) {
                    return e.ft == t.ft
                  }));
                e ? 50 == t.ft ? t.newfs && t.newfs.length && t.newfs.forEach((function(t) {
                  var a = e.newfs.findIndex((function(e) {
                    return e.ft == t.ft
                  }));
                  if (a > -1) {
                    var i = e.newfs[a].fis;
                    e.newfs[a].fis = wx.tcUtil.uniqueObj(i.concat(t.fis), "fc")
                  } else {
                    e.newfs.push(t);
                    var r = [];
                    [4, 5, 9, 10].forEach((function(t) {
                      var a = e.newfs.filter((function(e) {
                        return e.ft == t
                      }));
                      a.length && r.push(a[0])
                    })), e.newfs = r
                  }
                })) : e.fis = wx.tcUtil.uniqueObj(e.fis.concat(t.fis), "fc") : s.push(t)
              }, p = t[Symbol.iterator](); !(d = (u = p.next()).done); d = !0) g()
          } catch (t) {
            h = !0, f = t
          } finally {
            try {
              !d && p.return && p.return()
            } finally {
              if (h) throw f
            }
          }
        }
        if (e && e.length) {
          var m = l.map((function(t) {
              return t.type
            })),
            b = !0,
            k = !1,
            v = void 0;
          try {
            for (var w, T = e[Symbol.iterator](); !(b = (w = T.next()).done); b = !0) {
              var y = w.value; - 1 == m.indexOf(y.type) && l.push(y)
            }
          } catch (t) {
            k = !0, v = t
          } finally {
            try {
              !b && T.return && T.return()
            } finally {
              if (k) throw v
            }
          }
        }
        r.list = s, r.tabs = l
      } else r.list = t, r.tabs = e;
      var P = r.tabs.find((function(t) {
          return 6 == t.type
        })),
        C = r.list.find((function(t) {
          return 6 == t.ft && t.fts && t.fts.length
        }));
      if (P && C && (P.hasLabel = !0), !this.oFlightList.length && this.firstBook1 && t.length) {
        var S = D.default.getHigherCabinListAndEconomyCabinList(t, o.cabin);
        S.length && (this.data.bottomFilter = D.default.updateCabinBottomFilter(r, S))
      }
      this.getCheckedData(r.list, r.tabs)
    },
    hasOnlyDirectFilter: function() {
      return this.data.bottomFilter && this.data.bottomFilter.list && this.data.bottomFilter.list.length ? !!this.data.bottomFilter.list.find((function(t) {
        return 7 == t.ft && t.fis && t.fis.length && t.fis.find((function(t) {
          return 5 == t.fc
        }))
      })) : void 0
    },
    kkTopProcess: function() {
      if (this.oFlightList.find((function(t) {
          return 1 == t.it || 3 == t.it || 4 == t.it
        })) || "BYXLCWC" == this.data.searchParams.frompage) return [];
      var t = [],
        e = [];
      this.oKKList = this.oKKList || [];
      var a = "";
      if (this.oKKList.length)
        if (0 === this.data.flightNum.direct) this.oKKList.forEach((function(i) {
          i.topClass ? (!a && (a = "noDirectKkToDirect"), i.noDirectKkToFlight = 1, t.push(i)) : e.push(i)
        }));
        else {
          this.oKKList.find((function(t) {
            return t.hp
          })) ? this.oKKList.forEach((function(i) {
            i.hp ? (!a && (a = "lessDirectInsertKk"), i.lessDirectInsertKk = 1, t.push(i)) : e.push(i)
          })) : this.oKKList.forEach((function(a) {
            a.topClass ? t.push(a) : e.push(a)
          })), this.kkToFlight = t.length ? 1 : 0
        } var i, r = {
        showFilterBubble: !1,
        filterBubbleText: "",
        showFilterBubbleAnimation: !1
      };
      if (t.length && (this.oFlightList = this.oFlightList || [], (i = this.oFlightList).push.apply(i, t), this.oKKList = e, "lessDirectInsertKk" === a)) {
        var n = t.length,
          c = [],
          l = [];
        t.forEach((function(t) {
          var e = t.lps && t.lps.sort((function(t, e) {
            return t.atp - e.atp
          }))[0] || {};
          e.td = t.td, e.rts && e.rts.length && e.rts.forEach((function(t) {
            l.push(t.td)
          })), c.push(e)
        }));
        var d = c.sort((function(t, e) {
          return t.atp - e.atp
        }))[0];
        this.lessDirectInsertKkTrack = {
          num: n,
          lp: d.atp,
          rts: l.join("/"),
          td: d.td,
          dirnum: this.data.flightNum.direct
        };
        var h = void 0 === s.default.showFilterBubble || s.default.showFilterBubble;
        this.hasOnlyDirectFilter() && (r = {
          showFilterBubble: h,
          filterBubbleText: "仅看直飞",
          showFilterBubbleAnimation: !h
        })
      }
      var f = {
        footerExtra: o({}, this.data.footerExtra, r)
      };
      return f.hasInsertFlight = !!t.length, a && (f["" + a] = !0), this.$setData(f), t || []
    },
    fetchRecData: function(t) {
      return "BYXLCWC" == this.data.searchParams.frompage ? Promise.resolve() : this.ds.requestPromise(this.URI.book1UrlApi.fetchRecList, t)
    },
    dealRecData: function(t) {
      var e = this.data,
        i = e.searchParams,
        r = e.flightNum,
        o = e.bottomFilter,
        n = e.sortParams,
        c = D.default.getAirList(o.list),
        l = wx.tcUtil.get(t, "[1].body", {}),
        d = l || {},
        h = d.multipleSceneRecommends,
        f = (d.common_activity, d.search_rp, d.limitChallenge),
        g = d.com_rec_title,
        p = d.stu_page_url,
        m = d.logo_version,
        b = void 0 === m ? "" : m,
        k = (d.historyTrend, d.abCollections);
      this.processAbTests(k || []), this.cacheApiTracerId.recApi = wx.tcUtil.get(t, "[1]._tracerid", ""), this.data.logoV != b && (this.data.logoV = b, wx.tcfw.setStorageSync(u.STORAGE_KEY.flight_logo_v, b), this.$setData({
        logoV: b
      })), s.default.logoV = b;
      var v = this.initPosRecData(l),
        w = this.getPosRecList(h, r.direct),
        y = w.products,
        P = w.userTags,
        C = this.posRecHandler(y, v, i, c, g, p),
        S = D.default.posSortHandler(C.A),
        F = D.default.posSortHandler(D.default.filterAssignPos(C.B, 0, "c")),
        x = D.default.posSortHandler(D.default.filterAssignPos(C.B, 0, "e")),
        A = {
          posList: [].concat(a(S), a(F), a(x)),
          userTags: P,
          hideRec: D.default.checkHideRecHandler(o.filterData, n),
          limitChallenge: 1 != this.data.isGuest && f && 1 == f.display && f.activiteCode ? f : null
        };
      if (D.default.showPosC(r.direct, x) && C.C.length) {
        var L = D.default.posSortHandler(C.C);
        A.posList = [].concat(a(A.posList), a(L))
      }
      A.hideList = A.posList.map((function(t) {
        return t.name
      }));
      var N = !1;
      if (v.notice && v.notice.length > 0) {
        this.allNotice = v.notice[0];
        var B = T.default.getOutNotices(v.notice[0]);
        A.notice = B, this.data.recModel.notice = A.notice, this.data.recModel.notice && this.data.recModel.notice.length && this.data.firstStrongWarn && (N = this.data.recModel.notice.filter((function(t) {
          return 1 == t.pu
        })).length > 0);
        var M = B.map((function(t) {
          return t.t
        })).join("、");
        this.htTrackB1(70, {
          s: M
        })
      }
      this.handleForcePopPriority("notice", N), v.nearFlight ? (A.nearFlight = v.nearFlight, A.nearFlightTabs = v.nearFlightTabs) : v.near && (A.near = v.near.map((function(t, e) {
        return e > 1 && (t.itemHidden = !0), t
      }))), v.airportDelay && (A.airportDelay = v.airportDelay), v.recentDirectFlight ? (A.recentDirectFlight = v.recentDirectFlight, A.recentDirectFlightTabs = v.recentDirectFlightTabs) : v.recentDirect && v.recentDirect.length && (A.recentDirect = v.recentDirect.map((function(t) {
        return t.sDate = wx.tcDate(t.d).format("M月D日"), t.w = wx.tcDate(t.d).format("ddd"), t
      }))), this.data.recModel = A, this.$setData({
        pckCabins: this.data.pckCabins,
        firstStrongWarn: this.data.firstStrongWarn,
        "sortParams.reserved": !!(v.reservation && v.reservation.length && v.reservation[0].rsv)
      })
    },
    handleForceOpenNotice: function() {
      var t = this.data.recModel.notice,
        e = t.map((function(t) {
          return t.t
        })).join("、");
      this.data.firstStrongWarn = !1, this.showNoticeDetail(null, {
        list: t
      }), this.htTrackB1(72, {
        s: e
      })
    },
    getPosRecList: function(t, e) {
      var a = t && t.length ? t[0] : {},
        i = a.products,
        r = a.userTags,
        o = i && i.length ? i : l.default.clone(y.default.recSysConfig);
      return e || (o = o.filter((function(t) {
        return "A" == t.pos || "B" == t.pos && 0 == t.num
      }))), {
        userTags: r && r.length ? r[0] : "",
        products: o.sort((function(t, e) {
          return t.num - e.num
        }))
      }
    },
    initPosRecData: function(t) {
      var e = t || {},
        a = e.rcmds,
        i = e.common_activity,
        r = e.voucher,
        o = {
          Near: "near",
          Mileage: "mileage",
          RoundTrip: "roundTrip",
          AirportDelay: "airportDelay",
          NoticeGroup: "notice",
          Reservation: "reservation",
          Airways: "airWays",
          RecentDirect: "recentDirect",
          PositionCity: "positionCity",
          RecentDirectFlight: "recentDirectFlight",
          NearFlight: "nearFlight"
        },
        n = {
          nearFlightTabs: [],
          recentDirectFlightTabs: []
        };
      return a && a.length && (this.pckFlightProcess(a), a.map((function(t) {
        "RecentDirectFlight" === t.c ? n.recentDirectFlightTabs = t.topTabs || [] : "NearFlight" === t.c && (n.nearFlightTabs = t.topTabs || []), o[t.c] && (n[o[t.c]] = t.d)
      }))), n.near && n.near.length && (n.near = T.default.initNearData(n.near, this.data.searchParams)), this.data.flightNum.direct && n.airportDelay && n.airportDelay.length && n.near && n.near.length && (n.airportDelay[0].near = l.default.clone(n.near[0])), n.marketData = (0, w.getMarketData)(i, r, "book1"), n
    },
    getPckFlight: function(t) {
      var e = null,
        a = (t || []).find((function(t) {
          return "Book1RecommendPackageProduct" === t.c
        }));
      if (wx.tcUtil.get(a, "d[0].products.length", 0)) {
        var i = a.d[0];
        i.product = i.products[0], i.isPck = !0, e = i
      }
      return e
    },
    pckFlightProcess: function(t) {
      var a = this.data,
        i = a.flightListArr,
        r = void 0 === i ? [] : i,
        o = a.b1RecPos,
        n = a.abModel,
        s = void 0 === n ? {} : n,
        c = this.oFlightList || [],
        l = this.getPckFlight(t);
      if (!this.hasInsertPck() && l && c.length && r.length) {
        s.pckFlightFilter && this.oFlightList.push(l);
        var d = this.filterInsertPckList(l);
        if (d && d.length) {
          var h = c.some((function(t) {
            return 1 == t.it || 3 == t.it || 4 == t.it
          }));
          if (1 == o || 2 == o && !h) r[0] && (r[0].unshift(l), this.setData(e({}, "flightListArr[0]", r[0])));
          else if (2 == o && h) {
            var f = null;
            if (r.forEach((function(t, e) {
                t.forEach((function(t, a) {
                  (1 == t.it || 3 == t.it || 4 == t.it) && (f = {
                    pageIndex: e,
                    flightIndex: a
                  })
                }))
              })), f) {
              var u = f,
                g = u.pageIndex,
                p = u.flightIndex;
              r[g] && (r[g].splice(p + 1, 0, l), this.setData(e({}, "flightListArr[" + g + "]", r[g])))
            }
          }
        }
      }
    },
    hasInsertPck: function() {
      var t = this.data.flightListArr;
      return (void 0 === t ? [] : t).some((function(t) {
        return t.some((function(t) {
          return t.isPck
        }))
      }))
    },
    filterInsertPckList: function(t) {
      if (!t) return [];
      var e = [t],
        a = l.default.clone(e),
        i = this.data,
        r = i.bottomFilter,
        o = void 0 === r ? {} : r,
        n = i.searchParams.cabin;
      return (o = o || {}) && o.checks && o.checks.length && (a = D.default.getFilterFlight(e, o, n, 0, this.firstRender)), a
    },
    posRecHandler: function(t, e, a, i, r, o) {
      for (var n = this, s = this.data, c = s.priceModel.direct, l = s.pageData, d = e.near, h = e.roundTrip, f = (e.airWays, e.marketData, e.recentDirect), u = e.positionCity, g = e.nearFlight, p = e.recentDirectFlight, m = {
          A: [],
          B: [],
          C: []
        }, b = 0; b < t.length; b++) {
        var k = t[b],
          v = "b1_" + k.name;
        ! function() {
          switch (k.name) {
            case "ZHN":
              var t = [];
              f && f.length ? t.push({
                type: "zf",
                list: f.slice(0, 1)
              }) : p && p.length && t.push({
                type: "zf",
                list: p.slice(0, 1)
              });
              var e = D.default.getRoundTripLow(c, h, k.name, a.date);
              e && e.length && t.push({
                type: "wf",
                list: e
              });
              var i = [];
              d && d.length ? i = d.map((function(t) {
                return {
                  type: "lj",
                  list: [t]
                }
              })).slice(0, 2 == t.length ? 1 : 2) : g && g.length && (i = g.map((function(t) {
                return {
                  type: "lj",
                  list: [t]
                }
              })).slice(0, 2 === t.length ? 1 : 2)), t = i.concat(t), u && u.length && t.unshift({
                type: "dw",
                list: u.slice(0, 1)
              });
              var o = 0;
              t.forEach((function(t) {
                t.list.forEach((function() {
                  o++
                }))
              })), k.data = {
                subTitle: r || "超多省钱方案都在这里哦！",
                date: wx.tcDate(a.date).format("MM-DD ddd"),
                comList: t,
                itemLens: o,
                price: c
              }, k.tName = v;
              break;
            case "GJTJ":
              k.tName = v;
              var s = a.dcn,
                m = void 0 === s ? "" : s,
                b = a.ofromcitycode,
                w = void 0 === b ? "" : b,
                T = a.otocitycode,
                y = a.acn,
                P = void 0 === y ? "" : y,
                C = a.date,
                S = void 0 === C ? "" : C,
                F = a.refid,
                x = void 0 === F ? "" : F;
              k.data = {
                tid: l.traceId,
                dcn: m,
                dc: w,
                acn: P,
                ac: T,
                dt: S,
                lowPrice: n.data.priceModel.direct,
                refId: x || M.globalData.wxrefid || 0
              }
          }
        }(), ["A", "B", "C"].indexOf(k.pos) > -1 && m[k.pos].push(k)
      }
      return m
    },
    getRecPackageFlight: function(t) {
      var e = wx.tcUtil.get(t, "d[0]", null);
      if (e) {
        var a = wx.tcUtil.get(e, "products[0]", null);
        if (a) return e.product = a, delete e.products, e
      }
      return null
    },
    layerYxPcksBookFun: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              (i = e.selectComponent(".pckFlight")) && i.layerYxPcksBookFun2(t), t && t.detail && t.detail.pos && e.htTrackB1wb(215, t.detail);
            case 3:
            case "end":
              return a.stop()
          }
        }), a, e)
      })))()
    },
    tapDirectBookAuxFlight: function() {
      var t = this;
      return i(c.default.mark((function e() {
        var a;
        return c.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (e.t0 = t.checkPageStayPop, !e.t0) {
                e.next = 5;
                break
              }
              return e.next = 4, t.checkPageStayPop();
            case 4:
              e.t0 = e.sent;
            case 5:
              if (!e.t0) {
                e.next = 8;
                break
              }
              return e.abrupt("return");
            case 8:
              (a = t.selectComponent(".pckFlight")) && a.directBookAuxFlight();
            case 10:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    layerBookFun: function(t) {
      var e = t.detail,
        a = e.c,
        i = (e.ci, e.t, a.tsps.map((function(t) {
          return t.tag
        }))),
        r = this.selectComponent(".pckFlight");
      r && r.directBookAuxFlight({
        tags: i
      })
    },
    requireAsync: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i;
        return c.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return i = null, e.prev = 1, e.next = 4, l.default.importAsync(t);
            case 4:
              if (i = e.sent, !wx.tcValidate.isempty(i)) {
                e.next = 8;
                break
              }
              throw i = null, new Error("加载资源失败");
            case 8:
              e.next = 13;
              break;
            case 10:
              e.prev = 10, e.t0 = e.catch(1), l.default.showToast("获取数据失败，请重试！");
            case 13:
              return e.abrupt("return", i);
            case 14:
            case "end":
              return e.stop()
          }
        }), a, e, [
          [1, 10]
        ])
      })))()
    },
    getVisCabin: (r = i(c.default.mark((function t(e, a) {
      var i;
      return c.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, this.requireAsync("../../order/jscommon/commonScript.js");
          case 2:
            (i = t.sent) && i.getVisCabinsApi2 && i.getVisCabinsApi2.call(this, e, a);
          case 4:
          case "end":
            return t.stop()
        }
      }), t, this)
    }))), function(t, e) {
      return r.apply(this, arguments)
    }),
    checkYxDetail: function() {
      var t = i(c.default.mark((function t(e) {
        var a, i, r, n, s, l, d, h, f, u, g, p;
        return c.default.wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (t.t0 = this.checkPageStayPop, !t.t0) {
                t.next = 5;
                break
              }
              return t.next = 4, this.checkPageStayPop();
            case 4:
              t.t0 = t.sent;
            case 5:
              if (!t.t0) {
                t.next = 8;
                break
              }
              return t.abrupt("return");
            case 8:
              return a = e.detail, i = a.ci, r = a.c, n = a.pl, s = void 0 === n ? 1 : n, l = this, wx.showLoading({
                title: "省钱机票加载中",
                mask: !0
              }), r.pto || (d = r.mts && r.mts.length ? r.mts.find((function(t) {
                return 1 == t.tt
              })) : null) && (r.pto = [d]), r.dp && r.dp.tp || (r.dp.tp = wx.tcUtil.get(r, "product.salePrice", null), r.dp.pn = wx.tcUtil.get(r, "product.productName", "")), h = wx.tcUtil.get(r, "tag[0]", wx.tcUtil.get(r.tsps, "[0].tag", "")), f = {
                routeType: 1,
                tag: h,
                insRichText: !0
              }, t.next = 17, this.requireAsync("../../order/views/vbook1_5/apiService.js");
            case 17:
              return u = t.sent, t.next = 20, this.requireAsync("../../order/jscommon/commonScript.js");
            case 20:
              g = t.sent, p = g.createFooterPriceModel.call(this, {
                c: r
              }), u && (u.default && u.default.getYxDetailApi(f, (function(t) {
                wx.hideLoading();
                var e = wx.tcUtil.get(r, "product.salePrice", 0),
                  a = e ? r.dps && r.dps.mdp || r.app || r.atp : 0;
                p.basePrice = e ? a : r.$oap || wx.tcUtil.get(t, "packagePrice", 0), t ? l.setActionSheet(s, {
                  show: !0,
                  name: "slot",
                  actionContentStyle: ";padding:0;",
                  footerStyle: "min-height:130rpx;",
                  transitionStyle: ";height:86vh;",
                  tName: "YX_PCKS_DETAIL_LAYER_N",
                  tData: o({
                    cabin: r,
                    index: i,
                    secPop: "2" == s,
                    originPrice: t.allPrice,
                    products: t.products,
                    lastTicket: r.not,
                    tt: 1
                  }, p)
                }) : g && g.defaultYxDetail.call(l, r, i, s, p)
              })), this.htTrackB1wb(215, {
                pos: "2",
                c: r
              }));
            case 23:
            case "end":
              return t.stop()
          }
        }), t, this)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(),
    showBWAgreement: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.next = 2, e.requireAsync("../../order/jscommon/commonScript.js", "", t);
            case 2:
              (i = a.sent) && i.showBWAgreement.call(e, t);
            case 4:
            case "end":
              return a.stop()
          }
        }), a, e)
      })))()
    },
    setActionSheet: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
        a = arguments[1],
        i = arguments[2],
        r = ["", "actionSheet", "actionSheet2", "actionSheet3"][t || 0];
      r && this.$setData(e({}, "" + r, a), (function() {
        i && i()
      }))
    },
    closeX: function(t) {
      1 == (t = t || 2) && (t = ""), this.$setData(e({}, "actionSheet" + t, {}))
    },
    closeActionSheet2: function() {
      this.closeAs(2)
    },
    closeActionSheet3: function() {
      this.closeAs(3)
    },
    changePkgs: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i, r, n;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (a.t0 = e.checkPageStayPop, !a.t0) {
                a.next = 5;
                break
              }
              return a.next = 4, e.checkPageStayPop();
            case 4:
              a.t0 = a.sent;
            case 5:
              if (!a.t0) {
                a.next = 8;
                break
              }
              return a.abrupt("return");
            case 8:
              i = t.detail || {}, r = e.data.abModel, i.tag = i.tag || [], (n = {
                t: 28,
                tags: i.tag.slice(0, 1),
                rt: 1
              }).ABTests = e.addABTestsParams(), e.getVisCabin(n, (function(t) {
                if (e.changeStartTime = Date.now(), !t.length) return l.default.showToast("网络异常，请稍后再试");
                var a = {};
                "C" == r.changePckAB ? a = {
                  name: "选服务 优享飞",
                  tName: "YX_PCKS_LAYER_N",
                  contentStyle: ";padding:0 0 40rpx 0;"
                } : "D" == r.changePckAB && (a = {
                  name: "slot",
                  tName: "YX_PCKS_LAYER_N3",
                  contentStyle: ";padding:0 0 40rpx 0;",
                  transitionStyle: ";background:#EFF1F4;",
                  footerStyle: "background: #EFF1F4;"
                }), e.setActionSheet(1, o({}, a, {
                  show: !0,
                  dragClose: !0,
                  tData: {
                    abModel: r,
                    ci: [i],
                    cabins: t
                  }
                })), e.htTrackB1wb(216, t)
              }));
            case 14:
            case "end":
              return a.stop()
          }
        }), a, e)
      })))()
    },
    pckTrackHT: function(t) {
      var e = t.detail,
        a = e.id,
        i = e.ext;
      this.htTrackB1wb(a, o({}, i, {
        recApiTrackId: this.cacheApiTracerId.recApi,
        strategyId: s.default.recommendStrategyId
      }))
    },
    loaderMore: wx.tcUtil.debounce((function() {
      var t = this.data,
        e = t.showTrains,
        a = t.showTransfers;
      this.noPage ? (e.length || a.length) && this.loaderMoreTrainsFn() : this.loaderMoreFn(this.page)
    }), 200),
    searchFinishHandler: function() {
      var t = this;
      return i(c.default.mark((function e() {
        var a, i, r, o, n, l, d, h, f, u, g, p, m, b, k, v, w, T, y, P, C, S, F, x, A, L, N, B, M;
        return c.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = t.data, i = a.searchParams, r = a.pageData, r.loading, r.navTop, o = a.priceModel, n = a.abModel, l = a.recModel, d = l.near, h = l.recentDirect, f = l.nearFlight, u = l.recentDirectFlight, g = a.transferFlightArr, p = void 0 === g ? [] : g, m = a.transferTrainArr, b = void 0 === m ? [] : m, k = a.flightNum, v = a.flightListArr, w = a.conf, T = a.showBottom, a.kkAbModel, a.b1RecPos, a.hasInsertFlight, y = a.bottomFilter, P = {}, "BYXLCWC" == i.frompage && (P["listModel.searchStatus"] = 0), t.originUrlParams.lowp && t.firstRender && t.showLowerToast(t.originUrlParams.lowp, o.all), i.fromNear && T && t.getNearTrainData(), !(b.length || f && f.length || d && d.length) || ("A" !== t.moreTravelTrainAB || b.length && (f && f.length || d && d.length)) && "B" !== t.moreTravelTrainAB) {
                e.next = 10;
                break
              }
              return e.next = 8, t.getTrainWithMoreTravel();
            case 8:
              e.next = 11;
              break;
            case 10:
              t.oFlightList.length || t.noDataTrack();
            case 11:
              P.moreTabs = D.default.getMoreTabsData(i, t.data.recModel, p, b, t.moreTabsSeq, 1 == t.data.positionRecommendClicked, t.moreTravelTrainAB, t.data.showMoreTravelTrains, n, y), n.ljAB && (P.moreTabs.show = p.length || b.length || P.moreTabs.showNearAndRecent), delete t.moreTabsSeq, (C = t.checkSearchNoResult(P.moreTabs.show)) && (P["listModel.searchStatus"] = C), 0 == t.oFlightList.length && 0 == t.oGrabList.length && 0 == t.oKKList.length && 0 == t.oKTList.length && (P.showBottom = !1), i.fromNear && setTimeout((function() {
                t.$setData({
                  "sortParams.trainFlight": ""
                })
              }), 5e3), t.firstRender && (t.firstRender = !1), P.scopeData = {
                service_type: 10,
                from_city: i.dcn + "市" || "",
                to_city: i.acn + "市" || ""
              }, S = wx.tcDate(i.date).isBefore(wx.tcDate().add(60, "day")), F = C && S, P["pageData.loading"] = !!F, wx.tcValidate.isempty(P) || t.$setData(P), t.showNearDirTips(o.direct), s.default.b1RefreshTime = (new Date).getTime(), F ? wx.nextTick((function() {
                t.getTrainWithNoResult()
              })) : t.loadCarPool(), s.default.readSortConfig = !1;
              try {
                if (t.sfi = D.default.handleSFTrackData(t.oFlightList || []), t.b1TrackEntry("1"), P.moreTabs.show && t.htTrackB1wb(193, {
                    ac: 4,
                    ttNum: b.length || 0,
                    nNum: d ? d.length : 0,
                    trainNum: t.data.showMoreTravelTrains.length || 0,
                    transferNum: t.data.showMoreTravelTransfers.length || 0
                  }), t.b1TrackEntry("9", {
                    mid: 37,
                    ac: 7,
                    list: t.oKKList
                  }), t.b1TrackEntry("9", {
                    mid: 38,
                    ac: 8,
                    list: t.oKTList
                  }), t.b1TrackEntry("8", {
                    oldDate: t.dateSwitch.oldDate,
                    transferMs: t.transferMs,
                    ac: t.dateSwitch.type || 1
                  }), (t.kkNewSerFilterData && t.kkNewSerFilterData.length || t.data.transferFilters && t.data.transferFilters.length) && t.htTrackB1wb(36, {
                    kkFilters: t.kkNewSerFilterData,
                    isNew: "1",
                    ac: 6,
                    transferCities: t.data.transferFilters
                  }), t.transferMs && delete t.transferMs, x = t.data.recModel, A = x.posList, L = void 0 === A ? [] : A, x.userTags, x.airportDelay, N = x.limitChallenge, L && L.length)
                  for ({
                      HS: "1_5",
                      GNQS: "1_42",
                      ZHN: "1_45"
                    }, B = 0; B < L.length; B++)(M = L[B]) && ("ZHN" == M.name ? t.htTrackB1wb(62, {
                    ac: 1,
                    itd: M.data,
                    direct: k.direct || 0
                  }) : "GNQS" == M.name && t.htTrackB1wb(56, {
                    ac: 1,
                    t: M.data.title
                  }));
                t.b1TrackEntry("7", {
                  list: f || d || [],
                  recentDirectFlight: u && u.length ? u : [],
                  ac: 1,
                  mid: 28
                }), t.htTrackB1wb(43, {
                  recentDirect: (h && h.length ? h : []).map((function(t) {
                    return {
                      p: t.p,
                      d: t.d
                    }
                  })),
                  recentDirectFlight: u,
                  bottomFilter: y
                }), C && -1 == C.type && t.htTrackB1wb(41), N && t.htTrackB1(95), t.filterLoadTrack(), t.b1TrackEntry("12", {
                  kkList: p,
                  flightNum: k,
                  mid: 83,
                  ac: 1
                }), t.b1TrackEntry("12", {
                  flightList: v.length ? v[0] : [],
                  flightNum: k,
                  mid: 84,
                  ac: 2
                }), t.htTrackB1(118, {
                  spb: w.spb
                }), t.htTrackB1(271, {
                  searchParams: i,
                  flightListArr: v.map((function(t) {
                    return t.map((function(t) {
                      var e = t.fn,
                        a = t.dac,
                        i = t.aac,
                        r = t.dt,
                        o = t.at,
                        n = t.newLps,
                        s = void 0 === n ? {} : n,
                        c = t.atp,
                        l = t.ss,
                        d = t.ms;
                      return {
                        fn: e,
                        dac: a,
                        aac: i,
                        dt: r,
                        at: o,
                        newLps: s,
                        atp: c,
                        ss: l,
                        ms: void 0 === d ? [] : d
                      }
                    }))
                  })),
                  directApiTraceId: t.cacheApiTracerId.directApi
                }), t.b1TrackEntry("236", {
                  flightList: v.length ? v[0] : [],
                  cacheApiTracerId: t.cacheApiTracerId
                })
              } catch (t) {}
            case 29:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    carpoolLoaded: function(t) {
      t.detail.planNum && (this.data.isShowCarpool = !0, this.$setData({
        isShowCarpool: !0
      }))
    },
    loadCarPool: function() {
      var t = this.data,
        e = t.searchParams;
      t.abModel, this.oFlightList.length || this.oKKList.length || this.oKTList.length || this.$setData({
        carpoolParams: {
          date: e.date,
          fromCityName: e.fromCity,
          fromCityCode: e.fromcitycode,
          toCityName: e.toCity,
          toCityCode: e.tocitycode
        }
      })
    },
    getQuickFilterData: function(t, e) {
      var i = this;
      t = l.default.clone(t || []), e = l.default.clone(e || []);
      var r = this.initFilterData().filterName,
        o = [];
      e.forEach((function(e) {
        (e.fis || []).forEach((function(n) {
          n._originFt = e.ft, n.ft = 12 == e.ft ? 2 : e.ft, n._ftName = r[n.ft - 1], n.checked = !1, n.disabled = i.isCurQuickFilterDisabled(n, !0), !o.some((function(t) {
            return t._isHighCabin
          })) && 3 == e.ft && D.default.highCabin.indexOf(n.fc) > -1 && (n._isHighCabin = !0);
          var s = [];
          t.forEach((function(t) {
            50 == t.ft && t.newfs && t.newfs.length ? s.push.apply(s, a(t.newfs)) : s.push(t)
          }));
          var c = s.some((function(t) {
            return n.ft == t.ft && (t.fis || []).some((function(t) {
              return t.fc == n.fc
            }))
          }));
          !n.disabled && n._ftName && n.fd && c && o.push(n)
        }))
      }));
      var n = this.oFlightList.length + this.oGrabList.length > 5;
      this.$setData({
        "quickFilter.list": o,
        "quickFilter.show": o.length > 0 && n
      }), this.quickFilterTrack("1")
    },
    quickFilterChange: function(t) {
      var e = t.detail.item,
        a = e = l.default.clone(e),
        i = a.ft,
        r = a.fc,
        o = a._ftName,
        n = a.checked,
        s = a._isHighCabin,
        c = l.default.clone(this.data.bottomFilter);
      s ? (c = D.default.updateCabinBottomFilter(c, D.default.economyCabin, !1), c = D.default.updateCabinBottomFilter(c, D.default.highCabin, n), n && (c = D.default.removewBaggage(c))) : c = D.default.linkageOther({
        bottomFilter: c,
        ft: i,
        fc: r,
        name: o,
        itemChecked: n
      }), this.getFilterData({
        detail: {
          bottomFilter: c
        }
      }), n && this.quickFilterTrack("2", e)
    },
    quickFilterTrack: function(t, e) {
      var a = wx.tcUtil.get(this.data, "quickFilter.show", !1),
        i = wx.tcUtil.get(this.data, "quickFilter.list", []);
      a && i.length && this.htTrackB1wb(["", 85, 86][t], {
        ac: t,
        list: i,
        fd: e && e.fd
      })
    },
    bottomLinkTopFilter: function() {
      var t = this,
        e = wx.tcUtil.get(this.data, "quickFilter.show", !1),
        a = wx.tcUtil.get(this.data, "quickFilter.list", []);
      if (e && a.length) {
        var i = wx.tcUtil.get(this.data, "bottomFilter.checks", []);
        a.forEach((function(e) {
          if (e.checked = i.some((function(t) {
              var a = t.ft == e.ft && t.fc == e.fc,
                i = e._isHighCabin && 3 == t.ft && D.default.highCabin.indexOf(t.fc) > -1;
              return a || i
            })), e.disabled = t.isCurQuickFilterDisabled(e), 7 == e.ft && "11" == e.fc) {
            var a = i.some((function(t) {
              return 3 == t.ft && D.default.highCabin.indexOf(t.fc) > -1
            }));
            e.hide = a
          }
        })), this.$setData({
          "quickFilter.list": a
        })
      }
    },
    isCurQuickFilterDisabled: function(t) {
      var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        a = t = l.default.clone(t),
        i = a.ft,
        r = a.fc,
        o = a._ftName,
        n = a.checked,
        s = a._isHighCabin,
        c = l.default.clone(this.data.bottomFilter);
      if (n) return !1;
      e && (c = D.default.clearBottomFilter(c, 1)), c = s ? D.default.updateCabinBottomFilter(c, D.default.highCabin, !0) : D.default.linkageOther({
        bottomFilter: c,
        ft: i,
        fc: r,
        name: o,
        itemChecked: !0
      });
      var d = this.getFilterToast({
        detail: {
          bottomFilter: c
        }
      }, !1);
      return 0 === d
    },
    showLowerToast: function(t, e) {
      var a = e && Number(e),
        i = "";
      (t = Number(t)) > a ? i = "太棒了！降价到¥" + a + "赶紧入手吧" : a > t && (i = "价格实时变动，¥" + a + "是当前最低价"), i && l.default.showToast(i, !0, "none", 2500), this.htTrackB1wb(94, {
        lowp: t,
        curPrice: a
      })
    },
    checkSearchNoResult: function(t) {
      return 0 != this.oFlightList.length || 0 != this.oGrabList.length || t ? null : (g.default.report({
        gnjp_no_result: "book1"
      }), {
        type: -1,
        desc: "当前航线暂时没有出行方案哦"
      })
    },
    switchHome: function() {
      this.jump.switchHome({
        tab: 1
      })
    },
    getLowPriceReserve: function(t, a) {
      var r = this;
      return i(c.default.mark((function i() {
        var o, s, l, d, h, f, u, g, p, m;
        return c.default.wrap((function(i) {
          for (;;) switch (i.prev = i.next) {
            case 0:
              if (o = D.default.getAssignRecData(r.data.recModel.posList, "DJ"), s = o.pIndex, l = o.pData, !(s > -1)) {
                i.next = 10;
                break
              }
              return d = {
                occ: a.fromCode,
                dcc: a.toCode,
                uid: r.ds.getUnionId(),
                type: 0,
                channel: 2,
                date: t.date
              }, i.next = 5, r.ds.requestPromise(r.URI.book1UrlApi.getAppointmentResult, d);
            case 5:
              h = i.sent, f = n(h, 2), f[0], (u = f[1]) && (g = u.data, p = u.code, m = u.status, 0 == p && "success" == m && (l.data.show = !(g && g.reserved), r.$setData(e({
                "sortParams.reserved": g && g.reserved
              }, "recModel.posList[" + s + "]", l))));
            case 10:
            case "end":
              return i.stop()
          }
        }), i, r)
      })))()
    },
    closeNearTrainAs: function() {
      this.closeAs(1)
    },
    closeAs: function(t) {
      1 != t && t || (t = "");
      var e = this.selectComponent("#actionSheet" + t);
      e && e.close && e.close()
    },
    closeActionSheet: function(t) {
      this.closeAs();
      var e = (t = t || {}).detail,
        a = this.data.actionSheet.tName || "";
      if (this.data.actionSheet.tData, !this.changeStartTime || "YX_PCKS_LAYER_N" !== a && "YX_PCKS_LAYER_N3" !== a) "confirm" === e && ("PREFERENTIAL_DIALOG" === a ? this.nextBtnClick() : "PREFERENTIAL_DIALOG_T" === a && this.tNextBtnClick());
      else {
        var i = (Date.now() - this.changeStartTime) / 1e3;
        i > 0 && this.htTrackB1wb(215, {
          pos: "0",
          duration: i
        })
      }
    },
    jumpBook1_5: function(t) {
      var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (e && e.redirectUrl) return wx.navigateTo({
        url: e.redirectUrl
      });
      var a = this.data,
        i = a.bottomFilter.filterData,
        r = (a.abModel, a.flightNum),
        o = void 0 === r ? {} : r,
        n = a.priceModel,
        c = void 0 === n ? {} : n,
        l = a.crossCodes,
        d = void 0 === l ? [] : l,
        f = this.originUrlParams || {},
        u = f.cheapflightid,
        g = void 0 === u ? "" : u;
      s.default.clickFlightIsFromTop = e.isFromTop, s.default.clickFlightIndex = e.clickIndex, e.refid = e.refid || this.data.searchParams.refid || M.globalData.wxrefid || 0, e.cabin = 0, d && d.length && (e.crossCodes = JSON.stringify(d)), i && i.cabins && i.cabins.length && (e.cabin = i.cabins.some((function(t) {
        return 1 != t && 4 != t
      })) ? 1 : 0), e.pagefrom = "book1";
      var p = this.data.searchParams.frompage;
      ("BYXWC" == p && 0 == t || "BYXLCWC" == p && 1 == t) && (e.fromtype = 79), this.crossrequestid && (e.crossrequestid = this.crossrequestid);
      var m = h.default.vbook1_5;
      if (2 == t && (e.refid = "1053283671"), g && (e.cheapflightid = g), 1 == t) {
        m = h.default.wbook1_5, e.flightNumber = o.direct || "", e.flightMinPrice = c.direct || "", e.kktraceid = this.getKKTraceId();
        var b = this.data.searchParams;
        b.an && (e.an = b.an, e.bn = b.baby, e.cn = b.cn), e.ffPriceDiscountLabelAB = this.priceDiscountLabelAB || ""
      }
      this.jump.showPage(m, e)
    },
    joinMergeKTBook15: function(t) {
      var e = h.default.wbook1_5;
      t && (t.ffPriceDiscountLabelAB = this.priceDiscountLabelAB || ""), this.jump.showPage(e, t)
    },
    updateHeightRecords: function(t) {
      var e = this;
      this.query = this.query || wx.createSelectorQuery(), this.query.selectAll(".flight_main").boundingClientRect(), this.query.selectAll("#more-travel").boundingClientRect(), this.query.selectAll("#loadAirCraft").boundingClientRect(), this.query.exec((function(a) {
        if (a) {
          var i = n(a || [], 3),
            r = i[0],
            o = void 0 === r ? [] : r,
            s = i[1],
            c = i[2],
            l = wx.tcUtil.get(s, "[0].height", 0),
            d = wx.tcUtil.get(c, "[0].height", 0);
          if (o.length > 1) {
            for (var h = [], f = wx.tcUtil.get(o, "[0].height", 0) + l + (d ? d + 8 : 0), u = [f], g = o.slice(1), p = 0; p < g.length; p++) h[p] = f, f += wx.tcUtil.get(g[p], "height", 0), p < g.length && p > 0 && u.push(u[p - 1] + wx.tcUtil.get(g[p - 1], "height", 0)), e.data.scrollWrapHeight = f;
            e.data.heightRecords = h, e.data.scrollRecords = u, t && t()
          }
        }
      }))
    },
    fixedHandle: function(t) {
      var e = this,
        a = t.detail,
        i = a.isOpenToFixed,
        r = a.tabList;
      r.length > 1 && r[0] && this.$setData({
        "moreTabs.fixedShow": !!i
      }), this.updateHeightRecords((function() {
        e.data.tabList = r
      })), wx.createSelectorQuery().select(".scroll-center").boundingClientRect().exec((function(t) {
        t && t[0] && (e.data.wrapHeight = t[0].height || 0)
      }))
    },
    getScrollViewOffsetTop: function() {
      var t = this,
        e = this.data.scrollViewOffsetTop;
      return new Promise((function(a, i) {
        e ? a(e) : wx.createSelectorQuery().select("#bookListScrollView").boundingClientRect((function(e) {
          var i = e ? e.top : 0;
          t.$setData({
            scrollViewOffsetTop: i
          }), a(i)
        })).exec()
      }))
    },
    setStatus: function(t) {
      t = t || {}, clearTimeout(this.scrollingTimer);
      var e = t.detail || {};
      this.scrolling(e), this.scrollingTimer = setTimeout(function() {
        delete this.scrollingTimer, this.scrollEnd(e)
      }.bind(this), 200)
    },
    scrolling: function(t) {
      var e = this.data.scrolling;
      0 != t.deltaY != e && this.$setData({
        scrolling: !0
      })
    },
    scrollEnd: function(t) {
      this.$setData({
        scrolling: !1
      })
    },
    scrollHandle: function(t) {
      var e = this;
      return i(c.default.mark((function a() {
        var i, r, o, n, s, l, d, h, f, u, g, p;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (i = t.detail.scrollTop, r = e.data, o = r.trainTabFixedState, r.trains, r.trainsTransitData, n = r.heightRecords, s = void 0 === n ? [] : n, l = r.scrollWrapHeight, d = r.wrapHeight, r.abModel, h = r.trainTabList, e.scrollHideSortAb && e.setStatus(t), !(h.length > 1)) {
                a.next = 8;
                break
              }
              return a.next = 6, e.getScrollViewOffsetTop();
            case 6:
              f = a.sent, wx.createSelectorQuery().select("#trainTabs").boundingClientRect((function(t) {
                var a = t ? t.top : 0;
                f >= a && !o ? e.$setData({
                  trainTabFixedState: !0
                }) : a > f && o && e.$setData({
                  trainTabFixedState: !1
                })
              })).exec();
            case 8:
              if (e.clearTimer(), 0 !== s.length) {
                a.next = 11;
                break
              }
              return a.abrupt("return");
            case 11:
              if (u = s.length, g = 0, !(i >= s[0])) {
                a.next = 27;
                break
              }
              p = 0;
            case 15:
              if (!(u > p)) {
                a.next = 27;
                break
              }
              if (p !== u - 1) {
                a.next = 21;
                break
              }
              if (!(i >= s[p])) {
                a.next = 21;
                break
              }
              return g = p, e.callSwitchTab({
                index: g
              }), a.abrupt("break", 27);
            case 21:
              if (!(i >= s[p] && i < s[p + 1])) {
                a.next = 24;
                break
              }
              return l > i + d && (g = p, e.callSwitchTab({
                index: g
              })), a.abrupt("break", 27);
            case 24:
              p++, a.next = 15;
              break;
            case 27:
            case "end":
              return a.stop()
          }
        }), a, e)
      })))()
    },
    callSwitchTab: function(t) {
      var e = t.index,
        a = void 0 === e ? 0 : e,
        i = this.data,
        r = i.tabList,
        o = void 0 === r ? [] : r,
        n = i.moreTabs,
        s = void 0 === n ? {} : n;
      if (a !== this.data.activeTab) {
        this.data.activeTab = a;
        var c = "";
        o.length && o[a] && o[a].t && (c = o[a].t), s.fixedShow && c && this.$setData({
          "moreTabs.type": c
        })
      }
    },
    clearFilter: function() {
      var t = this,
        e = this.data.bottomFilter,
        a = void 0 === e ? {} : e;
      (a = a || {}).filterData && (a.filterData.flightPrefer = []), this.$setData({
        bottomFilter: D.default.clearBottomFilter(a, 1),
        justDirect: !1,
        noSharing: !1
      }, (function() {
        t.renderFilterAndSort()
      })), this.onClearFilter()
    },
    getNearTrainData: function() {
      var t = this;
      return i(c.default.mark((function e() {
        var a, i, r, o, s, l, d, h, f, u, g, p, m, b, k;
        return c.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = t.data.searchParams, i = a.nearType, r = a.nearCity, o = a.nearCityCode, s = a.date, l = a.dcn, d = a.acn, h = a.fromcitycode, f = a.tocitycode, u = {
                dcc: "NO" == i ? o : f,
                acc: "NO" == i ? h : o,
                fromStation: "NO" == i ? r : d,
                toStation: "NO" == i ? l : r,
                trainDate: s.replace(/-/g, ""),
                ticketType: 1
              }, e.next = 5, t.ds.requestPromise(t.URI.book1UrlApi.fetchNTList, u);
            case 5:
              g = e.sent, p = n(g, 2), p[0], m = p[1], b = [], k = [], m && m.body && (b = m.body.traintrips ? m.body.traintrips.trains : [], k = m.body.bustrips || []), t.$setData({
                nearData: {
                  trainList: b,
                  busList: k
                }
              });
            case 13:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    closeDialogAction: function() {
      this.$setData({
        "currentDialog.show": !1
      })
    },
    cancelDialogAction: function() {
      var t = this.data.currentDialog;
      t.cancel && t.cancel()
    },
    confirmDialogAction: function() {
      var t = this.data.currentDialog;
      t.success && t.success()
    },
    showNearDirTips: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      if (this.recentDirPrice) {
        var e = D.default.getNearDirTip(this.recentDirPrice, t);
        e && l.default.showToast(e), delete this.recentDirPrice
      }
    },
    setUrlParams: function(t, e) {
      var a = l.default.clone(t);
      a.date = e.date, wx.tcfw.setStorageSync(u.STORAGE_KEY.tc_flight_urlParams, JSON.stringify(a))
    },
    closeScreen: function() {
      this.$setData({
        "shareScreen.show": !1
      })
    },
    jumpStudentAuth: function(t) {
      var e = this.originUrlParams,
        a = e.fromcitycode,
        i = e.tocitycode;
      if (this.backPage = "studentRz", this.authStuUrl) {
        var r = this.jump.buildUrl(this.authStuUrl, {
          origCityCode: a || "",
          destCityCode: i || ""
        });
        this.jump.jumpH5Page(r), this.htTrackB1(46, {
          data: t,
          ac: 2
        })
      }
    },
    jumpBoxMore: function(t) {
      var e = t.currentTarget.dataset,
        a = e.url,
        i = e.track;
      this.jump.jumpH5Page(a || "https://wx.17u.cn/flightactivities/newAuth/newcustListPage?collectionCode=BOX&refid=1529052521"), i && this.htTrackB1(82, {
        reqId: this.giftUUID,
        ic: i.code,
        ac: 13
      })
    },
    clearNecessaryData: function() {
      this.newGuestData && (s.default.newGuestReduce = null, delete this.newGuestData), this.data.marketData && (s.default.marketData = null), this.jump.resetPageState()
    },
    jumpChallenge: function(t) {
      var e = (t && t.currentTarget.dataset).code;
      this.jump.jumpH5Page("https://wx.17u.cn/flightactivities/newAuth/newcustChallenge/home", {
        actCode: e
      }), this.htTrackB1(96)
    },
    switchTravelTab: function(t) {
      var e = t.detail,
        a = e.type,
        i = e.extra,
        r = e.from,
        o = e.index,
        n = this.data.scrollRecords;
      this.$setData({
        "moreTabs.type": a
      }), this.data.activeTab = o, r && "flow" == r && this.$setData({
        "scrollConf.topNum": n[o] + 1
      }), i && this.b1TrackEntry("11", {
        mid: 64,
        ac: 1,
        extra: i
      })
    },
    confirmGetVoucher: function() {
      var t = this,
        e = this.data.actionSheet2;
      if (e && e.tData && e.tData.item) return wx.tcUtil.get(e, "tData.item.passengerName") ? void this.$setData({
        "actionSheet2.show": !1
      }, (function() {
        t.getMarketActivity({
          currentTarget: {
            dataset: {
              item: e.tData.item
            }
          }
        }), t.data.actionSheet2 = {}
      })) : void l.default.showToast("请输入乘机人姓名", !0, "none", 2e3);
      l.default.showToast("系统异常，请重试！", !0, "none", 2500)
    },
    nameInputFinish: function(t) {
      var e = t.detail.value,
        a = this.data.actionSheet2,
        i = e.replace(/[^\u4e00-\u9fa5|,]+/, "");
      i != e && l.default.showToast("姓名中不支持特殊字符，已为您删除", !0, "none", 2e3), a.tData.item.passengerName = i, this.$setData({
        actionSheet2: a
      })
    },
    moreTabLoadTrack: function(t) {
      this.data.tabLoadTrackText = t.detail.extra || "", this.b1TrackEntry("11", {
        mid: 65,
        ac: 2,
        extra: this.data.tabLoadTrackText
      })
    },
    ad2ShowFn: function(t) {
      this.$setData({
        ad2Show: !0
      })
    },
    ad2UnShowFn: function(t) {
      this.$setData({
        ad2Show: !1
      })
    },
    adPopupFn: function(t) {
      this.$setData({
        adPopupShow: t.detail
      })
    },
    adShown: function(t) {
      this.$setData({
        crossCodes: t.detail.crossCodes
      })
    },
    trainCrossBannerWillNotShow: function() {
      this.$setData({
        trainCrossBannerShow: !1
      })
    },
    showAdDetail: function(t) {
      this.$setData({
        adDetail: {
          show: !0,
          imageUrl: t.detail.imageUrl,
          titleUrl: t.detail.titleUrl
        }
      })
    },
    jumpCustomPage: function() {
      var t = this.data.searchParams,
        e = t.fromcitycode,
        a = t.tocitycode,
        i = t.fromCity,
        r = t.toCity,
        o = t.date,
        n = {
          dc: e,
          dcn: encodeURIComponent(i),
          ac: a,
          acn: encodeURIComponent(r),
          dt: o,
          navBg: '{"frontColor":"#ffffff","backgroundColor":"#22BA66"}'
        };
      this.jump.jumpH5Page("https://wx.17u.cn/tripcustomization/", n)
    },
    phoneCall: function(t) {
      var e = t.currentTarget.dataset.phone;
      wx.makePhoneCall({
        phoneNumber: e
      })
    },
    closeActionSheetSecond: function() {
      this.closeX(2)
    },
    getNetWorkStatus: function() {
      var t = this;
      wx.getNetworkType({
        success: function(e) {
          t.$setData({
            netWorkType: e.networkType
          })
        }
      })
    },
    getKKTraceId: function() {
      return (this.kkRequestId || "") + "_" + (this.cache_key || "")
    },
    getActualAc: function(t) {
      var e = t.split("_")[1];
      return e && e.slice(0, 2) || ""
    },
    getADPassengerTypes: function(t, e, a) {
      for (var i = [], r = 0; t > r; r++) i.push({
        type: "1"
      });
      for (var o = 0; e > o; o++) i.push({
        type: "2"
      });
      for (var n = 0; a > n; n++) i.push({
        type: "3"
      });
      return JSON.stringify(i)
    },
    getAdReqParams: function(t, e) {
      var a = this;
      if (1 == this.data.isGuest) return null;
      var i = t || {},
        r = i.fromCode,
        o = void 0 === r ? "" : r,
        n = i.fromcitycode,
        s = void 0 === n ? "" : n,
        c = i.toCode,
        l = void 0 === c ? "" : c,
        d = i.tocitycode,
        h = void 0 === d ? "" : d,
        f = i.dcn,
        u = void 0 === f ? "" : f,
        g = i.acn,
        p = void 0 === g ? "" : g,
        m = i.date,
        b = void 0 === m ? "" : m,
        k = i.RefId,
        v = void 0 === k ? "" : k,
        w = i.an,
        T = i.cn,
        D = i.baby,
        y = wx.tcDate(b).format("YYYY-MM-DD HH:mm:ss"),
        P = [],
        C = [];
      (e = e || []).forEach((function(t) {
        P.push(t.ac), t.icsf && t.sfd ? C.push(a.getActualAc(t.sfd)) : C.push(t.ac)
      }));
      var S = this.getADPassengerTypes(w, T, D);
      return {
        tourInfo: {
          orgAirCode: o,
          orgCityCode: s,
          destAirCode: l,
          destCityCode: h,
          orgCityShortName: u,
          destCityShortName: p,
          airLineCode: s + "-" + h,
          airLine: u + "-" + p,
          departureDate: y,
          saleAirCompanyCode: P.join(","),
          actualCarrierAirCompanyCode: C.join(","),
          passengers: S,
          refId: this.data.searchParams.refid || ""
        },
        flightInfo: {
          departureCity: s,
          arrivalCity: h,
          departureCode: o,
          arrivalCode: l,
          departureDate: y
        },
        refid: v
      }
    },
    privacyAuthorizationRefresh: function(t) {
      var e = this,
        a = this,
        i = !(!t || !t.agree);
      this.privacyAuthTrack(i), i && (l.default.showToast("价格实时变动，为您搜索到更优航班资源。"), (0, P.getPrivacyAuthStatus)().then((function(t) {
        a.data.isGuest = t && 1 == t.status ? 1 : 0, a.initReSearch(null, e.data.searchParams)
      })))
    },
    privacyAuthTrack: function(t) {
      var e = this.data.searchParams,
        a = e.fromcitycode,
        i = e.tocitycode,
        r = e.dcn,
        o = e.acn,
        n = e.date;
      this.htTrackB1(111, {
        dcn: r,
        acn: o,
        fromcitycode: a,
        tocitycode: i,
        date: wx.tcDate(n).format("YYYY/MM/DD"),
        dateWeek: wx.tcDate(n).format("ddd"),
        nowDate: wx.tcDate().format("YYYY/MM/DD"),
        nowWeek: wx.tcDate().format("ddd")
      }), this.htTrackB1(112, {
        agree: t ? 1 : 0
      })
    },
    closeQuoteCeil: function(t) {
      var e = this,
        a = (t && t.detail || {}).type,
        i = void 0 === a ? "" : a,
        r = this.data.quotePop;
      r && r.templateData && r.templateData.show && (this.$setData({
        "quotePop.templateData.show": !1
      }), setTimeout((function() {
        e.$setData({
          quotePop: {}
        })
      }), 500), "groupNotice" == i && this.htTrackB1(119, {}))
    },
    layerTabChange: function(t) {},
    showNoticeDetail: function(t, e) {
      var a = this,
        i = [];
      i = t ? wx.tcUtil.get(t, "currentTarget.dataset.list", []) : wx.tcUtil.get(e, "list", []);
      var r = this.allNotice || {},
        o = r.sns,
        n = r.cns,
        s = r.cqs,
        c = this.data.searchParams,
        l = c.dcn,
        d = c.acn,
        h = [],
        f = o && o[0] && o[0].nts;
      if (f && f.length && h.push({
          id: "ns_segment",
          title: T.default.getNoticeLayerTitle(l, d),
          partTitle: "",
          nts: D.default.noticeTransferR(f)
        }), n && n.length && h.push({
          id: "ns_commom",
          title: "其他提醒",
          partTitle: "其他提醒",
          nts: D.default.noticeTransferR(n)
        }), s && s.length && h.push({
          id: "ns_question",
          title: "常见问题",
          partTitle: "常见问题",
          nts: s
        }), this.$setData({
          quotePop: {
            templateName: "Notices_Pop",
            templateData: {
              name: "出行提醒",
              titleList: h,
              zIndex: 2e4,
              confirmButtonText: "知道了"
            }
          },
          "noticeConfig.showTips": !1
        }, (function() {
          h.length > 1 && setTimeout((function() {
            a.$setData({
              "quotePop.templateData.intoViewId": h[0].id
            })
          }), 100)
        })), wx.nextTick((function() {
          a.$setData({
            "quotePop.templateData.show": !0
          })
        })), wx.tcfw.setStorageSync(u.STORAGE_KEY.flight_book_notice_dot, "1"), i && i.length) {
        var g = "点击:[" + i.map((function(t) {
          return t.t
        })).join("、") + "]";
        this.htTrackB1 && this.htTrackB1(71, {
          s: g
        })
      }
    },
    showCommomQuestion: function() {
      var t = (this.allNotice || {}).cqs;
      t && t.length && this.$setData({
        actionSheet: {
          show: !0,
          name: "常见问题",
          tName: "Notice_Commom_Question",
          zIndex: 21e3,
          confirmButtonText: "知道了",
          tData: {
            list: t
          },
          topDistance: 88
        }
      })
    },
    showTelList: function(t) {
      var e = t.detail.cs,
        a = void 0 === e ? [] : e;
      a && a.length && this.$setData({
        actionSheet: {
          show: !0,
          name: "疫情防控电话",
          tName: "Notice_Tels",
          zIndex: 21e3,
          tData: {
            list: a
          },
          topDistance: 88
        }
      })
    },
    getConfigs: function() {
      var t = this,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return i(c.default.mark((function a() {
        var i, r, o, s;
        return c.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.next = 2, t.ds.requestPromise(t.URI.book1UrlApi.configs, {
                tour: {
                  orgAirCode: e.fromCode,
                  orgCityCode: e.fromcitycode,
                  destAirCode: e.toCode,
                  destCityCode: e.tocitycode,
                  departureDate: e.date
                }
              });
            case 2:
              i = a.sent, r = n(i, 2), r[0], o = r[1], s = o && o.data || {}, t.$setData({
                conf: s
              });
            case 8:
            case "end":
              return a.stop()
          }
        }), a, t)
      })))()
    },
    handleAdvJump: function(t) {
      var e = t.currentTarget.dataset.adv;
      e.redirectPath && (this.jump.jumpH5Page(e.redirectPath), this.htTrackB1wb("230", {
        mid: "230",
        adv: e
      }))
    },
    closeAttackPop: function() {
      this.$setData({
        backPopupShow: !1
      })
    },
    navigateBack: function() {
      var t = this.data.subscribeData,
        e = t.result,
        a = void 0 === e ? "" : e,
        i = t.config;
      switch (a) {
        case "crossing":
          this.$setData({
            "pkPopData.show": !0
          });
          break;
        case "subscription":
          this.openSubscriptionCom();
          break;
        case "private_traffic":
          var r = wx.tcfw.getStorageSync(u.STORAGE_KEY.lastOpenPrivateDate) || "",
            o = wx.tcDate().format("YYYY-MM-DD");
          if (o !== r && i && i.activityCode) {
            var n = this.selectComponent("#privateDomain");
            n && (wx.tcfw.setStorageSync(u.STORAGE_KEY.lastOpenPrivateDate, o), n.send()), this.htTrackB1wb(195)
          } else this.jump.backPrePage();
          break;
        default:
          this.jump.backPrePage()
      }
    },
    onPkPopResult: function(t) {
      var e = t.detail.popType,
        a = !1;
      "APPEAR" === e && (a = !0), this.$setData({
        pkPopData: {
          show: a,
          popType: e
        }
      }), this.getSubscribe()
    },
    closePkPop: function() {
      "STAY" === this.data.pkPopData.popType && this.jump.backPrePage()
    },
    setShiftOdTipPosition: function() {
      var t = this,
        e = this.data.shiftOdModel;
      if (!wx.tcfw.getStorageSync(u.STORAGE_KEY.flight_b1_shiftod_tip_disappeared) && e && e.isShow) {
        var a = this.data.showPassengerTips;
        wx.nextTick((function() {
          wx.createSelectorQuery().in(t).selectAll("#shiftOdIcon").boundingClientRect((function(e) {
            var i = wx.tcUtil.get(e, "[0]", {}),
              r = i.top,
              o = i.left,
              n = i.height;
            r && o && n && (t.$setData({
              "shiftOdModel.tipPositionTop": r + n,
              "shiftOdModel.tipPositionLeft": o,
              "shiftOdModel.tipShow": !a
            }), setTimeout((function() {
              t.hideShiftOdTip()
            }), 5e3))
          })).exec()
        }))
      }
    },
    hideShiftOdTip: function() {
      var t = this.data.shiftOdModel;
      t && t.tipShow && (this.$setData({
        "shiftOdModel.tipShow": !1
      }), wx.tcfw.setStorageSync(u.STORAGE_KEY.flight_b1_shiftod_tip_disappeared, "1"))
    },
    toogleShiftOdPop: function() {
      var t = wx.tcUtil.get(this.data.shiftOdModel, "popShow", !1);
      t ? this.closeShiftOdPop() : this.$setData({
        "shiftOdModel.popShow": !0,
        "shiftOdModel.flightData": o({}, this.originUrlParams, {
          date: wx.tcUtil.get(this.data, "searchParams.date", "")
        })
      }), this.hideShiftOdTip(), this.wkTrackBook1("1_67", "od栏点击", "1_67_2", "点击位:[" + (t ? "收起" : "展开") + "]")
    },
    closeShiftOdPop: function() {
      this.$setData({
        "shiftOdModel.popShow": !1
      })
    },
    getSubscribe: function() {
      var t = this;
      return i(c.default.mark((function e() {
        var a, i, r, o, s, l, d, h, f, u;
        return c.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = t.data.pkPopData.popType, i = {
                isCross: "STAY" === a
              }, e.next = 4, t.ds.requestPromise(t.URI.book1UrlApi.getSubscribe, i);
            case 4:
              r = e.sent, o = n(r, 2), o[0], (s = o[1]) && s.data && (l = s.data || {}, d = l.result, h = void 0 === d ? "" : d, f = l.config, u = void 0 === f ? {} : f, t.$setData({
                subscribeData: {
                  result: h,
                  config: u
                }
              }));
            case 9:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    openSubscriptionCom: function() {
      var t = this;
      try {
        var e = this.data.subscribeData.config,
          a = e.tmplIds,
          i = e.account,
          r = e.tmplType,
          o = e.callType,
          n = wx.tcfw.getStorageSync(u.STORAGE_KEY.lastOpenSubscribeDate) || "",
          s = wx.tcDate().format("YYYY-MM-DD");
        if (2 != R.canSubscribe() || s === n) return void t.jump.backPrePage();
        wx.tcfw.setStorageSync(u.STORAGE_KEY.lastOpenSubscribeDate, s), R.Subscription(a, i, r, o).then((function(e) {
          a.find((function(t) {
            return "accept" === e[t] || void 0
          })) ? (t.handleSubscribeResult("1"), t.htTrackB1wb(198, {
            state: "1"
          })) : (t.htTrackB1wb(198, {
            state: "0"
          }), t.jump.backPrePage())
        })).catch((function(e) {
          t.handleSubscribeResult()
        })), t.htTrackB1wb(199, {
          tempIds: a
        })
      } catch (e) {
        t.jump.backPrePage()
      }
    },
    handleSubscribeResult: function(t) {
      var e = this;
      l.default.showToast("订阅" + ("1" === t ? "成功" : "失败")), setTimeout((function() {
        e.jump.backPrePage()
      }), 1500)
    },
    getPrivateInfo: function(t) {
      var e = t.detail,
        a = e.popupMainTitle,
        i = e.popupSubTitle;
      this.htTrackB1wb(196, {
        title: a,
        desc: i
      })
    },
    closePrivatePop: function() {
      return this.isClosePrivateDomainPop ? void(this.isClosePrivateDomainPop = !1) : void this.jump.backPrePage()
    },
    wkTrackBook1: function(t, e, a, i) {
      try {
        (0, A.wkTrackEvent)({
          rootPageCode: "1",
          pageUrl: h.default.book1,
          subPageName: {
            "1_2": "查询列表",
            "1_67": "城市切换组件",
            "1_68": "乘机返现"
          } [t],
          subPageCode: t,
          actionName: e,
          actionCode: a,
          extra: i
        })
      } catch (t) {
        console.log(t)
      }
    },
    shareScreenTrack: function() {
      try {
        var t = (0, w.handleScreenTrackData)(M),
          e = t.name,
          a = void 0 === e ? "" : e,
          i = t.latitude,
          r = void 0 === i ? "" : i,
          o = t.longitude,
          n = void 0 === o ? "" : o,
          s = t.locType,
          c = void 0 === s ? "" : s,
          l = this.data.searchParams || {},
          d = l.date,
          h = void 0 === d ? "" : d,
          f = l.fromCity,
          u = void 0 === f ? "" : f,
          p = l.toCity,
          m = void 0 === p ? "" : p,
          b = {
            dateStr: wx.tcDate(new Date).format("YYYY-MM-DD HH:mm:ss"),
            latitude: r,
            longitude: n,
            posCity: a,
            goDate: h,
            flightLine: u + "-" + m,
            locType: c
          };
        this.htTrackB1(203, b), g.default.report({
          cta: 1
        })
      } catch (t) {
        t && g.default.onAppError("book1 shareScreenTrack " + t.stack)
      }
    },
    addABTestsParams: function() {
      return [{
        expNo: "20240124_FENewRetroactiveInsProcessText",
        result: wx.tcUtil.get(this.data, "abModel.insRetroactiveAB", "")
      }, {
        expNo: "20250523_RecyclingCommission",
        result: wx.tcUtil.get(this.data, "abModel.recyclingCommission", "Z")
      }]
    },
    showAdSharePop: function(t) {
      this.$setData({
        adSharePopDetail: {
          imageUrl: t.detail.imageUrl,
          showSharePop: !0,
          shareInfo: t.detail.shareInfo
        }
      })
    },
    adShareTapped: function(t) {
      this.$setData({
        adSharePopDetail: {
          shareTapped: !0
        }
      })
    },
    eduPopOpen: function() {
      this.$setData({
        eduPopShow: !0
      })
    },
    eduPopClose: function() {
      this.$setData({
        eduPopShow: !1
      })
    }
  };
(0, d.default)(Object.assign({
  behaviors: B.default
}, U, I, p.default, m.default, b.default, S.default, k.default, F.default, x.default, v.default));