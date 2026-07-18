var a, e = require("../../../../util/request"),
  t = require("../../../../../../util/regenerator-runtime"),
  n = ((a = t) && a.__esModule, getApp()),
  o = require("../../../../util/iPage.js"),
  c = require("../scripts/api"),
  i = require("../scripts/utils.js");
o({
  data: {
    err: !1,
    noticeShow: !1,
    wkInfo: {
      pageUrl: "page/flightcommon/async/pages/passenger/idScan/idScan",
      projectId: "2",
      projectName: "国际机票",
      rootPageCode: "1",
      rootPageName: "book2",
      subPageCode: "1_104",
      subPageName: "组件-乘机人身份证识别",
      actionName: "",
      actionCode: "",
      extra: ""
    }
  },
  onLoad: function(a) {
    var e = a.traceId,
      t = this.data.wkInfo;
    e && Object.assign(t, {
      traceId: e
    }), this.setData({
      wkInfo: t
    })
  },
  onShow: function() {
    i.wuKongEvent(this.data.wkInfo, {
      actionName: "识别页面加载",
      actionCode: "1_104_1",
      extra: "身份证扫描识别页面加载"
    })
  },
  noticeClick: function() {
    this.setData({
      noticeShow: !1
    })
  },
  idCardAnalyze: function(a) {
    wx.showLoading({
      title: "识别中...",
      mask: !0
    });
    var t = this.data.wkInfo;
    (0, e.request)({
      url: c.idScanIdentify,
      data: {
        imgBase64: a
      },
      header: {
        "content-type": "application/json"
      },
      method: "POST",
      success: function(a) {
        wx.hideLoading();
        var e = a && a.data;
        if (e && 0 === e.ResultCode && e.IdCardInfo && e.IdCardInfo.CardNo) {
          if (Object.assign(e.IdCardInfo, {
              scanType: 1
            }), n.iflightGlobalData.idScannerCallback) {
            wx.showToast({
              title: "识别成功",
              duration: 3e3,
              mask: !0
            });
            var o = setTimeout((function() {
              n.iflightGlobalData.idScannerCallback(e.IdCardInfo), wx.navigateBack(), clearTimeout(o)
            }), 3e3)
          }
        } else i.wuKongEvent(t, {
          actionName: "识别失败提示加载",
          actionCode: "1_104_3",
          extra: "弹窗提示"
        }), wx.showModal({
          title: "识别失败",
          content: "建议保持证件边框对齐及网络通畅后重新扫描，或者手动输入证件信息",
          confirmText: "重新拍摄",
          cancelText: "手动输入",
          confirmColor: "#06C584",
          cancelColor: "#666",
          success: function(a) {
            i.wuKongEvent(t, {
              actionName: "识别失败提示点击",
              actionCode: "1_104_4",
              extra: "操作:" + (a.cancel ? "手动输入" : "重新拍摄")
            }), a.cancel && wx.navigateBack()
          }
        })
      },
      fail: function(a) {
        wx.hideLoading(), i.wuKongEvent(t, {
          actionName: "请求失败提示加载",
          actionCode: "1_104_3",
          extra: "弹窗提示"
        }), wx.showModal({
          title: "请求失败",
          content: "建议保持证件边框对齐及网络通畅后重新扫描，或者手动输入证件信息",
          confirmText: "重新拍摄",
          cancelText: "手动输入",
          confirmColor: "#06C584",
          cancelColor: "#666",
          success: function(a) {
            i.wuKongEvent(t, {
              actionName: "请求失败提示点击",
              actionCode: "1_104_4",
              extra: "操作:" + (a.cancel ? "手动输入" : "重新拍摄")
            }), a.cancel && wx.navigateBack()
          }
        })
      }
    })
  },
  takePhoto: function() {
    var a = this,
      e = wx.createCameraContext(),
      t = this.data.wkInfo;
    e.takePhoto({
      quality: "high",
      success: function(e) {
        if (e && e.tempImagePath) {
          var n = e.tempImagePath,
            o = wx.getFileSystemManager();
          wx.compressImage({
            src: n,
            quality: 80,
            success: function(e) {
              var t = o.readFileSync(e.tempFilePath, "base64");
              a.idCardAnalyze(t)
            },
            fail: function(e) {
              var t = o.readFileSync(n, "base64");
              a.idCardAnalyze(t)
            }
          })
        } else i.wuKongEvent(t, {
          actionName: "识别失败提示加载",
          actionCode: "1_104_3",
          extra: "弹窗提示^文件路径报错"
        }), wx.showModal({
          title: "识别失败",
          content: "建议保持证件边框对齐及网络通畅后重新扫描，或者手动输入证件信息",
          confirmText: "重新扫描",
          cancelText: "手动输入",
          confirmColor: "#06C584",
          cancelColor: "#666",
          success: function(a) {
            i.wuKongEvent(t, {
              actionName: "识别失败提示点击",
              actionCode: "1_104_4",
              extra: "操作:" + (a.confirm ? "重新扫描" : "手动输入") + "^文件路径报错"
            }), a.cancel && wx.navigateBack()
          }
        })
      },
      fail: function() {
        wx.showToast({
          title: "拍摄失败，请重试",
          duration: 3e3,
          mask: !0,
          icon: "error"
        })
      }
    }), i.wuKongEvent(t, {
      actionName: "点击拍照",
      actionCode: "1_104_2",
      extra: "操作:点击按钮"
    })
  },
  cameraError: function(a) {
    var e = this;
    this.setData({
      err: !0
    });
    var t = "请确认授权，否则无法进行身份证识别";
    wx.showModal({
      title: "温馨提示",
      cancelText: "取消",
      confirmText: "去授权",
      content: t,
      confirmColor: "#06C584",
      cancelColor: "#666",
      success: function(a) {
        a.confirm ? n.flightGlobalData.idScannerCallback({
          openSetting: !0
        }) : wx.navigateBack(), i.wuKongEvent(e.data.wkInfo, {
          actionName: "授权失败提示点击",
          actionCode: "1_104_4",
          extra: "弹窗内容:" + t + "^操作:" + (a.confirm ? "去授权" : "取消")
        })
      }
    })
  },
  cameraInitDone: function() {
    this.setData({
      err: !1,
      noticeShow: !0
    })
  },
  cameraStop: function(a) {
    console.error("cameraStop：", a)
  }
});