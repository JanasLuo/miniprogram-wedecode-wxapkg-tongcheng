exports.__esModule = !0;
var e = require("../../../../hotel/config/common/preload-handles.js");
exports.registerPreload = function() {
  Reflect.ownKeys(e.preloadHandles || {}).forEach((function(o) {
    wx.tcfw.registerPreload(o, e.preloadHandles[o])
  }))
};