var t = getApp(),
  e = require("../../util/util.js"),
  a = require("../../util/memberUtil.js");
Component({
  properties: {
    wxrefid: {
      type: String,
      value: ""
    },
    fromType: {
      type: Number,
      value: 1
    }
  },
  data: {
    currentLevel: 1,
    maxLevel: 6,
    scrollLeft: 0,
    isScrolling: !1,
    levels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    rewards: {},
    banners: "",
    isShowRule: !1,
    isAllFinish: !1
  },
  methods: {
    getCategory: function() {
      return 2 === this.data.fromType ? "下单省钱频道页" : "下单省钱"
    },
    getReward: function() {
      var t = this;
      e.intPostUnifi({
        servicename: "decorationApi/externalIndex/reward",
        param: {
          channelCode: "",
          refid: t.data.wxrefid
        },
        success: function(e) {
          if (200 == e.code && e.data) {
            var a, i, r, n = !0;
            e.data.levelSkus && e.data.levelSkus.forEach((function(t, e) {
              t.selected && (r = e), 0 == t.status && (n = !1)
            })), t.setData({
              rewards: e.data,
              currentLevel: r + 1,
              maxLevel: (null === (a = e.data) || void 0 === a || null === (i = a.levelSkus) || void 0 === i ? void 0 : i.length) || 9,
              isAllTasksCompleted: n
            })
          }
        },
        complete: function(t) {},
        fail: function(t) {}
      })
    },
    exchangeReward: function(t) {
      var a = t.currentTarget.dataset.item;
      a.status ? e.showToast(a.btnToast) : e.jumpToUrl(a.redirectUrl), e.evHome("^平台:微信_小程序^下单省钱^达标福利^", "^链接入口:去兑换^".concat(this.data.wxrefid, "^"), "点击", this.getCategory())
    },
    goOrder: function() {
      t.globalData.homeOptions = {
        tab: 0
      }, wx.switchTab({
        url: "/page/home/index/index"
      }), e.evHome("^平台:微信_小程序^下单省钱^达标福利^", "^链接入口:去下单^".concat(this.data.wxrefid, "^"), "点击", this.getCategory())
    },
    checkDetail: function() {
      e.jumpToUrl("/page/home/webview/webview?isRdUserId=1&needwrap=1&src=https%3A%2F%2Fwx.17u.cn%2Fmileagemall%2Factivity%2FmallVue3%2ForderRewards%3Frefid%3D".concat(this.data.wxrefid)), e.evHome("^平台:微信_小程序^下单省钱^达标福利^", "^链接入口:进度明细^".concat(this.data.wxrefid, "^"), "点击", this.getCategory())
    },
    getBanner: function() {
      var t = this;
      a.configAjax({
        url: "qiushiinnerapi/moduleconfig/config",
        method: "post",
        data: {
          pageId: "2501675642ee4ff8b7ff5acc1a6bdf14",
          platform: 2,
          isSDKRequest: !1
        }
      }).then((function(e) {
        var a, i = e.data || {};
        0 == i.code && i.data && (i.data && i.data.moduleList.forEach((function(t, e) {
          "banner" == t.ide && (a = t.list)
        })), t.setData({
          banners: a
        }))
      })).catch((function(t) {
        console.log(t)
      }))
    },
    jumpbanner: function(t) {
      var a = t.currentTarget.dataset.item;
      e.jumpToUrl(a.jumpUrl), e.evHome("^平台:微信_小程序^下单省钱^达标福利^", "^链接入口:banner^".concat(a.title, "^").concat(this.data.wxrefid, "^"), "点击", this.getCategory())
    },
    getWindowWidth: function() {
      try {
        var t = wx.getSystemInfoSync();
        this.setData({
          windowWidth: t.windowWidth
        })
      } catch (t) {
        console.error("获取系统信息失败:", t)
      }
    },
    onScroll: function(t) {
      this.setData({
        scrollLeft: t.detail.scrollLeft
      })
    },
    onScrollToUpper: function() {
      var t = this;
      if (!this.data.isScrolling && this.data.currentLevel > 1) {
        this.setData({
          isScrolling: !0
        });
        var e = this.data.currentLevel - 1;
        this.setData({
          currentLevel: e
        }), setTimeout((function() {
          t.setData({
            isScrolling: !1
          })
        }), 300)
      }
    },
    onScrollToLower: function() {
      var t = this;
      if (!this.data.isScrolling && this.data.currentLevel < this.data.maxLevel) {
        this.setData({
          isScrolling: !0
        });
        var e = this.data.currentLevel + 1;
        this.setData({
          currentLevel: e
        }), setTimeout((function() {
          t.setData({
            isScrolling: !1
          })
        }), 300)
      }
    },
    setLevel: function(t) {
      t >= 1 && t <= this.data.maxLevel && t !== this.data.currentLevel && this.setData({
        currentLevel: t
      })
    },
    onDotClick: function(t) {
      var e = t.currentTarget.dataset.levelNum,
        a = parseInt(e);
      a && a !== this.data.currentLevel && this.setLevel(a)
    },
    onSwiperChange: function(t) {
      var e = t.detail.current;
      this.setData({
        currentLevel: e + 1
      })
    },
    checkRule: function() {
      this.setData({
        isShowRule: !0
      })
    },
    closed: function() {
      this.setData({
        isShowRule: !1
      })
    }
  },
  lifetimes: {
    attached: function() {
      this.getWindowWidth(), this.getReward(), this.getBanner(), this.setData({
        scrollLeft: (this.data.currentLevel - 1) * this.data.windowWidth
      }), e.evHome("^平台:微信_小程序^下单省钱^达标达标福利^", "^".concat(this.data.wxrefid, "^"), "显示", this.getCategory())
    }
  }
});