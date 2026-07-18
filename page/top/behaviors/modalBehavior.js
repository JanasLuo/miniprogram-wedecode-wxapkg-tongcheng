Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = Behavior({
  data: {},
  lifetimes: {
    attached: function() {
      this.mpModal = this.selectComponent("#modal")
    }
  },
  methods: {
    showCustomModal: function(o) {
      this.mpModal ? this.mpModal.showModal(o) : console.error('Modal组件未找到，请确保在页面wxml中已经添加<modal id="modal"></modal>')
    },
    hideCustomModal: function() {
      this.mpModal && this.mpModal.hideModal()
    }
  }
});
exports.default = o;