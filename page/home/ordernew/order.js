Page({
  odIns: null,
  onLoad: function(n) {
    this.getCompIns(), this.odIns && this.odIns.onLoad(n)
  },
  onReady: function(n) {
    this.getCompIns(), this.odIns && this.odIns.onReady(n)
  },
  onPullDownRefresh: function(n) {
    this.getCompIns(), this.odIns && this.odIns.onPullDownRefresh(n)
  },
  onPageScroll: function(n) {
    this.getCompIns(), this.odIns && this.odIns.onPageScroll(n)
  },
  onReachBottom: function(n) {
    this.getCompIns(), this.odIns && this.odIns.onReachBottom(n)
  },
  onShareAppMessage: function(n) {
    return this.getCompIns(), this.odIns ? this.odIns.onShareAppMessage(n) : {
      title: "同程旅行",
      path: "/page/home/ordernew/order"
    }
  },
  onUserCaptureScreen: function(n) {
    this.getCompIns(), this.odIns && this.odIns.onUserCaptureScreen(n)
  },
  getCompIns: function() {
    return this.odIns || (this.odIns = this.selectComponent("#orderComp")), this.odIns
  }
});