function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i = e(require("../../../../util/common")),
  t = e(require("../../../../util/util")),
  o = require("../../util/wrapConfig"),
  n = getApp();
Page((0, o.wrapPageConfig)({
  data: {
    pageOptions: {},
    optionsLoading: !0
  },
  onLoad: function(e) {
    this.setData({
      pageOptions: {
        options: e
      },
      optionsLoading: !1
    }), this.refid = e.wxrefid || e.refid || n.globalData.wxrefid || t.default.defaultRefid || "", i.default.newPage({
      pagename: "/page/pubBusiness/views/home/home",
      productCode: 193,
      innerRefid: this.refid,
      immediately: !0
    })
  },
  onShareAppMessage: function() {
    return {
      title: "同程旅行",
      path: "/page/pubBusiness/views/home/home?refid=" + this.refid
    }
  },
  onPullDownRefresh: function() {
    wx.stopPullDownRefresh()
  }
}));