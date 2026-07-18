var e = require("../../../@babel/runtime/helpers/toConsumableArray"),
  r = require("../create-plugins/index"),
  o = require("./methodProxy"),
  n = Symbol("asyncBehaviorQueue");

function a(r, n) {
  if (r.enableMethodProxy) {
    var a = new Set;
    n.forEach((function(e) {
      var r = wx.tcfw.getModExports(e);
      r && Object.keys(r.methods || {}).forEach((function(e) {
        return a.add(e)
      }))
    })), a.size && (0, o.methodProxy)(r, e(a))
  }
}

function t(e) {
  "function" == typeof e && (this.__asyncBehaviorLoaded__ ? c(this, e) : this[n].add(e))
}

function c(e, r) {
  try {
    r && r()
  } catch (r) {
    console.error("page: ".concat(e.is, "\n 异步behavior: asyncBehaviorReady 执行报错"), r)
  }
}

function i(e, r) {
  Object.assign(e, r.methods || {})
}(0, r.registerPlugin)("$asyncBehaviors", (function(e) {
  var r = e.asyncBehaviors;
  if (e.__asyncBehaviorLoaded__ = !1, Array.isArray(r) && r.length) {
    var o = [];
    r.forEach((function(r) {
      var n = wx.tcfw.getModExports(r);
      n ? i(e, n) : o.push(function e(r, o) {
        var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3;
        return r.$utils.requireAsync(o).catch((function(a) {
          if (!n) throw a;
          e(r, o, n - 1)
        }))
      }(e, r))
    })), o.length ? Promise.all(o).then((function(o) {
      "detached" !== e.__status__ && (o.forEach((function(r) {
        return i(e, r)
      })), e.__asyncBehaviorLoaded__ = !0, a(e, r), e[n].forEach((function(r) {
        c(e, r)
      })), e[n].clear())
    })).catch((function(r) {
      "detached" !== e.__status__ && e.onAsyncBehaviorError && e.onAsyncBehaviorError(r)
    })) : (e.__asyncBehaviorLoaded__ = !0, a(e, r))
  } else e.__asyncBehaviorLoaded__ = !0;
  e[n] = new Set, e.asyncBehaviorReady = t
}));