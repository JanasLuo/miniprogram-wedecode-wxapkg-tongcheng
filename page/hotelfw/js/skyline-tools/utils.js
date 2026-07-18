var t, e = ((t = function(t) {
    return t
  })._closure = {}, t.asString = "function linear(t){return t;}", t.__workletHash = 7988822508142, t.__location = "page/hotelfw/js/skyline-tools/utils.js (1:288)", t.__worklet = !0, t),
  r = function() {
    var t = function(t, e, r) {
      return Math.min(Math.max(t, e), r)
    };
    return t._closure = {}, t.asString = "function clamp(t,e,r){return Math.min(Math.max(t,e),r);}", t.__workletHash = 0xc40b414b83e, t.__location = "page/hotelfw/js/skyline-tools/utils.js (1:326)", t.__worklet = !0, t
  }(),
  i = function() {
    var t = function(t, e) {
      return Object.assign({
        width: t.width,
        height: t.height,
        left: t.left,
        top: t.top,
        x: t.left + t.width / 2,
        y: t.top + t.height / 2
      }, e || {})
    };
    return t._closure = {}, t.asString = "function buildCenterRect(t,e){return Object.assign({width:t.width,height:t.height,left:t.left,top:t.top,x:t.left+t.width/2,y:t.top+t.height/2},e||{});}", t.__workletHash = 7215218704197, t.__location = "page/hotelfw/js/skyline-tools/utils.js (1:391)", t.__worklet = !0, t
  }(),
  n = function() {
    var t = function(t, r, i, n) {
      void 0 === r && (r = 0);
      var o = (wx.worklet || {}).timing;
      return r > 0 && o ? o(t, {
        duration: r,
        easing: i || e
      }, n) : t
    };
    return t._closure = {
      wx: {
        worklet: wx.worklet
      },
      linear: e
    }, t.asString = "function adjustTiming(t,e,r,i){const{wx,linear}=jsThis._closure;{void 0===e&&(e=0);var n=(wx.worklet||{}).timing;return e>0&&n?n(t,{duration:e,easing:r||linear},i):t;}}", t.__workletHash = 0xa56604a83f2, t.__location = "page/hotelfw/js/skyline-tools/utils.js (1:551)", t.__worklet = !0, t
  }();
var o = function() {
    var t = function(t, r, i, n) {
      return r === t ? r : t + (r - t) * (n || e)(i)
    };
    return t._closure = {
      linear: e
    }, t.asString = "function calcProgressVal(t,e,r,i){const{linear}=jsThis._closure;{return e===t?e:t+(e-t)*(i||linear)(r);}}", t.__workletHash = 6538643443901, t.__location = "page/hotelfw/js/skyline-tools/utils.js (1:782)", t.__worklet = !0, t
  }(),
  l = function() {
    var t = function(t, e, r) {
      if (t > e) {
        var i = t;
        t = e, e = i
      }
      return t >= r ? 0 : r >= e ? 1 : (r - t) / (e - t)
    };
    return t._closure = {}, t.asString = "function calcSubProgress(t,e,r){if(t>e){var i=t;t=e,e=i;}return t>=r?0:r>=e?1:(r-t)/(e-t);}", t.__workletHash = 7395150435871, t.__location = "page/hotelfw/js/skyline-tools/utils.js (1:864)", t.__worklet = !0, t
  }(),
  s = function() {
    var t = function(t, e, i) {
      var n = e - t;
      return t + r(n, -1, 1) * r(i, 0, 1) * Math.abs(n)
    };
    return t._closure = {
      clamp: r
    }, t.asString = "function applyDamping(t,e,r){const{clamp}=jsThis._closure;{var i=e-t,n=clamp(i,-1,1),o=clamp(r,0,1),a=n*o*Math.abs(i);return t+a;}}", t.__workletHash = 9903097791130, t.__location = "page/hotelfw/js/skyline-tools/utils.js (1:963)", t.__worklet = !0, t
  }(),
  a = "devtools" === (wx.tcUtil.getSystemInfoSync() || {}).platform,
  u = !!wx.worklet,
  c = wx.worklet;
try {
  c.shared(0)
} catch (t) {
  u = !1, c = {
    shared: function(t) {
      return {
        value: t
      }
    }
  }
}
wx.fakeWorklet = c, wx.supportWorklet = u;
var _ = {
    create: function() {
      return e
    }
  },
  f = (wx.fakeWorklet || {}).Easing;
f && (_.create = function() {
  var t = function(t, e, r, i) {
    return f.cubicBezier ? f.cubicBezier(t, e, r, i) : f.bezier(t, e, r, i).factory()
  };
  return t._closure = {
    Easing: {
      cubicBezier: f.cubicBezier,
      bezier: f.bezier
    }
  }, t.asString = "function _f(t,e,r,i){const{Easing}=jsThis._closure;{return Easing.cubicBezier?Easing.cubicBezier(t,e,r,i):Easing.bezier(t,e,r,i).factory();}}", t.__workletHash = 0xdfcf9306bc3, t.__location = "page/hotelfw/js/skyline-tools/utils.js (1:1610)", t.__worklet = !0, t
}()), module.exports = {
  Bezier: _,
  AnimationStatus: {
    DISMISSED: 0,
    FORWARD: 1,
    REVERSE: 2,
    COMPLETED: 3
  },
  GestureState: {
    POSSIBLE: 0,
    BEGIN: 1,
    ACTIVE: 2,
    END: 3,
    CANCELLED: 4
  },
  getSkylineState: function(t) {
    var e = {
      isSkyline: 0,
      isSkylineRoute: 0,
      routeType: "",
      supportDisplayBlock: !1
    };
    if (t && (e.isSkyline = "skyline" === t.renderer, e.isSkyline)) {
      var r = wx.router ? wx.router.getRouteContext(t) : null;
      e.isSkylineRoute = !!r, e.isSkylineRoute && r && (e.routeType = r.routeType || "")
    }
    return e
  },
  linear: e,
  clamp: r,
  buildCenterRect: i,
  adjustTiming: n,
  vibrateShort: function(t) {
    a || wx.vibrateShort && wx.vibrateShort({
      type: t || "light"
    })
  },
  calcProgressVal: o,
  calcSubProgress: l,
  applyDamping: s
};