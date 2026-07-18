var o = require("../../common/js/config");
Component({
  properties: {
    transferType: {
      type: String,
      observer: function(e) {
        var t = o.assetsHost + "/wisdomtravel/hxmix/";
        "FF" === e ? t = o.assetsHost + "/assets/miniApp/common/savemoney-slogan.png" : t += "TT" === e ? "train-bottom-logo.png" : "tc_travel.png", this.setData({
          url: t
        })
      }
    },
    showBottomLogo: {
      type: Boolean,
      value: !1
    },
    isCrossBorder: {
      type: Boolean,
      value: !1
    },
    HKKuajingchuanshuShowAB: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    url: o.assetsHost + "/wisdomtravel/hxmix/train-bottom-logo.png"
  },
  methods: {
    showInfo: function() {
      var o = "https://file.40017.cn/trainwechat/miniapp/pdf/%E4%B8%AA%E4%BA%BA%E4%BF%A1%E6%81%AF%E8%B7%A8%E5%A2%83%E4%BF%A1%E6%81%AF%E4%BC%A0%E8%BE%93%E5%90%8C%E6%84%8F%E5%87%BD.pdf";
      wx.showLoading(), wx.downloadFile({
        url: o,
        success: function(e) {
          wx.hideLoading(), wx.openDocument({
            filePath: e.tempFilePath,
            success: function() {},
            fail: function() {
              this.failToH5(o)
            }
          })
        },
        fail: function() {
          wx.hideLoading()
        }
      })
    },
    failToH5: function(o) {
      var e = "/page/mergeTrain/webapp/h5webview/h5webview?needwrap=0&src=" + encodeURIComponent(o);
      wx.navigateTo({
        url: e
      })
    }
  }
});