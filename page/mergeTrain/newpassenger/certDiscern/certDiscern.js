require("../../../../@babel/runtime/helpers/Arrayincludes");
var e, t = require("../../../mergeTraincommon/new/script/api.js"),
  a = require("../../../mergeTraincommon/new/script/reqService.js"),
  i = (e = a) && e.__esModule ? e : {
    default: e
  },
  o = require("../../../mergeTraincommon/script/tUtil"),
  s = {
    NOMARL: "0",
    KP_REFUND_CHANGE: "1",
    REGISTER: "2"
  };
Page({
  data: {
    hideCertTabs: !1,
    showCanvas: !1,
    hasAuthorize: !1,
    showExample: !0,
    flashlightFlag: !1,
    fromAlbum: !1,
    angleImg: "https://file.40017.cn/trainwechat/miniapp/certDiscern/angle1.png",
    certImg: "",
    cWidth: 0,
    cHeight: 0,
    isLogin: !1,
    certTypes: {
      idcard: "1",
      passport: "2"
    },
    certType: "1",
    certSize: "size-1",
    photoStyle: "ps-1",
    fromPage: 0,
    photoType: 1
  },
  onLoad: function(e) {
    if (console.log(e.backUrl), this.backUrl = e.backUrl || "", o.pageEvent(), wx.hideShareMenu(), this.setData({
        hideCertTabs: [s.KP_REFUND_CHANGE, s.REGISTER].includes(e.fromPage || s.NOMARL),
        isLogin: "1" == e.isLogin,
        fromPage: e.fromPage || 0
      }), 1 == e.fromPage) {
      this.OrderSerialId = e.OrderSerialId, this.PassengerSerialId = e.PassengerSerialId, this.photoType = e.photoType, this.passIndex = e.passIndex, this.source = e.source;
      var t = e.photoType || 1;
      this.setData({
        photoType: t,
        photoStyle: 1 == t ? "ps-1" : "ps-1-0"
      })
    }
    var a = "train.certDiscernExampleIsDisplayed";
    o.getStorage(a) ? this.setData({
      showExample: !1
    }) : o.setStorage(a, !0), 1 == e.crossCountryType && this.data.isLogin && this.toggleCerts("2")
  },
  exampleClosed: function() {
    this.setData({
      showExample: !1
    })
  },
  toggleFlashlight: function() {
    this.setData({
      flashlightFlag: !this.data.flashlightFlag
    })
  },
  takePhoto: function() {
    var e = this;
    this.data.hasAuthorize ? wx.createCameraContext().takePhoto({
      quality: "low",
      success: function(t) {
        setTimeout((function() {
          e.setData({
            fromAlbum: !1,
            certImg: t.tempImagePath
          })
        }), 100)
      }
    }) : this.checkAuthorize()
  },
  cancel: function() {
    this.setData({
      certImg: null
    })
  },
  submit: function() {
    var e = this;
    o.showLoading("识别中..."), this.setData({
      showCanvas: !0
    }, (function() {
      e.compressImage(e.data.certImg, (function(t) {
        return t ? void e.submitApi(t, (function(t) {
          if (o.hideLoading(), 1 == e.data.fromPage) {
            if (!t) {
              var a = e.options.creditNotSelfTip;
              return void o.showAlert(a || "请上传退票乘客本人的身份证照片", "知道了", null, (function() {
                setTimeout((function() {
                  e.cancel()
                }), 100)
              }), "")
            }
            if (e.options._userKey) {
              var i = {
                photoType: e.photoType,
                passIndex: e.passIndex,
                fileKey: t.fileKey
              };
              return e.options.source && "reimbursement" == e.options.source && (i.idCardNo = t.idCardNo || ""), o.postH5TempData({
                userKey: e.options._userKey,
                data: i
              }), void wx.navigateBack()
            }
            var s = getCurrentPages(),
              n = s[s.length - 2];
            return n.setH5Data && n.setH5Data({
              data: {
                photoType: e.photoType,
                passIndex: e.passIndex,
                fileKey: t.fileKey
              },
              backUrl: e.backUrl
            }), void wx.navigateBack()
          }
          if (t.success) {
            if ("1" == e.options.fromH5 && e.options._userKey) return o.postH5TempData({
              userKey: e.options._userKey,
              data: {
                cardType: e.data.certType,
                idNo: t.idNo,
                name: t.name
              }
            }), void wx.navigateBack();
            t.type = e.data.certType;
            var r = getCurrentPages(),
              c = r[r.length - 2];
            c && c.fillCertInfo && c.fillCertInfo(t), wx.navigateBack({
              delta: 1
            })
          } else o.showAlert("您可重试或手动输入信息", "再试一次", null, (function() {
            setTimeout((function() {
              e.cancel()
            }), 100)
          }), "证件识别失败")
        })) : void o.showToast("图片压缩失败")
      }))
    }))
  },
  compressImage: function(e, t) {
    var a = this;
    wx.getImageInfo({
      src: e,
      complete: function(e) {
        if (e) {
          var i = e.width,
            o = e.height;
          i > 1280 && (i = 960, o = Math.trunc(i * e.height / e.width)), a.setData({
            cWidth: i,
            cHeight: o
          }, (function() {
            var s = wx.createCanvasContext("canvas", a);
            s.clearRect(0, 0, i, o), s.drawImage(e.path, 0, 0, i, o), s.draw(!1, (function() {
              setTimeout((function() {
                wx.canvasToTempFilePath({
                  canvasId: "canvas",
                  destWidth: i,
                  destHeight: o,
                  fileType: "jpg",
                  quality: .9,
                  complete: function(e) {
                    s = null, a.setData({
                      showCanvas: !1
                    }, (function() {
                      t && t(e.tempFilePath || "")
                    }))
                  }
                }, a)
              }), 100)
            }))
          }))
        } else t && t()
      }
    })
  },
  submitApi: function(e, a) {
    var o = "",
      s = {};
    1 == this.data.fromPage ? (s = i.default.assignToken({
      orderNo: this.OrderSerialId,
      passengerId: this.PassengerSerialId,
      traceId: this.traceId || "",
      creditType: this.options.creditType || 1,
      type: 1 == this.data.photoType ? "idCardPositivePic" : "idCardNegativePic"
    }), o = "reimbursement" == this.source ? t.apiList.ancillaryUploadData : t.apiList.assistUploadData) : (s = {
      type: this.data.certType
    }, o = t.apiList.getIdCardRecognitions);
    var n = wx.uploadFile({
        url: o,
        filePath: e,
        name: "file",
        formData: s,
        complete: function(e) {
          clearTimeout(r);
          var t = e.data;
          if (t) {
            if ("string" == typeof t) try {
              t = JSON.parse(t)
            } catch (e) {
              console.error(e)
            }
            a && a(t.data)
          } else a && a(null)
        }
      }),
      r = setTimeout((function() {
        n.abort()
      }), 1e4)
  },
  openPhotoAlbum: function() {
    var e = this;
    o.pushEvent("PrivacyAuthorization"), wx.tcCommon.showPrivacyAuthorization().then((function(t) {
      t.agree ? (o.pushEvent("PrivacyAuthorization-Agree"), wx.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["album"],
        success: function(t) {
          var a = t.tempFiles;
          if (a && a.length) {
            var i = a[0];
            e.setData({
              fromAlbum: !0,
              certImg: i.path
            })
          }
        },
        fail: function(e) {
          console.log(e)
        }
      })) : o.pushEvent("PrivacyAuthorization-Disagree")
    }))
  },
  onReady: function() {},
  onShow: function() {
    this.checkAuthorize()
  },
  checkAuthorize: function() {
    var e = this;
    o.pushEvent("PrivacyAuthorization"), wx.tcCommon.showPrivacyAuthorization().then((function(t) {
      t.agree ? (o.pushEvent("PrivacyAuthorization-Agree"), wx.getSetting({
        complete: function(t) {
          t.authSetting && !t.authSetting["scope.camera"] ? wx.authorize({
            scope: "scope.camera",
            success: function() {
              e.setData({
                hasAuthorize: !0
              })
            },
            fail: function() {
              wx.showModal({
                title: "温馨提示",
                content: "相机授权失败，请重新授权",
                success: function(t) {
                  t.confirm && wx.openSetting({
                    success: function() {
                      wx.authorize({
                        scope: "scope.camera",
                        success: function() {
                          e.setData({
                            hasAuthorize: !0
                          })
                        }
                      })
                    }
                  })
                }
              })
            }
          }) : e.setData({
            hasAuthorize: !0
          })
        }
      })) : o.pushEvent("PrivacyAuthorization-Disagree")
    }))
  },
  onHide: function() {},
  onUnload: function() {},
  setPoints: function(e, t) {
    var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
    o.collectPoint({
      pagename: "新常旅编辑新增页面",
      label: "paizhaoshibie",
      category: "paizhaoshibie",
      eventId: e,
      action: t,
      value: a
    })
  },
  toggleCerts: function(e) {
    var t = "1";
    if ("string" == typeof e) t = e;
    else {
      if (1 == this.options.crossCountryType && this.data.isLogin) return;
      t = e.currentTarget.dataset.type || "1"
    }
    this.setData({
      certType: t,
      certSize: "size-" + t,
      photoStyle: "ps-" + t
    })
  }
});