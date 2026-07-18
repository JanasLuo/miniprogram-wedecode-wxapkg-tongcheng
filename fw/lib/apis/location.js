var o = require("../../../@babel/runtime/helpers/objectSpread2"),
  t = require("../../../util/location.js"),
  e = wx.tcUtil.getLocInfo;
module.exports = {
  getLocationPoi: function(e) {
    return new Promise((function(n, i) {
      (0, t.location)(o(o({}, e), {}, {
        getPoi: !0,
        callback: function(o) {
          o.isOk ? n && n(o) : i && i(o)
        }
      }))
    }))
  },
  getLocationInfo: function(e) {
    return new Promise((function(n, i) {
      (0, t.location)(o(o({}, e), {}, {
        callback: function(o) {
          n && n(o), o.latitude ? n && n(o) : i && i(o)
        }
      }))
    }))
  },
  getLocInfo: e
};