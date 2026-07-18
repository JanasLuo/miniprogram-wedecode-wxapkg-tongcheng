Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.CurveAnimation = i, exports.Curves = void 0, exports.installRouteBuilder = function() {
  l || (wx.router.addRouteBuilder("CardScaleTransition", u), l = !0)
}, exports.lerp = void 0;
var e = {
    dismissed: 0,
    forward: 1,
    reverse: 2,
    completed: 3
  },
  t = wx.worklet,
  r = t.Easing,
  a = t.shared,
  o = {
    linearToEaseOut: r.cubicBezier(.35, .91, .33, .97),
    easeInToLinear: r.cubicBezier(.67, .03, .65, .09),
    fastOutSlowIn: r.cubicBezier(.4, 0, .2, 1),
    slowOutFastIn: r.cubicBezier(0, .8, 1, .6),
    easeOutCubic: r.cubicBezier(.215, .61, .355, 1)
  };

function i(t) {
  var r, a = t.animation,
    o = t.animationStatus,
    i = t.curve,
    n = t.reverseCurve;
  return (0, wx.worklet.derived)(((r = function() {
    var t = n && o.value === e.reverse ? n : i,
      r = a.value;
    return t ? 0 === r || 1 === r ? r : t(r) : r
  })._closure = {
    r: n,
    t: o,
    AnimationStatus: e,
    a: i,
    e: a
  }, r.asString = "function _f(){const{r,t,AnimationStatus,a,e}=jsThis._closure;{var i=!r||t.value!==AnimationStatus.reverse?a:r,n=e.value;return i?0===n||1===n?n:i(n):n;}}", r.__workletHash = 0xeb6bdf6d194, r.__location = "page/home/mallstore/util/route.js (1:520)", r.__worklet = !0, r))
}
exports.Curves = o;
var n, s = ((n = function(e, t, r) {
  return e + (t - e) * r
})._closure = {}, n.asString = "function _f(e,t,a){return e+(t-e)*a;}", n.__workletHash = 0xa79dc3f8582, n.__location = "page/home/mallstore/util/route.js (1:646)", n.__worklet = !0, n);
exports.lerp = s;
var u = function(t) {
    var n = t.primaryAnimation,
      u = t.primaryAnimationStatus,
      l = t.userGestureInProgress,
      c = a(0);
    t.shareEleTop = c;
    var v = i({
        animation: n,
        animationStatus: u,
        curve: r.in(o.fastOutSlowIn),
        reverseCurve: r.out(o.fastOutSlowIn)
      }),
      d = function() {
        var e = function() {
          globalThis.RouteCardSrcRect && (globalThis.RouteCardSrcRect.value = void 0), globalThis.RouteCardDestRect && (globalThis.RouteCardDestRect.value = void 0)
        };
        return e._closure = {}, e.asString = "function _f(){globalThis.RouteCardSrcRect&&(globalThis.RouteCardSrcRect.value=void 0),globalThis.RouteCardDestRect&&(globalThis.RouteCardDestRect.value=void 0);}", e.__workletHash = 0xb7abd99508c, e.__location = "page/home/mallstore/util/route.js (1:969)", e.__worklet = !0, e
      }(),
      _ = function() {
        var t = function() {
          var t = u.value;
          if (l.value) return {
            opacity: r.out(r.cubicBezier(.5, 0, .7, .5)(n.value))
          };
          if (t == e.dismissed) return d(), {
            transform: "translate(0, 0) scale(0)"
          };
          if (t == e.completed) return d(), {
            transform: "translate(0, 0) scale(1)"
          };
          var a = 0,
            o = 0,
            i = t === e.reverse ? 1 : 0;
          if (globalThis.RouteCardSrcRect && null != globalThis.RouteCardSrcRect.value) {
            var _ = globalThis.RouteCardSrcRect.value,
              m = globalThis.RouteCardDestRect.value;
            t === e.forward && (c.value = m.top);
            var f = v.value;
            t !== e.reverse && t !== e.dismissed || (f = 1 - f);
            var p = s(_.left, m.left, f),
              h = s(_.top, m.top, f),
              g = s(_.width, m.width, f);
            a = p, t === e.reverse ? (i = g / _.width, o = h - _.top * i) : (i = g / m.width, o = h - m.top * i)
          }
          return {
            transform: "translate(".concat(a, "px, ").concat(o, "px) scale(").concat(i, ")"),
            transformOrigin: "0 0",
            opacity: v.value
          }
        };
        return t._closure = {
          a: u,
          r: l,
          Easing: {
            out: r.out,
            cubicBezier: r.cubicBezier
          },
          t: n,
          AnimationStatus: e,
          o: d,
          i: c,
          n: v,
          lerp: s
        }, t.asString = 'function _f(){const{a,r,Easing,t,AnimationStatus,o,i,n,lerp}=jsThis._closure;{var e=a.value;if(r.value)return{opacity:Easing.out(Easing.cubicBezier(0.5,0,0.7,0.5)(t.value))};if(e==AnimationStatus.dismissed)return o(),{transform:"translate(0, 0) scale(0)"};if(e==AnimationStatus.completed)return o(),{transform:"translate(0, 0) scale(1)"};var s=0,u=0,l=e===AnimationStatus.reverse?1:0;if(globalThis.RouteCardSrcRect&&null!=globalThis.RouteCardSrcRect.value){var _t=globalThis.RouteCardSrcRect.value,_a=globalThis.RouteCardDestRect.value;e===AnimationStatus.forward&&(i.value=_a.top);var _r=n.value;e!==AnimationStatus.reverse&&e!==AnimationStatus.dismissed||(_r=1-_r);var _o=lerp(_t.left,_a.left,_r),c=lerp(_t.top,_a.top,_r),d=lerp(_t.width,_a.width,_r);s=_o,e===AnimationStatus.reverse?(l=d/_t.width,u=c-_t.top*l):(l=d/_a.width,u=c-_a.top*l);}return{transform:"translate(".concat(s,"px, ").concat(u,"px) scale(").concat(l,")"),transformOrigin:"0 0",opacity:n.value};}}', t.__workletHash = 0xc64d8e74628, t.__location = "page/home/mallstore/util/route.js (1:1133)", t.__worklet = !0, t
      }();
    return console.log(_, "不能删除，否则打包后路由动画有问题"), {
      opaque: !1,
      handlePrimaryAnimation: _,
      transitionDuration: 250,
      reverseTransitionDuration: 250,
      canTransitionTo: !1,
      canTransitionFrom: !1,
      barrierColor: "rgba(0, 0, 0, 0.3)"
    }
  },
  l = !1;