var e = "../../../../util/",
  t = require(e + "common.js"),
  a = require(e + "util.js"),
  i = require(e + "userInfo.js"),
  o = require("../../util/commonUtils.js"),
  r = 0,
  s = function(e, a) {
    t.ev("/page/activetemplate/commonprize/prizelist/prizelist", 2e3, "奖品列表页", e, "活动中心奖品列表页", a)
  };
Page({
  data: {
    imgRoot: "https://file.40017.cn/img140017cnproduct/touch/pushcode/nail/2020prize/",
    refid: "",
    belongActCode: "",
    projectActId: "",
    showDialog: !1,
    tabList: [],
    currentTab: 0,
    currentTabObj: {},
    prizeData: {},
    prizeList: [],
    totalPage: 0,
    isEmptyAll: !0,
    showLoading: !0,
    isNeedRefresh: !1
  },
  onLoad: function(e) {
    var a = o.getCurrentPageUrl() || "/page/activetemplate/commonprize/prizelist/prizelist";
    wx.hideShareMenu(), wx.showLoading({
      title: "加载中..."
    });
    var i = !1;
    wx.getSystemInfoSync().model.indexOf("iPhone X") >= 0 && (i = !0), this.setData({
      pageUrl: a,
      refid: e.refid || "",
      belongActCode: e.projectActId || "",
      projectActId: e.projectActId || "",
      ipX: i
    }), s("进入页面", e.projectActId + "^" + e.refid), t.page(a, 2e3), this.getPrizeList(0, "")
  },
  onShow: function() {
    var e = this;
    e.data.isNeedRefresh && (r = 0, e.setData({
      totalPage: 0,
      prizeList: []
    }), s("^刷新^", "^点击^"), e.getPrizeList(0, ""))
  },
  getPrizeList: function(e) {
    var s = this;
    i.getUnionid((function(i, n, c, l) {
      a.requestData({
        url: o.wcsign + "prize/list",
        data: {
          unionId: i,
          openId: n,
          belongActCode: s.data.belongActCode,
          pageIndex: e,
          pageSize: 10
        },
        header: {
          sectoken: l,
          wxapp: "0"
        },
        method: "POST",
        success: function(a) {
          wx.hideLoading(), wx.stopPullDownRefresh();
          var i = a.data;
          if (0 == i.rspCode) {
            var o = i.data || {},
              n = o.prizeList || [],
              c = o.currPages ? o.currPages : {};
            r = e, s.setData({
              prizeData: o,
              tabList: o.categoryList || [],
              totalPage: c.totalPages ? c.totalPages : 0,
              prizeList: s.data.prizeList.concat(n),
              showLoading: !1,
              isNeedRefresh: !1
            }), !s.data.projectActId && 0 == e && n.length > 0 && s.setData({
              isEmptyAll: !1
            })
          } else {
            s.setData({
              showLoading: !1
            });
            var l = i.message || s.toastMsg;
            t.showToast(l)
          }
        }
      })
    }))
  },
  jumpDetail: function(e) {
    var t = e.currentTarget.dataset.type,
      a = e.currentTarget.dataset.position,
      i = this.data.prizeList[a],
      r = "^点击^奖品ID:" + i.resId + "^奖品名称:" + i.resName + "^";
    console.log("value:" + r), s(r, "^" + i.btnDesc + "^");
    var n = "/page/activetemplate/commonprize/prizedetail/prizedetail?orderNo=" + i.orderNo + "&resId=" + i.resId + "&refid=" + this.refid;
    4 == i.prizeType && 0 != i.orderState && i.redirectUrl && 2 == t ? o.jumpUrl(i.redirectUrl) : o.jumpUrl(n)
  },
  showTab: function() {
    s("^点击全部奖励^", "^点击^"), this.setData({
      showDialog: !0
    })
  },
  closeTab: function() {
    s("^关闭全部奖励^", "^点击^"), this.setData({
      showDialog: !1
    })
  },
  changeTab: function(e) {
    var t = this,
      a = e.currentTarget.dataset.position,
      i = t.data.tabList[a];
    r = 0, t.setData({
      currentTab: a,
      totalPage: 0,
      currentTabObj: i,
      belongActCode: i.belongActCode,
      prizeList: [],
      showDialog: !1,
      showLoading: !0
    }), s("^切换tab^tab名称:" + i.belongActName + "^", "^点击^"), wx.showLoading({
      title: "加载中..."
    }), t.getPrizeList(r, "")
  },
  onReachBottom: function() {
    if (this.data.totalPage > 1) {
      var e = r + 1;
      e <= this.data.totalPage - 1 && (console.log("加载更多***********pagecount:" + e), this.getPrizeList(e))
    }
  },
  toJumpMileage: function() {
    s("^里程^", "点击"), o.jumpUrl("/page/home/webview/webview?src=https%3A%2F%2Fwx.17u.cn%2Fmemberlc%2Fmileageshop%2FcoinDetail%3F&needwrap=1")
  },
  toJumpCash: function() {
    s("^现金^", "点击"), o.jumpUrl("/page/hotel/pages/webview/webview-0?url=https%3A%2F%2Fpromotion.elong.com%2Fwxqb%2Fwechat-cashout.html")
  },
  handleEmpty: function() {
    s("^去赚奖励^", "点击"), o.jumpUrl("/page/AC/sign/msindex/msindex?wxrefid=1486697393")
  },
  onPullDownRefresh: function() {
    r = 0, this.setData({
      totalPage: 0,
      prizeList: [],
      showLoading: !0
    }), wx.showLoading({
      title: "加载中..."
    }), s("^下拉刷新^", "^点击^"), this.getPrizeList(r, "")
  }
});