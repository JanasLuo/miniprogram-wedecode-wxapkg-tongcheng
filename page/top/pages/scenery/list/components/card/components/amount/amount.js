var e = require("../../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../../../../utils/proxy"),
  r = require("../../../../../../../utils/scroll");
wx.tn.regeneratorRuntime;
(0, t.$Component)({
  properties: {
    linePrice: {
      type: null,
      value: ""
    },
    isFree: {
      type: null,
      value: !1
    },
    freeText: {
      type: null,
      value: "免费"
    },
    point: {
      type: null,
      value: 0
    },
    prefix: {
      type: null,
      value: ""
    },
    texts: {
      type: null,
      value: []
    },
    isHidden: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    integerPart: "",
    decimalPart: ""
  },
  lifetimes: {
    attached: function() {
      var e = this.properties,
        t = e.point,
        r = e.isHidden;
      if (t || 0 === t) {
        var n = t.toString().split(".");
        this.setData({
          integerPart: n[0],
          decimalPart: n[1] || ""
        })
      }
      r && this.updateRect()
    }
  },
  methods: {
    updateRect: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function n(i, a) {
              try {
                var u = t[i](a),
                  o = u.value
              } catch (e) {
                return void r(e)
              }
              return u.done ? void e(o) : Promise.resolve(o).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function n() {
        var i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, r.getAllNodeRect)(t, ".amount-point-box, .red-package-container, .amount-box-title");
            case 2:
              i = e.sent, t.triggerEvent("setAmountRect", i);
            case 4:
            case "end":
              return e.stop()
          }
        }), n, t)
      })))()
    }
  }
});