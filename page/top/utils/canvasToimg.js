Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = {
  getPhotosAlbum: function t(e) {
    function n() {
      wx.showModal({
        title: "是否要打开设置页面",
        content: "需要您同意保存图片，请到小程序的设置中打开授权",
        cancelText: "取消",
        confirmText: "确定",
        success: function(n) {
          n.confirm ? wx.openSetting({
            success: function(n) {
              n.authSetting && n.authSetting["scope.writePhotosAlbum"] ? t(e) : i()
            }
          }) : i()
        },
        fail: function(t) {
          i()
        }
      })
    }

    function o(t) {
      e && e.success && e.success(t)
    }

    function i() {
      e && e.fail && e.fail()
    }
    wx.getSetting ? wx.getSetting({
      success: function(t) {
        t.authSetting["scope.writePhotosAlbum"] || null == t.authSetting["scope.writePhotosAlbum"] ? o(t) : n()
      },
      fail: function(t) {
        e && e.fail && e.fail()
      }
    }) : i()
  },
  saveImageToPhotos: function(t) {
    return new Promise((function(e, n) {
      return "" != t && t ? void wx.saveImageToPhotosAlbum({
        filePath: t,
        success: function(t) {
          e(!0)
        },
        fail: function(t) {
          e(!1)
        }
      }) : void e(!1)
    }))
  },
  getImageInfo: function(t) {
    return new Promise((function(e, n) {
      if ("" != t && t) {
        var o = function() {
          wx.downloadFile({
            url: t,
            success: function(t) {
              200 === t.statusCode && e(t.tempFilePath)
            },
            fail: function(t) {
              e("")
            }
          })
        };
        wx.getImageInfo({
          src: t,
          success: function(t) {
            e(t.path)
          },
          fail: function(t) {
            o()
          }
        })
      } else e("")
    }))
  }
};