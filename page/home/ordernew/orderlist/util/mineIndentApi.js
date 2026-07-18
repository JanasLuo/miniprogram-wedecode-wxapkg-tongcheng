Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.mineOrdVer = exports.mineIndentVer = exports.mineIndentApi = void 0;
var e = require("./env.js"),
  t = "production" === e.env ? {
    getOrderList: "https://wx.17u.cn/wxordercenterv2/OrderListAPI/GetFullOrders",
    getSecOrderList: "https://wx.17u.cn/wxordercenter/OrderListAPI/GetSecOrders",
    getFilterProducts: "https://wx.17u.cn/wxordercenter/OrderListAPI/GetFilterProducts",
    filter: "https://wx.17u.cn/wxordercenter/OrderListAPI/GetFilterPageProducts",
    hasten: "https://wx.17u.cn/wxorderoper/orderlistapi/getorderhasten",
    remove: "https://wx.17u.cn/wxorderoper/orderlistapi/deleteorder",
    reason: "https://wx.17u.cn/wxorderoper/orderlistapi/getcancelreason",
    cancel: "https://wx.17u.cn/wxorderoper/orderlistapi/cancelorder",
    tips: "https://wx.17u.cn/wxocbdapi/getnotices",
    pay: "https://wx.17u.cn/wxorderoper/orderlistapi/getorderpayurl",
    pageSetting: "https://wx.17u.cn/wxordercenter/home/GetThrottleParams",
    getRecommendAd: "https://wx.17u.cn/wxocbdapi/adService/getAd",
    wxpayinfo: "https://wx.17u.cn/wxorderoper/oper/getpayinfo",
    hotelLinkTel: "https://wx.17u.cn/wxocbdapi/getHotelLinkTel",
    changgou: "https://wx.17u.cn/wxorderextend/changgou/list",
    getConfig: "https://wx.17u.cn/wxorderextend/config/listconfig",
    advancedfeature: "https://wx.17u.cn/wxorderextend/entry/v2/advancedfeature",
    headerbanner: "https://wx.17u.cn/wxorderextend/entry/v2/orderheaderbanner",
    getorder: "https://wx.17u.cn/wxordercenterv2/OrderListAPI/GetOrder",
    getLotteryList: "https://wx.17u.cn/wxorderextend/mallactivity/lotteryList",
    getAPPConfig: "https://wx.17u.cn/wechatmypubapi/stSwitch/getStatus",
    extendParam: {
      sourceType: 1
    }
  } : "stage" === e.env ? {
    getOrderList: "https://wx.t.17u.cn/wxordercenterv2/OrderListAPI/GetFullOrders",
    getSecOrderList: "https://wx.t.17u.cn/wxordercenter/OrderListAPI/GetSecOrders",
    getFilterProducts: "https://wx.t.17u.cn/wxordercenter/OrderListAPI/GetFilterProducts",
    filter: "https://wx.t.17u.cn/wxordercenter/OrderListAPI/GetFilterPageProducts",
    hasten: "https://wx.t.17u.cn/wxorderoper/orderlistapi/getorderhasten",
    remove: "https://wx.t.17u.cn/wxorderoper/orderlistapi/deleteorder",
    reason: "https://wx.t.17u.cn/wxorderoper/orderlistapi/getcancelreason",
    cancel: "https://wx.t.17u.cn/wxorderoper/orderlistapi/cancelorder",
    tips: "https://wx.t.17u.cn/wxocbdapi/getnotices",
    pay: "https://wx.t.17u.cn/wxorderoper/orderlistapi/getorderpayurl",
    pageSetting: "https://wx.t.17u.cn/wxordercenter/home/GetThrottleParams",
    getRecommendAd: "https://wx.t.17u.cn/wxocbdapi/adService/getAd",
    wxpayinfo: "https://wx.t.17u.cn/wxorderoper/oper/getpayinfo",
    hotelLinkTel: "https://wx.t.17u.cn/wxocbdapi/getHotelLinkTel",
    changgou: "https://wx.t.17u.cn/wxorderextend/changgou/list",
    getConfig: "https://wx.t.17u.cn/wxorderextend/config/listconfig",
    advancedfeature: "https://wx.t.17u.cn/wxorderextend/entry/v2/advancedfeature",
    headerbanner: "https://wx.t.17u.cn/wxorderextend/entry/v2/orderheaderbanner",
    getorder: "https://wx.t.17u.cn/wxordercenterv2/OrderListAPI/GetOrder",
    getLotteryList: "https://wx.t.17u.cn/wxorderextend/mallactivity/lotteryList",
    getAPPConfig: "https://wx.17u.cn/wechatmypubapi/stSwitch/getStatus",
    extendParam: {
      sourceType: 1
    }
  } : {};
exports.mineIndentApi = t, exports.mineOrdVer = "200211", exports.mineIndentVer = "0.1.2";