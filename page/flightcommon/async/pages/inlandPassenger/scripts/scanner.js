var a = getApp();
module.exports = {
  show: function(n, e) {
    a.flightGlobalData.scannerCallback = function(a) {
      return n && n(a)
    }, n && wx.navigateTo({
      url: "/page/flightcommon/async/pages/inlandPassenger/certScan/certScan?" + e
    })
  }
};