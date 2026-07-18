var e = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  a = require("../../../@babel/runtime/helpers/typeof"),
  t = (e(require("../../../util/regenerator-runtime")), require("../../../util/common.js")),
  n = require("../../../util/util.js"),
  s = require("../../../util/userInfo.js"),
  r = function(e, a, n, s, r) {
    (0, t.newEv)({
      pagename: "/page/common/foreign/index",
      productCode: 2e3,
      label: e,
      value: a,
      category: s = s || "微信同程入口-小程序-实名认证",
      action: n = n || "点击",
      immediately: r
    })
  },
  i = "https://wx.17u.cn/wechatmymemberapi/memberRealName/";
Page({
  data: {
    state: 0,
    isagreeprotocal: !1,
    showRelase: !1,
    certIndex: 0,
    cerNameArr: ["护照", "回乡证", "台胞证", "港澳居民居住证", "台湾居民居住证"],
    showCerNameArr: ["护照", "回乡证", "台胞证", "港澳居住证", "台湾居住证"],
    certIdArr: [2, 5, 7, 17, 18],
    cerNumArr: [15, 11, 8, 18, 18],
    saveUserData: {},
    imgUrl1: "",
    imgUrl2: "",
    saveInfo: {}
  },
  onLoad: function(e) {
    var a = this;
    try {
      this.getOpenerEventChannel().on("discountsData", (function(e) {
        a.setData({
          saveUserData: e.data || {}
        })
      }))
    } catch (e) {}
    var n = 0;
    e.certId && (n = this.data.certIdArr.findIndex((function(a) {
      return a == e.certId
    }))), wx.setNavigationBarTitle({
      title: 1 == e.state ? "上传证件" : "港澳台及外籍人士认证"
    }), this.setData({
      state: e.state || 0,
      certIndex: n || 0,
      "saveUserData.idType": this.data.certIdArr[n || 0]
    }), (0, t.page)("/page/common/foreign/index", 12534), 1 == e.state ? r("上传证件页", "^曝光^", "曝光") : r("港澳台及外籍认证页", "^曝光^", "曝光")
  },
  onUnload: function() {},
  inputChange: function(e) {
    switch (e.target.id) {
      case "idNumber":
        var a = e.detail.value;
        this.setData({
          "saveUserData.idNumber": a
        });
        break;
      case "nameXin":
        var n = e.detail.value;
        this.setData({
          "saveUserData.nameXin": n.toUpperCase()
        });
        break;
      case "nameMing":
        var s = e.detail.value;
        this.setData({
          "saveUserData.nameMing": s.toUpperCase()
        });
        break;
      case "name":
        var r = e.detail.value.replace(/[^\u4E00-\u9FA5]/g, "");
        /[^\u4E00-\u9FA5]/g.test(e.detail.value) ? ((0, t.showToast)("请输入中文", "none", 1e3), this.setData({
          saveUserData: this.data.saveUserData
        })) : this.setData({
          "saveUserData.name": r
        })
    }
  },
  bindIdTypeChange: function(e) {
    var a = e.detail.value;
    this.setData({
      certIndex: a,
      "saveUserData.idType": this.data.certIdArr[a]
    });
    try {
      var t = this.data,
        n = t.cerNameArr,
        s = t.certIndex;
      r("港澳台及外籍认证页", "^认证类型:".concat(n[s], "^点击模块:切换认证类型^"))
    } catch (e) {}
  },
  checkchange: function(e) {
    this.setData({
      isagreeprotocal: "agree" == e.detail.value[0]
    });
    try {
      var a = this.data,
        t = a.cerNameArr,
        n = a.certIndex;
      r("港澳台及外籍认证页", "^认证类型:".concat(t[n], "^点击模块:协议^").concat("agree" == e.detail.value[0] ? "勾选" : "取消勾选", "^"))
    } catch (e) {}
  },
  cancel: function() {
    this.setData({
      showRelase: !1
    })
  },
  toRelase: function() {
    this.setData({
      isagreeprotocal: !0,
      showRelase: !1
    })
  },
  gotoserviceProtocal: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://app.ly.com/lion/authprivacy")
    })
  },
  next: function() {
    var e = this,
      a = this.data,
      n = a.certIndex,
      s = a.cerNameArr,
      i = a.cerNumArr,
      o = a.isagreeprotocal,
      c = this.data.saveUserData,
      u = c.idNumber,
      l = c.nameXin,
      d = c.nameMing;
    if (u)
      if (l)
        if (d)
          if (0 == n || 1 == n || u.length == i[n])
            if (0 == n && u.length < 5)(0, t.showToast)("".concat(s[n], "格式不正确，请重新输入"), "none", 2e3);
            else if (o) {
      wx.navigateTo({
        url: "/page/common/foreign/index?state=1",
        success: function(a) {
          a.eventChannel.emit("discountsData", {
            data: e.data.saveUserData
          })
        }
      });
      try {
        r("港澳台及外籍认证页", "^认证类型:".concat(s[n], "^点击模块:认证按钮^"))
      } catch (n) {}
    } else this.setData({
      showRelase: !0
    });
    else(0, t.showToast)("".concat(s[n], "格式不正确，请重新输入"), "none", 2e3);
    else(0, t.showToast)("英文名不能为空，请您填写完整", "none", 2e3);
    else(0, t.showToast)("英文姓不能为空，请您填写完整", "none", 2e3);
    else(0, t.showToast)("证件号不能为空，请您填写完整", "none", 2e3)
  },
  uploadIDCard: function(e) {
    var a = this,
      n = e.currentTarget.dataset.type,
      o = this.data.saveUserData;
    try {
      r("上传证件页", "frontImageUrl" == n ? "^点击模块:证件照^" : "^点击模块:人脸照^")
    } catch (e) {}
    wx.chooseImage({
      count: 1,
      sizeType: ["original", "compressed"],
      sourceType: ["album", "camera"],
      success: function(e) {
        var r = e.tempFilePaths;
        wx.showLoading({
          title: "正在上传中..."
        }), s.getUnionid((function(e, s, c, u) {
          wx.uploadFile({
            url: i + "uploadImg",
            filePath: r[0],
            name: "file",
            formData: {},
            header: {
              sectoken: u,
              "Content-Type": "application/json"
            },
            success: function(e) {
              if (wx.hideLoading(), a.isJson(e.data)) {
                var s = JSON.parse(e.data),
                  r = wx.tcUtil.get(s, "content", {}),
                  i = wx.tcUtil.get(s, "retMsg", "");
                s.isSucceed && r.imgUrl ? (console.log(r.imgUrl), console.log(n), o[n] = r.imgUrl, a.setData({
                  saveUserData: o
                })) : setTimeout((function() {
                  (0, t.showToast)(i || "上传失败，请重新上传", "none", 2e3)
                }), 10)
              } else setTimeout((function() {
                (0, t.showToast)("上传失败，请重新上传", "none", 2e3)
              }), 10)
            },
            fail: function() {
              wx.hideLoading(), setTimeout((function() {
                (0, t.showToast)("上传失败，请重新上传", "none", 2e3)
              }), 10)
            },
            complete: function() {}
          })
        }))
      },
      fail: function(e) {
        console.error("chooseImage", e)
      }
    })
  },
  save: function() {
    r("上传证件页", "^点击模块:认证按钮^");
    var e = this.data.saveUserData,
      a = e.frontImageUrl,
      n = e.imageUrl;
    a ? n ? this.requestRenzheng() : (0, t.showToast)("您的人脸照未上传", "none", 2e3) : (0, t.showToast)("您的证件照未上传", "none", 2e3)
  },
  requestRenzheng: function() {
    var e = this.data.saveUserData,
      a = e.idType,
      o = e.idNumber,
      c = e.nameXin,
      u = e.nameMing,
      l = e.name,
      d = e.frontImageUrl,
      h = e.imageUrl;
    wx.showLoading({
      title: "正在加载中..."
    }), s.getUnionid((function(e, s, g, m) {
      n.requestData({
        url: i + "verify",
        data: {
          unionId: e,
          openId: s,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          idNumber: o,
          name: l,
          nameXin: c,
          nameMing: u,
          imageUrl: h,
          frontImageUrl: d,
          idType: a
        },
        header: {
          sectoken: m
        },
        method: "POST",
        success: function(e) {
          wx.hideLoading();
          var a = e.data || {};
          "0" == a.retCode && a.isSucceed ? (setTimeout((function() {
            wx.navigateBack({
              delta: 2
            })
          }), 1500), r("上传证件页", "^结果:成功^")) : "3001" == a.retCode && a.isSucceed ? (a.retMsg && (0, t.showToast)(a.retMsg, "none", 2e3), setTimeout((function() {
            wx.navigateBack({
              delta: 2
            })
          }), 1500), r("上传证件页", "^结果:审核中^")) : ((0, t.showToast)(a.retMsg || "认证失败，请稍后重试", "none", 2e3), r("上传证件页", "^结果:认证失败^"))
        }
      })
    }))
  },
  isJson: function(e) {
    if ("string" == typeof e) try {
      var t = JSON.parse(e);
      return !("object" != a(t) || !t)
    } catch (e) {
      return !1
    }
  }
});