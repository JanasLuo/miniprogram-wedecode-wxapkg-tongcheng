var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0, require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../@babel/runtime/helpers/slicedToArray"),
  i = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  o = (e(require("../../../../util/regenerator-runtime")), e(require("../../../../util/userInfo"))),
  r = require("../store/util"),
  c = require("../util/index"),
  u = require("../util/hotelGeolocation2"),
  l = e(require("../../../../util/common")),
  s = require("./common"),
  d = "xcx_home_hotel_202010281050",
  g = require("./storage").storageInfo[d] || {};
g.ihDate = g.ihDate || "", g.ihBackDate = g.ihBackDate || "", g.zhDate = g.zhDate || "", g.minsuDate = g.minsuDate || "", g.minsuBackDate = g.minsuBackDate || "";

function m() {
  return {
    name: "北京",
    id: "0101",
    address: "",
    fromType: 0,
    validType: 1,
    attachment: {
      countryCode: "CN",
      isOutLand: 0,
      isgat: 0
    }
  }
}

function f() {
  try {
    var e = wx.tn.getShadowInstance().homeInit() || {},
      t = (0, u.convertResult2)(e) || {};
    if (console.log("homeInit", e, t), t.lat && t.lng && 0 === t.type) return t
  } catch (e) {}
  return null
}
g.minsuFilter = g.minsuFilter || {
  obj: {
    filters: [],
    text: ""
  }
}, g.minsuFilter.createTime && Math.abs(Date.now() - g.minsuFilter.createTime) < 6048e5 || (g.minsuFilter.obj = {
  filters: [],
  text: ""
}), g.hotel_reagion_localtime = g.hotel_reagion_localtime || "", g.hotel1212 = g.hotel1212 || "", g.changeIDate = g.changeIDate || {}, g.hasClosePeopleTip2 = g.hasClosePeopleTip2 || !1, delete g.operations, g.operations2 = g.operations2 || {
  0: {
    init: 1
  },
  1: {
    init: 1
  },
  2: {
    init: 1
  },
  3: {
    init: 1
  },
  "3_1": {
    init: 1
  }
};
var y = {
    p: "",
    id: "",
    reset: function() {
      y.p = y.id = ""
    }
  },
  h = {
    time: 0,
    val: 0
  },
  v = function() {
    var e = i(n().mark((function e() {
      var t, i, o;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, c._wx.getNetworkType();
          case 2:
            return t = e.sent, i = a(t, 2), o = i[1], e.abrupt("return", o && "none" === o.networkType);
          case 6:
          case "end":
            return e.stop()
        }
      }), e)
    })));
    return function() {
      return e.apply(this, arguments)
    }
  }();

function p() {
  return wx.elong_api.getCookie("outerFrom") || 1e6
}

function w(e) {
  var t = S.getParent(),
    n = t.data.ihcity || {};
  return x({
    url: e,
    cityid: n.id || "",
    cityname: encodeURIComponent(n.name || ""),
    startlat: n.lat || "",
    startlng: n.lng || "",
    indate: t.selfData.ihDate,
    outdate: t.selfData.ihBackDate
  })
}

function b(e) {
  var t = S.getParent(),
    n = t.data.mhcity || {};
  return x({
    url: e,
    cityid: n.id || "",
    cityname: encodeURIComponent(n.name || ""),
    startlat: n.lat || "",
    startlng: n.lng || "",
    indate: t.selfData.minsuDate || "",
    outdate: t.selfData.minsuBackDate || ""
  })
}

function T(e) {
  var t = S.getParent(),
    n = t.data.zhcity || {},
    a = n.id || "",
    i = encodeURIComponent(n.name || ""),
    o = n.lat || "",
    r = n.lng || "",
    c = t.selfData.zhDate;
  return x({
    url: e,
    cityid: a,
    cityname: i,
    startlat: o,
    startlng: r,
    indate: c,
    outdate: wx.tcDate(c).add(1, "day").format()
  })
}

function D(e) {
  var t = S.getParent(),
    n = t.data.hcity || {};
  return x({
    url: e,
    cityid: n.id || "",
    cityname: encodeURIComponent(n.name || ""),
    startlat: n.lat || "",
    startlng: n.lng || "",
    indate: t.selfData.hDate,
    outdate: t.selfData.hBackDate
  })
}

function x(e) {
  var t = e.url,
    n = e.cityid,
    a = e.cityname,
    i = e.startlat,
    o = e.startlng,
    r = e.indate,
    c = e.outdate;
  return (t = (t = t || "").replace("{{indate}}", r).replace("{{outdate}}", c).replace("{{cityname}}", a).replace("{{cityid}}", n).replace("{{city}}", n).replace("{{startlat}}", i).replace("{{startlng}}", o)).replace("{indate}", r).replace("{outdate}", c).replace("{cityname}", a).replace("{cityid}", n).replace("{city}", n).replace("{startlat}", i).replace("{startlng}", o)
}

function L(e) {
  return {
    0: {
      name: "国内",
      ch: "hotel_home",
      category: "国内酒店-首页",
      tab: 3
    },
    1: {
      name: "海外",
      ch: "hotel_overseatab",
      category: "海外-首页",
      tab: 6
    },
    2: {
      name: "钟点房",
      ch: "hotel_clockhoteltab",
      category: "钟点房-首页",
      tab: 7
    },
    3: {
      name: "民宿公寓",
      ch: "hotel_minsutab",
      category: "民宿公寓-首页",
      tab: 26
    }
  } [e = void 0 === e ? S.getParent().data.hotelActive : e] || {}
}
var _ = null;
var C = "20251031_adultsnumber_wx",
  I = "cahce_".concat(C);
var A = {
  init: 1,
  diff: 0
};

function k() {
  return A.init ? 0 : A.diff + Date.now()
}
var O = function(e) {
    var t = "ohos" == (wx.tcUtil.getSystemInfoSync() || {}).platform;
    return s.vm.getElongCardNo().then((function() {
      return !!t || s.vm.createABTest(e).get().then((function(e) {
        return "A" == e || "B" == e
      }))
    }))
  },
  P = null,
  S = {
    trace: function(e) {
      var t, n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (null !== (t = wx.trace) && void 0 !== t && t.ev) {
        var a = wx.trace.ev(e, n);
        console.log("htrace", a)
      }
    },
    storageKey: d,
    storage: g,
    setStorage: function(e) {
      for (var t in e) S.storage[t] = e[t];
      clearTimeout(P), P = setTimeout((function() {
        wx.setStorage({
          key: S.storageKey,
          data: S.storage
        })
      }), 1e3)
    },
    tdata: {},
    onUnload: function() {
      var e, t, n;
      t = null === (e = S.getParent()) || void 0 === e ? void 0 : e.data, n = S.tdata, t && (n.hcity = t.hcity, n.keywords = t.keywords, n.hkeyword = t.keywords[0] || "", n.zhcity = t.zhcity, n.mhcity = t.mhcity), console.log("hotelVm.onUnload", S.tdata)
    },
    locTimeout: function(e) {
      return !!(e && e.time && Math.abs(Date.now() - e.time) > 24e4)
    },
    eLocType: "",
    eLocationType: function() {
      var e, t, n = (null === (e = S.getParent()) || void 0 === e || null === (t = e.data) || void 0 === t ? void 0 : t.hcity) || {};
      return {
        locationType: 0 === n.fromType ? "default" : n.address && n.time ? S.eLocType : "lastcity"
      }
    },
    readyHash: {},
    ubtEvent: function(e, n) {
      var a = S.getParent().data,
        i = a.hotelActive,
        o = a.hcity,
        r = a.mhcity,
        c = {};
      0 == i && (c = {
        rcity: o.name,
        rcityid: o.id
      }), n && (r = n.mhcity || r), e.autoOutLand && (e.isOutLand = 0 == i && S.isgat(o) || 1 == i, delete e.autoOutLand), delete(e = t(t({
        pagename: "/page/home/index/index",
        productCode: e.isOutLand ? 179 : 2132,
        category: L().category || "国内酒店-首页",
        of: p()
      }, c), e)).isOutLand, e.category != L(3).category && "短租频道-首页" != e.category || (e.productCode = S.isgat(r) || S.isOut(r) ? 378 : 181), l.default.newEv(e)
    },
    getOf: p,
    pageEvent: function() {},
    getParent: function() {},
    init: function(e) {
      S.noticeCityId = "", S.noticeICityId = "", S.startSyncDate = "", S.endSyncDate = "", S.minsuPreLoadToken = "", S.duanzuPreLoadToken = "", S.zholtePreLoadToken = "", S.iHotelHasInit = !1, S.iHotelTimeAjaxObj.reset(), S.hasGetCouponRemind = !1, S.changeArea = !1, S.changeAreaTab = !1, S.peopleTipConfig = {}, S.initLocOver = 0, S.initLocEvent.remove(), S.initLocEvent2.remove(), S.setDebugTimeDiff(e), S._minsuDate = "", S._minsuBackdate = "", S.tabIDate = 0, S.tabMIDate = 0, S.zFeeds = {
        listHash: {}
      }, S.aiSugViewEvent = 0, S.dz_view_lock = 0, S.dz_show_lock = 0
    },
    iHotelHasInit: !1,
    iHotelTimeAjaxObj: y,
    json: r.json,
    isLock: r.isLock,
    initCity: function() {
      var e = f(),
        t = e ? (0, r.json)(e) : {
          name: "北京",
          id: "0101",
          address: "",
          fromType: 0,
          validType: 1,
          attachment: {
            countryCode: "CN",
            isOutLand: 0,
            isgat: 0
          }
        },
        n = e ? (0, r.json)(e) : {
          name: "北京",
          id: "0101",
          address: "",
          fromType: 0,
          validType: 1,
          attachment: {
            countryCode: "CN",
            isOutLand: 0,
            isgat: 0
          }
        },
        a = e ? (0, r.json)(e) : {
          name: "北京",
          id: "0101",
          address: "",
          fromType: 0,
          validType: 1,
          attachment: {
            countryCode: "CN",
            isOutLand: 0,
            isgat: 0
          }
        },
        i = S.tdata;
      return i.hcity && (t = i.hcity), i.zhcity && (n = i.zhcity), i.mhcity && (a = i.mhcity), {
        hcity: t,
        zhcity: n,
        mhcity: a
      }
    },
    getInitCityObj: f,
    convertResult2: u.convertResult2,
    debugTimeDiff: 0,
    setDebugTimeDiff: function(e) {
      var t = 0,
        n = (e || {}).hotelServerTimeDebug || "";
      n && (n = new Date(n.replace(/-/g, "/")).getTime()), n && (t = n - Date.now()), S.debugTimeDiff = t || 0
    },
    getServerTimeDiff: function() {
      if (S.debugTimeDiff) return S.debugTimeDiff;
      if (Date.now() - h.time < 1e3) return h.val;
      var e = +c._wx.getStorageSync("serverTimeDiff") || 0;
      return h = {
        time: Date.now(),
        val: e
      }, e
    },
    nightAB: "",
    isNight: function(e) {
      if (e && e.getHours) {
        var t = e.getHours(),
          n = e.getMinutes();
        return "A" === S.nightAB || "B" === S.nightAB ? t < 5 || 5 === t && n < 30 : t <= 5
      }
    },
    delCurrentPage: function(e) {
      return e && e.currentPage && delete(e = (0, r.json)(e)).currentPage, e
    },
    notNetwork: v,
    getUserLocationAuth: c.getUserLocationAuth,
    delEmpty: function(e) {
      for (var t in e) "" !== e[t] && void 0 !== e[t] && null !== e[t] || delete e[t]
    },
    locInfo: {},
    isgat: function(e) {
      return e && "1" == e.isgat ? 1 : 0
    },
    isOut: function(e) {
      return e && (2 == e.isOutLand || 1 == e.type) && !S.isgat(e)
    },
    isSameCity: function(e, t) {
      return e && e.id && t && t.id && +e.id == +t.id
    },
    initLocEvent: new wx.tcUtil.Event,
    initLocEvent2: new wx.tcUtil.Event,
    initLocEventListen: function(e) {
      var t = e,
        n = function(e) {
          t && (t(), t = null)
        };
      S.initLocEvent.listen((function() {
        n()
      })), S.initLocEvent2.listen((function() {
        n()
      }))
    },
    urlReplace: function(e) {
      var t = S.getParent().data || {},
        n = t.active,
        a = t.hotelActive;
      return 3 == n && 0 == a ? e = D(e) : 3 == n && 1 == a ? e = w(e) : 3 == n && 2 == a ? e = T(e) : 3 == n && 3 == a && (e = b(e)), e
    },
    iParamReplace: w,
    mParamReplace: b,
    zParamReplace: T,
    paramReplace: D,
    getTab: L,
    getCity: function(e) {
      var t = S.getParent().data,
        n = t.hotelActive,
        a = t.hcity;
      return {
        1: t.ihcity,
        2: t.zhcity,
        3: t.mhcity
      } [e = void 0 === e ? n : e] || a
    },
    getLocalMsg: function() {
      var e = S.locInfo || {},
        t = e.name,
        n = void 0 === t ? "" : t,
        a = e.address,
        i = void 0 === a ? "" : a,
        o = e.lat,
        r = void 0 === o ? "" : o,
        c = e.lng,
        u = void 0 === c ? "" : c,
        l = e.coord;
      return {
        cityName: n,
        address: i,
        lat: r,
        lng: u,
        coord: void 0 === l ? "" : l
      }
    },
    getGpsType: function(e) {
      var t = (e = e || {}).coordType;
      return e.gpsType || ("gcj02" == t ? 2 : "wgs84" == t ? 3 : 2)
    },
    getLastTab: function() {
      return c._wx.getStorageSync("home-hotelActive") || 0
    },
    getDefCity: m,
    zWebviewObj: null,
    getZWebview: function(e) {
      if (!/^https?:\/\//.test(e)) return e;
      var t = "/page/home/webview/webview",
        n = "&isSocket=hotelinnovations",
        a = encodeURIComponent,
        i = S.zWebviewObj;
      i && i.IsOpen && i.Webview && (t = i.Webview || "", n = i.Attach || ""), t = /^page\//.test(t) ? "/".concat(t) : t, n = n && !/^&/.test(n) ? "&".concat(n) : n;
      var o = wx.tcUtil.getUser(),
        r = o.openId,
        c = o.unionId,
        u = /^\/page\/hotel\//i.test(t);
      return e = s.vm.urlAddParams(e, {
        wxxcxOpenId: r || "",
        wxxcxUnionId: c || "",
        webview: u ? "hotel" : "home"
      }), e = u ? "".concat(t, "?url=").concat(a(e)).concat(n) : "".concat(t, "?src=").concat(a(e)).concat(n), console.log("getZWebview", e), e
    },
    prv_xlog_str: "",
    startSyncDate: "",
    endSyncDate: "",
    minsuPreLoadToken: "",
    duanzuPreLoadToken: "",
    zholtePreLoadToken: "",
    getElCookie: function() {
      var e = "";
      try {
        e = wx.tn.getShadowInstance().$api.getAllCookie() || ""
      } catch (e) {}
      return e || ""
    },
    hasRoom: !1,
    sendICityInfo: function(e) {
      var t = S.getParent(),
        n = t.data,
        a = n.hcity,
        i = n.ihcity,
        o = (e || t.data).hotelActive,
        r = 0 == o && S.isgat(a) ? a : 1 == o ? i : "";
      r && S.ubtEvent({
        category: S.getTab(o).category,
        action: "info",
        label: "分城市曝光",
        rcity: r.name,
        rcityid: r.id,
        isOutLand: 1
      })
    },
    clearCityLoc: function(e) {
      return e && (delete e.address, delete e.lat, delete e.lng, delete e.time, e.fromType = 2), e
    },
    getCityType: function(e) {
      return e = e || {}, S.isgat(e) ? 2 : 0 === e.type ? 1 : 1 === e.type ? 3 : 0
    },
    kwLocCoexist: function(e) {
      var t = (e = e || {}).areatype || e.type,
        n = ((wx.tn.getShadowInstance().$api.getCache("HOT_CONFIG_NOT_LOCATION_TYPE") || {}).types || []).indexOf(+t) >= 0;
      return !(!e.name || !n)
    },
    getLocationEnabled: function() {
      var e;
      return null !== (e = wx.tcUtil.getSystemInfoSync()) && void 0 !== e && e.locationEnabled ? 2 : 3
    },
    getLocationAuth: function() {
      var e = 2;
      return new Promise((function(t) {
        wx.authorize({
          scope: "scope.userLocation",
          success: function() {
            e = 0
          },
          complete: function() {
            t(e)
          }
        }), setTimeout((function() {
          t(e)
        }), 1e4)
      }))
    },
    appStartTime: 0,
    hasHandleLoc: 0,
    memberType: 1,
    memberTypeP: "",
    getLocationInfoLS: function() {
      return _ = _ || c._wx.getStorageSync("hotel-location-info-2")
    },
    setLocationInfoLS: function(e) {
      _ = e, wx.setStorage({
        key: "hotel-location-info-2",
        data: e
      })
    },
    getAdult: function(e) {
      var t = C;
      o.default.getAbTesting([t], (function(n) {
        var a = getApp().globalData.hotel[I];
        if ("string" != typeof a) {
          var i = getApp().globalData.hotel[I] = n[t] || "Z";
          e && e(i)
        } else e && e(a)
      }))
    },
    getAdultCache: function() {
      var e = getApp().globalData.hotel[I];
      return {
        ab: e,
        num: ["A", "B"].includes(e) ? 1 : 2
      }
    },
    serverTimeDiff: A,
    setServerTime: function(e) {
      if (e && wx.tcDate(e).isValid()) {
        var t = wx.tcDate(e).$d.getTime() - Date.now();
        Object.assign(A, {
          init: 0,
          diff: t
        })
      }
    },
    getServerTime: k,
    zFeeds: {
      listHash: {}
    },
    zFeedsInTime: function(e) {
      var t = k();
      if (!t) return !0;
      if (t && e) {
        var n = (t = wx.tcDate(t)).format() != e,
          a = t.hour() >= 8 && t.hour() <= 20;
        return n || a
      }
      return !1
    },
    operationAB: function() {
      return O("20260618_wx_hotel_yunyingqu_guonei")
    },
    iOperationAB: function() {
      return O("20260618_wx_hotel_yunyingqu_guoji")
    },
    mOperationAB: function() {
      return O("20260618_wx_hotel_yunyingqu_minsu")
    }
  };
exports.vm = S;