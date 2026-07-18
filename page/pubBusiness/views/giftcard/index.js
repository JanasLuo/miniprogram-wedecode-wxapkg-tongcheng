function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  a = e(require("../../../../util/util")),
  n = e(require("../../../../util/common")),
  i = e(require("../../../../util/regenerator-runtime")),
  c = (getApp(), require("../../../../util/api")),
  o = require("../../../../util/userInfo.js"),
  r = "",
  d = {
    cardType: 0,
    activationId: "",
    activationCode: "",
    card_id: "",
    encrypt_code: ""
  };
Page({
  data: {
    pageState: 0,
    coverImg: "",
    title: "",
    price: "",
    loading: !0,
    realNameInfo: null,
    bindInfo: null,
    checkClause: !1,
    encrypt_code: null
  },
  onLoad: function(e) {
    if (n.default.page("page/pubBusiness/views/giftcard/index?" + wx.tcUtil.JsonToQuery(e), 2e3), e.encrypt_code && this.setData({
        encrypt_code: e.encrypt_code
      }), 1 == e.cardtype) {
      if (!e.id || !e.code) return void this.showError(!1, "错误", "未获取到礼品卡信息，请稍后重试").then((function() {}));
      d.cardType = 1, d.activationCode = e.code, d.activationId = e.id
    } else {
      if (!e.card_id && !e.id) return void this.showError(!1, "错误", "未获取到礼品卡信息，请稍后重试").then((function() {}));
      d.cardType = 0, d.card_id = e.card_id || e.id, d.encrypt_code = e.code || "dianzika"
    }
    var t = e || {};
    r = Object.keys(t).map((function(e) {
      return e + "=" + t[e]
    })).join("&");
    var a = wx.getStorageSync("gift_card_check_clause") + "" == "true";
    this.setData({
      checkClause: a
    })
  },
  showError: function(e, t, a) {
    return new Promise((function(n, i) {
      wx.showModal({
        title: t,
        content: a,
        showCancel: e,
        success: function(e) {
          n(e)
        }
      })
    }))
  },
  onShow: function() {
    (0 == d.cardType && d.card_id && d.encrypt_code || 1 == d.cardType && d.activationCode) && this.initData()
  },
  initData: function() {
    var e = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, a) {
          return function n(i, c) {
            try {
              var o = t[i](c),
                r = o.value
            } catch (e) {
              return void a(e)
            }
            return o.done ? void e(r) : Promise.resolve(r).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(i.default.mark((function a() {
      var n;
      return i.default.wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return a.next = 2, e.requestUserState();
          case 2:
            if (!(n = a.sent)) {
              a.next = 7;
              break
            }
            e.setData(t({
              pageState: e.judgeState(n)
            }, n, {
              coverImg: n.cardimg,
              title: n.cardtitle,
              price: n.cardprice ? "￥" + (n.cardprice || "") : "",
              loading: !1
            })), a.next = 9;
            break;
          case 7:
            return a.next = 9, e.showError(!1, "错误", "查询信息出错，请稍后重试");
          case 9:
          case "end":
            return a.stop()
        }
      }), a, e)
    })))()
  },
  judgeState: function(e) {
    return e.isbind || e.isreal ? !e.isbind && e.isreal ? 1 : e.isbind && !e.isreal ? 2 : e.isbind && e.isreal && !e.isreceive ? 4 : e.isbind && e.isreal && e.isreceive ? 5 : void 0 : 0
  },
  requestUserState: function() {
    var e = {},
      t = this,
      n = new Promise((function(t, n) {
        o.getUnionid((function(n, i, c, o) {
          a.default.requestData({
            url: "https://wx.17u.cn/xcxpubapi/giftcard/isverify",
            data: {
              openId: i,
              unionId: n,
              aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
              aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
            },
            method: "POST",
            success: function(a) {
              return a.data && a.data && a.data.retObj ? (e.isbind = a.data.retObj.bind.is_bind, e.isreal = a.data.retObj.verify.is_verify, e.isreal && (e.realNameInfo = {
                name: a.data.retObj.verify.name,
                idcard: a.data.retObj.verify.id_number
              }), e.isbind && (e.bindInfo = {
                mobile: a.data.retObj.bind.mobile
              }), void t()) : void t(null)
            },
            fail: function(e) {
              t()
            }
          })
        }))
      })),
      i = new Promise((function(n) {
        o.getUnionid((function(i, c, o, r) {
          a.default.requestData({
            url: "https://wx.17u.cn/xcxpubapi/giftcard/cardinfo",
            data: {
              openId: c,
              unionId: i,
              aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
              aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
              cardNo: 1 == d.cardType ? d.activationId : d.card_id,
              encrypt_code: t.data.encrypt_code
            },
            method: "POST",
            success: function(t) {
              t.data && t.data && t.data.retObj && t.data.retObj.data && (e.cardimg = t.data.retObj.data.cardFace, e.cardtitle = t.data.retObj.data.cardName, e.cardprice = t.data.retObj.data.denomination), n()
            },
            fail: function(e) {
              n()
            }
          })
        }))
      }));
    return new Promise((function(t) {
      Promise.all([n, i]).then((function() {
        t(e)
      }))
    }))
  },
  gotoReal: function() {
    wx.navigateTo({
      url: "/page/common/realname/index"
    })
  },
  goChangeMobile: function() {
    wx.navigateTo({
      url: "/page/activetemplate/modmobile/index"
    })
  },
  ongetphonenumber: function(e) {
    var t = encodeURIComponent("/page/pubBusiness/views/giftcard/index?" + r);
    if ((e.detail.errMsg || "").indexOf("user deny") >= 0) {
      var n = encodeURIComponent(JSON.stringify({
        successAction: "redirectTo",
        link: t
      }));
      return wx.navigateTo({
        url: "/page/activetemplate/bindnew/index?bindoption=" + n
      }), !1
    }
    var i = this;
    wx.checkSession({
      success: function() {
        o.getUnionid((function(t, n, o, r) {
          a.default.requestData({
            url: c.wxbindxcx,
            method: "POST",
            header: {
              "Content-Type": "application/json",
              sectoken: r
            },
            data: {
              openId: n,
              unionId: t,
              encryptedData: e.detail.encryptedData,
              iv: e.detail.iv,
              code: e.detail.code,
              encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
            },
            success: function(e) {
              if (0 == e.data.RspCode && e.data.Data && e.data.Data.IsSuccess) i.initData();
              else {
                var t = e.data.Data && e.data.Data.ErrMsg ? e.data.Data.ErrMsg : "绑定失败，请稍后重试";
                wx.showModal({
                  content: t,
                  showCancel: !1
                })
              }
            }
          })
        }))
      },
      fail: function() {
        o.getUnionid((function(t, n, o, r) {
          wx.login({
            success: function(o) {
              a.default.requestData({
                url: c.login,
                data: {
                  code: o.code
                },
                method: "POST",
                header: {
                  "Content-Type": "application/json"
                },
                success: function(o) {
                  a.default.requestData({
                    url: c.wxbindxcx,
                    method: "POST",
                    header: {
                      "Content-Type": "application/json",
                      sectoken: r
                    },
                    data: {
                      openId: n,
                      unionId: t,
                      encryptedData: e.detail.encryptedData,
                      iv: e.detail.iv,
                      code: e.detail.code,
                      encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
                    },
                    success: function(e) {
                      if (0 == e.data.RspCode && e.data.Data && e.data.Data.IsSuccess) i.initData();
                      else {
                        var t = e.data.Data && e.data.Data.ErrMsg ? e.data.Data.ErrMsg : "绑定失败，请稍后重试";
                        wx.showModal({
                          content: t,
                          showCancel: !1
                        })
                      }
                    }
                  })
                }
              })
            }
          })
        }))
      }
    })
  },
  gotorecivecard: function() {
    var e = this;
    4 == this.data.pageState && this.data.checkClause && (1 == d.cardType ? this.recharge().then((function(t) {
      t && e.setData({
        pageState: 5
      })
    })) : 0 == d.cardType && this.wxrecharge().then((function(t) {
      t && e.setData({
        pageState: 5
      })
    })))
  },
  gotoUseCard: function() {
    getApp().globalData.hometab = 3, wx.switchTab({
      url: "/page/home/index/index"
    })
  },
  recharge: function() {
    var e = this;
    return new Promise((function(t) {
      o.getUnionid((function(n, i, c, o) {
        a.default.requestData({
          url: "https://wx.17u.cn/xcxpubapi/giftcard/recharge",
          data: {
            openId: i,
            unionId: n,
            aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
            aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
            activationCode: d.activationCode,
            encrypt_code: e.data.encrypt_code
          },
          success: function(e) {
            return e.data && e.data && e.data.retObj ? void(e.data.retObj.success ? (e.data.retObj.msg || "").indexOf("卡已被激活") > -1 ? wx.showModal({
              title: "充值失败",
              content: "该卡已激活过",
              showCancel: !1,
              confirmText: "返回",
              success: function() {
                t(!1), wx.navigateBack({
                  delta: 1
                })
              }
            }) : t(!0) : (wx.showToast({
              title: e.data.retObj.msg || "充值失败，请稍后重试",
              icon: "none"
            }), t(!1))) : void t(!1)
          },
          fail: function(e) {
            t(!1)
          }
        })
      }))
    }))
  },
  wxrecharge: function() {
    var e = this;
    return new Promise((function(t) {
      o.getUnionid((function(n, i, c, o) {
        a.default.requestData({
          url: "https://wx.17u.cn/xcxpubapi/giftcard/wxrecharge",
          data: {
            openId: i,
            unionId: n,
            aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
            aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
            card_id: d.card_id,
            encrypt_code: e.data.encrypt_code
          },
          success: function(e) {
            return e.data && e.data && e.data.retObj ? void(e.data.retObj.success ? (e.data.retObj.msg || "").indexOf("卡已被激活") > -1 ? wx.showModal({
              title: "充值失败",
              content: "该卡已激活过",
              showCancel: !1,
              confirmText: "返回",
              success: function() {
                t(!1), wx.navigateBack({
                  delta: 1
                })
              }
            }) : t(!0) : (wx.showToast({
              title: e.data.retObj.msg || "充值失败，请稍后重试",
              icon: "none"
            }), t(!1))) : void t(!1)
          },
          fail: function(e) {
            t(!1)
          }
        })
      }))
    }))
  },
  checkboxChange: function(e) {
    var t = (e.detail.value || []).indexOf("check_clause") > -1;
    this.setData({
      checkClause: t
    }), wx.setStorageSync("gift_card_check_clause", t)
  },
  showclause: function(e) {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://file.40017.cn/touchweixinqq/wxapp/act/index.html?v=" + Date.now())
    })
  }
});