Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0;
var e = require("../store/util"),
  t = (require("../util/index"), require("./storage")),
  a = "xcx_home_mflight_20200210",
  o = t.storageInfo[a] || {},
  i = [{
    start: {
      CityName: "上海",
      ShowName: "上海",
      CityCode: "SHA",
      CityCodeReal: "SHA",
      nameType: 0,
      countAirport: 2,
      hasAirPort: 1,
      type: 1
    },
    end: {
      CityName: "曼谷",
      ShowName: "曼谷",
      CityCode: "BKK",
      CityCodeReal: "BKK",
      type: 0,
      nameType: 1
    },
    date: (0, e.getFormatDate)(Date.now() + 864e5),
    rotate: 0,
    move: !1
  }, {
    start: {
      CityName: "曼谷",
      ShowName: "曼谷",
      CityCode: "BKK",
      CityCodeReal: "BKK",
      type: 0,
      nameType: 1
    },
    end: {},
    date: (0, e.getFormatDate)(Date.now() + 3456e5),
    rotate: 0,
    move: !1
  }];
try {
  t.storageInfo["home-clear-iflight"] || (o = {})
} catch (r) {}
o.trackList = o.trackList || i;
var r = {
  index: 0,
  titles: ["经济舱", "公务/头等舱"],
  values: ["", 1],
  ivalues: ["Y|S", "C|F"],
  version: "1"
};
o.cabin = o.cabin || r, "1" !== o.cabin.version && (o.cabin = r);
o.icabin = o.icabin || {
  index: 0,
  titles: ["经济舱", "公务/头等舱"],
  values: ["Y|S", "C|F"]
};
var n = {
  storageKey: a,
  storage: o,
  getFormatDate: e.getFormatDate,
  options: {},
  isLock: e.isLock,
  setStorage: function(e) {
    for (var t in e) n.storage[t] = e[t];
    wx.setStorage({
      key: n.storageKey,
      data: n.storage
    })
  },
  getParent: function() {
    return {
      data: {}
    }
  },
  getThis: function() {
    return {
      data: {}
    }
  },
  switchFlightTab: function(e, t) {},
  setACB: function() {},
  json: e.json,
  alert: function(e) {
    wx.showModal({
      content: e,
      confirmText: "知道了",
      confirmColor: "#22ba66",
      showCancel: !1
    })
  }
};
exports.vm = n;