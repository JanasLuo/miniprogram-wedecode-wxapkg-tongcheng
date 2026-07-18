Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.AnimationStatus = void 0, exports.CurveAnimation = function(t) {
  var r = t.animation,
    o = t.animationStatus,
    a = t.curve,
    n = t.reverseCurve;
  return (0, wx.worklet.derived)((i = function() {
    var t = n && o.value === e.reverse ? n : a,
      i = r.value;
    return t ? 0 === i || 1 === i ? i : t(i) : i
  }, i._closure = {
    r: n,
    e: o,
    AnimationStatus: e,
    o: a,
    t: r
  }, i.asString = "function _f(){const{r,e,AnimationStatus,o,t}=jsThis._closure;{var n=!r||e.value!==AnimationStatus.reverse?o:r,i=t.value;return n?0===i||1===i?i:n(i):i;}}", i.__workletHash = 0xf86d67070b3, i.__location = "page/home/care/custom-router/common.js (1:781)", i.__worklet = !0, i));
  var i
}, exports.timing = exports.lerp = exports.clamp = exports._kMinFlingVelocity = exports._kMaxPageBackAnimationTime = exports._kMaxDroppedSwipePageForwardAnimationTime = exports.ScrollState = exports.GestureState = exports.Curves = void 0;
exports.GestureState = {
  POSSIBLE: 0,
  BEGIN: 1,
  ACTIVE: 2,
  END: 3,
  CANCELLED: 4
};
exports.ScrollState = {
  scrollStart: 0,
  scrollUpdate: 1,
  scrollEnd: 2
};
var e = {
  dismissed: 0,
  forward: 1,
  reverse: 2,
  completed: 3
};
exports.AnimationStatus = e;
var t = {};
if (exports.Curves = t, wx.worklet) {
  var r = wx.worklet.Easing;
  Object.assign(t, {
    fastLinearToSlowEaseIn: r.bezier(.18, 1, .04, 1).factory(),
    linearToEaseOut: r.bezier(.35, .91, .33, .97).factory(),
    easeInToLinear: r.bezier(.67, .03, .65, .09).factory(),
    fastOutSlowIn: r.bezier(.4, 0, .2, 1).factory()
  })
}
var o, a = ((o = function(e, t, r) {
  return e + (t - e) * r
})._closure = {}, o.asString = "function _f(t,e,o){return t+(e-t)*o;}", o.__workletHash = 2065826164691, o.__location = "page/home/care/custom-router/common.js (1:546)", o.__worklet = !0, o);
exports.lerp = a;
var n = function() {
  var e = function(e, t, r) {
    return e > r ? r : e < t ? t : e
  };
  return e._closure = {}, e.asString = "function _f(t,e,o){return t>o?o:t<e?e:t;}", e.__workletHash = 0xf969c373e42, e.__location = "page/home/care/custom-router/common.js (1:609)", e.__worklet = !0, e
}();
exports.clamp = n;
var i = function() {
  var e = function() {};
  return e._closure = {}, e.asString = "function _f(){}", e.__workletHash = 0xee9333ba43b, e.__location = "page/home/care/custom-router/common.js (1:903)", e.__worklet = !0, e
}();
exports._kMinFlingVelocity = 1;
exports._kMaxPageBackAnimationTime = 300;
exports._kMaxDroppedSwipePageForwardAnimationTime = 800;
var s = wx.worklet ? wx.worklet.timing : i;
exports.timing = s;