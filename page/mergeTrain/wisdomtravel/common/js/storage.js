Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e, t = require("./config"),
  o = (e = t) && e.__esModule ? e : {
    default: e
  },
  a = require("../../../../mergeTraincommon/script/tUtil"),
  r = getApp(),
  i = {
    set: function(e, t) {
      if (!e) throw new Error("请设置使用key");
      !r.globalData.wisdomStorage && (r.globalData.wisdomStorage = {}), r.globalData.wisdomStorage[e] = t, o.default.isProduct || a.setStorage("hx_minix_" + e, t)
    },
    get: function(e) {
      return o.default.isProduct ? r.globalData.wisdomStorage && r.globalData.wisdomStorage[e] : a.getStorage("hx_minix_" + e)
    },
    remove: function(e) {
      r.globalData.wisdomStorage && delete r.globalData.wisdomStorage[e], o.default.isProduct || a.removeStorage("hx_minix_" + e)
    }
  };
exports.default = i;