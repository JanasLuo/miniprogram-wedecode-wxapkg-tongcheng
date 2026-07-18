var e = require("../../../@babel/runtime/helpers/classCallCheck"),
  t = require("../../../@babel/runtime/helpers/createClass"),
  r = require("../../../@babel/runtime/helpers/inherits"),
  a = require("../../../@babel/runtime/helpers/createSuper"),
  n = function(n) {
    r(o, n);
    var i = a(o);

    function o() {
      var t;
      return e(this, o), (t = i.call(this)).business = "common", t.options = {
        virtualHost: !0
      }, t.properties = {
        data: Object,
        className: String,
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
          value: [0, .2, .5, .7, .9]
        }
      }, t.observers = {
        "marginTop,marginBottom,marginLeft,marginRight": function() {
          !this.data.once && this.startObserve()
        }
      }, t
    }
    return t(o, [{
      key: "attached",
      value: function() {
        this.startObserve()
      }
    }, {
      key: "startObserve",
      value: function() {
        var e = this,
          t = this.data,
          r = t.marginTop,
          a = t.marginBottom,
          n = t.marginLeft,
          i = t.marginRight,
          o = t.proxySelector,
          s = t.slotMode,
          l = t.thresholds,
          u = "#__wrap__";
        !s && o && (u += " ".concat(o));
        var c = Array.isArray(l) && l.length;
        this.intersectionObserve({
          thresholds: c ? l : [0, .2, .5, .7, .9],
          selector: u
        }, {
          top: r,
          bottom: a,
          left: n,
          right: i
        }, (function(t) {
          return e.intersectionRatio = t.intersectionRatio, e.boundingClientRect = t.boundingClientRect, e.triggerEvent("onShowInViewport", t), e.data.once
        }))
      }
    }]), o
  }(wx.tcfw.BaseComponent);
wx.tcfw.createComponent(new n);