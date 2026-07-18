Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0;
require("../util/index");
var e = "xcx_home_bus_202403141444",
  t = require("./storage").storageInfo[e] || {};
t.busTabName = t.busTabName || "汽车票";
var o = getApp().globalData.homeBus = {
  storageKey: e,
  storage: t,
  options: {},
  getParent: function() {},
  setCity: function() {},
  setStorage: function(e) {
    for (var t in e) o.storage[t] = e[t];
    wx.setStorage({
      key: o.storageKey,
      data: o.storage
    })
  },
  getLocCity: function() {
    var e = wx.tcUtil.get,
      t = e(getApp(), "globalData.locationInfo", {}),
      o = e(t, "Name", ""),
      a = e(t, "detail.address", ""),
      n = e(t, "latitude", ""),
      r = e(t, "longitude", ""),
      s = {
        name: o,
        address: a,
        lat: n,
        lng: r,
        type: e(t, "locType", "")
      };
    return {
      data: s,
      str: n && r ? encodeURIComponent(JSON.stringify(s)) : ""
    }
  },
  onShow: function() {},
  travelOnShow: function() {},
  flightOnShow: function() {},
  busShowPageName: "bus"
};
exports.vm = o;