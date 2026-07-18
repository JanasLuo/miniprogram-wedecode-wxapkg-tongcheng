var e = require("../common/deviceAndDisasterDowngrade"),
  r = e.downgradeBeforeEnter,
  o = e.createPageConfig,
  a = "/inland/orderdetail",
  t = "/sky/orderdetail";
module.exports = [{
  name: "hotel-orderdetail-cashback",
  path: a + "/cashback/index",
  query: {}
}, {
  name: "hotel-orderdetail-comment",
  path: a + "/comment/index"
}, {
  name: "hotel-orderdetail-orderprogress",
  path: a + "/orderprogress/index",
  query: {}
}, {
  name: "hotel-orderdetail-transferpage",
  path: a + "/transferpage/index"
}, {
  name: "hotel-orderdetail",
  path: "/inland/orderdetail/index",
  pageConf: o("hotel-sky-orderdetail", {}),
  beforeEnter: r
}, {
  name: "hotel-sky-orderdetail",
  path: t + "/index",
  beforeEnter: r
}, {
  name: "hotel-instore-order",
  path: t + "/subpages/instoreorder/index"
}, {
  name: "hotel-sky-orderprogress",
  path: t + "/subpages/orderprogress/index"
}, {
  name: "hotel-sky-orderprogress-lowcode",
  path: t + "/subpages/orderprogresslowcode/index"
}, {
  name: "hotel-sky-invoice-history",
  path: t + "/invoice-history/index"
}, {
  name: "hotel-sky-invoice-add",
  path: "/sky/orderpages/invioce-add/index"
}, {
  name: "hotel-sky-comment",
  path: t + "/subpages/comment/index"
}, {
  name: "hotel-sky-comment-sucess",
  path: t + "/subpages/commentsucess/index"
}];