var t = function(t) {
  function e() {
    var e = t.call(this) || this;
    return e.worklet = {
      shouldScrollViewResponse: function() {
        return !(this.transY.value || this.transX.value) && this.isCurrent.value
      },
      _shouldScrollViewResponse_worklet_factory_: function() {
        var t, e = this;
        return (t = function() {
          return !(e.transY.value || e.transX.value) && e.isCurrent.value
        })._closure = {
          _this: {
            transY: e.transY,
            transX: e.transX,
            isCurrent: e.isCurrent
          }
        }, t.asString = "function _f(){const{_this}=jsThis._closure;{return!(_this.transY.value||_this.transX.value)&&_this.isCurrent.value;}}", t.__workletHash = 8985681777903, t.__location = "page/hotelfw/components/gesture-layer/scroll/index.js", t.__worklet = !0, t
      },
      adjustDecelerationVelocity: function(t) {
        return this.scrollTop.value <= 0 || !this.isCurrent.value ? 0 : t
      },
      _adjustDecelerationVelocity_worklet_factory_: function() {
        var t, e = this;
        return (t = function(t) {
          return e.scrollTop.value <= 0 || !e.isCurrent.value ? 0 : t
        })._closure = {
          _this2: {
            scrollTop: e.scrollTop,
            isCurrent: e.isCurrent
          }
        }, t.asString = "function _f(t){const{_this2}=jsThis._closure;{return _this2.scrollTop.value<=0||!_this2.isCurrent.value?0:t;}}", t.__workletHash = 0xbf98079290d, t.__location = "page/hotelfw/components/gesture-layer/scroll/index.js", t.__worklet = !0, t
      }
    }, e.business = "hotel", e.properties = {
      panelName: String,
      scrollIntoView: String,
      scrollWithAnimation: {
        type: Boolean,
        value: !1
      },
      scrollTop: {
        type: Number,
        value: 0
      }
    }, e.data = {
      highVersion: e.$utils.isSdkPass("2.20.0")
    }, e
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(e, t), e.prototype.attached = function() {
    var t = wx.fakeWorklet.shared;
    this.scrollTop = t(0), this.isCurrent = t(!0);
    var e = this.selectOwnerComponent();
    e.scrollInit && e.scrollInit(this), this.init(e.gestureLayer || e)
  }, e.prototype.init = function(t) {
    var e = t.transX,
      r = t.transY,
      s = t.data,
      n = s.scrollTag,
      o = s.gestureTags;
    n && (this.gestureLayer = t, this.transX = e, this.transY = r, this.setData({
      scrollTag: n,
      gestureTags: o
    }))
  }, e.prototype.setCurrent = function(t) {
    this.isCurrent.value = t, t && this.syncParentScrollTop()
  }, e.prototype.onScroll = function(t) {
    this.scrollTop.value = t.detail.scrollTop, this.syncParentScrollTop(), this.triggerEvent("onScroll", function() {
      return wx.tn.tsCommon.__assign.apply("", arguments)
    }({}, t.detail, {
      panelName: this.data.panelName || ""
    }), {
      bubbles: !0,
      composed: !0
    })
  }, e.prototype._wxsScroll = function(t) {
    this.onScroll({
      detail: t
    })
  }, e.prototype.syncParentScrollTop = function() {
    this.gestureLayer && (this.gestureLayer.scrollTop.value = this.scrollTop.value)
  }, e
}(wx.tn.BaseComponent);
wx.tn.Component(new t);