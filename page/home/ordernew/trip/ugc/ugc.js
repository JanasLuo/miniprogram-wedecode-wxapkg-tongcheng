var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = (e(require("../../../../../util/util")), require("../../../../../util/common")),
  n = e(require("../../../../../util/userInfo"));
e(require("../util/tripApi"));
Page({
  data: {
    openId: "",
    uploadUrl: "https://tcmobileapi.17usoft.com/searchseatfile/tourismAssistant/upload",
    iphoneX: ""
  },
  onLoad: function(e) {
    var t = this;
    wx.hideShareMenu(), n.default.getOpenid((function(e) {
      return t.setData({
        openId: e
      })
    })), wx.getSystemInfo({
      success: function(e) {
        e.model.indexOf("iPhone X") > -1 && t.setData({
          iphoneX: "pB100"
        })
      }
    })
  },
  onReady: function() {},
  onShow: function() {},
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {},
  onReachBottom: function() {},
  choosePhoto: function() {
    var e = this;
    wx.chooseImage({
      count: 9,
      success: function(t) {
        var n = t.tempFilePaths;
        wx.showLoading({
          title: "图片处理中",
          mask: !0
        }), e.uploadImage(n)
      },
      fail: function(e) {}
    }), e._subEventHandle("相机入口点击", "^相机点击^照片^")
  },
  chooseVideo: function() {
    var e = this;
    wx.chooseVideo({
      maxDuration: 15,
      success: function(t) {
        if (t.duration > 15) wx.showToast({
          title: "视频大于15s",
          icon: "none",
          duration: 2e3
        });
        else {
          var n = e.data.openId + (new Date).getTime() + Math.random();
          wx.showLoading({
            title: "视频处理中",
            mask: !0
          }), wx.uploadFile({
            url: e.data.uploadUrl,
            filePath: t.tempFilePath,
            name: "video",
            formData: {
              index: 1,
              key: n,
              total: 1
            },
            success: function(t) {
              wx.hideLoading();
              var o = e.openUrl(n);
              wx.redirectTo({
                url: "/page/home/webview/webview?src=".concat(o)
              })
            },
            fail: function(e) {
              wx.hideLoading(), wx.showToast({
                title: "视频处理失败",
                icon: "none",
                duration: 2e3
              })
            }
          })
        }
      },
      fail: function(e) {}
    }), e._subEventHandle("相机入口点击", "^相机点击^短视频^")
  },
  uploadImage: function(e) {
    var t = this,
      n = t.data.openId + (new Date).getTime() + Math.random(),
      o = Promise.all(e.map((function(o, i) {
        return new Promise((function(a, u) {
          wx.uploadFile({
            url: t.data.uploadUrl,
            filePath: o,
            name: "image",
            formData: {
              index: i + 1,
              key: n,
              total: e.length
            },
            success: function(e) {
              a(e.data)
            },
            fail: function(e) {
              u("图片上传失败")
            }
          })
        }))
      })));
    o.then((function(e) {
      wx.hideLoading();
      var o = t.openUrl(n);
      wx.redirectTo({
        url: "/page/home/webview/webview?src=".concat(o)
      })
    })), o.catch((function(e) {
      wx.hideLoading(), wx.showToast({
        title: "图片上传失败",
        icon: "none",
        duration: 2e3
      })
    }))
  },
  openUrl: function(e) {
    return encodeURIComponent("https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https://wx.17u.cn/flight/getopenid.html?url=" + encodeURIComponent(encodeURIComponent("https://wx.17u.cn/travelassistant/myTravel/index.html?requestSource=1#/pubList/".concat(e))) + "&showwxpaytitle=1&response_type=code&scope=snsapi_base&state=123&connect_redirect=1#wechat_redirect")
  },
  _subEventHandle: function(e, n) {
    var o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "行程助手",
      i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "行程助手首页",
      a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "page/home/order/order",
      u = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "2053";
    !1 === this.data.sharePageEventFlag || (0, t.ev)(a, u, e, n, o, i)
  }
});