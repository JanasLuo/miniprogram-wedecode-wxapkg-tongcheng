Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = {
  disconnectTopBarObserver: function() {
    this.topBarObserver && (this.topBarObserver.disconnect(), this.topBarObserver = null)
  },
  initTopBarObserver: function() {
    var e = this;
    this.disconnectTopBarObserver(), this.topBarObserver = this.createIntersectionObserver().relativeTo("#resource-priceList"), this.topBarObserver.observe(".resource-top-bar-container", (function(r) {
      e.setData({
        isTopBarSticky: r.intersectionRatio > 0
      })
    }))
  }
};