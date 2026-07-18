exports.__esModule = !0;
var e = function() {
    return wx.tn.tsCommon.__importDefault.apply("", arguments)
  }(require("./line-break")),
  t = function(t) {
    function n() {
      var e = t.call(this) || this;
      return e.business = "hotel", e.options = {
        multipleSlots: !0
      }, e.properties = {
        originName: {
          type: String,
          value: ""
        },
        cutInfo: {
          type: Object,
          value: {
            words: []
          }
        },
        containerWidth: {
          type: Number,
          value: 0
        },
        fontSize: {
          type: Number,
          value: 30
        },
        minFontSize: {
          type: Number,
          value: 28
        },
        frontWidthUsed: {
          type: Array,
          value: []
        },
        maxLens: {
          type: Number,
          value: 2
        },
        tailInfoStyle: {
          type: String,
          value: ""
        },
        fontFamily: {
          type: String,
          value: ""
        },
        fontWeight: {
          type: Number,
          value: 0
        },
        isSkyline: {
          type: Boolean,
          value: !1
        },
        scene: {
          type: String,
          value: ""
        },
        lineHeight: {
          type: Number,
          value: 1
        },
        lineHeightRpx: {
          type: Number,
          value: 0
        },
        dynamicStyle: {
          type: String,
          value: ""
        }
      }, e.data = {
        isIOS: e.isIOS,
        windowInfo: e.$api.getWindowInfo()
      }, e
    }
    return function() {
      wx.tn.tsCommon.__extends.apply("", arguments)
    }(n, t), n.prototype.attached = function() {
      var t = new e.default(this.data).handleCutInfo();
      this.setData(function() {
        return wx.tn.tsCommon.__assign.apply("", arguments)
      }({}, t))
    }, n
  }(wx.tn.BaseComponent);
wx.tn.Component(new t);