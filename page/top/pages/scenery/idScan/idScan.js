function a(a) {
  return a && a.__esModule ? a : {
    default: a
  }
}
var e = require("../../../../../util/md5"),
  t = a(require("../../../utils/api")),
  n = a(require("../../../utils/navigation")),
  i = require("../../../utils/proxy"),
  s = require("../../../utils/tools"),
  o = require("../../../utils/config"),
  r = getApp();
(0, i.$Page)({
  data: {
    flash: !1,
    err: !1
  },
  onLoad: function() {
    r.wlGlobalData.idScannerRes = ""
  },
  closePanel: function() {
    this.setData({
      err: !1
    })
  },
  IdCardAnalyze: function(a) {
    if (a) {
      wx.showLoading();
      var i = this,
        s = wx.getFileSystemManager().readFileSync(a, "base64"),
        l = (new Date).getTime();
      t.default.request({
        url: o.wchat17u + "/wlfrontend/utils/newIdCardAnalyze",
        header: {
          "Content-Type": "application/json"
        },
        method: "POST",
        data: {
          imgBase64: s,
          account: "e03f275bcd2cfb670874ba441ac3e7ee",
          timestamp: l,
          sign: (0, e.md5)("e03f275bcd2cfb670874ba441ac3e7ee215ee8a1eaff33caa06519a4def6aea0newIdCardAnalyze" + l)
        },
        success: function(a) {
          wx.hideLoading(), 200 == a.statusCode && 1 == a.data.IsSucess && a.data.Body && "" != a.data.Body.CardNo ? (r.wlGlobalData.idScannerRes = a.data.Body, r.wlGlobalData.idScannerCallback && r.wlGlobalData.idScannerCallback(a.data.Body), n.default.back()) : i.setData({
            err: !0
          })
        }
      })
    }
  },
  takePhoto: function() {
    var a = this;
    wx.createCameraContext().takePhoto({
      quality: "high",
      success: function(e) {
        a.IdCardAnalyze(e.tempImagePath)
      }
    })
  },
  chooseImg: function() {
    var a = this;
    (0, s.chooseImage)({
      count: 1,
      sourceType: ["album"],
      success: function(e) {
        a.IdCardAnalyze(e.tempFilePaths[0])
      }
    })
  },
  changeFlash: function() {
    this.setData({
      flash: !this.data.flash
    })
  },
  error: function(a) {}
});