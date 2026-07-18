var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    coupon2MilesAB: {
      type: String,
      value: "Z"
    },
    voucherListForExec: {
      type: Array,
      value: []
    },
    couponsToMilesRules: {
      type: Object,
      value: {}
    },
    limitExecMiles: {
      type: Number,
      value: 0
    },
    limitExecMilesToDiscount: {
      type: Number,
      value: 0
    },
    hxTotalUserMiles: {
      type: Number,
      value: 0
    }
  },
  data: {},
  methods: {
    show: function() {
      var e = this.selectComponent("#coupons2miles");
      e && e.setConfig({
        showTouchBar: !1,
        closeFn: function() {
          t.pushEvent("hx-book2-duihuanlist-close")
        },
        boxStyle: "background-color: #EAEAEA;\n                            background-image: url(https://file.40017.cn/wisdomtravel/wisdom/hx-c2m-bg-250609.png);\n                            background-repeat: no-repeat;\n                            background-position: top center;\n                            background-size: 100% 376rpx;",
        safeAreaStyle: "background-color: #ffffff"
      }).show()
    },
    hide: function() {
      var e = this.selectComponent("#coupons2miles");
      e && e.hide()
    },
    toExec: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = e.currentTarget || {},
        n = t.dataset || {},
        r = n.coupon;
      r && this.triggerEvent("exec", r)
    }
  },
  attached: function() {
    var t = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, n) {
          return function r(o, i) {
            try {
              var u = t[o](i),
                c = u.value
            } catch (e) {
              return void n(e)
            }
            return u.done ? void e(c) : Promise.resolve(c).then((function(e) {
              r("next", e)
            }), (function(e) {
              r("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function n() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            t.triggerEvent("attached");
          case 1:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  }
});