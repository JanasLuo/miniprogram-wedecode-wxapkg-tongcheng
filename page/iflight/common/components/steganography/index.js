var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(i, a) {
        try {
          var o = t[i](a),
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
}
var n, i = t(require("../../../../flightcommon/util/iComponent")),
  a = t(require("../../js/api")),
  o = require("../../js/config");
(0, i.default)({
  properties: {
    pageId: {
      type: String,
      value: ""
    },
    traceId: {
      type: String,
      value: ""
    }
  },
  data: {
    id: "",
    idArray: []
  },
  lifetimes: {
    attached: (n = r(e().mark((function t() {
      var r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, r = this.getId(!0), e.next = 4, this.renderCodeById(r);
          case 4:
            this.sendId(r, !1), e.next = 10;
            break;
          case 7:
            e.prev = 7, e.t0 = e.catch(0), console.error(e.t0);
          case 10:
          case "end":
            return e.stop()
        }
      }), t, this, [
        [0, 7]
      ])
    }))), function() {
      return n.apply(this, arguments)
    })
  },
  methods: {
    getId: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        t = wx.tcfw.getStorageSync("iflight.id"),
        r = 40;
      return (e || !t || t.length != r) && (t = Array(r).fill().map((function() {
        return Math.floor(10 * Math.random()) % 2
      })).join(""), wx.tcfw.setStorageSync("iflight.id", t)), t
    },
    sendId: function() {
      var t = r(e().mark((function t(r, n) {
        var i, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = wx.tcfw.getStorageSync("tongcheng.openid"), u = wx.tcfw.getStorageSync("tongcheng.unionid"), i || u) {
                e.next = 5;
                break
              }
              return e.next = 5, new Promise((function(e) {
                setTimeout(e, 1e3)
              }));
            case 5:
              return e.next = 7, a.default.ifRequest({
                url: o.apiConfig.steganographyRecord,
                type: "POST",
                params: {
                  id: r,
                  pageId: this.data.pageId,
                  traceId: this.data.traceId,
                  ready: n
                }
              });
            case 7:
            case "end":
              return e.stop()
          }
        }), t, this)
      })));
      return function(e, r) {
        return t.apply(this, arguments)
      }
    }(),
    renderCodeById: function(e) {
      var t = this;
      return new Promise((function(r) {
        t.setData({
          id: e,
          idArray: e && e.split("") || []
        }, (function() {
          r(!0)
        }))
      }))
    },
    setReady: function() {
      var t = r(e().mark((function t() {
        var r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, new Promise((function(e) {
                setTimeout(e, 500)
              }));
            case 3:
              return r = this.getId(!0), e.next = 6, this.renderCodeById(r);
            case 6:
              this.sendId(r, !0), e.next = 12;
              break;
            case 9:
              e.prev = 9, e.t0 = e.catch(0), console.error(e.t0);
            case 12:
            case "end":
              return e.stop()
          }
        }), t, this, [
          [0, 9]
        ])
      })));
      return function() {
        return t.apply(this, arguments)
      }
    }()
  }
});