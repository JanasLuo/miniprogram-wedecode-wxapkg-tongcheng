function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var e = t(require("../../../../util/util")),
  n = (t(require("../../../../util/common")), t(require("../../../../util/regenerator-runtime"))),
  a = (getApp(), require("../../../../util/api"), require("../../../../util/userInfo.js")),
  i = null;
Page({
  data: {
    mobile: "",
    timecount: 0,
    iscounting: !1,
    codeinput: "",
    password: "",
    isOwner: !1
  },
  onLoad: function(t) {
    this.initData(t)
  },
  initData: function(t) {
    var e = this;
    return function(t) {
      return function() {
        var e = t.apply(this, arguments);
        return new Promise((function(t, n) {
          return function a(i, o) {
            try {
              var s = e[i](o),
                r = s.value
            } catch (t) {
              return void n(t)
            }
            return s.done ? void t(r) : Promise.resolve(r).then((function(t) {
              a("next", t)
            }), (function(t) {
              a("throw", t)
            }))
          }("next")
        }))
      }
    }(n.default.mark((function a() {
      var i;
      return n.default.wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            if (i = "", !t.mobile) {
              n.next = 6;
              break
            }
            i = t.mobile, e.setData({
              isOwner: !1,
              mobile: i
            }), n.next = 15;
            break;
          case 6:
            return n.next = 8, e.getBindMobile();
          case 8:
            if (i = n.sent) {
              n.next = 13;
              break
            }
            return wx.showToast({
              title: "查询信息出错，请稍后重试",
              icon: "none",
              mask: !0,
              duration: 6e4
            }), setTimeout((function() {
              wx.navigateBack({
                delta: 1
              })
            }), 5e3), n.abrupt("return");
          case 13:
            e.setData({
              isOwner: !0,
              mobile: i
            });
          case 15:
          case "end":
            return n.stop()
        }
      }), a, e)
    })))()
  },
  getBindMobile: function() {
    return new Promise((function(t) {
      a.getUnionid((function(n, a, i, o) {
        e.default.requestData({
          url: "https://wx.17u.cn/xcxpubapi/giftcard/isverify",
          data: {
            openId: a,
            unionId: n,
            aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
            aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
          },
          method: "POST",
          success: function(e) {
            return e.data && e.data && e.data.retObj ? void t(e.data.retObj.bind && e.data.retObj.bind.is_bind && e.data.retObj.bind.mobile ? e.data.retObj.bind.mobile : null) : void t(null)
          },
          fail: function(e) {
            t(null)
          }
        })
      }))
    }))
  },
  getvalidatecode: function() {
    var t = this;
    a.getUnionid((function(n, a, i, o) {
      e.default.requestData({
        url: "https://wx.17u.cn/xcxpubapi/giftcard/sendmessge",
        data: {
          openId: a,
          unionId: n,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: t.data.mobile,
          isOwner: t.data.isOwner ? 1 : 0
        },
        method: "POST",
        success: function(e) {
          e && e.data && e.data.retObj && e.data.retObj.success ? t.startCount() : e && e.data && e.data.retObj && e.data.retObj.msg ? wx.showToast({
            title: e.data.retObj.msg,
            icon: "none"
          }) : wx.showToast({
            title: "发送验证码失败，请稍后重试",
            icon: "none"
          })
        },
        fail: function(t) {
          wx.showToast({
            title: "发送验证码失败，请稍后重试",
            icon: "none"
          })
        }
      })
    }))
  },
  startCount: function() {
    var t = this;
    clearInterval(i), this.setData({
      iscounting: !0,
      timecount: 60
    }), i = setInterval((function() {
      t.data.timecount <= 0 && (t.setData({
        iscounting: !1,
        timecount: 60
      }), clearInterval(i)), t.setData({
        timecount: t.data.timecount - 1
      })
    }), 1e3)
  },
  inputcode: function(t) {
    this.setData({
      codeinput: t.detail.value
    })
  },
  inputpassword: function(t) {
    this.setData({
      password: t.detail.value
    })
  },
  submitmod: function() {
    return this.data.codeinput ? this.data.password ? wx.tcValidate.isNumber(+this.data.password) ? void this.submit() : void wx.showToast({
      title: "服务密码只能是6位数字",
      icon: "none"
    }) : void wx.showToast({
      title: "请输入服务密码",
      icon: "none"
    }) : void wx.showToast({
      title: "请输入验证码",
      icon: "none"
    })
  },
  submit: function() {
    var t = this;
    a.getUnionid((function(n, a, i, o) {
      e.default.requestData({
        url: "https://wx.17u.cn/xcxpubapi/giftcard/modifyservicepwd",
        data: {
          openId: a,
          unionId: n,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: t.data.mobile,
          validateCode: t.data.codeinput,
          newPwd: t.data.password,
          isOwner: t.data.isOwner ? 1 : 0
        },
        method: "POST",
        success: function(t) {
          t && t.data && t.data.retObj && t.data.retObj.success ? (wx.showToast({
            title: "修改密码成功",
            icon: "none",
            mask: !0,
            duration: 5e3
          }), setTimeout((function() {
            wx.navigateBack({
              delta: 1
            })
          }), 5e3)) : t && t.data && t.data.retObj && t.data.retObj.msg ? wx.showToast({
            title: t.data.retObj.msg,
            icon: "none"
          }) : wx.showToast({
            title: "修改密码失败，请稍后重试",
            icon: "none"
          })
        },
        fail: function(t) {
          wx.showToast({
            title: "修改密码失败，请稍后重试",
            icon: "none"
          })
        }
      })
    }))
  },
  gotozhangcheng: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://file.40017.cn/touchweixinqq/wxapp/act/index.html?v=" + Date.now())
    })
  }
});