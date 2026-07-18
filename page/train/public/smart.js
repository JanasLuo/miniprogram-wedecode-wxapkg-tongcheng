function r(r) {
  this._fun = r, this._result = null, this._isDoned = !1, this._promise = null
}

function e(r, e) {
  var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
    n = e.split("."),
    u = !0,
    i = !1,
    o = void 0;
  try {
    for (var s, a = n[Symbol.iterator](); !(u = (s = a.next()).done); u = !0) {
      var l = s.value;
      if (null == r) break;
      r = r[l]
    }
  } catch (r) {
    i = !0, o = r
  } finally {
    try {
      !u && a.return && a.return()
    } finally {
      if (i) throw o
    }
  }
  return null == r && null != t ? t : r
}
r.prototype.getResult = function() {
  var r = this;
  return this._isDoned ? new Promise((function(e) {
    e(r._result)
  })) : (this._promise || (this._promise = new Promise((function(e) {
    function t(t) {
      r._result = t, r._isDoned = !0, e(t)
    }
    var n = r._fun(t);
    n instanceof Promise && n.then(t)
  }))), this._promise)
};
var t = {
  prefix: "->.",
  root: "_$r",
  self: "_$s",
  parent: "_$p"
};
module.exports = {
  sleep: function() {
    var r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 200;
    return new Promise((function(e) {
      setTimeout(e, r)
    }))
  },
  OnceRunner: r,
  mappingKeys: t,
  mapping: function(r, n) {
    function u(r) {
      return Object.prototype.toString.call(r).slice(8, -1)
    }

    function i(r, e, t) {
      f.push({
        obj: r,
        prop: e
      }), r[e] = t
    }

    function o(r, n) {
      var u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      return e(r, n = n.substring(t.prefix.length), u)
    }

    function s(r, e, n) {
      switch (e) {
        case "":
          return e;
        case t.root:
          return n;
        case t.parent:
          return r[t.parent];
        case t.self:
          return r;
        default:
          return 0 === e.indexOf(t.prefix) ? o(r, e) : e
      }
    }

    function a(r, e, n) {
      var o = e ? s(r, e, n) : r;
      return "Object" === u(o) && o !== r && o !== n && e !== t.parent && i(o, t.parent, r), o
    }

    function l(r, e, t) {
      var n = {};
      for (var i in e) {
        var l = e[i];
        switch (u(l)) {
          case "String":
            n[i] = s(r, l, t);
            break;
          case "Function":
            n[i] = l(r, n);
            break;
          case "Object":
            if (l.props) n[i] = p(r, l, t), null == n[i] && l.hasOwnProperty("default") && (n[i] = l.default);
            else {
              var f = a(r, l.source, t),
                c = l.hasOwnProperty("default") ? l.default : null;
              l.prop ? n[i] = o(f, l.prop, c) : n[i] = c
            }
            break;
          default:
            n[i] = l
        }
      }
      return n
    }

    function p(r, e) {
      var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      n = n || r;
      var o = r,
        s = u(r = a(r, e.source, n));
      if ("Object" === s) return l(r, e.props, n);
      if ("Array" === s) {
        for (var f = [], c = 0, h = r.length; h > c; c++) {
          var v = r[c],
            d = u(v);
          "Object" === d ? (i(v, t.parent, o), f.push(l(v, e.props, n))) : "Array" === d ? f.push(p(v, e, n)) : f.push(v)
        }
        return f
      }
      return r
    }
    var f = [],
      c = p(r, n);
    return function() {
      for (var r = 0, e = f.length; e > r; r++) {
        var t = f[r];
        delete t.obj[t.prop]
      }
    }(), c
  },
  getVal: e
};