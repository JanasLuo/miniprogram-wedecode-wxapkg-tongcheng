Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = Behavior({
  data: {},
  lifetimes: {
    attached: function() {
      this.mpToast = this.selectComponent("#toast")
    }
  },
  methods: {
    showCustomToast: function(t) {
      this.mpToast ? this.mpToast.showToast(t) : console.error('Toast组件未找到，请确保在页面wxml中已经添加<toast id="toast"></toast>')
    },
    hideCustomToast: function() {
      this.mpToast && this.mpToast.hideToast()
    }
  }
});
exports.default = t;