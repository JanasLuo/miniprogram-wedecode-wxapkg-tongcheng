Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.ORDER_BOOK_POP_LAKE = {
  DISCOUNT_SYNC: "orderBookDiscountSync",
  SHOW_VIP_MILE_RULE: "showOrderBookVipMileRule"
}, exports.ORDER_BOOK_DISCOUNT_LAKE = {
  GET_STACK: "orderBookDiscountGetStack"
}, exports.ORDER_BOOK_DISCOUNT_TOAST = {
  EXCEED_TICKET: "当前已选优惠总金额超过票价，无法选择优惠"
}, exports.DATACHANGE_TYPE = {
  PASSENGERS: "passengers",
  PHONE: "phone"
}, exports.BERTH_TYPE = {
  UP: "2",
  MID: "3",
  DOWN: "4"
}, exports.PassengerLimitType = {
  DISHONEST: 3
}, exports.TRAIN_TYPE_GD_PREFIX = "G", exports.VOUCHER_CODE = {
  NO_USE: -2,
  NOT_CHOOSE: -1
}, exports.COUPON_CHANNEL_TYPE = {
  BIAN_JIE: 1,
  TRAIN_12306: 2,
  ZENG_ZHI: 3
}, exports.PASSENGER_PRICE_FIELD = {
  1: "price",
  2: "priceChild",
  3: "priceStu",
  4: "priceSolider"
}, exports.VOUCHER_REC_TYPE = 19, exports.VOUCHER_TYPE_SHELF = 1, exports.DISABLED_COUPONS_KEY = "mergeTrainDisabledCoupons", exports.VOUCHER_TOAST = {
  EXCEED_PRICE: "当前已选优惠总金额超过票价，无法选择"
}, exports.BOOK_TYPE = {
  RAIL12306: 1,
  ETICKET: 2
}, exports.ACCEPT_OTHER_SEAT = {
  YES: 1,
  NO: 0
}, exports.SHELF_PARAM = {
  BUSINESS_SCOPE: 50,
  DEFAULT_REQ_SOURCE: 10,
  ORDER_TYPE_NORMAL: 0,
  SEARCH_SCENE: 5
}, exports.SetMenuReduceDisplayCopy = {
  AncillarySubsidyName: "辅营优惠",
  InstantReduceName: "立减优惠",
  MileageDefaultName: "里程优惠",
  PackageTicketSubsidySuffix: "套餐专属票价补贴"
}, exports.MileageDeductSubBook = {
  BUY_TICKET_CONVENIENT: "1",
  BUY_TICKET_12306: "2",
  MILES_QUERY_ORDER_TYPE_TRAIN: "1",
  MILES_QUERY_ENTRANCE_12306: "1",
  MILES_QUERY_ENTRANCE_CONVENIENT: "2",
  MILES_QUERY_CHANNEL_TYPE_DEFAULT: "-1",
  MILES_QUERY_SEGMENT_INDEX_FIRST: 1,
  DEDUCT_TYPE_PROPORTION: 2,
  UI_MILEAGE_UNAVAILABLE: 1,
  UI_MILEAGE_AVAILABLE: 0,
  ORDER_MILEAGE_SPU: "MILEAGE",
  STEP_FILTER_PRICE_EPSILON: .1,
  PROPORTION_DEDUCT_RESERVE_FARE: 1,
  RICH_TEXT_AMOUNT_COLOR: "#FF6A39",
  NO_MILEAGE_TIP_AMOUNT: 0,
  COPY: {
    NO_PROMO_STEP: "暂无优惠",
    NO_MILEAGE_AVAILABLE: "暂无可用里程"
  },
  TOAST: {
    DISCOUNT_EXCEEDS_TICKET: "当前已选优惠总金额超过票价，无法选择优惠"
  }
}, exports.PAYMENT_FLOW_ORDER_TYPE = {
  TRAIN: 22
}, exports.VipMileMarketingConfigKey = {
  NO_SALE_DEFAULT_CHECKED: "noSaleVipMileChecked",
  SALE_DEFAULT_CHECKED: "saleVipMileChecked"
}, exports.VipMileSubsidyPop = {
  RULE_MODAL_TITLE: "活动规则说明",
  TAG_LIMITED_OFFER: "限时优惠"
}, exports.PRICE_DETAIL_USER_DISCOUNT_LABEL = {
  MILEAGE: "里程抵扣",
  VIP_DEFAULT: "VIP里程抵现"
}, exports.VOUCHER_LABEL_DISPLAY = "优惠券", exports.VOUCHER_EMPTY_STATE_IMAGE_URL = "https://file.40017.cn/trainwechat/miniapp/noResult/no-voucher.gif", exports.TICKET_DISCOUNT_SUBMIT_GUARD = {
  ALERT_OVER_DEDUCT: "优惠抵扣金额不能大于车票金额",
  ALERT_BTN_KNOW: "知道了",
  MODAL_TITLE: "温馨提示",
  MODAL_CONTENT_PREFIX: "补贴总额超过上限，当单不可享受",
  MODAL_CONTENT_SUFFIX: "，不影响其他优惠的使用",
  MODAL_BTN_CONTINUE: "继续下单"
};