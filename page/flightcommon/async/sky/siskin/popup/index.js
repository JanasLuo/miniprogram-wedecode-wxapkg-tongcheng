var t = require("../common/popup");
Component({
  options: {
    multipleSlots: !0,
    pureDataPattern: /^_/,
    virtualHost: !0
  },
  behaviors: [t.popup],
  data: {
    name: "PP",
    _sharePullYdistance: null,
    _animateStyleId: null,
    _aniTimer: null
  },
  observers: {
    display: function(t) {
      var a = this;
      if ("skyline" === this.renderer) {
        if (!t) return void(this.clearAnimatedStyle && this.clearAnimatedStyle(".fd-ts-a", null == this.data._animateStyleId ? [] : [this.data._animateStyleId]));
        this.data._sharePullYdistance && this.data._sharePullYdistance.value ? this.data._sharePullYdistance.value = 0 : this.data._sharePullYdistance = wx.worklet.shared(0), this.data._aniTimer = setTimeout((function() {
          try {
            a.applyAnimatedStyle && a.applyAnimatedStyle(".fd-ts-a", ((t = function() {
              return {
                transform: "translateY(" + a.data._sharePullYdistance.value + "px)"
              }
            })._closure = {
              a: {
                data: {
                  _sharePullYdistance: a.data._sharePullYdistance
                }
              }
            }, t.asString = 'function _f(){const{a}=jsThis._closure;{return{transform:"translateY("+a.data._sharePullYdistance.value+"px)"};}}', t.__workletHash = 2614421723336, t.__location = "page/flightcommon/async/sky/siskin/popup/index.js (1:715)", t.__worklet = !0, t), {
              flush: "async"
            }, (function(t) {
              t && (a.data._animateStyleId = t.styleId)
            }))
          } catch (t) {
            console.warn(t)
          }
          var t
        }), 200)
      }
    }
  },
  lifetimes: {
    created: function() {
      "skyline" === this.renderer && (this.data._sharePullYdistance = wx.worklet.shared(0))
    },
    detached: function() {
      this.data._aniTimer && clearTimeout(this.data._aniTimer)
    }
  },
  methods: {
    tapAction: function() {
      this.data.overlayClose && this.close("overlay")
    },
    shouldResponseOnMove: function() {
      return !0
    },
    _shouldResponseOnMove_worklet_factory_: function() {
      var t;
      return (t = function() {
        return !0
      })._closure = {}, t.asString = "function _f(){return!0;}", t.__workletHash = 0xf513b83325b, t.__location = "page/flightcommon/async/sky/siskin/popup/index.js", t.__worklet = !0, t
    },
    onGesture: function(t) {
      if (this.data.dragClose) {
        var a = this.data.position;
        if ("center" != a) {
          var e = t.state,
            s = t.deltaY,
            i = t.deltaX,
            l = t.velocityY;
          if (2 === e) {
            var n = this.data._sharePullYdistance.value + .2 * s;
            if (n >= 0 && "top" == a || 0 >= n && "bottom" == a || Math.abs(i) > 100) return;
            return void(this.data._sharePullYdistance.value = n)
          }
          if (3 === e || 4 === e) {
            var r = this.data._sharePullYdistance.value,
              o = this.data.position;
            if ("bottom" == o && (r > 20 || l > 500) || "top" == o && (-20 > r || -500 > l)) {
              var d = this.close.bind(this);
              wx.worklet.runOnJS(d)("dragclose")
            } else this.data._sharePullYdistance.value = 0
          }
        }
      }
    },
    _onGesture_worklet_factory_: function() {
      var t, a = this,
        e = this.close.bind(this);
      return (t = function(t) {
        if (a.data.dragClose) {
          var s = a.data.position;
          if ("center" != s) {
            var i = t.state,
              l = t.deltaY,
              n = t.deltaX,
              r = t.velocityY;
            if (2 === i) {
              var o = a.data._sharePullYdistance.value + .2 * l;
              if (o >= 0 && "top" == s || 0 >= o && "bottom" == s || Math.abs(n) > 100) return;
              return void(a.data._sharePullYdistance.value = o)
            }
            if (3 === i || 4 === i) {
              var d = a.data._sharePullYdistance.value,
                u = a.data.position;
              if ("bottom" == u && (d > 20 || r > 500) || "top" == u && (-20 > d || -500 > r)) {
                var _ = e;
                wx.worklet.runOnJS(_)("dragclose")
              } else a.data._sharePullYdistance.value = 0
            }
          }
        }
      })._closure = {
        _this: {
          data: {
            dragClose: a.data.dragClose,
            position: a.data.position,
            _sharePullYdistance: a.data._sharePullYdistance
          }
        },
        MAX_DISTANCE: 20,
        _close_: e,
        wx: {
          worklet: {
            runOnJS: wx.worklet.runOnJS
          }
        }
      }, t.asString = 'function _f(t){const{_this,MAX_DISTANCE,_close_,wx}=jsThis._closure;{if(_this.data.dragClose){var a=_this.data.position;if("center"!=a){var e=t.state,i=t.deltaY,s=t.deltaX,l=t.velocityY;if(2===e){var n=_this.data._sharePullYdistance.value,r=n+.2*i;if(r>=0&&"top"==a||0>=r&&"bottom"==a||Math.abs(s)>100)return;return void(_this.data._sharePullYdistance.value=r);}if(3===e||4===e){var d=_this.data._sharePullYdistance.value,o=_this.data.position;if("bottom"==o&&(d>MAX_DISTANCE||l>500)||"top"==o&&(-MAX_DISTANCE>d||-500>l)){var u=_close_;wx.worklet.runOnJS(u)("dragclose");}else _this.data._sharePullYdistance.value=0;}}}}}', t.__workletHash = 4023110137625, t.__location = "page/flightcommon/async/sky/siskin/popup/index.js", t.__worklet = !0, t
    }
  }
});