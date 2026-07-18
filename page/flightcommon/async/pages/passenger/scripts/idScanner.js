var a = getApp();
module.exports = {
  show: function(n) {
    a.iflightGlobalData.idScannerCallback = function(a) {
      return n && n(a)
    }, n && wx.navigateTo({
      url: "/page/flightcommon/async/pages/passenger/idScan/idScan"
    })
  }
};