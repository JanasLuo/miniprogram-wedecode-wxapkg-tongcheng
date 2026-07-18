var e = require("../common/deviceAndDisasterDowngrade"),
  a = e.downgradeBeforeEnter,
  t = e.switchPage,
  i = e.createPageConfig,
  n = e.isSkyShaLong,
  l = "/inlandnew/vitalviews/detail/",
  r = "/sky/myhotel/subpages";
module.exports = [{
  name: "hotel-detail",
  path: l + "index",
  pageConf: i("hotel-sky-detail"),
  beforeEnter: a
}, {
  name: "hotel-sky-detail",
  path: "/sky/detail/index",
  pageConf: i("hotel-sky-detail2", {
    canSwitch: n
  }),
  beforeEnter: a
}, {
  name: "hotel-sky-detail2",
  path: "/sky/detail/index2",
  beforeEnter: a
}, {
  name: "hotel-image-viewer",
  path: l + "skyline-image-viewer/index"
}, {
  name: "hotel-detail-routerplan",
  path: l + "routerplan/index",
  pageConf: i("hotel-sky-routerplan"),
  beforeEnter: t
}, {
  name: "hotel-sky-routerplan",
  path: r + "/routerplan/index"
}, {
  name: "hotel-sky-routerplan-transit",
  path: r + "/routerplan-transit/index"
}, {
  name: "hotel-sky-albumList",
  path: r + "/albumList/index"
}, {
  name: "hotel-sky-albumView",
  path: r + "/albumView/index"
}, {
  name: "hotel-sky-privateTravel",
  path: r + "/privateTravel/index"
}, {
  name: "hotel-similarroom",
  path: r + "/similarroom/index"
}, {
  name: "hotel-similarHotel",
  path: r + "/similarHotel/index"
}];