Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../base/index"),
  t = require("../create-tools/index"),
  n = new Map,
  i = Symbol("eventWatch");

function a(e) {
  return n.get(e.__pageId__)
}
var o = Behavior({
  lifetimes: {
    created: function() {
      var e = this,
        a = this.__pageId__;
      n.has(a) || n.set(a, (0, t.createEventBus)()), this[i] = new Set, "page" === this.type && this.__detached_handlers___.push((function() {
        n.delete(a)
      })), this.__detached_handlers___.push((function() {
        Array.from(e[i]).forEach((function(t) {
          e.$off(t._name, t), e.$$off(t._name, t)
        })), e[i].clear()
      }))
    }
  },
  methods: {
    $on: function(e, t) {
      s(this, e, t) && f().$on(e, t) && (t._name = e, this[i].add(t))
    },
    $off: function(e, t) {
      f().$off(e, t), this[i].delete(t)
    },
    $once: function(e, t) {
      s(this, e, t) && f().$once(e, t) && (t._name = e, this[i].add(t))
    },
    $emit: function() {
      var e;
      (e = f()).$emit.apply(e, arguments)
    },
    $$on: function(e, t) {
      if (s(this, e, t)) {
        var n = a(this);
        n && n.$on(e, t) && (t._name = e, this[i].add(t))
      }
    },
    $$off: function(e, t) {
      var n = a(this);
      n && n.$off(e, t), this[i].delete(t)
    },
    $$once: function(e, t) {
      if (s(this, e, t)) {
        var n = a(this);
        n && n.$once(e, t) && (t._name = e, this[i].add(t))
      }
    },
    $$emit: function() {
      var e = a(this);
      e && e.$emit.apply(e, arguments)
    }
  }
});

function s(e, t, n) {
  return t && n && "detached" !== e.__status__
}

function f() {
  return (0, e.getShadowInstance)()
}
exports.default = o;