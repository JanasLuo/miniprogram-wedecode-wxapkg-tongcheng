var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function n(e) {
  return function() {
    var n = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function r(i, u) {
        try {
          var a = n[i](u),
            s = a.value
        } catch (e) {
          return void t(e)
        }
        return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var t = Object.assign || function(e) {
    for (var n = 1; n < arguments.length; n++) {
      var t = arguments[n];
      for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
    }
    return e
  },
  r = (wx.tn.regeneratorRuntime, {
    currentLeven: null,
    nextHandler: null,
    runNextHandler: function() {
      this.nextHandler && (this.nextHandler(), this.nextHandler = null)
    },
    mount: function(e) {
      var n = this;
      if (e === this.count) {
        var t = this.event[this.PAGE_CONTAINER].find((function(n) {
          return n.leven === e
        }));
        this.nextHandler = function() {
          n.currentLeven = e, t && t.handler(!0)
        }, null === this.currentLeven ? this.runNextHandler() : e > this.currentLeven && this.afterleave(this.currentLeven)
      }
    },
    afterleave: function(t) {
      var r = this;
      return n(e().mark((function n() {
        var i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t === r.currentLeven) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              if (i = r.event[r.PAGE_CONTAINER].find((function(e) {
                  return e.leven === t
                })), r.currentLeven = null, !i) {
                e.next = 7;
                break
              }
              return e.next = 7, i.handler(!1);
            case 7:
              r.runNextHandler();
            case 8:
            case "end":
              return e.stop()
          }
        }), n, r)
      })))()
    }
  });
module.exports = t({
  COUNT: "count",
  PAGE_CONTAINER: "page-container",
  count: 0,
  event: {},
  on: function(e, n, t) {
    var r = {
      leven: n,
      handler: t
    };
    Array.isArray(this.event[e]) ? this.event[e].push(r) : this.event[e] = [r]
  },
  off: function(e, n) {
    Array.isArray(this.event[e]) && (this.event[e] = this.event[e].filter((function(e) {
      return n !== e.leven
    })))
  },
  comsumer: function(t, r) {
    var i = this;
    return n(e().mark((function n() {
      var u, a, s, c, o, v;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            console.log("当前弹框数量:", i.count), u = !0, a = !1, s = void 0, e.prev = 4, c = t[Symbol.iterator]();
          case 6:
            if (u = (o = c.next()).done) {
              e.next = 13;
              break
            }
            return v = o.value, e.next = 10, v.handler(r());
          case 10:
            u = !0, e.next = 6;
            break;
          case 13:
            e.next = 19;
            break;
          case 15:
            e.prev = 15, e.t0 = e.catch(4), a = !0, s = e.t0;
          case 19:
            e.prev = 19, e.prev = 20, !u && c.return && c.return();
          case 22:
            if (e.prev = 22, !a) {
              e.next = 25;
              break
            }
            throw s;
          case 25:
            return e.finish(22);
          case 26:
            return e.finish(19);
          case 27:
          case "end":
            return e.stop()
        }
      }), n, i, [
        [4, 15, 19, 27],
        [20, , 22, 26]
      ])
    })))()
  },
  push: function() {
    var e = this;
    this.count++, this.comsumer(this.event[this.COUNT], (function() {
      return e.count
    }))
  },
  pop: function() {
    var e = this;
    this.count > 0 && (this.count--, this.comsumer(this.event[this.COUNT].slice().reverse(), (function() {
      return e.count
    })))
  }
}, r);