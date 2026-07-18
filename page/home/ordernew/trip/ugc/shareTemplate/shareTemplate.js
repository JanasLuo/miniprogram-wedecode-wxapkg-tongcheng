var t = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  a = t(require("../../../../../../util/util")),
  n = t(require("../../../../../../util/userInfo")),
  i = t(require("../../util/tripApi.js")),
  o = require("../../../../../../util/common"),
  s = getApp(),
  r = 0,
  c = -1,
  d = -1,
  h = {};
Page({
  data: {
    originType: "",
    showLocation: !1,
    hiddenLoading: !0,
    changeImgLoading: !1,
    showShadow: !1,
    openId: "",
    noteId: "",
    shareUrl: "",
    shareMomentInfo: {},
    coverInfoList: [],
    coverImg: "",
    coverTitle: "",
    coverSubTitle: "",
    coverTemplateId: "",
    imgUrl: "",
    errData: !1,
    errNet: !1,
    iphoneX: "",
    shareImgUrl: "",
    backgroundUrl: "",
    downLoadImgUrl: "",
    refid: "",
    showJuantu: !1,
    content: {
      cityName: "",
      isJuantu: !0,
      juanTuEvent: "",
      project: "",
      juantuNoresult: !1,
      subtitles: [{
        icon: "https://file.40017.cn/creative/aiMacos/image/rollSoil/icon_assistant_01.png?v=1",
        text: "当地人免费为你服务"
      }, {
        icon: "https://file.40017.cn/creative/aiMacos/image/rollSoil/icon_assistant_02.png?v=1",
        text: "交通/美食/玩转当地"
      }],
      items: [{
        icon: "https://file.40017.cn/creative/img/icon_Schedule%20customization02.png",
        title: "日程定制",
        subtitle: "专业一对一"
      }, {
        icon: "https://file.40017.cn/creative/img/icon_Play%20recommendation02.png",
        title: "玩法推荐",
        subtitle: "本地人教你怎么玩"
      }, {
        icon: "https://file.40017.cn/creative/img/icon_Gourmet%20Recommendation02.png",
        title: "美食指南",
        subtitle: "寻味老饕最爱"
      }, {
        icon: "https://file.40017.cn/creative/img/icon_Asking%20for%20directions02.png",
        title: "问路咨询",
        subtitle: "路痴出行不绕路"
      }],
      gacheItem: [{
        icon: "https://file.40017.cn/creative/img/iconN_1.png"
      }, {
        icon: "https://file.40017.cn/creative/img/iconN_2.png"
      }, {
        icon: "https://file.40017.cn/creative/img/iconN_3.png"
      }, {
        icon: "https://file.40017.cn/creative/img/iconN_4.png"
      }]
    }
  },
  pageDataConfig: function(t) {
    var e = this,
      a = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
      n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      i = this;
    this.setData({
      showJuantu: !0,
      "content.juantuNoresult": n,
      "content.isJuantu": a,
      "content.cityName": t.cityName,
      "content.project": t.project || "",
      "content.date": t.date || "",
      "content.serialId": t.serialId || "",
      "content.juanTuEvent": "".concat(t.cityName || "", "▁").concat(t.project || "", "▁").concat(t.date || "", "▁").concat(t.refid || "", "_").concat(a ? "0" : "1")
    }, (function() {
      !n && i._subEventHandle("曝光", "^曝光▁".concat(e.data.content.juanTuEvent, "^"), "卷土专项", "wx中转页")
    })), wx.hideShareMenu(), !n && this._subEventHandle("卷土中转页UGC", "^卷土中转页UGC^".concat(t.cityName, "^"))
  },
  juanTuEntry: function(t) {
    var e = this;
    return t.from ? (this.getJuantuOrGache(t, (function(a) {
      e.pageDataConfig(t, 0 == a, !1)
    }), (function() {
      e.pageDataConfig(t, !1, !0)
    })), !0) : !!t.cityName && (this.pageDataConfig(t), !0)
  },
  hideShadow: function() {
    this.setData({
      showShadow: !1
    })
  },
  shareMoments: function(t) {
    this._subEventHandle("图片分享", "^分享到朋友圈^"), wx.showLoading({
      title: "图片生成中",
      mask: !0
    }), d == r ? this.saveImgToPhotosAlbumTap(this.data.imgUrl) : (d = r, this.createshareimg())
  },
  loadImg: function() {
    this.setData({
      changeImgLoading: !1
    })
  },
  saveImgToPhotosAlbumTap: function(t) {
    var e = this;
    this.setData({
      downLoadImgUrl: t
    }), wx.downloadFile({
      url: t,
      success: function(t) {
        wx.saveImageToPhotosAlbum({
          filePath: t.tempFilePath,
          success: function(t) {
            wx.hideLoading(), e.setData({
              hiddenLoading: !1,
              errData: !1,
              errNet: !1
            }), e.data.originType || wx.showToast({
              title: "图片已保存到系统相册，快去分享吧~",
              icon: "none",
              duration: 2e3
            })
          },
          fail: function(t) {
            wx.hideLoading(), t.errMsg.indexOf("auth") >= 0 ? wx.showModal({
              title: "提示",
              confirmText: "去设置",
              content: "您选择“拒绝”我们访问您的相册，部分功能将无法正常使用，请在设置中打开授权",
              success: function(t) {
                t.confirm ? wx.openSetting({
                  success: function(t) {
                    t.authSetting["scope.writePhotosAlbum"] ? (wx.showLoading({
                      title: "图片生成中",
                      mask: !0
                    }), e.saveImgToPhotosAlbumTap(e.data.downLoadImgUrl)) : (wx.showToast({
                      title: "授权失败",
                      icon: "none",
                      duration: 2e3
                    }), e.data.originType && setTimeout(e.goBack, 2e3))
                  }
                }) : (wx.showToast({
                  title: "授权失败",
                  icon: "none",
                  duration: 2e3
                }), e.data.originType && setTimeout(e.goBack, 2e3))
              }
            }) : wx.showToast({
              title: "保存图片失败",
              icon: "none",
              duration: 2e3
            })
          }
        })
      },
      fail: function() {
        wx.hideLoading(), e.setData({
          errData: !1,
          errNet: !0,
          hiddenLoading: !1
        })
      }
    })
  },
  changeCover: function() {
    0 != r && this._subEventHandle("图片分享", "^切换封面^");
    var t = this.data.coverInfoList.length;
    t < 1 || (r === t && (r = 0), this.setData({
      coverTitle: this.data.coverInfoList[r].templateText,
      coverSubTitle: this.data.coverInfoList[r].textSource,
      coverTemplateId: this.data.coverInfoList[r].templateId
    }), this.data.coverInfoList[r].templatePicUrl && c != r && (c = r, this.setData({
      changeImgLoading: !0,
      coverImg: this.data.coverInfoList[r].templatePicUrl
    })), "" == this.data.coverTemplateId ? this.setData({
      showLocation: !0
    }) : this.setData({
      showLocation: !1
    }), r += 1)
  },
  shareFriends: function() {
    this._subEventHandle("图片分享", "^分享给好友^")
  },
  createshareimg: function() {
    var t = this,
      e = this,
      n = {
        servicename: "createshareimg",
        interfaceid: "travelassistant.createshareimg",
        reqbody: {
          headPhotoUrl: this.data.shareMomentInfo.headPhotoUrl,
          nickname: encodeURIComponent(this.data.shareMomentInfo.nickname),
          qrCodeImgUrl: this.data.shareMomentInfo.QrCodeImgUrl,
          templateId: this.data.coverTemplateId,
          sharePicUrl: this.data.coverImg,
          shareText: encodeURIComponent(this.data.coverTitle || "我在“微途‘上记录了一段独家的旅行故事，大家快来看看~"),
          textRemark: this.data.coverSubTitle,
          noteId: this.data.noteId,
          openId: this.data.openId
        }
      };
    a.default.requestData({
      url: i.default.tripTravelassUrl,
      method: "POST",
      data: n,
      success: function(a) {
        wx.hideLoading();
        var n = a.data.response,
          i = n.body;
        "0000" === n.header.rspCode ? (t.setData({
          imgUrl: i.shareImgUrl
        }), t.saveImgToPhotosAlbumTap(e.data.imgUrl)) : t.setData({
          errData: !0,
          errNet: !1,
          hiddenLoading: !1
        })
      },
      fail: function(t) {
        wx.hideLoading(), e.setData({
          errData: !1,
          errNet: !0,
          hiddenLoading: !1
        })
      }
    })
  },
  goBack: function() {
    wx.navigateBack({
      delta: -1
    })
  },
  dataProcessing: function(t) {
    if (this.setData({
        shareMomentInfo: t,
        coverInfoList: t.templateInfoList,
        hiddenLoading: !1,
        errData: !1,
        errNet: !1
      }), t.noteInfo.imageUrl) {
      var e = [{
        templateId: "",
        templatePicUrl: t.noteInfo.imageUrl,
        templateText: t.noteInfo.noteText,
        textSource: t.noteInfo.countryName + " · " + t.noteInfo.cityName
      }].concat(t.templateInfoList);
      this.setData({
        coverInfoList: e
      })
    }
  },
  getData: function(t) {
    var e = this,
      n = this,
      o = {
        servicename: "getshareinfo",
        interfaceid: "travelassistant.getshareinfo",
        reqbody: {
          noteId: t.noteId,
          openId: t.openId,
          versionNum: s.appVersion
        }
      };
    a.default.requestData({
      url: i.default.tripTravelassUrl,
      method: "POST",
      data: o,
      success: function(t) {
        wx.hideLoading();
        var a = t.data.response,
          i = a.body;
        if ("0000" === a.header.rspCode) {
          try {
            "1" == wx.getStorageSync("isFirstShow") ? n.setData({
              showShadow: !1
            }) : (wx.setStorageSync("isFirstShow", "1"), n.setData({
              showShadow: !0
            }))
          } catch (t) {}
          e.dataProcessing(i), e.changeCover()
        } else n.setData({
          errData: !0,
          errNet: !1,
          hiddenLoading: !1
        })
      },
      fail: function(t) {
        wx.hideLoading(), wx.showToast({
          title: "加载异常",
          icon: "none",
          duration: 2e3
        }), n.setData({
          errNet: !0,
          errData: !1,
          hiddenLoading: !1
        })
      }
    })
  },
  getJuantuOrGache: function(t, o, s) {
    n.default.getUnionid((function(n, r) {
      t.date, t.cityName, t.serialId, t.project;
      var c = {
        servicename: "getsimplerolllandinfo",
        interfaceid: "travelassistant.getsimplerolllandinfo",
        reqbody: e({
          openId: r,
          unionId: n
        }, t)
      };
      a.default.requestData({
        url: i.default.tripTravelassUrl,
        method: "POST",
        data: c,
        success: function(t) {
          var e = t.data.response,
            a = e.body;
          "0000" === e.header.rspCode ? (h = a, o && o(a.type)) : s && s()
        },
        fail: function(t) {
          s && s()
        }
      })
    }), (function(t) {
      t && t()
    }))
  },
  _subEventHandle: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "图片分享",
      e = arguments.length > 1 ? arguments[1] : void 0,
      a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "行程助手",
      n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "UGC",
      i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "page/home/order/shareTemplate/shareTemplate",
      s = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "2053";
    (0, o.ev)(i, s, t, e, a, n)
  },
  isIphoneX: function() {
    var t = this;
    wx.getSystemInfo({
      success: function(e) {
        e.model.indexOf("iPhone X") > -1 ? t.setData({
          iphoneX: !0
        }) : t.setData({
          iphoneX: !1
        })
      }
    })
  },
  distinguishOrigin: function(t) {
    "1" === t.originType ? (wx.hideShareMenu(), this.setData({
      originType: t.originType,
      shareImgUrl: decodeURIComponent(t.shareImgUrl),
      backgroundUrl: decodeURIComponent(t.backgroundUrl)
    }), this.saveImgToPhotosAlbumTap(this.data.shareImgUrl)) : (wx.showShareMenu(), this.setData({
      shareUrl: t.shareUrl,
      noteId: t.noteId,
      openId: t.openId
    }), this.getData(t))
  },
  onLoad: function(t) {
    t.refid && this.setData({
      refid: t.refid
    }), t.pageTitle ? wx.setNavigationBarTitle({
      title: decodeURIComponent(t.pageTitle)
    }) : wx.setNavigationBarTitle({
      title: "分享"
    }), this.juanTuEntry(t) || (this.isIphoneX(), wx.showLoading({
      title: "正在加载",
      mask: !0
    }), this.distinguishOrigin(t))
  },
  onUnload: function() {
    r = 0, c = -1, d = -1
  },
  onPullDownRefresh: function() {},
  onReachBottom: function() {},
  goContent: function() {
    this._subEventHandle("空白点击", "^空白点击▁".concat(this.data.content.juanTuEvent, "^"), "卷土专项", "wx中转页")
  },
  onShareAppMessage: function() {
    var t = decodeURIComponent(this.data.shareUrl),
      e = t.indexOf("?"),
      a = t.slice(0, e) + "?shareSource=0&templateId=" + this.data.coverTemplateId + "&" + t.slice(e + 1);
    return {
      title: this.data.coverTitle || "我在“微途”上记录了一段独家的旅行故事，大家快来看看~",
      path: "page/home/webview/webview?src=" + encodeURIComponent(a),
      imageUrl: this.data.coverImg
    }
  },
  goService: function() {
    this._subEventHandle("卷土中转页UGC", "^卷土中转页UGC点击^".concat(this.data.content.cityName)), this._subEventHandle("点击", "^点击▁".concat(this.data.content.juanTuEvent, "^"), "卷土专项", "wx中转页")
  },
  gotoGache: function() {
    h.appId && h.jumpUrl && (wx.navigateToMiniProgram({
      appId: h.appId,
      path: h.jumpUrl
    }), this._subEventHandle("点击", "^点击▁".concat(this.data.content.juanTuEvent, "^"), "卷土专项", "wx中转页"))
  }
});