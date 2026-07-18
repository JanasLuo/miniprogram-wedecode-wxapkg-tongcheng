var t = require("../../../../../@babel/runtime/helpers/defineProperty"),
  e = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  r = require("../../orderlist/util/util.js"),
  o = require("../../orderlist/util/mineIndentApi.js"),
  a = require("../../orderlist/behavior/orderListAll.js"),
  i = (require("../../../../../util/userInfo.js"), require("../../../../../util/common.js")),
  n = new a.OrderListAll,
  s = {
    0: "all",
    1: "obligation",
    2: "travel",
    3: "review"
  },
  c = {
    0: "全部订单",
    1: "待付款",
    2: "待出行",
    3: "待点评"
  },
  l = 80,
  d = 0;
Page(e(e({
  data: e(e({}, n.data), {}, {
    tabMap: s,
    tabIndex: "-1",
    pagePosition: {},
    tabHeight: 42,
    listpaddingtop: "",
    sortHeightPx: 80,
    sortTopPx: l,
    ordVer: o.mineOrdVer,
    naviHig: d,
    viewSearch: !1,
    noticeShow: !1
  })
}, n.methods), {}, {
  onLoad: function(t) {
    wx.redirectTo({
      url: "/page/home/ordernew/sky/pages/my-order/my-order?" + wx.tcUtil.JsonToQuery(t),
      success: function() {
        (0, r.appendTrack)("^old-个人中心^重定向^".concat(JSON.stringify(t), "^"))
      }
    })
  },
  handleNoticeShow: function(t) {
    this.setData({
      noticeShow: t.detail
    })
  },
  setNaviHig: function(t) {
    try {
      (d = getApp().globalData.totalNavHeightNew) > 0 && (l = 42 + d, this.setData({
        sortTopPx: l,
        naviHig: d
      }))
    } catch (t) {}
  },
  ckSdkVersion: function() {
    try {
      var t = getApp().globalData;
      if (t) return !t.hideNavBar;
      var e = wx.tcUtil.getSystemInfoSync().SDKVersion;
      return i.compareVersion(e, "2.4.1") > 0
    } catch (t) {
      console.log(t)
    }
    return !0
  },
  onPageScroll: function(r) {
    var o = this;
    try {
      var a = this.data.tabIndex,
        i = wx.createSelectorQuery();
      i.select("#mine-indent").boundingClientRect(), i.selectViewport().scrollOffset(), i.exec((function(r) {
        var i = t({}, s[a], r && r[0] && r[0].top || 0);
        o.data.pagePosition = Object.assign(o.data.pagePosition, e({}, i))
      }))
    } catch (r) {}
    this.doOnPageScroll(r)
  },
  onPullDownRefresh: function(t) {
    this.doOnPullDownRefresh(t)
  },
  onReachBottom: function(t) {
    this.doOnReachBottom(t)
  },
  tabChose: function() {
    var t = arguments[0].currentTarget.dataset.tabindex;
    this.setData({
      tabIndex: t
    });
    var e = this.data.pagePosition[s[t]];
    void 0 !== e ? wx.pageScrollTo({
      scrollTop: e > 0 ? 0 : Math.abs(e),
      duration: 0
    }) : wx.pageScrollTo({
      scrollTop: 0,
      duration: 0
    });
    var o = this.selectComponent("#orderMarquee");
    o && o.setMarqueeMarginTop(), this.setCardListTop(), (0, r.appendTrack)("^切换tab^".concat(c[t]))
  },
  stopPierce: function() {
    return !1
  },
  setCardListTop: function() {
    var t = 0;
    this.data.tipsInfo && this.data.tipsInfo.showTips && (t += this.data.tipsInfo.tipsHeight), this.setData({
      listpaddingtop: "padding-top:" + t + "px"
    })
  },
  onShow: function() {
    (0, r.ckIsFresh)({
      pageFunc: this.onPullDownRefresh,
      singleFunc: this.refreshCard,
      that: this
    })
  },
  goAllOrder: function() {
    this.tabChose({
      currentTarget: {
        dataset: {
          tabindex: "0"
        }
      }
    })
  },
  gosearch: function() {
    wx.navigateTo({
      url: "/page/home/ordernew/indents/search/search?refid=myorder"
    }), (0, r.searchTrack)("^外部点击搜索框^")
  }
}));