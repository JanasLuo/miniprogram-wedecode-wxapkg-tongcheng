require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  e = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  },
  a = require("./relations"),
  s = require("../../js/skyline-tools/utils.js"),
  i = s.Bezier,
  n = s.GestureState,
  r = s.adjustTiming,
  l = 9e3,
  o = 1,
  u = function(s) {
    function u() {
      var t = s.call(this) || this;
      t.worklet = {
        onTabTransition: function(t) {
          var e = t.detail.dx / this.bodyWidth.value;
          this._translateX.value = Math.max(this._lastTranslateX.value + e * this._tabWidth.value, 0);
          var a = this._translateX.value / this._tabWidth.value % 1,
            s = .5 >= a ? a : 1 - a;
          this._scaleX.value = .8 * Math.abs(s) + this._baseScale.value;
          var i = Math.round(this._translateX.value / this._tabWidth.value),
            n = this.swiperChange.bind(this);
          this.currentTab.value === i || this._onTap.value || wx.worklet.runOnJS(n)({
            detail: {
              current: i
            }
          }), 2 === t.detail.state && (this._lastTranslateX.value = this._translateX.value)
        },
        _onTabTransition_worklet_factory_: function() {
          var t, e = this,
            a = this.swiperChange.bind(this);
          return (t = function(t) {
            var s = t.detail.dx / e.bodyWidth.value;
            e._translateX.value = Math.max(e._lastTranslateX.value + s * e._tabWidth.value, 0);
            var i = e._translateX.value / e._tabWidth.value % 1,
              n = .5 >= i ? i : 1 - i;
            e._scaleX.value = .8 * Math.abs(n) + e._baseScale.value;
            var r = Math.round(e._translateX.value / e._tabWidth.value),
              l = a;
            e.currentTab.value === r || e._onTap.value || wx.worklet.runOnJS(l)({
              detail: {
                current: r
              }
            }), 2 === t.detail.state && (e._lastTranslateX.value = e._translateX.value)
          })._closure = {
            _this: {
              bodyWidth: e.bodyWidth,
              _translateX: e._translateX,
              _lastTranslateX: e._lastTranslateX,
              _tabWidth: e._tabWidth,
              _scaleX: e._scaleX,
              _baseScale: e._baseScale,
              currentTab: e.currentTab,
              _onTap: e._onTap
            },
            _swiperChange_: a,
            wx: {
              worklet: {
                runOnJS: wx.worklet.runOnJS
              }
            }
          }, t.asString = "function _f(t){const{_this,_swiperChange_,wx}=jsThis._closure;{var e=t.detail.dx/_this.bodyWidth.value;_this._translateX.value=Math.max(_this._lastTranslateX.value+e*_this._tabWidth.value,0);var a=_this._translateX.value/_this._tabWidth.value%1,i=.5>=a?a:1-a;_this._scaleX.value=.8*Math.abs(i)+_this._baseScale.value;var s=Math.round(_this._translateX.value/_this._tabWidth.value),n=_swiperChange_;_this.currentTab.value===s||_this._onTap.value||wx.worklet.runOnJS(n)({detail:{current:s}}),2===t.detail.state&&(_this._lastTranslateX.value=_this._translateX.value);}}", t.__workletHash = 0x9a9e73ce004, t.__location = "page/hotelfw/components/gesture-layer/index.js", t.__worklet = !0, t
        },
        onTabTransitionEnd: function(t) {
          this.onTabTransition(t), this._lastTranslateX.value = this._translateX.value
        },
        _onTabTransitionEnd_worklet_factory_: function() {
          var t, e = this,
            a = this._onTabTransition_worklet_factory_();
          return (t = function(t) {
            a(t), e._lastTranslateX.value = e._translateX.value
          })._closure = {
            onTabTransition: a,
            _this2: {
              _lastTranslateX: e._lastTranslateX,
              _translateX: e._translateX
            }
          }, t.asString = "function _f(t){const{onTabTransition,_this2}=jsThis._closure;{onTabTransition(t),_this2._lastTranslateX.value=_this2._translateX.value;}}", t.__workletHash = 7725776525409, t.__location = "page/hotelfw/components/gesture-layer/index.js", t.__worklet = !0, t
        },
        shouldSwiperResponse: function() {
          if (1 === this.transType.value || this.transX.value) return !1;
          var t = this._translateX.value,
            e = this.swiperMaxTransX.value;
          return t > 0 && e > t || void 0
        },
        _shouldSwiperResponse_worklet_factory_: function() {
          var t, e = this;
          return (t = function() {
            if (1 === e.transType.value || e.transX.value) return !1;
            var t = e._translateX.value,
              a = e.swiperMaxTransX.value;
            return t > 0 && a > t || void 0
          })._closure = {
            _this3: {
              transType: e.transType,
              transX: e.transX,
              _translateX: e._translateX,
              swiperMaxTransX: e.swiperMaxTransX
            }
          }, t.asString = "function _f(){const{_this3}=jsThis._closure;{if(1===_this3.transType.value||_this3.transX.value)return!1;var t=_this3._translateX.value,e=_this3.swiperMaxTransX.value;return t>0&&e>t?!0:void 0;}}", t.__workletHash = 0xa3582d2e484, t.__location = "page/hotelfw/components/gesture-layer/index.js", t.__worklet = !0, t
        },
        open: function(t, e) {
          this.transY.value = e ? r(0, t, this.easingOpen) : r(0, t), this.transX.value = r(0, t), this.maskOpacity.value = r(this.maxOpacity, e ? this.openMaskDuration.value : t, e ? this.maskEasingOpacity : null)
        },
        _open_worklet_factory_: function() {
          var t, e = this;
          return (t = function(t, a) {
            e.transY.value = a ? r(0, t, e.easingOpen) : r(0, t), e.transX.value = r(0, t), e.maskOpacity.value = r(e.maxOpacity, a ? e.openMaskDuration.value : t, a ? e.maskEasingOpacity : null)
          })._closure = {
            _this4: {
              transY: e.transY,
              easingOpen: e.easingOpen,
              transX: e.transX,
              maskOpacity: e.maskOpacity,
              maxOpacity: e.maxOpacity,
              openMaskDuration: e.openMaskDuration,
              maskEasingOpacity: e.maskEasingOpacity
            },
            adjustTiming: r
          }, t.asString = "function _f(t,e){const{_this4,adjustTiming}=jsThis._closure;{e?_this4.transY.value=adjustTiming(0,t,_this4.easingOpen):_this4.transY.value=adjustTiming(0,t),_this4.transX.value=adjustTiming(0,t),_this4.maskOpacity.value=adjustTiming(_this4.maxOpacity,e?_this4.openMaskDuration.value:t,e?_this4.maskEasingOpacity:null);}}", t.__workletHash = 7349660478118, t.__location = "page/hotelfw/components/gesture-layer/index.js", t.__worklet = !0, t
        },
        runCloseAnim: function(t) {
          var e = this.closeLayer.bind(this),
            a = this.animateClose.bind(this),
            s = (t || {}).type,
            i = void 0 === s ? "unknow" : s;
          this.sky ? (2 === this.transType.value ? this.transX.value = r(this.bodyWidth.value, this.closeDuration, this.easingClose) : this.transY.value = r(this.bodyHeight.value, this.closeDuration, this.easingClose), this.maskOpacity.value = r(0, this.closeMaskDuration.value, this.maskEasingOpacity), wx.worklet.runOnJS(e)({
            duration: this.closeDuration,
            reason: "workletClose",
            reasonFromEv: t.type
          })) : a({
            direction: 0,
            reason: i
          })
        },
        _runCloseAnim_worklet_factory_: function() {
          var t, e = this,
            a = this.closeLayer.bind(this),
            s = this.animateClose.bind(this);
          return (t = function(t) {
            var i = a,
              n = s,
              l = (t || {}).type,
              o = void 0 === l ? "unknow" : l;
            e.sky ? (2 === e.transType.value ? e.transX.value = r(e.bodyWidth.value, e.closeDuration, e.easingClose) : e.transY.value = r(e.bodyHeight.value, e.closeDuration, e.easingClose), e.maskOpacity.value = r(0, e.closeMaskDuration.value, e.maskEasingOpacity), wx.worklet.runOnJS(i)({
              duration: e.closeDuration,
              reason: "workletClose",
              reasonFromEv: t.type
            })) : n({
              direction: 0,
              reason: o
            })
          })._closure = {
            _closeLayer_: a,
            _animateClose_: s,
            _this5: {
              sky: e.sky,
              transType: e.transType,
              transX: e.transX,
              bodyWidth: e.bodyWidth,
              closeDuration: e.closeDuration,
              easingClose: e.easingClose,
              transY: e.transY,
              bodyHeight: e.bodyHeight,
              maskOpacity: e.maskOpacity,
              closeMaskDuration: e.closeMaskDuration,
              maskEasingOpacity: e.maskEasingOpacity
            },
            adjustTiming: r,
            wx: {
              worklet: {
                runOnJS: wx.worklet.runOnJS
              }
            }
          }, t.asString = 'function _f(t){const{_closeLayer_,_animateClose_,_this5,adjustTiming,wx}=jsThis._closure;{var e=_closeLayer_,a=_animateClose_,i=(t||{}).type,s=void 0===i?"unknow":i;_this5.sky?(2===_this5.transType.value?_this5.transX.value=adjustTiming(_this5.bodyWidth.value,_this5.closeDuration,_this5.easingClose):_this5.transY.value=adjustTiming(_this5.bodyHeight.value,_this5.closeDuration,_this5.easingClose),_this5.maskOpacity.value=adjustTiming(0,_this5.closeMaskDuration.value,_this5.maskEasingOpacity),wx.worklet.runOnJS(e)({duration:_this5.closeDuration,reason:"workletClose",reasonFromEv:t.type})):a({direction:0,reason:s});}}', t.__workletHash = 0xb7023d77487, t.__location = "page/hotelfw/components/gesture-layer/index.js", t.__worklet = !0, t
        },
        shouldAcceptPan: function() {
          return !!this.enableGesture.value
        },
        _shouldAcceptPan_worklet_factory_: function() {
          var t, e = this;
          return (t = function() {
            return !!e.enableGesture.value
          })._closure = {
            _this6: {
              enableGesture: e.enableGesture
            }
          }, t.asString = "function _f(){const{_this6}=jsThis._closure;{return!!_this6.enableGesture.value;}}", t.__workletHash = 9461306568315, t.__location = "page/hotelfw/components/gesture-layer/index.js", t.__worklet = !0, t
        },
        handlePan: function(t) {
          var e = t.state,
            a = t.deltaY,
            s = t.deltaX,
            i = t.velocityY,
            r = t.velocityX;
          if (e === n.BEGIN) this.transType.value = 0;
          else if (e === n.ACTIVE) {
            if (this.transType.value || (Math.abs(a) > Math.abs(s) ? this.transType.value = 1 : this.transType.value = 2), 2 === this.transType.value && "vertical" === this.data.gestureDirection) return;
            if (1 === this.transType.value) {
              if (this.scrollTop.value) return;
              var l = this.transY.value,
                o = Math.max(0, l + a);
              if (l === o) return;
              this.transY.value = o, this.maskOpacity.value = Math.max((1 - o / this.bodyHeight.value) * this.maxOpacity, 0)
            } else if (2 === this.transType.value) {
              if (this._translateX.value) return;
              var u = this.transX.value,
                h = Math.max(0, u + s);
              if (u === h) return;
              this.transX.value = h, this.maskOpacity.value = Math.max((1 - h / this.bodyWidth.value) * this.maxOpacity, 0)
            }
          } else(e === n.END || e === n.CANCELLED) && (i > 500 && this.transY.value > 50 || r > 500 && this.transX.value > 50 || this.transY.value > this.bodyHeight.value / 2 || this.transX.value > this.bodyWidth.value / 2 ? (this.closeReason.value = "panClose", this.runCloseAnim({
            type: "workletClose"
          })) : (this.open(100), this.transType.value = 0))
        },
        _handlePan_worklet_factory_: function() {
          var t, e = this,
            a = this._runCloseAnim_worklet_factory_(),
            s = this._open_worklet_factory_();
          return (t = function(t) {
            var i = t.state,
              r = t.deltaY,
              l = t.deltaX,
              o = t.velocityY,
              u = t.velocityX;
            if (i === n.BEGIN) e.transType.value = 0;
            else if (i === n.ACTIVE) {
              if (e.transType.value || (Math.abs(r) > Math.abs(l) ? e.transType.value = 1 : e.transType.value = 2), 2 === e.transType.value && "vertical" === e.data.gestureDirection) return;
              if (1 === e.transType.value) {
                if (e.scrollTop.value) return;
                var h = e.transY.value,
                  c = Math.max(0, h + r);
                if (h === c) return;
                e.transY.value = c, e.maskOpacity.value = Math.max((1 - c / e.bodyHeight.value) * e.maxOpacity, 0)
              } else if (2 === e.transType.value) {
                if (e._translateX.value) return;
                var p = e.transX.value,
                  v = Math.max(0, p + l);
                if (p === v) return;
                e.transX.value = v, e.maskOpacity.value = Math.max((1 - v / e.bodyWidth.value) * e.maxOpacity, 0)
              }
            } else(i === n.END || i === n.CANCELLED) && (o > 500 && e.transY.value > 50 || u > 500 && e.transX.value > 50 || e.transY.value > e.bodyHeight.value / 2 || e.transX.value > e.bodyWidth.value / 2 ? (e.closeReason.value = "panClose", a({
              type: "workletClose"
            })) : (s(100), e.transType.value = 0))
          })._closure = {
            GestureState: {
              BEGIN: n.BEGIN,
              ACTIVE: n.ACTIVE,
              END: n.END,
              CANCELLED: n.CANCELLED
            },
            _this7: {
              transType: e.transType,
              data: {
                gestureDirection: e.data.gestureDirection
              },
              scrollTop: e.scrollTop,
              transY: e.transY,
              maskOpacity: e.maskOpacity,
              bodyHeight: e.bodyHeight,
              maxOpacity: e.maxOpacity,
              _translateX: e._translateX,
              transX: e.transX,
              bodyWidth: e.bodyWidth,
              closeReason: e.closeReason
            },
            runCloseAnim: a,
            open: s
          }, t.asString = 'function _f(t){const{GestureState,_this7,runCloseAnim,open}=jsThis._closure;{var e=t.state,a=t.deltaY,i=t.deltaX,s=t.velocityY,n=t.velocityX;if(e===GestureState.BEGIN)_this7.transType.value=0;else if(e===GestureState.ACTIVE){if(_this7.transType.value||(Math.abs(a)>Math.abs(i)?_this7.transType.value=1:_this7.transType.value=2),2===_this7.transType.value&&"vertical"===_this7.data.gestureDirection)return;if(1===_this7.transType.value){if(_this7.scrollTop.value)return;var r=_this7.transY.value,o=Math.max(0,r+a);if(r===o)return;_this7.transY.value=o,_this7.maskOpacity.value=Math.max((1-o/_this7.bodyHeight.value)*_this7.maxOpacity,0);}else if(2===_this7.transType.value){if(_this7._translateX.value)return;var l=_this7.transX.value,h=Math.max(0,l+i);if(l===h)return;_this7.transX.value=h,_this7.maskOpacity.value=Math.max((1-h/_this7.bodyWidth.value)*_this7.maxOpacity,0);}}else(e===GestureState.END||e===GestureState.CANCELLED)&&(s>500&&_this7.transY.value>50||n>500&&_this7.transX.value>50?(_this7.closeReason.value="panClose",runCloseAnim({type:"workletClose"})):_this7.transY.value>_this7.bodyHeight.value/2||_this7.transX.value>_this7.bodyWidth.value/2?(_this7.closeReason.value="panClose",runCloseAnim({type:"workletClose"})):(open(100),_this7.transType.value=0));}}', t.__workletHash = 985317814193, t.__location = "page/hotelfw/components/gesture-layer/index.js", t.__worklet = !0, t
        }
      }, t.business = "hotel", t.options = {
        multipleSlots: !0,
        virtualHost: !0
      }, t.properties = {
        enableGesture: {
          value: t.$utils.isSdkPass("2.20.0"),
          type: Boolean
        },
        enableMask: {
          value: !0,
          type: Boolean
        },
        enableTransparentMask: {
          value: !1,
          type: Boolean
        },
        enableMaskClose: {
          value: !0,
          type: Boolean
        },
        enableScroll: {
          value: !0,
          type: Boolean
        },
        enableSystemGestureClose: {
          value: !0,
          type: Boolean
        },
        onBeforeClose: null,
        height: {
          value: "70%",
          type: String
        },
        maxHeight: {
          value: "",
          type: String
        },
        minHeight: {
          value: "",
          type: String
        },
        borderRadius: {
          value: "24rpx",
          type: String
        },
        bgColor: {
          value: "white",
          type: String
        },
        bgImage: {
          value: "",
          type: String
        },
        zIndex: {
          value: "",
          type: String
        },
        title: {
          value: "",
          type: String
        },
        showTabBar: {
          value: !0,
          type: Boolean
        },
        tabsMode: {
          value: !1,
          type: Boolean
        },
        tabsData: {
          value: null,
          type: Object
        },
        tabsScale: {
          value: .7,
          type: Number
        },
        selectedTab: {
          value: 0,
          type: Number
        },
        scrollWithAnimation: {
          value: !1,
          type: Boolean
        },
        scrollIntoView: String,
        scrollIntoViewOffset: {
          type: Number,
          value: 0
        },
        scrollTop: {
          type: Number,
          value: 0
        },
        titleClass: {
          value: "t36 fw",
          type: String
        },
        titleStyle: {
          value: "",
          type: String
        },
        bodyClass: {
          value: "",
          type: String
        },
        bodyStyle: {
          value: "",
          type: String
        },
        layerBodyStyle: {
          value: "",
          type: String
        },
        wrapAniStyle: {
          value: "",
          type: String
        },
        gestureDirection: {
          value: "",
          type: String
        },
        syncClose: {
          value: !1,
          type: Boolean
        }
      }, t.observers = {
        scrollIntoView: function(t) {
          this.scrollTop && this.initIntoView(t)
        }
      };
      var e = t.systemInfo || {},
        i = e.screenWidth,
        l = e.screenHeight,
        o = e.safeArea,
        u = void 0 === o ? {} : o;
      t.data = {
        renderer: "webview",
        screenWidth: i,
        screenHeight: l,
        safeBottom: u.bottom || l,
        safeLeft: 20,
        tabLeft: -999,
        maxOpacity: t.maxOpacity
      };
      var h = [a];
      return t.$utils.isSdkPass("2.19.2") && h.push("wx://proxy-swiper"), t.behaviors = h, t.relations = {
        panels: {
          type: "child",
          target: a
        },
        "./close-wrap/index": {
          type: "descendant"
        }
      }, t
    }
    return function() {
      wx.tn.tsCommon.__extends.apply("", arguments)
    }(u, s), u.prototype.attached = function() {
      var t = this;
      this.sky = "skyline" === this.renderer;
      var e = (wx.fakeWorklet || {}).shared;
      this.transY = e(this.data.screenHeight), this.transX = e(0), this.scrollTop = e(0), this.maskOpacity = e(0), this.bodyHeight = e(this.data.screenHeight), this.enableGesture = e(this.data.enableGesture), this.bodyWidth = e(0), this.transType = e(0), this.closeReason = e("api"), this.canUseNewInterface = this.sky && ["A", "B"].includes(this.abGroup("20250814_jiaohuzhuanxiang_WX").getValSync()), this.sky && (this.easingOpen = i.create.apply(i, (this.canUseNewInterface, [.25, 0, .55, 1.15])), this.easingClose = i.create.apply(i, this.canUseNewInterface ? [.4, 0, .2, 1] : [0, .75, .8, 1]), this.openDuration = e(this.canUseNewInterface ? 350 : 250), this.maskEasingOpacity = i.create.apply(i, this.canUseNewInterface ? [.4, 0, .2, 1] : [.25, .25, .75, .75]), this.openMaskDuration = e(this.canUseNewInterface ? 200 : 250), this.closeMaskDuration = e(this.canUseNewInterface ? 200 : 180)), this.closeDuration = this.canUseNewInterface ? 200 : 180, this.maxOpacity = this.canUseNewInterface ? .6 : .5, this.currentTab = e(-1), this._translateX = e(0), this._lastTranslateX = e(0), this._baseScale = e(this.data.tabsScale), this._scaleX = e(this._baseScale.value), this._tabWidth = e(0), this._onTap = e(0), this.swiperMaxTransX = e(0);
      var a = o++,
        s = "pan-" + a,
        n = "scroll-" + a,
        r = "swiper-" + a,
        u = {
          renderer: this.renderer || "webview",
          panTag: s,
          scrollTag: n,
          swiperTag: r,
          pageSize: (getCurrentPages() || []).length,
          gestureTags: [s, n, r]
        };
      this.data.zIndex || (u.zIndex = l++), this.setData(u, (function() {
        t.sky && t.initLayer()
      })), this.sky || this.initLayer(), this.data.tabsMode && wx.nextTick((function() {
        t.panels = t.getRelationNodes("panels"), t.setData({
          duration: 250,
          panels: t.panels.map((function(t, e) {
            return t.setData({
                swiperIndex: e
              }),
              function() {
                return wx.tn.tsCommon.__assign.apply("", arguments)
              }({}, t.data, {
                index: e
              })
          }))
        }, (function() {
          return t.initTabs()
        })), t.currentTab.value = +t.data.selectedTab || 0, t.setActivePanel(t.currentTab.value)
      })), this.initIntoView(), this.data.enableSystemGestureClose && this.listenBeforeunload(!0)
    }, u.prototype._initMaxHeight = function() {
      return t(this, void 0, void 0, (function() {
        var t, a, s, i, n, r, l;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return t = 0, a = 0, s = 0, [4, this.getRect(this.data.tabsMode ? ".layer--tab-list" : ".layer--title-dom")];
            case 1:
              return (i = e.sent()) && (t = i.height), [4, this.getRect(".layer--footer-dom")];
            case 2:
              return (n = e.sent()) && (a = n.height), [4, this.getRect(".layer-scroll-view-content")];
            case 3:
              return (r = e.sent()) && (s = r.height), l = t + a + s, this.setHeight(l + "px"), [2]
          }
        }))
      }))
    }, u.prototype.getHeight = function() {
      return this._calcHeight(this.data.height)
    }, u.prototype.setHeight = function(t) {
      if (t) {
        var e = this._calcHeight(t);
        e = this._clampHeight(e), this.setData({
          height: e + "px"
        })
      }
    }, u.prototype.setHeightWithAnimate = function(t, e) {
      var a = this;
      void 0 === e && (e = 250), e ? this.setData({
        snapShotAnimStyle: "transition: height " + e + "ms;"
      }, (function() {
        a.setHeight(t), setTimeout((function() {
          a.setData({
            snapShotAnimStyle: ""
          })
        }), e)
      })) : this.setHeight(t)
    }, u.prototype.onBeforeunload = function() {
      return this.stopBeforeUnload ? void(this.needBeforeunload = 1) : void this.close({
        type: "onBeforeunload"
      })
    }, u.prototype.layerTouchstart = function(t) {
      this.stopBeforeUnload = 0, this.isIOS && !this.sky && t && (this.stopBeforeUnload = this.$utils.get(t, "touches[0].clientX") < 30)
    }, u.prototype.initLayer = function() {
      return t(this, void 0, void 0, (function() {
        var t, a = this;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return "auto" !== this.data.height ? [3, 2] : [4, this._initMaxHeight()];
            case 1:
              e.sent(), e.label = 2;
            case 2:
              return t = function(e, s) {
                a.getRect(".layer--body").then((function(i) {
                  return i ? (a.transY.value = a.bodyHeight.value = i.height, a.bodyWidth.value = i.width, void(s && s())) : void(!e && setTimeout((function() {
                    return t(1, s)
                  }), 100))
                }))
              }, this.sky ? t(0, (function() {
                a.open(a.openDuration.value, 1), a.canUseNewInterface && setTimeout((function() {
                  a.setData({
                    showBlock: !0
                  })
                }), 150), a.triggerEvent("onOpen")
              })) : wx.nextTick((function() {
                a.animateOpen(), a.triggerEvent("onOpen")
              })), this.id && this.xlog("lib", {
                key: "popupOpen_#" + this.id
              }), this.sky && (this.applyAnimatedStyle(".layer--body", ((s = function() {
                return {
                  transform: "translate3d(" + a.transX.value + "px, " + a.transY.value + "px, 0)"
                }
              })._closure = {
                e: {
                  transX: a.transX,
                  transY: a.transY
                }
              }, s.asString = 'function _f(){const{e}=jsThis._closure;{return{transform:"translate3d("+e.transX.value+"px, "+e.transY.value+"px, 0)"};}}', s.__workletHash = 2467328290754, s.__location = "page/hotelfw/components/gesture-layer/index.js (1:9248)", s.__worklet = !0, s), {
                immediate: !1
              }), this.applyAnimatedStyle(".layer--mask", function() {
                var t = function() {
                  return {
                    backgroundColor: "rgba(0,0,0, " + a.maskOpacity.value + ")"
                  }
                };
                return t._closure = {
                  e: {
                    maskOpacity: a.maskOpacity
                  }
                }, t.asString = 'function _f(){const{e}=jsThis._closure;{return{backgroundColor:"rgba(0,0,0, "+e.maskOpacity.value+")"};}}', t.__workletHash = 0xdf69b6aabb4, t.__location = "page/hotelfw/components/gesture-layer/index.js (1:9404)", t.__worklet = !0, t
              }(), {
                immediate: !1
              })), [2]
          }
          var s
        }))
      }))
    }, u.prototype.initTabs = function() {
      var t, e = this;
      this.sky && this.applyAnimatedStyle(".layer--tab-list >>> .layer--tab-border", ((t = function() {
        return {
          transform: "translateX(" + e._translateX.value + "px) scaleX(" + e._scaleX.value + ")"
        }
      })._closure = {
        t: {
          _translateX: e._translateX,
          _scaleX: e._scaleX
        }
      }, t.asString = 'function _f(){const{t}=jsThis._closure;{return{transform:"translateX("+t._translateX.value+"px) scaleX("+t._scaleX.value+")"};}}', t.__workletHash = 8893208729978, t.__location = "page/hotelfw/components/gesture-layer/index.js (1:9635)", t.__worklet = !0, t), {
        immediate: !1,
        flush: "sync"
      }), this.initTabItem()
    }, u.prototype.initTabItem = function() {
      var t = this;
      this.getRect(".layer--tab-list >>> .layer--tab-item").then((function(e) {
        var a = e ? e.width : 0;
        0 >= a || (t._tabWidth.value = a, t._lastTranslateX.value = t._translateX.value = a * t.currentTab.value, t.swiperMaxTransX.value = a * (t.panels.length - 1), t.setData({
          tabLeft: e.left,
          tabWidth: a,
          translateX: t._lastTranslateX.value
        }))
      }))
    }, u.prototype.initIntoView = function() {
      var t = this,
        e = this.data,
        a = e.scrollIntoViewOffset,
        s = e.scrollIntoView;
      if (!this.data.tabsMode && s) {
        var i = this.scrollTop.value;
        this.calcScrollIntoView(s, ".layer--scroll >>> .layer--scroll-view", a, i).then((function(e) {
          null != e && t.setData({
            scrollTop: e
          })
        }))
      }
    }, u.prototype.onTapTab = function(t) {
      var e = this;
      t.detail && (t = t.detail), this._onTap.value = 1;
      var a = (t.currentTarget.dataset || {}).tab;
      this.swiperChange({
        detail: {
          current: a
        }
      }), this.triggerEvent("onTabClick", {
        current: a,
        panel: this.panels[a]
      }), setTimeout((function() {
        e._onTap.value = 0
      }), 250)
    }, u.prototype.swiperChange = function(t) {
      var e = t.detail.current;
      e !== this.currentTab.value && (this.currentTab.value = e, this.setActivePanel(e), this.triggerEvent("onSwiperChange", {
        current: e,
        panel: this.panels[e]
      }), this.setData({
        selectedTab: e
      }))
    }, u.prototype.setActivePanel = function(t) {
      this.panels.forEach((function(e, a) {
        return e.setActive(a === t)
      })), this.sky || this.setData({
        translateX: this._tabWidth.value * t
      })
    }, u.prototype.closeLayer = function(t) {
      var e = this,
        a = t || {},
        s = a.duration,
        i = a.reason;
      if (this.properties.syncClose) {
        var n = {
          duration: s || this.closeDuration,
          reason: i || (this.closeReason || {}).value || "unknow",
          reasonFromEv: t.reasonFromEv
        };
        this.triggerEvent("onClose", n)
      } else setTimeout((function() {
        var a = {
          reasonFromEv: t.reasonFromEv,
          duration: s || e.closeDuration,
          reason: i || (e.closeReason || {}).value || "unknow"
        };
        e.triggerEvent("onClose", a), e.id && e.xlog("lib", {
          key: "popupClose_#" + e.id,
          time: Date.now() - e.__enterTime__
        })
      }), s || 0)
    }, u.prototype.animateOpen = function(t) {
      var e = (t || {}).opacity,
        a = void 0 === e ? this.maxOpacity : e;
      this.setData({
        animBodyStyle: "transform: translate3d(0px, 0px, 0);",
        animMaskStyle: "background-color: rgba(0,0,0," + a + ");"
      }), this.needBeforeunload && (this.needBeforeunload = 0, this.listenBeforeunload(!0)), this.stopBeforeUnload = 0
    }, u.prototype.animateClose = function(t) {
      var e = this,
        a = t || {},
        s = a.duration,
        i = void 0 === s ? this.closeDuration : s,
        n = a.direction,
        r = void 0 === n ? 0 : n,
        l = a.reason,
        o = void 0 === l ? "" : l,
        u = r ? "100%, 0px, 0" : "0px, 100%, 0";
      this.setData({
        animBodyStyle: "transform: translate3d(" + u + "); transition-duration: " + i + "ms; transition-timing-function: cubic-bezier(0, 0.75, 0.8, 1);",
        animMaskStyle: "background-color: rgba(0,0,0,0); transition-duration: " + i + "ms; transition-timing-function:linear;"
      }, (function() {
        e.properties.syncClose ? e.closeLayer({
          reason: "animateClose," + o
        }) : setTimeout((function() {
          return e.closeLayer({
            reason: "animateClose," + o
          })
        }), i)
      }))
    }, u.prototype.maskClick = function() {
      if (this.data.enableMaskClose) try {
        this.closeReason && (this.closeReason.value = "maskClick"), this.close({
          type: "maskClick"
        })
      } catch (t) {
        this.xlog("lib", {
          key: "layerMaskCloseFail_#" + (this.id || ""),
          stack: t
        })
      }
    }, u.prototype.close = function(t) {
      t = t || {
        type: "userClose"
      };
      var e = this.data.onBeforeClose;
      return "function" == typeof e && !1 === e(t) ? void(t && "onBeforeunload" === t.type && this.listenBeforeunload(!0)) : void this.runCloseAnim(t)
    }, u.prototype._clampHeight = function(t) {
      var e = this._calcHeight(this.data.maxHeight || "100vh"),
        a = this._calcHeight(this.data.minHeight);
      return e > 0 && t > e ? t = e : a > 0 && a > t && (t = a), t
    }, u.prototype._calcHeight = function(t) {
      var e = 0;
      if ((t = String(t || "").trim()) && (t.endsWith("%") || t.endsWith("vh"))) {
        var a = parseFloat(t) / 100;
        e = this.systemInfo.windowHeight * a
      } else if (t && t.endsWith("vw")) {
        a = parseFloat(t) / 100;
        e = this.systemInfo.windowWidth * a
      } else e = t && t.endsWith("rpx") ? this.$utils.rpxToPx(parseFloat(t)) : t && (t.endsWith("px") || parseFloat(t) === t) ? parseFloat(t) : t || 0;
      return e
    }, u
  }(wx.tn.BaseComponent);
wx.tn.Component(new u);