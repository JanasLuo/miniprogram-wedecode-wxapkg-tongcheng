var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(i, a) {
        try {
          var o = t[i](a),
            l = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(l) : Promise.resolve(l).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.Polling = void 0;
var r, n = function() {
    function e(e, t) {
      for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
      }
    }
    return function(t, r, n) {
      return r && e(t.prototype, r), n && e(t, n), t
    }
  }(),
  i = require("../../../mergeTraincommon/new/script/reqService"),
  a = (r = i) && r.__esModule ? r : {
    default: r
  };
require("../../../../util/regenerator-runtime.js"), exports.Polling = function() {
  function r(e) {
    var t = e.task,
      n = e.keep,
      i = e.callBack,
      a = e.interval;
    return function(e, t) {
      if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
    }(this, r), t && n && i ? (this.pollTask = null, this.timer = null, this.task = t, this.keep = n, this.callBack = i, this.interval = a || 1e3, void this.poll()) : void console.log("=====task, keep, callBack is required=====")
  }
  return n(r, [{
    key: "poll",
    value: function() {
      var r = this;
      this.timer = setTimeout(t(e().mark((function n() {
        var i;
        return e().wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              return r.pollTask = a.default.cancelablePromise(function() {
                var n = t(e().mark((function t(n) {
                  var i;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return e.next = 2, r.task();
                      case 2:
                        i = e.sent, n(i);
                      case 4:
                      case "end":
                        return e.stop()
                    }
                  }), t, r)
                })));
                return function(e) {
                  return n.apply(this, arguments)
                }
              }()), n.next = 3, r.pollTask;
            case 3:
              i = n.sent, r.keep(i) ? r.poll() : r.callBack(i);
            case 5:
            case "end":
              return n.stop()
          }
        }), n, r)
      }))), this.interval)
    }
  }, {
    key: "stop",
    value: function() {
      this.timer && clearTimeout(this.timer), this.pollTask && this.pollTask._abort()
    }
  }]), r
}();