function e(e, t) {
  return !(!e || !t) && !(e.right < t.left || e.left > t.right || e.bottom < t.top || e.top > t.bottom)
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.isColliding = e, exports.getIntersectRect = function(t, o) {
  if (!e(t, o)) return null;
  var r = Math.max(t.left, o.left),
    n = Math.max(t.top, o.top),
    i = Math.min(t.right, o.right),
    l = Math.min(t.bottom, o.bottom);
  return {
    left: r,
    top: n,
    right: i,
    bottom: l,
    width: i - r,
    height: l - n
  }
}, exports.getNodeRect = function(e, t) {
  if (!e) throw new Error("请传入有效实例");
  return new Promise((function(o) {
    return e && t ? void e.createSelectorQuery().select(t).boundingClientRect(o).exec() : void o(null)
  }))
}, exports.getAllNodeRect = function(e, t) {
  return new Promise((function(o) {
    return e && t ? void e.createSelectorQuery().selectAll(t).boundingClientRect(o).exec() : void o([])
  }))
}, exports.scrollToPosition = function(e, t, o) {
  var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
  e && t && e.createSelectorQuery().select(t).node().exec((function(e) {
    e && e[0] && e[0].node && (r ? e[0].node.scrollIntoView(r, o) : e[0].node.scrollTo(o))
  }))
}, exports.findLastVisibleBottomNode = function(e) {
  if (!e) return Promise.resolve(-1);
  var t = r.default.getInfo().windowHeight;
  return t ? new Promise((function(o) {
    wx.createSelectorQuery().selectAll(e).boundingClientRect((function(e) {
      if (e && 0 !== e.length) {
        for (var r = 0, n = e.length - 1, i = -1, l = 0; n >= r;) {
          var c = Math.floor((r + n) / 2),
            u = e[c].bottom;
          if (u > 0 && t > u ? (i = c, r = c + 1) : 0 >= u ? r = c + 1 : n = c - 1, ++l >= e.length) break
        }
        o(i)
      } else o(-1)
    })).exec()
  })) : Promise.resolve(-1)
};
var t, o = require("./System"),
  r = (t = o) && t.__esModule ? t : {
    default: t
  };