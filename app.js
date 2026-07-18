function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e) {
  (e.scene || e.q || e.guid || e.linkid) && wx.tcUtil.getApp().appGlobalEvent.once("outrefid", (function(e) {
    q = e
  }), !0)
}

function a(e) {
  var t = decodeURIComponent(e.src || e.url || e.id || ""),
    a = "";
  return t && (a = wx.tcUtil.QueryToJson(t.split("?")[1] || "").refid), a
}
var o = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var a = [],
        o = !0,
        n = !1,
        i = void 0;
      try {
        for (var r, l = e[Symbol.iterator](); !(o = (r = l.next()).done) && (a.push(r.value), !t || a.length !== t); o = !0);
      } catch (e) {
        n = !0, i = e
      } finally {
        try {
          !o && l.return && l.return()
        } finally {
          if (n) throw i
        }
      }
      return a
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var o in a) Object.prototype.hasOwnProperty.call(a, o) && (e[o] = a[o])
    }
    return e
  };
require("./util/trace");
e(require("./util/wxTcel"));
var i = require("./util/wx-api"),
  r = e(require("./util/mitt"));
require("./fw/lib/index");
var l = require("./util/reportPerformance"),
  s = require("./util/hotelHotStart"),
  c = require("./util/storageInfo"),
  g = e(require("./util/gateway-challenge")),
  h = require("./util/rewriteRoute"),
  u = (require("./util/approute.js"), require("./util/risk.js"), require("./util/exit"), require("./util/userInfo.js")),
  d = require("./util/common.js"),
  p = require("./util/config.js"),
  f = require("./util/util.js"),
  w = (require("./util/dispose.js"), require("./util/UpdateManager")),
  m = Date.now(),
  b = Date.now(),
  y = require("./util/hotelSwicth").HotelSwicth,
  x = 0,
  v = -1,
  D = !1,
  S = "",
  I = "",
  _ = "微信同程入口-首页-小程序",
  C = "公共",
  H = 0,
  T = {};
try {
  wx.tcCommon.getPrivacyAuthorization = u.getPrivacyAuthorization, wx.tcCommon.showPrivacyAuthorization = u.showPrivacyAuthorization, T = (getApp({
    allowDefault: !0
  }) || {}).independent || {}
} catch (e) {}
var q = "";
App({
  appVersion: p.appVersion,
  appStartTime: m,
  customTabbar: 0,
  env: "production",
  dealWallet: function(e, t, a) {
    this.globalData.realScene = e.scene;
    try {
      if ("1038" != e.scene || a)
        if ("1037" == e.scene) {
          var o = e.referrerInfo || {},
            i = o.extraData || {},
            r = i.from || "",
            l = i.wallet || "1",
            s = this.globalData.enter_dropdown_type || i.type || "",
            c = i.entrance || this.globalData.enter_dropdown_entrance || "",
            g = this.globalData.enter_dropdown_status || i.status || "",
            h = o.appId || "",
            u = e.scene_note || "",
            p = wx.tcUtil.getSystemInfoSync().platform || "";
          if (!r && !h && a && ("ios" != p || u && (!u || 0 != u.indexOf("wx6b6a007ad1999b5d") && 0 != u.indexOf("https%3A%2F%2Fcloud.17u.cn")) || !this.globalData.enter_down || (h = "wx6b6a007ad1999b5d", r = 1089, l = this.globalData.wallet || "1"), "ios" == p && u && 0 == u.indexOf("wx336dcaf6a1ecf632"))) {
            h = "wx6b6a007ad1999b5d", r = 1089, l = this.globalData.wallet || "1", s = s || "restart";
            var f = wx.getStorageSync("enter_1089_entrance");
            c = c || f || ""
          }
          if ("wx6b6a007ad1999b5d" == h && "1089" == r) this.globalData.enter_down = !0, this.globalData.enter_dropdown_type = s, this.globalData.enter_dropdown_entrance = c, this.globalData.enter_dropdown_status = g, this.globalData.scene = e.scene = 1019, this.globalData.wallet = l, this.globalData.walletHotel = 1 != l, wx.tcUtil.set(__wxConfig, "appLaunchInfo.scene", 1019), wx.getEnterOptionsSync().scene = 1019, d.newEv({
            pagename: e.path || "no",
            productCode: 2e3,
            label: "底部tab进下拉切换",
            value: "进入下拉成功^" + c + "^系统:" + p + "^",
            expandfield: "" + JSON.stringify(n({
              init: t
            }, e)),
            category: _,
            action: "点击"
          }), wx.setStorageSync("enter_dropdown_1089", Date.now());
          else a ? this.globalData.enter_down = !1 : t && (this.globalData.wallet = 1)
        } else 1019 == e.scene && t ? (this.globalData.wallet = e.query.wallet || 2, this.globalData.walletHotel = 1 != e.query.wallet) : t && (this.globalData.wallet = 1);
      else {
        var w = e.referrerInfo || {},
          m = w.appId || "",
          b = (w.extraData || {}).entrance || "";
        if ("wx6b6a007ad1999b5d" == m) this.globalData.scene = e.scene = 1019, wx.tcUtil.set(__wxConfig, "appLaunchInfo.scene", 1019), wx.getEnterOptionsSync().scene = 1019, "android" == (wx.tcUtil.getSystemInfoSync().platform || "") && !t && d.newEv({
          pagename: e.path || "no",
          productCode: 2e3,
          label: "底部tab进下拉切换",
          value: "进入下拉失败^" + b + "^",
          expandfield: "" + JSON.stringify(n({
            init: t
          }, e)),
          category: _,
          action: "点击"
        }), t && (this.globalData.wallet = 1, d.newEv({
          pagename: e.path || "no",
          productCode: 2e3,
          label: "底部tab进下拉切换",
          value: "小程序重启",
          expandfield: "" + JSON.stringify(n({
            init: t
          }, e)),
          category: _,
          action: "点击"
        }))
      }
    } catch (e) {}
    return e
  },
  onLaunch: function(e) {
    var n = this;
    if (wx.tcUtil.getApp = function() {
        return n
      }, this.globalData.firstIn = 1, 1019 == (e = this.dealWallet(e, !0)).scene && 2 == this.globalData.wallet && (this.globalData.hotel_home_v1 = 1, q = "2000368729"), 1019 == e.scene && 1 == this.globalData.wallet && (q = "2000368728"), this.globalData.hotel_home_ab = "B", this.globalData.appLaunchOptions = e, wx.tcCommon.getPrivacyAuthorization().then((function(e) {})).catch((function(e) {})), e && e.query) {
      var r = "";
      for (var w in e.query)("wxrefid" == w.toLocaleLowerCase() || "refid" == w.toLocaleLowerCase()) && (r = e.query[w]);
      if (r || (r = a(e.query)), e.query.shareUrl) {
        var m = decodeURIComponent(e.query.shareUrl),
          b = new RegExp("(^|&)wxrefid=([^&]*)(&|$)", "i"),
          x = null;
        m.split("?")[1] && m.split("?")[1].match && m.split("?")[1].match(b) && (x = m.split("?")[1].match(b)[2], r = this.globalData.wxrefid = x)
      }
      this.globalData.wxrefid = q = T.outrefid || e.query.outrefid || r || q || "", t(e.query);
      try {
        Object.defineProperty(this.globalData, "outrefid", {
          enumerable: !0,
          configurable: !0,
          get: function() {
            return q
          },
          set: function(e) {}
        }), wx.tcNowPath = e.path
      } catch (e) {}
    }
    if (e.scene && (this.globalData.scene = I = e.scene), e.query._userobj_) {
      var v = wx.tcUtil.get(__wxConfig, "envVersion", "");
      "develop" === v || "trial" === v ? u.getUnionid(2, e.query) : u.getUnionid(1, (function(e) {}), !1)
    } else u.getUnionid(1, (function(e) {}), !1);
    u.checksessiontoken().then((function(e) {})).catch((function(e) {})), 1019 == e.scene && 1 == e.query.wallet && u.getCareMode(!0, {
      scene: 1019,
      wallet: 1
    }).then((function(e) {
      n.globalData.isCareMode = e.isCareMode, n.globalData.careModeAb = e.abResult
    })).catch((function(e) {})), f.initCacheManager();
    try {
      if (("page/home/index/index" == e.path || 1019 != e.scene) && (this.homeComInfo.home_last_tab = wx.getStorageSync("home-lasttab"), 24 == this.homeComInfo.home_last_tab)) {
        var D = wx.tcUtil.getSystemInfoSync(),
          H = D.version || "",
          k = D.SDKVersion || "";
        (D.system || "").toLocaleLowerCase().indexOf("ios") >= 0 && 0 == wx.tcUtil.compareVersion(H, "8.0.53") && wx.tcUtil.compareVersion(k, "3.5.7") > 0 && wx.tcUtil.compareVersion(k, "3.6.4") < 0 && (this.homeComInfo.home_last_tab = 0)
      }
      d.setSessionId(1), (S = require("./page/flightcommon/tq/tq")).tqKit({
        xcxId: "7c7931f02dd64e14674fa1ff9fc8e186"
      }), S.onAppLaunch(e);
      var U = this;
      wx.tcUtil.onUserCaptureScreen((function(e) {
        var t = wx.tcUtil.getPageRoute(),
          a = U.globalData.nowPathInfo;
        t && d.newEv({
          pagename: t,
          productCode: 2e3,
          label: "用户截屏",
          value: "截屏页面地址:" + t + "^h5:" + a.h5 + "^项目:" + (a.project || ""),
          category: "",
          action: "用户截屏"
        })
      }), !0), wx.onMemoryWarning && wx.onMemoryWarning((function(e) {
        console.log(e);
        var t = getCurrentPages(),
          a = "noPage";
        t.length && t[t.length - 1] && (a = t[t.length - 1].route), d.ev(a, 2e3, "memory_warning", e.level, "小程序公共监控上报", "内存警告")
      })), "embedded" == e.apiCategory && wx.onApiCategoryChange && wx.onApiCategoryChange((function(e) {
        if ("embedded" != e.apiCategory) {
          var t = getCurrentPages(),
            a = "noPage";
          t.length && t[t.length - 1] && (a = t[t.length - 1].route), d.ev(a, 2e3, "开启全屏", e, _, C)
        }
      })), wx.checkIsAddedToMyMiniProgram && wx.checkIsAddedToMyMiniProgram({
        success: function(t) {
          d.ev(e && e.path || "page/home/index/index", 2e3, "是否被添加我的小程序", t.added, _, C)
        }
      }), (0, l.reportPerformance)()
    } catch (t) {
      setTimeout((function() {
        d.ev(e && e.path || "page/home/index/index", 2e3, "小程序初始化报错", t, "小程序公共监控上报", "微信前端js报错")
      }), 300)
    }
    u.clearABCache(), u.initAbTest(), u.getAbTesting(["20240911_tq_compress_data"], (function(e) {
      n.globalData.tqZipAB = e["20240911_tq_compress_data"] || "Z"
    }));
    try {
      (function() {
        try {
          var e = Date.now(),
            t = require("./page/hotelfw/lib/build/app-extends");
          wx.tn = {
            tsCommon: t(),
            regeneratorRuntime: require("./util/regenerator-runtime")
          }, require("./page/hotelfw/lib/index"), d.ev("start", 2e3, "框架初始化耗时", Date.now() - e, "小程序公共监控上报", _, C)
        } catch (e) {
          console.error("requireHotel fail", e)
        }
      })(), setTimeout((function() {
        require("./page/home/index/store/index")
      }), 0)
    } catch (e) {}
    this.getNavHeight();
    try {
      (0, s.HotStart)(), (new y).init(), this.UpdateManager(e.scene), "1168" == e.scene && setTimeout((function() {
        d.ev(e.path + "?" + wx.tcUtil.JsonToQuery(e.query), 2e3, "外部APP打开小程序", "^" + wx.tcUtil.get(__wxConfig, "host.appId") + "^", _, C)
      }), 0), console.log("--------- pubConfig ---------", p), d.ev(e.path + "?" + wx.tcUtil.JsonToQuery(e.query), 2e3, "系统信息", Object.assign({}, this.globalData.comSystemInfo, e, p), _, C);
      ["page/home/index/index", "page/home/transfer/transfer"].indexOf(e.path) < 0 && setTimeout((function() {
        n.wxstart()
      }), 1e3);
      var P = wx.tcUtil.batchGetStorageSync(["diyIsClosed", "common-SDKVersionInfo"]),
        A = o(P, 2),
        O = A[0],
        N = A[1],
        E = void 0 === N ? {} : N;
      this.globalData.diyIsClosed = O;
      var B = wx.version || {};
      if (B.updateTime && E.updateTime != B.updateTime && (d.ev("page/home/index/index", 2e3, "基础库信息", B, _, C), wx.setStorage({
          key: "common-SDKVersionInfo",
          data: B
        })), "1089" == e.scene) {
        var M = __wxConfig.appLaunchInfo || {};
        M.scene_note && d.ev(e.path, 2e3, "下拉入口", "场景值：" + M.scene + "^位置：" + M.scene_note + "^启动耗时：" + (M.clickTimestamp ? Date.now() - M.clickTimestamp : ""), _, C)
      }
      if ("1089" == e.scene || "1019" == e.scene) "A" == (wx.getExptInfoSync && wx.getExptInfoSync(["expt_1764233190"]).expt_1764233190) && this.startHangMonitor()
    } catch (e) {}
    this.commonEvent.listen((function(e) {
      var t = wx.tcUtil.get(e, "Data.comconfig") || {};
      t.payEvSwitch && (0, i.wxHook)(), t.storageSwitch && (0, c.statisticStorage)(), t.rewriteConfig && t.rewriteConfig.switch && setTimeout((function() {
        (0, h.rewriteInit)(t.rewriteConfig.hash)
      }), 0)
    })), g.default.init(this, e);
    try {
      wx.cloud.gateway = wx.cloud.services.Gateway({
        domain: "a1d5d54e1-wx621112590b635086.sh.wxgateway.com"
      })
    } catch (e) {}
  },
  getNavHeight: function() {
    var e = this;
    try {
      var t = this.globalData.comSystemInfo = wx.tcUtil.getSystemInfoSync() || {},
        a = 68,
        o = this.isIphoneWithNotch(t.brand, t.model),
        n = this.isAndroidWithNotch(t.model),
        i = this.isIphone(t.system);
      this.globalData.isIPhone = i, this.globalData.canTimeout = d.compareVersion(t.SDKVersion, "2.10.0") >= 0, t.statusBarHeight || (t.statusBarHeight = 20, o && (t.statusBarHeight = 44), n && (t.statusBarHeight = 48)), i && (a = 64), this.globalData.totalNavHeightNew = t.statusBarHeight - 20 + a, this.globalData.statusBarHeightNew = t.statusBarHeight
    } catch (t) {
      wx.getSystemInfo({
        success: function(t) {
          e.globalData.comSystemInfo = t;
          var a = 68,
            o = e.isIphoneWithNotch(t.brand, t.model),
            n = e.isAndroidWithNotch(t.model),
            i = e.isIphone(t.system);
          e.globalData.isIPhone = i, t.statusBarHeight || (t.statusBarHeight = 20, o && (t.statusBarHeight = 44), n && (t.statusBarHeight = 48)), i && (a = 64), e.globalData.totalNavHeightNew = t.statusBarHeight - 20 + a, e.globalData.statusBarHeightNew = t.statusBarHeight, e.globalData.canTimeout = d.compareVersion(t.SDKVersion, "2.10.0") >= 0
        }
      })
    }
  },
  isIphoneWithNotch: function(e, t) {
    return "iPhone" === e && /unknown|iPhone X/.test(t)
  },
  isAndroidWithNotch: function(e) {
    return /MI 8|PAAM00|COR-AL00/.test(e)
  },
  isIphone: function(e) {
    return /iOS/.test(e)
  },
  elTimeStart: function() {
    wx.tn && wx.tn.getShadowInstance().setXStart()
  },
  onShow: function(e) {
    var o = this;
    e = this.dealWallet(e);
    try {
      if (this.globalData._requestPaymenting = !1, this.globalData.appShowOptions = e, e.query.gdt_vid) {
        var n = e.query.gdt_vid,
          i = e.query.weixinadinfo,
          r = 0;
        if (i) r = i.split(".")[0];
        var l = JSON.stringify({
          gdt_vid: n,
          aid: r
        });
        this.globalData.reportAdInfo = {
          gdt_vid: n,
          aid: r
        };
        var s = "?";
        s += d.formatOptions(e.query), setTimeout((function() {
          d.page("/" + e.path + s, 2e3, "", "", "", "", "", "", "", l)
        }), 0)
      }
      d.setSessionId(), this.elTimeStart()
    } catch (e) {}
    this.globalData.appShow = !0, this.globalData.apiCategory = e.apiCategory || "", b = Date.now();
    if (e && 1038 === e.scene && (1 == wx.getStorageSync("tranGrabWithHolding") || wx.getStorageSync("tranBookWithHolding")) && -1 != ["page/train/webapp/incrementPay/incrementPay", "page/train/webapp/grabBook/grabBook", "page/train/grab/grabOrderDetail/grabOrderDetail", "page/train/webapp/grabBookSecondStep/grabBookSecondStep", "page/train/webapp/grabChangeTicket/grabChangeTicket", "page/train/webapp/neworderdetail/neworderdetail", "page/train/webapp/trainbook/trainbook"].indexOf(e.path)) {
      var c = e.referrerInfo,
        g = c.appId,
        h = c.extraData;
      if ("wxbd687630cd02ce1d" == g) {
        if (h && "SUCCESS" == h.return_code && ("page/train/webapp/neworderdetail/neworderdetail" == e.path || "page/train/webapp/trainbook/trainbook" == e.path ? wx.setStorageSync("tranBookWithHoldSuc", !0) : wx.setStorageSync("tranGrabWithHoldSuc", !0)), "page/train/webapp/incrementPay/incrementPay" == e.path) {
          var p = "?";
          for (var f in e.query) p = p + f + "=" + e.query[f] + "&";
          return void wx.redirectTo({
            url: "/page/train/webapp/incrementPay/incrementPay" + p
          })
        }
        console.log("appjs中的onshow")
      }
    }
    if (e && 1038 === e.scene && ("page/bus/webapp/booking/booking" == e.path || "page/bus/webapp/orderdetail/orderdetail" == e.path)) {
      var w = e.referrerInfo,
        y = w.appId,
        v = w.extraData,
        D = wx.getStorageSync("bus_orderSerialId");
      if ("wxbd687630cd02ce1d" == y && D) {
        if (void 0 === v) return wx.removeStorageSync("bus_orderSerialId"), void wx.redirectTo({
          url: "/page/bus/webapp/orderdetail/orderdetail?orderSerialId=" + D
        });
        if ("SUCCESS" == v.return_code) return wx.removeStorageSync("bus_orderSerialId"), void wx.redirectTo({
          url: "/page/bus/webapp/orderdetail/orderdetail?orderSerialId=" + D
        })
      }
    }
    if (console.log(e), e) {
      this.globalData.shareTicket = e.shareTicket || "", e.shareTicket && u.getOpenGId().then((function(e) {
        o.globalData.com_openGId = e.openGId || ""
      })).catch((function(e) {}));
      var H = e.scene;
      if (this.globalData.scene = H, 1 == x) try {
        setTimeout((function() {
          if (o.globalData.appLaunch) {
            var n = null;
            if (e.query && (e.query.wxrefid || e.query.a || e.query.shareUrl)) {
              if (e.query.wxrefid) n = e.query.wxrefid;
              else if (e.query.a) {
                var i = e.query.a.split("_");
                i[2] && (n = i[2].slice(0, -2))
              } else if (e.query.shareUrl) {
                var r = decodeURIComponent(e.query.shareUrl),
                  l = new RegExp("(^|&)wxrefid=([^&]*)(&|$)", "i");
                r.split("?")[1] && r.split("?")[1].match && r.split("?")[1].match(l) && (n = r.split("?")[1].match(l)[2])
              } else n = a(e.query);
              if (n) {
                try {
                  wx.setStorageSync("bus_refid", n)
                } catch (e) {}
                o.globalData.wxrefid = n
              }
            }
            q = e.query.outrefid || n || "", 1019 == H && (q = 2 == o.globalData.wallet ? "2000368729" : "2000368728"), t(e.query)
          } else 1019 == H && 2 == o.globalData.wallet && (q = "2000368729")
        }), 0)
      } catch (e) {}
      x = 1
    }
    if (this.globalData.firstIn ? (this.globalData.firstIn = 0, setTimeout((function() {
        d.ev("page/home/index/index", 2e3, "小程序初始化时间", Date.now() - m, _, C)
      }), 0)) : (this.globalData.onShow = 1, u.initAbTest(), u.checkTCsectoken()), e && 1038 === e.scene) {
      var T = void 0;
      1 == wx.getStorageSync("HX_ISPAYING_WITHHOLD_FLAG") && "page/train/subtrain/transfer/pages/orderdetail/orderdetail" == e.path && (T = 1), 1 == wx.getStorageSync("HX_DKH5_PAYWITHHOLD") && "page/train/subtrain/transfer/pages/withhold/index" == e.path && (T = 2, wx.setStorageSync("HX-PAYWITHHOLD-H5-ONLOAD", !0));
      var k = e.referrerInfo,
        U = k.appId,
        P = k.extraData;
      "wxbd687630cd02ce1d" == U && P && "SUCCESS" == P.return_code && (1 == T && wx.setStorageSync("HXBookingWithHoldSuc", !0), 2 == T && wx.setStorageSync("HXH5BookingWithHoldSuc", !0))
    }
    if (e && 1038 === e.scene && e.referrerInfo && ("page/train/subway/pages/index/index" == e.path || "page/train/subway/pages/buyWeekCard/buyWeekCard" == e.path)) {
      var A = e.referrerInfo,
        O = A.appId,
        N = A.extraData;
      "wxbd687630cd02ce1d" == O && (void 0 === N ? this.globalData.subway.referrerInfoFlag = "unsure" : "SUCCESS" == N.return_code ? this.globalData.subway.referrerInfoFlag = "success" : this.globalData.subway.referrerInfoFlag = "fail")
    }
    if (e && 1038 === e.scene) {
      var E = e.referrerInfo.appId,
        B = wx.tcUtil.JsonToQuery(e.query);
      d.ev(e.path, 2e3, "第3方小程序进入", "^appid:" + E + "^页面路径:" + e.path + "?" + B + "^", _, C)
    }
    try {
      S.onAppShow(e)
    } catch (e) {}
    I != this.globalData.scene && (I = this.globalData.scene, wx.tcUtil.clearSystemInfo(), this.getNavHeight()), 1023 == this.globalData.scene && d.reportDesktop(this), e.query && e.query.click_id && wx.setStorage({
      key: "iflight_ad_click_id",
      data: {
        value: e.query.click_id,
        time: Date.now()
      }
    })
  },
  onHide: function() {
    this.globalData.onHide = 1, this.globalData.appShow = !1, this.globalData.autoLoginFlag = 0;
    var e = "-";
    try {
      e = encodeURIComponent(JSON.stringify(wx.trace.hash))
    } catch (e) {}
    try {
      var t = !1,
        a = !1,
        o = getCurrentPages(),
        n = "no";
      if (o.length > 0) {
        var i = o[o.length - 1];
        if (i && (n = i.route + "?" + d.formatOptions(i.options), t = /^\/?page\/hotel\//i.test(n), "page/home/index/index" == i.route)) {
          a = !0;
          var r = i.data.active;
          switch (r) {
            case 1:
              r = [1, 5, 23, 27, 30][i.data.flightActive];
              break;
            case 2:
              r = [2, 4, 22][i.data.busActive];
              break;
            case 3:
              r = [3, 6, 7, 26, 37][i.data.hotelActive], t = !0
          }
          n += "&tab=" + r
        }
      }
      d.ev(n, "2000", "退出小程序", "退出小程序", _, C), d.ev(n, "2000", "关闭小程序", "^退出小程序^版本:" + this.globalData.careModeAb + "^" + (this.globalData.isCareMode ? "老年版" : "标准版") + "^", _, C);
      var l = this.globalData.appLaunchOptions.path || "";
      if (a && "page/home/index/index" == l && !1 === wx.tcUtil.get(wx, "homeUtil.commonVm.hasHandlePage") && !H) {
        H = 1;
        var s = wx.tcUtil.getPage() || {},
          c = s.data || {},
          g = ["大首页", Date.now() - b, c.active, s.__viewIsReady || !1, c.pageReady || !1, c.hotelLocationType, c.hotelLocResType, c.locationEnabled, c.locationAuth, 0, e].join("^");
        this.detectJsHang(n) && (g += "^JS卡顿"), d.ev(n, "2000", "退出小程序", g, _, C)
      }
      t && d.newEv({
        pagename: n,
        productCode: 2132,
        category: "通用页",
        action: "info",
        label: "退后台"
      }), setTimeout((function() {
        d.postEV(1), d.postPage()
      }), 100), S.onAppHide(), this.globalData.homeRetain && (d.ev(n, "2000", "首页拦截后退出", Date.now() - this.globalData.homeRetain, _, C), this.globalData.homeRetain = 0)
    } catch (e) {}
  },
  onError: function(e) {
    try {
      var t = getCurrentPages();
      if (t && t.length) {
        var a = t[t.length - 1] && t[t.length - 1].route || "pageNo";
        d.ev(a, 2e3, "小程序报错", e, "小程序公共监控上报", "微信前端js报错");
        var o = new RegExp("^page/flight+", "gi"),
          n = new RegExp("^page/iflight+", "gi"),
          i = new RegExp("^page/train+", "gi"),
          r = new RegExp("^page/mergeTrain+", "gi"),
          l = new RegExp("^page/newbus+", "gi"),
          s = new RegExp("^page/newusecar+", "gi");
        (o.test(a) || n.test(a) || i.test(a) || r.test(a) || l.test(a) || s.test(a)) && S.onAppError(e)
      } else d.ev("pageNo", 2e3, "小程序报错", e, "小程序公共监控上报", "微信前端js报错")
    } catch (e) {}
  },
  onUnhandledRejection: function(e) {
    var t = wx.tcUtil,
      a = t.get(e, "reason.name", ""),
      o = t.get(e, "reason.stack") || t.get(e, "reason.message") || e;
    if (o && a && a.indexOf("Error") >= 0) {
      o = a + "\n" + o;
      var n = t.getPageRoute() || "pageNo";
      d.ev(n, 2e3, "小程序报错", o, "小程序公共监控上报", "微信前端js报错")
    }
  },
  onPageNotFound: function(e) {
    if (e.isEntryPage || "appLaunch" === e.openType) {
      var t = "/page/home/index/index";
      if (0 == e.path.indexOf("https://")) {
        var a = wx.tcUtil.JsonToQuery(e.query || {});
        t = "/page/home/webview/webview?src=" + encodeURIComponent(e.path + "?" + a)
      }
      0 == e.path.indexOf("https%3A%2F%2F") && (t = "/page/home/webview/webview?src=" + e.path), wx.reLaunch({
        url: t
      })
    }
    d.ev("page/home/index/index", 2e3, "页面不存在", "^着陆页^" + e.path, "小程序", C)
  },
  UpdateManager: w.UpdateManager,
  homeComInfo: {
    home_last_tab: "",
    hasGetScreen: [],
    hasShowScreen: !1
  },
  commonEvent: new f.Event,
  globalData: {
    pageRenderInfo: {},
    privacyAuthorNumber: 0,
    lang: 1,
    comSystemInfo: {},
    hotel_isdowngrade: !1,
    com_openGId: "",
    getBindNum: 1,
    canTimeout: !1,
    bottomTab: [],
    serviceAbnormal: {
      requestFail: !1,
      homeNoticeFail: !1,
      event: function() {}
    },
    shareTicket: "",
    hideNavBar: !1,
    totalNavHeight: 0,
    totalNavHeightNew: 0,
    isIPhone: !1,
    statusBarHeight: 20,
    statusBarHeightNew: 20,
    timedifference: 0,
    wallet: "",
    walletHotel: !1,
    TCsectoken: T.TCsectoken || "",
    TCsectokenOverTime: T.TCsectokenOverTime || 0,
    tjObj: {},
    appShow: !0,
    userInfo: null,
    scene: null,
    wxrefid: null,
    outrefid: "",
    firstIn: 1,
    onShow: 0,
    onHide: 0,
    webviewBack: !1,
    orderCenter: {
      tab: 1,
      orderLoad: !1,
      fromorder: !1
    },
    existUnpaid: !1,
    hotelOf: "",
    hotel: {
      currentTabIndex: 0,
      isCurrentCityLocated: !1,
      hotelStartDate: "1",
      hotelEndDate: "2",
      iHotelStartDate: "3",
      iHotelEndDate: "4",
      clockHotelStartDate: "1",
      hotelLocation: {},
      H5PageSwitch: !1,
      HotelGoodsTag: null,
      ch: "tcwxho_hotelgeneral",
      getHotelAuthorizeUrl: function(e) {
        var t = encodeURIComponent;
        return e = "https://x.elong.com/authorize/weixin/code/?backUrl=" + t(e) + "&ticket={0}&from=tc", e = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wxf5f19f298d69d701&redirect_uri=" + t(e) + "&response_type=code&scope=snsapi_base#wechat_redirect", "/page/home/webview/webview?src=" + t("https://wx.17u.cn/wxinfo/wxmember/RedirectTicketToEl?url=" + t(e).replace("%257B0%257D", t("{0}")))
      },
      iHotelCity: {
        name: "北京",
        id: "1102",
        type: 0,
        address: "",
        fromType: 0
      },
      hotelCity: {
        name: "北京",
        id: "1104",
        type: 0,
        address: "",
        fromType: 0
      },
      hotelKeyword: null,
      ihotelKeyword: null,
      clockhotelKeyword: null,
      setHomeInnerHotelDatePre: null,
      setHomeInnerHotelDate: function(e) {
        console.log("提前调用 hotel.setHomeInnerHotelDate"), getApp().globalData.hotel.setHomeInnerHotelDatePre = e
      },
      setCity: function(e) {
        console.log("提前调用 hotel.setCity")
      },
      setHotelKeyWord: function(e) {
        console.log("提前调用 hotel.setHotelKeyWord")
      },
      setTabIndex: function(e) {},
      hotelTipPopEvent: new f.Event,
      hotelBannerEvent: new f.Event,
      memberProperty: {
        hasflyorder: null,
        hasflyintorder: null,
        hastrainorder: null,
        hasscenic: null
      },
      setHomeDataPre: null,
      setHomeData: function(e) {
        console.log("提前调用 hotel.setHomeData"), getApp().globalData.hotel.setHomeDataPre = e
      },
      getNewMemberPopGift: function() {
        return wx.getStorageSync("xkZXDataNewMember") || wx.getStorageSync("xkZXData")
      },
      setNewMemberPopGift: function(e) {
        wx.setStorageSync("xkZXDataNewMember", e), wx.setStorageSync("xkZXData", e)
      },
      studentState: 0,
      isDisability: null
    },
    homeTripCardData: {
      show: !0,
      settingShow: !1
    },
    homeTravel: {},
    homeTrain: {},
    flight: {},
    homeBus: {},
    train: {},
    hometab: void 0,
    homeOptions: {},
    flightCommon: {
      flightTraceIdKey: ""
    },
    topCitySelectCallBack: function() {},
    commonRealNameCallBack: function() {},
    subway: {
      userAllInfo: null,
      indexConfig: null,
      supportCityList: null,
      openCityList: null,
      cityCode: 317,
      referrerInfoFlag: null,
      refid: "",
      openId: null
    },
    useCar: {},
    mall_address: null
  },
  comWebSetH5Data: function(e) {},
  scenicGlobalData: {
    userRefid: "333794971"
  },
  flightGlobalData: {},
  iflightGlobalData: {},
  wlGlobalData: {},
  orderTravelGlobal: {},
  syncIgnoreDo: function(e, t) {
    if ("function" == typeof t)
      if (e = e || this, D) console.log("sync ignored");
      else {
        D = !0, clearTimeout(v), v = setTimeout((function() {
          D = !1
        }), 1e3);
        for (var a = arguments.length, o = Array(a > 2 ? a - 2 : 0), n = 2; a > n; n++) o[n - 2] = arguments[n];
        t.call.apply(t, [e].concat(o))
      }
  },
  unlockSyncDo: function() {
    clearTimeout(v), D = !1
  },
  lastHeartbeat: 0,
  hangMonitorTimer: null,
  startHangMonitor: function() {
    var e = this;
    this.lastHeartbeat = Date.now();
    var t = 0;
    this.hangMonitorTimer = setInterval((function() {
      e.lastHeartbeat = Date.now(), ++t > 20 && (clearInterval(e.hangMonitorTimer), e.hangMonitorTimer = null)
    }), 500)
  },
  detectJsHang: function(e) {
    try {
      if (this.lastHeartbeat && this.hangMonitorTimer)
        if (clearInterval(this.hangMonitorTimer), this.hangMonitorTimer = null, Date.now() - this.lastHeartbeat > 1e3) return !0;
      return !1
    } catch (e) {
      return !1
    }
  },
  wxstart: function(e) {
    var t = "",
      a = "",
      o = wx.tcUtil.getSystemInfoSync().brand || "",
      n = function() {
        wx.startWifi({
          complete: function() {
            wx.getConnectedWifi({
              complete: function(e) {
                a = wx.tcUtil.get(e, "wifi.SSID", ""), wx.stopWifi({
                  complete: function() {}
                }), i()
              }
            })
          }
        })
      },
      i = function() {
        u.getUnionid((function(n, i, r) {
          f.requestData({
            url: "https://wx.17u.cn/trendapi/wxstart",
            method: "POST",
            timeout: 3e3,
            priority: 3,
            header: {
              "Content-Type": "text/plain"
            },
            data: encodeURIComponent(JSON.stringify({
              member_id: r || "",
              open_id: i || "",
              union_id: n || "",
              member_system: "33",
              login_time: m,
              login_channel: 0,
              bind_mobile: "",
              device_token: e || "",
              networkType: t,
              manufacturer: o,
              wifi_name: a,
              app_id: "wx336dcaf6a1ecf632"
            }))
          })
        }), (function() {}), !1, !0)
      };
    wx.getNetworkType({
      complete: function(e) {
        t = wx.tcUtil.get(e, "networkType", ""), n()
      }
    })
  },
  fp: "",
  appGlobalEvent: (0, r.default)()
});