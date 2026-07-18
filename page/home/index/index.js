var e = require("../../../@babel/runtime/helpers/interopRequireWildcard").default,
  t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  a = require("../../../@babel/runtime/helpers/objectSpread2"),
  i = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  n = (t(require("../../../util/regenerator-runtime")), require("../../../util/pageTracer")),
  s = require("../../../util/pageList"),
  r = t(require("../../components/tabbar/skin-controller")),
  c = require("../../hotelfw/js/index"),
  h = t(require("../../flightcommon/wk/index")),
  l = t(require("../../flightcommon/tq/tq.js")),
  d = require("./store/index.js"),
  m = require("./store/storage"),
  g = require("../../hotelfw/js/nextTick.js"),
  u = e(require("../../components/subscription/subscriptionCom")),
  f = require("../../../util/middleware.js"),
  p = getApp(),
  b = "../../../",
  v = require(b + "util/common.js"),
  w = require(b + "util/util.js"),
  x = require(b + "util/api.js"),
  y = require(b + "util/userInfo.js"),
  A = 0,
  S = Date.now(),
  D = 0,
  T = 0,
  k = "",
  C = "https://file.40017.cn/touchweixinqq/wxapp/img/home/",
  I = "微信同程入口-首页-小程序",
  V = "/page/home/index/index",
  _ = {
    0: "火车票",
    1: "机票",
    2: "汽车票",
    3: "酒店",
    24: "旅游",
    33: "打车"
  },
  P = {
    0: "2016",
    1: "2002",
    2: "2021",
    3: "2001",
    4: "2045",
    5: "2012",
    6: "2024",
    7: "2001",
    22: "2003",
    23: "2002",
    24: "2003",
    28: "2003",
    29: "2003",
    26: "2059",
    27: "2012",
    30: "2002",
    33: "2036",
    35: "2016",
    41: "2000",
    42: "2000"
  },
  O = [],
  H = [],
  M = require("../../flightcommon/homeEvent/flightEV.js").wkev("首页", "0"),
  L = 64,
  R = 20;
try {
  var q = m.storageInfo["home-navbar-info"];
  q && (L = q.totalNavHeight, R = q.statusBarHeight)
} catch (q) {}

function B() {
  try {
    wx.hideTabBar({
      fail: function(e) {
        console.log("fail", e)
      }
    })
  } catch (e) {
    console.log("catch", e)
  }
}
B();
var E = "",
  N = new w.Event;
d.hotelVm.trace(0), Page(f.middleware(require("./common.js"), require("./bus.js"), require("./flight.js"), require("./train.js"), require("./hotel.js"), require("./usercar.js"), require("./travel.js"), require("./com.js"), {
  data: {
    skin: r.default.getCurrentSkin(),
    hotelLoadCom: !1,
    searchWidth: 0,
    pageShow: !0,
    showRetain: !1,
    assistantActive: 0,
    rotate: 0,
    imgUrl: "https://file.40017.cn/touchweixinqq/wxapp/img/",
    isCountdownPaused: !1,
    isMileageReceived: !1,
    active: getApp().homeComInfo.home_last_tab,
    trainActive: 0,
    trainMulActive: 0,
    flightActive: 0,
    busActive: 0,
    hotelActive: d.hotelVm.getLastTab(),
    sceneryActive: 0,
    usecarActive: -1,
    usecarOrder: null,
    tabMark: {},
    hotelTabMark: {
      type: 1
    },
    wxrefid: "",
    PopAdvert: {},
    showModalStatus: !1,
    showPushMsg: !0,
    chooseFlightGift: -1,
    pid: "",
    trainOperationList: [],
    metroOperationList: [],
    trainTopAdvertList: [],
    airOperationList: [],
    airTopAdvertList: [],
    busOperationList: [],
    busTopAdvertList: [],
    hotelOperationList: d.hotelVm.storage.operations2,
    hotelTopAdvertList: [],
    ihotelTopAdvertList: [],
    pubIcon: [],
    sceneryOperationList: [],
    travelTopAdvertList: [],
    carTopAdvertList: [],
    ShowGDTrain: !0,
    ShowStudent: !0,
    closeTopAdv: !1,
    tabHotelIcon: 0,
    showPage: !0,
    floatData: {},
    code: {
      0: "10",
      1: "20",
      2: "30",
      3: "40",
      22: "50",
      24: "70",
      33: "120"
    },
    floatShow: {},
    imgIcon: [C + "train.png", C + "flight.png", C + "bus.png", C + "boat.png", C + "hotel.png"],
    flightwrap: !1,
    flightCard: [],
    nowCurr: 1,
    rotateimg: 0,
    homeLoadIndex: 0,
    pullDownRefreshIndex: 0,
    scrollToLowerIndex: 0,
    showDiscoverToTop: !1,
    pageShowIndex: 0,
    pageHideIndex: 0,
    setActiveIndex: 0,
    flightBookPhone: 1,
    appearpop: {
      img: null,
      isshow: !1,
      imgwidth: 0,
      imgheight: 0
    },
    totalNavHeight: L,
    statusBarHeight: R,
    ridingCodeBtm: 0,
    useCarLocInfo: null,
    pickupCardOrigin: "",
    showAiVoiceBar: !1
  },
  setState: g.setState,
  selfData: {
    hasGetNotice: [],
    hasGetAdvert: []
  },
  onShareTimeline: function() {
    return {
      title: "同程旅行"
    }
  },
  onloadTabImg: function(e) {
    d.hotelVm.trace("imgload_1", 1)
  },
  onLoad: function(e) {
    var t = this;
    r.default.initSkin(this), d.hotelVm.trace(1),
      function() {
        try {
          var e = wx.getPerformance(),
            t = e.createObserver((function(a) {
              var i = a.getEntries() || {};
              t.disconnect(), t = null, e = null, d.commonVm.home_performance || (d.commonVm.home_performance = 1, d.commonVm.ubtEvent("", "公共", "home_performance", i))
            }));
          t.observe({
            entryTypes: ["interaction"]
          })
        } catch (e) {}
      }(), d.commonVm.tabbarClickData = null, d.commonVm.getParent = function() {
        return t
      }, d.commonVm.mitt.emit("index_onload", {
        page: this
      }), "careMode" == e.from && (d._wx.getStorageSync("home-show-careModeEntry") || (this.setState({
        showCareModeGuide: !0,
        showCareSwitch: !0
      }), wx.setStorage({
        key: "home-show-careModeEntry",
        data: !0
      }), setTimeout((function() {
        t.setState({
          showCareModeGuide: !1
        })
      }), 5e3), v.ev("/page/home/index/index", 2e3, "老年版引导蒙层", "^曝光^", "微信同程入口-首页-老年版", "公共"))), e.fromtopshareab && setTimeout((function() {
        d.commonVm.ubtEvent("", "公共", "分享功能", "^进入分享页面^首页tab:".concat(e.tab, "^wxrefid:").concat(e.wxrefid, "^"))
      }), 300), B(), this.requireSubJs(), this.tripCardEvent.remove(), N.remove(), e = Object.assign({}, e, p.globalData.homeOptions), this.innerRefId = e.innerRefId || "", d.travelVm.innerRefid = e.innerRefid || e.wxrefid || "", p.globalData.homeOptions = {}, this.setData({
        active: getApp().homeComInfo.home_last_tab
      }), this.serviceAbnormalTips(), Date.now() - S > 2e3 && (S = Date.now()), wx.showNavigationBarLoading(), this.selfData.hasGetNotice = [], this.selfData.hasGetAdvert = [], this.selfData.hasGetGxAdv = [], this.selfData.hasGetPubicon = !1, H = [], O = [], A = 0;
    try {
      this.xlog = new c.Xlog({
        pt: "xcx-home",
        level: 1,
        pageUrl: this.route
      })
    } catch (e) {}
    if (e.shareUrl) {
      var a = decodeURIComponent(e.shareUrl);
      N.listen((function() {
        t.navigateToDeal(a)
      })), this.homeLoad(e)
    } else e.scene && !e.wxParamData ? this.bCodeDeal(e).then((function(a) {
      Object.assign(t.options, a), Object.assign(e, a), a.wxrefid && (p.globalData.wxrefid = a.wxrefid), t.homeLoad(a), !a.shareUrl && t.showPrivacyAuthorization()
    })) : (this.homeLoad(e), this.showPrivacyAuthorization());
    try {
      h.default.onLoad(e), l.default.onLoad(e)
    } catch (e) {}
    this.setState({
      totalNavHeight: p.globalData.hideNavBar ? 0 : p.globalData.totalNavHeightNew,
      statusBarHeight: p.globalData.statusBarHeightNew
    }), this.data.totalNavHeight && L != this.data.totalNavHeight && (L = this.data.totalNavHeight, R = this.data.statusBarHeight, wx.setStorage({
      data: {
        totalNavHeight: this.data.totalNavHeight,
        statusBarHeight: this.data.statusBarHeight
      },
      key: "home-navbar-info"
    })), setTimeout((function() {
      t.getMenuBtnObj(), t.getZhotelFixedObj()
    }), 0), this.handleBanner(), this.aboutSetting(), this.setState({
      pageready: !0,
      isShowEquityPool: "true" == e.isShowEquityPool
    }), this.clickPageInit(), this.getTopShareAB(), this.handleShareAB(), d.commonVm.execSubFn("checkAiVoiceEntry")
  },
  clickPageInit: function() {
    "devtools" != wx.tcUtil.getSystemInfoSync().brand && (d.commonVm.subscriptions.ok || wx.getSetting({
      withSubscriptions: !0,
      success: function(e) {
        var t = null == e ? void 0 : e.subscriptionsSetting;
        t && v.ev("/page/home/index/index", 2e3, "订阅消息授权", "".concat(JSON.stringify(e.subscriptionsSetting)), I, "公共"), (null == t ? void 0 : t.itemSettings) && t.mainSwitch && d.commonVm.getConfigData().then((function(e) {
          var t, a = wx.tcUtil.get(e, "common.subscriptions"),
            i = a && a.enable && null !== (t = a.list) && void 0 !== t && t.length ? a.list : [],
            o = [];
          i.forEach((function(e) {
            var t = e || {},
              a = t.acc,
              i = t.id,
              n = t.ids;
            a && n && n.length && n.forEach((function(e) {
              o.push({
                acc: a,
                id: e
              })
            })), a && i && o.push({
              acc: a,
              id: i
            })
          })), i = o, d.commonVm.subscriptions = {
            ok: 1,
            enable: !!i.length,
            list: i
          }, console.log("commonVm.subscriptions", d.commonVm.subscriptions)
        }))
      },
      fail: function(e) {}
    }))
  },
  clickPage: function() {
    "devtools" != wx.tcUtil.getSystemInfoSync().brand && d.commonVm.subscriptions.enable && d.commonVm.subscriptions.list.length && wx.getSetting({
      withSubscriptions: !0,
      success: function(e) {
        var t = d.commonVm.subscriptions.list,
          a = {},
          i = [],
          o = null == e ? void 0 : e.subscriptionsSetting;
        if (null != o && o.itemSettings && o.mainSwitch) {
          var n = u.isSupportSubscribeMax5,
            s = n && n() ? 5 : 3;
          t.forEach((function(e, t) {
            "accept" === o.itemSettings[e.id] && !e.send && !a[e.id] && i.length < s && (i.push({
              account: e.acc,
              tmplIds: [e.id]
            }), e.send = 1, a[e.id] = 1)
          })), d.commonVm.subscriptions.list = t.filter((function(e) {
            return !e.send
          })), console.log("newList", i)
        }
        if (i.length) {
          var r = Object.keys(a),
            c = i.map((function(e) {
              return {
                acc: e.account,
                id: e.tmplIds[0]
              }
            }));
          u.SubscriptionMultiAccount(i, "一次性").then((function(e) {
            v.ev("/page/home/index/index", 2e3, "首页订阅消息收集", "^".concat(r.join("^"), "^"), I, "公共"), d.commonVm.ubtEvent("", "公共", "首页订阅消息收集-v2", JSON.stringify(c))
          }))
        } else d.commonVm.subscriptions.enable = !1
      },
      fail: function(e) {
        d.commonVm.subscriptions.enable = !1
      }
    })
  },
  requireSubJs: function() {
    var e = this,
      t = Date.now(),
      a = 1 === parseInt(100 * Math.random());
    try {
      "trial" == wx.getAccountInfoSync().miniProgram.envVersion && (a = 1)
    } catch (t) {}
    var i = function(i) {
      t = Date.now() - t;
      var o = !!(i && i.data && i.methods);
      o && (Object.assign(e.data, i.data), Object.assign(e, i.methods), d.commonVm.mitt.emit("sub_ready", {
        page: e
      })), a && d.commonVm.ubtEvent("小程序公共监控上报", "微信前端js报错", "异步加载首页分包js时间", "^time:".concat(t, "^ok:").concat(o, "^"))
    };
    wx.tcfw.requireAsync({
      path: "/page/home/subPackages/finger/modules/index.js",
      priority: 1
    }).then(i).catch(i)
  },
  ChineseDeal: function() {
    this.setState({
      showPage: !0
    })
  },
  OtherLanguagesDeal: function(e) {
    d.commonVm.hasHandlePage = !0, wx.redirectTo({
      url: this.OtherLanguagesUrl
    })
  },
  dealHotelScene: function(e) {
    T < 1 && "1019" == getApp().globalData.scene && !e.wallet && 2 == getApp().globalData.wallet && (e.wallet = this.options.wallet = getApp().globalData.wallet)
  },
  dealHotelHome: function() {
    var e = d._wx.getStorageSync("home-hotelActive") || 0;
    this.options.wallet = 2, this.setState({
      wallet: 2,
      hotelActive: e,
      hotelTabFirst: !0,
      tabList: d.commonVm.setTabList()
    }), this.setActive("", "3")
  },
  OtherLanguagesUrl: "",
  homeLoad: function(e) {
    var t = this;
    p.globalData.hotelOf = e.of || "100000", k = e.wxrefid || p.globalData.wxrefid || "319527329", d.travelVm.if = e.if || "", d.travelVm.of = e.of || "", d.travelVm.ch = e.ch || "", d.travelVm.refid = k || "", this.dealHotelScene(e);
    var a = this;
    this.setState({
      tabList: d.commonVm.setTabList(),
      hotelTabFirst: d.commonVm.getHotelTabFirst()
    });
    var i = p.globalData.comSystemInfo;
    this.ChineseDeal();
    var o = e.WArea || 1;
    getApp().globalData.lang = 1;
    var n = "/page/home/webview/webview?hideHome=1&title=同程旅行&src=" + encodeURIComponent("https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https://wx.17u.cn/wxinfo/WxMember/RedirectBind?url=https%253A%252F%252Fwx.17u.cn%252Fihome%252Fcn%253FwArea%253D".concat(o, "%2526wxappScene%253D").concat(p.globalData.scene, "&hasCode=false&&response_type=code&scope=snsapi_base&state=123#wechat_redirect")),
      s = "/page/home/webview/webview?hideHome=1&title=ly.com&src=" + encodeURIComponent("https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https://wx.17u.cn/wxinfo/WxMember/RedirectBind?url=https%253A%252F%252Fwx.17u.cn%252Fihome%252Fen%253FwArea%253D".concat(o, "%2526wxappScene%253D").concat(p.globalData.scene, "&hasCode=false&&response_type=code&scope=snsapi_base&state=123#wechat_redirect"));
    if ("1" == e.chooseCN) wx.setStorage({
      key: "common_choose_language",
      data: 1
    }), this.dealCareMode();
    else {
      if ("2" == o) {
        var r = i.language || "";
        return void(["zh_CN", "zh", "zh_TW", "zh_HK"].indexOf(r) >= 0 ? (getApp().globalData.lang = 2, this.OtherLanguagesUrl = n, this.OtherLanguagesDeal()) : (getApp().globalData.lang = 3, this.OtherLanguagesUrl = s, this.OtherLanguagesDeal()))
      }
      if (1 == p.globalData.wallet && 1019 == p.globalData.scene) {
        var c = wx.tcUtil.batchGetStorageSync(["common_choose_language", "common.home.chooseLanguage", "common.home.chooseLanguageEN"]),
          h = c[0] || "",
          l = c[1],
          m = c[2],
          g = i.language || "",
          u = ["zh", "zh_CN"].indexOf(g) < 0,
          f = ["zh_TW", "zh_HK"].indexOf(g) >= 0,
          b = u && !f;
        if (h || (f && 1 == l ? h = 2 : b && 1 == m && (h = 3)), h) {
          var v = !1;
          switch (getApp().globalData.lang = h, h) {
            case 1:
              break;
            case 2:
              this.OtherLanguagesUrl = n, this.OtherLanguagesDeal(), v = !0;
              break;
            case 3:
              this.OtherLanguagesUrl = s, this.OtherLanguagesDeal(), v = !0
          }
          if (v) return void this.getEventTracker(0)("历史选择国际站用户", "选择版本：".concat(h));
          this.dealCareMode()
        } else u && (f && !l || b && !m) ? f ? wx.showModal({
          title: "溫馨提示",
          content: "基於您當前WeChat的語言環境，請選擇是否切換繁體中文版本？",
          confirmText: "是",
          confirmColor: "#666666",
          cancelColor: "#666666",
          cancelText: "否",
          success: function(e) {
            d.commonVm.hasHandlePage = !0, e.confirm ? (getApp().globalData.lang = 2, t.OtherLanguagesUrl = n, t.OtherLanguagesDeal(), wx.setStorage({
              key: "common.home.chooseLanguage",
              data: 1
            })) : e.cancel ? (wx.setStorage({
              key: "common.home.chooseLanguage",
              data: 2
            }), t.dealCareMode()) : t.dealCareMode(), t.getEventTracker(0)("语言切换弹窗", "场景值:".concat(p.globalData.scene, "^操作:").concat(e.confirm ? "是" : "否"))
          },
          showCancel: !0,
          fail: function() {
            t.dealCareMode()
          }
        }) : wx.showModal({
          title: "Tips",
          content: "According to your language setting, do you prefer continue with English service?",
          confirmText: "Yes",
          confirmColor: "#666666",
          cancelColor: "#666666",
          cancelText: "No",
          success: function(e) {
            d.commonVm.hasHandlePage = !0, e.confirm ? (getApp().globalData.lang = 3, t.OtherLanguagesUrl = s, t.OtherLanguagesDeal(), wx.setStorage({
              key: "common.home.chooseLanguageEN",
              data: 1
            })) : e.cancel ? (wx.setStorage({
              key: "common.home.chooseLanguageEN",
              data: 2
            }), t.dealCareMode()) : t.dealCareMode(), t.getEventTracker(0)("语言切换弹窗", "场景值:".concat(p.globalData.scene, "^操作:").concat(e.confirm ? "是" : "否"))
          },
          showCancel: !0,
          fail: function() {
            t.dealCareMode()
          }
        }) : this.dealCareMode()
      } else this.dealCareMode()
    }
    this.dealTab(e), p.globalData.homeTravel.shareUrl = e.shareUrl || "", this.selfData.optionsTab = e.tab || "", d.trainVm.loadOptions = e, this.setState({
      wxrefid: k,
      homeLoadIndex: this.data.homeLoadIndex + 1,
      isPhoneX: "iPhone" === i.brand && /unknown|iPhone X/.test(i.model)
    }), H.push(this.data.active);
    var w = this.data.active;
    0 == w ? (this.trainTabEvent(), d.commonVm.mitt.off("bus_card_hbinfo").on("bus_card_hbinfo", (function(e) {
      t.setData({
        busHBInfo: e
      })
    }), !0)) : 1 == w ? this.flightTabEvent() : 2 == w ? this.busTabEvent(e) : 3 == w ? this.hotelTabEvent(!0) : 33 == w && this.usecarTabEvent(e), this.hotelPageInit({
      type: 1
    });
    var x = this.data,
      A = x.active,
      S = x.trainActive,
      D = x.flightActive,
      T = x.busActive,
      C = x.hotelActive,
      I = x.sceneryActive,
      V = {
        active: A,
        trainActive: S,
        flightActive: D,
        busActive: T,
        hotelActive: C,
        sceneryActive: I
      };
    wx.tcUtil.getUser().unionId ? (a.getTopadvert(V), 3 != A && a.getNotice(V), a.getOpeicon(V), a.getPubicon(), a.getTabTip(), a.getTabmark(), a.getEquityPool()) : y.getUnionid((function() {
      a.getTopadvert(V), 3 != A && a.getNotice(V), a.getOpeicon(V), a.getPubicon(), a.getTabTip(), a.getTabmark(), a.getEquityPool()
    }), (function() {}), !1, !0), y.getUnionid((function() {
      t.getTopIcons(), t.getSearchIcons(), a.getTripCard(), 3 == A ? t.getScreen(V) : (t.fastEntry((function() {
        t.getScreen(V)
      })), t.getHotelTabCityMark()), a.payPushEnter(e), a.getOrdersummary(), a.setState({
        showRetain: !0
      }), wx.nextTick((function() {
        a.initRetainPop()
      }))
    }), (function() {}), !1, !0), this.firstTabEvent()
  },
  fastEntry: function(e) {
    var t = this;
    return o(i().mark((function a() {
      var o, n, s, r;
      return i().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (a.prev = 0, (o = wx.getStorageSync("exitPageInfo") || {}).data) {
              a.next = 4;
              break
            }
            return a.abrupt("return", void e());
          case 4:
            if (n = o.time || "", s = o.data.tab, o.hasOwnProperty(s)) {
              a.next = 14;
              break
            }
            a.t0 = o.data.project, a.next = "火车票" === a.t0 ? 9 : "机票" === a.t0 ? 11 : "酒店详情页" === a.t0 || "酒店" === a.t0 ? 13 : 14;
            break;
          case 9:
            return s = 0, a.abrupt("break", 14);
          case 11:
            return s = 1, a.abrupt("break", 14);
          case 13:
            s = 3;
          case 14:
            if (!(Date.now() - n < 18e5 && t.data.active == s)) {
              a.next = 25;
              break
            }
            return r = o.data, a.next = 18, wx.tcCommon.getPrivacyAuthorization(1);
          case 18:
            if (!a.sent.agree) {
              a.next = 22;
              break
            }
            wx.showModal({
              showCancel: !0,
              title: "温馨提示",
              content: r.content,
              cancelText: r.cancelText || "不用了",
              confirmText: r.confirmText || "继续查看",
              complete: function(a) {
                if (d.commonVm.hasHandlePage = !0, a.confirm) {
                  var i = r.dateKey;
                  i && r.query[i] && wx.tcDate(r.query[i]) < wx.tcDate(wx.tcDate().format()) && (r.query[i] = wx.tcDate().add(1, "d").format()), wx.navigateTo({
                    url: "/" + r.path + "?" + wx.tcUtil.JsonToQuery(r.query)
                  }), v.ev("page/home/index/index", 2e3, "列表页弹屏引导", "当前tab:".concat(_[t.data.active], "^弹屏项目:").concat(r.project, "^操作:继续查看"), I, "点击")
                } else e(), v.ev("page/home/index/index", 2e3, "列表页弹屏引导", "当前tab:".concat(_[t.data.active], "^弹屏项目:").concat(r.project, "^操作:不用了"), I, "点击")
              }
            }), v.ev("page/home/index/index", 2e3, "列表页弹屏引导", "当前tab:".concat(_[t.data.active], "^弹屏项目:").concat(r.project, "^操作:"), I, "曝光"), a.next = 23;
            break;
          case 22:
            e();
          case 23:
            a.next = 26;
            break;
          case 25:
            e();
          case 26:
            a.next = 31;
            break;
          case 28:
            a.prev = 28, a.t1 = a.catch(0), e();
          case 31:
            wx.removeStorage({
              key: "exitPageInfo"
            });
          case 32:
          case "end":
            return a.stop()
        }
      }), a, null, [
        [0, 28]
      ])
    })))()
  },
  firstTabEvent: function() {
    var e = getApp().globalData,
      t = e.wallet,
      a = e.scene,
      i = this.data.hotelTabFirst ? "酒店" : "火车票",
      o = {
        0: "火车票",
        1: "机票",
        2: "汽车票",
        3: "酒店",
        24: "门票",
        33: "打车"
      } [this.data.active] || "",
      n = "";
    switch (this.data.active) {
      case 1:
        n = ["国内机票", "国际机票", "特价机票", "多程", "往返"][this.data.flightActive];
        break;
      case 3:
        n = ["国内酒店", "国际酒店", "民宿", "钟点房"][this.data.hotelActive];
        break;
      case 2:
        n = ["汽车票", "船票", "巴士快线", "机场巴士", "城际巴士"][this.data.busActive];
        break;
      case 33:
        n = ["接送机", "接送火车", "打车", "顺风车", "租车"][this.data._usecarActive]
    }
    d.commonVm.ubtEvent("", "公共", "进入小程序", "^场景值:".concat(a, "^wallet:").concat(t, "^第一tab:").concat(i, "^选中tab:").concat(o, "^二级tab:").concat(n, "^"), wx.tcNowPath || "冷启动")
  },
  dealTab: function(e) {
    var t = wx.tcUtil.batchGetStorageSync(["home-lasttab", "home-flightActive", "home-busActive", "home-sceneryActive", "home-hotelActive"]),
      a = t[0],
      i = t[1] || 0,
      o = t[2] || 0,
      n = t[3] || 0,
      s = t[4] || 0,
      r = -1,
      c = 0,
      h = 1,
      l = p.globalData.wallet;
    if (1 == l) {
      var m = 1 * a || 0;
      if ("1019" == p.globalData.scene && 1 == e.wallet && 1 != e.isSwitch && !e.hasOwnProperty("tab")) {
        var g = 0;
        m < 2 && (g = m), m = g, e.tab = g, p.globalData.hometab = ""
      }
      h = e.tab - 1 + 2 || (p.globalData.hometab || 0 === p.globalData.hometab ? p.globalData.hometab - 1 + 2 : "") || m - 1 + 2 || 1
    } else {
      console.log(e.tab, "- ---");
      var u = 4;
      e.hasOwnProperty("tab") || 0 != T ? e.hasOwnProperty("tab") || (u = p.homeComInfo.home_last_tab - 1 + 2) : e.tab = 3, h = e.tab - 1 + 2 || (p.globalData.hometab || 0 === p.globalData.hometab ? p.globalData.hometab - 1 + 2 : "") || u
    }
    var f = 0,
      b = h -= 1;
    try {
      wx.setStorage({
        data: h,
        key: "home-lasttab"
      }), getApp().homeComInfo.home_last_tab = h
    } catch (e) {}
    switch (1 * h) {
      case 0:
        f = 0, c = 0;
        break;
      case 35:
        f = 0, c = 1;
        break;
      case 1:
        f = 1, 1 == e.tab && (i = 0), b = [1, 5, 23, 27, 30][i];
        break;
      case 2:
        f = 2, 2 == e.tab && (o = 0), b = [2, 4, "", 41, 42][o] || 2;
        break;
      case 3:
        f = 3, 3 == e.tab ? s = 0 : 0 != s && (b = 1 == s ? 6 : 7);
        break;
      case 4:
        f = 2, o = 1;
        break;
      case 25:
        f = 2, o = 0;
        break;
      case 41:
        f = 2, o = 3;
        break;
      case 42:
        f = 2, o = 4;
        break;
      case 5:
        f = 1, i = 1;
        break;
      case 6:
        f = 3, s = 1;
        break;
      case 7:
        f = 3, s = 2;
        break;
      case 23:
        f = 1, i = 2;
        break;
      case 27:
        f = 1, i = 3;
        break;
      case 30:
        f = 1, i = 4;
        break;
      case 24:
        f = 24, b = 0 == n ? 28 : 29;
        break;
      case 28:
        f = 24, n = 0;
        break;
      case 29:
        f = 24, n = 1;
        break;
      case 26:
        f = 3, s = 3;
        break;
      case 31:
        f = 33, r = 0;
        break;
      case 32:
        f = 33, r = 1;
        break;
      case 33:
        f = 33;
        break;
      case 37:
        f = 3, s = 0;
        break;
      case 38:
        f = 33, r = 2;
        break;
      case 40:
        f = 33, r = 4
    }
    if (0 === f) {
      var v = d.trainVm.storage.trainTab;
      c = d.trainVm.getTrainActive(v, c)
    }
    3 == f && 4 == s && (s = 0), this.setState({
      trainActive: c,
      flightActive: i,
      busActive: o,
      sceneryActive: n,
      hotelActive: s,
      usecarActive: r,
      active: f,
      wallet: l
    }), 3 == f && (b = d.hotelVm.getTab(s).tab), O.push(b), d.travelVm.page(V + "?wxrefid=" + k + "&tab=" + b, P[b]), [1, 2, 3].indexOf(f) >= 0 && d.travelVm.page(V + "?wxrefid=" + k + "&tab=" + [0, 8, 10, 9][f], P[h]), 24 == f && d.travelVm.page("".concat(V, "?wxrefid=").concat(k, "&tab=24"), P[24])
  },
  onPullDownRefresh: function() {
    var e = this;
    this.tripCardEvent.remove();
    var t = this.data,
      a = {
        active: t.active,
        trainActive: t.trainActive,
        flightActive: t.flightActive,
        busActive: t.busActive,
        hotelActive: t.hotelActive,
        sceneryActive: t.sceneryActive,
        _usecarActive: t._usecarActive
      };
    this.selfData.hasGetGxAdv[this.data.active] = 0;
    var i = a;
    i.code = 2 == i.active && 2 == i.busActive ? 50 : {
      0: 10,
      1: 20,
      2: 30
    } [i.active], this.hasGetOpeicon[i.code] = !1;
    var o = this;
    y.getUnionid((function() {
      e.getTopadvert(a, !0), o.getNotice(a, 1), o.getOpeicon(a), o.getHotelIcon(a, 1), o.getPubicon(), e.getTripCard(), e.getTabTip(), e.getTabmark(), e.FlightHot(), e.refreshClockHotelDisaster()
    }), (function(t) {
      e.stopRefresh()
    }), !1, !0), this.setState({
      pullDownRefreshIndex: this.data.pullDownRefreshIndex + 1
    })
  },
  onShow: function() {
    var e = this;
    d.commonVm.getConfigData().then((function(e) {
      var t;
      (null == e || null === (t = e.common) || void 0 === t ? void 0 : t.guiSwitch) && getApp().globalData.scene == d.commonVm.guiScene && wx.reLaunch({
        url: "/page/home/care/index?changeType=3"
      })
    }));
    var t = 0 == A++;
    d.commonVm.mitt.emit("index_onshow", {
      page: this,
      firstOnShow: t
    }), this.setState({
      pageShow: !0,
      pageShowIndex: this.data.pageShowIndex + 1
    }), this.backHomeDeal(t);
    var a = getApp().globalData.scene;
    if (t) E = a;
    else {
      if (E != a && (E = a, this.getNavHeight()), this.setShowClanguage(), (2 == this.data.tripCardObj.type || getApp().globalData.homeTripCardData.settingShow) && (this.tripCardEvent.remove(), this.getTripCard()), this.getTabTip(), this.vipTips(), this.trainOnshowHandler(), this.apphide ? this.apphide = !1 : this.bigSearchRecommend(), wx.tcUtil.getUser().unionId) {
        var i = this.data.floatData,
          o = [],
          n = [];
        for (var s in i) {
          var r = i[s],
            c = ((r || {}).Float || {}).EnName || "";
          c && (o.push(c), n.push(r))
        }
        if (o.length) {
          var m = wx.tcUtil.batchGetStorageSync(o);
          o.forEach((function(e, t) {
            "hasShow" == m[t] && n[t] && (n[t].storOpen = !1)
          }))
        }
        this.setState({
          floatData: i
        }), !this.isPureHotelTab() && this.getfloat()
      }
      this.onshowBanner(), this.refreshClockHotelDisaster(), d.hotelVm.hotelOnShow && d.hotelVm.hotelOnShow(), this.data.showBackRetain && (this.setData({
        showBackRetain: !1
      }), setTimeout((function() {
        e.setData({
          showBackRetain1: !1
        })
      }), 500))
    }
    if (0 == T++ && 0 == D) {
      var g = Date.now() - S;
      v.ev("page/home/index/index", 2e3, "首页加载时间", g, I, "公共")
    } else wx.hideNavigationBarLoading();
    this.canShowBackApp();
    try {
      1 == this.data.active && (h.default.onShow(), l.default.onShow())
    } catch (t) {}
  },
  getNavHeight: function() {
    this.setState({
      totalNavHeight: p.globalData.hideNavBar ? 0 : p.globalData.totalNavHeightNew,
      statusBarHeight: p.globalData.statusBarHeightNew
    }), this.getMenuBtnObj(), this.getZhotelFixedObj()
  },
  apphide: !1,
  onHide: function() {
    var e, t, a = this;
    this.setState({
      pageShow: !1,
      pageHideIndex: this.data.pageHideIndex + 1
    });
    var i = this.data.active,
      o = d.commonVm.tabbarClickData ? (null === (e = d.commonVm.tabbarClickData) || void 0 === e || null === (t = e.item) || void 0 === t ? void 0 : t.order) + 1 : "-";
    setTimeout((function() {
      if (p.globalData.appShow) {
        if (d.commonVm.hasHandlePage) {
          var e = getCurrentPages() || {},
            t = e[e.length - 1] || {},
            n = t.route || "unknown";
          d.commonVm.isTabbarPage(n) ? v.ev("page/home/index/index", 2e3, "首页渗透", "^底部tab切换^".concat(n, "^当前tab:").concat(_[i], "^位置值:").concat(o, "^"), I, "公共") : v.ev("page/home/index/index", 2e3, "首页渗透", "^跳转内页^".concat(n, "^当前tab:").concat(_[a.data.active], "^").concat(t.data.src || t.data.url || "", "^"), I, "公共")
        }
      } else a.apphide = !0, v.ev("page/home/index/index", 2e3, "首页渗透", "^退出小程序^退出^当前tab:".concat(_[a.data.active], "^"), I, "公共", "", "", "", "", "", "", "", !0)
    }), 1e3);
    try {
      1 == this.data.active && (h.default.onHide(), l.default.onHide())
    } catch (i) {}
  },
  onUnload: function() {
    var e, t;
    r.default.disposeSkin(this);
    var a = this.data.active,
      i = d.commonVm.tabbarClickData ? (null === (e = d.commonVm.tabbarClickData) || void 0 === e || null === (t = e.item) || void 0 === t ? void 0 : t.order) + 1 : "-";
    setTimeout((function() {
      if (d.commonVm.hasHandlePage) {
        var e = ((getCurrentPages() || {})[0] || {}).route || "unknown";
        v.ev("page/home/index/index", 2e3, "首页渗透", "^底部tab切换^".concat(e, "^当前tab:").concat(_[a], "^位置值:").concat(i, "^"), I, "公共")
      }
    }), 1e3), d.hotelVm.onUnload()
  },
  requireAsync: function(e, t) {
    d.commonVm.isDevtools() && !t || w.requireJsAsync({
      path: e,
      cb: t
    })
  },
  onReady: function() {
    var e = this;
    if (d.hotelVm.trace(2), this.setState({
        pageReady: !0
      }), this.bigSearchRecommend(), setTimeout((function() {
        N.trigger()
      }), 20), 0 == D++) {
      var t = Date.now() - S;
      v.ev("page/home/index/index", 2e3, "首页ready时间", t, I, "公共")
    }
    wx.hideNavigationBarLoading();
    try {
      1 == this.data.active && l.default.onReady(), d._wx._apiTime.send(), d.commonVm.preloadManager((function(t) {
        console.log("->首页预加载执行-<"), e.requireAsync("/page/home/ordernew/test.js"), e.requireAsync("/page/home/my/test.js"), e.requireAsync("/page/home/mallstore/util/util.js"), e.requireAsync("/page/pubBusiness/config.js"), e.loadsubpkg(), !e.data.hotelLoadCom && e.setState({
          hotelLoadCom: !0
        }), wx.preloadSkylineView && wx.preloadSkylineView()
      }))
    } catch (e) {
      console.log(e)
    }
  },
  loadsubpkg: function() {
    switch (this.data.active) {
      case 0:
        break;
      case 1:
        this.requireAsync("/page/iflight/flightList/traceUtil/book1.js"), this.requireAsync("/page/flightcommon/async/preload.js"), this.requireAsync("/page/mergeTrain/wisdomcomponets/common/common.js"), this.requireAsync("/page/flight/sky/common/homepreload.js");
        break;
      case 3:
        this.preloadHotelMod();
        break;
      case 2:
        this.requireAsync("/page/newbus/src/common/helpers/index.js");
        break;
      case 24:
        this.requireAsync("/page/top/utils/track.js");
        break;
      case 33:
        this.requireAsync("/page/newusecar/config/env.js")
    }
  },
  preloadHotelMod: function() {
    var e = this;
    d.commonVm.isDevtools() || (w.getRequestCount() < 9 ? wx.tn.AsyncModWrap.startLoad(100) : setTimeout((function() {
      e.preloadHotelMod()
    }), 500))
  },
  innerRefId: "",
  backHomeDeal: function(e) {
    var t = getApp().globalData.homeOptions || {},
      a = t.tab;
    if (null == a && (a = p.globalData.hometab), a || 0 === a) {
      p.globalData.hometab = void 0;
      var i = 0,
        o = wx.tcUtil.batchGetStorageSync(["home-flightActive", "home-busActive", "home-sceneryActive", "home-hotelActive"]),
        n = d.trainVm.storage.trainActive,
        s = o[0] || 0,
        r = o[1] || 0,
        c = o[2] || 0,
        h = o[3] || 0,
        l = -1;
      switch (24 == t.tab && (d.travelVm.innerRefid = t.innerRefid || t.wxrefid || ""), 1 * a) {
        case 0:
          i = 0, n = 0;
          break;
        case 35:
          i = 0, n = 1;
          break;
        case 1:
          i = 1, s = 0;
          break;
        case 2:
        case 25:
          i = 2, r = 0;
          break;
        case 3:
          i = 3, h = 0;
          break;
        case 4:
          i = 2, r = 1;
          break;
        case 5:
          i = 1, s = 1;
          break;
        case 6:
          i = 3, h = 1;
          break;
        case 7:
          i = 3, h = 2;
          break;
        case 41:
          i = 2, r = 3;
          break;
        case 42:
          i = 2, r = 4;
          break;
        case 23:
          i = 1, s = 2;
          break;
        case 27:
          i = 1, s = 3;
          break;
        case 24:
          i = 24;
          break;
        case 28:
          i = 24, c = 0;
          break;
        case 29:
          i = 24, c = 1;
          break;
        case 26:
          i = 3, h = 3;
          break;
        case 30:
          i = 1, s = 4;
          break;
        case 31:
          i = 33, l = 0;
          break;
        case 32:
          i = 33, l = 1;
          break;
        case 33:
          i = 33;
          break;
        case 37:
          i = 3, h = 4;
          break;
        case 38:
          i = 33, l = 2
      }
      if (0 === i) {
        var m = d.trainVm.storage.trainTab;
        n = d.trainVm.getTrainActive(m, n)
      }
      3 == i && 4 == h && (h = 0), this.selfData.optionsTab = a;
      try {
        wx.setStorage({
          key: "home-lasttab",
          data: a
        }), getApp().homeComInfo.home_last_tab = a, wx.setStorage({
          key: "home-busActive",
          data: r
        }), wx.setStorage({
          key: "home-sceneryActive",
          data: c
        }), wx.setStorage({
          key: "home-hotelActive",
          data: h
        }), wx.setStorage({
          key: "home-flightActive",
          data: s
        })
      } catch (e) {}
      if (this.setState({
          trainActive: n,
          flightActive: s,
          busActive: r,
          sceneryActive: c,
          usecarActive: l
        }), this.setActive("", i + ""), h != this.data.hotelActive) {
        var g = d.hotelVm.getTab(h).tab;
        this.setHotel("", g)
      }
    }
    if (1 == t.isfromfight) {
      var u = t.IgoCity,
        f = t.IbackCity,
        b = t.IbcDate || this.selfData.IbcDate;
      this.selfData.IbcDate = b, this.setState({
        IsDTime: w.format(w.parseDate(b), "MM月dd日"),
        IsDTimeFull: w.format(w.parseDate(b), "yyyy-MM-dd"),
        InDay: w.nearDay(b),
        IgoCity: {
          CityName: u.CityName || this.data.IgoCity.CityName,
          CityCode: u.CityCode || this.data.IgoCity.CityCode,
          ShowName: u.CityName || this.data.IgoCity.CityName,
          type: u.type || this.data.IgoCity.type
        },
        IbackCity: {
          CityName: f.CityName || this.data.IbackCity.CityName,
          CityCode: f.CityCode || this.data.IbackCity.CityCode,
          ShowName: f.CityName || this.data.IbackCity.CityName,
          type: f.type || this.data.IbackCity.type
        }
      }), this.getStartCityTime(), this.getEndCityTime(), this.FlightHot()
    }
    t.of && (p.globalData.hotelOf = t.of);
    var v = JSON.stringify(t.choosedGift || {});
    "{}" != v && d._wx.setStorageSync("flight_gift_banner", v), this.innerRefId = t.innerRefId || this.innerRefId || "", this.dealBusOpt(t), this.flightLoadOptions(t), this.setSFlightStartCity(t), this.setMinsuCallBack(t), this.setZHotelCallBack(t), this.setHotelTabCallBack(t), d.trainVm.trainLoadOptions(t), !e && d.busVm.onShow(t), !e && this.toSetFlightHomeData(), d.usecarVm && d.usecarVm.handleH5BackData && d.usecarVm.handleH5BackData(t), p.globalData.homeOptions = {}
  },
  bCodeDeal: function(e) {
    var t = this;
    return new Promise((function(a, i) {
      var o = decodeURIComponent(e.scene);
      o.indexOf("id=") >= 0 ? w.requestData({
        url: x.GetAppQrCodePath + "?" + o,
        data: {
          length: 15,
          platid: 501
        },
        timeout: 6e3,
        canDomainDemotion: !0,
        success: function(e) {
          if (e.data) {
            e.data.Path && e.data.Path.indexOf("page/home/index/index") < 0 ? (N.listen((function() {
              t.navigateToDeal(e.data.Path)
            })), a({
              shareUrl: 1
            })) : e.data.PathJson && a(e.data.PathJson);
            var i = e.data.PathJson || {},
              o = i.sharetUrl || i.shareUrl || "",
              n = i.outrefid || i.wxrefid || i.refid || "";
            if (!n && o) {
              var s = wx.tcUtil.QueryToJson(b.split("?")[1] || "");
              n = s.outrefid || s.wxrefid || s.refid || ""
            }
            wx.tcUtil.getApp().appGlobalEvent.emit("outrefid", n)
          } else a({})
        },
        fail: function() {
          a({})
        }
      }) : 0 == o.indexOf("/page/") && o.indexOf("page/home/index/index") < 0 ? (a({}), t.navigateToDeal(o)) : a({})
    }))
  },
  indexPageScroll: function(e, t) {
    d.commonVm.pageScrollTop = e.detail.scrollTop, this.onPageScroll(e.detail, t)
  },
  indexPageScrollToLower: function(e) {
    var t = this.data,
      a = t.active,
      i = t.trainActive,
      o = t.trainMulActive,
      n = t.fTabsActive,
      s = t.fassionIndex;
    (0 == a && (14 == i || 14 == o) || 1 == a && n == s) && this.setState({
      scrollToLowerIndex: this.data.scrollToLowerIndex + 1
    })
  },
  indexPageScrollToUpper: function(e) {
    d.hotelVm.hotelFeedRestPin && d.hotelVm.hotelFeedRestPin()
  },
  indexRefresh: function() {
    var e = this;
    this._freshing || (this._freshing = !0, setTimeout((function() {
      e.setState({
        triggered: !1
      }), e._freshing = !1
    }), 2e3), this.onPullDownRefresh())
  },
  stopRefresh: function() {
    this._freshing && this.setState({
      triggered: !1
    })
  },
  onPageScroll: wx.tcUtil.debounce((function(e) {
    var t = this.data,
      a = t.active,
      i = t.showBackTop,
      o = t.trainActive,
      n = t.trainMulActive,
      s = t.showDiscoverToTop,
      r = t.fTabsActive,
      c = t.fassionIndex,
      h = t.newTravelVer,
      l = e.scrollTop;
    if (24 == a) {
      this.judgeScrolling();
      var m = l > 1e3;
      if (m === i) return;
      if (this.setState({
          showBackTop: m
        }), m && h) {
        var g = (p.globalData.homeTravel || {}).storage.sCity,
          u = void 0 === g ? {} : g;
        d.commonVm.ubtEvent("门票首页-同程小程序", "exposure", "回到顶部", {
          "sel-cityname": u.name || "",
          "sel-cityid": u.id || ""
        })
      }
    }
    if (0 == a && (14 == o || 14 == n) || 1 == a && r == c) {
      var f = l > 2e3;
      if (f === s) return;
      this.setState({
        showDiscoverToTop: f
      })
    }
  }), 150, {
    trailing: !0
  }),
  judgeScrolling: function() {
    var e = this;
    this.data.newTravelVer && !this.data.travelDataEmpty && (this.data.hideTravelTip || this.setData({
      hideTravelTip: !0
    }), this.judgeScrollTimer && clearTimeout(this.judgeScrollTimer), this.judgeScrollTimer = setTimeout((function() {
      e.setData({
        hideTravelTip: !1
      })
    }), 800))
  },
  handleShareAB: function() {
    var e = this,
      t = "20250724_XCXhomeshare";
    y.getAbTesting([t], (function(a) {
      e.setState({
        homeShareAB: a[t]
      })
    }))
  },
  onShareAppMessage: function(e) {
    var t = this;
    if ("button" == (null == e ? void 0 : e.from)) {
      var a = e.target && e.target.dataset,
        i = a && (a.shareInfo || a.shareinfo);
      if (i && i.title && i.path) return i
    }
    var o = "/page/home/index/index?tab=" + this.data.active,
      n = "同程旅行超级省，上亿用户都在用的小程序";
    if (d.commonVm.topShareAB && (o = d.commonVm.urlAddParams(o, {
        fromtopshareab: d.commonVm.topShareAB,
        wxrefid: {
          A: "2000257250",
          B: "2000257251",
          Z: "2000257248"
        } [d.commonVm.topShareAB] || ""
      }), d.commonVm.ubtEvent("", "公共", "分享功能", "^发起分享^首页tab:".concat(this.data.active, "^实验组别:").concat(d.commonVm.topShareAB, "^"))), "skyline" == this.renderer && "A" == this.data.homeShareAB) {
      var s = new Promise((function(e) {
        var a = t.selectComponent("#snapshotShare");
        a && a.share && a.share ? a.share({
          complete: function(t) {
            console.log(t), e({
              title: t.title || n,
              path: o,
              imageUrl: t && t.shareUrl || ""
            })
          }
        }) : e({
          title: n,
          path: o
        })
      }));
      return {
        title: n,
        path: o,
        promise: s
      }
    }
    return {
      title: n,
      path: o
    }
  },
  setHotelUrl: function(e) {
    -1 == e.indexOf("?") && (e += "?"), e += "&ref=wxqbh5";
    var t = encodeURIComponent;
    return e = "https://x.elong.com/authorize/weixin/code/?backUrl=".concat(t(e), "&ticket={0}&from=tc"), e = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wxf5f19f298d69d701&redirect_uri=".concat(t(e), "&response_type=code&scope=snsapi_base#wechat_redirect"), "https://wx.17u.cn/wxinfo/wxmember/RedirectTicketToEl?url=" + t(e).replace("%257B0%257D", t("{0}"))
  },
  setActive: function(e, t) {
    var a = this,
      i = this.data.active;
    if (e && e.detail && (i = 1 * e.detail.index), void 0 !== t && (i = 1 * t), i == this.data.active && H.indexOf(i) >= 0) return this.getEventTracker()("点击当前tab", "".concat(_[i] || "")), !1;
    var o = this.data.active,
      s = _[i] || "",
      r = _[this.data.active] || "";
    e && this.getEventTracker()("头部切换", "".concat(s, "^切换前:").concat(r, "^").concat(this.data.tabFold ? "tab收起" : "tab展开"));
    try {
      var c = this.data.tabList.filter((function(e) {
        return e.index == i
      }))[0];
      e && d.commonVm.ubtEvent("", "点击", "头部一级tab", "^".concat(c.name, "^"))
    } catch (e) {}
    e && 3 == i && d.hotelVm.ubtEvent({
      category: "国内酒店-首页",
      label: "酒店",
      ch: "hotel_home"
    }), e && M("头部", "0_1", "头部切换", "0_1_1", "当前项目:".concat(r, "^切换项目:").concat(s)), 3 == this.data.active && this.xlog.send("home_tab_hotel_othertab");
    var h = this.data.tabFold ? "skyline" == this.renderer ? this.maxDistance.value : d.commonVm.tabScrollTop : 0;
    this.goPageTop(h, 1);
    setTimeout((function() {
      ! function() {
        a.setState({
          active: i,
          setActiveIndex: a.data.setActiveIndex + 1
        }), 1 == i && a.getStartCityTime(), 2 == i && (d.busVm.busShowPageName = "", a.getBusShow()), 2 != a.data.wallet && wx.setStorage({
          data: i,
          key: "home-lasttab"
        }), getApp().homeComInfo.home_last_tab = i, (0, n.funnelLog)({
          path: "page/home/index/index",
          query: {
            tab: i
          }
        }), a.sinit(), a.busInit();
        var t = a.data,
          s = t.active,
          r = t.trainActive,
          c = t.flightActive,
          h = t.busActive,
          l = t.hotelActive,
          m = t.sceneryActive,
          g = t.wxrefid,
          u = {
            active: s,
            trainActive: r,
            flightActive: c,
            busActive: h,
            hotelActive: l,
            sceneryActive: m
          },
          f = a;
        if (y.getUnionid((function() {
            f.selfData.hasGetNotice[s] || 3 != s && f.getNotice(u), f.getTopadvert(u), f.getOpeicon(u), f.selfData.hasGetPubicon || f.getPubicon(), f.getScreen(u)
          }), (function(e) {}), !1, !0), H.indexOf(i) < 0) {
          H.push(i), d.travelVm.page("".concat(V, "?wxrefid=").concat(g, "&tab=").concat(["0", "8", "10", "9"][i] || "24"), P[i]);
          var b = "";
          0 == i ? (a.trainTabEvent(), d.commonVm.mitt.off("bus_card_hbinfo").on("bus_card_hbinfo", (function(e) {
            a.setData({
              busHBInfo: e
            })
          }), !0)) : 1 == i ? (a.flightTabEvent(), b = [1, 5, 23, 27, 30][c] || "") : 2 == i ? (a.busTabEvent(), b = [2, 4, 25, 41, 42][h] || "") : 3 == i ? (a.hotelTabEvent(), b = [3, 6, 7][l] || "") : 24 == i ? b = [28, 29][m] || "" : 33 == i && (a.usecarTabEvent(), b = 33), b && (O.push(b), d.travelVm.page("".concat(V, "?wxrefid=").concat(g, "&tab=").concat(b), P[b])), setTimeout((function() {
            a.loadsubpkg()
          }), 2e3)
        } else 3 == i && y.checksessiontoken().then((function(e) {})).catch((function(e) {})), 1 == a.data.active && 1 == a.data.flightActive && a.previousSearch();
        0 == i ? a.resetTrainCity() : 1 == i && a.resetflightcity();
        var v = a.data.hotelTabMark,
          w = v.ab,
          x = v.type,
          A = v.name;
        if (4 == x && e && a.setMarkStorage(e), 3 == i && (2 == x || 3 == x)) {
          var S = a.getFirstTabName({
            active: o
          });
          a.setState({
            hotelTabMark: {
              type: 4
            }
          }), d.commonVm.ubtEvent("", "点击", "交叉角标", "^实验组[".concat(w, "]^角标城市[").concat(A, "]^当前tab[").concat(S, "]^"))
        }
        setTimeout((function() {
          a.bigSearchRecommend()
        }), 100), p.globalData.serviceAbnormal.event(), a.hotelPageInit({
          type: 2,
          newActive: s,
          oldActive: o
        }), a.showLangugeEvent(), a.comCallBack && a.comCallBack(i)
      }()
    }), h ? 100 : 0)
  },
  setTrainActive: function(e) {
    var t, a = e.detail.trainActive;
    if (a != this.data.trainActive) {
      this.setState({
        trainActive: a
      }), d.trainVm.setStorage({
        trainActive: a
      }), t = 1 * a == 1 ? 35 : 0, 2 != this.data.wallet && wx.setStorage({
        data: t,
        key: "home-lasttab"
      }), getApp().homeComInfo.home_last_tab = t;
      var i = {
        active: this.data.active,
        trainActive: this.data.trainActive,
        flightActive: this.data.flightActive,
        busActive: this.data.busActive,
        hotelActive: this.data.hotelActive,
        sceneryActive: this.data.sceneryActive
      };
      this.getOpeicon(i), this.getTopadvert(i), O.indexOf(t) < 0 && (O.push(t), d.travelVm.page(V + "?wxrefid=" + this.data.wxrefid + "&tab=" + t, P[t]))
    }
  },
  setTrainMulTabs: function(e) {
    var t = e.detail,
      a = t.opeId,
      i = t.curJsTabIndex,
      o = t.curTabName;
    if (this.setData({
        trainMulActive: i
      }), a) {
      var n = {
        active: this.data.active,
        trainActive: this.data.trainActive,
        curJsTabIndex: i,
        opeId: a,
        curTabName: o
      };
      this.getOpeicon(n)
    }
  },
  setCarCrepromise: function(e) {
    var t = e.detail.carServicepromise;
    this.setState({
      car_servicepromise: t
    })
  },
  setFlight: function(e) {
    var t = this,
      a = this.data.kindIndex,
      i = e.currentTarget.dataset.index,
      o = this.data.flightActive,
      n = this.data.flightActive;
    if (1 == i && 0 == o || 5 == i && 1 == o || 23 == i && 2 == o || 27 == i && 3 == o || 30 == i && 4 == o) return !1;
    30 != i || 1 != o && 0 != o ? 4 != o || 1 != i && 5 != i || this.changeTabFromReturn() : this.changeTabReturn(this.data.flightActive), this.setState({
      flightActive: o = {
        1: 0,
        5: 1,
        23: 2,
        27: 3,
        30: 4
      } [i] || 0
    }), 27 != i && this.getFlightRed(), this.setFlightDateTips(), this.setIFlightNumTipLayer(), 3 != o && this.getStartCityTime(), this.setFlightCabin();
    var s = this.isSearchFlightMoreCity({
        flightActive: o
      }),
      r = this.isSearchFlightMoreCity({
        flightActive: n
      });
    s || r || d.mFlightVm.switchFlightTab(o, n);
    var c = {
        1: "国内机票",
        5: "国际机票",
        23: "特价机票",
        27: "多程",
        30: "往返"
      },
      h = {
        0: "国内机票",
        1: "国际机票",
        2: "特价机票",
        3: "多程",
        4: "往返"
      };
    if (this.getEventTracker()("tab切换", c[i] + "^切换前:".concat(h[n])), M("标签", "0_3", "标签切换", "0_3_1", "当前选择:".concat({
        1: "国内机票",
        5: "国际港澳台",
        23: "特价机票",
        27: "多程",
        30: "往返"
      } [i], "^切换选择:").concat({
        0: "国内机票",
        1: "国际港澳台",
        2: "特价机票",
        3: "多程",
        4: "往返"
      } [n])), v.ev("/page/home/index/index", 2e3, "tab切换", "^tab层级:三级^切换前:".concat(h[n], "^切换后:").concat(c[i], "^"), I, "机票"), this.setMarkStorage(e), 2 != this.data.wallet) try {
      wx.setStorage({
        data: 1,
        key: "home-lasttab"
      });
      var l = this.data.flightActive;
      2 != l && 3 != l && d._wx.setStorageSync("home-flightActive", l)
    } catch (e) {}
    getApp().homeComInfo.home_last_tab = 1, O.indexOf(i) < 0 && (O.push(i), d.travelVm.page(V + "?wxrefid=" + this.data.wxrefid + "&tab=" + i, P[i])), this.FlightHot(), this.getFlightBtnLabel(), this.getFlightUnpaidOrder(), setTimeout((function() {
      t.bigSearchRecommend()
    }), 100), this.getRecommendReturn(this.data.flightActive), this.getChallengeTask(), 1 == this.data.flightActive && this.previousSearch(), this.data.flightActive;
    var m = {
      active: this.data.active,
      trainActive: this.data.trainActive,
      flightActive: this.data.flightActive,
      busActive: this.data.busActive,
      hotelActive: this.data.hotelActive,
      sceneryActive: this.data.sceneryActive
    };
    this.getOpeicon(m), this.tabShowEvent(), d.flightVm.cabinFurion && 1 == a && 0 == this.data.kindIndex && d.flightVm.setStorage({
      cabinTime: Date.now()
    }), this.flightCarEvent()
  },
  setHotel: function(e, t) {
    var i = this,
      o = e && e.currentTarget.dataset.index || t,
      n = {
        3: 0,
        6: 1,
        7: 2,
        26: 3
      } [o] || 0,
      s = +this.data.hotelActive;
    if (n === s) return !1;
    var r = d.hotelVm.getTab(s).name;
    switch (this.setState({
        hotelActive: n
      }), 1 * o) {
      case 3:
        this.getEventTracker()("tab切换", "国内酒店^切换前:".concat(r));
        break;
      case 6:
        this.getEventTracker()("tab切换", "国际酒店^切换前:".concat(r));
        break;
      case 7:
        this.getEventTracker()("tab切换", "钟点房^切换前:".concat(r));
        break;
      case 26:
        this.getEventTracker()("tab切换", "民宿^切换前:".concat(r))
    }
    if (e && this.setMarkStorage(e), 0 != n) {
      var c = d.hotelVm.getTab(),
        h = c.name,
        l = c.ch;
      d.hotelVm.ubtEvent({
        category: "国内酒店-首页",
        label: h,
        ch: l
      })
    }
    if (e) {
      var m = d.hotelVm.getTab(s),
        g = m.category,
        u = m.ch,
        f = a({
          tabname: d.hotelVm.getTab(n).name,
          changearea: d.hotelVm.changeArea ? 1 : 0,
          changetab: d.hotelVm.changeAreaTab ? 1 : 0,
          regionid: d.hotelVm.getCityType(d.hotelVm.locInfo)
        }, d.hotelVm.eLocationType());
      d.hotelVm.ubtEvent({
        category: g,
        label: "tab切换",
        value: f,
        ch: u
      }), d.hotelVm.readyHash[n] && d.hotelVm.sendICityInfo({
        hotelActive: n
      })
    }
    2 != this.data.wallet && wx.setStorage({
      data: 3,
      key: "home-lasttab"
    }), getApp().homeComInfo.home_last_tab = 3, d._wx.setStorageSync("home-hotelActive", this.data.hotelActive), O.indexOf(o) < 0 && (O.push(o), d.travelVm.page(V + "?wxrefid=" + k + "&tab=" + o, P[o])), setTimeout((function() {
      i.bigSearchRecommend()
    }), 100), this.setHotelActiveFn(e, n, s), this.hotelPageInit({
      type: 3,
      newHotelActive: n,
      oldHotelActive: s
    })
  },
  setBusActive: function(e, t) {
    var a, i = this;
    if (e && e.currentTarget && (a = e.currentTarget.dataset.index), null != t && (a = +t), 2 == a && 0 == this.data.busActive || 4 == a && 1 == this.data.busActive) return !1;
    var o = {
        2: "汽车票",
        4: "船票",
        41: "机场巴士",
        42: "城际巴士",
        5: "顺风车"
      },
      n = ["汽车票", "船票", "", "机场巴士", "城际巴士", "顺风车"];
    if (this.getEventTracker()("tab切换", (o[a] || "") + "^切换前:" + n[this.data.busActive]), 5 != a) {
      try {
        var s = {
          refid: k,
          openid: wx.tcUtil.getUser().openId || "",
          "切换前tab": n[this.data.busActive],
          "切换后tab": o[a]
        };
        d.commonVm.ubtEvent("", "汽车票", "二级tab切换", s)
      } catch (e) {}
      if (this.setState({
          busActive: {
            2: 0,
            4: 1,
            41: 3,
            42: 4
          } [a] || 0
        }), 2 != this.data.wallet) try {
        wx.setStorage({
          data: 2,
          key: "home-lasttab"
        }), d._wx.setStorageSync("home-busActive", this.data.busActive)
      } catch (e) {}
      getApp().homeComInfo.home_last_tab = 2, O.indexOf(a) < 0 && (O.push(a), d.travelVm.page(V + "?wxrefid=" + k + "&tab=" + a, P[a])), this.setMarkStorage(e), this.sinit(), this.busInit();
      var r = {
        active: this.data.active,
        trainActive: this.data.trainActive,
        flightActive: this.data.flightActive,
        busActive: this.data.busActive,
        hotelActive: this.data.hotelActive,
        sceneryActive: this.data.sceneryActive
      };
      this.getOpeicon(r), setTimeout((function() {
        i.bigSearchRecommend()
      }), 100)
    } else wx.navigateTo({
      url: "/page/newusecar/sfcIndex/sfcIndex?refId=2000460703&wxrefid=2000460703"
    })
  },
  a: function() {
    wx.stopPullDownRefresh()
  },
  listSetHomeDate: function(e) {
    var t = this,
      a = new Date;
    switch (e.type) {
      case 0:
        e.fromDate && d.trainVm.toSetTrainStartDate(e.fromDate);
        break;
      case 1:
        this.toSetFlightHomeData(!0);
        var i = getApp().globalData.flight;
        if (e.fromDate) try {
          var o = e.fromDate;
          t.selfData.bcDate = o, t.setState({
            sDTime: w.format(w.parseDate(o), "MM月dd日"),
            sDTimeFull: w.format(w.parseDate(o), "yyyy-MM-dd"),
            nDay: w.nearDay(o)
          }), i.storage.bcDate = o, i.methods.setStorage()
        } catch (e) {}
        e.flightABCArr && t.setState({
          GATselectACBArr: e.flightABCArr
        }), t.getEndCityTime(!0);
        break;
      case 2:
        if (this.toSetFlightHomeData(!0), i = getApp().globalData.flight, e.fromDate) try {
          var n = e.fromDate;
          0 == this.data.flightActive ? (t.selfData.bcDate = n, t.setState({
            sDTime: w.format(w.parseDate(n), "MM月dd日"),
            sDTimeFull: w.format(w.parseDate(n), "yyyy-MM-dd"),
            nDay: w.nearDay(n)
          }), i.storage.bcDate = n) : (t.selfData.IbcDate = n, t.setState({
            IsDTime: w.format(w.parseDate(n), "MM月dd日"),
            IsDTimeFull: w.format(w.parseDate(n), "yyyy-MM-dd"),
            InDay: w.nearDay(n)
          }), i.storage.IbcDate = n), i.methods.setStorage()
        } catch (e) {}
        e.flightABCArr && t.setState({
          selectACBArr: e.flightABCArr
        }), t.getEndCityTime(!0);
        break;
      case 3:
        e.fromDate && (t.selfData.bdateStr = e.fromDate, t.setState({
          bshowDate: w.format(e.fromDate, "MM月dd日"),
          bweek: w.format(e.fromDate, "ww"),
          bdiff: t.dateDiff(e.fromDate, a)
        }));
        break;
      case 4:
        t.selfData.sdateStr = e.fromDate, t.setState({
          sshowDate: w.format(e.fromDate, "MM月dd日"),
          sweek: w.format(e.fromDate, "ww"),
          sdiff: t.dateDiff(e.fromDate, a)
        }), wx.setStorage({
          key: "ship_dateStr",
          data: e.fromDate
        })
    }
    this.getRecommendReturn(this.data.flightActive)
  },
  payPushEnter: function(e) {
    var t = this;
    "1043" == p.globalData.scene && e.appid && (e.transaction_id || e.out_trade_no) && d.commonVm.ajax4({
      alone: !0,
      apis: [{
        method: "payfinishlink",
        data: {
          transactionId: e.transaction_id || "",
          outTradeNo: e.out_trade_no || "",
          appId: e.appid || ""
        }
      }],
      timeout: 3e3,
      success: function(e) {
        var a = w.getJSON(e, "data.Data.payfinishlink");
        if (a && 33 != t.data.active && 24 != t.data.active) {
          var i = getApp().homeComInfo.home_last_tab;
          ["24", "28", "29", "31", "32", "33"].indexOf(i + "") < 0 && (wx.navigateTo({
            url: a
          }), v.ev("/page/home/index/index", 2e3, "支付跳转", a, I, "公共"))
        }
      }
    })
  },
  closeBackApp: function() {
    this.setState({
      hideBackApp: !0
    }), v.ev("/page/home/index/index", 2e3, this.data.backAppName, "^点击关闭^", I, "公共")
  },
  launchAppError: function(e) {
    console.log(e)
  },
  clickBackApp: function() {
    v.ev("/page/home/index/index", 2e3, this.data.backAppName, "^点击返回^", I, "公共")
  },
  canShowBackApp: function() {
    var e = this,
      t = getApp().globalData.scene,
      a = this.data.wxrefid + "";
    1069 == t ? w.requestData({
      url: "https://wx.17u.cn/xcxpubapi/config/get?key=home.back.app",
      success: function(t) {
        var i = t.data;
        (void 0 === i ? [] : i).forEach((function(t, i) {
          t.refid.indexOf(a) >= 0 && (e.setState({
            showBackApp: !0,
            backAppImg: t.img,
            backAppName: t.app
          }), v.ev("/page/home/index/index", 2e3, t.app, "^展示^", I, "公共"))
        }))
      }
    }) : this.data.showBackApp && this.setState({
      showBackApp: !1
    })
  },
  retainPop: "",
  initRetainPop: function() {
    var e = this;
    this.retainPop = this.selectComponent("#popscreen-retain"), this.retainPop && this.retainPop.init ? this.retainPop.init({
      data: {
        notLock: !0,
        projectId: 362,
        projectName: "首页挽留"
      },
      complete: function(t) {
        console.log(t, "------------------"), e.hasRetain || (t && t.isShow ? e.setState({
          retainPopHasData: !0
        }) : e.setState({
          showRetain: !1
        }))
      },
      jump: function(t) {
        p.globalData.homeRetain = Date.now(), e.hasRetain = !1, e.setData({
          showRetain: !1,
          retainPopHasData: !1
        })
      },
      close: function(t) {
        p.globalData.homeRetain = Date.now(), e.hasRetain = !1, e.setData({
          showRetain: !1,
          retainPopHasData: !1
        })
      }
    }) : this.setState({
      showRetain: !1
    })
  },
  hasRetain: !1,
  backRetain: function() {
    var e = this.retainPop.data.obj || {},
      t = e.ScreenCode;
    if (e.SubTitile.indexOf("#retain_pop") >= 0) {
      var a = "";
      if ("#retain_pop_hotel#" == e.SubTitile) {
        var i = (a = (0, s.getPageInfo)("page/hotel/pages/sky/list/index")).query || {},
          o = decodeURIComponent(i.cityname || "") || "附近";
        e.ScreenCode = t.replace("$hotel_city$", o).replace("$hotel_desc$", "酒店"), "附近" != o && (e.RedirectUrl = "/page/hotel/pages/sky/list/index?cityname=".concat(i.cityname, "&city=").concat(i.city, "&isOutLand=").concat(i.isOutLand, "&indate=").concat(i.indate, "&outdate=").concat(i.outdate, "&if=5019771&of=&ch="))
      } else if ("#retain_pop_train#" == e.SubTitile) {
        a = (0, s.getPageInfo)("page/mergeTrain/preload/list/list");
        var n = wx.tcValidate.isempty(a.query) ? {
          fromcity: "上海",
          tocity: "北京",
          date: wx.tcDate().format(),
          onlyHighRail: "0",
          BeginId: "321",
          BeginType: "0",
          BeginBizType: "",
          ArrId: "53",
          ArrType: "0",
          ArrBizType: "",
          fromCityName: "上海",
          fromCityId: "321",
          fromStationCode: "SHH",
          toCityName: "北京",
          toCityId: "53",
          toStationCode: "",
          outRefid: "",
          wxrefid: "",
          h: "9"
        } : a.query;
        wx.tcDate(n.date) - wx.tcDate().clearTime() < 0 && (n.date = wx.tcDate().format()), e.ScreenCode = t.replace("$train_city$", n.fromcity + " - " + n.tocity), e.RedirectUrl = "/".concat(a.path || "page/mergeTrain/preload/list/list", "?").concat(wx.tcUtil.JsonToQuery(n))
      } else if ("#retain_pop_flight#" == e.SubTitile) {
        var r, c = (null === (r = a = (0, s.getPageInfo)("page/flight/sky/pages/book1/book1")) || void 0 === r ? void 0 : r.query) || {},
          h = c.fromCity || c.dcn || "",
          l = c.toCity || c.acn || "",
          d = h && l ? c : {
            fromCode: "SHA",
            toCode: "PEK",
            fromCity: "上海",
            toCity: "北京",
            date: wx.tcDate().format(),
            backDate: "",
            labelid: "",
            RefId: "319527329",
            hasAirPort: "2,3",
            nametype: "0,0",
            cabin: "",
            fromcitytype: "0",
            fromcitycode: "SHA",
            tocitycode: "BJS",
            hasfx: "",
            dcn: "上海",
            acn: "北京",
            innerRefid: "",
            an: "1",
            cn: "0",
            baby: "0",
            childticket: "0,0"
          };
        h = d.fromCity || d.dcn || "", l = d.toCity || d.acn || "", wx.tcDate(d.date) - wx.tcDate().clearTime() < 0 && (d.date = wx.tcDate().format()), e.ScreenCode = t.replace("$flight_city$", h + " - " + l), e.RedirectUrl = "/".concat(a.path || "page/flight/sky/pages/obook1/book1", "?").concat(wx.tcUtil.JsonToQuery(d))
      }
      this.retainPop.setData({
        obj: e
      })
    }
    this.hasRetain = !0, this.retainPop && this.retainPop.show(), this.setData({
      showModalStatus: !1,
      appearpop: null,
      flightwrap: !1,
      "trainHBInfo.show": !1
    })
  },
  dealCareMode: function() {
    if (getApp().globalData.scene != d.commonVm.guiScene) {
      var e = this;
      y.getCareMode().then((function(e) {
        e.isCareMode ? t() : 2 == e.careModeStatus ? (v.ev("page/home/index/index", 2e3, "老年版切量弹屏", "^曝光^", I, "曝光"), wx.showModal({
          title: "温馨提示",
          content: "基于您放大了微信字体，我们可以同步提供大字版本，流程更简洁，字体更清晰哦~",
          cancelText: "不用了",
          confirmText: "确定进入",
          confirmColor: "#40c468",
          complete: function(i) {
            d.commonVm.hasHandlePage = !0, i.confirm ? (t(), y.setCareMode(1)) : (a(e.abResult), y.setCareMode(0)), v.ev("page/home/index/index", 2e3, "老年版切量弹屏", "^点击^".concat(i.confirm ? "进入长辈大字版" : "不用了", "^"), I, "点击")
          }
        })) : 0 != e.careModeStatus || "A" != e.abResult && "B" != e.abResult || a(e.abResult)
      })).catch((function(e) {}))
    }

    function t(e) {
      d.commonVm.hasHandlePage = !0, wx.reLaunch({
        url: "/page/home/care/index?changeType=2"
      })
    }

    function a(t) {
      e.setData({
        showCareSwitch: !0
      }), v.ev("/page/home/index/index", 2e3, "头部老年版入口", "^曝光^版本:".concat(t, "^"), I, "曝光")
    }
  },
  goCareMode: function() {
    wx.reLaunch({
      url: "/page/home/care/index?from=2&changeType=1"
    }), y.setCareMode(1), v.ev("/page/home/index/index", 2e3, "头部老年版入口", "^点击^版本:".concat(p.globalData.careModeAb, "^"), I, "点击")
  },
  onUserCaptureScreen: function() {
    return {
      query: ""
    }
  },
  getUsecarLocInfo: function(e) {
    var t = e && e.detail && e.detail.usecarLocInfo || null,
      a = e && e.detail && e.detail.origin,
      i = null;
    t && t.Id && t.poiName && t.Name && t.lng && (i = {
      address: t.poiName,
      fullAddress: t.poiName,
      cityId: t.Id,
      cityName: t.Name,
      lon: t.lng,
      lat: t.lat,
      locType: "GCJ02"
    }), this.setState({
      useCarLocInfo: i,
      pickupCardOrigin: a
    })
  }
}));