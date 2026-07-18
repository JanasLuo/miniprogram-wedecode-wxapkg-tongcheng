exports.__esModule = !0;
var e = require("../../common/getWebviewURL.js");
exports.afterEnterEach = function(t, a, r, o) {
  var n = wx.tn.lastPage,
    i = e.getWebviewURL(n);
  i && (t.h5Path = i);
  var c = r.preload;
  if (c && r.__routeIndex__) {
    var s = "preload_data_" + r.__routeIndex__;
    c = Array.isArray(c) ? c : [c], Promise.all(c).then((function(e) {
      e && e[0] && e[0].__isCache && (o.$api.setCache(s, o.$utils.cloneJson(e)), setTimeout((function() {
        return o.$api.removeCache(s)
      }), 3e3))
    })).catch((function() {}))
  }
  o.$emit && o.$emit("on-page-change", {
    to: a,
    data: r,
    type: "router"
  })
};