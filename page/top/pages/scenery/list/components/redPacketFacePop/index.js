var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var r = require("../../../../../utils/proxy"),
  a = require("../../../../../stores/index"),
  n = t(require("../../../../../utils/navigation")),
  o = t(require("../../../../../utils/config")),
  i = t(require("../../../../../utils/api")),
  s = require("../../../../../track/eventTrack");
wx.tn.regeneratorRuntime;
(0, r.$Component)({
  lifetimes: {
    attached: function() {
      this.storeBindings = (0, a.createStoreBindings)(this, {
        store: (0, a.getListStore)(),
        fields: {
          searchCompleted: "searchCompleted"
        }
      })
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  observers: {
    searchCompleted: function(e) {
      e && this.fetchShowFaceRedPackagePop()
    }
  },
  properties: {},
  data: {
    visible: !1,
    redFacePackageInfo: null,
    maxDiscountNumber: "",
    hasMoreCoupon: !1,
    styleConfig: {
      fontSize: 100,
      strokeSize: 13,
      fillColor: "#ff512e",
      strokeColor: "#fff",
      extraStyle: "font-family:'tc-currency';font-weight: bold;"
    }
  },
  methods: {
    onClose: function(e) {
      var t = e.currentTarget.dataset.type,
        r = this.data.redFacePackageInfo;
      (0, a.getListStore)().search(), this.setData({
        visible: !1
      }), s.EventTrack.track(100631, {
        redPackageInfoList: r.redPackageInfoList || [],
        projectName: r.projectName || "",
        clickType: t || ""
      })
    },
    fetchShowFaceRedPackagePop: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function a(n, o) {
              try {
                var i = t[n](o),
                  s = i.value
              } catch (e) {
                return void r(e)
              }
              return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
                a("next", e)
              }), (function(e) {
                a("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var c, u, d, f, l, g, p, h, m, k;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (c = (0, a.getListStore)(), u = (new Date).toDateString(), wx.getStorageSync("listFaceRedPackageState") !== u) {
                e.next = 4;
                break
              }
              return e.abrupt("return");
            case 4:
              return d = n.default.getRefid(), f = c.user, l = c.cityId, g = {
                pageFrom: 1,
                cityId: l,
                refId: d,
                platId: o.default.platId,
                openId: f && f.openId || "",
                unionId: f && f.unionId || ""
              }, e.next = 9, i.default.getSceneryListSendRedPackage({
                params: g
              });
            case 9:
              200 === (p = e.sent).StateCode && p.Body && (1 === (h = p.Body).showPopUp ? (m = 1 === h.maxType ? h.maxDiscount : h.maxAmount, k = (h.redPackageInfoList && h.redPackageInfoList.length || 0) > 3, t.setData({
                redFacePackageInfo: h,
                visible: !0,
                maxDiscountNumber: m,
                hasMoreCoupon: k
              }), c.setHasFaceCouponPop(!0), wx.setStorageSync("listFaceRedPackageState", u), s.EventTrack.track(100630, {
                redPackageInfoList: h.redPackageInfoList || [],
                projectName: h.projectName || ""
              })) : 0 === h.showPopUp && c.search());
            case 11:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    }
  }
});