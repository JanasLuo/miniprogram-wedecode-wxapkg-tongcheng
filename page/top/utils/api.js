require("../../../@babel/runtime/helpers/Objectvalues");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(o, u) {
        try {
          var a = t[o](u),
            l = a.value
        } catch (e) {
          return void r(e)
        }
        return a.done ? void e(l) : Promise.resolve(l).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  o = function() {
    function e(e, t) {
      for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
      }
    }
    return function(t, r, n) {
      return r && e(t.prototype, r), n && e(t, n), t
    }
  }(),
  u = t(require("./Tracer")),
  a = t(require("./User")),
  l = t(require("../utils/config")),
  d = t(require("../../../util/util")),
  c = require("../../../util/md5"),
  i = require("./dateTime"),
  s = require("../../../util/config"),
  f = t(require("./navigation")),
  m = require("../track/eventTrack"),
  w = t(require("../utils/util")),
  g = (wx.tn.regeneratorRuntime, l.default.encryptionConfig[0]),
  h = {
    getWelfare: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceService/sendResourceDiscount"
    },
    additionProductsNew: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/allAdditionProducts",
      params: {
        onLineFrom: 1
      },
      timeout: 1e4
    },
    getLinkmanSV: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getlistLinkman"
    },
    addLinkman: {
      url: l.default.newSceneryHost + "/linkman/addLinkman?WL_NOCHECK_URL_GQ=1"
    },
    getSceneryNotes: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/PolicyBookingNotes?WL_NOCHECK_URL_GQ=1"
    },
    getNewBookingNotes: {
      url: l.default.transmitHost + "/scenery/policyBookingNotesNew"
    },
    getMachineOrderInfo: {
      url: l.default.wchat17u + "/wlfrontend/machine/order/GetMachineOrderInfo"
    },
    getSubmitCreateOrder: {
      url: l.default.wchat17u + "/wlfrontend/miniprogram/Order/CreateOrder?WL_NOCHECK_URL_GQ=1"
    },
    getPolicyInfo: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/FrontDeskPolicyInfo?WL_NOCHECK_URL_GQ=1"
    },
    taskdetailsByTaskConfigId: {
      url: l.default.wchat17u + "/actgateway/marketcenter.java.active.template.website/api/standardtask/taskdetailsByTaskConfigId",
      params: {
        platId: 6
      }
    },
    finishTaskFront: {
      url: l.default.wchat17u + "/actgateway/marketcenter.java.active.template.website/api/standardtask/finishTaskFront",
      params: {
        platId: 6
      }
    },
    getProductPrice: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/SceneryProductPrice?WL_NOCHECK_URL_GQ=1"
    },
    getProductPriceNew: {
      url: l.default.transmitHost + "/scenery/priceCalendarListV1"
    },
    getPolicyIdSv: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/GetResourcePolicyId?WL_NOCHECK_URL_GQ=1"
    },
    getOrderStateTrackNew: {
      url: l.default.newSceneryHost + "/order/orderCenter/getOrderStateTrack"
    },
    newSendWeChatCard: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/resourceservice/NewSendWeChatCard?WL_NOCHECK_URL_GQ=1"
    },
    blackWhaleRightsInfos: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/BlackWhaleRightsInfos?WL_NOCHECK_URL_GQ=1",
      params: {
        TypeId: 29902
      }
    },
    getCityInfo: {
      url: l.default.mobile + "wlfrontend/utils/getCityInfo"
    },
    getABTest: {
      url: l.default.newSceneryHost + "/abtest"
    },
    couponCrossMarketing: {
      url: l.default.transmitHost + "/resourceService/couponCrossMarketing"
    },
    getStayCoupons: {
      url: l.default.newSceneryHost + "/fromRefidGetRedPacket"
    },
    getHotword: {
      url: l.default.wchat17u + "/wlfrontend/module/list/hotWords"
    },
    getOrderCodeImg: {
      url: l.default.wchat17u + "/wlfrontend/module/orderDetail/getOrderCodeImg"
    },
    getEncryptCode: {
      url: l.default.transmitHost + "/encryptCode"
    },
    getScenePolicySelect: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/ScenePolicySelect?WL_NOCHECK_URL_GQ=1"
    },
    autocomplete: {
      url: l.default.newSceneryHost + "/search?WL_NOCHECK_URL_GQ=1"
    },
    hotSearch: {
      url: l.default.sceneryHost + "/json/smallprogsceneryhotsearchhterm.html",
      method: "GET"
    },
    cityListForLetter: {
      url: l.default.transmitHost + "/provinceCity/getCityListByFirstLetter"
    },
    getOrderDetailInfo: {
      url: l.default.newSceneryHost + "/order/orderCenter/getOrderDetail"
    },
    getRecommendScenerys: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceSearch/recommend"
    },
    getBookingNotes: {
      url: l.default.newSceneryHost + "/orderDetailResourceInfo"
    },
    getIsSubmitNps: {
      url: l.default.newSceneryHost + "/nps/GetIsSubmitNps"
    },
    getAsk: {
      url: l.default.wchat17u + "/wlfrontend/miniprogram/resourceFrontEnd/resourceservice/getasklistproject?WL_NOCHECK_URL_GQ=1"
    },
    getAttentionStatus: {
      url: l.default.sceneryUtils + "/wechatCommon/isSubscribeMainMp"
    },
    submitNps: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceService/SubmitNps?WL_NOCHECK_URL_GQ=1"
    },
    getBdsRrecommend: {
      url: l.default.wchat17u + "/wlfrontend/miniprogram/detail/ResourceCoreService/GetHotelListDataV2"
    },
    smallprogsceneryordercodejpg: {
      url: l.default.sceneryHost + "/json/smallprogsceneryordercodejpg.html",
      method: "GET"
    },
    getNewCode: {
      url: l.default.wchat17u + "/wlfrontend/module/orderDetail/getQrCode"
    },
    smallprogsceneryordercancel: {
      url: l.default.sceneryHost + "/json/smallprogsceneryordercancel.html",
      method: "GET"
    },
    ordercancel: {
      url: l.default.newSceneryHost + "/order/orderCenter/cancelOrder"
    },
    CommonOrderSmsReissue: {
      url: l.default.newSceneryHost + "/json/CommonOrderSmsReissue.html",
      method: "GET"
    },
    getFeedback: {
      url: l.default.wchat17u + "/wlfrontend/module/orderfeed/getIsCanSubmitFeedback"
    },
    WebIndemnityAddVerify: {
      url: l.default.newSceneryHost + "/orderapi/Indemnity/WebIndemnityAddVerify?WL_NOCHECK_URL_GQ=1"
    },
    getSupplier: {
      url: l.default.wchat17u + "/wlfrontend/miniprogram/getSupplierInfo?WL_NOCHECK_URL_GQ=1"
    },
    getWeChatPrecedePay: {
      url: l.default.wchat17u + "/wlfrontend/miniprogram/Pay/WeChatPrecedePay"
    },
    getSanMaoOrderUrl: {
      url: l.default.newSceneryHost + "/getSanMaoOrderUrl"
    },
    getPlayGuide: {
      url: l.default.newSceneryHost + "/poi/playItem/getPlayList?WL_NOCHECK_URL_GQ=1"
    },
    getLocalhealthCode: {
      url: l.default.wchat17u + "/wlfrontend/openapi/getInformationCodeSet"
    },
    additionOrderDetail: {
      url: l.default.wchat17u + "/wlfrontend/additionorder/addition-orders/addition-orders-front"
    },
    additionOrderDetailMask: {
      url: l.default.wchat17u + "/wlfrontend/additionorder/addition-orders/product-detail"
    },
    getMealVoucherCodeInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/orderDetail/getMealVoucherCodeInfo"
    },
    additionProductsDetail: {
      url: l.default.wchat17u + "/wlfrontend/additional/addition-products"
    },
    getOrderDetailAuxiliaryInfos: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getOrderDetailAuxiliaryInfos"
    },
    blackMemberSingleRefund: {
      url: l.default.transmitHost + "/order/orderCenter/blackMemberSingleRefund"
    },
    getOrderDetailAdBanner: {
      url: l.default.transmitHost + "/order/orderCenter/getOrderDetailAdBanner"
    },
    allpromotiontofront: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/bookingservice/allpromotiontofront?WL_NOCHECK_URL_GQ=1"
    },
    checkMemberMileageInfo: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/CheckMemberMileageInfo?WL_NOCHECK_URL_GQ=1"
    },
    getMileageSendQueryInfo: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/BookingService/MileageSendQueryInfo?WL_NOCHECK_URL_GQ=1"
    },
    getFriendsRecordInfo: {
      url: l.default.newSceneryHost + "/transform/ResourceService/GetInviteWechatManRecordInfo"
    },
    createOrder: {
      url: l.default.newSceneryHost + "/Order/CreateOrder"
    },
    selectUserQualification: {
      url: l.default.wchat17u + "/wlfrontend/activity/selectUserQualification"
    },
    getTravelOrderTips: {
      url: l.default.transmitHost + "/order/orderCenter/getTravelOrderTips"
    },
    getInnerThreeDay: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/SceneTicketsDetail?WL_NOCHECK_URL_GQ=1"
    },
    SceneTicketsPriceList: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/SceneTicketsPriceList?WL_NOCHECK_URL_GQ=1"
    },
    mountSceneTicketsPriceList: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getMountingSceneInfos?WL_NOCHECK_URL_GQ=1"
    },
    getCouponPolicyInfo: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/FrontDeskCouponPolicyInfo?WL_NOCHECK_URL_GQ=1"
    },
    getCouponSceneryNotes: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/CouponPolicyBookingNotes?WL_NOCHECK_URL_GQ=1"
    },
    getSceneryList: {
      url: l.default.wchat17u + "/wlfrontend/module/list/sceneryList"
    },
    getDeatilPageRedpackageInfo: {
      url: l.default.wchat17u + "/wlfrontend/miniprogram/transform/resourceservice/GetDeatilPageRedpackageInfo"
    },
    listSortReason: {
      url: l.default.wchat17u + "/wlfrontend/module/list/listSortReason"
    },
    getNewPriceList: {
      url: l.default.newSceneryHost + "/detail/getSceneryProductList"
    },
    getNewRelationPriceList: {
      url: l.default.newSceneryHost + "/detail/getRelationProductList"
    },
    getServerTime: {
      url: l.default.wchat17u + "/wlfrontend/getServerTime?WL_NOCHECK_URL_GQ=1"
    },
    getBookingNotesLp: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/ResourceCoreService/CouponPolicyBookingNotes?WL_NOCHECK_URL_GQ=1"
    },
    getBookingNotesLpNew: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/policyBookingNotesCityPass"
    },
    getCommet: {
      url: l.default.sceneryHost + "/json/SceneryCommentList.html"
    },
    getCommentList: {
      url: l.default.wchat17u + "/wlfrontend/module/order/comment/getCommentList"
    },
    getCommentSummary: {
      url: l.default.wchat17u + "/wlfrontend/module/order/comment/getSummaryList"
    },
    getDetailsc: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/resourceservice/GetResourceContentParagraph?WL_NOCHECK_URL_GQ=1"
    },
    getFreeTicket: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getNewPreferentialTickets"
    },
    getNewSceneryInfo: {
      url: l.default.newSceneryHost + "/detail/getNewSceneryDetailInfo"
    },
    getRecommendScenery: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getNearbyScenery"
    },
    getRecommendResortAreaSearch: {
      url: l.default.wchat17u + "/wlfrontend/module/hotelScenery/recommendResortAreaSearch"
    },
    checkMemberPackageInfos: {
      url: l.default.newSceneryHost + "/resourceFrontEnd/BookingService/CheckMemberPackageInfos?WL_NOCHECK_URL_GQ=1"
    },
    rechargeCouponByKunPeng: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/RechargeCouponByKunPeng"
    },
    cpsUserRelation: {
      url: l.default.wchat17u + "/wlfrontend/openapi/cpsUserRelation"
    },
    getUserIsOpenRemind: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getUserIsOpenRemind"
    },
    updateSceneryOpenRemind: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/updateSceneryOpenRemind"
    },
    unsubscribeSceneryOpenRemind: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/unsubscribeSceneryOpenRemind"
    },
    favoriteAction: {
      url: l.default.newSceneryHost + "/memberCommon/isFavorite"
    },
    addFavoriteAction: {
      url: l.default.newSceneryHost + "/memberCommon/addFavorite"
    },
    calcelFavoriteAction: {
      url: l.default.newSceneryHost + "/memberCommon/deleteFavoriteById"
    },
    getADConfig: {
      url: l.default.wchat17u + "/wlfrontend/app/getKeyTagList?WL_NOCHECK_URL_GQ=1"
    },
    getLineInfos: {
      url: l.default.transmitHost + "/resourcefrontend/resourceCore/getLineInfos"
    },
    travelLineNotes: {
      url: l.default.transmitHost + "/resourcefrontend/resourceCore/travelLineNotes"
    },
    getWxSearchResult: {
      url: l.default.wchat17u + "/wlfrontend/module/sceneValue"
    },
    checkNewMember: {
      url: l.default.wchat17u + "/wlfrontend/module/utils/newMemberCheck"
    },
    getPOILocal: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getPoiRegionAttribution"
    },
    getPriceList: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/resourceProductList"
    },
    fetchPriceList: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getProductListForNewBook"
    },
    fetchCrossList: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getCrossOutResourceList"
    },
    fetchCrossListWithCheck: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getCrossOutResourceListWithCheck"
    },
    queryHotelIncludeInfo: {
      url: l.default.transmitHost + "/hotelScenery/queryHotelIncludeInfo"
    },
    getSceneTicketsDetail: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/sceneTicketsDetail"
    },
    getOutSceneTicketsDetail: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getMountingSceneDetail"
    },
    getNoticeCompareInfos: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getNoticeCompareInfos"
    },
    getAbtest: {
      url: l.default.newSceneryHost + "/abtest"
    },
    addLinkmanSV: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/addLinkman"
    },
    updateLinkmanSV: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/updateLinkman"
    },
    getNamePinyinInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/utils/getNamePinyinInfo"
    },
    getCountryFirstLetter: {
      url: l.default.wchat17u + "/wlfrontend/module/commonapi/cityselectpage/getCountryFirstLetter",
      method: "GET"
    },
    getIsMountTicket: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getMountingOpenStatus"
    },
    studentCertificationCheck: {
      url: l.default.wchat17u + "/wlfrontend/module/utils/studentCertificationCheck"
    },
    getOrderDetailPopUpScreen: {
      url: l.default.wchat17u + "/wlfrontend/module/orderDetail/getOrderDetailPopUpScreen"
    },
    recommendTickets: {
      url: l.default.wchat17u + "/wlfrontend/module/resourcefrontend/resourceCore/recommendTickets"
    },
    getCountryCode: {
      url: l.default.wchat17u + "/wlfrontend/module/common/getCountryCode"
    },
    getAdditionalScenery: {
      url: l.default.wchat17u + "/wlfrontend/miniprogram/resourceFrontEnd/BookingService/GetTogetherPolicyInfos"
    },
    frontDeskPolicyInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getPolicyInfo"
    },
    getHotelActivityInfoRule: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/activityInfoRule"
    },
    getChannelRecommendHotelListAB: {
      url: l.default.wchat17u + "/wlfrontend/module/list/channelRecommendHotelList"
    },
    getOrderDetailCouponInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceService/getOrderDetailCouponInfo"
    },
    getListDetailPopUpInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/list/getListDetailPopUpInfo"
    },
    policyStockCheck: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/policyStockCheck",
      timeout: 3e3
    },
    getHotelPriceList: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceSearch/hotelPriceList"
    },
    getSceneryListRightCross: {
      url: l.default.wchat17u + "/wlfrontend/module/list/getSceneryListRightCross"
    },
    bookLimitCheck: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/bookLimitCheck",
      timeout: 1e3
    },
    getSceneryListSendRedPackage: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceService/sceneryListSendRedPackage"
    },
    frontPromotionDiscountInfos: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/calculateDiscountForUser"
    },
    queryCashbackInfoForBook4: {
      url: l.default.wchat17u + "/wlfrontend/module/marketing/queryCashbackInfoForBook4"
    },
    packagingProductPriceList: {
      url: l.default.wchat17u + "/wlfrontend/module/packagingProduct/packagingProductPriceList"
    },
    getTouristsListPost: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getlistLinkmanAll"
    },
    addTouristPost: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/addLinkmanAll"
    },
    updateTouristPost: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/updateLinkmanAll"
    },
    delTouristInfoPost: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/delLinkmanAll"
    },
    getSidNotice: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getSidNotice"
    },
    getSceneryBaseInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/sceneryBaseInfo"
    },
    getHeadCommentInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getHeadCommentInfo"
    },
    getDetailPageRedpackageInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getDetailPageRedpackageInfo"
    },
    getDetailRightInfoHotelCross: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getDetailRightInfoHotelCross"
    },
    receiveBatch: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/rechargeCouponForSceneryDetail"
    },
    navBarSubPop: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/navBarSubPop"
    },
    getPackagingProductInfos: {
      url: l.default.wchat17u + "/wlfrontend/module/packagingProduct/getPackagingProductInfos"
    },
    getCityPassPriceList: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getCityPassPriceList"
    },
    getCityPassRecommend: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getCityPassRecommendPriceList"
    },
    searchListTabInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/ticketFun/searchListTabInfo"
    },
    getCityInfoV2: {
      url: l.default.wchat17u + "/wlfrontend/module/utils/getCityInfoV2"
    },
    getHotWords: {
      url: l.default.wchat17u + "/wlfrontend/module/list/scenicSearchTerm"
    },
    searchList: {
      url: l.default.wchat17u + "/wlfrontend/module/list/searchList"
    },
    hotelBooking: {
      url: l.default.wchat17u + "/wlfrontend/module/ticketFun/hotelBooking"
    },
    recommendProduct: {
      url: l.default.wchat17u + "/wlfrontend/module/ticketFun/recommendProduct"
    },
    regionCities: {
      url: l.default.wchat17u + "/wlfrontend/commonServesApi/cityselectpage/v3/regionCities"
    },
    getSearchResult: {
      url: l.default.wchat17u + "/wlfrontend/module/ticketFun/predictiveSearch"
    },
    getCitySearchResult: {
      url: l.default.wchat17u + "/wlfrontend/module/ticketFun/cityChooses"
    },
    getSearchRank: {
      url: l.default.wchat17u + "/wlfrontend/module/list/search/hotSearch"
    },
    getHotSearch: {
      url: l.default.wchat17u + "/wlfrontend/wxapi/smallprogsceneryhotsearchhterm.html"
    },
    getPromotionPlans: {
      url: l.default.wchat17u + "/wlfrontend/module/marketingapi/operationPromotion/getOperationPositionApiVoList"
    },
    bk3TrafficRecommend: {
      url: l.default.wchat17u + "/wlfrontend/module/trafficCross/bk3TrafficRecommend"
    },
    getDetailRightInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getDetailRightInfo"
    },
    fetchActivityInfoResult: {
      url: l.default.wchat17u + "/wlfrontend/module/marketing/fetchActivityInfoResult"
    },
    getPriceCalendarCopyWriting: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getPriceCalendarCopyWriting"
    },
    getOrderCashBackAmount: {
      url: l.default.wchat17u + "/wlfrontend/module/marketingactivities/cashBackPerOrder/getOrderCashBackAmount"
    },
    getFreeInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/freeLottery/freeInfo"
    },
    getProductReplacePopInfos: {
      url: l.default.wchat17u + "/wlfrontend/module/resourceCore/getProductReplacePopInfos"
    },
    sendRedPackageSync: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/sendRedPackageSync"
    },
    getCityCardInfo: {
      url: l.default.wchat17u + "/wlfrontend/module/marketingactivities/cityCard/getCityCardInfo"
    },
    subscribeUnpricedRecord: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/subscribeUnpricedRecord"
    },
    subscribeUnpriced: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/subscribeUnpriced"
    },
    cacheCityPassData: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/setCityPassChooseData"
    },
    getNoticeV2: {
      url: l.default.wchat17u + "/wlfrontend/module/scenery/getNoticeV2"
    },
    miniQueryBySubmitToken: {
      url: l.default.wchat17u + "/wlfrontend/module/order/miniQueryBySubmitToken"
    }
  },
  y = function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
    return e.split("?")[0].split("/").slice(-1)[0]
  },
  C = function() {
    function t() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, t)
    }
    return o(t, null, [{
      key: "request",
      value: function(t, o) {
        var h, C = this;
        return new Promise((h = r(e().mark((function r(h, S) {
          var k, L, R, P, I, _, v, H, O, b;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return k = !(!t.data || !t.data.account), L = t.success, R = t.fail, P = (0, i.getCurrentTimeStamp)(), I = t.url, _ = y(I), v = (0, c.md5)(t.data), e.next = 9, a.default.getUnionid();
              case 9:
                H = e.sent, O = H + v + Math.random(), b = (0, c.md5)("" + H + t.url + P), t.header = n({
                  "Content-Type": "application/json",
                  "request-id": b,
                  wxVersion: s.appVersion
                }, t.header, {
                  mpuod: H,
                  mpFromType: f.default.getOptions && f.default.getOptions() && f.default.getOptions().fromtype || "",
                  isagent: Number(w.default.isAgent())
                }), t.data = n({
                  clientType: l.default.clientType,
                  wxVersion: s.appVersion,
                  unionId: H
                }, t.data), t.data.account || (t.data = n({}, t.data, {
                  timestamp: P,
                  GUID: O,
                  account: g.account,
                  sign: (0, c.md5)(g.account + g.key + _ + P + O)
                })), t.success = function(e) {
                  var r = u.default.reqStatusPattern.test(e.statusCode.toString()),
                    n = {
                      params: t.data
                    };
                  (u.default.needRes || r) && (n.res = e), u.default.putData({
                    encryptedEventId: b,
                    event_name: "req",
                    target: t.url,
                    cost_time: (0, i.getCurrentTimeStamp)() - P,
                    log_level: r ? "error" : void 0,
                    error_msg: r ? e.errMsg : "",
                    extend_info: n
                  }), o && o > 0 && e.data && 500 == e.data.StateCode && "接口超时" == e.data.ResultMsg ? (o--, setTimeout((function() {
                    h(p(k, t, _, R, L, o))
                  }), 500)) : ("function" == typeof L && L.call(this, e), e.data && e.data.Body && e.data.Body.abTestResult && Object.keys(e.data.Body.abTestResult).length && m.EventTrack.setAbTestValue(e.data.Body.abTestResult), h(e.data))
                }, t.fail = function(e) {
                  u.default.putData({
                    encryptedEventId: b,
                    event_name: "req",
                    target: t.url,
                    cost_time: (0, i.getCurrentTimeStamp)() - P,
                    log_level: "error",
                    error_msg: e.errMsg,
                    extend_info: {
                      params: t.data,
                      res: e
                    }
                  }), o && o > 0 && e.errMsg && e.errMsg.includes("timeout") ? (o--, setTimeout((function() {
                    h(p(k, t, _, R, L, o))
                  }), 500)) : ("function" == typeof R && R.call(this, e), h(e))
                }, d.default.requestData(t);
              case 18:
              case "end":
                return e.stop()
            }
          }), r, C)
        }))), function(e, t) {
          return h.apply(this, arguments)
        }))
      }
    }]), t
  }(),
  p = function(e, t, r, o, u, a) {
    if (e) {
      var d = (0, i.getCurrentTimeStamp)(),
        s = Object.values(l.default.encryptionConfig).find((function(e) {
          return e.account === t.data.account
        }));
      t.data = n({}, t.data, {
        timestamp: d,
        GUID: t.data.GUID || void 0,
        account: t.data.account,
        sign: (0, c.md5)(t.data.account + (s && s.key) + r + d + (t.data.GUID || ""))
      })
    } else t.data.account = null;
    return C.request(n({}, t, {
      fail: o,
      success: u
    }), a)
  };
C.getBaseConfig = function(e) {
  var t = e.params,
    r = e.header,
    n = e.resource;
  return new Promise((function(e) {
    C.request({
      url: l.default.wchat17u + "/wlfrontend/tcbaseconfig/" + n + "?WL_NOCHECK_URL_GQ=1",
      header: r,
      method: "GET",
      data: t,
      success: function(t) {
        e(t.data)
      }
    })
  }))
}, Object.keys(h).forEach((function(t) {
  var o = (h[t] || {}).params || {};
  C[t] = function() {
    var u = r(e().mark((function r(u, a) {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, C.request(n({
              method: "POST",
              data: n({}, o, u.params)
            }, h[t], u, {
              success: function(e) {
                "function" == typeof a && a(e.data)
              }
            }), u.retryCount || null);
          case 2:
            return e.abrupt("return", e.sent);
          case 3:
          case "end":
            return e.stop()
        }
      }), r, void 0)
    })));
    return function(e, t) {
      return u.apply(this, arguments)
    }
  }()
})), exports.default = C;