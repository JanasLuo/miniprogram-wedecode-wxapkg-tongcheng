var t = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, n) {
      return function r(a, i) {
        try {
          var c = e[a](i),
            s = c.value
        } catch (t) {
          return void n(t)
        }
        return c.done ? void t(s) : Promise.resolve(s).then((function(t) {
          r("next", t)
        }), (function(t) {
          r("throw", t)
        }))
      }("next")
    }))
  }
}
var n = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var n = [],
        r = !0,
        a = !1,
        i = void 0;
      try {
        for (var c, s = t[Symbol.iterator](); !(r = (c = s.next()).done) && (n.push(c.value), !e || n.length !== e); r = !0);
      } catch (t) {
        a = !0, i = t
      } finally {
        try {
          !r && s.return && s.return()
        } finally {
          if (a) throw i
        }
      }
      return n
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  r = require("../../../../../../utils/proxy"),
  a = require("../../../../../../utils/scroll"),
  i = require("../../../../../../track/eventTrack");
(0, r.$Component)({
  expandMaxIndex: 999,
  contractMaxIndex: 999,
  properties: {
    title: {
      type: String,
      value: ""
    },
    list: {
      type: Array,
      value: []
    },
    clearable: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    expandVisible: !1,
    expand: !1,
    inited: !1,
    maxIndex: 999
  },
  lifetimes: {
    attached: function() {
      this.expandMaxIndex = 999, this.contractMaxIndex = 999
    },
    ready: function() {
      this.init()
    }
  },
  methods: {
    clear: function() {
      this.triggerEvent("clear")
    },
    onClickItem: function(t) {
      var e = t.currentTarget.dataset.index;
      this.triggerEvent("onItemClick", e)
    },
    toggleExpand: function() {
      this.setData({
        expand: !this.data.expand,
        maxIndex: this.data.expand ? this.contractMaxIndex : this.expandMaxIndex
      });
      var t = this.data,
        e = t.expand;
      t.clearable ? i.EventTrack.track(e ? 100772 : 100774) : i.EventTrack.track(e ? 100778 : 100780)
    },
    init: function() {
      var n = this;
      return e(t().mark((function e() {
        var r, a, i, c, s, o, u, d, x, l, p, f, h, v, m, I, b;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = 0, a = 0, i = 0, c = !1, s = !1, o = getApp().globalData, u = .6, u = o && o.comSystemInfo && o.comSystemInfo.windowWidth ? o.comSystemInfo.windowWidth / 750 : .6, d = 20 * u, t.next = 11, n.getInstanceWidth();
            case 11:
              if (x = t.sent, l = x.expandIcon, p = x.itemInstance, f = x.contentInstance, p && p.length) {
                t.next = 17;
                break
              }
              return t.abrupt("return");
            case 17:
              h = l && l.width || 50 * u, v = 0;
            case 19:
              if (!(v < p.length)) {
                t.next = 35;
                break
              }
              if (m = p[v], I = m.left, b = m.width, 0 === v ? (a = I, i = f.width || 0) : I === a && r++, I - a + b + d + h > i && (1 === r && (c = !0), 3 === r && (s = !0)), 2 !== r || n.data.expandVisible) {
                t.next = 29;
                break
              }
              n.contractMaxIndex = c ? v - 2 : v - 1, n.setData({
                expandVisible: !0
              }), t.next = 32;
              break;
            case 29:
              if (4 !== r) {
                t.next = 32;
                break
              }
              return n.expandMaxIndex = s ? v - 2 : v - 1, t.abrupt("break", 35);
            case 32:
              v++, t.next = 19;
              break;
            case 35:
              n.setData({
                inited: !0,
                maxIndex: n.contractMaxIndex
              });
            case 36:
            case "end":
              return t.stop()
          }
        }), e, n)
      })))()
    },
    getInstanceWidth: function() {
      var r = this;
      return e(t().mark((function e() {
        var i, c, s, o, u, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = [(0, a.getNodeRect)(r, ".assist-list-content .expand"), (0, a.getNodeRect)(r, ".assist-list-content"), (0, a.getAllNodeRect)(r, ".assist-list-content .assist-list-item")], t.next = 3, Promise.all(i);
            case 3:
              return c = t.sent, s = n(c, 3), o = s[0], u = s[1], d = s[2], t.abrupt("return", {
                expandIcon: o,
                contentInstance: u,
                itemInstance: d
              });
            case 9:
            case "end":
              return t.stop()
          }
        }), e, r)
      })))()
    }
  }
});