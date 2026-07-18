var t = 2,
  e = 3,
  s = 4;
Component({
  options: {
    multipleSlots: !0
  },
  behaviors: [],
  properties: {
    config: {
      type: Object,
      observer: function(t, e) {
        this.setConfig(t)
      }
    }
  },
  data: {
    customs: {
      showTouchBar: !0,
      barStyle: "",
      closeTouch: !1,
      isCardLayout: !1,
      isDealIphoneX: !0,
      radius: "",
      zIndex: "",
      maskBgColor: "",
      popBgColor: "",
      headStyle: "",
      title: "",
      subTitle: "",
      tips: "",
      bottomTips: "",
      bgClose: !0,
      showCloseBtn: !0,
      whiteCross: !1,
      closeFn: "",
      exeCloseFn: !1,
      scrollToTop: !1,
      inherit: !1,
      altHold: !1,
      noBtnLine: !1,
      safeAreaStyle: "",
      buttonType: "",
      buttons: []
    },
    useWorklet: !1,
    skyFitStyle: "height:100%;",
    popStyle: "",
    renderer: "",
    scrollHeight: "100%",
    hideLength: 40,
    boxStyle: "",
    maskStyle: "",
    maskBgAnimate: "",
    boxAnimate: "",
    isIphoneX: wx.tcValidate.isIPhoneX(),
    showPop: !1,
    isAnimating: !1,
    scrollTop: 0
  },
  created: function() {
    this.isOpen = !1, this.hasDoEvent = !1, this.doTransitionEnd = !1
  },
  attached: function() {
    if ("skyline" == this.renderer) {
      if (this.setData({
          renderer: this.renderer,
          useWorklet: !(!this.applyAnimatedStyle || !wx.worklet)
        }), !this.data.useWorklet) return;
      this.initWorklet()
    }
  },
  methods: {
    initWorklet: function() {
      var t, e = this,
        s = wx.worklet.shared;
      this._closeTouch = s(this.data.customs.closeTouch), this.startPan = s(!1), this._scrollTop = s(0), this.transY = s(-1), this._hideLength = s(40), this.applyAnimatedStyle(".popup-mask-box", ((t = function() {
        var t = "translateY(" + e.transY.value + "px)";
        return -1 == e.transY.value && (t = "translateY(100%)"), {
          transform: t
        }
      })._closure = {
        t: {
          transY: e.transY
        }
      }, t.asString = 'function _f(){const{t}=jsThis._closure;{var e="translateY("+t.transY.value+"px)";return-1==t.transY.value&&(e="translateY(100%)"),{transform:e};}}', t.__workletHash = 0xeb12e8a2864, t.__location = "page/traincommon/component/popMask/popMask.js (1:1296)", t.__worklet = !0, t), {
        immediate: !1,
        flush: "async"
      })
    },
    testWorklet: function(t) {
      var e = this;
      try {
        t && t()
      } catch (s) {
        this.setData({
          useWorklet: !1
        }), wx.nextTick((function() {
          e.setData({
            useWorklet: !0
          }), e.initWorklet(), t && t()
        }))
      }
    },
    setConfig: function(t) {
      var e = this;
      t && t.scrollToView && (this._scrollToView = t.scrollToView, delete t.scrollToView);
      var s = t ? Object.assign(this.data.customs, t) : this.data.customs,
        n = this.isOpen;
      return this.setData(Object.assign({
        customs: s
      }, this.getPopStyle(s), this.setTransition()), (function() {
        n && e.isOpen && e.checkScrollHeight()
      })), this
    },
    getPopStyle: function(t) {
      var e = "",
        s = "";
      if ("" !== t.radius) {
        var n = "";
        if (0 == t.radius) n = "border-radius: 0;";
        else {
          var i = t.radius + "rpx";
          n = "border-radius:" + i + " " + i + " 0 0;"
        }
        e += n
      }
      return t.popBgColor ? e += "background-color:" + t.popBgColor + ";" : t.isCardLayout && (e += "background-color: #F1F4F9;"), t.maskBgColor && (s += "background-color:" + t.maskBgColor + ";"), "" !== t.zIndex && (s += "z-index: " + t.zIndex + ";", e += "z-index: " + t.zIndex + ";"), t.boxStyle && (e = t.boxStyle), t.buttons && t.buttons.length && (t.safeAreaStyle || (t.safeAreaStyle = "background: #fff;"), t.buttons.map((function(t) {
        if (t) {
          var e = "";
          t.bgColor && (e += "background-color:" + t.bgColor + ";"), t.color && (e += "color:" + t.color + ";"), t.style && (e += t.style), t._style = e
        }
      }))), {
        boxStyle: e,
        maskStyle: s
      }
    },
    _myEvent: function(t) {
      if (!this.hasDoEvent)
        if (this.hasDoEvent = !0, t.exefn && t.fn) {
          var e = !0;
          "function" == typeof t.fn && (e = t.fn()), e ? this.hidePopMasker() : (this.hasDoEvent = !1, this.isFromTouchEnd && (this.isFromTouchEnd = !1, this.resetBox()))
        } else t.isAfterHide ? this.hidePopMasker((function() {
          t.fn && "function" == typeof t.fn && t.fn()
        })) : (this.hidePopMasker(), t.fn && "function" == typeof t.fn && t.fn())
    },
    _transitionEnd: function() {
      this.doTransitionEnd = !0, this.isOpen ? (this.setData({
        isAnimating: !1
      }), this.showCallBack && this.showCallBack()) : (this.setData({
        showPop: !1,
        isAnimating: !1
      }), this.hideCallBack && this.hideCallBack())
    },
    noAction: function() {},
    queryDom: function() {
      var t = this;
      return new Promise((function(e) {
        try {
          var s = t.createSelectorQuery();
          s.select(".popup-mask-box").boundingClientRect(), s.select(".popup-body").boundingClientRect(), s.select(".bfc").boundingClientRect(), s.exec((function(t) {
            t && t.length && t[0] && t[1] && t[2] ? e(t) : e()
          }))
        } catch (t) {
          e()
        }
      }))
    },
    fitSkyLine: function(t) {
      var e = this;
      this.queryDom().then((function(s) {
        var n = "height:100%;",
          i = e.maxHeight;
        if (s) {
          var o = Math.round(s[0].height - s[1].height + s[2].height);
          i > o && (n = "height:" + o + "px;", i = o)
        }
        e.popHeight = i, e.setData({
          skyFitStyle: n
        }, (function() {
          t && t()
        }))
      }))
    },
    checkScrollHeight: function(t) {
      var e = this;
      if ("skyline" != this.renderer) try {
        var s = this.createSelectorQuery();
        s.select(".popup-mask-box").boundingClientRect(), s.select(".popup-body").boundingClientRect(), s.select(".scroll-view").boundingClientRect(), s.exec((function(s) {
          if (s && s.length) {
            var n = "";
            if (s[0]) {
              var i = Math.round(s[0].height / 4) || 40;
              i != e.data.hideLength && (n = {
                hideLength: i
              })
            }
            s[1] && s[2] && s[1].height != s[2].height && ((n = n || {}).scrollHeight = s[1].height + "px"), n ? e.setData(n, (function() {
              t && t()
            })) : t && t()
          }
        }))
      } catch (t) {} else this.fitSkyLine(t)
    },
    _setShowData: function() {
      var t = this;
      this.getCustomNavBar();
      var e = {
        showPop: !0,
        isAnimating: !0
      };
      this.data.customs.scrollToTop && (e.scrollTop = 0), this.setData(e, (function() {
        t.timer = setTimeout((function() {
          t.checkScrollHeight((function() {
            t.skylineEvent(), t.scrollToView(t._scrollToView)
          })), t.setData(t.setTransition(), (function() {
            t.checkAnimateStatus()
          }))
        }), 60)
      }))
    },
    _getSystemInfo: function() {
      var t = {};
      try {
        t = wx.getSystemInfoSync() || {}
      } catch (t) {}
      return t
    },
    getCustomNavBar: function() {
      if (!this._windowHeight) {
        var t = getApp() || {},
          e = this._getSystemInfo();
        this._windowHeight = e.windowHeight;
        var s = 0;
        e.screenHeight == e.windowHeight && t.globalData && t.globalData.totalNavHeightNew && (s = t.globalData.totalNavHeightNew);
        var n = this._windowHeight || 667;
        this.maxHeight = this.popHeight = Math.round(.9 * n - s), this.pxBase = e.windowWidth ? e.windowWidth / 750 : .5, this.setData({
          popStyle: "max-height: " + this.maxHeight + "px;"
        })
      }
    },
    rpxToPx: function(t) {
      return t ? +(t * (this.pxBase || .5)).toFixed(2) : 0
    },
    scrollToView: function(t) {
      var e = this;
      if (t) {
        var s = t.component,
          n = t.referToNode,
          i = t.targetNode,
          o = t.differHeihgt;
        if (s && n && i) {
          var a = s.createSelectorQuery();
          a.select(i).boundingClientRect(), a.select(n).boundingClientRect(), a.exec((function(t) {
            t && 2 == t.length && t[0] && t[1] && e.setData({
              scrollTop: t[0].top - t[1].top + e.rpxToPx(o || 0)
            })
          }))
        }
      }
    },
    show: function(t) {
      this.showPopMasker(t)
    },
    hide: function(t) {
      this.hidePopMasker(t)
    },
    showPopMasker: function(t) {
      this.isOpen || this.data.isAnimating || (clearTimeout(this.timer), clearTimeout(this.checkTimer), this.showCallBack = t || "", this.isOpen = !0, this.hasDoEvent = !1, this.doTransitionEnd = !1, this._setShowData())
    },
    hidePopMasker: function(t) {
      var e = this;
      this.isOpen && !this.data.isAnimating && (clearTimeout(this.timer), clearTimeout(this.checkTimer), this.isOpen = !1, this.doTransitionEnd = !1, this.hideCallBack = t || "", this.setData(Object.assign({
        isAnimating: !0
      }, this.setTransition()), (function() {
        e.checkAnimateStatus()
      })), this.skylineEvent())
    },
    setTransition: function() {
      var t = "",
        e = "";
      return this.isOpen ? (t = "opacity: 1;", e = "-webkit-transform:translate3d(0, 0, 0);transform:translate3d(0, 0, 0);-webkit-transition:transform 200ms ease-out;transition:transform 200ms ease-out;") : e = "-webkit-transition:transform 200ms ease-in;transition:transform 200ms ease-in;", {
        maskBgAnimate: t,
        boxAnimate: e
      }
    },
    checkAnimateStatus: function() {
      var t = this;
      this.checkTimer = setTimeout((function() {
        t.doTransitionEnd || t._transitionEnd(), t.hasDoEvent = !1
      }), 300)
    },
    _cancel: function(t) {
      this.data.isAnimating || (this.isFromTouchEnd = !(t || {}).type, this._myEvent({
        fn: this.data.customs.closeFn,
        exefn: this.data.customs.exeCloseFn
      }))
    },
    btnClick: function(t) {
      var e = this.data.customs.buttons[1 * t.currentTarget.dataset.index] || {};
      this._myEvent(e)
    },
    resetBox: function() {
      this.setData({
        boxAnimate: "-webkit-transform:translate3d(0, 0, 0);transform:translate3d(0, 0, 0);-webkit-transition:transform 200ms ease-out;transition:transform 200ms ease-out;"
      })
    },
    skylineEvent: function() {
      var t = this;
      "skyline" == this.renderer && this.data.useWorklet && this.testWorklet((function() {
        t._closeTouch.value = t.data.customs.closeTouch, t._hideLength.value = Math.round(t.popHeight / 4) || 40, -1 == t.transY.value && (t.transY.value = t.popHeight + 100);
        var e = wx.worklet,
          s = e.Easing,
          n = e.timing;
        return t.isOpen ? void(t.transY.value = n(0, {
          duration: 200,
          easing: s.in
        })) : void(t.transY.value = n(t.popHeight + 100, {
          duration: 200,
          easing: s.in
        }))
      }))
    },
    shouldPanAcceptGesture: function() {
      return !this._closeTouch.value
    },
    _shouldPanAcceptGesture_worklet_factory_: function() {
      var t, e = this;
      return (t = function() {
        return !e._closeTouch.value
      })._closure = {
        _this: {
          _closeTouch: e._closeTouch
        }
      }, t.asString = "function _f(){const{_this}=jsThis._closure;{return!_this._closeTouch.value;}}", t.__workletHash = 4787694231536, t.__location = "page/traincommon/component/popMask/popMask.js", t.__worklet = !0, t
    },
    shouldPanResponse: function() {
      return this.startPan.value
    },
    _shouldPanResponse_worklet_factory_: function() {
      var t, e = this;
      return (t = function() {
        return e.startPan.value
      })._closure = {
        _this2: {
          startPan: e.startPan
        }
      }, t.asString = "function _f(){const{_this2}=jsThis._closure;{return _this2.startPan.value;}}", t.__workletHash = 8554141124226, t.__location = "page/traincommon/component/popMask/popMask.js", t.__worklet = !0, t
    },
    shouldResponse: function() {
      var t = this._scrollTop.value;
      return !this.startPan.value && 0 >= t && (this.startPan.value = !0), !this.startPan.value
    },
    _shouldResponse_worklet_factory_: function() {
      var t, e = this;
      return (t = function() {
        var t = e._scrollTop.value;
        return !e.startPan.value && 0 >= t && (e.startPan.value = !0), !e.startPan.value
      })._closure = {
        _this3: {
          _scrollTop: e._scrollTop,
          startPan: e.startPan
        }
      }, t.asString = "function _f(){const{_this3}=jsThis._closure;{var t=_this3._scrollTop.value;return!_this3.startPan.value&&0>=t&&(_this3.startPan.value=!0),!_this3.startPan.value;}}", t.__workletHash = 5673745932907, t.__location = "page/traincommon/component/popMask/popMask.js", t.__worklet = !0, t
    },
    shouldScrollViewResponse: function(t) {
      if (this.transY.value > 0) return !1;
      var e = this._scrollTop.value,
        s = t.deltaY,
        n = e > 0 || !(0 >= e && s > 0);
      return this.startPan.value = !n, n
    },
    _shouldScrollViewResponse_worklet_factory_: function() {
      var t, e = this;
      return (t = function(t) {
        if (e.transY.value > 0) return !1;
        var s = e._scrollTop.value,
          n = t.deltaY,
          i = s > 0 || !(0 >= s && n > 0);
        return e.startPan.value = !i, i
      })._closure = {
        _this4: {
          transY: e.transY,
          _scrollTop: e._scrollTop,
          startPan: e.startPan
        }
      }, t.asString = "function _f(t){const{_this4}=jsThis._closure;{if(_this4.transY.value>0)return!1;var e=_this4._scrollTop.value,i=t.deltaY,s=e>0?!0:!(0>=e&&i>0);return _this4.startPan.value=!s,s;}}", t.__workletHash = 0xf7bc53eccf4, t.__location = "page/traincommon/component/popMask/popMask.js", t.__worklet = !0, t
    },
    onGesture: function(n) {
      var i = n.state,
        o = n.deltaY;
      if (i == t) {
        var a = this.transY.value,
          r = Math.max(0, a + o);
        if (a === r) return;
        this.transY.value = r
      }
      if (i == e || i == s) {
        var l = wx.worklet,
          c = l.Easing,
          h = l.timing,
          u = l.runOnJS,
          _ = this.transY.value;
        if (_ >= this._hideLength.value) u(this._cancel.bind(this))();
        else _ && (this.transY.value = h(0, {
          duration: 200,
          easing: c.in
        }));
        this.startPan.value = !1
      }
    },
    _onGesture_worklet_factory_: function() {
      var n, i = this,
        o = this._cancel.bind(this);
      return (n = function(n) {
        var a = n.state,
          r = n.deltaY;
        if (a == t) {
          var l = i.transY.value,
            c = Math.max(0, l + r);
          if (l === c) return;
          i.transY.value = c
        }
        if (a == e || a == s) {
          var h = wx.worklet,
            u = h.Easing,
            _ = h.timing,
            p = h.runOnJS,
            f = i.transY.value;
          f >= i._hideLength.value ? p(o)() : f && (i.transY.value = _(0, {
            duration: 200,
            easing: u.in
          })), i.startPan.value = !1
        }
      })._closure = {
        GestureState: {
          ACTIVE: t,
          END: e,
          CANCELLED: s
        },
        _this5: {
          transY: i.transY,
          _hideLength: i._hideLength,
          startPan: i.startPan
        },
        wx: {
          worklet: wx.worklet
        },
        __cancel_: o
      }, n.asString = 'function _f(t){const{GestureState,_this5,wx,__cancel_}=jsThis._closure;{var e=t.state,i=t.deltaY;if(e==GestureState.ACTIVE){var s=_this5.transY.value,n=Math.max(0,s+i);if(s===n)return;_this5.transY.value=n;}if(e==GestureState.END||e==GestureState.CANCELLED){var o=wx.worklet,a=o.Easing,r=o.timing,h=o.runOnJS,l=_this5.transY.value;if(l>=_this5._hideLength.value){var c=__cancel_;h(c)();}else l&&(_this5.transY.value=r(0,{duration:200,easing:a["in"]}));_this5.startPan.value=!1;}}}', n.__workletHash = 0xc6c58bc6c8f, n.__location = "page/traincommon/component/popMask/popMask.js", n.__worklet = !0, n
    },
    adjustDecelerationVelocity: function(t) {
      return 0 >= this._scrollTop.value ? 0 : t
    },
    _adjustDecelerationVelocity_worklet_factory_: function() {
      var t, e = this;
      return (t = function(t) {
        return 0 >= e._scrollTop.value ? 0 : t
      })._closure = {
        _this6: {
          _scrollTop: e._scrollTop
        }
      }, t.asString = "function _f(t){const{_this6}=jsThis._closure;{var e=_this6._scrollTop.value;return 0>=e?0:t;}}", t.__workletHash = 0xc87f2e330a1, t.__location = "page/traincommon/component/popMask/popMask.js", t.__worklet = !0, t
    },
    handleScroll: function(t) {
      this._scrollTop.value = t.detail.scrollTop
    },
    _handleScroll_worklet_factory_: function() {
      var t, e = this;
      return (t = function(t) {
        e._scrollTop.value = t.detail.scrollTop
      })._closure = {
        _this7: {
          _scrollTop: e._scrollTop
        }
      }, t.asString = "function _f(t){const{_this7}=jsThis._closure;{_this7._scrollTop.value=t.detail.scrollTop;}}", t.__workletHash = 752994732772, t.__location = "page/traincommon/component/popMask/popMask.js", t.__worklet = !0, t
    }
  }
});