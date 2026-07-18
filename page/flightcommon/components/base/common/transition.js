Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.transition = function() {
  return Behavior({
    properties: {
      zIndex: Number,
      extendStyle: String,
      left: String,
      right: String,
      top: String,
      bottom: String,
      slipping: {
        type: Boolean,
        value: !0
      },
      show: {
        type: Boolean,
        observer: function(t) {
          t ? this.show() : this.hide()
        }
      }
    },
    data: {
      type: "",
      display: !1,
      closed: !0
    },
    methods: {
      show: function() {
        this.setData({
          display: !0,
          type: this.data.slipping ? "enter" : "enter2"
        })
      },
      hide: function() {
        this.data.slipping ? this.setData({
          type: "leave"
        }) : !this.data.show && this.setData({
          display: !1
        })
      },
      onAnimationEnd: function() {
        this.data.slipping && !this.data.show && this.setData({
          display: !1
        })
      }
    }
  })
};