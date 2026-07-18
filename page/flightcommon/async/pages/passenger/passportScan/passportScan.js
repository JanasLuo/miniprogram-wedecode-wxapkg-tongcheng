require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e, t = require("../../../../util/request"),
  a = require("../../../../../../util/regenerator-runtime.js"),
  o = ((e = a) && e.__esModule, getApp()),
  i = require("../../../../util/iPage.js"),
  n = require("../scripts/api.js"),
  c = require("../scripts/utils.js");
i({
  data: {
    err: !1,
    noticeShow: !1,
    wkInfo: {
      pageUrl: "page/flightcommon/async/pages/passenger/passportScan/passportScan",
      projectId: "2",
      projectName: "国际机票",
      rootPageCode: "",
      rootPageName: "book2",
      subPageCode: "1_103",
      subPageName: "",
      traceId: "",
      actionName: "",
      actionCode: "",
      extra: ""
    },
    striation1: "<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
    striation2: "<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
    source: {},
    type: "add",
    actionFrom: "",
    tempImagePath: "",
    dialog: {
      show: !1,
      title: "温馨提示",
      content: "",
      confirmText: "",
      cancelText: "",
      iconType: "close",
      confirm: function() {},
      cancel: function() {},
      complete: function() {}
    },
    loading: {
      show: !1,
      title: "",
      iconType: "",
      duration: 0
    },
    transitionStyle: "",
    passportScanInfo: null
  },
  onLoad: function(e) {
    var t = e.type,
      a = e.actionFrom,
      i = void 0 === a ? "" : a,
      n = this.data.wkInfo,
      c = wx.tcUtil.get(o.iflightGlobalData, "new_passConfig", {});
    c && Object.assign(n, {
      rootPageCode: c.travelType + "3",
      subPageName: {
        OW: "单程",
        RT: "往返",
        MULTI: "多程",
        OJMULTI: "缺程",
        ISUNION: "联程"
      } [c.travelType] + "Book2_组件_乘机人护照识别页",
      traceId: c.traceId
    }), this.setData({
      type: t,
      actionFrom: i,
      wkInfo: n,
      source: c
    })
  },
  loadingShow: function(e) {
    var t = this;
    if (this.setData({
        loading: e
      }), e && e.duration > 0) var a = setTimeout((function() {
      t.loadingHide(), clearTimeout(a)
    }), e.duration)
  },
  loadingHide: function() {
    this.setData({
      "loading.show": !1
    })
  },
  dialogShow: function(e) {
    var t = this;
    Object.assign(e, {
      complete: function() {
        t.dialogClose()
      }
    }), this.setData({
      dialog: e
    }), wx.nextTick((function() {
      t.setData({
        transitionStyle: "transform: rotate(90deg);"
      })
    }))
  },
  dialogClose: function() {
    var e = this;
    this.setData({
      "dialog.show": !1
    });
    var t = setTimeout((function() {
      e.setData({
        transitionStyle: ""
      }), clearTimeout(t)
    }), 100)
  },
  dialogCallback: function(e) {
    var t = e.currentTarget.dataset.action,
      a = this.data.dialog;
    switch (t) {
      case "confirm":
        a.confirm && a.confirm();
        break;
      case "cancel":
        a.cancel && a.cancel()
    }
    a.complete && a.complete()
  },
  albumClick: function() {
    var e = this,
      t = this.data || {},
      a = t.wkInfo,
      o = t.source;
    wx.tcCommon.showPrivacyAuthorization().then((function(t) {
      t.agree && (e.setData({
        tempImagePath: ""
      }), wx.chooseImage({
        count: 1,
        sizeType: ["original", "compressed"],
        sourceType: ["album"],
        success: function(t) {
          var a = t.tempFilePaths;
          if (a && a.length) {
            var o = a[0];
            e.getFileSize(o, "压缩前");
            var i = wx.getFileSystemManager().readFileSync(o, "base64");
            e.imageAnalyze(i, "album")
          }
        },
        fail: function(e) {
          console.log(e)
        }
      }))
    })), a && o && c.wuKongEvent(a, {
      actionName: "相册入口点击",
      actionCode: a.subPageCode + "_2",
      extra: "traceid:[" + o.traceId + "]"
    })
  },
  noticeClick: function() {
    this.setData({
      noticeShow: !1
    })
  },
  imageAnalyze: function(e, a) {
    var i = this,
      s = this.data || {},
      r = s.wkInfo,
      l = s.source;
    this.loadingShow({
      show: !0,
      title: "识别中"
    }), (0, t.request)({
      url: n.passportScanIdentify,
      data: {
        data: e
      },
      header: {
        "content-type": "application/json"
      },
      method: "POST",
      success: function(e) {
        i.loadingHide();
        var t = function() {
            var t = "识别失败",
              o = "识别异常，请确保边框对齐及网络通畅",
              s = "重新扫描",
              u = "";
            e && e.data && 500 == e.data.code && (o = "抱歉网络开小差了，请稍后重试"), "album" == a && (s = "重选图片", u = "取消", o = "识别异常，请确保网络通畅"), i.dialogShow({
              show: !0,
              title: t,
              content: o,
              confirmText: s,
              cancelText: u,
              iconType: "close",
              confirm: function() {
                r && l && c.wuKongEvent(r, {
                  actionName: "错误提示点击",
                  actionCode: r.subPageCode + "_4",
                  extra: "traceid:[" + l.traceId + "]^RequestId:[" + (n && n.RequestId) + "]^点击:[" + s + "]^提示内容:[" + o + "]^提示标题:[" + t + "]"
                })
              },
              cancel: function() {
                wx.navigateBack(), r && l && c.wuKongEvent(r, {
                  actionName: "错误提示点击",
                  actionCode: r.subPageCode + "_4",
                  extra: "traceid:[" + l.traceId + "]^RequestId:[" + (n && n.RequestId) + "]^点击:[" + u + "]^提示内容:[" + o + "]^提示标题:[" + t + "]"
                })
              }
            })
          },
          n = e && e.data && 200 == e.data.code && e.data.data && JSON.parse(e.data.data);
        if (n && n.PassportNo) {
          if (o.iflightGlobalData.passportScannerCallback) {
            if (n.BirthDate) {
              var s = new Date(n.BirthDate.substring(0, 4) + "/" + n.BirthDate.substring(4, 6) + "/" + n.BirthDate.substring(6, 8));
              wx.tcDate(s).isValid() ? n.BirthDate = wx.tcDate(s).format("YYYY-MM-DD") : n.BirthDate = ""
            }
            if (n.ExpiryDate) {
              var u = new Date(n.ExpiryDate.substring(0, 4) + "/" + n.ExpiryDate.substring(4, 6) + "/" + n.ExpiryDate.substring(6, 8));
              wx.tcDate(u).isValid() ? n.ExpiryDate = wx.tcDate(u).format("YYYY-MM-DD") : n.ExpiryDate = ""
            }
            if (n.PassportNo = n.PassportNo.toUpperCase(), n.Sex = {
                M: 1,
                F: 0
              } [n.Sex], n.Name && (n.Name = n.Name.replace(/\s+/g, "")), n.FamilyName && (n.FamilyName = n.FamilyName.replace(/\s+/g, "").toUpperCase()), n.FirstName && (n.FirstName = n.FirstName.trim().toUpperCase()), !(n.BirthDate && n.ExpiryDate && n.PassportNo && [0, 1].includes(n.Sex) && n.Name && n.FamilyName && n.FirstName)) return void t();
            Object.assign(n, {
              scanType: 2
            }), i.loadingShow({
              show: !0,
              title: "识别成功",
              iconType: "success",
              duration: 3e3
            });
            var d = setTimeout((function() {
              o.iflightGlobalData.passportScannerCallback(n), wx.navigateBack(), clearTimeout(d)
            }), 3e3)
          }
        } else t();
        i.setData({
          passportScanInfo: n
        })
      },
      fail: function(e) {
        i.loadingHide();
        var t = "识别异常，请确保边框对齐及网络通畅",
          o = "重新扫描",
          n = "";
        "album" == a && (o = "重选图片", n = "取消", t = "识别异常，请确保网络通畅"), i.dialogShow({
          show: !0,
          title: "请求失败",
          content: t,
          confirmText: o,
          cancelText: n,
          iconType: "close",
          confirm: function() {
            r && l && c.wuKongEvent(r, {
              actionName: "错误提示点击",
              actionCode: r.subPageCode + "_4",
              extra: "traceid:[" + l.traceId + "]^RequestId:[无]^点击:[" + n + "]^提示内容:[" + t + "]"
            })
          },
          cancel: function() {
            wx.navigateBack(), r && l && c.wuKongEvent(r, {
              actionName: "错误提示点击",
              actionCode: r.subPageCode + "_4",
              extra: "traceid:[" + l.traceId + "]^RequestId:[无]^点击:[" + n + "]^提示内容:[" + t + "]"
            })
          }
        })
      }
    })
  },
  takePhoto: function() {
    var e = this,
      t = wx.createCameraContext(),
      a = this.data || {},
      o = a.wkInfo,
      i = a.source,
      n = a.passportScanInfo;
    t.takePhoto({
      quality: "high",
      success: function(t) {
        if (t && t.tempImagePath) {
          var a = t.tempImagePath;
          e.setData({
            tempImagePath: a
          })
        } else {
          var s = "识别失败",
            r = "证件识别失败，请尝试手动输入。";
          e.dialogShow({
            show: !0,
            title: s,
            content: r,
            confirmText: "手动输入",
            cancelText: "",
            iconType: "close",
            confirm: function() {
              wx.navigateBack(), o && i && c.wuKongEvent(o, {
                actionName: "错误提示点击",
                actionCode: o.subPageCode + "_4",
                extra: "traceid:[" + i.traceId + "]^RequestId:[" + (n && n.RequestId) + "]^点击:[手动输入]^提示内容:[" + r + "]^提示标题:[" + s + "]"
              })
            }
          })
        }
      },
      fail: function() {
        e.loadingShow({
          show: !0,
          title: "拍摄失败，请重试",
          iconType: "error",
          duration: 3e3
        })
      }
    }), o && i && c.wuKongEvent(o, {
      actionName: "拍照点击",
      actionCode: o.subPageCode + "_1",
      extra: "traceid:[" + i.traceId + "]"
    })
  },
  retakePhoto: function() {
    this.setData({
      tempImagePath: ""
    })
  },
  confirmPhoto: function() {
    var e = this.data.tempImagePath,
      t = wx.getFileSystemManager();
    this.getFileSize(e, "压缩前");
    var a = t.readFileSync(e, "base64");
    this.imageAnalyze(a, "shot"), this.setData({
      tempImagePath: ""
    })
  },
  getFileSize: function(e, t) {
    return new Promise((function(a) {
      wx.getFileInfo({
        filePath: e,
        success: function(e) {
          a(e && e.size), console.log(t + " " + e.size / 1024 / 1024 + "MB")
        }
      })
    }))
  },
  cameraError: function(e) {
    var t = this.data || {},
      a = t.wkInfo,
      i = t.source,
      n = t.passportScanInfo;
    this.setData({
      err: !0
    });
    var s = "温馨提示",
      r = "请确认授权，否则无法进行护照识别";
    this.dialogShow({
      show: !0,
      title: s,
      content: r,
      confirmText: "去授权",
      cancelText: "取消",
      iconType: "close",
      confirm: function() {
        o.iflightGlobalData.passportScannerCallback({
          openSetting: !0
        }), a && i && c.wuKongEvent(a, {
          actionName: "错误提示点击",
          actionCode: a.subPageCode + "_4",
          extra: "traceid:[" + i.traceId + "]^RequestId:[" + (n && n.RequestId) + "]^点击:[去授权]^提示内容:[" + r + "]^提示标题:[" + s + "]"
        })
      },
      cancel: function() {
        wx.navigateBack(), a && i && c.wuKongEvent(a, {
          actionName: "错误提示点击",
          actionCode: a.subPageCode + "_4",
          extra: "traceid:[" + i.traceId + "]^RequestId:[" + (n && n.RequestId) + "]^点击:[取消]^提示内容:[" + r + "]^提示标题:[" + s + "]"
        })
      }
    })
  },
  cameraInitDone: function() {
    wx.createCameraContext().setZoom({
      zoom: .5,
      success: function(e) {
        console.log("zoom 成功"), console.log(e), console.log("zoom 成功")
      },
      fail: function(e) {
        console.log("zoom 失败"), console.log(e), console.log("zoom 失败")
      },
      complete: function(e) {
        console.log(e)
      }
    });
    var e = !1,
      t = wx.tcfw.getStorageSync("_iflight_passenger_scan_notice"),
      a = wx.tcDate(t);
    if (t && a) {
      var o = a.year(),
        i = a.month() + 1,
        n = a.date(),
        c = wx.tcDate();
      (o != c.year() || i != c.month() + 1 || n != c.date()) && (wx.tcfw.setStorageSync("_iflight_passenger_scan_notice", (new Date).toDateString()), e = !0)
    } else wx.tcfw.setStorageSync("_iflight_passenger_scan_notice", (new Date).toDateString()), e = !0;
    this.setData({
      err: !1,
      noticeShow: e
    })
  },
  cameraStop: function(e) {}
});