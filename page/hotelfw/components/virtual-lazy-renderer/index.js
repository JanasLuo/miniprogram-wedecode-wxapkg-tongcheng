var e = function(e) {
  function t() {
    var t = e.call(this) || this;
    t.business = "hotel", t.options = {
      virtualHost: !0
    };
    var r = t.systemInfo,
      n = r.screenWidth,
      o = r.screenHeight;
    return t.properties = {
      data: {
        type: null
      },
      showInViewport: {
        value: !1,
        type: Boolean
      },
      showInViewportOnce: {
        value: !0,
        type: Boolean
      },
      dealy: {
        type: Number,
        value: 0
      },
      forceRender: {
        type: Boolean,
        value: !1
      },
      marginTop: {
        value: 0,
        type: Number
      },
      marginRight: {
        value: n / 2,
        type: Number
      },
      marginBottom: {
        value: o / 2,
        type: Number
      },
      marginLeft: {
        value: 0,
        type: Number
      },
      proxySelector: {
        value: "",
        type: String
      },
      marginTop2: {
        value: 0,
        type: Number
      },
      marginRight2: {
        value: 0,
        type: Number
      },
      marginBottom2: {
        value: 0,
        type: Number
      },
      marginLeft2: {
        value: 0,
        type: Number
      }
    }, t
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(t, e), t.prototype.attached = function() {
    var e = this,
      t = {
        webview: !0,
        skyline: !1
      } [this.renderer || "webview"];
    if (this.data.forceRender || !t && this.data.dealy) this.timer = setTimeout((function() {
      return e.renderComp()
    }), this.data.dealy);
    else {
      var r = this.data,
        n = r.marginTop,
        o = r.marginRight,
        i = r.marginBottom,
        a = r.marginLeft;
      this.intersectionObserve({
        selector: "#__placeholder__"
      }, {
        top: n,
        right: o,
        bottom: i || -100,
        left: a
      }, (function(t) {
        return t.intersectionRatio ? (e.renderComp(), !0) : void 0
      }))
    }
  }, t.prototype.renderComp = function() {
    var e = this;
    this.setData({
      render: 1
    }, (function() {
      e.triggerEvent("onAttached")
    }))
  }, t.prototype.componentReady = function() {
    var e = this,
      t = this.data,
      r = t.marginTop2,
      n = t.marginRight2,
      o = t.marginBottom2,
      i = t.marginLeft2,
      a = t.showInViewport,
      s = t.proxySelector;
    a && this.intersectionObserve({
      selector: "#__proxy__" + (s ? " " + s : "")
    }, {
      top: r,
      right: n,
      bottom: o,
      left: i
    }, (function(t) {
      return e.triggerEvent("onShowInViewport", t), e.data.showInViewportOnce
    })), this.setData({
      show: 1
    })
  }, t.prototype.detached = function() {
    clearTimeout(this.timer), this.data.show && this.triggerEvent("onDetached")
  }, t
}(wx.tn.BaseComponent);
wx.tn.Component(new e);