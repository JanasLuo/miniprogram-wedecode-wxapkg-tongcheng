Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createEventBus = function() {
  var e = {},
    n = {
      $on: function(n, o) {
        if (n && o) {
          var t = e[n] || new Set;
          return t.has(o) ? void 0 : (t.add(o), e[n] = t, !0)
        }
      },
      $off: function(n, o) {
        (n || o) && e[n] && (o ? o && (e[n].delete(o), o.__once__ && e[n].delete(o.__once__)) : delete e[n])
      },
      $once: function(e, o) {
        if (e && o) {
          var t = o.__once__ = function() {
            o.apply(void 0, arguments), n.$off(e, t)
          };
          return n.$on(e, t)
        }
      },
      $emit: function(n) {
        for (var o = arguments.length, t = new Array(o > 1 ? o - 1 : 0), r = 1; r < o; r++) t[r - 1] = arguments[r];
        n && e[n] && e[n].forEach((function(e) {
          try {
            e.apply(void 0, t)
          } catch (e) {
            console.error(e)
          }
        }))
      }
    };
  return n
};