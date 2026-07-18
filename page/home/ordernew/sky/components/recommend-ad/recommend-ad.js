var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  r = e(require("../../../commonLibs/model/order")),
  o = require("../../../commonLibs/enum/index"),
  c = require("../../../commonLibs/utils/utils"),
  i = e(require("../../../commonLibs/utils/track")),
  u = "",
  l = new r.default;
Component({
  properties: {
    showFrequent: {
      type: Boolean,
      value: !1
    },
    pathSourceType: {
      type: String,
      value: ""
    },
    isOrderEmpty: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    bannerData: {},
    frequentData: [],
    planeData: {},
    hotelData: {}
  },
  lifetimes: {
    attached: function() {
      u = o.PageEnum[this.data.pathSourceType], this.getBanner(), this.data.showFrequent && this.getFrequentList(), this.getRecommandData()
    }
  },
  pageLifetimes: {
    show: function() {
      u = o.PageEnum[this.data.pathSourceType]
    }
  },
  methods: {
    onBanner: function(e) {
      var t = e.currentTarget.dataset.item;
      console.log(t), t && t.actionUrl && (t.externalAppId ? (0, c.navigateToOtherMP)({
        appid: t.externalAppId,
        path: t.actionUrl,
        embeddedMiniProgram: t.embeddedMiniProgram,
        success: function() {
          (0, i.default)("^".concat(t.bannerCode || "", "^点击^").concat(t.tag, "^成功^"), u)
        },
        fail: function(e) {
          (0, i.default)("^".concat(t.bannerCode || "", "^点击^").concat(t.tag, "^失败^").concat(e.errMsg, "^"), u)
        }
      }) : (0, c.openUrl)(t.actionUrl)), (0, i.default)("^点击广告banner^".concat(t.bannerCode || "", "^空态页"), u, {
        action: "order_top_banner_click"
      })
    },
    goHotel: function(e) {
      var t = e.currentTarget.dataset.item;
      t && (0, c.openUrl)(t.url), (0, i.default)("^点击特价酒店".concat(t.url), u);
      var a = {
        label: "订单动态推荐",
        action: "点击酒店-订单动态推荐"
      };
      this.data.isOrderEmpty && (a = {
        category: "微信同程入口-订单-小程序",
        action: "订单空态页",
        label: "酒店"
      }), (0, i.default)("^点击特价酒店".concat(t.url), u, a)
    },
    goPlane: function(e) {
      var t = e.currentTarget.dataset.item;
      t && (0, c.openUrl)(t.url), (0, i.default)("^点击特价机票".concat(t.url), u);
      var a = {
        label: "订单动态推荐",
        action: "点击机票-订单动态推荐"
      };
      this.data.isOrderEmpty && (a = {
        category: "微信同程入口-订单-小程序",
        action: "订单空态页",
        label: "机票"
      }), (0, i.default)("^点击特价机票".concat(t.url), u, a)
    },
    onFrequentItem: function(e) {
      var t = e.currentTarget.dataset.item;
      console.log(t), t && (0, c.openUrl)(t.detailAction), (0, i.default)("^点击常购清单".concat(t.detailAction), u), (0, i.default)("^点击^常购清单".concat(t.detailAction), u, {
        category: "my_orders",
        label: "minapp_my_orders920",
        action: "changgoulist"
      })
    },
    getBanner: function() {
      var e = this;
      return n(a().mark((function t() {
        var n;
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, t.next = 3, l.getBanner({
                positionCode: o.BannerPosition.Empty
              });
            case 3:
              n = t.sent, e.setData({
                bannerData: n.Body
              }), e.data.bannerData.images && e.data.bannerData.images.forEach((function(e) {
                (0, i.default)("^".concat(e.bannerCode || "", "^曝光^").concat(e.tag || "", "^"), u, {
                  action: "order_top_banner"
                })
              })), t.next = 9;
              break;
            case 7:
              t.prev = 7, t.t0 = t.catch(0);
            case 9:
            case "end":
              return t.stop()
          }
        }), t, null, [
          [0, 7]
        ])
      })))()
    },
    getFrequentList: function() {
      var e = this;
      return n(a().mark((function t() {
        var n, r;
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, t.next = 3, l.getFrequentList({
                sourceType: e.data.pathSourceType
              });
            case 3:
              n = t.sent, console.log("getFrequentList", n), e.setData({
                frequentData: n.Body
              }), e.data.frequentData && e.data.frequentData.length > 0 && (r = e.data.frequentData.map((function(e) {
                return e.resourceKey
              })).join("-"), (0, i.default)("^列表曝光^".concat(r), u, {
                action: "changgoulist"
              })), t.next = 9;
              break;
            case 7:
              t.prev = 7, t.t0 = t.catch(0);
            case 9:
            case "end":
              return t.stop()
          }
        }), t, null, [
          [0, 7]
        ])
      })))()
    },
    getRecommandData: function() {
      var e = this;
      return n(a().mark((function n() {
        var r, o, c;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.prev = 0, r = {}, (o = wx.getStorageSync("commonLocationCache")) && o.data && (r.cityId = o.data.Id, r.lat = o.data.latitude, r.lon = o.data.longitude), e.setHotelParam(r), a.next = 5, l.getAd(t({
                sourceType: e.data.pathSourceType
              }, r));
            case 5:
              c = a.sent, e.setData({
                planeData: c.body[2],
                hotelData: c.body[1]
              }), e.data.planeData && e.data.planeData.itemList.length > 0 && (0, i.default)("^推荐机票呈现^", u, {
                category: "微信同程入口-订单-小程序",
                label: "订单动态推荐-锚点",
                action: "呈现机票-订单动态推荐"
              }), e.data.hotelData && e.data.hotelData.itemList.length > 0 && (0, i.default)("^推荐酒店呈现^", u, {
                category: "微信同程入口-订单-小程序",
                label: "订单动态推荐-锚点",
                action: "呈现酒店-订单动态推荐"
              }), a.next = 12;
              break;
            case 10:
              a.prev = 10, a.t0 = a.catch(0);
            case 12:
            case "end":
              return a.stop()
          }
        }), n, null, [
          [0, 10]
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
    }
  }
});