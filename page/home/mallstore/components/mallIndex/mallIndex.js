require("../../../../../@babel/runtime/helpers/Arrayincludes");
require("../../../../home/index/store/index.js");
var t = getApp(),
  e = require("../../util/util.js"),
  i = require("../../../../../util/userInfo.js"),
  a = null,
  n = require("../../../../../page/components/subscription/subscriptionCom.js"),
  o = ["3ge4WzVZBkuhn303KFI_lL_nbxr1qZYM9Kg9mZwHkrM", "NbGeVxPfy_dKEr2KbKI3Qv1DFKO8TqBc033bBm9uATY", "vQMh73fXOyb4EWk5QnvUjqDhOLZK18sWA9lUNzD0KZs"],
  c = [],
  s = !0;
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    acceptLicense: !0,
    wxrefid: "",
    showTabbar: "",
    needBack: "",
    delta: {
      type: Number,
      value: 1
    },
    tabHeights: {
      type: Array,
      value: []
    },
    menuBtnObj: {
      type: Object,
      value: {}
    },
    tabIndex: {
      type: Number,
      observer: function(t, e) {
        var i = this;
        0 == t ? (this.setData({
          objStyle: "opacity:0",
          TopNum: 0
        }, (function() {
          i.setData({
            pageHidden: !1,
            TopNum: 0
          })
        })), !this.data.fallProduct && this.data.Loading && this.init(), this.getUserinfo()) : this.setData({
          objStyle: "opacity:0",
          pageHidden: !0
        })
      }
    },
    isCombine: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    info: {},
    priceOrder: "",
    remnondActivity: "",
    fallProduct: "",
    mileages: {},
    onError: !1,
    isFixed: !1,
    dotIndex: 0,
    currentIndex: 0,
    fixedBar: !1,
    fixedTopBar: !1,
    activeIndex: 0,
    Loading: !1,
    RewardIndex: 0,
    rewardList: [],
    isLoaded: !1,
    topList: [],
    navScrollLeft: 0,
    isShowSetting: !1,
    objStyle: "transform: translate(0, -100%);"
  },
  lifetimes: {
    attached: function() {
      var t = this,
        i = getCurrentPages();
      this.setData({
        firstPage: i && 1 == i.length
      }), this.getSystemRectInfo(), this.webpSwich(), this.init(), e.evHome("^微信^", "^".concat(this.data.wxrefid, "^"), "访问"), e.pageHome(), this.checkSubscriptionStatus(), this.properties.isCombine && wx.nextTick((function() {
        var e = wx.createSelectorQuery().in(t);
        e.select(".combine-bar").boundingClientRect(), e.select(".combine-secbar").boundingClientRect(), e.exec((function(e) {
          e && 2 == e.length && t.setData({
            isCombineTop: e[0].height + e[1].height
          })
        }))
      }))
    }
  },
  pageLifetimes: {
    show: function() {
      this.init(), this.setData({
        RewardIndex: 0
      }), this.checkSubscriptionStatus()
    },
    hide: function() {},
    resize: function(t) {}
  },
  methods: {
    init: function() {
      var t = this;
      e.intPostUnifi({
        servicename: "decorationApi/index/info",
        param: {
          versionNo: 3
        },
        success: function(i) {
          if (200 == i.code && i.data) {
            var a, n, o = i.data.indexRewardList && i.data.indexRewardList.rewardItemList,
              c = [];
            i.data.moduleList && i.data.moduleList.forEach((function(t, i) {
              1 == t.moduleType ? a = t : 6 == t.moduleType || 4 == t.moduleType ? n = t : t.itemList && t.itemList.length > 0 && c.push(t), e.evHome("^微信^", "^".concat(t.title, "^"), "访问")
            })), i.data.noticeList && i.data.noticeList.forEach((function(t) {
              t.title = '<div style="width:300px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;">'.concat(t.title, "<b></b></div>")
            }));
            var s = [];
            if (o && o.length > 0)
              for (var r = 0; r < o.length; r += 4) s.push(o.slice(r, r + 4));
            t.setData({
              info: i.data,
              priceOrder: a,
              remnondActivity: n,
              indexRewardList: i.data.indexRewardList,
              rewardList: o,
              groupedRewardList: s,
              fallProduct: c
            }), t.data.isLoaded && t.data.topList && c && c.forEach((function(e, i) {
              e.top = t.data.topList[i]
            })), t.data.isLoaded || setTimeout((function() {
              var e = [];
              t.createSelectorQuery().select(".fixbar").boundingClientRect().exec((function(i) {
                var a, n = (null === (a = i[0]) || void 0 === a ? void 0 : a.height) || 40;
                c && c.forEach((function(i, a) {
                  var o = t.createSelectorQuery();
                  o.selectAll(".recmond-card").boundingClientRect(), o.selectViewport().scrollOffset(), o.exec((function(o) {
                    if (o[0].length == c.length) {
                      var s = t.data.isCombineTop ? t.data.isCombineTop : t.data.totalTopHeight;
                      i.top = o[0][a].top - s - n, e.push(i.top), t.setData({
                        fallProduct: c,
                        topList: e,
                        isLoaded: !0
                      }, (function() {
                        t.setObserver()
                      }))
                    }
                  }))
                }))
              }))
            }), 400)
          }
        },
        complete: function(e) {
          t.setData({
            Loading: !0
          })
        },
        fail: function(e) {
          t.setData({
            onError: !0
          })
        }
      })
    },
    webpSwich: function() {
      var t = this;
      wx.request({
        url: "https://wx.17u.cn/wcrewardshopapiv2/config/getConfig",
        data: {
          configKey: "mall_webp_switch",
          needCache: !1
        },
        method: "GET",
        success: function(e) {
          if (e.data.success) {
            var i = JSON.parse(e.data.data);
            i && i.open && t.setData({
              webpSwich: i.open
            })
          }
        }
      })
    },
    scrollView: function(t) {
      var e, i = this,
        a = t.detail.scrollTop,
        n = a > 64;
      this.fixedTop(a), e = a <= 100 ? a / 50 : 1, i.setData({
        opactiy: e,
        style: "background: rgba(255, 255, 255, ".concat(e, ");display:block")
      }), this.triggerEvent("pageScroll", t.detail), n !== i.data.fixedBar && i.setData({
        fixedBar: n
      })
    },
    fixedTop: wx.tcUtil.throttle((function(t) {
      var e = this,
        i = this,
        a = t + 64,
        n = t + 64 > (this.data.fallProduct[0] && this.data.fallProduct[0].top);
      if (0 != this.data.topList.length && (this.data.topList.some((function(t, i) {
          if (t <= a) {
            var n = i + 1;
            if (e.data.topList[n] && e.data.topList[n] > a) return e.setData({
              TabIndex: i,
              milageView: i - 2 < 0 ? 0 : i - 2
            }), !0;
            n + 1 > e.data.topList.length && e.setData({
              TabIndex: e.data.topList.length - 1
            })
          }
        })), n !== i.data.fixedTopBar))
        if (i.setData({
            fixedTopBar: n
          }), this.data.fixedTopBar) {
          var o = this.data.isCombineTop ? this.data.isCombineTop : this.data.totalTopHeight;
          i.setData({
            objStyle: "transform: translate(0, ".concat(o - 2, "px);opacity:1;display:block")
          })
        } else i.setData({
          objStyle: "transform: translate(0, -100%);opacity:0;display:none"
        })
    }), 80),
    IntoView: function(t) {
      var i = t.currentTarget.dataset.item,
        a = t.currentTarget.dataset.items,
        n = t.currentTarget.dataset.current,
        o = this.data.fallProduct.length;
      if (0 !== o) {
        var c = n - 2;
        c < 0 && (c = 0), c > o - 2 && (c = o - 2);
        var s = this.data.fallProduct.find((function(t) {
          return t.moduleId === i
        }));
        s && s.top ? this.setData({
          scrollIntoView: "",
          TopNum: s.top,
          milageView: c,
          TabIndex: n
        }) : this.setData({
          scrollIntoView: "scoll_" + i,
          milageView: c,
          TabIndex: n
        }), e.evHome("^微信^导航^", "^".concat(this.data.wxrefid, "^").concat(a.title, "^"), "点击")
      }
    },
    getUserinfo: function() {
      var t = this;
      e.intGetUnifi({
        servicename: "userApi/mileages/remain",
        success: function(e) {
          var i;
          e && 200 == e.code && t.setData({
            "info.remainBalance": null === (i = e.data) || void 0 === i ? void 0 : i.remainMileageTitle
          })
        }
      })
    },
    jumpUrl: function(t) {
      var i = t.currentTarget.dataset,
        a = i.item,
        n = i.modules;
      switch (+i.type) {
        case 1:
          if (!s) return;
          s = !1, setTimeout((function() {
            s = !0
          }), 500), this.openSubscribeMsg(a.mileageLink), e.evHome("^微信^里程余额^", "^".concat(this.data.wxrefid, "^").concat(this.data.info.remainBalance, "^"), "点击");
          break;
        case 2:
          break;
        case 3:
          e.jumpToUrl(a.link), e.evHome("^微信^头部订单位置^", "^".concat(this.data.wxrefid, "^").concat(a.title, "^"), "点击");
          break;
        case 4:
          e.jumpToUrl(a.redirectUrl), e.evHome("^微信^商城公告^", "^".concat(this.data.wxrefid, "^").concat(a.noticeId, "^"), "点击");
          break;
        case 5:
          e.jumpToUrl(a.levelDetailUrl, this.data.wxrefid), e.evHome("^微信^达标活动奖品^", "^".concat(this.data.wxrefid, "^").concat(this.data.rewardList.projectTitle, "^"), "点击");
          break;
        case 6:
          e.jumpToUrl(a.redirectUrl), e.evHome("^微信^推荐活动^", "^".concat(this.data.wxrefid, "^").concat(a.sort, "^").concat(a.title, "^"), "点击");
          break;
        case 7:
          2 == a.itemType ? e.jumpToUrl(a.redirectUrl) : e.jumpToUrl("/page/home/mallshop/detail/detail?skuId=".concat(a.skuId, "&wxrefid=").concat(this.data.wxrefid, "&searchKey=").concat(n.searchKey, "&channelCode=ShopWX.").concat(n.searchKey).concat(a.priceTagId ? "&priceTagId=".concat(a.priceTagId) : "")), e.evHome("^微信^运营模块^", "^".concat(this.data.wxrefid, "^").concat(n.title, "^").concat(a.title, "^"), "点击");
          break;
        case 8:
          e.evHome("^微信^达标活动奖品按钮^", "^".concat(this.data.wxrefid, "^").concat(a.skuId, "^").concat(this.data.rewardList.projectTitle, "^"), "点击");
          break;
        case 9:
          e.evHome("^微信^模块更多^", "^".concat(this.data.wxrefid, "^").concat(a.title, "^"), "点击"), e.jumpToUrl(a.rightUrl)
      }
    },
    goMilegelink: function(t) {
      var i = t.currentTarget.dataset.item;
      i && e.jumpToUrl(i.mileageLink)
    },
    goSearch: function(t) {
      var i = t.currentTarget.dataset.item;
      e.jumpToUrl(i.searchLink), e.evHome("^微信^搜索框^", "^".concat(this.data.wxrefid, "^"), "点击")
    },
    jumpReward: function(t) {
      var i = t.currentTarget.dataset,
        a = i.item,
        n = i.url,
        o = i.type;
      if (1 == o) {
        var c = a && a.levelDetailUrl;
        c && e.jumpToUrl(c)
      } else if (2 == o) {
        var s = a && a.skuId;
        if (n && s) {
          var r = "".concat(n).concat(n.includes("?") ? "&" : "?", "skuId=").concat(s);
          e.jumpToUrl(r)
        }
      }
    },
    getSystemRectInfo: function() {
      var e = 16,
        i = 568,
        a = "",
        n = t.globalData || {},
        o = n.totalNavHeightNew,
        c = void 0 === o ? 0 : o,
        s = n.hideNavBar,
        r = void 0 !== s && s;
      if (wx && "function" == typeof wx.getMenuButtonBoundingClientRect) {
        var l = wx.getMenuButtonBoundingClientRect();
        e = l && l.height ? l.height : e
      }
      wx.getSystemInfo({
        success: function(t) {
          i = t.windowHeight, a = t.windowWidth
        }
      }), this.setData({
        menuHeight: e,
        totalTopHeight: c,
        windowHeight: i,
        windowWidth: a,
        hideNavBar: r,
        iphoneX: wx.tcValidate.isIPhoneX()
      })
    },
    onShareAppMessage: function() {
      return {
        title: "同程旅行-里程商城",
        path: wx.tcCommon.getCurrentPageUrlWithArgs()
      }
    },
    onShareTimeline: function() {
      return {
        title: "同程旅行-里程商城",
        query: "showTabbar=1&wxrefid=1937365787"
      }
    },
    backpage: function() {
      wx.switchTab({
        url: "/page/home/index/index"
      })
    },
    back: function() {
      var t = this.data;
      t.delta && wx.navigateBack({
        delta: t.delta
      }), this.triggerEvent("back", {
        delta: t.delta
      }, {})
    },
    setObserver: function() {
      var t = this;
      a && (a.disconnect(), a = null), (a = this.createIntersectionObserver()).relativeToViewport({
        top: 10
      }).observe(".orginalLine", (function(e) {
        e.intersectionRatio > 0 && t.setData({
          opactiy: 0,
          style: "background: rgba(255, 255, 255, 0);"
        })
      }))
    },
    openSubscribeMsg: function(t) {
      var i = this;
      wx.getSetting({
        withSubscriptions: !0,
        success: function(a) {
          var s = a.subscriptionsSetting,
            r = s.mainSwitch,
            l = s.itemSettings,
            d = void 0 === l ? {} : l;
          r ? (c = [], o.forEach((function(t) {
            d[t] || c.push(t)
          })), 0 === c.length && o.forEach((function(t) {
            "accept" !== d[t] && c.push(t)
          })), 0 === c.length && (console.log("所有模板都已接受订阅"), i.setData({
            isShowSetting: !1
          })), c = c.slice(0, 3), n.Subscription(o, "public", "一次性", "按钮").then((function(a) {
            var n = [];
            o.forEach((function(t) {
              "accept" === a[t] && n.push(t)
            })), n.length > 0 && i.saveSubscribe(n), t && e.jumpToUrl(t), e.evHome("^里程—订阅消息授权^", "^".concat(i.data.wxrefid, "^成功^一次性^").concat(n, "^"), "点击")
          })).catch((function(a) {
            console.log("订阅失败", a), i.setData({
              isShowSetting: !1
            }), t && e.jumpToUrl(t), e.evHome("^里程—订阅消息授权^", "^".concat(i.data.wxrefid, "^失败^一次性^").concat(c, "^"), "点击")
          }))) : wx.showModal({
            title: "开启订阅",
            content: "请先在小程序-设置-订阅消息中打开接受通知",
            complete: function(i) {
              i.cancel && t && e.jumpToUrl(t), i.confirm && wx.openSetting()
            }
          })
        },
        fail: function() {
          console.log("获取订阅设置失败"), t && e.jumpToUrl(t), e.evHome("^里程—订阅消息授权^", "^".concat(i.data.wxrefid, "^失败^一次性^").concat(c, "^"), "点击")
        }
      })
    },
    setCacheWithExpire: function(t, e) {
      var i = {
        data: e,
        timestamp: Date.now()
      };
      wx.setStorageSync(t, i)
    },
    getCacheWithExpire: function(t) {
      var e = wx.getStorageSync(t);
      if (!e) return null;
      var i = new Date(e.timestamp),
        a = new Date;
      return i.getFullYear() === a.getFullYear() && i.getMonth() === a.getMonth() && i.getDate() === a.getDate() ? e.data : (wx.removeStorageSync(t), null)
    },
    checkSubscriptionStatus: function() {
      var t = this;
      t.getCacheWithExpire("mall_mileage_subscribe_closed") || wx.getSetting({
        withSubscriptions: !0,
        success: function(e) {
          if (!e.subscriptionsSetting) return console.log("用户暂未设置订阅消息权限"), void t.setData({
            isShowSetting: !0
          });
          var i = e.subscriptionsSetting,
            a = i.mainSwitch,
            n = i.itemSettings,
            c = void 0 === n ? {} : n;
          if (a) {
            var s = !1,
              r = 0;
            o.forEach((function(t) {
              "reject" == c[t] && (s = !0, r++)
            })), console.log("拒绝内容", r), 0 == r && t.setData({
              isShowSetting: !1
            }), s && t.setData({
              isShowSetting: !0
            })
          } else t.setData({
            isShowSetting: !0
          })
        },
        fail: function() {
          console.log("获取订阅设置失败")
        }
      })
    },
    openSetting: function() {
      var t = this;
      wx.getSetting({
        withSubscriptions: !0,
        success: function(e) {
          if (!e.subscriptionsSetting) return console.log("用户暂未设置订阅消息权限"), void t.setData({
            isShowSetting: !0
          });
          var i = e.subscriptionsSetting.itemSettings,
            a = void 0 === i ? {} : i,
            n = !1;
          o.forEach((function(t) {
            var e = a[t];
            "accept" != e && "acceptWithForcePush" != e && (n = !0)
          })), n && wx.showModal({
            title: "开启订阅",
            content: "请先在小程序-设置-订阅消息中打开接受通知",
            complete: function(t) {
              t.cancel, t.confirm && wx.openSetting()
            }
          })
        },
        fail: function() {
          console.log("获取订阅设置失败")
        }
      })
    },
    saveSubscribe: function(t) {
      i.getUnionid((function(e, i, a, n) {
        wx.request({
          url: "https://wx.17u.cn/mallactivity/subscribe/save",
          data: {
            tplIds: t
          },
          header: {
            "TC-MALL-DEPT-CODE": "iH3PGf9ZucSMMEYi4keylA==",
            "TC-MALL-USER-TOKEN": n,
            "TC-MALL-PLATFORM-CODE": "WX_MP",
            "TC-MALL-CLIENT": "API_CLIENT",
            "TC-MALL-OS-TYPE": "IOS"
          },
          method: "POST",
          success: function(t) {}
        })
      }))
    },
    closeSub: function() {
      this.setData({
        isShowSetting: !1
      }), this.setCacheWithExpire("mall_mileage_subscribe_closed", 1)
    }
  }
});