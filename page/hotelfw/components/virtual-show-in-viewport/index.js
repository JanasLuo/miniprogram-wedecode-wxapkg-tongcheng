var t = [0, .2, .5, .7, .9],
  e = function(e) {
    function o() {
      var o = e.call(this) || this;
      return o.business = "hotel", o.options = {
        virtualHost: !0
      }, o.properties = {
        data: Object,
        className: String,
        snapshotMode: Boolean,
        snapshotCache: Boolean,
        slotMode: {
          type: Boolean,
          value: !1
        },
        once: {
          type: Boolean,
          value: !0
        },
        marginTop: {
          type: Number,
          value: 0
        },
        marginBottom: {
          type: Number,
          value: 0
        },
        marginLeft: {
          type: Number,
          value: 0
        },
        marginRight: {
          type: Number,
          value: 0
        },
        proxySelector: {
          type: String,
          value: ""
        },
        thresholds: {
          type: Array,
          value: t
        },
        snapshotStyle: {
          type: String,
          value: ""
        }
      }, o.observers = {
        "marginTop,marginBottom,marginLeft,marginRight": function() {
          !this.data.once && this.startObserve()
        }
      }, o
    }
    return function() {
      wx.tn.tsCommon.__extends.apply("", arguments)
    }(o, e), o.prototype.ready = function() {
      this.startObserve()
    }, o.prototype.startObserve = function() {
      var e = this,
        o = this.data,
        r = o.marginTop,
        n = o.marginBottom,
        a = o.marginLeft,
        i = o.marginRight,
        s = o.proxySelector,
        p = o.slotMode,
        l = o.thresholds,
        u = "#__wrap__";
      !p && s && (u += " " + s), this.intersectionObserve({
        thresholds: Array.isArray(l) && l.length ? l : t,
        selector: u
      }, {
        top: r,
        bottom: n,
        left: a,
        right: i
      }, (function(t) {
        return e.intersectionRatio = t.intersectionRatio, e.boundingClientRect = t.boundingClientRect, e.triggerEvent("onShowInViewport", t), e.data.once
      }))
    }, o.prototype.getRealRect = function() {
      var t = this.data,
        e = t.proxySelector,
        o = "#__wrap__";
      return !t.slotMode && e && (o += " " + e), this.getRect(o)
    }, o.prototype.captureDom = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      var o = this.data.snapshotMode;
      if (o) {
        var r = this.selectComponent("#snapshot");
        if (r) return r.captureDom.apply(r, t)
      }
    }, o
  }(wx.tn.BaseComponent);
wx.tn.Component(new e);