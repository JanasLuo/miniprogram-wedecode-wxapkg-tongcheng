var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  a = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  t = e(require("../../../commonLibs/model/order")),
  r = require("../../../commonLibs/enum/index"),
  o = require("../../../commonLibs/utils/utils"),
  c = e(require("../../../commonLibs/utils/track")),
  i = new t.default,
  d = "";
Component({
  properties: {
    bannerPositon: {
      type: String,
      value: ""
    },
    pathSourceType: {
      type: String,
      value: ""
    },
    productId: {
      type: String,
      value: "0"
    }
  },
  data: {
    bannerData: null
  },
  lifetimes: {
    attached: function() {
      d = r.PageEnum[this.data.pathSourceType], this.data.bannerPositon && this.getBanner()
    }
  },
  pageLifetimes: {
    show: function() {
      d = r.PageEnum[this.data.pathSourceType]
    }
  },
  methods: {
    onBanner: function(e) {
      var a = this.data.productId || "0",
        n = e.currentTarget.dataset.item;
      n && n.actionUrl && (n.externalAppId ? (0, o.navigateToOtherMP)({
        appid: n.externalAppId,
        path: n.actionUrl,
        embeddedMiniProgram: n.embeddedMiniProgram,
        success: function() {
          (0, c.default)("^".concat(n.bannerCode || "", "^点击^").concat(n.tag, "^成功^"), d, {
            action: "order_top_banner_click"
          })
        },
        fail: function(e) {
          (0, c.default)("^".concat(n.bannerCode || "", "^点击^").concat(n.tag, "^失败^").concat(e.errMsg, "^"), d, {
            action: "order_top_banner_click"
          })
        }
      }) : (0, o.openUrl)(n.actionUrl)), (0, c.default)("^".concat(n.bannerCode || "", "^").concat(a, "^点击^"), d, {
        action: "order_top_banner_click"
      }), (0, c.default)("^banner^点击^".concat(r.BannerPosition[this.data.bannerPositon], "^").concat(n.bannerCode || "", "^").concat(n.abGroup || "", "^").concat(a, "^"), d)
    },
    getBanner: function() {
      var e = this;
      return n(a().mark((function n() {
        var t, o, u, s;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.prev = 0, t = e.data.productId || "0", a.next = 4, i.getBanner({
                positionCode: r.BannerPosition[e.data.bannerPositon],
                productId: t
              });
            case 4:
              o = a.sent, e.setData({
                bannerData: o.Body
              }), e.data.bannerData.images && e.data.bannerData.images.length > 0 && (u = e.data.bannerData.images[0].bannerCode, s = e.data.bannerData.images[0].abGroup, (0, c.default)("^".concat(u || "", "^").concat(t, "^曝光^"), d, {
                action: "order_top_banner"
              }), (0, c.default)("^banner^曝光^".concat(r.BannerPosition[e.data.bannerPositon], "^").concat(u || "", "^").concat(s || "", "^").concat(t, "^"), d)), a.next = 11;
              break;
            case 8:
              a.prev = 8, a.t0 = a.catch(0), (0, c.default)("^order_top_banner异常^".concat(a.t0.message), d, {
                action: "order_top_banner"
              });
            case 11:
            case "end":
              return a.stop()
          }
        }), n, null, [
          [0, 8]
        ])
      })))()
    }
  }
});