var a = getApp();
module.exports = {
  show: function(s, t) {
    a.iflightGlobalData.passportScannerCallback = function(a) {
      return s && s(a)
    }, s && wx.navigateTo({
      url: "/page/flightcommon/async/pages/passenger/passportScan/passportScan?" + t
    })
  }
};