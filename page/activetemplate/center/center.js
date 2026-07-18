var t = "../../../util/",
  a = require(t + "userInfo.js"),
  e = (require(t + "api.js"), require(t + "common.js")),
  i = require(t + "util.js"),
  n = getApp(),
  c = require("../util/commonUtils.js"),
  r = "/page/activetemplate/center/center",
  o = "https://wx.17u.cn/wcsign/actcenter/",
  s = a.getUnionid,
  d = function(t, a, i) {
    e.ev(r, 2e3, t, a, "运营活动_活动中心", i)
  };
Page({
  data: {
    loadingShow: !0,
    firstIn: 1,
    activeIndex: 0,
    tabStyle: "",
    fingerObj: [{
      index: 1,
      isBottom: !1,
      prizeList: []
    }, {
      index: 1,
      isBottom: !1,
      prizeList: []
    }, {
      index: 1,
      isBottom: !1,
      prizeList: []
    }],
    acList: []
  },
  onLoad: function(t) {
    var a = this;
    this.data.wxrefid = t.wxrefid || "", this.setData({
      navHeight: n.globalData.hideNavBar ? 0 : n.globalData.totalNavHeightNew,
      isList: 1 == t.isList ? 1 : 0
    }, (function() {
      1 == t.isList && d("^首页^我的奖励^", "^".concat(a.data.wxrefid, "^"), "显示"), setTimeout((function() {
        a.styleHandle()
      }), 500)
    })), 1 != t.isList || 0 != t.tab && 1 != t.tab && 2 != t.tab || this.setData({
      activeIndex: +t.tab,
      tabStyle: "transform:translate3d(".concat(100 * t.tab, "%,0,0)")
    }), this.getPageConfig(), e.page(this.getPage(), 2e3), d("^首页^", "^访问方式：站内^".concat(this.data.wxrefid, "^"), "进入")
  },
  styleHandle: function() {
    1 == this.data.isList ? (this.setData({
      awardClass: "t1"
    }), this.data.firstIn = 2) : 1 == this.data.firstIn ? (this.setData({
      awardClass: "t2"
    }), this.data.firstIn = 2) : this.setData({
      awardClass: "t3"
    })
  },
  onShow: function() {
    var t = this;
    this.data.fingerObj = [{
      index: 1,
      isBottom: !1,
      prizeList: []
    }, {
      index: 1,
      isBottom: !1,
      prizeList: []
    }, {
      index: 1,
      isBottom: !1,
      prizeList: []
    }], this.getHomePage(), this.data.fingerObj.forEach((function(a, e) {
      t.getPrizeRecord(e)
    }))
  },
  getPage: function() {
    var t = getCurrentPages(),
      a = t[t.length - 1],
      e = "/".concat(a.route),
      i = a.options,
      n = "".concat(e, "?");
    for (var c in i) n += "".concat(c, "=").concat(i[c], "&");
    return n = n.substring(0, n.length - 1)
  },
  getHomePage: function() {
    var t = this;
    s((function(a, e, n, c) {
      i.requestData({
        url: "".concat(o, "HomePage"),
        data: {
          openId: e,
          unionId: a
        },
        header: {
          "Content-Type": "application/json",
          sectoken: c
        },
        method: "POST",
        success: function(a) {
          if (0 == a.data.rspCode) {
            var e = a.data.data;
            t.setData({
              homeData: e
            }), e.hotActList && e.hotActList.length > 0 && e.hotActList.forEach((function(a) {
              d("^首页^热门活动^", "^运营位：".concat(a.mainTitle, "^").concat(t.data.wxrefid, "^"), "显示")
            }))
          } else t.setData({
            homeData: {}
          })
        },
        complete: function() {
          t.setData({
            loadingShow: !1
          })
        }
      })
    }))
  },
  getPrizeRecord: function(t) {
    var a = this,
      e = t,
      n = this.data.fingerObj[e];
    if (n.isBottom) return !1;
    s((function(t, c, r, s) {
      i.requestData({
        url: "".concat(o, "PrizeRecordList"),
        data: {
          openId: c,
          unionId: t,
          belongType: e,
          pageIndex: n.index,
          pageSize: 10
        },
        header: {
          "Content-Type": "application/json",
          sectoken: s
        },
        method: "POST",
        success: function(t) {
          if (0 == t.data.rspCode) {
            var e = t.data.data,
              i = n.prizeList;
            n.prizeList = i.concat(e.prizeList), a.setData({
              fingerObj: a.data.fingerObj,
              categoryList: e.categoryList
            }), e.prizeList.length > 0 ? n.index += 1 : n.isBottom = !0
          } else n.isBottom = !0
        }
      })
    }))
  },
  goDetail: function(t) {
    var a = t.currentTarget.dataset.aid,
      e = t.currentTarget.dataset.pid,
      i = t.currentTarget.dataset.belong,
      n = t.currentTarget.dataset.name,
      c = t.currentTarget.dataset.state;
    d("^首页^我的奖励^奖品列表^", "^奖品：".concat(n, "^奖品归属：").concat(i, "^奖品状态：").concat(1 == c ? "待领取" : 2 == c ? "已领取" : "已过期", "^").concat(this.data.wxrefid, "^"), "点击"), 3 != c ? wx.navigateTo({
      url: "/page/activetemplate/center/detail?activityId=".concat(a, "&prizeId=").concat(e, "&wxrefid=").concat(this.data.wxrefid)
    }) : this.toast("奖品已过期")
  },
  toast: function(t) {
    wx.showToast({
      title: t,
      icon: "none"
    })
  },
  reachBot: function() {
    console.log(1), this.getPrizeRecord(this.data.activeIndex)
  },
  goBill: function() {
    wx.navigateTo({
      url: "/page/activetemplate/center/bill?wxrefid=".concat(this.data.wxrefid)
    })
  },
  navigateBack: function() {
    wx.navigateBack({
      delta: 1
    })
  },
  goOther: function(t) {
    2 == t.currentTarget.dataset.kind ? wx.navigateTo({
      url: "/page/AC/sign/mysign/myprize/myprize?refid=1063160233"
    }) : wx.navigateTo({
      url: "/page/activetemplate/redRain/redRain?activityId=7caf2446-9f6c-4bb4-8a05-48063dce5ac6&wxrefid=925507080"
    })
  },
  goAc: function(t) {
    var a = t.currentTarget.dataset.url,
      e = t.currentTarget.dataset.kind;
    if (1 == e) {
      var i = t.currentTarget.dataset.name,
        n = t.currentTarget.dataset.num;
      d("^首页^头部^", "^模块：".concat(i, "^模块数额：").concat(n, "^").concat(this.data.wxrefid, "^"), "点击")
    }
    if (2 == e) {
      var r = t.currentTarget.dataset.name;
      d("^首页^热门活动^", "^运营位：".concat(r, "^").concat(this.data.wxrefid, "^"), "点击")
    }
    c.jumpUrl(a)
  },
  switchList: function() {
    1 == this.data.isList ? d("^首页^我的奖励^", "^操作：关闭^".concat(this.data.wxrefid, "^"), "点击") : d("^首页^我的奖励^", "^操作：展开^".concat(this.data.wxrefid, "^"), "点击"), this.setData({
      isList: !this.data.isList
    }, (function() {
      this.styleHandle()
    }))
  },
  a: function() {},
  switchTab: function(t) {
    var a = t.currentTarget.dataset.index,
      e = t.currentTarget.dataset.name;
    d("^首页^我的奖励^tab^", "^tab：".concat(e, "^").concat(this.data.wxrefid, "^"), "点击"), this.setData({
      tabStyle: "transform:translate3d(".concat(100 * a, "%,0,0)"),
      activeIndex: a
    })
  },
  appSuccess: function(t) {
    var a = t.currentTarget.dataset.name;
    d("^首页^热门活动^第三方运营位^跳转弹窗^", "^运营位：".concat(a, "^确认^").concat(this.data.wxrefid, "^"), "点击")
  },
  appFail: function(t) {
    var a = t.currentTarget.dataset.name;
    d("^首页^热门活动^第三方运营位^跳转弹窗^", "^运营位：".concat(a, "^取消^").concat(this.data.wxrefid, "^"), "点击")
  },
  appTap: function(t) {
    var a = t.currentTarget.dataset.name;
    d("^首页^热门活动^第三方运营位^", "^运营位：".concat(a, "^").concat(this.data.wxrefid, "^"), "点击"), d("^首页^热门活动^第三方运营位^跳转弹窗^", "^运营位：".concat(a, "^").concat(this.data.wxrefid, "^"), "显示")
  },
  getPageConfig: function() {
    var t = this;
    s((function(a, e, n, c) {
      i.requestData({
        url: "https://wx.17u.cn/wcsign/config/pagemodules",
        data: {
          openId: e,
          unionId: a,
          pageId: "be7318ba-d72d-4128-8eb0-a5f1ba9402fe"
        },
        header: {
          "Content-Type": "application/json",
          sectoken: c
        },
        method: "POST",
        success: function(a) {
          var e = a.data.data;
          t.setData({
            acList: e.operation
          });
          var i = e.operation;
          i && i.length > 0 && i.forEach((function(a, e) {
            var i = a.mainTitle;
            d(r, "2000", "^首页^精彩活动^", "^运营位:".concat(i, "^").concat(t.data.wxrefid, "^"))
          }))
        }
      })
    }))
  },
  onActTap: function(t) {
    var a = t.currentTarget.dataset.index,
      e = this.data.acList[a],
      i = e.redirectUrl,
      n = e.mainTitle;
    d(r, "2000", "^首页^精彩活动^第三方运营位^", "^运营位:".concat(n, "^").concat(this.data.wxrefid, "^")), c.jumpUrl(i)
  },
  onAppTap: function(t) {
    var a = t.currentTarget.dataset.index,
      e = this.data.acList[a].mainTitle;
    d(r, "2000", "^首页^精彩活动^第三方运营位^", "^运营位:".concat(e, "^").concat(this.data.wxrefid, "^")), d(r, "2000", "^首页^精彩活动^第三方运营位^跳转弹窗^", "^运营位:".concat(e, "^").concat(this.data.wxrefid, "^确认^"))
  },
  onActJumpSuccess: function(t) {
    var a = t.currentTarget.dataset.index,
      e = this.data.acList[a].mainTitle;
    d(r, "2000", "^首页^精彩活动^第三方运营位^跳转弹窗^", "^运营位:".concat(e, "^").concat(this.data.wxrefid, "^确认^"))
  },
  onActJumpFail: function(t) {
    var a = t.currentTarget.dataset.index,
      e = this.data.acList[a].mainTitle;
    d(r, "2000", "^首页^精彩活动^第三方运营位^跳转弹窗^", "^运营位:".concat(e, "^").concat(this.data.wxrefid, "^取消^"))
  }
});