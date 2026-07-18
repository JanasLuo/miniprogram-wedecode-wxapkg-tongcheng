var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function n(i, o) {
        try {
          var r = t[i](o),
            s = r.value
        } catch (e) {
          return void a(e)
        }
        return r.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  o = t(require("../../../utils/api")),
  r = t(require("../../../utils/eventBus")),
  s = t(require("../../../utils/User")),
  c = t(require("../../../utils/navigation")),
  d = t(require("../../../../../util/residentCity")),
  l = t(require("./common/topImg")),
  u = t(require("./common/canvas")),
  h = t(require("./common/newTab")),
  p = t(require("./common/newAsk")),
  f = t(require("./common/newComment")),
  g = t(require("./common/newSceneryInfo")),
  m = t(require("./common/newplayGuide")),
  y = t(require("./common/newPriceExplain")),
  I = t(require("./common/newCard")),
  D = t(require("./common/newTickettensionTip")),
  v = t(require("./common/newCardList")),
  w = t(require("./common/newCalendary")),
  S = t(require("./common/helpPricePop")),
  b = t(require("./common/superSave.js")),
  T = t(require("./common/trackUtil.js")),
  P = t(require("./common/sceneryInfo_new.js")),
  C = t(require("../../../utils/track")),
  k = require("../../../utils/proxy"),
  x = require("../../../track/eventTrack"),
  B = require("../../../utils/util"),
  L = t(require("../../../utils/Tracer.js")),
  N = t(require("./components/template/resource/index.js")),
  O = t(require("./template/discountInfoPop/index.js")),
  R = t(require("./template/peopleIntroPop/index.js")),
  A = t(require("./template/freeTicketPop/index.js")),
  H = t(require("./template/couponandtipsPop/index.js")),
  U = require("../../../utils/enum.js"),
  W = t(require("./components/template/resource/priceList/hotHotelFilterModule/hotHotelFilterModule.js")),
  E = require("../../../utils/storage"),
  j = (wx.tn.regeneratorRuntime, require("../../../../../util/common.js")),
  M = (require("../../../../../util/userInfo"), require("../../../utils/page")),
  q = require("../../../utils/util"),
  F = require("../../../components/popup/page-container/popup-cache.js"),
  _ = require("../../../utils/config"),
  V = (_.ticketTensionTipSelectNoRemind, _.clientType),
  G = _.platId,
  K = getApp(),
  z = require("./common/config"),
  J = z.priceListObj,
  Q = z.askObj,
  Z = z.commentsObj,
  X = z.sceneryInfoObj,
  Y = z.playGuideObj,
  $ = z.priceInfoObj,
  ee = z.cardMess,
  te = z.ticketTensionTipConfig,
  ae = z.cardModule,
  ne = z.calendaryObj,
  ie = z.helpPricePopObj,
  oe = z.superSaveObj,
  re = z.detailPriceListObj,
  se = z.topImgObj,
  ce = z.popObj,
  de = z.hotHotelData,
  le = require("../../../utils/index"),
  ue = le.showToast,
  he = le.setImageSize,
  pe = require("../../../../../page/components/subscription/subscriptionCom.js"),
  fe = pe.canSubscribe(),
  ge = !1,
  me = Object.assign({}, l.default, u.default, h.default, p.default, f.default, g.default, m.default, y.default, I.default, D.default, v.default, w.default, S.default, b.default, T.default);
(0, k.proxyOptions)(me, "page"), (0, k.$Page)(i({}, me, {
  data: i({
    fromAgent: !1,
    tagIconMap: U.tagIconMap,
    trackConfigLoaded: !1,
    haveShowObj: {},
    sideBarRightWidth: 0,
    stopPupop: !1,
    navScrollLeft: 0,
    recommendScenery: [],
    couponDetailDes: [],
    brand_id: 0,
    spm: "",
    refid: "",
    from: "",
    firstPage: !1,
    showTitleNav: !1,
    headIconOpacity: 1,
    isNetwork: !0,
    isRequest: !0,
    isLoading: !0,
    isScroll: !0,
    windowHeight: 0,
    windowWidth: 0,
    pixelRatio: 0,
    statusBarHeight: 0,
    totalTopHeight: K.globalData.totalNavHeightNew,
    sceneryId: 47677,
    currentsceList: [],
    currenImglist: [],
    dupic: !1,
    localCityId: "",
    tabIndex: -1,
    showTop: !1,
    scrollTop: 0,
    nScrollTop: 0,
    toLocation: "",
    onedayImgHeight: 0,
    isHhr: !1,
    hhrId: "",
    agentid: "",
    realityShareId: "",
    subPriceIds: "",
    ticketTypeId: "",
    fromtype: "",
    blackWhaleRightsInfosYearData: null,
    ticketCardLabelArr: [],
    TicketsTop: null,
    PlayGuideTop: null,
    CommentTop: null,
    RecommendTop: null,
    couponNum: 0,
    coupondesc: "",
    couponProjectName: "",
    extraltype: ""
  }, J, Q, Z, X, Y, $, ee, te, ae, ne, ie, oe, re, se, ce, {
    hotHotelData: de,
    sideBarHotelSubPop: null,
    swiperCurrent: 0,
    adInfo: null,
    sceneryIntoObj: null,
    isshowOneDayTravelNotice: !1,
    itemtravelInfo: {},
    onedayLineInfoShowMore: !1,
    hotelSceneryShowMore: !1,
    isFreeNoOrderpop: !1,
    preferentialList: [],
    visiableFreePeople: !1,
    preferntialitem: {},
    alleTaskObj: {
      taskRadius: 0,
      finishCount: 0,
      waitSeconds: 0,
      completedProgress: 0,
      requiredTimes: 0,
      thirdImage: ""
    },
    containChildTicket: !1,
    containOldTicket: !1,
    isHasTicket: !0,
    sceneryIntroList: [],
    sceneTicketsData: null,
    sceneInfoPopVisible: !1,
    unionScenePopVisible: !1,
    unionSceneTicketsData: null,
    mutiPriceStyle: {
      beAmtSize: 30,
      afAmtSize: 22,
      preSize: 22,
      tailSize: 20,
      amtColor: "#FC2E13",
      beAmtStyle: "transform:translateY(1rpx);",
      tailStyle: "transform:translateY(-2rpx);"
    },
    _stayTimeTrackId: 100243,
    mountCalendarDate: null,
    selectMountDate: "",
    isMountCalendar: !1,
    freePeopleList: [],
    isEarlyBook: !1,
    visiableEarlyPopup: !1,
    earlyBookDes: "",
    monthCount: 4,
    calendarDes: null,
    calendarType: "",
    hotelCount: null,
    hotelHeight: null,
    hotelHtmlList: [],
    hotelSceneId: "",
    tabItemList: [{
      id: "PriceList",
      name: "门票预订"
    }, {
      id: "PlayGuide",
      name: "景点介绍"
    }, {
      id: "Comment",
      name: "点评问答"
    }, {
      id: "Recommend",
      name: "景点附近"
    }],
    recommendTabLength: 0,
    newSceneryInfo: {},
    ifNoThemeSummary: !1,
    showNewSceneryCommonPop: !1,
    newSceneryPopContentObj: {},
    newCalendarType: 0,
    bookDays: [],
    holidayDesc: {},
    showCalendarPop: !1,
    dateSelected: "",
    showHotelCalendarPop: !1,
    dateBeginEndSelected: [],
    showHotelRegionsFilterPop: !1,
    showCouponFacePop: !1,
    couponFacePopData: null,
    showDiscountInfoPop: !1,
    showPeopleIntroPop: !1,
    showPeopleIntroTitle: "",
    peopleIntroData: [],
    showPageContainer: !1,
    delay: !1,
    unionDelay: !1,
    unionSceneDelay: !1,
    bookInfoDelay: !1,
    isSupportWebp: !1,
    ApiRequestStatus: U.ApiRequestStatus,
    requestStatus: U.ApiRequestStatus.DEFAULT,
    hotHotelIconState: !1,
    hotelHeadTagExpose: !1,
    pageVisible: !0,
    cityCardVisible: !1,
    allPriceListLoaded: !1,
    noticeBottomBtnVisible: !1,
    unpricedSubscribeList: [],
    detainmentSwipeBack: !1,
    showPriceExplanation: !1,
    categorylist: [],
    discountList: [],
    totalDiscount: 0,
    focusAmount: 0,
    hotelCrossAbResult: "Z",
    packageDiscountPopData: null,
    showPackageDiscountPop: !1,
    showHotelMap: !1,
    hotelMapLoaded: !0,
    mapHotelList: [],
    newHotelMemberInfo: {},
    showHotelFilterTips: !1,
    hotelFilterTips: "",
    showInitDateScenePop: !1,
    showDateSceneData: {},
    showSceneryHotelDiscountPop: !1,
    sceneryHotelDiscountPopData: {},
    hasResourceCityCardTag: !1
  }),
  diyIsClosed: !!wx.getStorageSync("diyIsClosed"),
  deviceId: "",
  productListSideBar: [],
  relationProductListSideBar: [],
  ondaylineSideBar: [],
  sideBarList: [],
  sideBarTimer: null,
  cashbackBookFn: null,
  trackPageName: "",
  showNum: 0,
  hasPopupShown: !1,
  tabChangeLoading: !1,
  tabChangeLoadingTimer: null,
  tabItemObserver: [],
  tabItemObserverTimer: null,
  unionTicketData: {},
  unionTicketPopVisible: !1,
  priceListObserverInitTimer: null,
  cacheFetchPriceList: [],
  originalFetchList: [],
  isOuterNavExist: !1,
  cacheAllPriceList: [],
  cacheRenderPriceList: [],
  priceListObserver: null,
  priceListObserverTimer: null,
  sideBarClickScroll: !1,
  topNavClickScroll: !1,
  priceListLoading: !1,
  renderingAllPriceList: !1,
  firstLoadHotHotel: !0,
  locationTrackReported: !1,
  isWxSearch: !1,
  pageLoaded: !1,
  wxSearchHotelTimer: !1,
  cacheTabItemList: [{
    id: "PriceList",
    name: "门票预订"
  }, {
    id: "PlayGuide",
    name: "景点介绍"
  }, {
    id: "Comment",
    name: "点评问答"
  }, {
    id: "Recommend",
    name: "景点附近"
  }],
  isScrollPause: !1,
  isMoreAppear: !1,
  moreShow: !1,
  priceListloaded: !1,
  playGuideLoaded: !1,
  recommendLoaded: !1,
  stickyTabHeight: 0,
  moreHotHotel: !1,
  showSummaryToggle: !1,
  summaryExpanded: !1
}, N.default, P.default, O.default, R.default, A.default, H.default, W.default, {
  directChargData: null,
  isShowMapTheme: !1,
  initDateScenePop: !1,
  initDataSceneData: {},
  openMoreDatePop: function() {
    var e = this.data,
      t = e.bookDayInfo,
      a = e.beginDay;
    x.EventTrack.track(100159), this.setData({
      showCalendarPop: !0,
      bookDays: t.bookDays || [],
      holidayDesc: t.holidayDesc || {},
      calendarType: 0,
      dateSelected: a
    })
  },
  closeCalendarPop: function() {
    this.setData({
      showCalendarPop: !1
    })
  },
  setCalendarSelectDate: function(e) {
    var t = this,
      a = this.data,
      n = a.filterInfo,
      o = a.dateSelected;
    if (e.detail !== o) {
      var r = (n.filterDays || []).findIndex((function(t) {
          return t.beginDay === e.detail && t.endDay === e.detail
        })),
        s = e.detail,
        c = q.addDate(s, 1),
        d = this.setHotelBeginEndDate(s, c);
      this.stickyTabHeight ? Promise.all([new Promise((function() {
        t.setData(i({
          dateSelected: e.detail,
          beginDay: e.detail,
          endDay: e.detail,
          showPriceListSkeleton: !0,
          isSelectNotFilterDay: -1 === r,
          filterCrowdIds: [],
          filterLabelIds: [],
          filterBenefitIds: [],
          selectedSideBarIndex: 0,
          sideBarScrollHeight: 0,
          tabIndex: 0,
          scrollTop: t.stickyTabHeight,
          activeTabIndex: 0
        }, d), (function() {
          t.scrollFilterToCenter(-1 !== r ? r : n.filterDays && n.filterDays.length || 0)
        }))
      })), new Promise((function() {
        t.initDetailPriceList(e.detail, e.detail)
      }))]) : (this.scrollPriceListToTop(), Promise.all([new Promise((function() {
        t.setData(i({
          dateSelected: e.detail,
          beginDay: e.detail,
          endDay: e.detail,
          showPriceListSkeleton: !0,
          isSelectNotFilterDay: -1 === r,
          filterCrowdIds: [],
          filterLabelIds: [],
          filterBenefitIds: [],
          selectedSideBarIndex: 0,
          sideBarScrollHeight: 0,
          tabIndex: 0,
          activeTabIndex: 0
        }, d), (function() {
          t.scrollFilterToCenter(-1 !== r ? r : n.filterDays && n.filterDays.length || 0)
        }))
      })), new Promise((function() {
        t.initDetailPriceList(e.detail, e.detail)
      }))]))
    }
  },
  closeSceneInofPop: function() {
    this.setData({
      sceneInfoPopVisible: !1
    })
  },
  closeUnionSceneInofPop: function() {
    this.setData({
      unionTicketPopVisible: !1
    })
  },
  closeScenePopUnion: function() {
    this.setData({
      unionScenePopVisible: !1
    })
  },
  openCashBackPop: function(e) {
    this.setData({
      showHotelCashBackPop: !0,
      hotelCashBackData: e.detail.resCashData,
      showBotton: e.detail.showBotton,
      cashbackBookFn: e.detail.cashbackBookFn,
      cashFromType: e.detail.cashFromType
    }), console.log(this.data.hotelCashBackData)
  },
  closeHotelCashBackPop: function() {
    this.setData({
      showHotelCashBackPop: !1
    })
  },
  getPhoneNumber: function(e) {
    e.detail.code || e.detail.encryptedData && e.detail.iv ? this.updateOpenRemind(e) : this.undateOpenRemind()
  },
  clickBannerTips: function() {
    var e = this.data.sceneryInfo.bannerTips,
      t = e.url,
      a = e.urlxcx;
    this.data.sceneryInfo.bannerTips && this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "腰部banner", "^操作:点击^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^unionid:" + this.data.unionId + "^", "", "景点详情页"), a && a.indexOf("/page") > -1 ? c.default.go({
      url: a
    }) : t && t.indexOf("https") > -1 && c.default.go({
      url: "/page/home/webview/webview?isRdUserId=1&needSectoken=1&hideShare=1&src=" + encodeURIComponent(t)
    })
  },
  wxSearchChannel: function(t) {
    var a = this;
    return n(e().mark((function n() {
      var i, o, r, s, d, l, u, h, p;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (i = t.channelOrigin, o = t.mapUrl, r = t.wxrefid, s = t.fromtype, d = t.searchMountName, l = t.searchMountPrice, u = t.searchPolicyId, h = t.searchPolicyName, p = t.anchorId, i === U.ChannelOrigin.TX_SEARCH || i === U.ChannelOrigin.TX_SEARCH_MAP || "13803" === s) {
              e.next = 3;
              break
            }
            return e.abrupt("return");
          case 3:
            a.isWxSearch = !0, i === U.ChannelOrigin.TX_SEARCH_MAP && o && c.default.go({
              url: "/page/home/webview/webview?hideShare=1&isRdUserId=1&src=" + o
            }), x.EventTrack.track(101068, {
              refid: r || "",
              "外显品类名称": decodeURIComponent(d || ""),
              "外显价格": decodeURIComponent(l || ""),
              "对应货架品类id": p || "",
              "对应政策id": u || "",
              "对应政策名称": decodeURIComponent(h || "")
            });
          case 6:
          case "end":
            return e.stop()
        }
      }), n, a)
    })))()
  },
  closeSeaechCouponPop: function() {
    this.setData({
      showCouponFacePop: !1
    })
  },
  selectHotHotelBar: function(e) {
    var t = this,
      a = e.detail,
      n = "";
    if (a) n = "29909";
    else {
      var i = this.data.renderPriceList.find((function(e) {
        return 0 === e.outNavigationBar
      }));
      n = i ? i.navigationBarId : ""
    }
    var o = 16;
    this.wxSearchHotelTimer = setInterval((function() {
      o--, (t.pageLoaded || 0 > o) && (t.wxSearchHotelTimer && (clearInterval(t.wxSearchHotelTimer), t.wxSearchHotelTimer = null), t.selectResourceSideBar(n), t.setData({
        "couponFacePopData.couponAnimationType": 0
      }))
    }), 50)
  },
  initFn: function(e) {
    var t = this,
      a = e.sid,
      n = void 0 === a ? "" : a,
      i = e.wxrefid,
      o = void 0 === i ? "" : i,
      s = e.refid,
      c = void 0 === s ? "" : s,
      d = e.refId,
      l = void 0 === d ? "" : d,
      u = e.from,
      h = void 0 === u ? "" : u,
      p = e.wxspm,
      f = void 0 === p ? "" : p,
      g = e.spm,
      m = void 0 === g ? "" : g,
      y = e.hhrId,
      I = void 0 === y ? "" : y,
      D = e.agentid,
      v = void 0 === D ? "" : D,
      w = e.realityShareId,
      S = void 0 === w ? "" : w,
      b = e.subPriceIds,
      T = void 0 === b ? "" : b,
      P = e.ticketTypeId,
      k = void 0 === P ? "" : P,
      x = e.hotelid,
      B = void 0 === x ? "" : x,
      L = e.tx_cps_id,
      N = void 0 === L ? "" : L,
      O = e.traceToken,
      R = void 0 === O ? "" : O,
      A = e.needPopNotice,
      H = e.showPop,
      U = e.extraltype,
      W = void 0 === U ? "" : U,
      j = e.fromtype,
      q = void 0 === j ? "" : j;
    f = f || m, c = l || o || c, this.txCpsId = N, A && 1 == A && (this.needPopNotice = !0), f.split(".").length > 3 && this.setData({
      isHhr: f.split(".")[0] + "." + f.split(".")[1] + "." + f.split(".")[2] == "43.23223.23224"
    });
    var F = getApp().globalData.locationInfo || {},
      _ = !1;
    (wx.getStorageSync(E.SCENERY_HOT_HOTEL_STATES) || {})[n] !== this.format(new Date, "yyyy-MM-dd") && (_ = !0), this.setData({
      sceneryId: n,
      refid: c,
      from: h,
      spm: f,
      hhrId: I,
      agentid: v,
      realityShareId: S,
      subPriceIds: T,
      ticketTypeId: k,
      localCityId: F.Id || "",
      hotelid: B,
      traceToken: R,
      extraltype: W,
      fromtype: q,
      hotHotelIconState: _
    }), this._locationSuccessHandler = function() {
      t.initPage(e)
    }, getApp().wlGlobalData.isLocationCompleted ? this.initPage(e) : r.default.once("location_success", this._locationSuccessHandler, !0);
    var V = e.orgpagename || "";
    getCurrentPages().length > 1 && !V && (V = M.getlastPageUrlWithArgs()), C.default.page.call(this, {
      orgpagename: V,
      resourceid: n || "",
      unionid: this.data.unionId,
      innerRefid: this.data.refid,
      immediately: !0
    }), H && 1 == H && setTimeout((function() {
      t.setData({
        isShowCardList: !0
      })
    }), 1e3)
  },
  onLoad: function(t) {
    var a = this;
    return n(e().mark((function n() {
      var i, o, r, c, d, l, u;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return a.options = t, (i = (0, B.isAgent)()) && "1" === t.initDateScenePop && (a.initDateScenePop = !0, a.initDataSceneData = t.extraMap ? JSON.parse(decodeURIComponent(t.extraMap)) : {}), getApp().wlGlobalData.saleId = t.sid, o = q.getWebpSupport(), getApp().wlGlobalData.isSupportWebp = o, e.next = 8, s.default.getCacheUserInfo();
          case 8:
            return r = e.sent, c = r.unionId, d = r.openId, l = r.memberId, u = r.sectoken, a.setData({
              fromAgent: i,
              unionId: c,
              openId: d,
              memberId: l,
              sectoken: u,
              isSupportWebp: o,
              apiVersion: t.fromListV2 ? "1.0.2" : "",
              showInitDateScenePop: a.initDateScenePop,
              showDateSceneData: a.initDataSceneData
            }), a.init(t), e.next = 17, a.getBaseConfigDetainmentPop();
          case 17:
            a.initLeftTopIcon(), x.EventTrack.initConfig().finally((function() {
              a.setData({
                trackConfigLoaded: !0
              }), x.EventTrack.track(100295)
            }));
          case 19:
          case "end":
            return e.stop()
        }
      }), n, a)
    })))()
  },
  onUnload: function() {
    this._locationSuccessHandler && r.default.off("location_success", this._locationSuccessHandler), this.unobserverPriceListExpose && this.unobserverPriceListExpose(), this.tabItemObserver.length && this.tabItemObserver.forEach((function(e) {
      return e.disconnect()
    })), this.bottomBarObserver && this.bottomBarObserver.disconnect(), this.priceListObserver && this.priceListObserver.disconnect(), this.disconnectTopBarObserver && this.disconnectTopBarObserver(), this.clearDetainmentSwipeBackPending(), this.priceListObserverInitTimer && (clearTimeout(this.priceListObserverInitTimer), this.priceListObserverInitTimer = null), x.EventTrack.resetPage(), this.clearTimer()
  },
  initLeftTopIcon: function() {
    var e = getCurrentPages();
    this.setData({
      firstPage: 1 == e.length
    })
  },
  afterleave: function() {
    this.setData({
      delay: !1
    })
  },
  unionSceneAfterLeave: function() {
    this.setData({
      unionSceneDelay: !1
    })
  },
  unionAfterleave: function() {
    this.setData({
      unionDelay: !1
    })
  },
  bookInfoAfterleave: function() {
    this.setData({
      bookInfoDelay: !1,
      bookingNotes: null
    })
  },
  forbid: function() {},
  init: function(e) {
    var t = this;
    this.wxSearchChannel(e), this.trackPageName = M.getCurrentPageUrlWithArgs(), this.setData({
      isIPhoneX: this.isIPhoneX()
    }), !this.diyIsClosed && wx.tcCommon && wx.tcCommon.getPrivacyAuthorization && wx.tcCommon.getPrivacyAuthorization(1).then((function(e) {
      e && (t.diyIsClosed = !e.agree)
    })), !e.scene || -1 == e.scene.indexOf("id") && -1 == e.scene.indexOf("cacheKey=") ? this.initFn(e) : j.bQRCode(e.scene, (function(e) {
      var a = e.PathJson;
      t.initFn(a)
    }), (function(e) {
      ue("二维码解析失败")
    }))
  },
  isFromSearch: function() {
    ("1053" == wx.getLaunchOptionsSync().scene || "1005" == wx.getLaunchOptionsSync().scene) && this.getMiniDetailSearchCardNo()
  },
  onReady: function() {
    try {
      var e = wx.getSystemInfoSync();
      this.setData({
        windowHeight: e.windowHeight,
        windowWidth: e.windowWidth,
        pixelRatio: e.pixelRatio,
        statusBarHeight: K.globalData.statusBarHeightNew || e.statusBarHeight || 0,
        rpx2px: e.windowWidth / 750,
        sideBarRightWidth: e.windowWidth / 750 * 615,
        isIOS: e.model.match("iPhone") ? 1 : 0,
        titleBarHeight: K.globalData.totalNavHeightNew - K.globalData.statusBarHeightNew,
        menuWidth: wx.getMenuButtonBoundingClientRect().width
      })
    } catch (e) {}
  },
  onHide: function() {
    this.lastHideTime = Date.now();
    var e = this.data,
      t = e.showTitleNav,
      a = e.headIconOpacity,
      n = e.tabIndex;
    this.cacheShowTitle = {
      showTitleNav: t,
      headIconOpacity: a,
      tabIndex: n
    }, this.setData({
      pageVisible: !1
    })
  },
  onRouteDone: function() {
    this.cacheShowTitle && this.setData({
      showTitleNav: this.cacheShowTitle.showTitleNav || this.data.showTitleNav,
      headIconOpacity: this.cacheShowTitle.headIconOpacity || this.data.headIconOpacity,
      tabIndex: this.cacheShowTitle.tabIndex || this.data.tabIndex
    })
  },
  isIPhoneX: function() {
    var e = wx.getSystemInfoSync();
    if (e && e.model) {
      var t = e.model;
      return t.indexOf("iPhone X") > -1 || t.indexOf("iPhone XR") > -1 || t.indexOf("iPhone11") > -1 || t.indexOf("iPhone12") > -1 || t.indexOf("iPhone13") > -1
    }
    return !1
  },
  initPage: function(t) {
    var a = this;
    return n(e().mark((function n() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, a.fetchBaseInfo(!0, t);
          case 2:
            if (a.getresidentCity(), a.data.newSceneryInfo && a.data.newSceneryInfo.sceneryName) {
              e.next = 5;
              break
            }
            return e.abrupt("return");
          case 5:
            return 1 == a.mpGet(a, "options.hot") && a.setData({
              showHotsRankPop: !0
            }), a.fetchTrafficRecommend(), a.locationTrackReported || (a.locationTrackReported = !0, k.locationTrackReport.trackFn((function() {
              x.EventTrack.track(100691, {
                poicityid: a.data.newSceneryInfo && a.data.newSceneryInfo.cityId || "",
                poicityname: a.data.newSceneryInfo && a.data.newSceneryInfo.cityName || ""
              })
            }))), a._openSendCouponPop = function() {
              a.openSendCouponPop()
            }, r.default.on("openSendCouponPop", a._openSendCouponPop), a.initDetailPriceList("", "", !0), a.loadTopImg(), a.loadNoticeInfo(), a.setTopNavBarColor("#ffffff"), Promise.all([a.initPlayGuide(), a.getDetailsc()]), Promise.all([a.initAsk(), a.getCommentSummary(), a.getCommentList()]), e.next = 18, a.sendRedPackage();
          case 18:
            a.getDetailPageRedpackageInfo(), a.getDetailRightInfoHotelCross(), a.fetchDetailRightInfo(), a.getIsFavorite(), a.getCouponCrossMarketing();
          case 23:
          case "end":
            return e.stop()
        }
      }), n, a)
    })))()
  },
  getTouristsList: function() {
    var t = this,
      a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
    return n(e().mark((function n() {
      var i, r, s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return i = t.data, r = i.unionId, s = i.openId, 10, e.next = 4, o.default.getTouristsListPost({
              params: {
                unionId: r,
                openId: s,
                page: a,
                size: 10
              }
            }).then((function(e) {
              return 200 === e.StateCode && e.Body ? (K.globalData.touristsList = e.Body, console.log("详情页——获取常旅列表", K.globalData.touristsList), e.Body) : (K.globalData.touristsList = [], [])
            })).catch((function(e) {
              return console.log(e), []
            }));
          case 4:
            return e.abrupt("return", e.sent);
          case 5:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  },
  getresidentCity: function() {
    var e = this;
    if (K.wlGlobalData.residentCityId) this.residentCityId = K.wlGlobalData.residentCityId;
    else {
      if (!(K.globalData.residentCityInfo && K.globalData.residentCityInfo.Data && K.globalData.residentCityInfo.Data.cityId)) return new Promise((function(t) {
        d.default.residentCity({
          timeout: 3e3,
          callback: function(a) {
            var n = a && a.Data || "";
            K.wlGlobalData.residentCityId = n && n.cityId || "", e.residentCityId = n && n.cityId || "", t(a)
          }
        })
      }));
      console.log("详情页——获取常住城市", K.globalData.residentCityInfo.Data.cityId), K.wlGlobalData.residentCityId = K.globalData.residentCityInfo.Data.cityId, this.residentCityId = K.globalData.residentCityInfo.Data.cityId
    }
  },
  getTaskdetails: function() {
    var t = this;
    return n(e().mark((function a() {
      var n, i, r, s, c, d, l, u, h, p, f, g, m;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = {
              params: {
                unionId: t.data.unionId,
                alleTaskId: t.options.alleTaskId
              }
            }, e.next = 3, o.default.taskdetailsByTaskConfigId(n);
          case 3:
            (i = e.sent) && i.success && i.result && (r = i.result, s = r.status, c = r.taskConfigItemVO, d = "", c && c.taskType && c.thirdImage && (l = t.data.alleTaskObj, l.thirdImage, h = l.taskRadius, p = l.waitSeconds, f = l.completedProgress, g = l.finishCount, m = l.requiredTimes, u = c.thirdImage, 0 == s ? 5 == c.taskType && c.waitSeconds ? (h = 2, p = c.waitSeconds, f = 1e3 * c.waitSeconds / 100) : 6 == c.taskType && c.requiredTimes && (h = 3, g = 0, m = c.requiredTimes) : null != s && (h = 1), 5 == c.taskType ? d = "浏览" : 6 == c.taskType && (d = "点击"), t.setData({
              alleTaskObj: {
                thirdImage: u,
                taskRadius: h,
                waitSeconds: p,
                finishCount: g,
                requiredTimes: m,
                completedProgress: f
              }
            }), t.trackData(M.getCurrentPageUrlWithArgs(), 2003, "活动任务曝光", "^活动任务曝光^任务类型:" + d + "^目的地城市id:" + t.data.sceneryInfo.CityId + "^定位城市id:" + t.data.locationData.Id + "^常住城市id:" + t.residentCityId + "^景点id:" + t.data.sceneryId + "^景点名称:" + t.data.sceneryInfo.SceneryName + "^", "", "景点详情页")));
          case 5:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  showhotelCouponTip: function() {
    this.setData({
      ishotelCoupon: !0
    }), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "23酒店红包AD位点击", "^酒店红包AD位^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^unionid:" + this.data.unionId + "^", "", "景点详情页"), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "23酒店红包AD位弹窗曝光", "^酒店红包AD位弹窗^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^unionid:" + this.data.unionId + "^", "", "景点详情页")
  },
  setRecommendInfo: function(e) {
    var t = this;
    this.setData({
      recommendTabLength: e.detail
    }, (function() {
      t.recommendLoaded = !0, t.getTabItemNum("Recommend")
    }))
  },
  finishTaskFront: function() {
    var t = this;
    return n(e().mark((function a() {
      var n, r, s, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = {
              unionId: t.data.unionId,
              alleTaskId: t.options.alleTaskId
            }, e.next = 3, o.default.finishTaskFront({
              params: n
            });
          case 3:
            (r = e.sent) && r.success && r.result && (s = i({}, t.data.alleTaskObj), c = "", s && 3 == s.taskRadius ? (s.finishCount = 1, c = "点击") : s && 2 == s.taskRadius && (c = "浏览"), s.taskRadius = 1, t.setData({
              alleTaskObj: s
            }), t.trackData(M.getCurrentPageUrlWithArgs(), 2003, "活动任务完成", "^活动任务完成^任务类型:" + c + "^目的地城市id:" + t.data.sceneryInfo.CityId + "^定位城市id:" + t.data.locationData.Id + "^常住城市id:" + t.residentCityId + "^景点id:" + t.data.sceneryId + "^景点名称:" + t.data.sceneryInfo.SceneryName + "^", "", "景点详情页"));
          case 5:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  getConfigLabelDate: function() {
    var t = this;
    return n(e().mark((function a() {
      var n, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, o.default.getBaseConfig({
              resource: "detailTomorrowTag"
            });
          case 2:
            (n = e.sent) && 200 == n.StateCode && n.Body && n.Body.endTime && (i = (new Date).getTime(), new Date(n.Body.endTime).getTime() > i && t.setData({
              isShowChunjieLabel: !0
            }));
          case 4:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  getCpsUserRelation: function() {
    if (this.txCpsId) {
      var e = {
        params: {
          unionId: this.data.unionId,
          openId: this.data.openId,
          txCpsId: this.txCpsId,
          projectId: "3",
          platId: "501"
        }
      };
      return new Promise((function(t, a) {
        o.default.cpsUserRelation(e, (function(e) {
          t(e && 200 == e.StateCode && e.Body ? e.Body : null)
        }))
      }))
    }
  },
  getStayCoupons: function() {
    var e = this;
    this.data.refid && o.default.getStayCoupons({
      params: {
        refid: this.data.refid,
        unionId: this.data.unionId
      }
    }, (function(t) {
      var a = t.Body;
      if (t.IsSucess && a) {
        var n = getCurrentPages();
        if (!n || 0 == n.length) return;
        if (n.length >= 2) {
          var i = n.length - 2;
          n[i].$emit && n[i].$emit("od_scenRefresh", {
            data: "scenery_detail_refresh"
          })
        }
        e.trackData(M.getCurrentPageUrlWithArgs(), "b_2001", "红包充值成功弹窗曝光", "^红包充值成功弹窗^景点id:" + e.data.sceneryId + "^景点名称:" + e.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
      }
    }))
  },
  showCoupons: function() {
    var e = this.data.priceList;
    if (e) {
      var t = !1;
      e.some((function(e) {
        return !!t || void(!!e.products && e.products.some((function(e) {
          e.policyInfoList && e.policyInfoList.some((function(e) {
            e.policyLabelList && e.policyLabelList.some((function(e) {
              e.labelId && 21009 == e.labelId && (t = !0)
            }))
          }))
        })))
      })), this.setData({
        couponsFlag: t
      })
    }
  },
  getRefid: function() {
    var t = this;
    return n(e().mark((function a() {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, o.default.getBaseConfig({
              resource: "shieldRefid"
            });
          case 2:
            if (!(n = e.sent) || 200 != n.StateCode || !n.Body) {
              e.next = 7;
              break
            }
            return e.abrupt("return", n.Body);
          case 7:
            return e.abrupt("return", null);
          case 8:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  getWxSearchResult: function() {
    var e = this,
      t = {
        weChatSceneId: wx.getLaunchOptionsSync().scene,
        refId: Number(this.data.refid) || 0
      };
    o.default.getWxSearchResult({
      params: t
    }, (function(t) {
      t && 200 == t.StateCode && t.Body && e.setData({
        isWxSearchResult: t.Body
      })
    }))
  },
  clickShowMoreOneline: function(e) {
    var t = e.currentTarget.dataset.listitem,
      a = this.data,
      n = a.sceneryId,
      i = a.sceneryInfo,
      o = "";
    o = a.isMountList ? t && t.productList[0] && t.productList[0].product.lineInfoListUrl : t && t.productTypeInfoList[0] && t.productTypeInfoList[0].products[0].lineInfoListUrl;
    var r = t.navigationBarName;
    this.trackData(M.getCurrentPageUrlWithArgs(), 2003, r + "查看更多点击", "^二级分类名称:" + r + "^一级分类:" + r + "^景点id:" + n + "^景点名称:" + i.SceneryName + "^", "", "景点详情页"), 0 == o.indexOf("http") && (o = "/page/home/webview/webview?isRdUserId=1&src=" + encodeURIComponent(o)), c.default.go({
      url: o
    })
  },
  showRules: function(e) {
    var t = e.detail,
      a = t.resCashData,
      n = t.fromType;
    1 == n && C.default.detailEv({
      value: {
        "来源": "属性页",
        "景点id": this.data.sceneryId,
        "景点名称": this.data.sceneryInfo.SceneryName,
        unionid: this.data.unionId
      },
      action: "低价返现产品模块小i提示点击"
    }), this.setData({
      hotelCashBackData: a,
      showHotelCashBackPop: !0,
      showBotton: !1,
      fromType: n
    })
  },
  clickShowMoreHotelScenery: function() {
    var e = this;
    this.setData({
      hotelSceneryShowMore: !this.data.hotelSceneryShowMore
    }, (function() {
      e.observerPriceListExpose()
    }))
  },
  getDetailAllShowItems: function(e) {
    var t = this,
      n = this.data,
      i = n.windowHeight,
      o = n.haveShowObj;
    wx.createSelectorQuery().selectAll("" + e).boundingClientRect((function(n) {
      if (n && 0 !== n.length) {
        var r = n[0].top,
          s = n[0].bottom,
          c = n[0].dataset.name,
          d = n[0].dataset.flag,
          l = s - r;
        ("#newcomment" == e ? i > r && s - Math.max(0, r) >= l / 2 : r >= 0 && i >= s) && !o[d] && ("#Recommend" == e ? t.trackData(M.getCurrentPageUrlWithArgs(), 2003, "23景点附近模块曝光", "^景点id:" + t.data.sceneryId + "^景点名称:" + t.data.sceneryInfo.SceneryName + "^目的地城市id:" + (t.data.sceneryInfo.CityId || "") + "^定位城市id:" + (t.data.locationData.Id || ""), "", "景点详情页") : t.trackData(M.getCurrentPageUrlWithArgs(), 2003, c + "曝光", "^景点id:" + t.data.sceneryId + "^景区名称:" + t.data.sceneryInfo.SceneryName + "^", "", "景点详情页"), t.setData(a({}, "haveShowObj." + d, !0)))
      }
    })).exec()
  },
  isNewScroll: wx.tcUtil.throttle((function(e) {
    var t = this,
      a = this.data,
      n = a.showTitleNav,
      i = a.rpx2px,
      o = a.newSceneryInfo,
      r = a.totalTopHeight,
      s = a.topImgHeight,
      c = a.headIconOpacity,
      d = a.statusBarHeight,
      l = (a.tabIndex, e.detail.scrollTop),
      u = (s - 30 + 24 + (o && o.noticTxt ? 70 : 0) + 54) * i - (34 + r),
      h = d >= l ? 1 : u >= l ? .16 : 0,
      p = n;
    if (l > u && !n) p = !0;
    else if (u > l && n) p = !1;
    else if (c === h && p === n) return;
    this.setData({
      headIconOpacity: h,
      showTitleNav: p
    }, (function() {
      p ? (t.pVideoPausedAndPlay("pause", "scroll"), t.setTopNavBarColor("#000000")) : (t.pVideoPausedAndPlay("play"), t.setTopNavBarColor("#ffffff"))
    }))
  }), 150),
  scrollDebounce: wx.tcUtil.debounce((function() {
    var e = this,
      t = wx.createSelectorQuery();
    t.select("#detail_scroll").scrollOffset(), t.exec((function(t) {
      var a = t[0];
      a && (0 >= a.scrollTop && e.setData({
        headIconOpacity: 1,
        showTitleNav: !1
      }))
    }))
  }), 150),
  setTopNavBarColor: function(e) {
    wx.setNavigationBarColor({
      frontColor: e,
      backgroundColor: e,
      duration: 300
    })
  },
  changeNewNavBar: function(e) {
    var t = this;
    (e -= 10 / this.data.pixelRatio) > 100 / this.data.pixelRatio && !this.data.haveShowObj.tabShow && (wx.createSelectorQuery().selectAll(".tab-item").boundingClientRect((function(e) {
      e.forEach((function(e) {
        var a = e.dataset,
          n = a.name;
        a.isShow && t.trackData(M.getCurrentPageUrlWithArgs(), 2003, "新tab分类曝光", "^" + n + "^景点id:" + t.data.sceneryId + "^景点名称:" + t.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
      }))
    })).exec(), this.setData({
      "haveShowObj.tabShow": !0
    }))
  },
  getNewElementHight: function(e) {
    var t = this;
    this.tabItemObserver.length && (this.tabItemObserver.forEach((function(e) {
      return e.disconnect()
    })), this.tabItemObserver = []), e.forEach((function(e, a) {
      var n = wx.createIntersectionObserver();
      t.tabItemObserver.push(n), n.relativeTo("#" + e.id).observe("#TabBorder", (function(e) {
        if (!t.topNavClickScroll) {
          var n = -2;
          e.intersectionRatio > 0 ? n = a : 0 === a && e.relativeRect && e.relativeRect.top > 0 && (n = -1), -2 !== n && (t.tabItemObserverTimer && clearTimeout(t.tabItemObserverTimer), t.tabItemObserverTimer = setTimeout((function() {
            n !== t.data.tabIndex && t.setData({
              tabIndex: n
            })
          }), 100))
        }
      }))
    }))
  },
  getBaseConfigDetainmentPop: function() {
    var t = this;
    return n(e().mark((function a() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            o.default.getBaseConfig({
              resource: "detainmentPopNode"
            }).then((function(e) {
              e && e.Body && t.setData({
                showNum: e.Body.showDetainmentPop
              })
            }));
          case 1:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  closedetainmentPopupTrack: function(e) {
    var t = e.detail || {},
      a = t.isShowBasic,
      n = t.type;
    x.EventTrack.track(100299, {
      type: a ? "兜底酒店红包" : "酒店免费取消利益点+红包",
      clickType: n
    })
  },
  handleGoBack: function() {
    this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "顶部返回", "^返回^景点id:" + this.data.sceneryId + "^", "", "景点详情页");
    var e = this.data,
      t = e.ticketTensionTipIsOpen,
      a = e.ticketTensionTipBack,
      n = e.sceneryInfo,
      i = e.sceneryId;
    return this.backRetainHeadOff(!1) ? void 0 : this.data.stopPupop ? void c.default.back({
      delta: 1
    }) : void(t && a ? (this.setData({
      showticketTensionTipPop: !0
    }), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "余票提醒弹窗曝光", "^余票提醒弹窗^景点id:" + i + "^景点名称:" + n.SceneryName + "^", "", "景点详情页")) : c.default.back({
      delta: 1
    }))
  },
  goHome: function() {
    if (this.isWxSearch && this.backRetainHeadOff(!0)) return;
    c.default.reLaunch({
      url: "/page/home/shadow/index?tab=24"
    })
  },
  backRetainHeadOff: function(e) {
    var t = this,
      a = (wx.getStorageSync(E.BACK_POPUP_INFO) || {}).hasData;
    this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "顶部返回", "^返回^景点id:" + this.data.sceneryId + "^", "", "景点详情页");
    var n = this.data,
      i = n.showNum,
      o = n.hasPopupShown,
      r = wx.getStorageSync(E.INTERSECT_RED_PACKET_INFO) || {
        date: (new Date).toDateString(),
        showPopupNum: 0
      };
    if ((this.detainmentPopComponent = this.selectComponent("#detainmentPopComponent"), this.detainmentPopComponent && r.showPopupNum < i && !o && a) && this.detainmentPopComponent.openPopup((function(e) {
        x.EventTrack.track(100298, {
          intercept: !1,
          type: e.isShowBasic ? "兜底酒店红包" : "酒店免费取消利益点+红包",
          buttonName: e.buttonName
        }), t.setData({
          hasPopupShown: !0
        })
      }), {
        showHome: e,
        isWxSearch: this.isWxSearch
      })) return !0;
    return !1
  },
  changShowTop: function(e) {
    e > 500 / this.data.pixelRatio && !this.data.showTop && this.setData({
      showTop: !0
    }), e < 500 / this.data.pixelRatio && this.data.showTop && this.setData({
      showTop: !1
    })
  },
  toTop: function() {
    this.setData({
      scrollTop: 0
    })
  },
  getFreePeople: function() {
    var e = this;
    o.default.getFreeTicket({
      params: {
        resourceId: this.data.sceneryId
      }
    }, (function(t) {
      e.setData({
        freePeopleList: t && t.Body && t.Body.list || []
      }), e.data.freePeopleList.length && e.trackData(M.getCurrentPageUrlWithArgs(), 2003, "免费政策曝光", "^免费政策曝光^景点id:" + e.data.sceneryId + "^景点名称:" + e.data.sceneryInfo.SceneryName + "^目的地城市id:" + (e.data.sceneryInfo.CityId || "") + "^定位城市id:" + (e.data.locationData.Id || "") + "^unionid:" + e.data.unionId + "^", "", "景点详情页")
    }))
  },
  openFreePeople: function(e) {
    var t = e.currentTarget.dataset || {},
      a = t.freelist,
      n = t.item,
      i = [n].concat(function(e) {
        if (Array.isArray(e)) {
          for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
          return a
        }
        return Array.from(e)
      }(a.filter((function(e) {
        return e.name !== n.name
      }))));
    this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "免费政策点击", "^免费政策点击^免费政策名称:" + n.name + "^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^目的地城市id:" + (this.data.sceneryInfo.CityId || "") + "^定位城市id:" + (this.data.locationData.Id || "") + "^unionid:" + this.data.unionId + "^", "", "景点详情页"), this.setData({
      visiableFreePeople: !0,
      freePeopleList: i
    });
    var o = "";
    this.data.freePeopleList.forEach((function(e) {
      o += e.name + "/"
    })), o = o.slice(0, -1), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "免费政策弹窗曝光", "^免费政策弹窗曝光^免费政策名称:" + n.name + "^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^免费政策展示景区名称:" + n.resourceName + "^免费政策展示景点id:" + n.resourceId + "^目的地城市id:" + (this.data.sceneryInfo.CityId || "") + "^定位城市id:" + (this.data.locationData.Id || "") + "^unionid:" + this.data.unionId + "^", "", "景点详情页")
  },
  closeFreePop: function(e) {
    this.setData({
      visiableFreePeople: !1
    })
  },
  openOneDayTravelNotice: function(e) {
    var t = this,
      a = e.currentTarget.dataset && e.currentTarget.dataset.item ? JSON.parse(JSON.stringify(e.currentTarget.dataset.item)) : {};
    if (a.lineId) {
      this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "一日游线路点击", "^点击按钮：线路须知^景点id：" + this.data.sceneryId + "^ 一日游id：" + a.lineId, "", "景点详情页");
      var n = {
        lineId: a.lineId
      };
      o.default.travelLineNotes({
        params: n
      }, (function(e) {
        200 == e.StateCode && e.Body && e.Body.data && (a.lineId = e.Body.data.lineId ? e.Body.data.lineId : "", a.lineDetail = e.Body.data.lineDetail ? e.Body.data.lineDetail : ""), t.setData({
          isshowOneDayTravelNotice: !0,
          isCoupons: -201,
          itemtravelInfo: a
        })
      }))
    }
  },
  closeOneDayTravelNotice: function() {
    this.setData({
      isshowOneDayTravelNotice: !1,
      isCoupons: 0
    })
  },
  openBookinfoScence: function(e) {
    e.detail.islp ? this.setData({
      bookingNotesLp: e.detail,
      showBookingNotesLp: !0
    }) : this.setData({
      bookingNotes: e.detail,
      showBookingNotes: !0
    })
  },
  gotoTop: function() {
    this.setData({
      scrollTop: 0,
      sideBarIndex: 0
    })
  },
  iconTohotel: function() {
    c.default.go({
      url: this.data.btmBarController.hotelCrossLinkFlag ? this.data.btmBarController.links : this.data.btmBarController.links + "&ch=wxscenery_36"
    });
    var e = "^操作:点击^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^unionid" + this.data.unionId + "^";
    this.data.btmBarController.hotelCrossLinkFlag && (e += "linkPointCode:" + this.data.btmBarController.hotelCrossLinkPointCode + "^"), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "底部bar-酒店icon", e, "")
  },
  scrollToTicket: function(e) {
    var t = this.data.hotelJumpInfo;
    if (t && t.url) c.default.go({
      url: t.url
    });
    else {
      var n = e.currentTarget.dataset.popname;
      this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "底部bar-查看门票", "^操作:点击^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^unionid" + this.data.unionId + "^", ""), n && this.setData(a({}, n, !1)), this.topNavClickScroll = !0, this.setData({
        tabIndex: 0,
        selectedSideBarIndex: 0,
        sideBarScrollHeight: 0
      }), this.scrollTotab("PriceList")
    }
  },
  closeBookinfo: function(e) {
    e.detail.islp ? this.setData({
      bookingNotesLp: null,
      showBookingNotesLp: !1
    }) : this.setData({
      showBookingNotes: !1
    })
  },
  toTickets: function() {
    this.scrollTotab(1);
    var e = (new Date).getTime(),
      t = wx.getStorageSync("sceneryTopDetailTicketsSubscribeTime") || "";
    !0 === ge && e >= t + 6048e5 && (ge = !1);
    var a = this.data.allProductListSideBar;
    a && a.length && this.setData({
      sideBarIndex: 0
    }), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "查看门票点击", "^查看门票^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页"), this.data.isWxSearchResult || 0 != ge || this.data.priceTabSticky || this.sendSubscribeTickets()
  },
  sendSubscribeTickets: function() {
    var e = this,
      t = ["o9RBS26LLM3IvtbV3rwVcY0jSXNUKAphZZQTdho-9WA", "vQMh73fXOyb4EWk5QnvUjqDhOLZK18sWA9lUNzD0KZs", "Oh3kjk_zramRtcPiiJuJQKzTOzh5gNSNuFOZq0kanRo"];
    1 != fe && pe.Subscription(t, "jingqumuban", "一次性", "按钮").then((function(a) {
      for (var n = 0; n < t.length; n++) {
        var i = t[n];
        if ("accept" == a[i] || "reject" == a[i]) {
          ge = !0;
          var o = (new Date).getTime();
          wx.setStorageSync("sceneryTopDetailTicketsSubscribeTime", o);
          break
        }
      }
      e.trackData(M.getCurrentPageUrlWithArgs(), 2003, "订阅消息授权", '^状态:成功^调用账户:jingqumuban^模板类型:[一次性]^模板ID:["o9RBS26LLM3IvtbV3rwVcY0jSXNUKAphZZQTdho","vQMh73fXOyb4EWk5QnvUjqDhOLZK18sWA9lUNzD0KZs-9WA","Oh3kjk_zramRtcPiiJuJQKzTOzh5gNSNuFOZq0kanRo"]^调用类型:按钮^', "", "click")
    })).catch((function(e) {}))
  },
  interceptOpenDetainment: function() {
    var e = this;
    if (!this.data.fromAgent) {
      this.detainmentPopComponent = this.selectComponent("#detainmentPopComponent");
      var t = this.data.firstPage;
      this.detainmentPopComponent.openPopup((function(t) {
        x.EventTrack.track(100298, {
          intercept: !0,
          type: t.isShowBasic ? "兜底酒店红包" : "酒店免费取消利益点+红包",
          buttonName: t.buttonName
        }), e.setData({
          hasPopupShown: !0
        })
      }), {
        showHome: t,
        isWxSearch: this.isWxSearch
      }) || (t ? c.default.reLaunch({
        url: "/page/home/shadow/index?tab=24"
      }) : c.default.back({
        delta: 1
      }))
    }
  },
  openInterceptPop: function() {
    return this.data.fromAgent || this.data.detainmentSwipeBack ? void 0 : F && F.count > 0 ? void this.waitOpenDetainmentSwipeBack() : void this.openDetainmentSwipeBack()
  },
  waitOpenDetainmentSwipeBack: function() {
    var e = this;
    F && !this.detainmentSwipeBackPending && (this.detainmentSwipeBackPending = !0, this.detainmentSwipeBackListenerKey = this.detainmentSwipeBackListenerKey || "detainmentSwipeBack_" + Date.now() + "_" + Math.random(), F.on(F.COUNT, this.detainmentSwipeBackListenerKey, (function(t) {
      t > 0 || (clearTimeout(e.detainmentSwipeBackTimer), e.detainmentSwipeBackTimer = setTimeout((function() {
        e.detainmentSwipeBackPending && (F && F.count > 0 || e.openDetainmentSwipeBack())
      }), 0))
    })))
  },
  openDetainmentSwipeBack: function() {
    this.clearDetainmentSwipeBackPending(), this.data.detainmentSwipeBack || this.setData({
      detainmentSwipeBack: !0
    })
  },
  clearDetainmentSwipeBackPending: function() {
    clearTimeout(this.detainmentSwipeBackTimer), this.detainmentSwipeBackTimer = null, this.detainmentSwipeBackPending && F && this.detainmentSwipeBackListenerKey && F.off(F.COUNT, this.detainmentSwipeBackListenerKey), this.detainmentSwipeBackPending = !1
  },
  refreshIntersectionObservers: function() {
    var e = this;
    wx.nextTick((function() {
      e.priceListObserver && e.observePriceListSideBar && e.observePriceListSideBar(e.data.renderPriceList), e.topBarObserver && e.initTopBarObserver && e.initTopBarObserver(), e.priceListExposeTrackObserver && e.observerPriceListExpose && e.observerPriceListExpose()
    }))
  },
  onShow: function() {
    var e = this;
    setTimeout((function() {
      e.data.fromAgent || e.getTouristsList()
    }), 2e3), (wx.getStorageSync(E.SCENERY_HOT_HOTEL_STATES) || {})[this.data.sceneryId] === this.format(new Date, "yyyy-MM-dd") && this.setData({
      hotHotelIconState: !1
    });
    var t = K.orderTravelGlobal && K.orderTravelGlobal.sceneryDetailAnchorId || "";
    t && (K.orderTravelGlobal.sceneryDetailAnchorId = "", setTimeout((function() {
      e.selectResourceSideBar(t)
    }), 200)), this.data.pageVisible || this.fetchDetailRightInfo(), this.setData({
      pageVisible: !0
    }), this.getNewElementHight(this.data.tabItemList), this.lastHideTime && Date.now() - this.lastHideTime > 72e5 && this.refreshIntersectionObservers(), this.lastHideTime = 0
  },
  selectResourceSideBar: function(e) {
    var t = this.data.renderPriceList.findIndex((function(t) {
      return t.navigationBarId === e
    })); - 1 !== t && this.setSelectedNavId({
      currentTarget: {
        dataset: {
          index: t,
          item: this.data.renderPriceList[t]
        }
      }
    })
  },
  onShareAppMessage: function(e) {
    var t = e && e.target && e.target.dataset,
      a = "",
      n = "",
      i = "",
      o = "/" + M.getCurrentPageUrlWithArgs(),
      r = this.data.newSceneryInfo,
      s = r.sceneryName,
      c = r.grade,
      d = r.imageInfo;
    if ("button" == e.from && t && t.shareinfo) a = t.shareinfo.title, n = t.shareinfo.path, i = t.shareinfo.imageUrl;
    else {
      a = s + (1 == c ? "(A)" : c > 1 && 6 > c ? "(" + c + "A)" : ""), n = "/page/home/index/index?shareUrl=" + encodeURIComponent(o) + "&tab=24";
      var l = d.imageList;
      i = l && l.length ? he(l[0].imageUrl, "_500x400_00") : "https://img1.40017.cn/cn/s/2020/miniprogram/sharedefaultimg.jpg"
    }
    return x.EventTrack.track("button" === e.from ? "100008" : "100565"), {
      title: a,
      path: n,
      imageUrl: i
    }
  },
  gobackHotel: function() {
    var e = getCurrentPages();
    if (e && 0 != e.length) {
      var t = e.findIndex((function(e) {
          return e && "page/hotel/pages/inlandnew/vitalviews/detail/index" == e.route
        })),
        a = {
          type: "orderdetail",
          hotelid: this.data.hotelid,
          ch: "wxsc_sightdetail_back"
        };
      e[t].$emit("detailBoom", a), c.default.back({
        delta: e.length - t - 1
      }), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "返回酒店详情页", "^返回酒店详情页_景点id：" + this.data.sceneryId + "^", "", "景点详情页")
    }
  },
  gobackHotelOrder: function() {
    var e = getCurrentPages();
    if (e && 0 != e.length) {
      var t = e.findIndex((function(e) {
        return e && "page/hotel/pages/inland/orderdetail/index" == e.route
      }));
      t > -1 ? c.default.back({
        delta: e.length - t - 1
      }) : c.default.go({
        url: "/page/pubBusiness/views/indents/projects/projects?productId=1004&productName=酒店"
      }), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "返回酒店订单详情页", "^返回酒店订单详情页_景点id：" + this.data.sceneryId + "^", "", "景点详情页")
    }
  },
  initUserIsOpenRemind: function() {
    var e = this,
      t = this.data,
      a = t.sceneryId,
      n = t.openId,
      i = t.unionId;
    o.default.getUserIsOpenRemind({
      params: {
        sceneryId: a,
        clientType: 1,
        subscriberOpenId: n,
        subscriberUnionId: i
      }
    }, (function(t) {
      if (t && 200 == t.StateCode && 1 == t.IsSucess) {
        var a = new Date((new Date).getTime()).toLocaleDateString(),
          n = e.format(a, "yyyy-MM-dd");
        e.setData({
          isRemind: t.Body,
          nowDate: n
        })
      }
    }))
  },
  updateOpenRemind: function(e) {
    var t = this,
      a = this.data,
      n = a.sceneryId,
      i = a.openId,
      r = a.unionId;
    o.default.updateSceneryOpenRemind({
      params: {
        sceneryId: n,
        clientType: 1,
        subscribeChannelKey: 0,
        isSubscriber: 1,
        subscriberOpenId: i,
        subscriberUnionId: r,
        code: e.detail.code || "",
        encryptedData: e.detail.encryptedData || "",
        iv: e.detail.iv || ""
      }
    }, (function(e) {
      e && 200 == e.StateCode && 1 == e.IsSucess && e.Body && t.setData({
        isRemind: !0
      }, (function() {
        wx.showToast({
          title: "设置成功，景区开园将通过短信的形式通知您",
          icon: "none",
          duration: 3e3
        }), t.trackData(M.getCurrentPageUrlWithArgs(), 2003, "开园提醒", "^开园提醒^景点id:" + t.data.sceneryId + "^景点名称:" + t.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
      }))
    }))
  },
  undateOpenRemind: function() {
    var e = this,
      t = this.data,
      a = t.sceneryId,
      n = t.openId,
      i = t.unionId;
    o.default.unsubscribeSceneryOpenRemind({
      params: {
        sceneryId: a,
        clientType: 1,
        subscriberOpenId: n,
        subscriberUnionId: i
      }
    }, (function(t) {
      t && 200 == t.StateCode && 1 == t.IsSucess && t.Body && e.setData({
        isRemind: !1
      }, (function() {
        wx.showToast({
          title: "开园提醒取消设置成功",
          icon: "none",
          duration: 3e3
        }), e.trackData(M.getCurrentPageUrlWithArgs(), 2003, "取消开园提醒", "^取消开园提醒^景点id:" + e.data.sceneryId + "^景点名称:" + e.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
      }))
    }))
  },
  openRedsInfo: function(e) {
    var t = e.detail,
      a = t.showRedsInfo,
      n = t.showOrder,
      i = t.couponDetailDes,
      o = t.redsBatchno,
      r = t.bookingNotesReds;
    this.setData({
      showRedsInfo: a,
      showOrder: n,
      couponDetailDes: i,
      redsBatchno: o,
      bookingNotesReds: r
    })
  },
  closeRedsInfo: function(e) {
    this.setData({
      showRedsInfo: !1
    }, (function() {}))
  },
  getIsFavorite: function() {
    var e = this,
      t = this.data,
      a = t.unionId,
      n = t.openId;
    o.default.favoriteAction({
      params: {
        unionId: a,
        openId: n,
        projectType: "2",
        productType: "1",
        productIds: [this.data.sceneryId + ""]
      }
    }, (function(t) {
      var a = t.Body;
      200 == t.StateCode && a.length && e.setData({
        favouriteId: a[0].id
      })
    }))
  },
  addCancelFavorite: function() {
    var e = this,
      t = this.data,
      a = t.unionId,
      n = t.openId;
    this.data.favouriteId ? (o.default.calcelFavoriteAction({
      params: {
        unionId: a,
        openId: n,
        ids: [this.data.favouriteId],
        projectType: 2
      }
    }, (function(t) {
      200 == (t.Body, t.StateCode) ? (ue("取消收藏"), e.setData({
        favouriteId: ""
      })) : ue(t.ResultMsg || "取消收藏失败")
    })), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "收藏点击", "^收藏^取消收藏^景点id:" + this.data.sceneryId + "^", "", "景点详情页")) : (o.default.addFavoriteAction({
      params: {
        unionId: a,
        openId: n,
        productId: this.data.sceneryId,
        projectType: "2",
        productType: "1",
        title: this.data.sceneryInfo.SceneryName,
        price: this.data.sceneryInfo.FacePrice,
        cityId: this.data.sceneryInfo.CityId
      }
    }, (function(t) {
      var a = t.Body;
      200 == t.StateCode && a.id ? (ue("收藏成功"), e.setData({
        favouriteId: a.id
      })) : ue(t.ResultMsg || "收藏失败")
    })), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "收藏点击", "^收藏^收藏^景点id:" + this.data.sceneryId + "^", "", "景点详情页")), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "收藏点击", "^" + (this.data.favouriteId ? "取消收藏" : "收藏") + "^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
  },
  checkHasAdView: function() {
    var e = this,
      t = {
        clientType: 1,
        KeyTagTypeList: [{
          RequestType: 25091,
          Count: 1
        }],
        ProvinceId: 0,
        CityId: this.data.sceneryInfo.CityId
      };
    o.default.getADConfig({
      params: t
    }, (function(t) {
      200 == t.StateCode && t.Body.length && (e.trackData(M.getCurrentPageUrlWithArgs(), 2003, "浮标广告位曝光", "^浮标广告位^景点id：" + e.data.sceneryId + "^景点名称:" + e.data.sceneryInfo.SceneryName + "^", "", "景点详情页", ""), e.setData({
        adInfo: t.Body[0]
      }))
    }))
  },
  getCouponCrossMarketing: function() {
    var e = this,
      t = this;
    o.default.couponCrossMarketing({
      params: {
        clientType: V,
        unionId: t.unionid,
        isOffLine: 1,
        fromPage: 4,
        plateId: G,
        cityId: this.data.sceneryInfo.CityId,
        resourceId: this.data.sceneryId
      }
    }, (function(a) {
      if (a && 200 == a.StateCode && a.Body && a.Body.couponInfoList) {
        var n = a.Body.couponInfoList && a.Body.couponInfoList[0].projectName,
          i = 0,
          o = !0;
        e.setData({
          couponInfoList: a.Body.couponInfoList
        });
        var r = a.Body && a.Body.couponDetailDes && a.Body.couponDetailDes.length ? a.Body.couponDetailDes : [];
        a.Body.couponInfoList.forEach((function(e) {
          "酒店" == e.projectName && (o ? (i = e.amount, o = !1, n = e.projectName) : i += e.amount), o && (n && n != e.projectName ? (n = "", i += e.amount) : i += e.amount)
        })), t.setData({
          couponDetailDes: r,
          couponProjectName: n,
          couponNum: i,
          coupondesc: a.Body.labelName,
          backCardData: a.Body || ""
        }), "酒店" == n && i && e.trackData(M.getCurrentPageUrlWithArgs(), 2003, "酒店红包AD位曝光", "^酒店红包AD位^景点id：" + e.data.sceneryId + "^景点名称:" + e.data.sceneryInfo.SceneryName + "^unionid:" + e.data.unionId + "^", "", "景点详情页")
      }
    }))
  },
  toBlindbox: function() {
    this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "浮标广告位点击", "^浮标广告位^景点id：" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页", ""), c.default.go({
      url: this.data.adInfo.LinkModel.JumpUrl
    })
  },
  isShowHelpLabelTipFn: function(e) {
    this.setData({
      isShowHelpDescPop: !this.data.isShowHelpDescPop,
      nowHelpCityPopInfo: e.detail || null
    })
  },
  trackData: function(e, t, a, n) {
    var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
      o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "景点详情页",
      r = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "",
      s = [o, a];
    a = s[0], o = s[1], C.default.ev({
      pagename: e,
      productCode: t,
      label: a,
      value: n,
      category: i,
      action: o,
      ch: r
    })
  },
  closehotelCouponTip: function() {
    this.setData({
      ishotelCoupon: !1
    })
  },
  reserve: function() {
    this.closehotelCouponTip(), this.toTickets(), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "23酒店红包AD位弹窗点击", "^立即预订^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^unionid:" + this.data.unionId + "^", "", "景点详情页")
  },
  gotoOnedetail: function(e) {
    var t = e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.lineid || "",
      a = e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.linename || "",
      n = e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.goodname || "",
      i = e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.onedaytravleurl || "",
      o = e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.navigationbarid || "",
      r = e.currentTarget.dataset,
      s = r.hindex,
      d = r.lindex;
    this.trackData(M.getCurrentPageUrlWithArgs(), 2003, n + "线路点击", "^点击按钮：预订^货架品类位置顺序:" + (d + 1) + "^产品位置:" + (s + 1) + "^景点id：" + this.data.sceneryId + "^ " + n + "id：" + t + "^", "", "景点详情页");
    var l = c.default.getNewCh(60);
    l = c.default.getNewCh(2029), 0 == i.indexOf("http") && (i = "/page/home/webview/webview?isRdUserId=1&src=" + encodeURIComponent(i)), c.default.go({
      url: i,
      params: {
        ch: l
      }
    }), "29902" == o ? this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "日游门票套餐模块点击", "^景点id:" + this.data.sceneryId + "^资源点击类型:日游门票套餐^产品id:" + t + "^产品名称:" + a + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^货架分类名称:" + n + "^unionid:" + this.data.unionId + "^", "", "景点详情页") : this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "一日游产品点击", "^景点id:" + this.data.sceneryId + "^产品id:" + t + "^景点城市id:" + this.data.sceneryInfo.CityId + "^unionid:" + this.data.unionId + "^", "", "景点详情页")
  },
  openFreeNoOrderpop: function(e) {
    var t = {},
      a = "",
      n = e.currentTarget.dataset && e.currentTarget.dataset.item;
    n ? (t = n, a = n.ticketName, this.data.isMountList && (t = [{
      title: n.ticketName,
      des: n.limitDesc,
      detail: n.detail
    }]), this.data.isMountList && e.currentTarget.dataset.freemount && (t[0].des = "适用条件：" + n.limitDesc)) : (t = e.detail.limitconditionsdes, a = e.detail.ticketName), this.setData({
      isFreeNoOrderpop: !0,
      preferntialitem: t
    }), this.trackData(M.getCurrentPageUrlWithArgs(), "b_2001", "非预约免费人群票", "^非预约免费人群票^票型名称：" + a + "^操作：点击^景点id：" + this.data.sceneryId + "^", "", "景点详情页")
  },
  closeFreeNoOrderpop: function(e) {
    this.setData({
      isFreeNoOrderpop: !1
    })
  },
  openEarlyPopup: function(e) {
    var t = !0;
    "openEarlyPopup" === e.type && (t = e.detail.flag), t ? (this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "先订后付说明点击", "^先订后付说明点击^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^目的地城市id:" + this.data.sceneryInfo.CityId + "^定位城市id:" + this.data.locationData.Id + "^unionid:" + this.data.unionId + "^", "", "景点详情页"), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "先订后付弹窗曝光", "^先订后付弹窗曝光^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^目的地城市id:" + this.data.sceneryInfo.CityId + "^定位城市id:" + this.data.locationData.Id + "^unionid:" + this.data.unionId + "^", "", "景点详情页")) : this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "先订后付弹窗关闭", "^先订后付弹窗关闭^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^目的地城市id:" + this.data.sceneryInfo.CityId + "^定位城市id:" + this.data.locationData.Id + "^unionid:" + this.data.unionId + "^", "", "景点详情页"), this.setData({
      visiableEarlyPopup: t,
      earlyBookDes: e.currentTarget.dataset.des || ""
    })
  },
  handleBookInfoBook: function(e) {
    var t = e.detail.renderId,
      a = this.selectComponent("#" + t);
    a ? a.useBookPop() : (L.default.putData({
      event_id: "handleBookInfoBookError",
      event_name: "handleBookInfoBookError",
      log_level: "error",
      target: "子组件未找到"
    }), console.error("子组件未找到"))
  },
  preventOutPopMove: function() {},
  getTabItemNum: function(e) {
    var t = this.data,
      a = t.renderPriceList,
      n = t.newSceneryInfo,
      i = t.sceneryIntroList,
      o = t.recommendTabLength,
      r = t.fromAgent,
      s = n && n.gzhHideJDFJ;
    if ((this.recommendLoaded || s) && this.priceListloaded && this.playGuideLoaded) {
      var c = this.cacheTabItemList;
      a.length || (c = c.filter((function(e) {
        return "PriceList" !== e.id
      }))), (s || !o) && (c = c.filter((function(e) {
        return "Recommend" !== e.id
      }))), i.length || (c = c.filter((function(e) {
        return "PlayGuide" !== e.id
      }))), this.cacheTabItemList = c, ("PriceList" === e || "Recommend" === e) && this.getNewElementHight(c), r && (c = c.filter((function(e) {
        return "Comment" !== e.id && "Recommend" !== e.id
      }))), this.setData({
        tabItemList: c
      })
    }
  },
  sendRedPackage: function() {
    var t = this;
    return n(e().mark((function a() {
      var n, i, s, d, l, u, h, p, f, g, m, y, I;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return getApp().wlGlobalData.getDetailPageRedpackageInfo = t.getDetailPageRedpackageInfo.bind(t), e.prev = 1, n = c.default.getRefid(), i = t.data, s = i.unionId, d = i.openId, l = i.localCityId, u = i.sceneryId, e.next = 6, o.default.sendRedPackageSync({
              params: {
                sceneryId: u,
                platId: G,
                unionId: s,
                openId: d,
                refId: n,
                userLocationCityId: l,
                fromPage: 3
              }
            });
          case 6:
            if (!(h = e.sent) || !h.Body || 0 === h.Body.couponAnimationType) {
              e.next = 16;
              break
            }
            if (p = h.Body, f = p.couponAnimationType, g = p.couponList, m = p.wxSearchChannel, g && g.length) {
              e.next = 11;
              break
            }
            return e.abrupt("return");
          case 11:
            y = {
              couponFacePopData: h.Body,
              showCouponFacePop: 1 !== f && m
            }, I = h.Body.abTestResult && h.Body.abTestResult["20260413_bk3wxHotelCross"] || "Z", t.data.hotelCrossAbResult !== I && (y.hotelCrossAbResult = I), t.directChargData = y, r.default.emit("openSendCouponPop");
          case 16:
            e.next = 20;
            break;
          case 18:
            e.prev = 18, e.t0 = e.catch(1);
          case 20:
          case "end":
            return e.stop()
        }
      }), a, t, [
        [1, 18]
      ])
    })))()
  },
  openSendCouponPop: function() {
    var e = this.data,
      t = e.renderPriceList,
      a = e.allPriceListLoaded,
      n = e.hotelCrossAbResult;
    if (a && this.directChargData) {
      var o = t.some((function(e) {
          return 0 === e.outNavigationBar
        })),
        s = t.some((function(e) {
          return "29909" == e.navigationBarId
        }));
      if (this.directChargData) {
        var c = this.directChargData,
          d = c.couponFacePopData,
          l = c.showCouponFacePop;
        (1 === d.couponAnimationType && 1 === d.ifSendHotelCoupon && s || 1 === d.couponAnimationType && 1 !== d.ifSendHotelCoupon && o || 1 !== d.couponAnimationType && o && s) && ("A" !== n && "Z" !== n || this.isWxSearch || (this.directChargData.showCouponFacePop = !1), this.setData(i({}, this.directChargData)), l && x.EventTrack.track(100951, d))
      }
      r.default.off("openSendCouponPop", this._openSendCouponPop)
    }
  },
  showSelectDate: function(e) {
    var t = e.detail,
      a = this.data.countryId,
      n = t.today || this.format(new Date, "yyyy-MM-dd"),
      i = {
        showCalendary: !0,
        mountCalendarDate: {}
      };
    "showMountSelectDate" === e.type ? (i.toCalendayLocation = t.toCalendayLocation, i.mountCalendarDate = t.mountCalendarDate, i.calendarType = t.calendarType, i.monthCount = 4, i.selectMountDate = t.selectMountDate, i.calendarDes = t.subscribeObj, i.isMountCalendar = !0, i.ticketIndex = t.ticketIndex) : (i.calendarType = "detailCalendar", i.monthCount = 2, i.isMountCalendar = !1, i.toCalendayLocation = this.data.selectDate ? "date" + this.data.selectDate.replace(/-/g, "") : "date" + n.replace(/-/g, ""), this.trackData(M.getCurrentPageUrlWithArgs(), 2003, "可订日期筛选项点击", "^更多日期^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页")), this.setData(i), this.initCalendary(n, a)
  },
  handlePageScrollEnd: function(e) {
    var t = this,
      a = e.detail.velocity;
    a && 0 === a.y || (this.pageScrollEndTimer && clearTimeout(this.pageScrollEndTimer), this.pageScrollEndTimer = setTimeout((function() {
      wx.createSelectorQuery().select("#detail_scroll").scrollOffset().exec((function(e) {
        var a = getCurrentPages();
        if (a.length && !a[a.length - 1].route.includes("/scenery/detail/detail")) return;
        if (e && e.length > 0) {
          var n = e[0] && e[0].scrollTop,
            i = t.data,
            o = i.showTitleNav,
            r = i.rpx2px,
            s = i.newSceneryInfo,
            c = i.totalTopHeight,
            d = i.topImgHeight,
            l = i.headIconOpacity,
            u = i.statusBarHeight,
            h = (d - 30 + 24 + (s && s.noticTxt ? 70 : 0) + 54) * r - (34 + c),
            p = u >= n ? 1 : h >= n ? .16 : 0,
            f = o;
          if (n > h && !o) f = !0;
          else if (h > n && o) f = !1;
          else if (l === p && f === o) return;
          t.setData({
            headIconOpacity: p,
            showTitleNav: f
          }, (function() {
            f ? t.pVideoPausedAndPlay("pause", "scroll") : t.pVideoPausedAndPlay("play")
          }))
        }
      }))
    }), 1e3))
  },
  preventMove: function(e) {},
  fetchTrafficRecommend: function() {
    var t = this;
    return n(e().mark((function a() {
      var n, i, r, s, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (n = K.wlGlobalData.trackLocation, i = t.data, r = i.sceneryId, !i.fromAgent) {
              e.next = 4;
              break
            }
            return e.abrupt("return");
          case 4:
            return s = {
              sceneryId: r,
              bdLon: n && n.longitude || "",
              bdLat: n && n.latitude || "",
              cityId: n && n.cityId || "",
              deviceId: t.data.unionId,
              unionId: t.data.unionId
            }, e.prev = 5, e.next = 8, o.default.bk3TrafficRecommend({
              params: s
            });
          case 8:
            (c = e.sent).IsSucess && 200 == c.StateCode && t.setData({
              trafficRecommend: c.Body
            }), e.next = 14;
            break;
          case 12:
            e.prev = 12, e.t0 = e.catch(5);
          case 14:
          case "end":
            return e.stop()
        }
      }), a, t, [
        [5, 12]
      ])
    })))()
  },
  JumpToTrafficList: function(e) {
    var t = e.currentTarget.dataset,
      a = t.url,
      n = t.productId,
      i = t.index;
    x.EventTrack.track(100847, {
      productId: n,
      index: i
    }), 2 == n || 7 == n ? c.default.go({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(a)
    }) : a && c.default.go({
      url: a
    })
  },
  fetchDetailRightInfo: function() {
    var t = this;
    return n(e().mark((function a() {
      var n, i, r, s, d, l, u, h, p, f;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (n = t.data, i = n.sceneryId, r = n.unionId, s = n.fromAgent, d = n.newSceneryInfo, !s) {
              e.next = 3;
              break
            }
            return e.abrupt("return");
          case 3:
            return l = {
              resourceId: i,
              platId: 852,
              userKey: r,
              deviceId: r,
              source: "1",
              searchChannel: c.default.getOptions().channelOrigin ? 1 : 0,
              selectCityId: d.cityId
            }, e.next = 6, o.default.getDetailRightInfo({
              params: l
            });
          case 6:
            u = e.sent;
            try {
              u.IsSucess && 200 == u.StateCode && (h = u.Body, p = h.rights.find((function(e) {
                return e.mileageAmount && e.mileageNum
              })) || null, f = h.rights.find((function(e) {
                return 103094 === e.projectId
              })), t.setData({
                detailRightInfo: h,
                mileage: p,
                hotelHeadTagExpose: !!f
              }))
            } catch (e) {}
          case 8:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  refreshData: function() {
    var t = this;
    return n(e().mark((function a() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return t.initDetailPriceList(), e.next = 3, t.sendRedPackage();
          case 3:
            t.getDetailPageRedpackageInfo();
          case 4:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  updateCityCardVisible: function(e) {
    this.setData({
      cityCardVisible: !!e.detail
    })
  },
  showPriceExplain: function(e) {
    var t = e.detail,
      a = t.categorylist,
      n = t.discountList,
      i = t.totalDiscount,
      o = t.focusAmount;
    this.setData({
      showPriceExplanation: !0,
      categorylist: a,
      discountList: n,
      totalDiscount: i,
      focusAmount: o
    })
  },
  closePriceExplain: function() {
    this.setData({
      showPriceExplanation: !1
    })
  },
  priceGoOrder: function() {
    var e = this;
    this.setData({
      showPriceExplanation: !1
    }, (function() {
      e.selectComponent("#dateScenePopUnion").goPage()
    }))
  },
  showDaytripInfoPop: function(e) {
    var t = e.detail,
      a = t.productCode,
      n = t.productName,
      i = t.packageCode,
      o = t.showSupplierInfo;
    this.setData({
      showBookInfoPlayPop: !0,
      showDayTripProductCode: a,
      showDayTripProductName: n,
      showDayTripPackageCode: i,
      showDayTripSupplier: o
    })
  },
  closeBookInfoPlayPop: function() {
    this.setData({
      showBookInfoPlayPop: !1
    })
  },
  showDaytripDiscountPop: function(e) {
    var t = e.detail.discountInfoList;
    this.setData({
      showPackageDiscountPop: !0,
      packageDiscountPopData: t
    })
  },
  closePackageDiscountPop: function() {
    this.setData({
      showPackageDiscountPop: !1,
      packageDiscountPopData: null
    })
  },
  loadNoticeInfo: function() {
    var t = this;
    return n(e().mark((function a() {
      var n, i, r, s, c, d, l;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = t.data, i = n.sceneryId, r = n.sceneryInfo, e.prev = 1, e.next = 4, o.default.getNoticeV2({
              params: {
                resourceId: i,
                cityId: r.CityId,
                pageCode: "bk3",
                platId: G
              }
            });
          case 4:
            (s = e.sent).IsSucess && "200" == s.StateCode && (c = s.Body, (d = c.noticeItems).length > 1 ? c.noticeTipList = d.map((function(e) {
              return e.noticeTitle
            })) : 1 === d.length && (l = d[0], c.noticeTipTitle = l.noticeTitle, l.noticeContent && Array.isArray(l.noticeContent) && (c.noticeTipList = l.noticeContent.map((function(e) {
              return e.content.replace(/<br\s*\/?>/g, "")
            })).filter(Boolean))), t.setData({
              commonNoticeData: c
            })), e.next = 10;
            break;
          case 8:
            e.prev = 8, e.t0 = e.catch(1);
          case 10:
          case "end":
            return e.stop()
        }
      }), a, t, [
        [1, 8]
      ])
    })))()
  },
  initDateScenePopLoaded: function() {
    this.setData({
      showInitDateScenePop: !1
    })
  },
  onMapLoadError: function() {
    this.setData({
      hotelMapLoaded: !1
    })
  },
  scrollToHotel: function() {
    var e = this.data.renderPriceList.findIndex((function(e) {
      return "29909" === e.navigationBarId
    })); - 1 !== e && this.setSelectedNavId({
      currentTarget: {
        dataset: {
          index: e,
          item: this.data.renderPriceList[e]
        }
      }
    }, !0)
  },
  visibleSceneryHotelDiscountPop: function(e) {
    var t = e.detail || {},
      a = t.show,
      n = t.data,
      i = {
        showSceneryHotelDiscountPop: a
      };
    void 0 !== n && (i.sceneryHotelDiscountPopData = n), this.setData(i)
  }
}));