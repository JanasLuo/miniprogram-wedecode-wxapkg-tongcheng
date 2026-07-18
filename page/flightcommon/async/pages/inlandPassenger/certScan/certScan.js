function e(e) {
  return function() {
    var a = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(o, i) {
        try {
          var c = a[o](i),
            s = c.value
        } catch (e) {
          return void t(e)
        }
        return c.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var a, t = require("../../../../util/request.js"),
  n = require("../../../../../../util/regenerator-runtime.js"),
  o = (a = n) && a.__esModule ? a : {
    default: a
  },
  i = getApp(),
  c = require("../../../../util/iPage.js"),
  s = require("../scripts/api.js"),
  r = require("../scripts/utils.js");
c({
  data: {
    err: !1,
    noticeShow: !1,
    wkInfo: {
      pageUrl: "page/flightcommon/async/pages/inlandPassenger/certScan/certScan",
      projectId: "1",
      projectName: "国内机票",
      rootPageCode: "3",
      rootPageName: "book2",
      subPageCode: "",
      subPageName: "",
      traceId: "",
      actionName: "",
      actionCode: "",
      extra: ""
    },
    tempImagePath: "",
    loading: {
      show: !1,
      title: "",
      iconType: "",
      duration: 0
    },
    scanType: 1,
    isABAlbum: 0
  },
  onLoad: function(e) {
    var a = e.traceId,
      t = e.subPageName,
      n = e.subPageCode,
      o = e.scanType,
      i = e.isABAlbum,
      c = this.data.wkInfo;
    Object.assign(c, {
      subPageName: t,
      subPageCode: n,
      traceId: a
    }), this.setData({
      isABAlbum: Number(i) || 0,
      scanType: Number(o) || 0,
      wkInfo: c
    }), r.wuKongEvent(c, {
      actionName: "识别页面加载",
      actionCode: n + "_30",
      extra: "证件扫描识别页面加载"
    })
  },
  loadingShow: function(e) {
    var a = this;
    if (this.setData({
        loading: e
      }), e && e.duration > 0) var t = setTimeout((function() {
      a.loadingHide(), clearTimeout(t)
    }), e.duration)
  },
  loadingHide: function() {
    this.setData({
      "loading.show": !1
    })
  },
  noticeClick: function() {
    this.setData({
      noticeShow: !1
    })
  },
  albumClick: function() {
    var e = this,
      a = this.data || {},
      t = a.wkInfo,
      n = a.scanType;
    wx.tcCommon.showPrivacyAuthorization().then((function(a) {
      a.agree && (e.setData({
        tempImagePath: ""
      }), wx.chooseImage({
        count: 1,
        sizeType: ["original", "compressed"],
        sourceType: ["album"],
        success: function(a) {
          if (a && a.tempFilePaths && a.tempFilePaths.length > 0) {
            var t = wx.getFileSystemManager(),
              n = a.tempFilePaths;
            e.setData({
              tempImagePath: n[0]
            });
            var o = t.readFileSync(n[0], "base64");
            e.imageAnalyze(o, "album")
          }
        },
        fail: function(e) {
          console.log(e)
        }
      }))
    })), t && r.wuKongEvent(t, {
      actionName: "点击上传图片自动识别",
      actionCode: t.subPageCode + "_32",
      extra: "状态:[点击]^选择tab类型:[" + (1 == n ? "身份证" : "护照") + "]"
    })
  },
  switchScanType: function(e) {
    var a = e.currentTarget.dataset.type,
      t = (this.data || {}).wkInfo;
    this.setData({
      scanType: Number(a)
    }), t && r.wuKongEvent(t, {
      actionName: "点击切换tab",
      actionCode: t.subPageCode + "_31",
      extra: "状态:[点击]^选择tab类型:[" + (1 == Number(a) ? "身份证" : "护照") + "]"
    })
  },
  imageAnalyze: function(e, a) {
    var n = this,
      o = (this.data || {}).scanType;
    this.loadingShow({
      show: !0,
      title: "正在读取信息"
    });
    var i = s.idScanIdentify,
      c = {};
    2 == o ? (i = s.passportScanIdentify, Object.assign(c, {
      data: e
    })) : 1 == o && Object.assign(c, {
      imgBase64: e
    }), (0, t.request)({
      url: i,
      data: c,
      header: {
        "content-type": "application/json"
      },
      method: "POST",
      success: function(e) {
        n.loadingHide(), 1 == o ? n.handleIdScanResult({
          result: e,
          state: "success",
          imageType: a
        }) : 2 == o && n.handlePassportScanResult({
          result: e,
          state: "success",
          imageType: a
        })
      },
      fail: function(e) {
        n.loadingHide(), 1 == o ? n.handleIdScanResult({
          result: e,
          state: "fail",
          imageType: a
        }) : 2 == o && n.handlePassportScanResult({
          result: e,
          state: "fail",
          imageType: a
        })
      }
    })
  },
  handleIdScanResult: function(e) {
    var a = e.result,
      t = e.state;
    if (e.imageType, "success" == t) {
      var n = a && a.data;
      if (n && 0 === n.ResultCode && n.IdCardInfo && n.IdCardInfo.CardNo) {
        if (i.flightGlobalData.scannerCallback) {
          wx.showToast({
            title: "识别成功",
            duration: 3e3,
            mask: !0
          }), Object.assign(n.IdCardInfo, {
            scanType: 1
          });
          var o = setTimeout((function() {
            i.flightGlobalData.scannerCallback(n.IdCardInfo), wx.navigateBack(), clearTimeout(o)
          }), 3e3)
        }
      } else wx.showModal({
        title: "识别失败",
        content: "建议保持证件边框对齐及网络通畅后重新扫描，或者手动输入证件信息",
        confirmText: "重新拍摄",
        cancelText: "手动输入",
        confirmColor: "#06C584",
        cancelColor: "#666",
        success: function(e) {
          e.cancel && wx.navigateBack()
        }
      })
    } else wx.showModal({
      title: "请求失败",
      content: "建议保持证件边框对齐及网络通畅后重新扫描，或者手动输入证件信息",
      confirmText: "重新拍摄",
      cancelText: "手动输入",
      confirmColor: "#06C584",
      cancelColor: "#666",
      success: function(e) {
        e.cancel && wx.navigateBack()
      }
    })
  },
  handlePassportScanResult: function(e) {
    var a = e.result,
      t = e.state,
      n = e.imageType;
    if ("success" == t) {
      var o = function() {
          var e = "请将证件边缘与边框对齐，并确保图片清晰无变形无倾斜",
            t = "重新扫描",
            o = "手动输入";
          a && a.data && 500 == a.data.code && (e = "建议保持网络畅通后重新扫描，或手动输入证件信息"), "album" == n && (t = "重选图片", o = "取消", e = "识别异常，请确保网络通畅"), wx.showModal({
            title: "识别失败",
            content: e,
            confirmText: t,
            cancelText: o,
            confirmColor: "#06C584",
            cancelColor: "#666",
            success: function(e) {
              e.cancel ? wx.navigateBack() : e.confirm
            }
          })
        },
        c = a && a.data && 200 == a.data.code && a.data.data && JSON.parse(a.data.data);
      if (c && c.PassportNo) {
        if (i.flightGlobalData.scannerCallback) {
          if (c.BirthDate) {
            var s = new Date(c.BirthDate.substring(0, 4) + "/" + c.BirthDate.substring(4, 6) + "/" + c.BirthDate.substring(6, 8));
            wx.tcDate(s).isValid() ? c.BirthDate = wx.tcDate(s).format("YYYY-MM-DD") : c.BirthDate = ""
          }
          if (c.ExpiryDate) {
            var r = new Date(c.ExpiryDate.substring(0, 4) + "/" + c.ExpiryDate.substring(4, 6) + "/" + c.ExpiryDate.substring(6, 8));
            wx.tcDate(r).isValid() ? c.ExpiryDate = wx.tcDate(r).format("YYYY-MM-DD") : c.ExpiryDate = ""
          }
          if (c.PassportNo = c.PassportNo.toUpperCase(), c.Sex = {
              M: 1,
              F: 0
            } [c.Sex], c.Name && (c.Name = c.Name.replace(/\s+/g, "")), c.FamilyName && (c.FamilyName = c.FamilyName.replace(/\s+/g, "").toUpperCase()), c.FirstName && (c.FirstName = c.FirstName.trim().toUpperCase()), !(c.BirthDate && c.ExpiryDate && c.PassportNo && [0, 1].includes(c.Sex) && c.FamilyName && c.FirstName)) return void o();
          this.loadingShow({
            show: !0,
            title: "识别成功",
            iconType: "success",
            duration: 3e3
          }), Object.assign(c, {
            scanType: 2
          });
          var l = setTimeout((function() {
            i.flightGlobalData.scannerCallback(c), wx.navigateBack(), clearTimeout(l)
          }), 3e3)
        }
      } else o()
    } else {
      var u = "请将证件边缘与边框对齐，并确保图片清晰无变形无倾斜",
        m = "重新扫描",
        f = "手动输入";
      "album" == n && (m = "重选图片", f = "取消", u = "识别异常，请确保网络通畅"), wx.showModal({
        title: "请求失败",
        content: u,
        confirmText: m,
        cancelText: f,
        confirmColor: "#06C584",
        cancelColor: "#666",
        success: function(e) {
          e.cancel ? wx.navigateBack() : e.confirm
        }
      })
    }
  },
  takePhoto: function() {
    var a = this;
    wx.createCameraContext().takePhoto({
      quality: "high",
      success: function(t) {
        if (t && t.tempImagePath) {
          var n = wx.getFileSystemManager(),
            i = t.tempImagePath;
          a.setData({
            tempImagePath: i
          }), wx.compressImage({
            src: i,
            quality: 80,
            success: function() {
              var t = e(o.default.mark((function e(t) {
                var i;
                return o.default.wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      i = n.readFileSync(t.tempFilePath, "base64"), a.imageAnalyze(i);
                    case 2:
                    case "end":
                      return e.stop()
                  }
                }), e, a)
              })));
              return function(e) {
                return t.apply(this, arguments)
              }
            }(),
            fail: function() {
              var t = e(o.default.mark((function e(t) {
                var c;
                return o.default.wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      c = n.readFileSync(i, "base64"), a.imageAnalyze(c);
                    case 2:
                    case "end":
                      return e.stop()
                  }
                }), e, a)
              })));
              return function(e) {
                return t.apply(this, arguments)
              }
            }()
          })
        } else {
          wx.showModal({
            title: "识别失败",
            content: "请将证件边缘与边框对齐，并确保图片清晰无变形无倾斜",
            confirmText: "重新扫描",
            cancelText: "手动输入",
            confirmColor: "#06C584",
            cancelColor: "#666",
            success: function(e) {
              e.cancel ? wx.navigateBack() : e.confirm
            }
          })
        }
      },
      fail: function() {
        a.loadingShow({
          show: !0,
          title: "拍摄失败，请重试",
          iconType: "error",
          duration: 3e3
        })
      }
    })
  },
  cameraError: function(e) {
    var a = (this.data || {}).scanType;
    this.setData({
      err: !0
    });
    var t = "请确认授权，否则无法进行" + (1 == a ? "身份证" : "护照") + "识别";
    wx.showModal({
      title: "温馨提示",
      content: t,
      confirmText: "去授权",
      cancelText: "取消",
      confirmColor: "#06C584",
      cancelColor: "#666",
      success: function(e) {
        e.cancel ? wx.navigateBack() : e.confirm && i.flightGlobalData.scannerCallback({
          openSetting: !0
        })
      }
    })
  },
  cameraInitDone: function() {
    wx.createCameraContext().setZoom({
      zoom: .5,
      success: function(e) {
        console.log("zoom 成功"), console.log(e)
      },
      fail: function(e) {
        console.log("zoom 失败"), console.log(e)
      },
      complete: function(e) {
        console.log(e)
      }
    });
    var e = !1,
      a = wx.tcfw.getStorageSync("_flight_passenger_scan_notice"),
      t = wx.tcDate(a);
    if (a && t) {
      var n = t.year(),
        o = t.month() + 1,
        i = t.date(),
        c = wx.tcDate();
      (n != c.year() || o != c.month() + 1 || i != c.date()) && (wx.tcfw.setStorageSync("_flight_passenger_scan_notice", (new Date).toDateString()), e = !0)
    } else wx.tcfw.setStorageSync("_flight_passenger_scan_notice", (new Date).toDateString()), e = !0;
    this.setData({
      err: !1,
      noticeShow: e
    })
  },
  cameraStop: function(e) {}
});