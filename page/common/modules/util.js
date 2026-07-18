Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../../home/care/custom-router/common"),
  e = wx.getSystemInfoSync(),
  a = e.windowHeight,
  o = e.windowWidth,
  r = {
    methods: {
      shouldPanResponse: function() {
        return this.startPan.value
      },
      _shouldPanResponse_worklet_factory_: function() {
        var t, e = this;
        return (t = function() {
          return e.startPan.value
        })._closure = {
          _this: {
            startPan: e.startPan
          }
        }, t.asString = "function _f(){const{_this}=jsThis._closure;{return _this.startPan.value;}}", t.__workletHash = 0xbf7c728f6c2, t.__location = "page/common/modules/util.js", t.__worklet = !0, t
      },
      shouldScrollViewResponse: function(t) {
        var e = this.customRouteContext.primaryAnimation;
        if ((void 0 === e ? {} : e).value < 1) return !1;
        var a = this.scrollTop.value,
          o = t.deltaY,
          r = !(a <= 0 && o > 0);
        return this.startPan.value = !r, r
      },
      _shouldScrollViewResponse_worklet_factory_: function() {
        var t, e = this;
        return (t = function(t) {
          var a = e.customRouteContext.primaryAnimation;
          if ((void 0 === a ? {} : a).value < 1) return !1;
          var o = e.scrollTop.value,
            r = t.deltaY,
            i = !(o <= 0 && r > 0);
          return e.startPan.value = !i, i
        })._closure = {
          _this2: {
            customRouteContext: {
              primaryAnimation: e.customRouteContext.primaryAnimation
            },
            scrollTop: e.scrollTop,
            startPan: e.startPan
          }
        }, t.asString = "function _f(t){const{_this2}=jsThis._closure;{var _this$customRouteCont=_this2.customRouteContext.primaryAnimation,e=_this$customRouteCont===void 0?{}:_this$customRouteCont;if(e.value<1)return!1;var a=_this2.scrollTop.value,i=t.deltaY,o=!(a<=0&&i>0);return _this2.startPan.value=!o,o;}}", t.__workletHash = 9742108389570, t.__location = "page/common/modules/util.js", t.__worklet = !0, t
      },
      adjustDecelerationVelocity: function(t) {
        return this.scrollTop.value <= 0 ? 0 : t
      },
      _adjustDecelerationVelocity_worklet_factory_: function() {
        var t, e = this;
        return (t = function(t) {
          return e.scrollTop.value <= 0 ? 0 : t
        })._closure = {
          _this3: {
            scrollTop: e.scrollTop
          }
        }, t.asString = "function _f(t){const{_this3}=jsThis._closure;{return _this3.scrollTop.value<=0?0:t;}}", t.__workletHash = 6749140961311, t.__location = "page/common/modules/util.js", t.__worklet = !0, t
      },
      handleScroll: function(t) {
        this._useWorklet && (this.scrollTop.value = t.detail.scrollTop)
      },
      _handleScroll_worklet_factory_: function() {
        var t, e = this;
        return (t = function(t) {
          e._useWorklet && (e.scrollTop.value = t.detail.scrollTop)
        })._closure = {
          _this4: {
            _useWorklet: e._useWorklet,
            scrollTop: e.scrollTop
          }
        }, t.asString = "function _f(t){const{_this4}=jsThis._closure;{_this4._useWorklet&&(_this4.scrollTop.value=t.detail.scrollTop);}}", t.__workletHash = 11441141753, t.__location = "page/common/modules/util.js", t.__worklet = !0, t
      },
      handleDragStart: function() {
        this.startPan.value = !0;
        var t = this.customRouteContext.startUserGesture;
        t && t()
      },
      _handleDragStart_worklet_factory_: function() {
        var t, e = this;
        return (t = function() {
          e.startPan.value = !0;
          var t = e.customRouteContext.startUserGesture;
          t && t()
        })._closure = {
          _this5: {
            startPan: e.startPan,
            customRouteContext: {
              startUserGesture: e.customRouteContext.startUserGesture
            }
          }
        }, t.asString = "function _f(){const{_this5}=jsThis._closure;{_this5.startPan.value=!0;var t=_this5.customRouteContext.startUserGesture;t&&t();}}", t.__workletHash = 0xfaf74e4a366, t.__location = "page/common/modules/util.js", t.__worklet = !0, t
      },
      handleDragUpdate: function(e) {
        var a = this.customRouteContext.primaryAnimation,
          o = void 0 === a ? {} : a,
          r = o.value - e;
        o.value = (0, t.clamp)(r, 0, 1)
      },
      _handleDragUpdate_worklet_factory_: function() {
        var e, a = this;
        return (e = function(e) {
          var o = a.customRouteContext.primaryAnimation,
            r = void 0 === o ? {} : o,
            i = r.value - e;
          r.value = (0, t.clamp)(i, 0, 1)
        })._closure = {
          _this6: {
            customRouteContext: {
              primaryAnimation: a.customRouteContext.primaryAnimation
            }
          },
          clamp: t.clamp
        }, e.asString = "function _f(t){const{_this6,clamp}=jsThis._closure;{var _this$customRouteCont2=_this6.customRouteContext.primaryAnimation,e=_this$customRouteCont2===void 0?{}:_this$customRouteCont2,a=e.value-t;e.value=clamp(a,0.0,1.0);}}", e.__workletHash = 4280487092320, e.__location = "page/common/modules/util.js", e.__worklet = !0, e
      },
      handleDragEnd: function(e, a) {
        this.startPan.value = !1;
        var o, r = this.customRouteContext,
          i = r.primaryAnimation,
          n = void 0 === i ? {} : i,
          s = r.stopUserGesture,
          l = r.didPop;
        o = Math.abs(e) >= t._kMinFlingVelocity ? e <= 0 : n.value > .7;
        var u = n.value,
          _ = t.Curves.fastLinearToSlowEaseIn;
        if (o) {
          var c = Math.min(Math.floor((0, t.lerp)(t._kMaxDroppedSwipePageForwardAnimationTime, 0, u)), t._kMaxPageBackAnimationTime);
          n.value = (0, t.timing)(1, {
            duration: c,
            easing: _
          }, (function() {
            a && s && s()
          }))
        } else {
          var h = Math.floor((0, t.lerp)(0, t._kMaxDroppedSwipePageForwardAnimationTime, u));
          n.value = (0, t.timing)(0, {
            duration: h,
            easing: _
          }, (function() {
            a && s && s(), l && l()
          }))
        }
      },
      _handleDragEnd_worklet_factory_: function() {
        var e, a = this;
        return (e = function(e, o) {
          a.startPan.value = !1;
          var r, i = a.customRouteContext,
            n = i.primaryAnimation,
            s = void 0 === n ? {} : n,
            l = i.stopUserGesture,
            u = i.didPop;
          r = Math.abs(e) >= t._kMinFlingVelocity ? e <= 0 : s.value > .7;
          var _ = s.value,
            c = t.Curves.fastLinearToSlowEaseIn;
          if (r) {
            var h = Math.min(Math.floor((0, t.lerp)(t._kMaxDroppedSwipePageForwardAnimationTime, 0, _)), t._kMaxPageBackAnimationTime);
            s.value = (0, t.timing)(1, {
              duration: h,
              easing: c
            }, (function() {
              o && l && l()
            }))
          } else {
            var d = Math.floor((0, t.lerp)(0, t._kMaxDroppedSwipePageForwardAnimationTime, _));
            s.value = (0, t.timing)(0, {
              duration: d,
              easing: c
            }, (function() {
              o && l && l(), u && u()
            }))
          }
        })._closure = {
          _this7: {
            startPan: a.startPan,
            customRouteContext: a.customRouteContext
          },
          _kMinFlingVelocity: t._kMinFlingVelocity,
          Curves: {
            fastLinearToSlowEaseIn: t.Curves.fastLinearToSlowEaseIn
          },
          lerp: t.lerp,
          _kMaxDroppedSwipePageForwardAnimationTime: t._kMaxDroppedSwipePageForwardAnimationTime,
          _kMaxPageBackAnimationTime: t._kMaxPageBackAnimationTime,
          timing: t.timing
        }, e.asString = "function _f(t,e){const{_this7,_kMinFlingVelocity,Curves,lerp,_kMaxDroppedSwipePageForwardAnimationTime,_kMaxPageBackAnimationTime,timing}=jsThis._closure;{_this7.startPan.value=!1;var _this$customRouteCont3=_this7.customRouteContext,_this$customRouteCont4=_this$customRouteCont3.primaryAnimation,a=_this$customRouteCont4===void 0?{}:_this$customRouteCont4,i=_this$customRouteCont3.stopUserGesture,o=_this$customRouteCont3.didPop;var r=!1;r=Math.abs(t)>=_kMinFlingVelocity?t<=0:a.value>0.7;var s=a.value,n=Curves.fastLinearToSlowEaseIn;if(r){var _t=Math.min(Math.floor(lerp(_kMaxDroppedSwipePageForwardAnimationTime,0,s)),_kMaxPageBackAnimationTime);a.value=timing(1.0,{duration:_t,easing:n},function(){e&&i&&i();});}else{var _t2=Math.floor(lerp(0,_kMaxDroppedSwipePageForwardAnimationTime,s));a.value=timing(0.0,{duration:_t2,easing:n},function(){e&&i&&i(),o&&o();});}}}", e.__workletHash = 0xf49c43d24d3, e.__location = "page/common/modules/util.js", e.__worklet = !0, e
      },
      handleVerticalDrag: function(e) {
        if (e.state === t.GestureState.BEGIN) this.handleDragStart();
        else if (e.state === t.GestureState.ACTIVE) {
          var o = e.deltaY / a;
          this.handleDragUpdate(o)
        } else if (e.state === t.GestureState.END) {
          var r = e.velocityY / a;
          this.handleDragEnd(r, !0)
        } else e.state === t.GestureState.CANCELLED && this.handleDragEnd(0)
      },
      _handleVerticalDrag_worklet_factory_: function() {
        var e, o = this._handleDragStart_worklet_factory_(),
          r = this._handleDragUpdate_worklet_factory_(),
          i = this._handleDragEnd_worklet_factory_();
        return (e = function(e) {
          if (e.state === t.GestureState.BEGIN) o();
          else if (e.state === t.GestureState.ACTIVE) {
            var n = e.deltaY / a;
            r(n)
          } else if (e.state === t.GestureState.END) {
            var s = e.velocityY / a;
            i(s, !0)
          } else e.state === t.GestureState.CANCELLED && i(0)
        })._closure = {
          GestureState: {
            BEGIN: t.GestureState.BEGIN,
            ACTIVE: t.GestureState.ACTIVE,
            END: t.GestureState.END,
            CANCELLED: t.GestureState.CANCELLED
          },
          handleDragStart: o,
          windowHeight: a,
          handleDragUpdate: r,
          handleDragEnd: i
        }, e.asString = "function _f(t){const{GestureState,handleDragStart,windowHeight,handleDragUpdate,handleDragEnd}=jsThis._closure;{if(t.state===GestureState.BEGIN)handleDragStart();else if(t.state===GestureState.ACTIVE){var e=t.deltaY/windowHeight;handleDragUpdate(e);}else if(t.state===GestureState.END){var _e=t.velocityY/windowHeight;handleDragEnd(_e,!0);}else t.state===GestureState.CANCELLED&&handleDragEnd(0.0);}}", e.__workletHash = 0x97c3e9b6507, e.__location = "page/common/modules/util.js", e.__worklet = !0, e
      },
      handleHorizontalDrag: function(e) {
        if (e.state === t.GestureState.BEGIN) this.handleDragStart();
        else if (e.state === t.GestureState.ACTIVE) {
          var a = e.deltaX / o;
          this.handleDragUpdate(a)
        } else if (e.state === t.GestureState.END) {
          var r = e.velocityX / o;
          this.handleDragEnd(r, !0)
        } else e.state === t.GestureState.CANCELLED && this.handleDragEnd(0)
      },
      _handleHorizontalDrag_worklet_factory_: function() {
        var e, a = this._handleDragStart_worklet_factory_(),
          r = this._handleDragUpdate_worklet_factory_(),
          i = this._handleDragEnd_worklet_factory_();
        return (e = function(e) {
          if (e.state === t.GestureState.BEGIN) a();
          else if (e.state === t.GestureState.ACTIVE) {
            var n = e.deltaX / o;
            r(n)
          } else if (e.state === t.GestureState.END) {
            var s = e.velocityX / o;
            i(s, !0)
          } else e.state === t.GestureState.CANCELLED && i(0)
        })._closure = {
          GestureState: {
            BEGIN: t.GestureState.BEGIN,
            ACTIVE: t.GestureState.ACTIVE,
            END: t.GestureState.END,
            CANCELLED: t.GestureState.CANCELLED
          },
          handleDragStart: a,
          windowWidth: o,
          handleDragUpdate: r,
          handleDragEnd: i
        }, e.asString = "function _f(t){const{GestureState,handleDragStart,windowWidth,handleDragUpdate,handleDragEnd}=jsThis._closure;{if(t.state===GestureState.BEGIN)handleDragStart();else if(t.state===GestureState.ACTIVE){var e=t.deltaX/windowWidth;handleDragUpdate(e);}else if(t.state===GestureState.END){var _e2=t.velocityX/windowWidth;handleDragEnd(_e2,!0);}else t.state===GestureState.CANCELLED&&handleDragEnd(0.0);}}", e.__workletHash = 2734051283646, e.__location = "page/common/modules/util.js", e.__worklet = !0, e
      }
    }
  };
exports.default = r;