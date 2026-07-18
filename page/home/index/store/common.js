var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0, require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../util/index"),
  i = require("../store/util"),
  r = e(require("../../../../util/common")),
  o = e(require("../../../../util/userInfo")),
  a = e(require("../../../../util/util")),
  c = e(require("../../../../util/mitt")),
  l = require("./screen.close"),
  s = require("../util/config"),
  u = "xcx_home_common_20201229",
  p = require("./storage").storageInfo[u] || {};

function g(e) {
  return /^page\//.test(e) ? "/".concat(e) : e
}

function d(e) {
  return /^https?:\/\//.test(e)
}

function m() {
  return wx.tcUtil.getLocInfo()
}
p.screenInfo = p.screenInfo || {}, p.hasSetScreenArr = p.hasSetScreenArr || "", p.screenCloseHash = p.screenCloseHash || {}, p.topIcons = p.topIcons || f(), p.markKeys = (p.markKeys || []).slice(-100), p.menuBtnObj = p.menuBtnObj || "", p.screenImgObj = p.screenImgObj || {}, p.popLastShow = p.popLastShow || {}, p.shadowPopLastShow = p.shadowPopLastShow || {}, p.operationLastShow = p.operationLastShow || {}, p.mddCitys = p.mddCitys || [];
var S, h = null;

function y(e, n, i, o, a) {
  var c = wx.tcUtil.getPageRoute(),
    l = "微信同程入口-首页-小程序";
  if (wx.tcValidate.isObject(e)) {
    var s = t({
      pagename: c,
      productCode: 2e3
    }, e);
    s.category = s.category || l, r.default.newEv(s)
  } else r.default.ev(c, 2e3, i, o, e || l, n, "", a || "")
}

function b() {
  var e = getApp().globalData,
    t = e.wallet;
  e.scene;
  return 2 == t
}

function f() {
  var e = getApp(),
    t = wx.tcUtil.get(e, "globalData.wallet");
  return (0, i.json)(2 == t ? [{
    Id: 1062,
    ParentId: 0,
    Sorting: 1,
    Priority: 9,
    ProjectId: 201,
    SubProjectId: 0,
    OperLogo: "https://pic5.40017.cn/i/ori/18SzpLiusPC.png",
    ClickLogo: "",
    OperTitle: "民宿公寓",
    OperSubTitle: "",
    RedirectUrl: "https://x.elong.com/minsu/minsuhome?city={{pubecityid}}&ch=wx_minsu_03&ref=wxqbh5",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "minsugongyu_240629",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 1,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: "",
    CityInfoType: 3,
    CityId: -1,
    CityName: "",
    ProvinceId: -1,
    ProvinceName: "",
    IsDefault: 1,
    SplitScreen: 0,
    AllowFullScreen: 0,
    EndTime: "2025-12-31T23:59:59",
    EndTimeString: "2025-12-31 23:59:59",
    SubProjectIdSort: 0,
    SubProjectName: null,
    MessageSubStatus: 0,
    MessageSubAccount: "",
    MessageSubTemplate: [],
    MessageSubDays: 0,
    Scene: ""
  }, {
    Id: 1064,
    ParentId: 0,
    Sorting: 2,
    Priority: 9,
    ProjectId: 201,
    SubProjectId: 0,
    OperLogo: "https://pic5.40017.cn/i/ori/18PBxQFUW8o.png",
    ClickLogo: "",
    OperTitle: "钟点房",
    OperSubTitle: "",
    RedirectUrl: "/page/home/webview/webview?src=https%3A%2F%2Fx.elong.com%2Fclockhotel%2Fhotellist%3Fisnear%3D1%26pagesize%3D20%26versions%3Dtrue%26ch%3Dwxhometopnewclock%26ref%3Dwxqbh5&isSocket=hotelinnovations",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "zhongdianfang_240629",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 2,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: "",
    CityInfoType: 3,
    CityId: -1,
    CityName: "",
    ProvinceId: -1,
    ProvinceName: "",
    IsDefault: 1,
    SplitScreen: 0,
    AllowFullScreen: 0,
    EndTime: "2025-12-31T23:59:59",
    EndTimeString: "2025-12-31 23:59:59",
    SubProjectIdSort: 0,
    SubProjectName: null,
    MessageSubStatus: 0,
    MessageSubAccount: "",
    MessageSubTemplate: [],
    MessageSubDays: 0,
    Scene: ""
  }, {
    Id: 1066,
    ParentId: 0,
    Sorting: 3,
    Priority: 9,
    ProjectId: 201,
    SubProjectId: 0,
    OperLogo: "https://pic5.40017.cn/i/ori/1uXnY3OeO9W.png",
    ClickLogo: "",
    OperTitle: "酒店套餐",
    OperSubTitle: "",
    RedirectUrl: "/page/hotel/pages/inlandnew/vitalviews/newlist/index?city={{pubecityid}}&filters=150_1100_%E9%85%92%E5%BA%97%E5%A5%97%E9%A4%90&ch=home_hotel_taocan",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "jiudiantaocan_240629",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 2,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: "",
    CityInfoType: 3,
    CityId: -1,
    CityName: "",
    ProvinceId: -1,
    ProvinceName: "",
    IsDefault: 1,
    SplitScreen: 0,
    AllowFullScreen: 0,
    EndTime: "2025-12-31T23:59:59",
    EndTimeString: "2025-12-31 23:59:59",
    SubProjectIdSort: 0,
    SubProjectName: null,
    MessageSubStatus: 0,
    MessageSubAccount: "",
    MessageSubTemplate: [],
    MessageSubDays: 0,
    Scene: ""
  }, {
    Id: 1065,
    ParentId: 0,
    Sorting: 4,
    Priority: 9,
    ProjectId: 201,
    SubProjectId: 0,
    OperLogo: "https://pic5.40017.cn/i/ori/1oVSIYSTjr2.png",
    ClickLogo: "",
    OperTitle: "港澳酒店",
    OperSubTitle: "",
    RedirectUrl: "/page/hotel/pages/inlandnew/vitalviews/newlist/index?ref=wxqbh5&city=110019171&ch=GJhotel_shouye_08",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "gangaojiudian_240629",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 2,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: "",
    CityInfoType: 3,
    CityId: -1,
    CityName: "",
    ProvinceId: -1,
    ProvinceName: "",
    IsDefault: 1,
    SplitScreen: 0,
    AllowFullScreen: 0,
    EndTime: "2025-12-31T23:59:59",
    EndTimeString: "2025-12-31 23:59:59",
    SubProjectIdSort: 0,
    SubProjectName: null,
    MessageSubStatus: 0,
    MessageSubAccount: "",
    MessageSubTemplate: [],
    MessageSubDays: 0,
    Scene: ""
  }, {
    Id: 1074,
    ParentId: 0,
    Sorting: 5,
    Priority: 9,
    ProjectId: 201,
    SubProjectId: 0,
    OperLogo: "https://pic5.40017.cn/i/ori/18oB9heIZJ6.png",
    ClickLogo: "",
    OperTitle: "旅游度假",
    OperSubTitle: "",
    RedirectUrl: "/page/pubBusiness/views/home/home?refid=77130603&modid=mJFeHkZwG",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "lvyoudujia_240704",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 2,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: "",
    CityInfoType: 3,
    CityId: -1,
    CityName: "",
    ProvinceId: -1,
    ProvinceName: "",
    IsDefault: 1,
    SplitScreen: 0,
    AllowFullScreen: 0,
    EndTime: "2025-07-31T23:59:59",
    EndTimeString: "2025-07-31 23:59:59",
    SubProjectIdSort: 0,
    SubProjectName: null,
    MessageSubStatus: 0,
    MessageSubAccount: "",
    MessageSubTemplate: [],
    MessageSubDays: 0,
    Scene: ""
  }, {
    Id: 1063,
    ParentId: 0,
    Sorting: 6,
    Priority: 9,
    ProjectId: 201,
    SubProjectId: 0,
    OperLogo: "https://pic5.40017.cn/i/ori/1quqjg5Mb16.png",
    ClickLogo: "",
    OperTitle: "定制游",
    OperSubTitle: "",
    RedirectUrl: "/page/home/webview/webview?isSocket=pezde9teupfzdc1fr5bu9wxbjczibbic&src=https%3A%2F%2Fwx.17u.cn%2Fjolly%2Ftailor%3Fwvc6%3D1%26immersionSwitch%3D1%26refid%3D2000219421%26modid%3DmgFa92Ldf",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "dingzhiyou_240629",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 2,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: "",
    CityInfoType: 3,
    CityId: -1,
    CityName: "",
    ProvinceId: -1,
    ProvinceName: "",
    IsDefault: 1,
    SplitScreen: 0,
    AllowFullScreen: 0,
    EndTime: "2025-12-31T23:59:59",
    EndTimeString: "2025-12-31 23:59:59",
    SubProjectIdSort: 0,
    SubProjectName: null,
    MessageSubStatus: 0,
    MessageSubAccount: "",
    MessageSubTemplate: [],
    MessageSubDays: 0,
    Scene: ""
  }] : [{
    Id: 470,
    Sorting: 1,
    Priority: 9,
    ProjectId: 0,
    SubProjectId: 0,
    OperLogo: "http://pic5.40017.cn/i/ori/18jzI62dh9m.png",
    ClickLogo: "",
    OperTitle: "低价打车",
    OperSubTitle: "",
    RedirectUrl: "/page/usecar/index/index?btype=specialCarIndex&stype=CAR_NOW&refid=1731061892&wxrefid=1731061892",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "dijiadach_0317",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 2,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: ""
  }, {
    Id: 482,
    Sorting: 2,
    Priority: 9,
    ProjectId: 0,
    SubProjectId: 0,
    OperLogo: "http://pic5.40017.cn/i/ori/18jCqkPnsgU.png",
    ClickLogo: "",
    OperTitle: "乘公交",
    OperSubTitle: "",
    RedirectUrl: "/page/train/subway/pages/index/index?channelCode=tcyl",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "chenggongjiao_0311",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 2,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: ""
  }, {
    Id: 498,
    Sorting: 3,
    Priority: 9,
    ProjectId: 0,
    SubProjectId: 0,
    OperLogo: "http://pic5.40017.cn/i/ori/18PBxQFUW8o.png",
    ClickLogo: "",
    OperTitle: "钟点房",
    OperSubTitle: "",
    RedirectUrl: "https://x.elong.com/clockhotel/hotellist?isnear=1&pagesize=20&versions=true&ch=wxhometopnewclock",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "zhongdianfang_0401",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 1,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: ""
  }, {
    Id: 503,
    Sorting: 4,
    Priority: 9,
    ProjectId: 0,
    SubProjectId: 0,
    OperLogo: "http://pic5.40017.cn/i/ori/18SzpLiusPC.png",
    ClickLogo: "",
    OperTitle: "民宿",
    OperSubTitle: "",
    RedirectUrl: "https://m.elong.com/authorize/thirdPart/login?appId=wxf5f19f298d69d701&backUrl=https%3A%2F%2Fm.tujia.com%2Fhotel_city0%2F%3Ftjchannelid%3Delong%26ssr%3Doff%26code%3Delsfrk",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "mins_0413",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 1,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: ""
  }, {
    Id: 499,
    Sorting: 6,
    Priority: 9,
    ProjectId: 0,
    SubProjectId: 0,
    OperLogo: "https://pic5.40017.cn/i/ori/18oB9heIZJ6.png",
    ClickLogo: "",
    OperTitle: "旅游度假",
    OperSubTitle: "",
    RedirectUrl: "/page/pubBusiness/views/home/home?refid=77130603&modid=mJFeHkZwG",
    MiniAppName: "",
    MiniAppId: "",
    EnName: "deflvyo_0826",
    SubscriptShow: 0,
    Subscript: 0,
    SubScriptUrl: "",
    SubCacheKey: "",
    SubKeyPriority: 0,
    JumpType: 2,
    CancelJumpType: 0,
    CancelRedirectUrl: "",
    ABVersion: "",
    ABTestKey: ""
  }])
}
var w = !1;
var v, T = {};
var I = !1;

function x(e) {
  N.mitt.once("sub_ready", e, !0)
}
var P = null;
var C = {
  abText: "",
  hasTriggered: !1,
  register: function(e) {
    var t = this,
      n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      i = n.abTestKey,
      a = void 0 === i ? "expt_1764749101" : i,
      c = n.defaultDelay,
      l = void 0 === c ? 2e3 : c;
    if (!this.abText) try {
      var s = o.default.getWeABTest([a], ["20251223_home_wucaozuo"]);
      this.abText = (null == s ? void 0 : s[a]) || "Z", r.default.ev("page/home/index/index", 2e3, "首页加载分包", this.abText, "微信同程入口-首页-小程序", "公共")
    } catch (e) {
      console.log("getExptInfoSync error:", e)
    }
    if (this.hasTriggered) try {
      e(this.abText)
    } catch (e) {
      console.log("预加载回调执行失败:", e)
    } else "A" == this.abText ? N.mitt.once("preload_trigger", (function() {
      t.hasTriggered = !0;
      try {
        e(t.abText)
      } catch (e) {
        console.log("预加载回调执行失败:", e)
      }
    }), !0) : "B" == this.abText && wx.requestIdleCallback ? wx.requestIdleCallback((function() {
      t.hasTriggered = !0;
      try {
        e(t.abText)
      } catch (e) {
        console.log("预加载回调执行失败:", e)
      }
    })) : setTimeout((function() {
      t.hasTriggered = !0;
      try {
        e(t.abText)
      } catch (e) {
        console.log("预加载回调执行失败:", e)
      }
    }), l)
  },
  trigger: function() {
    N.mitt.emit("preload_trigger")
  },
  reset: function() {
    N.mitt.off("preload_trigger"), this.abText = "", this.hasTriggered = !1
  }
};

function A() {
  return N.viewportFloat = {
    pay: {
      dataReady: !1,
      viewReady: !1,
      hasData: !1,
      selector: "#trainViewport",
      message: "您有火车票待支付订单，上滑查看",
      priority: 100
    },
    recommend: {
      dataReady: !1,
      viewReady: !1,
      hasData: !1,
      selector: "#trainRecommend",
      message: "上滑查看更多预订推荐",
      priority: 80
    },
    viewReadyResolve: null
  }, N.viewportFloat
}
var N = {
  guiScene: 1379,
  xwScene: 1380,
  getMallAB: function() {
    if (P) return P;
    var e = "expt_1765941008",
      t = "";
    try {
      t = wx.getExptInfoSync([e])[e]
    } catch (e) {}
    return P = {
      key: e,
      ab: t = t || "Z",
      value: "A" == t
    }
  },
  maillTab: {
    p: null,
    getData: function() {
      return this.p = this.p || new Promise((function(e) {
        var t = function(t) {
          var n, i = 2 == (null === (n = t) || void 0 === n ? void 0 : n.iconType);
          t && t.icon0 || (t = {
            iconType: 0,
            isBlack: !1,
            content: "福利中心",
            icon0: "https://pic5.40017.cn/i/ori/1JoaHDLFsxa.png"
          }), t = {
            text: t.content || "",
            iconType: 2,
            isBlack: i,
            iconPath: t.icon0,
            selectedIconPath: t.icon0,
            tabIndex: {
              0: 2,
              1: 0,
              2: 1,
              3: 1
            } [t.iconType] || 0
          }, i && (t = {
            text: "黑卡甄选",
            iconType: 1,
            isBlack: i,
            iconPath: "https://pic5.40017.cn/i/ori/1BfrlMBN0D6.png",
            selectedIconPath: "https://pic5.40017.cn/i/ori/1BfrkjZuSpq.png",
            tabIndex: t.tabIndex
          }), e(t)
        };
        (0, n.getUnionid)((function() {
          (0, n.ajax4)({
            apis: [{
              method: "mileagemallicon"
            }],
            complete: function(e) {
              var n = e.data;
              n = wx.tcUtil.get(n, "Data.mileagemallicon") || null, t(n)
            }
          }), setTimeout((function() {
            t(null)
          }), 6e3)
        }))
      }))
    }
  },
  init: function() {
    N.interceptHash = {},
      function() {
        try {
          var e = wx.getAccountInfoSync().miniProgram;
          e && ("develop" === e.envVersion || "trial" === e.envVersion) && N.getParent().options.debug_host && (I = N.getParent().options.debug_host)
        } catch (e) {}
      }(), N.mitt.off("mflight_init"), N.mitt.off("sub_ready"), A()
  },
  requestData: function(e) {
    return I && e && e.url && (1 == I && (e.url = e.url.replace(/^https:\/\/wx\.17u\.cn\//, "https://wx.t.17u.cn/")), 2 == I && (e.url = e.url.replace(/^https:\/\/wx\.17u\.cn\//, "https://wx.qa.17u.cn/"))), a.default.requestData(e)
  },
  getElongCardNo: o.default.getElongCardNo,
  ajax3: n.ajax3,
  ajax4: n.ajax4,
  ajaxScenery: n.ajaxScenery,
  to: function(e) {
    return e.then((function(e) {
      return [null, e]
    })).catch((function(e) {
      return [e, void 0]
    }))
  },
  newHome: !0,
  mitt: (0, c.default)(),
  useOnLoad: function(e, t, n) {
    N.mitt[n ? "once" : "on"]("index_onload", e, t)
  },
  useOnShow: function(e, t, n) {
    N.mitt[n ? "once" : "on"]("index_onshow", e, t)
  },
  useSubReady: x,
  execSubFn: function(e) {
    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
    x((function(t) {
      var i = t.page;
      e && i[e] && i[e].apply(i, n)
    }))
  },
  storeData: {},
  storageKey: u,
  storage: p,
  options: {},
  getParent: function() {},
  getTabbarVm: function() {},
  isTabbarPage: function(e) {
    var t = ((N.getTabbarVm() || {}).data || {}).list;
    return t = (t || []).map((function(e) {
      return e.pagePath
    })), !!e && (e = g(e), t.includes(e))
  },
  setCity: function() {},
  setStorage: function(e) {
    for (var t in e) N.storage[t] = e[t];
    wx.setStorage({
      key: N.storageKey,
      data: N.storage
    })
  },
  navigateTo: function(e) {
    if ("string" == typeof e && (e = {
        url: e
      }), e && (e.url || e.appId)) {
      e.url = g(e.url);
      var t = e.url,
        n = wx.navigateTo;
      if (e.appId) e.path = t || "", e.fail = e.fail || function(e) {
        console.log(e)
      }, n = wx.navigateToMiniProgram, e.embeddedApp && (n = wx.openEmbeddedMiniProgram || wx.navigateToMiniProgram, e.hasOwnProperty("allowFullScreen") || (e.allowFullScreen = !0), delete e.embeddedApp);
      else if (d(t)) {
        var i = e.isHotelWebview ? "/page/hotel/pages/webview/webview-0?url=" : "1" == e.needwrap ? "/page/home/webview/webview?needwrap=1&src=" : "/page/home/webview/webview?src=";
        e.url = "".concat(i).concat(encodeURIComponent(t))
      } else if (/^\/page\/hotel\//i.test(t)) n = wx.elong_api.navigateTo;
      else if (0 === t.indexOf("/page/home/index/index") || 0 === t.indexOf("/page/home/shadow/index")) {
        var o = wx.tcUtil.QueryToJson(t.split("?")[1]),
          a = wx.tcUtil.get(o, "tab"),
          c = g(wx.tcUtil.getPageRoute()),
          l = wx.tcUtil.getPage();
        if ("/page/home/index/index" === c) return getApp().globalData.homeOptions = o, void(a && l.backHomeDeal && l.backHomeDeal());
        if ("/page/home/shadow/index" === c) return void(a && l.setActive && l.setActive({
          detail: {
            index: a
          }
        }));
        n = wx.reLaunch
      } else 0 != t.indexOf("/page/home/mall/mall") && 0 != t.indexOf("/page/home/order/order") && 0 != t.indexOf("/page/home/myinfonew/myinfonew") || (n = wx.reLaunch);
      e.url = (e.url || "").trim();
      var s = e.fail;
      e.fail = function(t) {
        s && s(t), r.default.ev(e.url, 2e3, "小程序路由报错", t, "小程序公共监控上报", "微信前端js报错")
      }, n(e)
    }
  },
  urlAddParams: function(e, t) {
    if (e = (e || "").trim(), !(t = wx.tcUtil.JsonToQuery(t || {}))) return e; - 1 === e.indexOf("?") && (e += "?");
    var n = e[e.length - 1];
    return "?" !== n && "&" !== n && (e += "&"), e + t
  },
  urlAddSlash: g,
  isH5: d,
  getLocInfo: m,
  locParamReplace: function(e) {
    var t = m();
    return (e = e || "").replace("{{pubcityid}}", t.cityId).replace("{{pubcityname}}", encodeURIComponent(t.city)).replace("{{publat}}", t.lat).replace("{{publng}}", t.lng).replace("{{pubecityid}}", t.eCityId)
  },
  ubtEvent: y,
  comPopEvent: function(e) {
    var n = e.n,
      i = e.category,
      r = e.action,
      o = e.label,
      a = e.extendValue;
    if (n && r) {
      o = o || {
        0: "普通",
        4: "先知",
        11: "酒店体验卡"
      } [n.ScreenType] || n.ScreenType || "-", n.SendTypeName || (n.SendTypeName = {
        9: "黑鲸卡",
        10: "卡券和里程"
      } [n.SendType]);
      var c = t({
        sendType: n.SendType,
        sendTypeName: n.SendTypeName || "",
        tabName: n.tabName || "",
        title: n.Title || "",
        subTitile: n.SubTitile || "",
        enName: n.EnName || "",
        crowdName: n.CrowdName || "",
        sceneId: n.SceneId || "",
        indexId: n.IndexId || "",
        businessLine: n.BusinessLine || "",
        cityId: n.cityId
      }, a);
      y(i || "微信同程入口-小程序-弹屏-new", r, o, JSON.stringify(c))
    }
  },
  json: i.json,
  isLock: i.isLock,
  getOrdersummary: function() {
    var e = function() {
      return getApp().globalData.hotel.memberProperty
    };
    return h ? Promise.resolve(e()) : new Promise((function(t) {
      setTimeout((function() {
        t(e())
      }), 3e3), (0, n.ajax4)({
        canDowngrade: !1,
        alone: !0,
        data: {
          method: "memeber_ordersummary"
        },
        success: function(e) {
          var t = e.data,
            n = wx.tcUtil.get(t, "Data.memeber_ordersummary");
          n && (getApp().globalData.hotel.memberProperty = n, h = n)
        },
        complete: function() {
          t(e())
        }
      })
    }))
  },
  hasOrdersummary: function() {
    return h
  },
  comConfigData: {},
  getUnionid: n.getUnionid,
  screen: {
    isGet: !1,
    hasGet: {},
    showNum: 0
  },
  screen2: {
    ps: {}
  },
  setScreenArr: function(e, t) {
    var n = [],
      i = {};
    e.forEach((function(e) {
      i[e] || (i[e] = !0, n.push(e))
    }));
    var r = e.length,
      o = n.length;
    return {
      arr: n = n.slice(-1 * t),
      len1: r,
      len2: o,
      len3: n.length
    }
  },
  hasHandlePage: !1,
  screenShow: l.screenShow,
  screenJump: l.screenJump,
  screenClose: l.screenClose,
  setTabList: function() {
    var e = "https://file.40017.cn/xcxpub/xcx/home/new_home/tab/2/",
      t = "https://file.40017.cn/xcxpub/xcx/home/new_home/tab/2025/",
      n = [{
        img: "".concat(e, "train.png"),
        sImg: "".concat(e, "train_s.png"),
        wImg: "".concat(e, "train_w.png"),
        lImg: "".concat(t, "train_long.png"),
        name: "火车票",
        shortName: "火车票",
        activeShortName: "火车",
        index: 0
      }, {
        img: "".concat(e, "flight.png"),
        sImg: "".concat(e, "flight_s.png"),
        wImg: "".concat(e, "flight_w.png"),
        lImg: "".concat(t, "flight_long1.png"),
        name: "机票",
        index: 1
      }, {
        img: "".concat(e, "hotel.png"),
        sImg: "".concat(e, "hotel_s.png"),
        wImg: "".concat(e, "hotel_w.png"),
        lImg: "".concat(t, "hotel_long_2.png"),
        name: "酒店",
        index: 3
      }, {
        img: "".concat(e, "bus.png"),
        sImg: "".concat(e, "bus_s.png"),
        wImg: "".concat(e, "bus_w.png"),
        lImg: "".concat(t, "usecar_long.png"),
        name: wx.homeUtil.busVm.storage.busTabName,
        shortName: "汽车票",
        activeShortName: "汽车",
        index: 2
      }, {
        img: "".concat(e, "usecar.png"),
        sImg: "".concat(e, "usecar_s.png"),
        wImg: "".concat(e, "usecar_w.png"),
        lImg: "".concat(t, "bus_long.png"),
        name: wx.homeUtil.usecarVm.storage.usecarTabName,
        eventName: "用车",
        shortName: "打车",
        activeShortName: "打车",
        index: 33
      }, {
        img: "".concat(e, "scenery.png"),
        sImg: "".concat(e, "scenery_s.png"),
        wImg: "".concat(e, "scenery_w.png"),
        lImg: "".concat(t, "scenery_long.png"),
        name: "门票",
        eventName: "旅游",
        index: 24
      }];
    return b() && n.unshift(n.splice(2, 1)[0]), n.forEach((function(e) {
      e.shortName = e.shortName || e.name, e.activeShortName = e.activeShortName || e.name, e.eventName = e.eventName || e.name
    })), n
  },
  getTabEventName: function(e) {
    return {
      0: "火车票",
      1: "机票",
      2: "汽车票",
      3: "酒店",
      24: "旅游",
      33: "用车"
    } [(e || N.getParent().data).active] || ""
  },
  getHotelTabFirst: b,
  getDefTopIcons: f,
  tabScrollTop: 150,
  interceptHash: {},
  interceptFn: function(e, n) {
    n = t({}, n);
    var i = JSON.stringify(N.interceptHash[e] || {}),
      r = JSON.stringify(n);
    return !(!i || i != r) || (N.interceptHash[e] = n, !1)
  },
  rmInterceptKey: function(e) {
    delete N.interceptHash[e]
  },
  getConfigData: s.getConfigData,
  resetConfigData: s.resetConfigData,
  throwErr: function(e) {
    setTimeout((function() {
      throw e
    }))
  },
  isDevtools: function() {
    try {
      return "devtools" == wx.tcUtil.getSystemInfoSync().platform
    } catch (e) {}
  },
  isWideScreen: function(e) {
    var t = !1;
    try {
      var n = e || wx.getWindowInfo(),
        i = n.windowWidth,
        r = n.windowHeight;
      i && r && (t = r / i <= 1.5, console.log("宽屏", t, i, r))
    } catch (e) {}
    return t
  },
  getDropDownConfig: function() {
    return new Promise((function(e, t) {
      w ? e(S) : (0, n.getUnionid)((function() {
        (0, n.ajax4)({
          url: "https://wx.17u.cn/homemarketapi/aggregator/index",
          apis: [{
            method: "ioswalletswitchv2"
          }, {
            method: "feconfig",
            data: {
              ckey: "FedConfigHomeData"
            }
          }],
          complete: function(t) {
            var n = t.data,
              i = wx.tcUtil.get(n, "Data.ioswalletswitchv2") || !1,
              r = wx.tcUtil.get(n, "Data.feconfig.dropDownConfig") || {},
              o = wx.tcUtil.get(n, "Data.feconfig.dropDownConfigMessage") || {},
              a = wx.tcUtil.get(n, "Data.feconfig.dropDownConfigCommon") || {};
            w = !0, e(S = {
              ioswalletswitchv2: i,
              dropDownConfig: r,
              dropDownMessageConfig: o,
              dropDownConfigCommon: a
            })
          }
        })
      }))
    }))
  },
  initNetwork: function() {
    if (v) return Promise.resolve(T);
    v = !0;
    var e = wx.getDeviceBenchmarkInfo ? new Promise((function(e) {
        wx.getDeviceBenchmarkInfo({
          success: function(t) {
            T.benchmarkLevel = t.benchmarkLevel, T.modelLevel = t.modelLevel, e()
          },
          fail: function() {
            return e()
          }
        })
      })) : Promise.resolve(),
      t = new Promise((function(e) {
        wx.getNetworkType({
          success: function(t) {
            T.networkType = t.networkType, e()
          },
          fail: function() {
            return e()
          }
        })
      }));
    return wx.onNetworkStatusChange && wx.onNetworkStatusChange((function(e) {
      T.networkType = e.networkType
    })), console.log("---initNetwork----"), Promise.all([e, t]).then((function() {
      return T
    }))
  },
  getNetwork: function() {
    try {
      T.platform = wx.tcUtil.getSystemInfoSync().platform
    } catch (e) {}
    return T.isHighLevel = "android" == T.platform && T.benchmarkLevel > 22 || "ios" == T.platform && T.benchmarkLevel > 29, T.isHighNetwork = "4g" == T.networkType || "5g" == T.networkType || "wifi" == T.networkType, T.isWeakNetwork = getApp().globalData.isWeakNetwork, console.log("getNetworkInfo", T), T
  },
  getEntrance: function() {
    var e = getApp().globalData,
      t = e.wallet,
      n = void 0 === t ? "" : t,
      i = e.scene,
      r = void 0 === i ? "" : i;
    return 1019 == r && 1 == n ? 1 : 1019 == r && 2 == n ? 2 : 3
  },
  subscriptions: {
    enable: !1,
    list: []
  },
  topSubscriptions: {
    list: [],
    hash: {}
  },
  preloadManager: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    C.register(e, t)
  },
  triggerPreload: function() {
    C.trigger()
  },
  createABTest: n.createABTest,
  initViewportFloat: A,
  updateViewportFloat: function(e) {
    var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      i = N.viewportFloat || A();
    i[e] && (i[e] = t(t(t({}, i[e]), n), {}, {
      key: e
    }), i.pay.viewReady && i.recommend.viewReady && i.viewReadyResolve && (i.viewReadyResolve(i), i.viewReadyResolve = null))
  },
  waitViewportFloatReady: function() {
    var e = N.viewportFloat || A();
    return e.pay.viewReady && e.recommend.viewReady ? Promise.resolve(e) : new Promise((function(t) {
      e.viewReadyResolve = t
    }))
  },
  getViewportFloatCandidates: function() {
    var e = N.viewportFloat || A();
    return [e.pay, e.recommend].filter((function(e) {
      return e.viewReady && e.hasData && e.selector
    })).sort((function(e, t) {
      return (t.priority || 0) - (e.priority || 0)
    }))
  }
};
exports.vm = N;