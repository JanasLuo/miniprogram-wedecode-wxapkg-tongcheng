var e = require("../../../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, r = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        n = !0,
        a = !1,
        i = void 0;
      try {
        for (var o, u = e[Symbol.iterator](); !(n = (o = u.next()).done) && (r.push(o.value), !t || r.length !== t); n = !0);
      } catch (e) {
        a = !0, i = e
      } finally {
        try {
          !n && u.return && u.return()
        } finally {
          if (a) throw i
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = require("../../../../../../../../utils/proxy"),
  a = require("../../../../../../../../utils/navigation"),
  i = (t = a) && t.__esModule ? t : {
    default: t
  },
  o = require("../../../../../../../../utils/scroll");
(0, n.$Component)({
  properties: {
    dayTripInfo: {
      type: Object,
      value: {},
      observer: function(e) {
        e && this.render(e)
      }
    },
    resourceItem: {
      type: Object,
      value: {}
    },
    resourceIndex: {
      type: Number,
      value: 0
    },
    productItem: {
      type: Object,
      value: {}
    },
    collapsed: {
      type: Boolean,
      value: !0
    },
    detailPriceStyle: {
      type: Object,
      value: {}
    },
    policyIndex: {
      type: Number,
      value: 0
    },
    isSupportWebp: {
      type: Boolean,
      value: !1
    },
    endDay: {
      type: String,
      value: ""
    },
    beginDay: {
      type: String,
      value: ""
    },
    dataListLength: {
      type: Number,
      value: 0
    }
  },
  data: {
    priceMoveSize: 42
  },
  methods: {
    render: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function n(a, i) {
              try {
                var o = t[a](i),
                  u = o.value
              } catch (e) {
                return void r(e)
              }
              return o.done ? void e(u) : Promise.resolve(u).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function n() {
        var a, i, u, l, c, d, p, s, y;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = getApp().globalData, i = .5, a && a.comSystemInfo && a.comSystemInfo.windowWidth && (i = a.comSystemInfo.windowWidth / 750), u = 20 * i, e.next = 6, Promise.all([(0, o.getNodeRect)(t, ".daytrip-item .ticket-wrap"), (0, o.getNodeRect)(t, ".daytrip-item .book-price-node"), (0, o.getAllNodeRect)(t, ".daytrip-item .row-node")]);
            case 6:
              l = e.sent, c = r(l, 3), d = c[0], p = c[1], s = c[2], y = s && s.length ? s[s.length - 1] : null, p && y && d && p.width + (y ? y.width : 0) + u > d.width && t.setData({
                priceMoveSize: 0
              });
            case 13:
            case "end":
              return e.stop()
          }
        }), n, t)
      })))()
    },
    goDayTrip: function(e) {
      var t = e.currentTarget.dataset.url;
      if (t) {
        var r = this.data,
          n = r.beginDay,
          a = n === r.endDay ? n : "";
        0 == (t = t.replace(/selectDate=/g, "selectDate=" + a)).indexOf("http") && (t = "/page/home/webview/webview?isRdUserId=1&src=" + encodeURIComponent(t));
        var o = i.default.getNewCh(60);
        o = i.default.getNewCh(2029), i.default.go({
          url: t,
          params: {
            ch: o
          }
        })
      }
    }
  }
});