var e = 1;
Page({
  data: {},
  onLoad: function(n) {
    e = 1, wx.downloadFile({
      url: decodeURIComponent(n.filePath),
      success: function(e) {
        var o = e.tempFilePath;
        wx.openDocument({
          filePath: o,
          fileType: n.fileType,
          success: function(e) {
            console.log("打开文档成功")
          },
          fail: function(e) {
            wx.showModal({
              title: "温馨提示",
              content: "文档打开失败",
              showCancel: !1,
              success: function(e) {
                wx.navigateBack()
              }
            })
          }
        })
      }
    })
  },
  onShow: function() {
    1 != e++ && wx.navigateBack()
  }
});