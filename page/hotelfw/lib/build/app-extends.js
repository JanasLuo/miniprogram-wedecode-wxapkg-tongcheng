module.exports = function() {
  return {
    __extends: (t = function(n, e) {
      return (t = Object.setPrototypeOf || {
          __proto__: []
        }
        instanceof Array && function(t, n) {
          t.__proto__ = n
        } || function(t, n) {
          for (var e in n) n.hasOwnProperty(e) && (t[e] = n[e])
        })(n, e)
    }, function(n, e) {
      function r() {
        this.constructor = n
      }
      t(n, e), n.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r)
    }),
    __assign: function(t) {
      for (var n, e = 1, r = arguments.length; r > e; e++)
        for (var o in n = arguments[e]) Object.prototype.hasOwnProperty.call(n, o) && (t[o] = n[o]);
      return t
    },
    __importStar: function(t) {
      if (t && t.__esModule) return t;
      var n = {};
      if (null != t)
        for (var e in t) Object.hasOwnProperty.call(t, e) && (n[e] = t[e]);
      return n.default = t, n
    },
    __importDefault: function(t) {
      return t && t.__esModule ? t : {
        default: t
      }
    },
    __awaiter: function(t, n, e, r) {
      return new(e || (e = Promise))((function(o, u) {
        function a(t) {
          try {
            c(r.next(t))
          } catch (t) {
            u(t)
          }
        }

        function i(t) {
          try {
            c(r.throw(t))
          } catch (t) {
            u(t)
          }
        }

        function c(t) {
          t.done ? o(t.value) : new e((function(n) {
            n(t.value)
          })).then(a, i)
        }
        c((r = r.apply(t, n || [])).next())
      }))
    },
    __generator: function(t, n) {
      function e(t) {
        return function(n) {
          return r([t, n])
        }
      }

      function r(e) {
        if (o) throw new TypeError("Generator is already executing.");
        for (; c;) try {
          if (o = 1, u && (a = 2 & e[0] ? u.return : e[0] ? u.throw || ((a = u.return) && a.call(u), 0) : u.next) && !(a = a.call(u, e[1])).done) return a;
          switch (u = 0, a && (e = [2 & e[0], a.value]), e[0]) {
            case 0:
            case 1:
              a = e;
              break;
            case 4:
              return c.label++, {
                value: e[1],
                done: !1
              };
            case 5:
              c.label++, u = e[1], e = [0];
              continue;
            case 7:
              e = c.ops.pop(), c.trys.pop();
              continue;
            default:
              if (!(a = (a = c.trys).length > 0 && a[a.length - 1]) && (6 === e[0] || 2 === e[0])) {
                c = 0;
                continue
              }
              if (3 === e[0] && (!a || e[1] > a[0] && e[1] < a[3])) {
                c.label = e[1];
                break
              }
              if (6 === e[0] && c.label < a[1]) {
                c.label = a[1], a = e;
                break
              }
              if (a && c.label < a[2]) {
                c.label = a[2], c.ops.push(e);
                break
              }
              a[2] && c.ops.pop(), c.trys.pop();
              continue
          }
          e = n.call(t, c)
        } catch (t) {
          e = [6, t], u = 0
        } finally {
          o = a = 0
        }
        if (5 & e[0]) throw e[1];
        return {
          value: e[0] ? e[1] : void 0,
          done: !0
        }
      }
      var o, u, a, i, c = {
        label: 0,
        sent: function() {
          if (1 & a[0]) throw a[1];
          return a[1]
        },
        trys: [],
        ops: []
      };
      return i = {
        next: e(0),
        throw: e(1),
        return: e(2)
      }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
        return this
      }), i
    }
  };
  var t
};