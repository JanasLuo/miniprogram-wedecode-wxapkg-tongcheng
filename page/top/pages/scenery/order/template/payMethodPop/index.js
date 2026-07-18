var t = require("../../../../../track/eventTrack");
module.exports = {
  closePayMethodPop: function(a) {
    t.EventTrack.track(100501, {
      payType: this.data.payType,
      isChange: a
    }), this.setData({
      showEarlyBookTip: !1
    })
  },
  tapPayMethod: function(t) {
    var a = t.currentTarget.dataset.payType;
    this.setData({
      payType: a,
      showTotalPrice: 1 == a ? 0 : this.data.totalPrice,
      preTotalPrice: this.data.showTotalPrice
    }), this.closePayMethodPop(!0)
  }
};