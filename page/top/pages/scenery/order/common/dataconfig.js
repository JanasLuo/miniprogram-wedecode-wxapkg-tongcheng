var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (e[i] = o[i])
    }
    return e
  },
  t = require("../../../../utils/enum"),
  o = getApp(),
  i = {
    requestStatus: t.ApiRequestStatus.DEFAULT,
    ApiRequestStatus: t.ApiRequestStatus
  };
module.exports = {
  data: e({
    trackConfigLoaded: !1,
    isHasCart: !1,
    isAddCart: !1,
    pageDataLoading: !1,
    touristsListLoading: !0,
    hasTouristsLoading: !o.globalData || !o.globalData.touristsList || 0 !== o.globalData.touristsList.length,
    firstPage: !1,
    windowHeight: 0,
    statusBarHeight: 40,
    navBarHeight: 0,
    sceneryName: "",
    titleName: "",
    scrollIntoViewOffset: 0,
    scrollId: "",
    touristErrorAnimation: "",
    sidNotice: null,
    healthInfo: null
  }, {
    selectDate: "",
    isSession: !1,
    sessionInfo: [],
    isTermTicket: !1,
    basicInfo: null,
    selectPriceInfo: null,
    dateSrollLeft: 0,
    priceCalendarList: [],
    countryId: "",
    holidayDesSetting: {},
    recommendPriceIndex: 0,
    recommendPriceInfoList: [],
    tips: [],
    showIconIndex: -1,
    precastDescInfo: null,
    autoPrecastVisible: !1,
    precastChecked: !0,
    resourceHotelIncludes: [],
    packageInfos: [],
    moreListShow: !1,
    recommendTicketCount: 0,
    skeletonList: [],
    bookLimit: "",
    showid: ""
  }, {
    visiableEarlyPopup: !1,
    earlyBookDes: "",
    earlyBookTitle: ""
  }, {
    textPopObj: null,
    textPopVisible: !1,
    commonNoticeData: null,
    showCommonNoticePop: !1,
    showBookingNotes: !1,
    newBookingNotes: null,
    scrollIntoViewId: "",
    attachMsgSubmitData: {},
    msgFillIsEmpty: !0,
    showMesTip: !1,
    showMesTipTime: 8,
    payMethodList: [{
      label: "先订后付",
      value: 1,
      description: "0元下单 出游前1天23点前付款"
    }, {
      label: "立即支付",
      value: 2,
      description: "微信快捷支付"
    }],
    payType: 1,
    showEarlyBookTip: !1
  }, {
    totalPrice: "",
    savePrice: 0,
    isFree: !1,
    preTotalPrice: 0,
    showTotalPrice: 0
  }, {
    showDateScenePop: !1,
    showDateScenePopDelay: !1,
    sceneTicketsData: null
  }, i, {
    daytripExplainList: [],
    daytripExplainListSrollLeft: 0,
    explainSelectProductIndex: -1,
    explainSelectPackageIndex: 0,
    cacheExplainSelectPackageIndex: 0,
    explainSelectProductCode: null,
    explainSelectPackageCode: null,
    daytripExplainPopVisible: !1,
    showExplainBookNotesIndex: 0,
    selectedExplainTab: "journey",
    explainDetail: {},
    explainCostExpand: !0,
    explainRefundExpand: !1,
    explainUseExpand: !1,
    peopleTypeIndex: 0,
    explainRefundDetail: {},
    explainSaleInfo: {},
    selectDaytripExplainPrice: 0,
    selectDaytripExplainTitle: "",
    hasDaytripExplain: !1,
    isFirstLoadDaytripExplain: !0
  }, {
    showPriceBreakdown: !1,
    categorylist: [],
    discountList: []
  }, {
    show: !1,
    title: {
      text: "",
      color: ""
    },
    content: [{
      text: "",
      color: ""
    }],
    confirmButtom: "",
    cancelButtom: "",
    submitFn: function() {},
    cancelFn: function() {}
  }, {
    touristsData: {
      needPeopleCount: 0,
      remainingPeopleCount: 0,
      showInputModule: !1
    },
    touristsPop: {
      showListPop: !1,
      policyTouristsItem: null,
      selectedTouristIdList: [],
      disableSelectedTouristIdList: [],
      needSelectTouristCount: 0,
      unionId: "",
      openId: "",
      policyIndex: -1,
      crowdIndex: -1,
      peopleIndex: -1,
      showEditPop: !1,
      touristInfo: {},
      type: "add",
      policyInfo: {}
    },
    noTouristsInfo: {
      formConfig: [],
      formVal: {}
    },
    touristsList: [],
    touristsListPageIndex: 1,
    policyTouristsList: [],
    fastTouristsList: [],
    initUserInfoList: [],
    additionalInforData: {},
    agreePrivacyAuthorization: !0,
    orderSubscribeSwitch: !1,
    allHideTime: 0,
    showDownPromotions: !1,
    downPromotionsData: [],
    hotelCrossAbResult: "",
    outOfStockDaytripData: null
  }, {
    winFreeOrderInfo: null,
    showWinFreeOrderPop: !1,
    chooseWinFreeOrder: !1,
    tiedSaleExplainPopVisible: !1,
    footerBtnText: ""
  }, {
    detainmentPop: {
      show: !1,
      title: "",
      subText: "",
      icon: "hot",
      richText: "",
      sureText: "继续预订",
      cancelText: "狠心离开"
    },
    detainmentRedTimeStr: "",
    detainmentRedDay: 0
  }, {
    showBookInfoPlayPop: !1,
    showDayTripProductCode: "",
    showDayTripProductName: "",
    showDayTripPackageCode: "",
    showDayTripSupplier: !0,
    promotionUseDescList: [],
    fromAgent: !1
  }),
  clickStudentTourist: {
    click: !1,
    policyIndex: 0,
    crowdIndex: 0,
    index: 0
  },
  unionId: "",
  openId: "",
  sectoken: "",
  isFirstLoad: !0,
  sceneryId: "",
  policyId: "",
  selectDate: "",
  productId: "",
  shelfId: "",
  showname: "",
  extraMap: "",
  queryMultipleAttributes: 0,
  showDramaList: [],
  saleResourceId: "",
  saleJobCode: "",
  fromWebWhere: 0,
  from: "",
  refId: "",
  orgpagename: "",
  traceToken: "",
  ch: "",
  of: "",
  if: "",
  navigationBarName: "",
  navigationBarId: "",
  defaultDate: "",
  priceCalendarData: [],
  mainCountdown: null,
  shopCountdown: [],
  submitIng: !1,
  frontPromotionData: null,
  hasSceneModal: !1,
  hideTimeStamp: 0,
  promotionEnd: !1,
  hasNoSelectDate: !1,
  hasNoSelectPriceInfo: !1,
  daytripExplainEnd: !1,
  pageShow: !1,
  locationTrackReported: !1,
  timer: null,
  hasShowPromotions: !1,
  hasShowWinFreeOrder: !1,
  hasClickWinFreeOrderBtn: !1,
  hasInputlinkerMobile: !1,
  isFirstcomputeAllPeopleCount: !0,
  subscribeList: []
};