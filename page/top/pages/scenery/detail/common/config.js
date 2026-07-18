var e, t = require("../../../../utils/util"),
  i = (e = t) && e.__esModule ? e : {
    default: e
  },
  o = {
    blockContainList: new Array(5),
    priceList: [],
    allpolicyCount: 0,
    ShowLabelPolicies: [],
    priceLabelList: [],
    priceLoad: !0,
    policyindex: 0,
    isShowAngleMark: 0,
    serverTime: "",
    secKillList: [],
    saleList: [],
    seckillTabIndex: -1,
    qgtabindex: 0,
    labelinidex: -1,
    showlabeldesc: !0,
    bookingNotes: null,
    showBookingNotes: !1,
    hideBookingNotes: !0,
    bookingNotesLp: null,
    showBookingNotesLp: !1,
    hideBookingNotesLp: !0,
    relationPriceList: [],
    isCoupons: 0,
    priceIntroExpand: !1,
    productWarn: "",
    priceListCountDown: null,
    countindex: 0,
    firstLoad: !0,
    showDateFilter: 0,
    ishotelCoupon: !1,
    serverTimeDelays: 0,
    isMountList: !0,
    mountPeopletList: [],
    selectConsumeTypeIndex: -1,
    consumeTypeInfosList: [],
    consumeTypeScrollX: 0,
    allProductListSideBar: [],
    sideBarIndex: 0,
    hotelCount: 0,
    hotelHeight: 0,
    hotelHtmlList: [],
    filterDateNodeHeight: 0
  },
  s = i.default.formatDate(new Date),
  a = i.default.addDate(s, 1),
  n = {
    loading: !1,
    traceToken: "",
    filterInfo: {},
    lowPrice: 0,
    highPrice: 1500,
    abVersion: "",
    selectFilter: null,
    isSelectFilter: !1,
    inited: !1,
    beginDate: s,
    endDate: a,
    showCheckInDate: i.default.formatDate(s, "MM月dd日"),
    showCheckOutDate: i.default.formatDate(a, "MM月dd日"),
    checkInDays: i.default.diffDays(a, s)
  };
module.exports = {
  hotHotelData: n,
  priceListObj: o,
  askObj: {
    askList: [],
    askCount: 0
  },
  commentsObj: {
    commentsCount: 0,
    commentsList: [],
    allCommentInfo: {},
    commentList: [],
    showCollapse: !1,
    collapse: !1
  },
  sceneryInfoObj: {
    isShowCommentImgUrlListHeight: 0,
    sceneryInfoLoading: !0,
    sceneryInfo: {
      VideoUrl: ""
    },
    themeLabelList: [],
    favouriteId: "",
    locationData: {},
    isIPhoneX: !1,
    isIOS: !1,
    titleBarHeight: 44,
    cityRankingInfos: {},
    commonNoticeData: null,
    showCommonNoticePop: !1,
    showCommonNoticePopIndex: 0
  },
  playGuideObj: {
    playGuideList: []
  },
  priceInfoObj: {
    priceExplain: ["1.划线价格指商品或服务的门市价、服务提供商的指导价、零售价或该商品或服务曾经展示过的销售价等，并非原价；产品信息实时更新、市场价格波动等原因都可能导致价格与您预订时展示的价格不一致，该价格仅供您参考。", "2.未划线价格指商品或服务的实时标价，为在划线价基础上计算的优惠金额。具体成交价格根据商品或服务参与的活动，或会员使用优惠券等具体情况发生变动，最终以订单结算价格为准。", "3.此说明仅当出现价格比较时有效。若服务提供商单独对划线价格进行说明的，以服务提供商的说明为准。如有疑问，您可以在预订前联系客服进行咨询。"],
    showMorePriceExplain: !1
  },
  cardMess: {
    showCardPop: !1,
    cardContent: "",
    isWxSearchResult: !1
  },
  ticketTensionTipConfig: {
    showticketTensionTipPop: !1,
    ticketTensionTipSelect: !1,
    ticketTensionTipImg: "",
    ticketTensionTipTxt: "",
    ticketTensionTipIsOpen: !1,
    ticketTensionTipBack: !1
  },
  cardModule: {
    cardInfoList: [],
    cardLabelList: [],
    isShowCardList: !1,
    hotelCouponRightsInfo: null
  },
  calendaryObj: {
    showCalendary: !1,
    dates: [],
    selectDate: "",
    selectDateStr: "",
    hasBuildDate: "",
    calendarParam: {
      today: "",
      startDate: "",
      endDate: "",
      dateGrow: 1
    },
    holidays: [],
    festivals: {},
    toCalendayLocation: ""
  },
  helpPricePopObj: {
    isShowHelpDescPop: !1,
    isShowHelpPricePop: !1,
    nowHelpCityPopInfo: null,
    nowHelpPolicyItem: null
  },
  isShowChunjieLabel: !1,
  superSaveObj: {
    superSaveActiveTabIndex: 0
  },
  detailPriceListObj: {
    filterInfo: {},
    isFilterSticky: !1,
    bookDayInfo: {},
    beginDay: "",
    endDay: "",
    isSelectNotFilterDay: !1,
    filterCrowdIds: [],
    filterLabelIds: [],
    filterBenefitIds: [],
    filterScrollLeft: 0,
    outerPriceListInfo: {},
    renderPriceList: [],
    collapseBtnList: [],
    hasSideBar: !0,
    hasTopBar: !1,
    isTopBarSticky: !1,
    selectedSideBarIndex: 0,
    sideBarScrollHeight: 0,
    filterHeight: 0,
    showPriceListSkeleton: !0,
    serverTimeMS: 0,
    detailPriceStyle: {
      beAmtSize: 40,
      afAmtSize: 22,
      preSize: 22,
      tailSize: 20,
      amtColor: "#FF3300",
      beAmtStyle: "transform:translateY(1rpx);",
      tailStyle: "transform:translateY(-2rpx);"
    },
    btmBarController: {},
    hotelJumpInfo: null,
    countryId: 1,
    activeTabIndex: 0,
    subTitleStickyState: !1,
    hotelCrossCouponType: 0
  },
  topImgObj: {
    topImgList: [],
    topImgTabList: [],
    currentTab: -1,
    currentIndex: 0,
    tabTranslateX: 0,
    isUserClick: !1,
    isMuted: !0,
    imgLastIndex: -1,
    hasComment: !1,
    hasRendered: !1,
    headCommentInfo: null,
    topImgHeight: 430,
    menuWidth: 100,
    swiperIndex: 0,
    screenWidth: 0
  },
  popObj: {
    freeTicketVisible: !1,
    freeTicketData: [],
    peopleIntroVisible: !1,
    peopleIntroTitle: "",
    peopleIntroTrackConsumers: "",
    peopleIntroData: [],
    discountInfoVisible: !1,
    benefitsPolicyitem: null,
    couponandtipsVisible: !1,
    couponandtipsData: [],
    priceStarFilterPopVisible: !1,
    showBookInfoPlayPop: !1,
    showDayTripProductCode: "",
    showDayTripProductName: "",
    showDayTripPackageCode: "",
    showDayTripSupplier: !0
  }
};