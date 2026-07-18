Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0;
require("../util/index");
var e = "xcx_home_usecar_20200904",
  r = require("./storage").storageInfo[e] || {};
r.usecarTabName = r.usecarTabName || "打车";
var t = {
  storageKey: e,
  storage: r,
  setStorage: function(e) {
    for (var r in e) t.storage[r] = e[r];
    wx.setStorage({
      key: t.storageKey,
      data: t.storage
    })
  },
  locEvent: new wx.tcUtil.Event,
  tabAjaxOk: !1,
  redPacket: {}
};
exports.vm = t;