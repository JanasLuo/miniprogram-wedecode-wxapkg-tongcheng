Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = function(r, e) {
    if (Array.isArray(r)) return r;
    if (Symbol.iterator in Object(r)) return function(r, e) {
      var t = [],
        n = !0,
        i = !1,
        u = void 0;
      try {
        for (var o, a = r[Symbol.iterator](); !(n = (o = a.next()).done) && (t.push(o.value), !e || t.length !== e); n = !0);
      } catch (r) {
        i = !0, u = r
      } finally {
        try {
          !n && a.return && a.return()
        } finally {
          if (i) throw u
        }
      }
      return t
    }(r, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  e = function(r) {
    return r && "/" !== r[0] ? "/" + r : r
  },
  t = function(r) {
    return r && "/" === r[0] ? r.slice(1) : r
  },
  n = {},
  i = 0;
exports.rewriteInit = function(u) {
  if (n = u || {}, !i) {
    i = 1;
    var o = {};
    ["navigateTo", "reLaunch", "redirectTo"].forEach((function(i) {
      o[i] = wx[i], Object.defineProperty(wx, i, {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: function(u) {
          var a = (u || {}).url;
          return u.url = function(i) {
            if (!i) return null;
            var u = i.split("?"),
              o = r(u, 2),
              a = o[0],
              l = o[1],
              c = n[e(a)] || n[t(a)];
            if (c) {
              c = e(c);
              var f = l ? c + "?" + l : c;
              return console.log("[rewriteRoute] " + a + " -> " + f), f
            }
            return null
          }(a) || a, o[i](u)
        }
      })
    }))
  }
};