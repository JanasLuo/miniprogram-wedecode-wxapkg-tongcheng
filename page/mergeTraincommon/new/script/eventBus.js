function e(e) {
  if (!e) return "";
  if (e._pageId_) return e._pageId_;
  var t = "";
  return e.getPageId && (t = e.getPageId() || ""), !t && e.__wxWebviewId__ && (t = "pageId:" + e.__wxWebviewId__), e._pageId_ = t, t
}

function t(e) {
  if (!e || "[object Object]" !== Object.prototype.toString.call(e)) return !1;
  for (var t in e) return !0;
  return !1
}

function n(e, t) {
  return /^\$(?!\$).*/.test(e) || (e = e + "_" + t), e
}

function r(t, r, a) {
  var i = t[r];
  t[r] = function(t) {
    if (["created", "onLoad"].includes(r))
      for (var s in this._lakeSubs = this.lakeSubs(), this._lakeSubs) this._lakeSubs[s] = this._lakeSubs[s].bind(this);
    var o = e(this);
    for (var u in this._lakeSubs) {
      var c = this._lakeSubs[u];
      l[a](n(u, o), c)
    }
    return i && i.call(this, t)
  }
}

function a(t, r) {
  var a = e(this);
  return l.emit(n(t, a), r)
}

function i(t, r) {
  var a = e(this);
  return l.emitAsync(n(t, a), r)
}

function s(e) {
  var n = e.detail || {},
    r = n.key,
    a = n.args;
  if (!this._$watch) {
    var i = this.$watch && this.$watch();
    this._$watch = t(i) ? i : {}
  }
  var s = this._$watch[r];
  s && s.apply(this, a)
}
require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.once = void 0;
var o = function() {
  function e(e, t) {
    for (var n = 0; n < t.length; n++) {
      var r = t[n];
      r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
    }
  }
  return function(t, n, r) {
    return n && e(t.prototype, n), r && e(t, r), t
  }
}();
exports.getPageId = e, exports.$lake = a, exports.$lakeAsync = i, exports.proxyEvents = function(e, n) {
  var o = null;
  return "page" == n && (e.$lake = a, e.$lakeAsync = i, e.triggerWatch = s, o = e.lakeSubs && e.lakeSubs()), "component" == n && (e.methods = e.methods || {}, e.methods.$lake = a, e.methods.$lakeAsync = i, o = e.methods.lakeSubs && e.methods.lakeSubs()), t(o) ? ("page" == n && (r(e, "onLoad", "on"), r(e, "onUnload", "off")), "component" == n && (r(e, "created", "on"), r(e, "detached", "off")), e) : e
};
var u, c = require("../../../../util/regenerator-runtime"),
  f = (u = c) && u.__esModule ? u : {
    default: u
  },
  l = new(function() {
    function e() {
      (function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      })(this, e), this.events = {}
    }
    return o(e, [{
      key: "on",
      value: function(e, t) {
        this.events[e] || (this.events[e] = []), this.events[e].push(t)
      }
    }, {
      key: "emit",
      value: function(e, t) {
        var n = this.events[e],
          r = void 0;
        if (n)
          for (var a = 0; a < n.length; a++) {
            var i = n[a];
            r = i && i(t)
          }
        return r
      }
    }, {
      key: "emitAsync",
      value: (t = function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, n) {
            return function r(a, i) {
              try {
                var s = t[a](i),
                  o = s.value
              } catch (e) {
                return void n(e)
              }
              return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(f.default.mark((function e(t, n) {
        var r, a, i, s;
        return f.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r = this.events[t], a = void 0, !r) {
                e.next = 15;
                break
              }
              i = 0;
            case 4:
              if (!(i < r.length)) {
                e.next = 15;
                break
              }
              if (s = r[i], e.t0 = s, !e.t0) {
                e.next = 11;
                break
              }
              return e.next = 10, s(n);
            case 10:
              e.t0 = e.sent;
            case 11:
              a = e.t0;
            case 12:
              i++, e.next = 4;
              break;
            case 15:
              return e.abrupt("return", a);
            case 16:
            case "end":
              return e.stop()
          }
        }), e, this)
      }))), function(e, n) {
        return t.apply(this, arguments)
      })
    }, {
      key: "off",
      value: function(e, t) {
        var n = this.events[e];
        n && (this.events[e] = n.filter((function(e) {
          return e !== t
        })), this.events[e].length || delete this.events[e])
      }
    }, {
      key: "once",
      value: function(e, t) {
        var n = this;
        this.on(e, (function r(a) {
          t(a), n.off(e, r)
        }))
      }
    }]), e;
    var t
  }());
exports.once = l.once;