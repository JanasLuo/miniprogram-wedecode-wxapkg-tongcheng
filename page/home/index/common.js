var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = t(require("../../../util/util")),
  a = (t(require("../../../util/userInfo")), t(require("../../../util/common.js"))),
  o = require("./util/index"),
  i = require("./store/index.js"),
  r = getApp(),
  n = "/page/home/index/index";
module.exports = {
  data: {
    tabHasMarkImg: 1
  },
  onLoad: function(t) {
    var e = this;
    try {
      getApp().commonEvent.listen((function(t) {
        var a = wx.tcUtil.get(t, "Data.comconfig.bigEvent", !1),
          o = wx.tcUtil.get(t, "Data.comconfig.bigEventContent", !1);
        e.setData({
          bigEvent: a,
          bigEventCon: o
        })
      }))
    } catch (t) {}
  },
  onShow: function() {},
  getEventTracker: function(t, e) {
    var o = this.data,
      i = o.active,
      r = o.flightActive,
      c = o.hotelActive,
      u = o.busActive,
      s = (o.sceneryActive, o._usecarActive);
    3 == t && (i = 3, c = 0);
    var l = "";
    return 0 == i && (l = "火车票"), 1 == i && (l = ["机票", "国际机票", "特价机票", "多程", "往返"][r] || ""), 2 == i && (l = ["汽车票", "船票", "巴士快线", "机场巴士", "城际巴士"][u] || ""), 3 == i && (l = ["酒店", "国际酒店", "钟点房", "民宿"][c] || ""), 24 == i && (l = "旅游"), 33 == i && (l = ["接送机", "接送火车", "打车", "顺风车", "租车"][s] || ""), 0 === t && (l = "公共"), e ? a.default.eventTrackNoOpenId(n, 2e3, "微信同程入口-首页-小程序", l) : a.default.eventTrack(n, 2e3, "微信同程入口-首页-小程序", l)
  },
  tcTrackEvent: function(t, e, a, o) {
    i.commonVm.ubtEvent.apply(i.commonVm, arguments)
  },
  dateAdd: function(t, e) {
    return e.setDate(e.getDate() + t), e
  },
  ajax3: o.ajax3,
  getTabTip: function() {
    var t = this,
      a = o._wx.getStorageSync("bottom-tab-marks") || [];
    r.globalData.bottomTab = [];
    var n = getApp().globalData.hotelSessionToken || "",
      c = wx.tcUtil.getUser().unionId,
      u = null;
    try {
      u = wx.getExptInfoSync(["expt_1704263221"])
    } catch (a) {
      u = null
    }
    var s = "";
    u && (s = u.expt_1704263221 || ""), a = a.slice(-200), i.commonVm.ajax4({
      apis: [{
        method: "bottommark",
        data: {
          bottomMarkFilter: a,
          wfxabver: s
        }
      }],
      header: {
        elCookie: "SessionToken=".concat(n, "; AUTH_UNIONID=").concat(c, "; outerFrom=").concat(getApp().globalData.hotelOf || "100000", "; ").concat(wx.elong_api.getAllCookie() || "")
      },
      complete: function(o) {
        var i = o.data,
          n = e.default.getJSON(i, "Data.bottommark") || [];
        n.forEach((function(e, o) {
          var i = {
            8017: 0,
            8018: 1,
            8019: 2,
            8020: 3,
            8028: 4,
            8031: 2,
            8032: 5
          };
          if ("8017801880198020802880318032".indexOf(e.ModularId) >= 0) {
            if (e.SubscriptShow && a.indexOf(e.SubCacheKey) >= 0 || 0 == e.SubscriptShow) return;
            if ("page/home/index/index" == t.route && 0 != e.Subscript && r.globalData.comSystemInfo.windowWidth <= 320) return;
            r.globalData.bottomTab[i[e.ModularId]] = e, t.tcTrackEvent("", "公共", "底部tab角标", "^tab:".concat(["首页", "里程兑换", "订单", "我的", "目的地", "赚钱"][i[e.ModularId]], "^曝光").concat(e.SceneId ? "^场景:" + e.SceneId : "", "^").concat(e.CrowdName ? "人群:" + e.CrowdName : ""))
          } else r.globalData.bottomTab = []
        })), t.setTabbar(), getApp().globalData.existUnpaid = !!(n[0] || {}).ExistUnpaid
      }
    })
  },
  getTabmark: function() {
    var t = this,
      a = o._wx.getStorageSync("home-tab-marks") || [],
      n = Date.now(),
      c = [];
    a.forEach((function(t, e) {
      n - t.times > 864e5 && c.push(t.SubCacheKey)
    }));
    var u = 3;
    i.commonVm.ajax4({
      data: {
        method: "tabmark",
        tabMarkFilter: c
      },
      success: function(a) {
        var i = a.data,
          n = i,
          c = (i = (i || {}).Data || {}).tabmark || [];
        if (n.ServerTime) {
          var s = new Date(n.ServerTime.replace(/-/g, "/")).getTime() - Date.now();
          wx.setStorage({
            key: "serverTimeDiff",
            data: s
          }), e.default.$serverTime.trigger(s)
        } else e.default.$serverTime.trigger(0);
        if (!c.length) return !1;
        var l = o._wx.getStorageSync("home-redDots") || "",
          b = {
            8002: "0",
            8003: "1",
            8004: "3",
            8005: "2",
            8013: "24",
            8022: "33",
            8006: "5",
            8007: "6",
            8008: "7",
            8009: "8",
            8010: "9",
            8011: "10",
            8012: "11",
            8014: "23",
            8015: "26",
            8016: "30",
            8029: "25",
            8025: "38",
            8030: "39",
            8023: "31",
            8024: "32",
            8026: "40"
          },
          m = {};
        c.forEach((function(e, a) {
          e.SubscriptShow && l.indexOf(e.SubCacheKey) >= 0 || 0 == e.SubscriptShow ? e.Subscript = 0 : 0 != e.Subscript && r.globalData.comSystemInfo.windowWidth <= 320 ? e.Subscript = 1 : 2 == e.Subscript ? (e.Subscript = 4, e.SubScriptUrl = "https://file.40017.cn/touchweixinqq/weixin/home/img/index/icon_hot.png") : 3 == e.Subscript && (e.Subscript = 4, e.SubScriptUrl = "https://file.40017.cn/touchweixinqq/weixin/home/img/index/icon_new.png");
          var o = +b[e.ModularId];
          m[o] = e;
          0 !== e.Subscript && t.tcTrackEvent("", "公共", "tab标识", "^项目:[".concat({
            0: "火车票",
            1: "机票",
            2: "汽车票",
            3: "酒店",
            24: "旅游",
            33: "用车"
          } [t.data.active], "]^标识名称:[").concat(e.SubCacheKey, "]^操作：显示标签^用户标签：[后台配置用户类型]^")), e.SubscriptShow && e.Subscript >= 1 && [0, 1, 2, 3, 33, 24].indexOf(o) >= 0 && (u = 2)
        })), t.setState({
          tabMark: m
        })
      },
      fail: function() {
        e.default.$serverTime.trigger(0)
      },
      complete: function() {
        t.stopRefresh(), t.setState({
          tabHasMarkImg: u
        })
      }
    })
  },
  setTabbar: function() {
    var t = this.selectComponent("#tabbar");
    t && t.setBadge && t.setBadge(2)
  },
  pagetouchover: function(t) {},
  homeTounchMove: function(t) {
    1 == this.selfData.hotelFixType && (this.selfData.hotelFixType = 2)
  }
};