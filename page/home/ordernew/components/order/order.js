var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;
require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("./order_dat"),
  r = e(require("../../../../../util/uaccont")),
  i = require("../../commonLibs/utils/utils"),
  s = getApp(),
  c = s.globalData.isIPhone,
  h = "ordernews",
  u = "../../../../../util/",
  l = require(u + "util.js"),
  d = require(u + "common.js"),
  b = require(u + "userInfo.js"),
  w = ["", "待出行", "订单", "消息"];

function g(e) {
  require("../../../subPackages/finger/pull-utils/pullDownCom.js", (function(t) {
    console.log("[order] 分包中pullDownCom.js加载成功", t), e && "function" == typeof e && e(t)
  }), (function(t) {
    var o = t.errMsg,
      n = t.mod;
    console.log("[order] 分包中pullDownCom.js加载失败, path: ".concat(n, ", ").concat(o)), e && "function" == typeof e && e(null)
  }))
}
Component({
  properties: {
    initype: {
      type: String,
      value: ""
    },
    options: {
      type: Object,
      value: {}
    }
  },
  data: n(n({
    memberDayShow: !0,
    memberShow: !0,
    newAB: !1,
    newOdAB: !0,
    topNavHeight: 80,
    showNavMore: !1,
    mobile: "",
    showPhone: !1,
    navPath: "",
    orderListHeight: 0,
    tabBarHeight: 0,
    navToolsOutAB: "",
    isOpen12306: !1
  }, a.Order_Dat.DataSource), {}, {
    showSubscribe: !1
  }),
  pageLifetimes: {
    show: function() {
      this.OrderInstence && (this.OrderInstence.setInstence(), this.OrderInstence.handCache(this.data.initype, "init")), this.onShow(), this.refreshPullDownOnShow()
    },
    hide: function() {
      this.OrderInstence.handCache(this.data.initype, "save"), this.onHide()
    }
  },
  lifetimes: {
    attached: function() {
      var e = this;
      g((function(e) {
        e && e.init()
      })), this.uAccount = new r.default, this.OrderInstence = new a.Order_Dat, this.OrderInstence.handCache(this.data.initype, "del"), "order/order" == this.data.initype && (this.onLoad(this.data.options), wx.nextTick((function() {
        e.onShow()
      })), wx.nextTick((function() {
        e.onReady()
      }))), this.refreshPullDownOnLoad()
    },
    detached: function() {
      wx.tcUtil.offUserCaptureScreen(), this.uAccount = null, this.OrderInstence.handCache(this.data.initype, "del"), this.OrderInstence = null, this.showSubscribeTimer && clearTimeout(this.showSubscribeTimer)
    }
  },
  methods: n(n({}, a.Order_Dat.EventSource), {}, {
    onLoad: function(e) {
      console.log("---options---\x3e", e), e = e || {}, "ordernew/order" == this.data.initype && this.setData({
        options: e
      }), this.orderListHeight(), d.page("page/home/order/order?wxrefid=319527329", "2000"), this.setData({
        hideTabbar: 1 == e.hidetabbar,
        navPath: "order/order" == this.data.initype ? "page/home/order/order" : "page/home/ordernew/order"
      }), e.tab && (s.globalData.orderCenter.tab = 1 * e.tab), this.OrderInstence.setInit(this, e), e.hidetabbar || e.from || (this.getUiAB(), this.getOdLsAB()), this.getNavToolsAB(!e.hidetabbar && !e.from);
      var t = wx.getStorageSync("to_travel_imp12306_switch") || 0;
      this.setData({
        isOpen12306: 1 == t
      }), this.showMobileBox()
    },
    onReady: function(e) {
      this.setData({
        topNavHeight: s.globalData.totalNavHeightNew + 6
      })
    },
    orderListHeight: function() {
      var e, n = this;
      wx.getSystemInfo({
        success: (e = o(t().mark((function e(o) {
          var a, r, s;
          return t().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.prev = 0, a = o.windowHeight, e.next = 4, (0, i.getBoundingRect)("#navbar", n);
              case 4:
                if (e.t0 = e.sent, e.t0) {
                  e.next = 7;
                  break
                }
                e.t0 = {
                  height: 0
                };
              case 7:
                return r = e.t0, e.next = 10, (0, i.getBoundingRect)("#tabBar", n);
              case 10:
                if (e.t1 = e.sent, e.t1) {
                  e.next = 13;
                  break
                }
                e.t1 = {
                  height: 0
                };
              case 13:
                s = e.t1, console.log("orderListHeight", s.height), n.setData({
                  orderListHeight: a - r.height - s.height,
                  tabBarHeight: s.height
                }), e.next = 20;
                break;
              case 17:
                e.prev = 17, e.t2 = e.catch(0), n.setData({
                  orderListHeight: 600
                });
              case 20:
              case "end":
                return e.stop()
            }
          }), e, null, [
            [0, 17]
          ])
        }))), function(t) {
          return e.apply(this, arguments)
        })
      })
    },
    bindPhone: function() {
      var e = this;
      this.uAccount.isBind().then((function(t) {
        t.IsBind || e.uAccount.gotoBind({
          successAction: "navigateBack",
          link: ""
        })
      })).catch((function(e) {}))
    },
    onUserCaptureScreen: function() {
      d.ev("page/home/order/order", 2e3, "订单列表截屏", w[this.data.currentTab], "公共", "订单tab")
    },
    getMemberDay: function(e) {
      this.setData({
        memberDayShow: e.detail
      })
    },
    pagetouchover: function(e) {
      var t = this;
      this.data.memberDayShow && setTimeout((function() {
        t.setData({
          memberShow: !0
        })
      }), 300)
    },
    homeTounchMove: function(e) {
      this.data.memberDayShow && this.data.memberShow && e.changedTouches[0].pageY - e.changedTouches[0].clientY > 0 && this.setData({
        memberShow: !1
      })
    },
    showDialog: function() {
      this.setData({
        mobile: this.data.mobile,
        showPhone: !0
      });
      try {
        wx.setStorageSync("order_tab_show_mobile_box", +new Date)
      } catch (e) {}
      this.evTrk2("^曝光^当前tab:".concat(w[this.data.currentTab], "^"))
    },
    unbindPh: function() {
      var e = this;
      this.setData({
        showPhone: !1
      }), this.reqData("https://wx.17u.cn/mytourapi/user/unBind").then((function(t) {
        var o = wx.tcUtil.get(t, "data.rspCode", null),
          n = wx.tcUtil.get(t, "data.message", null);
        0 == o && "解绑成功" == n && wx.showToast({
          title: "您已成功解绑".concat(e.data.mobile),
          icon: "none"
        }), e.setData({
          mobile: ""
        })
      })).catch((function(t) {
        e.setData({
          mobile: ""
        })
      })), this.evTrk2("^点击^当前tab:".concat(w[this.data.currentTab], "^点击按钮:解绑^"))
    },
    onConfirm: function() {
      this.setData({
        showPhone: !1,
        mobile: ""
      }), this.reqData("https://wx.17u.cn/mytourapi/user/bind"), this.evTrk2("^点击^当前tab:".concat(w[this.data.currentTab], "^点击按钮:绑定^"))
    },
    evTrk2: function(e) {
      d.ev("page/home/order/order", 2053, "手机号确认弹屏", e, "行程助手", "行程助手首页焕新")
    },
    showMobileBox: function() {
      var e = this,
        t = +wx.getStorageSync("order_tab_show_mobile_box") || 0,
        o = new Date(t).setHours(0, 0, 0, 0) == (new Date).setHours(0, 0, 0, 0);
      t && o || this.uAccount.isBind().then((function(t) {
        t.IsBind && e.reqData("https://wx.17u.cn/mytourapi/user/popupscreen").then((function(t) {
          var o = wx.tcUtil.get(t, "data.rspCode", null),
            n = wx.tcUtil.get(t, "data.data", null);
          0 == o && n && n.hasPopupScreen && e.setData({
            mobile: n.mobileNo || ""
          }, (function() {
            e.data.mobile && e.showDialog()
          }))
        })).catch((function(t) {
          e.setData({
            showPhone: !1
          })
        }))
      }))
    },
    reqData: function(e, t, o) {
      return new Promise((function(n, a) {
        b.getUnionid((function() {
          l.requestData({
            url: e,
            header: {
              platform: "WX_MP",
              accountSystem: 1,
              userToken: s.globalData.TCsectoken
            },
            data: t || {},
            method: o || "POST",
            success: function(e) {
              n(e)
            },
            fail: function(e) {
              a(e)
            }
          })
        }))
      }))
    },
    getNewsData: function() {
      var e = this,
        t = "";
      if (!t) try {
        t = wx.getSystemInfoSync().model.indexOf("iPhone") >= 0 ? "1" : "0"
      } catch (e) {
        t = "0"
      }
      b.getUnionid((function() {
        l.requestData({
          url: "https://wx.17u.cn/membermessageuserapi/message/red",
          header: {
            "Content-Type": "application/json",
            secToken: s.globalData.TCsectoken,
            platform: "1",
            osType: t
          },
          data: {},
          method: "GET",
          success: function(t) {
            var o = wx.tcUtil.get(t, "data.data.red", !1);
            e.setData({
              newsRed: o
            })
          },
          fail: function(e) {}
        })
      }))
    },
    insertPullDown: function() {
      var e = this;
      if (console.log("[insertPullDown] 开始植入下拉 >>>>"), s.globalData.pullDownState) return console.log("[insertPullDown] myTabbar 已进下拉，跳过植入 >>>>"), void this.showSubscribe();
      var t = c ? "expt_1780295488" : "expt_1780295377";
      g((function(o) {
        var n = o && o.getPullDown({
            ab: t,
            entrance: h
          }) || {},
          a = (null == n ? void 0 : n.abTest) || "";
        if (console.log("[insertPullDown] abKey >>>>", t), console.log("[insertPullDown] IS_IOS >>>>", c), console.log("[insertPullDown] pullDownCom result >>>>>>", n), ["A", "B"].includes(n.abTest) && d.ev("page/home/order/order", 2053, c ? "实验分流_ios" : "实验分流_android", "^实验分组:".concat(n.abTest, "^entrance:").concat(h, "^"), "消息频道钱包植入下拉", "曝光"), n.state) {
          var r = {
            path: "/page/home/order/order?abResult=".concat(a || "", "&entrance=").concat(h),
            entrance: h,
            ab: t
          };
          console.log("[insertPullDown] openMiniProgramAll options >>>>", r), d.ev("page/home/order/order", 2053, c ? "钱包植入下拉_ios" : "钱包植入下拉_android", "^触发拉起半屏^实验分组:".concat(n.abTest, "^entrance:").concat(h, "^"), "消息频道钱包植入下拉", "点击"), o && o.openMiniProgramAll(r).then((function(t) {
            t.state || (d.ev("page/home/order/order", 2053, c ? "钱包植入下拉_ios" : "钱包植入下拉_android", "^进入下拉失败^实验分组:".concat(n.abTest, "^entrance:").concat(h, "^"), "消息频道钱包植入下拉", "点击"), console.log("[insertPullDown] [openMiniProgramAll] 拉起半屏失败 >>>>", t), e.showSubscribe())
          })).catch((function(t) {
            d.ev("page/home/order/order", 2053, c ? "钱包植入下拉_ios" : "钱包植入下拉_android", "^进入下拉失败^实验分组:".concat(n.abTest, "^entrance:").concat(h, "^"), "消息频道钱包植入下拉", "点击"), console.log("[insertPullDown] [openMiniProgramAll] 拉起半屏异常 >>>>", t), e.showSubscribe()
          })), wx.setStorageSync("pull_down_order_news", {
            ab: n.abTest,
            entrance: h
          })
        } else e.showSubscribe()
      }))
    },
    refreshPullDownOnShow: function() {
      console.log("refreshPullDownOnShow >>>>");
      var e = wx.getStorageSync("pull_down_order_news") || {},
        t = e.entrance,
        o = e.ab;
      t && this.showSubscribe(!0, o)
    },
    refreshPullDownOnLoad: function() {
      console.log("refreshPullDownOnLoad >>>>");
      var e = getCurrentPages(),
        t = e && e[e.length - 1],
        o = t && t.options || {},
        n = o.entrance || "",
        a = o.abResult || "";
      n && this.showSubscribe(!0, a)
    },
    showSubscribe: function(e, t) {
      var o = this;
      this.showSubscribeTimer && clearTimeout(this.showSubscribeTimer), wx.removeStorageSync("pull_down_order_news"), console.log("[showSubscribe] 清除缓存 >>>>>"), this.showSubscribeTimer = setTimeout((function() {
        wx.nextTick((function() {
          o.setData({
            showSubscribe: !0
          })
        })), e && g((function(e) {
          var o = e && e.checkPullDownSuccess(h);
          console.log("[showSubscribe] 延迟1000ms获取 pullDownSuccess >>>>", o), o ? d.ev("page/home/order/order", 2053, c ? "钱包植入下拉_ios" : "钱包植入下拉_android", "^进入下拉成功^实验分组:".concat(t, "^entrance:").concat(h, "^"), "消息频道钱包植入下拉", "点击") : d.ev("page/home/order/order", 2053, c ? "钱包植入下拉_ios" : "钱包植入下拉_android", "^植入下拉状态校验失败^实验分组:".concat(t, "^entrance:").concat(h, "^"), "消息频道钱包植入下拉", "点击")
        }))
      }), 1e3)
    }
  })
});