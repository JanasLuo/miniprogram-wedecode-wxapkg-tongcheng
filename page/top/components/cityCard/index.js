var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var r = require("../../utils/proxy"),
  a = e(require("../../utils/api")),
  i = e(require("../../utils/navigation")),
  n = require("../../track/eventTrack");
(0, r.$Component)({
  properties: {
    cityId: {
      type: String,
      value: ""
    },
    isSticky: {
      type: Boolean,
      value: !1
    },
    pageVisible: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        !e && t && this.fetchCityCardInfo()
      }
    },
    pageType: {
      type: String,
      value: "list"
    },
    cityCardData: {
      type: Object,
      value: {},
      observer: function(t) {
        this.setData({
          cityCard: t,
          trackCoupons: (t && t.cityCardPackageInfoList ? t.cityCardPackageInfoList : []).map((function(t) {
            return t.cardNamePrefix + t.price + t.cardNameSuffix
          })) || []
        })
      }
    },
    stickyVisible: {
      type: Boolean,
      value: !1
    },
    detailBottomBarVisible: {
      type: Boolean,
      value: !1
    },
    unionId: {
      type: String,
      value: ""
    },
    track: {
      type: Object,
      value: {
        show: 100949,
        click: 100950
      }
    },
    sceneryId: {
      type: String,
      value: ""
    }
  },
  data: {
    cityCard: null,
    trackCoupons: []
  },
  methods: {
    fetchCityCardInfo: function() {
      var e = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, r) {
            return function a(i, n) {
              try {
                var c = e[i](n),
                  o = c.value
              } catch (t) {
                return void r(t)
              }
              return c.done ? void t(o) : Promise.resolve(o).then((function(t) {
                a("next", t)
              }), (function(t) {
                a("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function r() {
        var n, c, o, u, s, p, l, d, y;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (n = e.data, c = n.pageType, o = n.cityId, u = n.unionId, s = n.cityCard, p = n.sceneryId, "list" !== c) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              return t.prev = 3, t.next = 6, a.default.getCityCardInfo({
                params: {
                  cityId: o,
                  unionId: u,
                  sceneryId: p,
                  searchChannel: i.default.getOptions().channelOrigin ? 1 : 0,
                  pageType: c
                }
              });
            case 6:
              l = t.sent, (d = l ? l.Body : null) && 0 === d.whetherHasOrder && d.jumpUrl ? getApp().wlGlobalData.jumpCityCardUrl = d.jumpUrl : getApp().wlGlobalData.jumpCityCardUrl = void 0, s && 0 === s.whetherHasOrder && d && 1 === d.whetherHasOrder && e.triggerEvent("refreshData"), y = d && 1 === d.showStatus, e.setData({
                cityCard: y ? d : null,
                trackCoupons: (d && d.cityCardPackageInfoList ? d.cityCardPackageInfoList : []).map((function(t) {
                  return t.cardNamePrefix + t.price + t.cardNameSuffix
                })) || []
              }), e.triggerEvent("visibleChange", y), t.next = 18;
              break;
            case 15:
              t.prev = 15, t.t0 = t.catch(3), console.error("获取畅游卡信息失败:", t.t0);
            case 18:
            case "end":
              return t.stop()
          }
        }), r, e, [
          [3, 15]
        ])
      })))()
    },
    onChildOpenActivityPage: function(t) {
      this._doOpenActivityPage(t.detail)
    },
    onCityCardFullTap: function() {
      this._doOpenActivityPage("other")
    },
    openActivityPage: function(t) {
      var e = t.currentTarget.dataset.type;
      this._doOpenActivityPage(e)
    },
    _doOpenActivityPage: function(t) {
      var e = this.properties,
        r = e.isSticky,
        a = e.track,
        c = this.data.cityCard;
      n.EventTrack.track(a.click, {
        type: t,
        isSticky: r,
        couponList: this.data.trackCoupons,
        cardType: c.cardType
      }), i.default.go({
        url: this.data.cityCard.jumpUrl
      })
    }
  }
});