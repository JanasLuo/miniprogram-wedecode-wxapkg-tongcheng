var e = require("./config.js").envHost,
  t = e + "flightbffwx/query/",
  i = e + "flightquery/",
  r = e + "flightbffv2/",
  o = e + "flightbooking/",
  a = {
    fetchPreList: i + "preflights",
    fetchDirList: i + "flights",
    fetchRecList: i + "book1/recommended",
    fetchTFList: i + "connection/flights",
    fetchNTList: i + "book1/neartrips",
    fetchList: t + "getflightlist",
    searchNearFlyConfig: t + "getnearflyoffconfig",
    getAppointmentResult: e + "cheapflightapi/reservation/" + "is_reserved",
    getPriceEchart: e + "flightecharts/echarts",
    fetchTrainList: i + "book1/traintickets",
    configs: r + "book1/configs",
    getRichInfo: r + "basic/rich",
    gettimes: r + "basic/city/dt",
    getSubscribe: r + "recommend/subscribe",
    getPreferential: r + "book1/flight/preferential",
    getTransferPreferential: r + "book1/intel/preferential"
  },
  c = {
    getRoundWayCalendar: t + "getroundwaycalendar",
    getRWCalPrice: i + "calendar/round",
    fetchRTList: i + "book1/roundtrips",
    fetchRecList: i + "book1/roundrecommended",
    departtrips: i + "book1/departtrips"
  },
  f = {
    participate: e + "flightedward/whosyourdaddy/promotion/participate",
    updateTicket: e + "flightedward/couponshop/upgrade/componentExecute"
  },
  n = {
    transferPlan: o + "querytransferdoc",
    getCopyWriter: o + "queryDispprovisionInfo",
    queryRefundRule: o + "queryrefundrulewithflightinfo",
    activitySearch: o + "activity/search",
    activitySearchLj: r + "activity/search/lj",
    favoriteAdd: r + "activity/favorite/add",
    favoriteDelete: r + "activity/favorite/delete"
  };
module.exports = {
  book1UrlApi: a,
  frbook1UrlApi: c,
  flightCommonApi: f,
  common: n,
  noticegroup: r + "basic/notice/group"
};