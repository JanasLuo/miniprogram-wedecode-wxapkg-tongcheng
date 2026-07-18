var t = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0;
var i = require("../../../../@babel/runtime/helpers/objectSpread2"),
  e = require("../store/util"),
  a = (require("../util/index"), require("./storage")),
  r = t(require("../../../../util/userInfo")),
  n = (0, e.getFormatDate)(Date.now()),
  o = (0, e.getFormatDate)(Date.now() + 864e5),
  c = "xcx_home_train_20190916",
  y = a.storageInfo[c] || {},
  s = {
    showName: "上海",
    jumpName: "上海",
    cityName: "上海",
    cityId: "321",
    id: "321",
    type: "0",
    bizType: "",
    code: "SHH"
  },
  d = {
    showName: "北京",
    jumpName: "北京",
    cityName: "北京",
    cityId: "53",
    id: "53",
    type: "0",
    bizType: "",
    code: "BJP"
  };
y.trainActive = 0, y.trainTab = [], y.isValidDate = !1;
var m = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35"],
  u = wx.tcUtil.get(y, "trainStartCity.id", "");
u && m.indexOf(u) >= 0 && (y.trainStartCity = "");
var f = wx.tcUtil.get(y, "trainEndCity.id", "");
f && m.indexOf(f) >= 0 && (y.trainEndCity = ""), y.trainStartCity = y.trainStartCity || i({}, s), y.trainEndCity = y.trainEndCity || i({}, d), y.metroCityInfo = y.metroCityInfo || {
  cityId: 53,
  cityName: "北京",
  crowdName: "北京新客",
  sceneId: "101583",
  subTitle: "扫码乘车，便捷出行",
  tag: "领车费享优惠",
  title: "北京轨道交通乘车码",
  type: 1,
  url: "/pages/index/index?stopToHomePage=1&cityCode=110000&channelCode=zzsybj"
};
var p = y.trainStartDate,
  g = p && p.time && p.time >= n.time;
p = g ? p : o, y.trainStartDate = (0, e.getFormatDate)(p.time), y.isValidDate = !!g, delete y.historyCitys, y.historyList = y.historyList || {
  0: [],
  1: [],
  2: []
}, y.gBtnObj = y.gBtnObj || {
  txt: "",
  img: ""
}, y.btnSearchList = y.btnSearchList || {
  0: [],
  1: [],
  2: []
}, Array.isArray(y.btnSearchList[0]) && y.btnSearchList[0].length && (y.btnSearchList[0] = y.btnSearchList[0].filter((function(t) {
  var i = t && t.start && t.start.id || "",
    e = t && t.end && t.end.id || "";
  return !(m.indexOf(i) >= 0 || m.indexOf(e) >= 0)
}))), "20200325" !== y.mTrainClearVersion && (y.mTrainClearVersion = "20200325", y.historyList[1] = [], y.btnSearchList[1] = []);
var l = {
  storageKey: c,
  storage: y,
  options: {},
  appStartTime: 0,
  loginTaskStatus: 0,
  getTrainActive: function(t, i) {
    return (t = t || []).findIndex((function(t) {
      return t._index == i
    })) > -1 ? i : 0
  },
  getFormatDate: e.getFormatDate,
  getTrainOptions: function(t) {
    var i = {};
    if (t.fromcity && t.fromid && (i.trainStartCity = {
        showName: t.fromcity,
        jumpName: t.fromcity,
        cityName: t.fromcity,
        cityId: t.fromid,
        id: t.fromid,
        type: "0",
        bizType: ""
      }, t.fromstation && t.fromstationid && Object.assign(i.trainStartCity, {
        showName: t.fromstation,
        jumpName: t.fromstation,
        id: t.fromstationid,
        type: "9",
        bizType: "0"
      })), t.tocity && t.toid && (i.trainEndCity = {
        showName: t.tocity,
        jumpName: t.tocity,
        cityName: t.tocity,
        cityId: t.toid,
        id: t.toid,
        type: "0",
        bizType: ""
      }, t.tostation && t.tostationid && Object.assign(i.trainEndCity, {
        showName: t.tostation,
        jumpName: t.tostation,
        id: t.tostationid,
        type: "9",
        bizType: "0"
      })), t.fromdate) {
      var a = (0, e.getFormatDate)(t.fromdate),
        r = (0, e.getFormatDate)(Date.now());
      i.trainStartDate = a.value >= r.value ? a : r
    }
    return i
  },
  getExtData: function() {
    var t = wx.tcUtil;
    return JSON.stringify({
      fromCity: t.get(y, "trainStartCity.cityId", ""),
      fromStation: t.get(y, "trainStartCity.id", ""),
      toCity: t.get(y, "trainEndCity.cityId", ""),
      toStation: t.get(y, "trainEndCity.id", ""),
      useDate: t.get(y, "trainStartDate.value", "")
    })
  },
  getTrainListUrl: function(t) {
    var i = t.trainStartCity,
      a = t.trainEndCity,
      r = t.trainStartDate,
      n = t.wxrefid,
      o = r.value,
      c = (0, e.json)(i),
      y = (0, e.json)(a),
      s = "/page/mergeTrain/preload/list/list",
      d = c.jumpName,
      m = y.jumpName,
      u = c.cityId || "",
      f = y.cityId || "",
      p = (c.code || "").toUpperCase(),
      g = (y.code || "").toUpperCase();
    return s = "".concat(s, "?fromcity=").concat(d, "&tocity=").concat(m, "&date=").concat(o, "&onlyHighRail=0&BeginId=").concat(c.id, "&BeginType=").concat(c.type, "&BeginBizType=").concat(c.bizType, "&ArrId=").concat(y.id, "&ArrType=").concat(y.type, "&ArrBizType=").concat(y.bizType, "&fromCityName=").concat(c.cityName, "&fromCityId=").concat(u, "&fromStationCode=").concat(p, "&toCityName=").concat(y.cityName, "&toCityId=").concat(f, "&toStationCode=").concat(g, "&outRefid=&wxrefid=").concat(n)
  },
  json: e.json,
  isLock: e.isLock,
  defaultStart: s,
  defaultEnd: d,
  getABfromKey: function(t) {
    return t ? new Promise((function(i) {
      r.default.getAbTesting([t], (function(e) {
        i((e || {})[t] || "Z")
      }), (function() {
        i("Z")
      }))
    })) : Promise.resolve("Z")
  },
  isAir: function(t) {
    return t && 9 == t.type && 2 == t.bizType
  },
  setStorage: function(t) {
    for (var i in t) l.storage[i] = t[i];
    wx.setStorage({
      key: l.storageKey,
      data: l.storage
    })
  },
  getData: function() {
    return l.storage
  },
  setCity: function() {},
  toSetTrainStartDate: function() {},
  trainLoadOptions: function() {}
};
exports.vm = l;