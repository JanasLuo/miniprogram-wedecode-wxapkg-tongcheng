var e = {
    "page/hotel/pages/sky/list/index": {},
    "page/mergeTrain/preload/list/list": {},
    "page/flight/sky/pages/book1/book1": {}
  },
  t = "common-pages-info-20250813",
  a = !0;
module.exports = {
  setPagesInfo: function(g) {
    e[g.path] && "navigateBack" != g.openType && (a && (a = !1, e = Object.assign({}, e, wx.getStorageSync(t) || {})), e[g.path] = g, wx.setStorage({
      key: t,
      data: e
    }))
  },
  getPageInfo: function(a) {
    var g = e[a] || {};
    return wx.tcValidate.isempty(g) && (e = Object.assign({}, e, wx.getStorageSync(t) || {})), e[a]
  }
};