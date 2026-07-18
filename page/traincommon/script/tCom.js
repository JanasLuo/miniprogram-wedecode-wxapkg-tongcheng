var e = {
    page: {},
    global: {}
  },
  n = function(e) {
    return e.route + "?" + (function(e) {
      if (e._pageId_) return e._pageId_;
      var n = "";
      return e.getPageId && (n = e.getPageId() || ""), !n && e.__wxWebviewId__ && (n = "pageId:" + e.__wxWebviewId__), e._pageId_ = n, n
    }(e) || e.__wxExparserNodeId__)
  },
  r = function() {
    var e = getCurrentPages(),
      r = e[e.length - 1];
    return n(r)
  },
  o = function() {
    var e = getCurrentPages();
    if (e.length < 2) return null;
    var r = e[e.length - 2];
    return n(r)
  },
  l = function() {
    var e = [];
    return getCurrentPages().map((function(r, o) {
      e.push(n(r))
    })), e
  },
  a = function() {
    var n = l();
    for (var r in e.page) - 1 == n.indexOf(r) && delete e.page[r]
  },
  f = function() {
    var n = l();
    for (var r in e.global) {
      var o = e.global[r];
      if (o && o.length)
        for (var a = o.length - 1; a >= 0; a--) {
          var f = o[a]; - 1 == n.indexOf(f.iden) && o.splice(a, 1)
        }
      o && o.length || delete e.global[r]
    }
  };
module.exports = {
  onCurrPageEvent: function(n, o) {
    var l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      a = r(),
      f = e.page[a];
    f || (f = e.page[a] = {});
    var t = f[n];
    for (var i in t ? l && (t.fns = []) : t = f[n] = {
        fns: []
      }, t.fns)
      if (t.fns[i] == o) return;
    t.fns.push(o)
  },
  offCurrPageEvent: function(n) {
    var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      l = r(),
      a = e.page[l];
    if (a) {
      var f = a[n];
      if (f)
        if (o) {
          for (var t = f.fns.length - 1; t >= 0; t--)
            if (f.fns[t] == o) return void f.fns.splice(t, 1);
          console.error("not off " + n + " callback")
        } else delete a[n]
    }
  },
  offCurrPageAllEvent: function() {
    var n = r();
    delete e.page[n]
  },
  triggerCurrPageEvent: function(n) {
    var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    a();
    var l = r(),
      f = e.page[l];
    if (f) {
      var t = f[n];
      if (t)
        for (var i in t.fns) {
          var v = t.fns[i](o);
          if (v) break
        } else console.log(n, "no monitor")
    } else console.log(l, "no monitor")
  },
  onEvent: function(n, o) {
    var l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    "boolean" == typeof l && (l = {
      removeBefore: l,
      isGlobal: !1
    }), l = l || {
      removeBefore: !1,
      isGlobal: !1
    };
    var a = r(),
      f = e.global[n];
    for (var t in (!f || l.removeBefore) && (f = e.global[n] = []), f) {
      var i = f[t];
      if (i.fn == o) return
    }
    f.push({
      iden: a,
      fn: o,
      isGlobal: l.isGlobal
    })
  },
  offEvent: function(n) {
    var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      o = e.global[n] || [];
    if (r) {
      for (var l = o.length - 1; l >= 0; l--) {
        var a = o[l];
        if (a.fn == r) return void o.splice(l, 1)
      }
      console.error("not off " + n + " callback")
    } else delete e.global[n]
  },
  offAllEvent: function() {
    e.global = {}
  },
  triggerEvent: function(n) {
    var l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    f();
    var a = e.global[n];
    if (a) {
      var t = r(),
        i = o();
      for (var v in a) {
        var g = a[v];
        if ((g.iden == t || g.iden == i || g.isGlobal) && g.fn) {
          var u = g.fn(l);
          if (u) break
        }
      }
    } else console.log(n, "no monitor")
  }
};