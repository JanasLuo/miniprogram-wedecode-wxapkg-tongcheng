var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var o = arguments[e];
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (t[i] = o[i])
    }
    return t
  },
  e = require("../../../../util/wrapConfig"),
  o = wx.getSystemInfoSync();
Component((0, e.wrapComponentConfig)({
  properties: {
    isShow: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        var o = this;
        t && setTimeout((function() {
          o.setData({
            isAnimate: !0
          })
        }), 50)
      }
    },
    destPopOptions: {
      type: Object,
      value: {}
    }
  },
  data: {
    pageOptions: {}
  },
  observers: {
    destPopOptions: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      this.setData({
        pageOptions: {
          options: t({}, e, {
            showAsPop: !0,
            containerHeight: .85 * o.windowHeight
          })
        }
      })
    }
  },
  methods: {
    onSelectDest: function(t) {
      this.triggerEvent("selectDest", t.detail), this.close()
    },
    close: function() {
      var t = this;
      this.setData({
        isAnimate: !1
      }), setTimeout((function() {
        t.setData({
          isShow: !1
        }), t.triggerEvent("close")
      }), 300)
    }
  }
}));