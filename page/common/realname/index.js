var e, t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  a = require("../../../@babel/runtime/helpers/typeof"),
  n = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  i = (t(require("../../../util/regenerator-runtime")), require("../../../util/common.js")),
  r = require("../../../util/util.js"),
  s = require("../../../util/userInfo.js"),
  c = function(e, t, a, n, o) {
    (0, i.newEv)({
      pagename: "/page/common/realname/index",
      productCode: 2e3,
      label: e,
      value: t,
      category: n = n || "微信同程入口-小程序-实名认证",
      action: a = a || "点击",
      immediately: o
    })
  };
Page({
  data: {
    reqHost: "https://wx.17u.cn/wechatmymemberapi/memberRealName/",
    imgRoot: "https://file.40017.cn/touchweixinqq/wxapp/img/common/",
    state: -1,
    idcard: "",
    idcardShow: "",
    realName: "",
    isagreeprotocal: !1,
    isvalid: !1,
    lockidcardinput: !1,
    idcardShow2: "",
    realname2: "",
    shakeStatus: !1,
    cerNameArr: ["护照", "回乡证", "台胞证", "港澳居民居住证", "台湾居民居住证"],
    certIdArr: [2, 5, 7, 17, 18],
    isFirst: !0,
    foreignAB: !1,
    realInfo: {}
  },
  onLoad: (e = o(n().mark((function e(t) {
    var a;
    return n().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, wx.tcCommon.showPrivacyAuthorization(1);
        case 2:
          if (e.t0 = e.sent, e.t0) {
            e.next = 5;
            break
          }
          e.t0 = {};
        case 5:
          if (!e.t0.agree) {
            e.next = 10;
            break
          }
          a = this, t.isProjectFail ? a.setData({
            state: 1,
            isProjectFail: !0
          }) : (a.queryIsVerify(), a.getAbtest()), e.next = 11;
          break;
        case 10:
          wx.navigateBack({
            delta: 1
          });
        case 11:
          (0, i.page)("/page/common/realname/index", 12534);
        case 12:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function(t) {
    return e.apply(this, arguments)
  }),
  onShow: function() {
    this.data.isFirst || this.queryIsVerify()
  },
  onUnload: function() {
    var e = getApp().globalData.commonRealNameCallBack;
    "function" == typeof e && e(this.data.state), getApp().globalData.commonRealNameCallBack = null
  },
  queryuserInfo: function(e) {
    var t = this,
      a = this;
    e && e.detail && e.detail.auth_token ? (console.log(e, 11111), r.unionidHttpsPromise({
      url: "https://wx.17u.cn/appapi/wxextend/getrealnameauthinfo",
      data: {
        auth_token: e.detail.auth_token
      },
      method: "POST"
    }).then((function(e) {
      console.log(e, 22222222), e ? (e.real_name && t.setData({
        realName: e.real_name
      }), e.credential_id && t.setData({
        idcard: e.credential_id,
        idcardShow: t.codeIdcard(e.credential_id),
        lockidcardinput: !0
      })) : a.showToast("获取身份信息失败,请手动填写"), t.checkvalid()
    })).catch((function(e) {
      console.log(e), a.showToast("获取身份信息失败,请手动填写")
    }))) : a.showToast("获取身份信息失败,请手动填写")
  },
  queryIsVerify: function() {
    var e = this;
    s.getUnionid((function(t, a, n, o) {
      r.requestData({
        url: e.data.reqHost + "isVerify",
        data: {
          unionId: t,
          openId: a,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        header: {
          sectoken: o
        },
        method: "POST",
        success: function(t) {
          var a = t.data || {};
          if (console.log("查询是否微信实名绑定:" + JSON.stringify(a)), "0" == a.retCode && a.content && a.content.isVerify) {
            if (1 != a.content.idType) {
              var n = e.data.certIdArr.findIndex((function(e) {
                return e == a.content.idType
              }));
              a.content.idName = e.data.cerNameArr[n]
            }
            e.setData({
              state: 2,
              realInfo: a.content,
              isFirst: !1
            }), c("认证成功页", "^认证类型:".concat(a.content.idName || "身份证", "^"), "曝光")
          } else if ("0" == a.retCode && a.content && 0 == a.content.orderStatus && a.content.idType) {
            var o = e.data.certIdArr.findIndex((function(e) {
              return e == a.content.idType
            }));
            a.content.idName = e.data.cerNameArr[o], e.setData({
              state: 3,
              realInfo: a.content,
              isFirst: !1
            }), c("认证审核页", "^曝光^", "曝光")
          } else e.setData({
            state: 0,
            isFirst: !1
          }), c("实名认证首页", "^曝光^", "曝光")
        }
      })
    }))
  },
  showDialog: function() {
    c("认证成功页", "^点击^解除实名绑定"), this.setData({
      showRelase: !0
    })
  },
  cancel: function() {
    c("认证成功页", "^取消^解除实名绑定弹屏"), this.setData({
      showRelase: !1
    })
  },
  toRelase: function() {
    var e = this;
    c("认证成功页", "^确定解绑^解除实名绑定弹屏"), e.setData({
      showRelase: !1
    }), wx.showToast({
      icon: "loading",
      duration: 3e3,
      mask: !0
    }), s.getUnionid((function(t, a, n, o) {
      r.requestData({
        url: e.data.reqHost + "delete",
        data: {
          unionId: t,
          openId: a,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        header: {
          sectoken: o
        },
        method: "POST",
        success: function(t) {
          wx.hideToast();
          var a = t.data || {};
          if (console.log("解绑结果:" + JSON.stringify(a)), "0" == a.retCode) e.showToast("解绑成功~"), e.setData({
            idcard: "",
            idcardShow: "",
            realName: "",
            isvalid: !1,
            state: 0
          });
          else {
            var n = a.retMsg || "服务器开小差，请稍后重试";
            e.showToast(n)
          }
        }
      })
    }))
  },
  codeIdcard: function(e) {
    if (e) return e.slice(0, 3) + "**************" + e.slice(-3)
  },
  gotoserviceProtocal: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://app.ly.com/lion/authprivacy")
    })
  },
  inputidcard: function(e) {
    this.setData({
      idcard: e.detail.value
    }), this.checkvalid()
  },
  inputralname: function(e) {
    this.setData({
      realName: e.detail.value
    }), this.checkvalid()
  },
  checkchange: function(e) {
    this.setData({
      isagreeprotocal: "agree" == e.detail.value[0]
    }), this.checkvalid(), c("实名认证首页", "同意《同程旅行服务条款》^" + ("agree" == e.detail.value[0] ? "勾选" : "取消勾选"))
  },
  checkvalid: function() {
    this.setData({
      isvalid: this.checkAgree() && this.checkIdCard() && this.checkRealName()
    })
  },
  checkIdCard: function() {
    var e = this.data.idcard;
    return /^\d{6}(18|19|20)?\d{2}(0[1-9]|1[012])(0[1-9]|[12]\d|3[01])\d{3}(\d|[xX])$/.test(e)
  },
  checkRealName: function() {
    var e = this.data.realName;
    return /^[\u4E00-\u9FA5·.]{2,30}$/.test(e)
  },
  checkAgree: function() {
    return !!this.data.isagreeprotocal
  },
  gotorenzheng: function(e) {
    var t = this;
    if (this.data.isvalid) return this.data.isagreeprotocal ? void this.requestRenzheng() : (this.setData({
      shakeStatus: !0
    }), void setTimeout((function() {
      t.setData({
        shakeStatus: !1
      })
    }), 1e3))
  },
  requestRenzheng: function() {
    var e = this;
    wx.showToast({
      icon: "loading",
      duration: 3e3,
      mask: !0
    }), s.getUnionid((function(t, a, n, o) {
      r.requestData({
        url: e.data.reqHost + "verify",
        data: {
          unionId: t,
          openId: a,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          idNumber: e.data.idcard,
          name: e.data.realName,
          idType: 1
        },
        header: {
          sectoken: o
        },
        method: "POST",
        success: function(t) {
          wx.hideToast();
          var a = t.data || {};
          if (console.log("认证结果:" + JSON.stringify(a)), "0" == a.retCode) {
            e.showToast("绑定成功~"), c("实名认证首页", "^结果:成功^");
            var n = e.data.realInfo;
            n.idNumber = e.codeIdcard(e.data.idcard), n.name = e.data.realName, n.idType = 1, e.setData({
              state: 2,
              realInfo: n,
              isvalid: !1
            }), 1 == e.options.back && setTimeout((function() {
              wx.navigateBack({
                delta: 1
              })
            }), 1e3)
          } else if ("10005" == a.retCode) c("实名认证首页", "^结果:失败^接口返回失败^"), e.setData({
            state: 1,
            idcardShow2: e.codeIdcard(e.data.idcard),
            realname2: e.data.realName,
            isvalid: !1
          });
          else if ("10001" == a.retCode) c("实名认证首页", "^结果:失败^接口返回失败^"), e.showToast("会员已经认证该证件，传入姓名跟已实名姓名不一致");
          else if ("10003" == a.retCode) c("实名认证首页", "^结果:失败^接口返回失败^"), e.showToast("证件已经实名该会员，传入姓名跟已实名姓名不一致");
          else if ("10008" == a.retCode) c("实名认证首页", "^结果:失败^接口返回失败^"), e.showToast("正在实名认证，不要重复提交");
          else if ("20022" == a.retCode) c("实名认证首页", "^结果:失败^接口返回失败^"), e.showToast("公安接口身份证和姓名不匹配");
          else {
            c("实名认证首页", "^结果:失败^接口返回失败^");
            var o = a.retMsg || "服务器开小差，请稍后重试";
            e.showToast(o)
          }
        }
      })
    }))
  },
  toTakePhoto: function(e) {
    this.setData({
      show: e
    })
  },
  onIdentifySuccess: function(e) {
    var t = e.detail;
    console.log("身份组件识别返回数据**********************: ", JSON.stringify(t.image.tempPath));
    var a = t.image.tempPath;
    this.toOrcVerify(a)
  },
  toOrcVerify: function(e) {
    wx.showToast({
      icon: "loading",
      duration: 3e3,
      mask: !0
    });
    var t = this,
      n = {};
    s.getUnionid((function(o, i, r, s) {
      n = t.data.isProjectFail ? {
        idNumber: t.data.idcard,
        name: t.data.realName,
        unionId: o,
        openId: i,
        aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
        aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
      } : {
        unionId: o,
        openId: i,
        aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
        aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
      }, wx.uploadFile({
        url: t.data.reqHost + "orcVerify",
        filePath: e,
        name: "file",
        header: {
          sectoken: s,
          "Content-Type": "application/json"
        },
        formData: n,
        success: function(e) {
          wx.hideToast();
          var n = JSON.parse(e.data) || {};
          if (console.log("orcVerify接口response类型:", a(n)), console.log("orcVerify接口retCode:", n.retCode), "0" == n.retCode) setTimeout((function() {
            t.queryIsVerify()
          }), 2e3), t.data.isProjectFail && t.exit();
          else {
            var o = n.retMsg || "服务器开小差，请稍后重试";
            t.showToast(o)
          }
        }
      })
    }))
  },
  exit: function() {
    var e = getCurrentPages(),
      t = null;
    e.length >= 2 && (e[e.length - 1], t = e[e.length - 2]), t && t.route && wx.navigateBack()
  },
  clickautofill: function() {
    c("实名认证首页", "^点击模块^自动填写^")
  },
  clickidcard: function() {
    c("实名认证首页", "^点击模块^身份证号填写^")
  },
  clickuname: function() {
    c("实名认证首页", "^点击模块^姓名填写^")
  },
  showToast: function(e) {
    wx.showToast({
      icon: "none",
      title: e
    })
  },
  bindNameChange: function(e) {
    e.target.dataset.index;
    var t = this.data.certIdArr[e.detail.value];
    wx.navigateTo({
      url: "/page/common/foreign/index?certId=".concat(t)
    }), c("实名认证首页", "^点击模块:港澳台及外籍人士认证^")
  },
  getAbtest: function() {
    var e = this;
    return new Promise((function(t, a) {
      s.getAbTesting(["20231023_WXrealname"], (function(a) {
        "A" == a["20231023_WXrealname"] && e.setData({
          foreignAB: !0
        }), t()
      }))
    }))
  }
});