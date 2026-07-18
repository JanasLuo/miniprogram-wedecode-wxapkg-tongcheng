var e = require("../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.account = void 0, exports.getAbTesting = function(e) {
  return new Promise((function(t) {
    try {
      n.getAbTesting([e], (function(n) {
        t(n[e] || "Z")
      }))
    } catch (e) {
      t("Z")
    }
  }))
}, exports.showToast = function(e) {
  t.default.showToast(e, "none", 2e3)
}, exports.tmplIds = void 0, exports.urlTap = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
    t = arguments.length > 1 ? arguments[1] : void 0,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
    o = encodeURIComponent;
  if (!t) return;
  var r = t;
  /^https?:\/\//.test(r) && (r = "/page/home/webview/webview?src=" + o(t)), 1 * e == 4 ? wx.homeUtil.navigateTo({
    url: r,
    appId: n
  }) : new RegExp("^/page/home/index/index").test(r) ? wx.reLaunch({
    url: r
  }) : wx.navigateTo({
    url: r
  })
};
var t = e(require("../../../util/common")),
  n = require("../../../util/userInfo");
exports.tmplIds = ["3ge4WzVZBkuhn303KFI_lL_nbxr1qZYM9Kg9mZwHkrM", "vQMh73fXOyb4EWk5QnvUjqDhOLZK18sWA9lUNzD0KZs", "SVXkrjfddspwGTpIkjTqGMwG0Eyc8ZTJBoq8OTFnkxM"], exports.account = "yianjian";