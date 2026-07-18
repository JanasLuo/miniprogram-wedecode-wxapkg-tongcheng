var e = require("./common/deviceAndDisasterDowngrade.js"),
  t = e.createPageConfig,
  n = e.isSkyShaLong,
  o = e.downgradeBeforeEnter,
  a = e.switchPage,
  s = require("./routes/index"),
  i = "/inlandnew/vitalviews";
module.exports = {
  business: "hotel",
  basePath: "/page/hotel/pages",
  routes: [{
    name: "devtools",
    path: "/inland/_devtools/index"
  }, {
    name: "tztoolstest",
    path: "/inland/_devtools/timezone_util_test"
  }, {
    name: "dev-change-ab",
    path: "/inland/_devtools/change-ab"
  }, {
    name: "hotel-list",
    path: i + "/newlist/index",
    pageConf: t("hotel-sky-list"),
    beforeEnter: o
  }, {
    name: "hotel-listmap",
    path: i + "/newlist/listmap/index"
  }, {
    name: "hotel-listfuture",
    path: i + "/newlistfuture/index"
  }, {
    name: "hotel-newlistmap",
    path: i + "/newlistmap/index"
  }, {
    name: "hotel-sky-list",
    path: "/sky/list/index",
    pageConf: t("hotel-sky-list2", {
      canSwitch: n
    }),
    beforeEnter: o
  }, {
    name: "hotel-sky-list2",
    path: "/sky/list/index2",
    beforeEnter: o
  }, {
    name: "hotel-sky-listmap",
    path: "/sky/listmap/index",
    pageConf: t("hotel-sky-listmapv2", {
      canSwitch: function() {
        return "ohos" !== wx.tn.getShadowInstance().systemInfo.platform
      },
      ab: {
        "20250924_listmap_wx": "A,B"
      }
    }),
    beforeEnter: a
  }, {
    name: "hotel-sky-listmapv2",
    path: "/sky/listmapv2/index"
  }, {
    name: "hotel-sse-list",
    path: "/sky/hotel-list-sse/index"
  }, {
    name: "hotel-brand-filter",
    path: "/sky/brand-filter/index"
  }, {
    name: "hotel-orderdetail-remote",
    path: "/inland/neworderdetail/index"
  }, {
    name: "hotel-city-selector",
    path: "/common/hotel-city-selector/index",
    pageConf: t("hotel-sky-city-selector"),
    beforeEnter: a
  }, {
    name: "hotel-keyword",
    path: "/common/hotel-keyword/index",
    pageConf: t("hotel-sky-keyword"),
    beforeEnter: a
  }, {
    name: "hotel-sky-city-selector",
    path: "/sky/sug/city-selector/index",
    pageConf: t("hotel-sky-sugs"),
    beforeEnter: a
  }, {
    name: "hotel-sky-keyword",
    path: "/sky/sug/keyword/index",
    pageConf: t("hotel-sky-sugs"),
    beforeEnter: a
  }, {
    name: "hotel-sky-sugs",
    path: "/sky/sugs/index"
  }, {
    name: "h5-hotel-friendpay",
    path: "/friendpay/index"
  }, {
    name: "hotel-checkout",
    path: "/checkout/index/index"
  }, {
    name: "hotel-limiter",
    path: "/promotions/limiter/index"
  }, {
    name: "hotel-commentvideo-upload",
    path: "/webcore/commentvideo-upload/index"
  }, {
    name: "hotel-group-index",
    path: "/inland/grouphotel/index"
  }, {
    name: "hotel-private-list",
    path: "/sky/privatelist/index"
  }, {
    name: "hotel-interest-map",
    path: "/sky/interestmap/index"
  }, {
    name: "hotel-order-result",
    path: "/sky/orderresult/index"
  }].concat(s)
};