var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = e(require("../util/productIds.js")),
  n = require("../../orderlist/util/util.js"),
  i = require("../../orderlist/util/mineIndentApi.js");
Page({
  data: {
    totalNavHeight: getApp().globalData.totalNavHeight,
    productIds: a.default
  },
  onLoad: function() {
    this.getData()
  },
  onPullDownRefresh: function() {
    this.getData()
  },
  getData: function() {
    var e = this;
    return r(t().mark((function r() {
      var a;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, (0, n.requireInterface)(i.mineIndentApi.filter, {
              miniAppVer: i.mineIndentVer
            }, "GET");
          case 3:
            (a = t.sent) && a.data && a.data.IsSucess && e.setData({
              productIds: a.data.Body && a.data.Body.Products
            }), t.next = 9;
            break;
          case 7:
            t.prev = 7, t.t0 = t.catch(0);
          case 9:
            wx.stopPullDownRefresh();
          case 10:
          case "end":
            return t.stop()
        }
      }), r, null, [
        [0, 7]
      ])
    })))()
  },
  filtrateFn: function(e) {
    var t = e.currentTarget.dataset.classify;
    wx.navigateTo({
      url: "/page/home/ordernew/indents/projects/projects?isSingle=0&productId=".concat(t.ID, "&productName=").concat(encodeURIComponent(encodeURIComponent(t.Name)))
    }), (0, n.appendTrack)("^分类选项^".concat(t.Name, "^"))
  }
});