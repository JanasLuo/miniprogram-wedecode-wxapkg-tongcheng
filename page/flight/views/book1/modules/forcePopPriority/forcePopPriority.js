require("../../../../../../@babel/runtime/helpers/Objectvalues"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = Behavior({
  data: {
    popReady: {
      addx: -1,
      notice: -1,
      collection: -1
    }
  },
  methods: {
    handleForcePopPriority: function(e, t) {
      var a = this;
      Object.keys(this.data.popReady).includes(e) && (this.data.popReady[e] = t ? 1 : 0, Object.values(this.data.popReady).some((function(e) {
        return -1 == e
      })) || (1 == this.data.popReady.addx ? this.addxClick() : 1 == this.data.popReady.notice ? this.handleForceOpenNotice() : 1 == this.data.popReady.collection && this.openCollectGuide(), Object.keys(this.data.popReady).forEach((function(e) {
        a.data.popReady[e] = -1
      }))))
    }
  }
});