var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../../utils/proxy");
wx.tn.regeneratorRuntime;
(0, t.$Component)({
  properties: {
    text: {
      type: String,
      value: ""
    },
    hotel: {
      type: Object,
      value: null
    },
    btnText: {
      type: String,
      value: "住附近"
    },
    fontSize: {
      type: String,
      value: "28rpx"
    },
    lineHeight: {
      type: String,
      value: "1.5"
    },
    textColor: {
      type: String,
      value: "#333333"
    },
    btnColor: {
      type: String,
      value: "#1989fa"
    },
    bgColor: {
      type: String,
      value: "#ffffff"
    }
  },
  data: {
    finalText: "",
    isCalculating: !0,
    measureText: "",
    isTruncated: !1
  },
  observers: {
    "text, hotel": function(e) {
      e && this.calculateText()
    }
  },
  methods: {
    queryRect: function(e) {
      var t = this;
      return new Promise((function(r) {
        var n = t.createSelectorQuery();
        n.select(e).boundingClientRect(), n.exec((function(e) {
          r(e[0] || null)
        }))
      }))
    },
    calculateText: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function n(a, u) {
              try {
                var i = t[a](u),
                  s = i.value
              } catch (e) {
                return void r(e)
              }
              return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var n, a, u, i, s, c, o, l, x, f, p;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t.properties.text) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return n = Date.now(), t._calcVersion = n, t.setData({
                isCalculating: !0
              }), e.next = 7, new Promise((function(e) {
                return wx.nextTick(e)
              }));
            case 7:
              if (t._calcVersion === n) {
                e.next = 9;
                break
              }
              return e.abrupt("return");
            case 9:
              return e.next = 11, t.queryRect(".measure-line");
            case 11:
              if (a = e.sent) {
                e.next = 14;
                break
              }
              return e.abrupt("return");
            case 14:
              return u = a.height, i = 2 * u + 2, t.setData({
                measureText: t.properties.text
              }), e.next = 19, new Promise((function(e) {
                return wx.nextTick(e)
              }));
            case 19:
              return e.next = 21, t.queryRect(".measure-layer");
            case 21:
              if (!((s = e.sent) && s.height <= i)) {
                e.next = 27;
                break
              }
              if (t._calcVersion === n) {
                e.next = 25;
                break
              }
              return e.abrupt("return");
            case 25:
              return t.setData({
                finalText: t.properties.text,
                isCalculating: !1,
                isTruncated: !1
              }), e.abrupt("return");
            case 27:
              c = 0, o = t.properties.text.length, l = "";
            case 30:
              if (!(o >= c)) {
                e.next = 44;
                break
              }
              return x = Math.floor((c + o) / 2), f = t.properties.text.substring(0, x), t.setData({
                measureText: f + "..."
              }), e.next = 36, new Promise((function(e) {
                return wx.nextTick(e)
              }));
            case 36:
              if (t._calcVersion === n) {
                e.next = 38;
                break
              }
              return e.abrupt("return");
            case 38:
              return e.next = 40, t.queryRect(".measure-layer");
            case 40:
              (p = e.sent) && p.height <= i ? (l = f, c = x + 1) : o = x - 1, e.next = 30;
              break;
            case 44:
              if (t._calcVersion === n) {
                e.next = 46;
                break
              }
              return e.abrupt("return");
            case 46:
              t.setData({
                finalText: l + "...",
                isCalculating: !1,
                isTruncated: !0
              });
            case 47:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    handleTap: function() {
      this.triggerEvent("NearbyHotel", {
        hotel: this.data.hotel
      })
    }
  }
});