var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = e(require("../../util/memberInfo.js")),
  i = e(require("../../behavior/index")),
  r = "../../../../../../util/",
  o = require(r + "common.js"),
  c = (require(r + "util.js"), require("../../../../../../util/regenerator-runtime.js"), "订单动态推荐"),
  s = "微信同程入口-订单-小程序";
Component({
  behaviors: [i.default],
  properties: {
    sourceType: Number,
    caller: String,
    status: String,
    showTeJiaImg: Boolean
  },
  data: {
    hotelData: new Object,
    flightData: new Object,
    viewBanner: !1,
    hasItemList: !1,
    swipInfo: {
      indicatorDots: !0,
      autoplay: !0,
      interval: 3e3,
      duration: 500,
      items: []
    },
    jipiaoBanner: {
      url: "",
      picurl: "",
      viewBanner: !1
    },
    jiudianBanner: {
      url: "",
      picurl: "",
      viewBanner: !1
    }
  },
  methods: {
    getAdRecommend: function() {
      var e = this;
      return a(t().mark((function a() {
        var i, r, o, d, l, u, h, p, g, m;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, t.next = 3, e.syncPrivacySettingSwitch();
            case 3:
              if (i = !t.sent.diySwitch, r = wx.getStorageSync("home-banner-close"), !0 !== i && !0 !== r) {
                t.next = 7;
                break
              }
              return t.abrupt("return");
            case 7:
              return o = n.default.getMemberid(), d = n.default.getElCardNo(), 1, "allIndent" === e.data.caller && 2, l = {
                mid: o,
                ecd: d,
                sourceType: e.properties.sourceType,
                diyIsClosed: i,
                homebannerclose: r
              }, (u = wx.getStorageSync("commonLocationCache")) && u.data && (l.cityId = u.data.Id, l.lat = u.data.latitude, l.lon = u.data.longitude), e.setHotelParam(l), t.next = 13, e.__ajax("getRecommendAd", l, "POST", e.data.caller);
            case 13:
              (h = t.sent) && h.data && h.data.body && ((p = h.data.body)[2] && p[2].itemList && (e.setData({
                flightData: h.data.body[2],
                hasItemList: !0
              }), e.trackJiPiaoList(p[2].itemList)), p[1] && p[1].itemList && (e.setData({
                hotelData: h.data.body[1],
                hasItemList: !0
              }), e.trackJiuDianList(p[1].itemList)), p.banners && e.setData({
                viewBanner: p.banners.viewBanner,
                swipInfo: p.banners.swipInfo
              }), p.jipiaoBanner && e.setData({
                jipiaoBanner: p.jipiaoBanner
              }), p.jiudianBanner && e.setData({
                jiudianBanner: p.jiudianBanner
              }), g = "5" == e.data.sourceType ? "^".concat(c, "呈现^") : "^".concat("订单空态页", "呈现^"), m = "5" == e.data.sourceType ? c : "订单空态页", e.appendPageNameTrack(g, g, s, m)), t.next = 20;
              break;
            case 17:
              t.prev = 17, t.t0 = t.catch(0), console.log(t.t0);
            case 20:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [0, 17]
        ])
      })))()
    },
    setHotelParam: function(e) {
      try {
        var t = wx.tn.getShadowInstance().$api.getAllCookie(),
          a = wx.tn.getShadowInstance().$api.getEStorage("THIRD_GROUP_INFO");
        e.cookie = t || "", e.thirdGroupInfo = a || ""
      } catch (e) {
        console.log(e)
      }
    },
    gotoHotelItem: function(e) {
      e && e.detail && ("5" == this.data.sourceType && (e.detail.label = c, e.detail.action = "点击酒店-订单动态推荐"), this.appendPageNameTrack(e.detail.value, e.detail.label, e.detail.category, e.detail.action), this.openUrl(e.detail.link))
    },
    gotoFlightItem: function(e) {
      e && e.detail && ("5" == this.data.sourceType && (e.detail.label = c, e.detail.action = "点击机票-订单动态推荐"), this.appendPageNameTrack(e.detail.value, e.detail.label, e.detail.category, e.detail.action), this.openUrl(e.detail.link))
    },
    gotoBannerUrl: function(e) {
      var t = e.currentTarget.dataset.url;
      this.appendTrack(t, "banner", s, "订单空态页"), this.openUrl(t)
    },
    trackJiPiaoList: function(e) {
      if (e && e.length) {
        for (var t = "^", a = 0; a < e.length; a++) {
          var n = e[a];
          n.extendData && n.extendData.startCityCode && n.extendData.endCityCode && (t = "".concat(t).concat(n.extendData.startCityCode, "-").concat(n.extendData.endCityCode, "^"))
        }
        "5" == this.data.sourceType ? (this.setData({
          flightAnch: {
            val: t,
            action: "呈现机票"
          }
        }), this.appendPageNameTrack(t, c, s, "呈现机票-订单动态推荐")) : this.appendPageNameTrack(t, "订单空态页", s, "机票订单空态页呈现"), this.setAnchor(this, "#recomflight")
      }
    },
    trackJiuDianList: function(e) {
      if (e && e.length) {
        for (var t = "^", a = 0; a < e.length; a++) {
          var n = e[a];
          n.extendData && n.extendData.resId && (t = "".concat(t).concat(n.extendData.resId, "^"))
        }
        "5" == this.data.sourceType ? (this.setData({
          hotelAnch: {
            val: t,
            action: "呈现酒店"
          }
        }), this.appendPageNameTrack(t, c, s, "呈现酒店-订单动态推荐")) : this.appendPageNameTrack(t, "订单空态页", s, "酒店订单空态页呈现")
      }
      this.setAnchor(this, "#recomhotel")
    },
    setAnchor: function(e, t) {
      var a = this;
      e.createIntersectionObserver().relativeToViewport({
        bottom: 10
      }).observe(t, (function(e) {
        var t = {};
        e && e.dataset && e.dataset.item && (t = e.dataset.item), t.val && ("recomflight" == e.id && (a.data.anchorLogFlight || (a.appendPageNameTrack(t.val, "".concat(c, "-锚点"), s, "".concat(t.action, "-订单动态推荐")), a.setData({
          anchorLogFlight: !0
        }))), "recomhotel" == e.id && (a.data.anchorLogHotel || (a.appendPageNameTrack(t.val, "".concat(c, "-锚点"), s, "".concat(t.action, "-订单动态推荐")), a.setData({
          anchorLogHotel: !0
        }))))
      }))
    },
    appendPageNameTrack: function(e, t, a, n) {
      var i = this.getPageName();
      "" != i && (e = "".concat(e).concat(i, "^")), this.appendTrack(e, t, a, n)
    },
    appendTrack: function(e, t, a, n) {
      var i, r = this.data.caller;
      try {
        i = "allIndent" === r ? "/page/home/order/order" : "/page/pubBusiness/views/indents/mineindent/mineindent", o.ev(i, "my_orders", t, "".concat(e), a, n)
      } catch (e) {
        console.warn("埋点异常")
      }
    },
    getPageName: function() {
      var e = this.data.caller;
      if ("allIndent" === e) return "全部订单";
      if ("mineIndent" === e) switch (this.data.status) {
        case "0":
          return "我的全部";
        case "1":
          return "我的待付款";
        case "2":
          return "我的待出行";
        case "3":
          return "我的待点评";
        default:
          return ""
      }
      return ""
    },
    syncPrivacySettingSwitch: function() {
      return new Promise((function(e, t) {
        wx.tcUtil.privacySettingSwitch({
          callback: function(t) {
            e(t)
          }
        })
      }))
    }
  },
  ready: function() {
    this.getAdRecommend()
  }
});