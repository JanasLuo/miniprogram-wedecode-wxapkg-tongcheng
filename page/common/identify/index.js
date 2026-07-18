require("../../../@babel/runtime/helpers/Arrayincludes"), Component({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    back: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    userInfo: "",
    flash: "auto",
    flag: !1,
    scale: 1,
    canvasWidth: 240,
    canvasHeight: 375
  },
  methods: {
    getScanData: function(e, a) {
      console.log("526身份组件识别data: ", e, a), wx.hideLoading(), this.handleShow(!1), this.triggerEvent("success", {
        image: {
          bast64: e,
          tempPath: a
        }
      }), this.setData({
        flag: !1
      })
    },
    takePhone: function() {
      var e = this;
      if (!this.data.flag) {
        var a = wx.createCameraContext();
        this.setData({
          flag: !0
        }), wx.showLoading({
          title: "识别中..."
        }), a.takePhoto({
          quality: "high",
          success: function(a) {
            try {
              var t = a.tempImagePath,
                o = wx.getFileSystemManager();
              e.getFileSize(t, "压缩前"), wx.compressImage({
                src: t,
                quality: 70,
                success: function(a) {
                  e.getFileSize(a.tempFilePath, "压缩后");
                  var t = o.readFileSync(a.tempFilePath, "base64");
                  e.getScanData(t, a.tempFilePath)
                },
                fail: function(a) {
                  console.log("compress err", a);
                  var n = o.readFileSync(t, "base64");
                  e.getScanData(n, t)
                }
              })
            } catch (a) {
              console.log("take photo err: ", a), e.handleError(a)
            }
          },
          fail: function(a) {
            console.log("take photo fail: ", a), e.handleError(a)
          }
        })
      }
    },
    chooseImage: function() {
      var e = this;
      this.data.flag || (console.log("从相册选择************************526"), wx.chooseImage({
        count: 1,
        sizeType: ["original", "compressed"],
        sourceType: ["album", "camera"],
        success: function(a) {
          if (console.log("从相册选择：", a), a.tempFilePaths.length) {
            e.setData({
              flag: !0
            }), wx.showLoading({
              title: "识别中..."
            });
            try {
              var t = a.tempFilePaths[0],
                o = wx.getFileSystemManager().readFileSync(t, "base64"),
                n = t;
              return console.log("相册选择照片路径", n), wx.hideLoading(), e.handleShow(!1), void e.triggerEvent("success", {
                image: {
                  bast64: o,
                  tempPath: n,
                  flag: !1
                }
              })
            } catch (a) {
              console.log("choose image err: ", a), e.handleError(a)
            }
          }
        },
        fail: function(a) {
          console.log("choose image fail: ", a), e.handleError(a)
        }
      }))
    },
    changeFlash: function() {
      if (!this.data.flag) {
        var e = this.data.flash;
        this.setData({
          flash: ["auto", "off"].includes(e) ? "torch" : "off"
        })
      }
    },
    cropImage: function(e, a, t) {
      var o = this,
        n = t.width,
        s = t.height,
        i = t.left,
        l = t.top;
      return console.log("裁剪尺寸: ", n, s, i, l), new Promise((function(t, c) {
        try {
          var r = o,
            h = wx.getFileSystemManager(),
            g = wx.createCanvasContext(e, r);
          g.drawImage(a, i, l, n, s, 0, 0, n, s), g.draw(!1, (function() {
            wx.canvasToTempFilePath({
              canvasId: e,
              fileType: "png",
              success: function(e) {
                var a = h.readFileSync(e.tempFilePath, "base64");
                t({
                  base64: a,
                  tempPath: e.tempFilePath
                })
              },
              fail: function(e) {
                console.log(e), c(e)
              }
            }, r)
          }))
        } catch (e) {
          console.log("cropImage error: ", e), c(e)
        }
      }))
    },
    getFileSize: function(e, a) {
      wx.getFileInfo({
        filePath: e,
        success: function(e) {
          console.log(a + " " + e.size)
        }
      })
    },
    handleBack: function() {
      this.handleShow(!1)
    },
    handleShow: function(e) {
      this.setData({
        show: e,
        flag: !1
      })
    },
    handleError: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
        a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      wx.hideLoading(), console.log("handle error"), wx.showToast({
        icon: "none",
        title: a || "识别失败，请重试"
      }), this.setData({
        flag: !1
      }), e && this.triggerEvent("error", e)
    },
    handleCameraDone: function() {
      console.log("相机吊起成功**************"), this.setData({
        showCameraArea: !0
      })
    },
    handleCameraError: function() {
      console.log("相机吊起失败**************"), this.setData({
        show: !1
      }), wx.showModal({
        title: "提示",
        showCancel: !1,
        confirmText: "授权",
        content: "请确认授权，否则无法进行身份证识别",
        success: function(e) {
          e.confirm && wx.openSetting()
        }
      })
    }
  },
  lifetimes: {
    attached: function() {
      var e = wx.getSystemInfoSync(),
        a = e.windowWidth / e.windowHeight;
      a < .65 && this.setData({
        scale: 1.05
      }), a < .54 && this.setData({
        scale: 1.2
      })
    }
  }
});