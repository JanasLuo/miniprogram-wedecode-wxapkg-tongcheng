var e, t = require("../../../../util/iComponent");
(0, ((e = t) && e.__esModule ? e : {
  default: e
}).default)({
  properties: {
    show: Boolean,
    extendStyle: String,
    content: String,
    cancelText: {
      type: String,
      value: "取消"
    },
    confirmText: {
      type: String,
      value: "确定"
    },
    title: {
      type: String,
      value: "温馨提示"
    },
    overlay: {
      type: Boolean,
      value: !0
    },
    overlayClose: {
      type: Boolean,
      value: !1
    },
    zIndex: {
      type: Number,
      value: 500
    }
  },
  methods: {
    handleTouchmove: function(e) {},
    handleAction: function(e) {
      var t = e.currentTarget.dataset.action;
      "close" != t && (this.triggerEvent("callback", t), "cancel" == t && this.triggerEvent("cancelFun"), "confirm" == t && this.triggerEvent("confirmFun")), this.triggerEvent("close")
    }
  }
});