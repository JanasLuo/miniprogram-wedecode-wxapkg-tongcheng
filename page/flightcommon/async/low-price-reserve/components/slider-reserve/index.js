var t = "成功率低",
  e = "成功率中",
  i = "成功率高",
  a = "#FF6A39",
  n = "#FAC200",
  s = "#06C584",
  r = "#C08F57";
Component({
  options: {
    virtualHost: !0,
    pureDataPattern: /^_/
  },
  properties: {
    max: {
      type: Number,
      value: 0
    },
    min: {
      type: Number,
      value: 0
    },
    mid: {
      type: Number,
      value: 0
    },
    rec: {
      type: Number,
      value: 0
    },
    disabled: {
      type: Boolean,
      value: !1
    },
    vipStyle: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    tipTxt: "",
    settings: null,
    tipColor: "",
    isSkyline: !1,
    _rectWidth: 0,
    _minX: 0,
    _tipLeft: {
      value: 0
    },
    _tipTriaLeft: {
      value: 0
    },
    _left: {
      value: 70
    },
    _startX: 0,
    _startLeft: 0,
    _tipStyleId: null,
    _triaStyleId: null,
    _btnStyleId: null
  },
  observers: {
    max: function(t) {
      t && this.init()
    }
  },
  lifetimes: {
    attached: function() {
      var t = "skyline" === this.renderer;
      this.setData({
        isSkyline: t
      }), this.initAnimate()
    }
  },
  pageLifetimes: {
    show: function() {
      this.isFrozen(this.data._tipLeft) && this.initAnimate()
    }
  },
  methods: {
    updateTipTxt: function(t) {
      t !== this.data.tipTxt && this.setData({
        tipTxt: t
      })
    },
    updateTip: function(t, e) {
      t !== this.data.tipTxt && this.setData({
        tipTxt: t,
        tipColor: e
      })
    },
    init: function() {
      var t = this.data,
        e = t.min,
        i = t.mid,
        a = t.rec,
        n = t.max,
        s = t.disabled,
        r = t.vipStyle;
      "skyline" !== this.renderer && this.setData({
        settings: {
          min: e,
          mid: i,
          rec: a,
          left: 70,
          max: n,
          disabled: s,
          startLeft: 70,
          vipStyle: r
        }
      })
    },
    getStyleId: function(t) {
      return "number" == typeof t ? t : null != t && null != t.styleId ? t.styleId : null
    },
    initAnimate: function() {
      var t = this;
      this.data.isSkyline && (this.createSelectorQuery().select("#slider-bar").boundingClientRect((function(e) {
        e && (t.data._rectWidth = e.width, t.data._minX = e.left)
      })).exec(), this.bindAnimate(), this.initShow())
    },
    bindAnimate: function() {
      var t, e = this;
      if (this.applyAnimatedStyle && wx.worklet) {
        var i = wx.worklet.shared;
        this.data._tipLeft = i(0), this.data._tipTriaLeft = i(0), this.data._left = i(70), null !== this.data._tipStyleId && this.clearAnimatedStyle(".slider-tip", [this.data._tipStyleId]), null !== this.data._triaStyleId && this.clearAnimatedStyle(".slider-tip-tria", [this.data._triaStyleId]), null !== this.data._btnStyleId && this.clearAnimatedStyle(".slider-btn", [this.data._btnStyleId]), this.applyAnimatedStyle(".slider-tip", ((t = function() {
          return {
            left: e.data._tipLeft.value + "%"
          }
        })._closure = {
          t: {
            data: {
              _tipLeft: e.data._tipLeft
            }
          }
        }, t.asString = 'function _f(){const{t}=jsThis._closure;{return{left:t.data._tipLeft.value+"%"};}}', t.__workletHash = 4540653993315, t.__location = "page/flightcommon/async/low-price-reserve/components/slider-reserve/index.js (1:2275)", t.__worklet = !0, t), {
          flush: "async"
        }, (function(t) {
          t && (e.data._tipStyleId = e.getStyleId(t))
        })), this.applyAnimatedStyle(".slider-tip-tria", function() {
          var t = function() {
            return {
              left: e.data._tipTriaLeft.value + "rpx"
            }
          };
          return t._closure = {
            t: {
              data: {
                _tipTriaLeft: e.data._tipTriaLeft
              }
            }
          }, t.asString = 'function _f(){const{t}=jsThis._closure;{return{left:t.data._tipTriaLeft.value+"rpx"};}}', t.__workletHash = 9591624130514, t.__location = "page/flightcommon/async/low-price-reserve/components/slider-reserve/index.js (1:2449)", t.__worklet = !0, t
        }(), {
          flush: "async"
        }, (function(t) {
          t && (e.data._triaStyleId = e.getStyleId(t))
        })), this.applyAnimatedStyle(".slider-btn", function() {
          var t = function() {
            return {
              left: e.data._left.value + "%"
            }
          };
          return t._closure = {
            t: {
              data: {
                _left: e.data._left
              }
            }
          }, t.asString = 'function _f(){const{t}=jsThis._closure;{return{left:t.data._left.value+"%"};}}', t.__workletHash = 8041578368750, t.__location = "page/flightcommon/async/low-price-reserve/components/slider-reserve/index.js (1:2625)", t.__worklet = !0, t
        }(), {
          flush: "async"
        }, (function(t) {
          t && (e.data._btnStyleId = e.getStyleId(t))
        }))
      }
    },
    initShow: function() {
      var t = this;
      setTimeout((function() {
        t.updateShow(!0)
      }), 300)
    },
    isFrozen: function(t) {
      return "function" == typeof Object.isFrozen && Object.isFrozen(t)
    },
    updateShow: function(l) {
      var o = this.data._left.value,
        d = "",
        u = "",
        _ = o - 8,
        h = 0,
        f = 0;
      26 > o ? (d = a, u = t) : 70 > o ? (d = n, u = e) : (d = this.data.vipStyle ? r : s, u = i), 0 > _ ? (h = _ / 8 * 46, _ = 0, 18 > (f = Math.ceil(46 + h)) && (f = 18)) : _ > 84 ? (h = (o - 84) / 16 * 36, _ = 84, (f = Math.ceil(46 + h)) > 82 && (f = 82)) : (f > 46 || 46 > f) && (f = 46), this.isFrozen(this.data._tipLeft) || (this.data._tipLeft.value = _, this.data._tipTriaLeft.value = f, this.updateTip(u, d), l || this.onChange())
    },
    onChange: function() {
      this.triggerEvent("change", {
        value: this.getValue()
      })
    },
    handlePosition: function(t) {
      var e = t - this.data._startX,
        i = Math.ceil(e / this.data._rectWidth * 100),
        a = this.data._startLeft + i;
      3.2 > a && (a = 3.2), a > 96.6 && (a = 96.6), a !== this.data._left.value && (this.data._left.value = a, this.updateShow())
    },
    getValue: function() {
      var t, e = this.data,
        i = e.min,
        a = e.mid,
        n = e.rec,
        s = e.max,
        r = e._left.value;
      return t = 26 >= r ? i + (r - 3.2) / 22.8 * (a - i) : 70 >= r ? a + (r - 26) / 44 * (n - a) : n + (r - 70) / (96.6 - 70) * (s - n), Math.ceil(t)
    },
    getX: function() {
      var t = this.data,
        e = t._left,
        i = t._rectWidth,
        a = t._minX;
      return e.value * i / 100 + a
    },
    setStart: function(t) {
      this.data._startX = t, this.data._startLeft = this.data._left.value
    },
    startHanleTap: function(t) {
      this.setStart(this.getX()), this.handlePosition(t)
    },
    tapGesture: function(t) {
      if (!this.data.disabled) {
        var e = t.state,
          i = t.absoluteX;
        1 === e && wx.worklet.runOnJS(this.startHanleTap.bind(this))(i)
      }
    },
    _tapGesture_worklet_factory_: function() {
      var t, e = this,
        i = this.startHanleTap.bind(this);
      return (t = function(t) {
        if (!e.data.disabled) {
          var a = t.state,
            n = t.absoluteX;
          1 === a && wx.worklet.runOnJS(i)(n)
        }
      })._closure = {
        _this: {
          data: {
            disabled: e.data.disabled
          }
        },
        wx: {
          worklet: {
            runOnJS: wx.worklet.runOnJS
          }
        },
        _startHanleTap_: i
      }, t.asString = "function _f(t){const{_this,wx,_startHanleTap_}=jsThis._closure;{if(!_this.data.disabled){var i=t.state,e=t.absoluteX;1===i&&wx.worklet.runOnJS(_startHanleTap_)(e);}}}", t.__workletHash = 1214974212394, t.__location = "page/flightcommon/async/low-price-reserve/components/slider-reserve/index.js", t.__worklet = !0, t
    },
    srom: function() {
      return !this.data.disabled
    },
    _srom_worklet_factory_: function() {
      var t, e = this;
      return (t = function() {
        return !e.data.disabled
      })._closure = {
        _this2: {
          data: {
            disabled: e.data.disabled
          }
        }
      }, t.asString = "function _f(){const{_this2}=jsThis._closure;{return!_this2.data.disabled;}}", t.__workletHash = 0xfef1619f217, t.__location = "page/flightcommon/async/low-price-reserve/components/slider-reserve/index.js", t.__worklet = !0, t
    },
    dragGesture: function(t) {
      if (!this.data.disabled) {
        var e = t.state,
          i = t.absoluteX;
        if (1 === e && wx.worklet.runOnJS(this.setStart.bind(this))(i), 2 === e) {
          if (0 === i) return;
          wx.worklet.runOnJS(this.handlePosition.bind(this))(i)
        }
        3 === e && wx.worklet.runOnJS(this.afterChange.bind(this))()
      }
    },
    _dragGesture_worklet_factory_: function() {
      var t, e = this,
        i = this.setStart.bind(this),
        a = this.handlePosition.bind(this),
        n = this.afterChange.bind(this);
      return (t = function(t) {
        if (!e.data.disabled) {
          var s = t.state,
            r = t.absoluteX;
          if (1 === s && wx.worklet.runOnJS(i)(r), 2 === s) {
            if (0 === r) return;
            wx.worklet.runOnJS(a)(r)
          }
          3 === s && wx.worklet.runOnJS(n)()
        }
      })._closure = {
        _this3: {
          data: {
            disabled: e.data.disabled
          }
        },
        wx: {
          worklet: {
            runOnJS: wx.worklet.runOnJS
          }
        },
        _setStart_: i,
        _handlePosition_: a,
        _afterChange_: n
      }, t.asString = "function _f(t){const{_this3,wx,_setStart_,_handlePosition_,_afterChange_}=jsThis._closure;{if(!_this3.data.disabled){var i=t.state,e=t.absoluteX;if(1===i&&wx.worklet.runOnJS(_setStart_)(e),2===i){if(0===e)return;wx.worklet.runOnJS(_handlePosition_)(e);}3===i&&wx.worklet.runOnJS(_afterChange_)();}}}", t.__workletHash = 0xec43f98be06, t.__location = "page/flightcommon/async/low-price-reserve/components/slider-reserve/index.js", t.__worklet = !0, t
    },
    afterChange: function() {
      this.triggerEvent("afterchange", {
        value: this.getValue()
      })
    }
  }
});