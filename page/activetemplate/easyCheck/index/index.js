var t = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../requestUtil"),
  i = require("../utils"),
  o = t(require("../../../../util/common")),
  r = require("../../../../page/components/subscription/subscriptionCom.js"),
  s = "/page/activetemplate/easyCheck/index/index",
  c = getApp(),
  l = "";
Page({
  data: {
    isLoading: !0,
    initFlag: !1,
    wxScene: "",
    esecurity_opentype: "",
    wxBind: !1,
    userKey: "",
    userInfoRsp: {},
    bShowPrivateDomainEntry: !0,
    showPrivateDomain: !1,
    navbarConfig: {
      title: "易安检",
      background: "#45CC6D",
      color: "#ffffff"
    },
    privateDomainInfo: {
      code: "296fb513b699cd53b2c0c352269a1e5e",
      detail: null
    },
    bShowTravelAssistantEntry: !0,
    travelAssistantEntryList: [],
    bShowMarketingEntry: !0,
    marketingLeftEntryList: [],
    marketingRightEntryList: [],
    marketingRightSwiperList: [],
    mkSwiperCurrent: 0,
    couponListRsp: null,
    bGetNewCoupon: !1,
    showFloatAd: !1,
    floatAdEntryList: [],
    abTestResult: "Z"
  },
  floatAdTimer: null,
  needAuthInfo: null,
  onLoad: function(t) {
    var a = this;
    return n(e().mark((function n() {
      var r, u, h;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return l = t.wxrefid || t.refid || c.globalData.wxrefid || "", r = c.globalData.scene, u = t.esecurity_opentype, e.next = 5, (0, i.getAbTesting)("20260526_yianjianshouyequanyigaiban");
          case 5:
            h = e.sent, a.setData({
              wxScene: r,
              esecurity_opentype: u,
              abTestResult: h
            }), console.log("easyCheck onLoad options", l, r, u, h), a.initData(), o.default.page(s + "?" + wx.tcUtil.JsonToQuery(t), 2e3);
          case 7:
          case "end":
            return e.stop()
        }
      }), n)
    })))()
  },
  onShow: function() {
    var t = this;
    this.data.initFlag && this.refreshPageData((function() {
      if (t.data.wxBind && t.needAuthInfo) {
        var e = t.needAuthInfo;
        t.gotoProtocolPage(e, !0), t.needAuthInfo = null
      }
    }))
  },
  onHide: function() {},
  onUnload: function() {
    this.needAuthInfo = null, this.clearFloatAdTimer()
  },
  initData: function() {
    var t = this;
    return n(e().mark((function n() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, Promise.all([t.getUserInfo(), t.getConfig(), t.getSwitchConfig(), t.getCouponList()]);
          case 3:
            t.pageTrackEvent("曝光", "易安检首页", "^平台:XCX^"), t.setData({
              isLoading: !1,
              initFlag: !0
            }), t.showPopscreen(), e.next = 11;
            break;
          case 8:
            e.prev = 8, e.t0 = e.catch(0), t.setData({
              isLoading: !1,
              initFlag: !1
            });
          case 11:
          case "end":
            return e.stop()
        }
      }), n, null, [
        [0, 8]
      ])
    })))()
  },
  refreshPageData: function(t) {
    var a = this;
    return n(e().mark((function n() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            try {
              a.getUserInfo().then((function() {
                t && t()
              })), a.getConfig(), a.getCouponList()
            } catch (t) {}
          case 1:
          case "end":
            return e.stop()
        }
      }), n)
    })))()
  },
  onReload: function() {
    this.setData({
      isLoading: !0,
      initFlag: !1
    }), this.initData()
  },
  getUserInfo: function() {
    var t = this;
    return new Promise((function(e, n) {
      (0, a.fetchApi)("/platformaccessapi/airCheck/getUserInfo", {
        refId: l
      }).then((function(a) {
        console.log("fetchUserInfo res", a);
        var i = a.isSucceed,
          o = a.content;
        i && o ? (t.setData({
          userInfoRsp: o,
          wxBind: o.user && o.user.wxBind || !1,
          userKey: o.user && o.user.userKey || ""
        }), e()) : n()
      })).catch((function() {
        n()
      }))
    }))
  },
  setEntryCacheStatus: function(t) {
    t && wx.setStorageSync("easyCheck-entryTag-".concat(t.enName), 1)
  },
  handleEntryList: function(t) {
    if (!t || 0 == t.length) return [];
    var e = t.filter((function(t) {
      return t.markType > 0
    }));
    e.forEach((function(t) {
      var e = wx.getStorageSync("easyCheck-entryTag-".concat(t.enName)) || 0;
      t.cacheStatus = e
    })), (e = e.filter((function(t) {
      return 0 == t.cacheStatus
    }))).length > 0 && (e = e.sort((function(t, e) {
      return t.markSorting - e.markSorting
    })));
    var n = e.length > 0 ? e[0] : null;
    return t.map((function(t) {
      return t.enName == (null == n ? void 0 : n.enName) ? t.bShowTag = !0 : t.bShowTag = !1, t
    }))
  },
  getConfig: function() {
    var t = this,
      e = [101, 102, 103, 104, 105];
    return new Promise((function(n, i) {
      (0, a.fetchApi)("/platformaccessapi/opAdvert/getConfig", {
        classify: e.join(","),
        refId: l
      }).then((function(e) {
        console.log("fetchConfig res", e);
        var a = e.isSucceed,
          o = e.content;
        if (a && o) {
          var r = o.list101,
            s = void 0 === r ? [] : r,
            c = o.list102,
            l = void 0 === c ? [] : c,
            u = o.list103,
            h = void 0 === u ? [] : u,
            g = o.list104,
            f = void 0 === g ? [] : g,
            p = o.list105,
            d = void 0 === p ? [] : p;
          t.setData({
            travelAssistantEntryList: t.handleEntryList(s),
            marketingLeftEntryList: l,
            marketingRightEntryList: h,
            marketingRightSwiperList: f,
            floatAdEntryList: d
          }, (function() {
            t.sendTravelAssistantEntryEvent(), t.sendBottomMarketingEvent()
          })), n()
        } else i()
      })).catch((function() {
        i()
      }))
    }))
  },
  getSwitchConfig: function() {
    var t = this;
    return new Promise((function(e, n) {
      (0, a.simpleFetchApi)("/platformaccessapi/config/get?key=yianjian.exRefid", {}, "GET").then((function(n) {
        console.log("fetchSwitchConfig res", n), n && Array.isArray(n) && n.forEach((function(e) {
          if (e && e.tag && e.exRefid && e.exRefid.length > 0) {
            var n = !1;
            e.exRefid.forEach((function(t) {
              t && l && t == l && (n = !0)
            })), n && ("chuxingzhushou" == e.tag ? t.setData({
              bShowTravelAssistantEntry: !1
            }) : "yunyingcipian" == e.tag ? t.setData({
              bShowMarketingEntry: !1
            }) : "siyuzujian" == e.tag && t.setData({
              bShowPrivateDomainEntry: !1
            }))
          }
        })), e()
      })).catch((function() {
        e()
      }))
    }))
  },
  getCouponList: function() {
    var t = this;
    return new Promise((function(e, n) {
      (0, a.fetchApi)("/platformaccessapi/airCheckCoupon/getUserCard", {
        tag: "A" == t.data.abTestResult ? "airCheckAggWechat" : "airCheckWechat",
        refId: l
      }).then((function(n) {
        console.log("getUserCard res", n);
        var a = n.isSucceed,
          i = n.content;
        if (a && i) {
          var o = (i || {}).cardList,
            r = void 0 === o ? [] : o;
          if (r.length > 0) {
            for (var s = [], c = [], l = 0; l < r.length; l++) {
              var u = r[l];
              u && u.projectName && u.projectName.length > 0 && s.push(u.projectName), c.push(u.title || u.projectName || "")
            }
            "A" == t.data.abTestResult ? t.pageTrackEvent("曝光", "易安检首页", "^领券模块新^卡券项目:".concat(c.join(","), "^平台:XCX^")) : t.pageTrackEvent("曝光", "易安检首页", "^领券模块^卡券项目:".concat(s.join(","), "^平台:XCX^"))
          }
          t.setData({
            couponListRsp: i
          })
        } else t.setData({
          couponListRsp: null
        });
        e()
      })).catch((function() {
        n()
      }))
    }))
  },
  getNewCoupon: function(t) {
    var e = this;
    this.data.bGetNewCoupon || (this.setData({
      bGetNewCoupon: !0
    }), (0, a.fetchApi)("/platformaccessapi/airCheckCoupon/addUserCard", {
      tag: "A" == this.data.abTestResult ? "airCheckAggWechat" : "airCheckWechat",
      batchNos: t
    }).then((function(t) {
      console.log("addUserCard res", t);
      var e = t.isSucceed,
        n = (t.content, t.retMsg);
      (0, i.showToast)(e ? "领取成功" : n || "发放失败，请重试")
    })).catch((function(t) {
      (0, i.showToast)("发放失败，请重试")
    })).finally((function() {
      setTimeout((function() {
        e.setData({
          bGetNewCoupon: !1
        }), e.getCouponList()
      }), 100)
    })))
  },
  handleNavigateEvent: function(t) {
    console.log("handleNavigateEvent event", t);
    var e = (t || {}).detail,
      n = void 0 === e ? {} : e,
      a = n.url;
    n.needAuth ? this.data.wxBind ? this.gotoProtocolPage(n) : (this.needAuthInfo = n, this.gotoPhoneBindPage()) : this.gotoEasyCheckPage(a)
  },
  gotoPhoneBindPage: function() {
    wx.navigateTo({
      url: "/page/activetemplate/bindnew/index?bindoption=%7B%22successAction%22%3A%22navigateBack%22%2C%22link%22%3A%22%22%7D"
    })
  },
  gotoProtocolPage: function(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if (t && t.url) {
      var n = this.data.userInfoRsp.user || {},
        a = n.authSwitch,
        i = void 0 !== a && a,
        o = n.userKey,
        r = t.url,
        s = "https://wx.17u.cn/trip/scene/easyCheck/protocolAuth?needRequest=0&needAuth=".concat(i ? 1 : 0, "&needWait=0&refid=").concat(l),
        c = r;
      e && (c = t.url.endsWith("userKey=") ? t.url + o : t.url + (t.url.indexOf("?") > -1 ? "&" : "?") + "userKey=" + o);
      var u = s + "&redirectUrl=" + encodeURIComponent(c);
      u = "/page/home/webview/webview?title=".concat(encodeURIComponent(" "), "&isRdUserId=1&needwrap=1&navBg=%7B%22frontColor%22%3A%22%23ffffff%22%2C%22backgroundColor%22%3A%22%2345CC6D%22%7D&src=").concat(encodeURIComponent(u), "&hideShare=1"), this.gotoEasyCheckPage(u)
    }
  },
  gotoEasyCheckPage: function(t) {
    if (t) {
      var e = t;
      e.startsWith("http") && (e = "/page/home/webview/webview?title=".concat(encodeURIComponent(" "), "&navBg=%7B%22frontColor%22%3A%22%23ffffff%22%2C%22backgroundColor%22%3A%22%2345CC6D%22%7D&src=").concat(encodeURIComponent(t), "&hideShare=1")), (0, i.urlTap)(1, e)
    }
  },
  getInfo: function(t) {
    var e = (t || {}).detail,
      n = void 0 === e ? {} : e,
      a = !0;
    n.isAdded && n.userId && n.userId.length > 0 && (a = !1), a && this.pageTrackEvent("曝光", "易安检首页", "^私域^平台:XCX^"), this.setData({
      showPrivateDomain: a,
      privateDomainInfo: {
        code: this.data.privateDomainInfo.code,
        detail: n
      }
    })
  },
  sendInfo: function(t) {
    this.pageTrackEvent("点击", "易安检首页", "^私域^平台:XCX^")
  },
  onTapMkLeft: function() {
    var t = this.data.marketingLeftEntryList;
    if (t.length > 0) {
      var e = t[0];
      this.pageTrackEvent("点击", "易安检首页", "^瓷片运营位^入口:".concat(e.title, "^位置:左^平台:XCX^")), e && e.link && (0, i.urlTap)(e.type, e.link, e.appId)
    }
  },
  onTapMkRightTop: function() {
    var t = this.data.marketingRightEntryList;
    if (t.length > 0) {
      var e = t[0];
      this.pageTrackEvent("点击", "易安检首页", "^瓷片运营位^入口:".concat(e.title, "^位置:右上^平台:XCX^")), e && e.link && (0, i.urlTap)(e.type, e.link, e.appId)
    }
  },
  onMkSwiperChange: function(t) {
    var e = (t.detail || {}).current;
    "number" == typeof e && this.setData({
      mkSwiperCurrent: e
    })
  },
  onMkSwiperTap: function(t) {
    var e = (t.currentTarget.dataset || {}).index,
      n = this.data.marketingRightSwiperList,
      a = (void 0 === n ? [] : n)[e] || {};
    this.pageTrackEvent("点击", "易安检首页", "^瓷片运营位^入口:".concat(a.title, "^位置:右下^平台:XCX^")), a && a.link && (0, i.urlTap)(a.type, a.link, a.appId)
  },
  onTapTravelAssistant: function(t) {
    var e = this,
      n = (t.currentTarget.dataset || {}).index,
      a = this.data.travelAssistantEntryList,
      o = (void 0 === a ? [] : a)[n] || {};
    this.pageTrackEvent("点击", "易安检首页", "^出行助手^入口:".concat(o.title, "^角标:").concat(o.bShowTag ? "1" : "0", "^平台:XCX^")), this.setEntryCacheStatus(o), setTimeout((function() {
      e.setData({
        travelAssistantEntryList: e.handleEntryList(e.data.travelAssistantEntryList)
      }), e.sendTravelAssistantEntryEvent()
    }), 10), o && o.link && (0, i.urlTap)(o.type, o.link, o.appId)
  },
  sendBottomMarketingEvent: function() {
    if (this.data.marketingLeftEntryList.length > 0 || this.data.marketingRightEntryList.length > 0 || this.data.marketingRightSwiperList.length > 0) {
      var t = [];
      this.data.marketingLeftEntryList.length > 0 && this.data.marketingLeftEntryList.forEach((function(e) {
        e && e.title && e.title.length > 0 && t.push(e.title)
      })), this.data.marketingRightEntryList.length > 0 && this.data.marketingRightEntryList.forEach((function(e) {
        e && e.title && e.title.length > 0 && t.push(e.title)
      })), this.data.marketingRightSwiperList.length > 0 && this.data.marketingRightSwiperList.forEach((function(e) {
        e && e.title && e.title.length > 0 && t.push(e.title)
      })), t.length > 0 && this.pageTrackEvent("曝光", "易安检首页", "^瓷片运营位^入口:".concat(t.join(","), "^平台:XCX^"))
    }
  },
  onGetNewCoupon: function(t) {
    var e = (t.detail || {}).batchNoList,
      n = void 0 === e ? [] : e;
    this.getNewCoupon(n)
  },
  onCouponItemClick: function(t) {
    var e, n = t.detail || {},
      a = n.type,
      i = n.couponItem;
    e = 0 == a ? "一键领取" : -1 == i.status ? "领取_" + i.projectName : "去查看_" + i.projectName, this.pageTrackEvent("点击", "易安检首页", "^领券模块^点击位置:".concat(e, "^平台:XCX^"))
  },
  onNewCouponItemClick: function(t) {
    var e, n = t.detail || {},
      a = (n.type, n.couponItem);
    e = -1 == a.status ? "领取_" + a.projectName : "去查看_" + a.projectName;
    var i = "special" == a.type ? "专享" : "通用";
    this.pageTrackEvent("点击", "易安检首页", "^领券模块新^点击位置:".concat(e, "^类型:").concat(i, "^标题:").concat(a.title || "", "^卡券号:").concat(a.batchNo || "", "^平台:XCX^"))
  },
  onNewCouponItemToggle: function(t) {
    var e = (t.detail || {}).expanded;
    this.pageTrackEvent("点击", "易安检首页", "^领券模块新^展开状态:".concat(e ? "展开" : "收起", "^平台:XCX^"))
  },
  sendTravelAssistantEntryEvent: function() {
    if (this.data.travelAssistantEntryList && this.data.travelAssistantEntryList.length > 0) {
      var t = this.data.travelAssistantEntryList,
        e = [],
        n = [];
      t.forEach((function(t) {
        t && t.title && t.title.length > 0 && (e.push(t.title), t && t.markType > 0 && t.bShowTag && n.push(t.title))
      })), this.pageTrackEvent("曝光", "易安检首页", "^出行助手^入口:".concat(e.join(","), "^角标:").concat(n.join(","), "^平台:XCX^"))
    }
  },
  onTapEasyCheck: function() {
    console.log("onTapEasyCheck"), this.checkSubscribePermission()
  },
  checkSubscribePermission: function() {
    var t = this;
    wx.getSetting && wx.getSetting({
      withSubscriptions: !0,
      success: function(e) {
        var n = e && e.subscriptionsSetting;
        if (n) {
          var a = n.itemSettings || {};
          if (console.log("订阅消息设置", a), n.mainSwitch) {
            var o = [],
              r = [],
              s = [];
            i.tmplIds.forEach((function(t) {
              var e;
              a[t] ? null !== (e = a[t]) && void 0 !== e && e.includes("accept") ? o.push(t) : r.push(t) : s.push(t)
            })), console.log("已允许的订阅模板:", o), console.log("已拒绝的订阅模板:", r), console.log("未询问过的订阅模板:", s), o.length > 0 ? (t.silentSubscribeCollect(o), t.pageTrackEvent("点击", "一次性订阅模板", "^一次性模板^用户：允许^")) : t.pageTrackEvent("点击", "一次性订阅模板", "^一次性模板^用户：其他^")
          } else console.log("用户已关闭订阅消息主开关"), t.pageTrackEvent("点击", "一次性订阅模板", "^一次性模板^用户：其他^")
        } else t.pageTrackEvent("点击", "一次性订阅模板", "^一次性模板^用户：其他^")
      },
      fail: function(e) {
        console.log("获取订阅消息设置失败", e), t.pageTrackEvent("点击", "一次性订阅模板", "^一次性模板^用户：其他^")
      }
    })
  },
  silentSubscribeCollect: function(t) {
    2 == r.canSubscribe() && (console.log("silentSubscribeCollect", t), r.Subscription(t, i.account, "一次性", "按钮").then((function(t) {
      console.log("silentSubscribeCollect res", t)
    })).catch((function(t) {
      console.log("silentSubscribeCollect err", t)
    })))
  },
  clearFloatAdTimer: function() {
    this.floatAdTimer && (clearTimeout(this.floatAdTimer), this.floatAdTimer = null)
  },
  showPopscreen: function() {
    var t = this,
      e = this.selectComponent("#popscreen");
    e && e.init ? e.init({
      data: {
        projectId: 100369,
        projectName: "易安检首页",
        screenIndex: this.options.screenIndex
      },
      complete: function(n) {
        n.data ? e.show() : t.showFloatAd()
      },
      jump: function(t) {
        t.data
      },
      close: function(t) {
        t.data
      }
    }) : this.showFloatAd()
  },
  showFloatAd: function() {
    var t = this;
    if (0 != this.data.floatAdEntryList.length) {
      var e = "easyCheck-floatAd-shown",
        n = (new Date).toDateString();
      wx.getStorageSync(e) != n && (this.clearFloatAdTimer(), wx.setStorageSync(e, n), this.pageTrackEvent("曝光", "底部营销Banner", "^平台:XCX^"), this.setData({
        showFloatAd: !0
      }), this.floatAdTimer = setTimeout((function() {
        t.setData({
          showFloatAd: !1
        }), t.floatAdTimer = null
      }), 5e3))
    }
  },
  onCloseFloatAd: function() {
    console.log("onCloseFloatAd"), this.clearFloatAdTimer(), this.setData({
      showFloatAd: !1
    })
  },
  onFloatAdTap: function() {
    if (console.log("onFloatAdTap"), 0 != this.data.floatAdEntryList.length) {
      var t = this.data.floatAdEntryList[0];
      this.pageTrackEvent("点击", "底部营销Banner", "^平台:XCX^"), t && t.link && (0, i.urlTap)(t.type, t.link, t.appId)
    }
  },
  pageTrackEvent: function(t, e, n) {
    var a = "".concat(n, "refid:").concat(l, "^");
    console.log("pageTrackEvent", t, e, a), o.default.ev(s, 2e3, e, a, "易安检公共", t)
  },
  onShareAppMessage: function() {
    return {
      title: "易安检快速过检服务预约",
      imageUrl: "https://pic5.40017.cn/i/ori/1GuVzvMN84g.png",
      path: "/page/activetemplate/easyCheck/index/index?esecurity_opentype=&refid=2000529300"
    }
  }
});