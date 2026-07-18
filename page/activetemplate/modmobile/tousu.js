var e = (0, require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../util/userInfo")),
  t = "../../../util/",
  a = require(t + "util.js"),
  n = "page/activetemplate/modmobile/tousu",
  o = require(t + "common.js"),
  i = !1;
Page({
  data: {
    getCodeLock: !1,
    getCodeText: "获取验证码",
    lockNextBtn: !0,
    phonenumber: "",
    validatecode: "",
    realname: "",
    idcard: "",
    cannaxt: !1,
    lockbtn: !1,
    showToRealName: !1,
    mobileShow: "",
    realNameShow: "",
    idCardShow: ""
  },
  onLoad: function() {
    i = !1
  },
  onShow: function() {
    var e = this;
    this.getUserRealName((function(t) {
      console.log(t, e), t && t.IsRealName ? (e.setData({
        showToRealName: !1
      }), t && t.IDNumber && e.setData({
        idCardShow: t.IDNumber,
        idcard: t.IDNumber
      }), t && t.Name && e.setData({
        realNameShow: t.Name,
        realname: t.Name
      })) : e.setData({
        showToRealName: !0
      })
    }))
  },
  sendvalidatecode: function() {
    var e = this;
    this.data.getCodeLock || (/^1[3,4,5,6,7,8,9]\d{9}$/.test(this.data.phonenumber) ? this.getValidateCode(this.data.phonenumber, (function(t, a) {
      t ? (e.setData({
        getCodeLock: !0,
        getCodeText: "(60)秒后重新获取"
      }), e.timingTick()) : (wx.showToast({
        title: a,
        icon: "none"
      }), e.setData({
        getCodeLock: !1
      }))
    })) : wx.showToast({
      title: "请输入正确的手机号",
      icon: "none"
    }))
  },
  timingTick: function() {
    var e = this,
      t = 60,
      a = setInterval((function() {
        --t <= 0 ? (e.setData({
          getCodeText: "获取验证码",
          getCodeLock: !1
        }), clearInterval(a)) : e.setData({
          getCodeText: "(".concat(t, ")秒后重新获取")
        })
      }), 1e3)
  },
  setphonenumber: function(e) {
    this.setData({
      phonenumber: e.detail.value
    }), this.checkcannext()
  },
  setvalidatecode: function(e) {
    this.setData({
      validatecode: e.detail.value
    }), this.checkcannext()
  },
  setrealname: function(e) {
    this.setData({
      realname: e.detail.value
    }), this.checkcannext()
  },
  setidcard: function(e) {
    this.setData({
      idcard: e.detail.value
    }), this.checkcannext()
  },
  submittousu: function(e) {
    var t = this;
    if (this.data.cannaxt && !this.data.lockbtn)
      if (o.ev(n, "2000", "人工申诉页面", "^操作:提交", "微信同程入口-修改手机号-小程序", "人工申诉页面"), !this.data.showToRealName || /^1[3,4,5,6,7,8,9]\d{9}$/.test(this.data.phonenumber)) {
        this.setData({
          lockbtn: !0
        });
        var a = function() {
          t.setCheckValidateCode(t.data.phonenumber, t.data.validatecode, t.data.realname, t.data.idcard, (function(e, a) {
            t.setData({
              lockbtn: !1
            }), e ? wx.showModal({
              title: "提交成功",
              content: "申诉单已成功发送，同程客服将会在2个工作日为您处理，请耐心等待",
              showCancel: !1,
              confirmText: "我知道了",
              success: function() {
                wx.navigateBack()
              }
            }) : a && wx.showToast({
              title: a,
              icon: "none"
            })
          }))
        };
        i ? a() : wx.showModal({
          title: "提示",
          content: "手机号修改成功之后，新号码绑定的原账户资产（返现、点评奖金等）会被清空",
          showCancel: !0,
          cancelText: "取消",
          confirmText: "继续提交",
          success: function(e) {
            e.confirm ? (i = !0, a()) : t.setData({
              lockbtn: !1
            })
          }
        })
      } else wx.showToast({
        title: "请输入正确的手机号",
        icon: "none"
      })
  },
  checkidcard: function(e) {
    if (!this.data.showToRealName) return !0;
    var t = !0,
      a = 0;
    /^\d{17}(\d|x)$/i.test(e) || (t = !1), e = e.replace(/x$/i, "a"), null == {
      11: "北京",
      12: "天津",
      13: "河北",
      14: "山西",
      15: "内蒙古",
      21: "辽宁",
      22: "吉林",
      23: "黑龙江",
      31: "上海",
      32: "江苏",
      33: "浙江",
      34: "安徽",
      35: "福建",
      36: "江西",
      37: "山东",
      41: "河南",
      42: "湖北",
      43: "湖南",
      44: "广东",
      45: "广西",
      46: "海南",
      50: "重庆",
      51: "四川",
      52: "贵州",
      53: "云南",
      54: "西藏",
      61: "陕西",
      62: "甘肃",
      63: "青海",
      64: "宁夏",
      65: "新疆",
      71: "台湾",
      81: "香港",
      82: "澳门",
      91: "国外"
    } [parseInt(e.substr(0, 2))] && (t = !1);
    var n = e.substr(6, 4) + "-" + Number(e.substr(10, 2)) + "-" + Number(e.substr(12, 2)),
      o = new Date(n.replace(/-/g, "/"));
    n != o.getFullYear() + "-" + (o.getMonth() + 1) + "-" + o.getDate() && (t = !1);
    for (var i = 17; i >= 0; i--) a += Math.pow(2, i) % 11 * parseInt(e.charAt(17 - i), 11);
    return a % 11 != 1 && (t = !1), t
  },
  checkcannext: function() {
    this.setData({
      cannaxt: this.data.phonenumber && this.data.validatecode && this.data.realname && this.data.idcard && 4 == this.data.validatecode.length && this.data.realname.length >= 2 && this.checkidcard(this.data.idcard)
    })
  },
  gotokefu: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=https%3a%2f%2flivechat.ly.com%2fout%2fchat%3fProductId%3d15%26SourceType%3d16%26PageId%3d15001"
    })
  },
  getValidateCode: function(e, t) {
    e ? this.getUserInfo().then((function(n) {
      a.requestData({
        url: "https://wx.17u.cn/xcxpubapi/updatemobile/sendmessge",
        method: "POST",
        dataType: "json",
        data: {
          openId: n.openId,
          unionId: n.unionid,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: e,
          isOwner: 0
        },
        success: function(e) {
          var a = e && e.data && e.data.Data && e.data.Data.ErrMsg ? e.data.Data.ErrMsg : "发送验证码失败，请稍后再试";
          t(e && e.data && e.data.Data && e.data.Data.IsSuccess, a)
        },
        fail: function(e) {
          t(!1, "发送验证码失败，请稍后再试")
        }
      })
    })).catch((function(e) {
      t(!1, "发送验证码失败，请稍后再试")
    })) : t(!1, "请输入正确的手机号")
  },
  setCheckValidateCode: function(e, t, n, o, i) {
    this.getUserInfo().then((function(s) {
      a.requestData({
        url: "https://wx.17u.cn/xcxpubapi/updatemobile/complaint",
        data: {
          openId: s.openId,
          unionId: s.unionid,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: e,
          validateCode: t,
          realName: n,
          idCardNo: o
        },
        method: "POST",
        dataType: "json",
        success: function(e) {
          var t = e && e.data && e.data.Data && e.data.Data.ErrMsg ? e.data.Data.ErrMsg : "验证失败，请稍后再试";
          i(e && e.data && e.data.Data && e.data.Data.IsSuccess, t)
        },
        fail: function(e) {
          i(!1, "验证失败，请稍后再试")
        }
      })
    })).catch((function(e) {
      i(!1, "验证失败，请稍后再试")
    }))
  },
  getUserInfo: function() {
    return e.default.getUnionidPromise()
  },
  getUserRealName: function(e) {
    this.getUserInfo().then((function(t) {
      a.requestData({
        url: "https://wx.17u.cn/xcxpubapi/updatemobile/getuserinfo",
        method: "POST",
        dataType: "json",
        data: {
          openId: t.openId,
          unionId: t.unionid,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        success: function(t) {
          var a = (t.data || {}).Data || {};
          console.log(a), e({
            IsRealName: a.IsVerify,
            Name: a.RealName,
            IDNumber: a.IdNumber,
            Phone: a.Mobile
          })
        },
        fail: function(t) {
          e({
            IsRealName: !1
          })
        }
      })
    }))
  },
  gotorealName: function() {
    o.ev(n, "2000", "人工申诉页面", "^操作:实名认证", "微信同程入口-修改手机号-小程序", "人工申诉页面"), wx.navigateTo({
      url: "/page/home/webview/webview?src=https%3a%2f%2fopen.weixin.qq.com%2fconnect%2foauth2%2fauthorize%3fappid%3dwx3827070276e49e30%26redirect_uri%3dhttps%3a%2f%2fwx.17u.cn%2fflight%2fgetopenid.html%3furl%3dhttps%3a%2f%2fappnew.ly.com%2fmd%2fhtml%2fRealname%2frealName.html%26showwxpaytitle%3d1%26response_type%3dcode%26scope%3dsnsapi_base%26state%3d123%26connect_redirect%3d1%23wechat_redirect"
    })
  }
});