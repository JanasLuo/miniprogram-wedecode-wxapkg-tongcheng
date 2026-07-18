var t = require("../index/store/index"),
  a = require("../../../util/userInfo.js");
Page({
  data: {
    eliteCrileCompinent: 0,
    showMemberGather: !1,
    showMemberUpFreq: !1,
    menuBtnObj: t.commonVm.storage.menuBtnObj,
    tabList: [{
      title: "里程积分兑"
    }, {
      title: "会员特权"
    }, {
      title: "每日签到"
    }],
    tabInitHash: {},
    tabIndex: 0,
    tabOpacity: 0,
    tabBgs: {
      box: "",
      ul: "",
      li: ""
    },
    tabHeights: [],
    grade: 0
  },
  onLoad: function(a) {
    this.setData({
      wxrefid: a.wxrefid || "2000100150"
    }), this.handlePage(a), t.commonVm.maillTab.getData(), t.commonVm.getConfigData()
  },
  handlePage: function(e) {
    var n = this,
      o = function() {
        var a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        t.commonVm.maillTab.getData().then((function(o) {
          var i = n.data,
            c = i.tabInitHash,
            r = i.tabIndex;
          o && (r = o.tabIndex || 0);
          var l = {};
          t.commonVm.getConfigData().then((function(i) {
            var h, s, m, b, d = n.data.tabList;
            1 == a.vvipState || 0 == a.vvipState || null != o && o.isBlack ? (r = 1, d[1].title = "黑卡甄选", l.eliteCrileCompinent = 1) : "1" == a.grade || "2" == a.grade ? (null == i || null === (h = i.mall) || void 0 === h || null === (s = h.memberGather) || void 0 === s ? void 0 : s.switch) && (d[1].title = "下单省钱", l.showMemberGather = !0) : "3" != a.grade && "4" != a.grade || 0 !== a.experience || (null == i || null === (m = i.mall) || void 0 === m || null === (b = m.memberUpFreq) || void 0 === b ? void 0 : b.switch) && (l.showMemberUpFreq = !0), e.tabIndex && (r = Number(e.tabIndex) || 0), c[r] = 1, Object.assign(l, {
              tabList: d,
              tabIndex: r,
              tabInitHash: c
            }), n.setData(l), t.commonVm.ubtEvent("福利中心", "曝光", "顶部tab", "^首帧展示:".concat(n.data.tabList[r].title, "^"))
          }))
        }))
      };
    a.getMemberGrade().then((function(t) {
      o(t)
    })).catch((function(t) {
      o()
    }))
  },
  onPageScroll: function(t) {
    if (this.pageScroll({
        detail: t
      }), 1 == this.data.tabIndex) {
      var a = this.selectComponent("#memberComp");
      a && a.onPageScroll(t)
    }
  },
  mallPageScroll: function(t) {
    0 == this.data.tabIndex && this.pageScroll(t, 1)
  },
  eliteCriclePageScroll: function(t) {
    1 == this.data.tabIndex && this.pageScroll(t.detail, 2)
  },
  pageScroll: function(t) {
    var a, e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
      n = (null == t || null === (a = t.detail) || void 0 === a ? void 0 : a.scrollTop) || 0,
      o = n / 50;
    if (o = o < 0 ? 0 : o > 1 ? 1 : o, this.data.tabOpacity != o) {
      var i = {
        box: "background: rgba(255, 255, 255, ".concat(o, ");"),
        ul: "background: rgba(220, 220, 220, ".concat(.5 * (1 - o), ");"),
        li: "background: rgba(255, 255, 255, ".concat(1 - o, ");")
      };
      if (2 == e) {
        var c = parseInt(204 * o) + 51;
        i = {
          box: "",
          ul: "background: rgba(255, 255, 255, ".concat(.1 * (1 - o), ");"),
          li: "background: rgba(255, 255, 255, ".concat(1 - o, "); color: rgb(").concat(c, ", ").concat(c, ", ").concat(c, ");")
        }
      }
      this.setData({
        tabOpacity: o,
        tabBgs: i
      }), console.log(e, n)
    }
  },
  getMenuBtnObj: function() {
    var a = null,
      e = this.data,
      n = e.menuBtnObj,
      o = e.tabHeights;
    try {
      !(a = wx.getMenuButtonBoundingClientRect()) || !a.bottom || JSON.stringify(a) == JSON.stringify(n || "") && o.length || (o = [a.bottom + "px", "104rpx"], this.setData({
        menuBtnObj: a,
        tabHeights: o
      }), t.commonVm.setStorage({
        menuBtnObj: a
      }))
    } catch (a) {}
    if (!a) {
      var i = this.data.menuBtnObj ? "1" : "0";
      t.commonVm.ubtEvent("微信同程入口-小程序", "首页错误上报埋点", "getMenuBtnObj", i)
    }
  },
  clickTab: function(a) {
    var e = a.currentTarget.dataset.index,
      n = this.data,
      o = n.tabIndex,
      i = n.tabInitHash;
    if (e !== o) {
      wx.pageScrollTo({
        scrollTop: 0,
        duration: 0
      }), i[e] = 1, this.setData({
        tabIndex: e,
        tabInitHash: i,
        tabOpacity: 0,
        tabBgs: {
          box: "",
          ul: "",
          li: ""
        }
      }), t.commonVm.ubtEvent("福利中心", "点击", "顶部tab", "^".concat(this.data.tabList[e].title, "^"))
    }
  },
  memberUpFreqInitResult: function(t) {
    t.detail && !t.detail.isInit && this.setData({
      showMemberUpFreq: !1
    })
  },
  onShareAppMessage: function(t) {
    var a = this.data.tabIndex;
    if (!t || "button" != t.from) return {
      title: "悄悄@你，优惠买票的秘诀都在这了，每天还能领里程积分哦~",
      path: "/page/home/mall/mall?formShare=1&tabIndex=".concat(a)
    };
    if (1 == a && this.data.eliteCrileCompinent) {
      var e = this.selectComponent("#eliteCrileIndex");
      if (e) return e.onShareAppMessage(t)
    } else if (1 == a) {
      var n = this.selectComponent("#memberComp");
      if (n) return n.onShareAppMessage(t)
    } else if (2 == a) {
      var o = this.selectComponent("#msindexComp");
      if (o) return o.handleShare(t)
    }
  },
  onReachBottom: function(t) {
    if (1 == this.data.tabIndex) {
      var a = this.selectComponent("#memberComp");
      a && a.onReachBottom(t)
    }
  },
  onShareTimeline: function() {
    var t = this.data.tabIndex;
    return {
      title: "悄悄@你，优惠买票的秘诀都在这了，每天还能领里程积分哦~",
      query: "formShare=1&tabIndex=".concat(t)
    }
  },
  getUrl: function() {
    var t = "/page/home/mallassist/mallhome/mall",
      a = Object.assign({
        wxrefid: 912406790,
        showTabbar: 1
      }, this.options || {});
    return t += "?".concat(wx.tcUtil.JsonToQuery(a))
  },
  onShow: function() {
    this.getMenuBtnObj(), this.checkLoad(), this.checkLoad1(), this.checkLoad2(), this.checkLoad3()
  },
  loadOk: !1,
  checkLoad: function() {
    var a = this;
    if (!this.loadOk) {
      var e = Date.now(),
        n = "/page/home/mallstore/util/util.js",
        o = this.getUrl();
      wx.tcfw.requireAsync({
        path: n
      }).then((function(o) {
        console.log("checkLoad then", o), a.loadOk = !0, t.commonVm.ubtEvent("", "tabbar_checkLoad", "then", {
          path: n,
          time: Date.now() - e
        })
      })).catch((function(a) {
        console.log("checkLoad catch", a), wx.reLaunch({
          url: o
        }), t.commonVm.ubtEvent("", "tabbar_checkLoad", "catch", {
          path: n,
          time: Date.now() - e
        })
      }))
    }
  },
  loadOk1: !1,
  checkLoad1: function() {
    var a = this;
    if (!this.loadOk1) {
      var e = Date.now(),
        n = "/page/activetemplate/util/commonUtils.js";
      wx.tcfw.requireAsync({
        path: n
      }).then((function(o) {
        a.loadOk1 = !0, t.commonVm.ubtEvent("", "tabbar_checkLoad", "then", {
          path: n,
          time: Date.now() - e
        })
      })).catch((function(a) {
        t.commonVm.ubtEvent("", "tabbar_checkLoad", "catch", {
          path: n,
          time: Date.now() - e
        })
      }))
    }
  },
  loadOk2: !1,
  checkLoad2: function() {
    var a = this;
    if (!this.loadOk2) {
      var e = Date.now(),
        n = "/page/AC/sign/signutil.js";
      wx.tcfw.requireAsync({
        path: n
      }).then((function(o) {
        a.loadOk2 = !0, t.commonVm.ubtEvent("", "tabbar_checkLoad", "then", {
          path: n,
          time: Date.now() - e
        })
      })).catch((function(a) {
        t.commonVm.ubtEvent("", "tabbar_checkLoad", "catch", {
          path: n,
          time: Date.now() - e
        })
      }))
    }
  },
  loadOk3: !1,
  checkLoad3: function() {
    var a = this;
    if (!this.loadOk3) {
      var e = Date.now(),
        n = "/page/home/subPackages/mall/pages/index/util.js";
      wx.tcfw.requireAsync({
        path: n
      }).then((function(o) {
        a.loadOk3 = !0, t.commonVm.ubtEvent("", "tabbar_checkLoad", "then", {
          path: n,
          time: Date.now() - e
        })
      })).catch((function(a) {
        t.commonVm.ubtEvent("", "tabbar_checkLoad", "catch", {
          path: n,
          time: Date.now() - e
        })
      }))
    }
  }
});