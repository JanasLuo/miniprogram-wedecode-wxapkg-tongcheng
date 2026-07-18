var t = getApp(),
  e = require("../../util/memberUtil.js"),
  a = require("../../util/memberUtil.js").replaceOrAddRefid,
  i = "https://file.40017.cn/img140017cnproduct/touch/pushcode/memberpromax/elitecircle/home/",
  o = [{
    id: "seciton0"
  }, {
    id: "seciton1",
    title: "".concat(i, "guid_cs_1.png"),
    padding: 48,
    needAnimate: !1,
    btn: "".concat(i, "guid_cs_2.png")
  }, {
    id: "seciton2",
    title: "https://pic5.40017.cn/i/ori/1FgIqhrTi1y.png",
    padding: 70,
    btn: "".concat(i, "guid_f_2.png")
  }],
  n = "";
Component({
  properties: {
    tabIndex: {
      type: String,
      value: ""
    },
    fromFlag: {
      type: String,
      value: ""
    },
    tabHeights: {
      type: Array,
      value: []
    },
    showTabbar: {
      type: String,
      value: ""
    },
    wxrefid: {
      type: String,
      value: ""
    }
  },
  data: {
    home: {},
    hotActivity: [],
    privilege: [],
    friends: "",
    benefitList: [],
    isShowMask: !1,
    shareData: "",
    isShowFriends: !1,
    activityCode: "",
    nickName: "",
    avatarUrl: "",
    invitedHeight: "",
    friendsHeight: 500,
    scrollTop: 0,
    toView: "",
    isEliteTask: !1,
    magrinTop: [],
    isload: !0,
    step: 1,
    isShowGuide: !1,
    ableScroll: !0,
    onError: !1,
    introduce: "",
    isScrolling: !1,
    scrollTimer: null,
    isStyleV2: !1
  },
  lifetimes: {
    attached: function() {
      "2" == this.data.fromFlag ? this.setData({
        isStyleV2: !0
      }) : this.setData({
        isStyleV2: !1
      });
      var a = this,
        i = t.globalData || {},
        o = i.totalNavHeightNew,
        s = void 0 === o ? 0 : o,
        c = (i.hideNavBar, i.userInfo),
        r = getCurrentPages();
      wx.getUserInfo({
        success: function(t) {
          a.setData({
            nickName: t.userInfo.nickName,
            avatarUrl: t.userInfo.avatarUrl
          })
        }
      }), this.setData({
        totalNavHeightNew: s,
        userInfo: c,
        firstPage: r && 1 == r.length
      }), this.getAuthInfo(), this.getEilteIndex(), this.getActivities(), wx.setNavigationBarColor({
        frontColor: "#ffffff",
        backgroundColor: "#ff0000",
        animation: {
          duration: 400,
          timingFunc: "easeIn"
        }
      }), n = this.properties.wxrefid, setTimeout((function() {
        e.ev("黑卡页面^页面加载", "^".concat(n, "^"), "访问")
      }), 1e3)
    }
  },
  pageLifetimes: {
    show: function() {
      this.getAuthInfo(), this.getEilteIndex()
    },
    hide: function() {},
    resize: function(t) {}
  },
  observers: {
    tabIndex: function(t, e) {
      1 != t || this.data.isload || (this.setData({
        scrollTop: 0
      }), this.getAuthInfo(), this.getEilteIndex())
    }
  },
  methods: {
    getEilteIndex: function() {
      var t = this,
        a = this;
      e.ajax({
        url: "elitetask/home",
        method: "post"
      }).then((function(i) {
        var o = i.data || {};
        200 == o.code && o.data ? (t.setData({
          home: o.data,
          isload: !1,
          ableScroll: !o.data.newerGuide,
          onError: !1
        }), t.getActivityinfo(o.data.shareActivityCode), setTimeout((function() {
          o.data.newerGuide && a.newGuide()
        }), 1500), e.ev("黑卡页面^黑卡会员状态", "^".concat(o.data.eliteState, "^").concat(n, "^"), "访问")) : a.setData({
          isload: !1,
          onError: !0
        })
      })).catch((function(t) {
        a.setData({
          isload: !1,
          onError: !0
        })
      }))
    },
    getAuthInfo: function() {
      var t = this;
      e.ajax({
        url: "starvip/getAuthInfo",
        method: "get"
      }).then((function(e) {
        var a = e.data || {};
        200 == a.code && a.data && t.setData({
          popContent: a.data
        })
      })).catch((function(t) {}))
    },
    getActivityinfo: function(t) {
      var a = this;
      e.ajax({
        url: "fissionactivity/getActivityinfo",
        method: "post",
        data: {
          activityCode: t,
          nickName: this.data.nickName || "同程旅行用户",
          avatarUrl: this.data.avatarUrl || "https://pic5.40017.cn/i/ori/1B8Lhmgex7W.png"
        }
      }).then((function(i) {
        var o = i.data || {};
        200 == o.code && o.data && (o.data.gradeRelations && o.data.gradeRelations.forEach((function(t, e) {
          t.tips = t.tips.split("#").filter(Boolean) || []
        })), a.setData({
          friends: o.data,
          activityCode: t
        }), 99 == o.data.status && e.ev("黑卡页面^邀请直升按钮", "^".concat(n, "^"), "显示"), a.data.home.eliteCircle && t && a.getbenefits(t))
      })).catch((function(t) {}))
    },
    getbenefits: function(t) {
      var a = this;
      e.ajax({
        url: "elitetask/benefitList",
        method: "post",
        data: {
          activityCode: t
        }
      }).then((function(t) {
        var e = t.data || {};
        200 == e.code && e.data && a.setData({
          benefitList: e.data
        })
      })).catch((function(t) {}))
    },
    getActivities: function() {
      var t = this;
      e.QSAjax({
        url: "moduleconfig/config",
        method: "post",
        data: {
          pageId: "226d1598cce24bcb991bb16c672907fd"
        }
      }, 1).then((function(a) {
        var i = a.data || {};
        0 == i.code && i.data && i.data.moduleList && i.data.moduleList.forEach((function(a, i) {
          "hotActivity" == a.ide ? (t.setData({
            hotActivity: a.list
          }), a.list && a.list.forEach((function(t, a) {
            e.ev("黑卡页面^热门活动广告", "^名称：".concat(t.name, "^").concat(n, "^"), "显示")
          }))) : "privilege" == a.ide ? (t.setData({
            privilege: a.list
          }), a.list && a.list.forEach((function(t, a) {
            e.ev("黑卡页面^黑卡权益广告", "^名称：".concat(t.name, "^").concat(n, "^"), "显示")
          }))) : "introduce" == a.ide && (t.setData({
            introduce: a.list
          }), a.list && a.list.forEach((function(t, a) {
            e.ev("黑卡页面^玩法介绍广告", "^名称：".concat(t.name, "^").concat(n, "^"), "显示")
          })))
        }))
      }))
    },
    inivteMore: function(t) {
      var a = t.currentTarget.dataset;
      this.setData({
        isShowMask: !0,
        shareData: a.item
      }), e.ev("黑卡页面^邀请按钮", "^".concat(n, "^"), "点击")
    },
    refresh: function(t) {
      wx.hideLoading(), this.getAuthInfo(), this.getEilteIndex()
    },
    refreshEvent: function(t) {},
    onScroll: function(t) {
      var e = this;
      this.data.isStyleV2 && this.triggerEvent("onScroll", t), this.data.scrollTimer && clearTimeout(this.data.scrollTimer), this.setData({
        isScrolling: !0
      }), this.data.scrollTimer = setTimeout((function() {
        e.setData({
          isScrolling: !1
        })
      }), 500)
    },
    refreshTask: function(t) {
      var e = t.detail.isShowList;
      this.setData({
        isShowTaskList: e
      }), this.setData({
        isload: !1
      })
    },
    nextClick: function(t) {
      var a = t.currentTarget.dataset.type;
      2 == a ? (this.setData({
        isShowGuide: !1,
        scrollTop: 0
      }), this.getEilteIndex()) : this.setData({
        step: a + 1,
        scrollTop: o[0].style.bottom / 2,
        "staticInfo[1].style.bottom": this.data.staticInfo[1].style.bottom - o[0].style.bottom / 2
      }), e.ev("黑卡页面^会员等级^新手引导2步骤", "^".concat(n, "^"), "点击")
    },
    closeMask: function() {
      this.setData({
        isShowMask: !1
      })
    },
    jumpUrl: function(t) {
      var i = t.currentTarget.dataset,
        o = i.item,
        s = i.type;
      if (this.data.home.eliteCircle) switch (+s) {
        case 1:
          e.jumpToUrl(o.mileageUrl), e.ev("黑卡页面^黑卡里程入口", "^".concat(n, "^"), "点击");
          break;
        case 2:
          e.jumpToUrl(a(o.gradeScoreUrl, n)), e.ev("黑卡页面^黑卡等级分入口", "^".concat(n, "^"), "点击");
          break;
        case 3:
          e.jumpToUrl(a(o.threeAuthUrl, n)), e.ev("黑卡页面^黑卡实名入口", "^".concat(n, "^"), "点击");
          break;
        case 4:
          e.jumpToUrl(a(o.welfareListUrl, n)), e.ev("黑卡页面^黑卡权益列表", "^".concat(n, "^"), "点击");
          break;
        case 5:
          e.jumpToUrl(a(o.detailUrl, n)), e.ev("黑卡页面^黑卡4个权益", "^名称：".concat(o.title, "^").concat(n, "^"), "点击");
          break;
        case 6:
          e.jumpToUrl(o.activityRuleUrl), e.ev("黑卡页面^规则说明", "^".concat(n, "^"), "点击");
          break;
        case 7:
          e.jumpToUrl(o.jumpUrl), e.ev("黑卡页面^热门活动广告^按钮", "^名称：".concat(o.name, "^").concat(n, "^"), "点击");
          break;
        case 8:
          e.jumpToUrl(a(o.jumpUrl, n)), e.ev("黑卡页面^黑卡权益广告^按钮", "^名称：".concat(o.name, "^").concat(n, "^"), "点击");
          break;
        case 9:
          e.jumpToUrl(o.relegationUrl), e.ev("黑卡页面^黑卡保级入口", "^".concat(n, "^"), "点击");
          break;
        case 10:
          e.jumpToUrl(o.jumpUrl), e.ev("黑卡页面^玩法介绍广告^按钮", "^名称：".concat(o.name, "^").concat(n, "^"), "点击");
          break;
        case 11:
          e.jumpToUrl(o.url), e.ev("黑卡页面^问卷调查^", "^".concat(n, "^"), "点击");
          break;
        case 12:
          e.jumpToUrl(o)
      } else e.showToast("您还不是黑卡会员哦~ ")
    },
    unlock: function() {
      e.showToast("您还不是黑卡会员哦~ ")
    },
    newGuide: function() {
      var t = this,
        a = t.createSelectorQuery();
      a.select(".elite-header").boundingClientRect(), a.select(".elite-task").boundingClientRect(), a.select(".elite-invite-friends").boundingClientRect(), a.exec((function(a) {
        a && 3 == a.length && (a.forEach((function(t, e) {
          o[e].style = t, o[1].needAnimate = !0, (1 == e || 2 == e) && (o[e].style.height = t.height)
        })), t.setData({
          staticInfo: o,
          isShowGuide: !0,
          ableScroll: !0
        }), e.ev("黑卡页面^会员等级^新手引导2步骤", "^".concat(n, "^"), "显示"))
      }))
    },
    isAddBind: function(t) {
      this.setData({
        isAdded: t.detail
      })
    },
    onShareAppMessage: function(t) {
      var e = t.target && t.target.dataset && t.target.dataset.type,
        a = (new Date).getTime(),
        i = t.target && t.target.dataset && t.target.dataset.item,
        o = t.target && t.target.dataset && t.target.dataset.shareinfo,
        n = i && i.activityPageUrl;
      return o || ("button" == t.from && 1 == e ? (n = 0 == i.shareType ? "".concat(n, "&random=").concat(a, "&refid=").concat(this.data.wxrefid) : "".concat(n, "&refid=").concat(this.data.wxrefid), {
        title: "你的好友邀你升级为".concat(i.gradeName),
        imageUrl: i.wxShareImageUrl,
        path: "/page/home/webview/webview?needwrap=1&hideShare=1&src=" + encodeURIComponent(n)
      }) : {
        title: "黑卡会员甄享",
        query: "showTabbar=1&wxrefid=1937365787"
      })
    }
  }
});