Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0, require("../../../@babel/runtime/helpers/Objectvalues");
var e = Behavior({
  lifetimes: {
    created: function() {
      var e = this;
      this.__observers__ = Object.create(null), this.__detached_handlers___.push((function() {
        var t = e.__observers__;
        t && Object.values(t).forEach((function(e) {
          e && e.disconnect()
        }))
      }))
    }
  },
  methods: {
    intersectionObserve: function(e, t, r) {
      var n = this.__observers__,
        i = e.selector;
      n[i] && n[i].disconnect && n[i].disconnect();
      var o, s = n[i] = this.createIntersectionObserver(e);

      function c() {
        s.disconnect()
      }
      return (o = t.relativeTo ? s.relativeTo(t.relativeTo, t) : s.relativeToViewport(t)).__prevRatio = 0, o.observe(i, (function(e) {
        if (e) {
          if (e.intersectionRatio === o.__prevRatio) return;
          o.__prevRatio = e.intersectionRatio
        }
        r && !0 === r(e) && c()
      })), c
    },
    getRect: function(e, r) {
      var n = this,
        i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3e3,
        o = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        s = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3;
      if (!e) return Promise.resolve(null);
      var c = new Promise((function(o) {
        t(r || n).select(e).boundingClientRect((function(e) {
          clearTimeout(s), o(e)
        })).exec();
        var s = i > 0 ? setTimeout(o, i) : 0
      }));
      return o && s > 0 ? c.then((function(t) {
        return t || n.getRect(e, r, i, o, s - 1)
      })) : c
    },
    getRects: function(e, r) {
      var n = this,
        i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3e3;
      return e ? new Promise((function(o) {
        var s = t(r || n);
        "string" == typeof e && (e = [e]), Array.isArray(e) && e.length ? (e.forEach((function(e) {
          s.select(e).boundingClientRect()
        })), s.exec(o), i > 0 && setTimeout(o, i)) : o([])
      })) : Promise.resolve([])
    },
    getAllRects: function(e, r) {
      var n = this,
        i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3e3;
      return e ? new Promise((function(o) {
        t(r || n).selectAll(e).boundingClientRect(o).exec(), i > 0 && setTimeout(o, i)
      })) : Promise.resolve([])
    }
  }
});

function t(e) {
  return null == e ? void 0 : e.createSelectorQuery()
}
exports.default = e;