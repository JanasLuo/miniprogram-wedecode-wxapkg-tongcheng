Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.IdentificationCode = exports.CancelTypeEnum = exports.SEAT_CLASS_CODE_ENUM = exports.COLLECT_SCENE_TYPE = exports.PaymentType = exports.SignNoSecretPayResult = exports.MileageSource = exports.MileageRightsReceiveStatus = exports.MileageRightsActType = exports.PayAuthorizeContractStatus = exports.SileageSource = exports.LimiterSaleState = exports.TrainHomeTab = exports.MilesActivityCode = exports.PromotionQueryTool = exports.SubsidyPromotionType = exports.PromotionQueryScene = exports.CrossCountryType = exports.AncillarySubsidyRemoveType = exports.AncillarySubsidyGiftType = exports.AncillarySubsidyDiscountType = exports.DiscountType = exports.MILETYPEMAP = exports.HX_SCENE_TYPE = exports.ProductVoucherType = exports.OrderTag = exports.VerifyCode = exports.ShelfType = exports.tcCertTypes = exports.SHARE_STATUS = exports.COMMON_USER_SCENE = exports.CHANGE_USER_SCENE = exports.PAY_METHOD = exports.shelfSceneCode = exports.ShelfSubType = exports.shelfEnum = exports.ShelfOrderForms = exports.PageId = exports.OnlyShareFrom = exports.ShareType = exports.HModes = exports.TRAIN_FLAG = exports.seatClassEnum = void 0;
var e = require("./../model/passenger/enums");
exports.seatClassEnum = {
  0: "棚车",
  1: "硬座",
  2: "软座",
  3: "硬卧",
  4: "软卧",
  5: "包厢硬卧",
  6: "高级软卧",
  7: "一等软座",
  8: "二等软座",
  9: "商务座",
  A: "高级动卧",
  B: "混编硬座",
  C: "混编硬卧",
  D: "优选一等",
  E: "特等软座",
  F: "动卧",
  G: "高级软卧",
  H: "一人软包",
  I: "一等卧",
  J: "二等卧",
  K: "混编软座",
  L: "混编软卧",
  M: "一等座",
  O: "二等座",
  P: "特等座",
  Q: "多功能座/观光座",
  S: "一等包座",
  QTXB: "其他席别",
  W: "无座"
}, exports.TRAIN_FLAG = {
  ELDER: "J",
  FUXING: "1",
  SILENT: "Q",
  ZNDCZ: "5"
}, exports.HModes = {
  h9: 9
}, exports.ShareType = {
  MENU: "menu",
  CUTSCREEN: "cutscreen",
  SHARE_FRIEND: "share_friend"
}, exports.OnlyShareFrom = {
  SGD_SHARE: "sgd_share",
  JIEPING_SHARE: "jieping_share",
  BTN_SHARE: "btn_share",
  JIEPING_VOTE_SHARE: "jieping_vote_share",
  JIEPING_ZJ_SHARE: "jieping_zj_share",
  JIEPING_PIC_SHARE: "jieping_pic_share",
  OTHER_SHARE: "other_share"
}, exports.PageId = {
  LIST: "121014",
  DETAIL: "121013",
  BOOK1: "121015",
  PASSENGER_LIST: "121021",
  LOGIN: "121019"
}, exports.ShelfOrderForms = {
  singleOne: 0,
  multiple: 1,
  perPerson: 2
}, exports.shelfEnum = {
  insurance: "9011",
  voucher: "9030",
  xFreeOrders: "9037",
  blackfish: "9055",
  pcrTest: "9056",
  grabMonthCard: "9508",
  grabSpeedUp: "9501",
  chooseSeat: "9502",
  chooseSeat12306: "950212306",
  chooseSeatTicket: "9502ticket",
  chooseSeatNearOrAway: "9502nearOrAway",
  chooseTrainBox: "9502trainBox",
  chooseShop: "9503",
  chooseZrqxp: "9503chooseZrqxp",
  ticketChannel: "9504",
  nightTicket: "9505",
  easyTicket: "9506",
  specialized: "9049",
  forTicket: "9510",
  seatUp: "9511",
  connectSeat: "9514",
  sameBox: "9515",
  fastOccupyingSeat: "9512",
  grabSpecially: "9513",
  grabCompen: "9524",
  grabNormal: "9529",
  packageCard: "9527",
  sellGood: "9531",
  sellGoodCard: "9532",
  saveMoney: "9534",
  nowVoucher: "9023",
  carRentalVoucher: "9044",
  freeSeatRights: "9538",
  accountFreeSeatRights: "8538"
}, exports.ShelfSubType = {
  BLACK_WHALE_REDUCE: "5"
}, exports.shelfSceneCode = {
  HCYHCK: "HCYHCK",
  TGQY: "TGQY",
  LOVECARE: "B1ghbbj",
  HK: "B1gtbj",
  NORMAL: "NORMAL",
  CZQYB: "CZQYB",
  FREESKU: "FREESKU",
  ZRQXP: "ZRQXP",
  WDLTC: "WDLTC",
  DRCX: "DRCX",
  B25CHANGE: "B25CHANGE",
  YJGP: "YJGP",
  ZDBXJMJG: "ZDBXJMJG"
}, exports.PAY_METHOD = {
  NORMAL: 1,
  QING_KUAN: 8,
  DIRECT: 10
}, exports.CHANGE_USER_SCENE = {
  1: "E001",
  3: "E004",
  5: "E002",
  7: "E003",
  8: "E001",
  10: "E002"
}, exports.COMMON_USER_SCENE = {
  0: "T001",
  101: "T001",
  1: "T002",
  5: "T001",
  8: "T001"
}, exports.SHARE_STATUS = {
  Succ: "Succ",
  Fail: "Fail",
  Timeout: "Timeout",
  Unshared: "Unshared",
  SelfOpen: "SelfOpen",
  CheckedIn: "CheckedIn",
  Uncheckin: "Uncheckin",
  CheckinUnallowed: "CheckinUnallowed",
  IllegalCardNo: "IllegalCardNo",
  TvbUnlogin: "TvbUnlogin",
  TvbNumLimit: "TvbNumLimit"
}, exports.tcCertTypes = e.CertTypes, exports.ShelfType = {
  page: "1",
  channel: "2",
  pop: "3"
}, exports.VerifyCode = {
  1432: "LY0513000900",
  1429: "LY0513000908",
  1218: "LY0513000907"
}, exports.OrderTag = {
  trainFinance: "MARKET_PACKAGE_BOOK_FINANCE",
  trainCarHotel: "MARKET_PACKAGE_BOOK",
  trainSubTask: "MARKET_PACKAGE_BOOK_SUB_ORDER",
  buyMile: "PURCHASE_MILE_ORDER",
  rawPriceChannel: "RAW_PRICE_CHANNEL",
  normalMile: "NORMAL_MILE_ORDER",
  trainVip: "TRAIN_VIP",
  customSeat: "DESK_ORDER_GROUP_AB",
  prefillOrder: "AUTO_PREFILL_CREATE",
  workerOrder: "APPOINT_WORKER_ORDER",
  studentOrder: "APPOINT_SUMMER_STUDENT_ORDER",
  ENFORCE_NON_DIRECT: "ENFORCE_NON_DIRECT"
}, exports.ProductVoucherType = {
  seat: "AUXILIARYVOUCHER_TRAINAUXILIARY_SEATSWAP",
  refund: "AUXILIARYVOUCHER_TRAINAUXILIARY_REFUNDSERVICE"
}, exports.HX_SCENE_TYPE = {
  GRAB_FAIL: 12,
  BUY_NO_TICKET: 36,
  COMMIT_NO_TICKET: 37
}, exports.MILETYPEMAP = {
  NORMAL: 0,
  CARD: 2
}, exports.DiscountType = {
  Coupon: 1,
  Mileage: 2,
  Ancillary: 3,
  VipMileage: 4,
  ShelfVipMileage: 5,
  CashBack: 6,
  ShelfSubsidy: 7
}, exports.AncillarySubsidyDiscountType = {
  Subsidy: 1
}, exports.AncillarySubsidyGiftType = {
  Mileage: 1
}, exports.AncillarySubsidyRemoveType = {
  None: 0,
  Mileage: 1,
  Subsidy: 2,
  All: 99
}, exports.CrossCountryType = {
  Laos: 1
}, exports.PromotionQueryScene = {
  BOOK_2: "BOOK_2",
  TrainList: "TRAIN_LIST",
  OrderDetail: "ORDER_DETAIL",
  FREE_12306_LOGIN: "FREE_12306_LOGIN",
  _12306_LOGIN: "12306_LOGIN",
  LOGIN_12306_BOOKING_BANNER: "LOGIN_12306_EXP_BOOKING_BANNER",
  TrainBooking: "TRAIN_BOOKING"
}, exports.SubsidyPromotionType = {
  RefundSubsidy: "REFUND_SUBSIDY",
  VipMileageSubsidy: "VIP_MILEAGE_SUBSIDY",
  LoginSubsidy: "LOGIN_SUBSIDY",
  NoPwdSubsidy: "NO_PWD_SUBSIDY",
  CommutingSubsidy: "COMMUTING_SUBSIDY"
}, exports.PromotionQueryTool = {
  Tag: "bq"
}, exports.MilesActivityCode = {
  ListBonus: "ListBonus",
  ChannelBonus: "ChannelBonus",
  CouponExchange: "CouponExchange",
  NoPwdBonus: "NoPwdBonus"
}, exports.TrainHomeTab = {
  SaleDate: "kaishouchaxun",
  Mianfeifuwu: "mianfeifuwu",
  Wodecheci: "wodecheci"
}, exports.LimiterSaleState = {
  Normal: "0",
  Stop: "1",
  NotSale: "2",
  TemporarySale: "3",
  Shutdown: "4",
  NOTICKET: "100",
  NEAR_DEPART: "102"
}, exports.SileageSource = {
  MILE_ADD: "1",
  MILE_CARD: "4",
  REFUND_SUBSIDY: "5",
  NO_SERCRET_SUBSIDY: "6",
  LOGIN_SUBSIDY: "8",
  COMMUTE_SUBSIDY: "7"
}, exports.PayAuthorizeContractStatus = {
  UnKnown: 0,
  UnSigned: 1,
  Signing: 2,
  Signed: 3
}, exports.MileageRightsActType = {
  BookAfter: 0,
  PasswordFree: 1
}, exports.MileageRightsReceiveStatus = {
  UnReceived: 0,
  Received: 1,
  UnUsed: 2,
  Used: 3
}, exports.MileageSource = {
  FrontEndMileage: 1,
  MileageAndRights: 4,
  RefundMileage: 5,
  PasswordFree: 6
}, exports.SignNoSecretPayResult = {
  NotSigned: 0,
  Signed: 1,
  NotChecked: 2
}, exports.PaymentType = {
  Online: 1,
  PasswordFree: 2,
  Point: 3
}, exports.COLLECT_SCENE_TYPE = {
  RM: 0,
  AN: 1,
  PRE: 2
}, exports.SEAT_CLASS_CODE_ENUM = {
  PC: "0",
  YZ: "1",
  RZ: "2",
  YW: "3",
  RW: "4",
  BXYW: "5",
  GJRW: "6",
  YDRZ: "7",
  EDRZ: "8",
  SWZ: "9",
  GJDW: "A",
  HBYZ: "B",
  HBYW: "C",
  YXYD: "D",
  TDRZ: "E",
  DW: "F",
  YRRB: "H",
  YDRW: "I",
  EDRW: "J",
  HBRZ: "K",
  HBRW: "L",
  YDZ: "M",
  EDZ: "O",
  TDZ: "P",
  GGZ: "Q",
  YDBZ: "S",
  QTXB: "QTXB",
  WZ: "W"
}, exports.CancelTypeEnum = {
  DEFAULT: 0,
  CUSTOMER: 1,
  PAY_TIMEOUT: 2,
  TICKET_CRATE_FAILED: 3,
  NO_WANT_SEAT: 4,
  INSUFFICIENT_FUNDS: 5,
  CHANGE_OF_TRAVEL: 6,
  INCORRECT_INFORMATION: 7,
  SEATING_CANCEL: 8,
  SYSTEM: 90,
  SYSTEM_DISHONEST: 91,
  SYSTEM_INVALID_PRICE: 92,
  GRAB_EXPIRED: 98,
  OTHER: 99,
  PAY_FAILED: 100,
  GOODS_CREATE_FAILED: 101,
  POINTS_BOOK_FAILED: 102,
  TICKET_BOOK_FAILED: 103,
  IDENTIFY_EXPIRED: 104,
  PRICE_CHANGED_EXPIRED: 105,
  GUARANTEED_TICKET_REJECT_GRAB: 106,
  STU_TO_ADULT_TIMEOUT: 107,
  ORDER_RISK: 108
}, exports.IdentificationCode = {
  RAW_PRICE_12306: "12306N"
};