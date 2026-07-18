var e = require("./common.js"),
  t = "../../../util/",
  i = require(t + "api.js"),
  a = require(t + "common.js"),
  r = require(t + "userInfo.js"),
  o = require(t + "util.js"),
  n = require("./tools/wind"),
  s = require("./tools/bpoint"),
  u = require("tCom.js"),
  d = require("../../mergeTraincommon/new/store/storage").storage;
module.exports = {
  getNewLastUser: function(t, a, r) {
    var o = e.setNewDefaultParam();
    wx.request({
      url: i.newgetlastaccount,
      data: {
        para: o,
        sign: t(o)
      },
      success: function(e) {
        var t = e.data,
          i = "1" == d.get("isActiveUserExit");
        if (t && 200 == t.status && t.data && 1e3 == t.data.Code && 7 != t.data.BindPlat) {
          if (i && 1 != t.data.IsHide || !i || "1" == d.get("kpNeedAutoLogin")) {
            if (t.data.MemberId) {
              var o = {
                BindPlat: t.data.BindPlat,
                OpenId: t.data.OpenId,
                UnionId: t.data.UnionId,
                UserName: t.data.UserName,
                MemberId: t.data.MemberId
              };
              d.set("train_lastinfo", o)
            }
            a && a(t.data.UserName)
          }
        } else r && r()
      }
    })
  },
  isClearLoginStatus: function(t) {
    var a = e.setNewDefaultParam(),
      r = this;
    wx.request({
      url: i.newgetlastaccount,
      data: {
        para: a,
        sign: t(a)
      },
      success: function(e) {
        var t = e.data;
        if (t && 200 == t.status && t.data && 0 === t.data.CanBuyNow) {
          var i = (r.getTrainUser() || {}).username;
          i && d.remove("train.selectPassengerList_" + i), r.logoutTrainUser()
        }
      }
    })
  },
  newAutoLogin: function(e, t, i, a) {
    var r = d.get("tongcheng.memberid");
    e && r && this.newtrainlogin1({
      type: 3,
      username: e,
      password: "********",
      isloading: a || !1,
      directFlag: i && i.directFlag,
      orderSerialId: i && i.orderSerialId,
      isForceSuc: i && i.isForceSuc
    }, t, i)
  },
  loginedTime: 60,
  getTrainLogged: function() {
    var e = d.get("Train_logined");
    return !!(e && e.time && (new Date).getTime() - e.time < 60 * this.loginedTime * 1e3) && e.islogined
  },
  getTrainUser: function() {
    return d.get("Train_trainUser") || null
  },
  recordLoginFail: function(e, t) {
    0 == e.binding ? s.collectPoint({
      value: t || "0",
      action: "12306login_fail"
    }) : s.collectPoint({
      value: t || "0",
      action: "12306login_zidongfail"
    })
  },
  newtrainlogin1: function(t, r, o) {
    var l = o.sign,
      g = o.isForceSuc,
      c = this,
      m = t.type,
      f = t.fromHoubuVerify || !1,
      F = o.from,
      C = d.get("Train_trainUser"),
      v = C ? C.username : "",
      h = C ? C.password : "",
      p = t.username || v,
      w = t.password || h;
    if (0 == m || 3 == m || 5 == m) {
      if (wx.hideToast(), !p) return void(!o.hideAlert && a.alert("请输入12306账号", "", "", "", "", "", "", "#00C777"));
      if (p.length < 6) return void(!o.hideAlert && a.alert("用户名长度不能少于6个字符！", "", "", "", "", "", "", "#00C777"));
      if (/\s/.test(p)) return void(!o.hideAlert && a.alert("输入的用户名不能包含空格！", "", "", "", "", "", "", "#00C777"));
      if (!/^[A-Za-z]{1}\w{0,29}$/.test(p) && !/^(13[0-9])|(14[0-9])|(15[0-9])|(18[0-9])|(17[0-9])|(16[0-9])|(19[0-9])\d{8}$/.test(p) && !/^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/i.test(p)) return void(!o.hideAlert && a.alert("登录名格式不正确，请重新输入!", "", "", "", "", "", "", "#00C777"));
      if (!w) return void(!o.hideAlert && a.alert("请输入12306密码", "", "", "", "", "", "", "#00C777"));
      if (w.length < 6) return void(!o.hideAlert && a.alert("密码长度不能少于6个字符", "", "", "", "", "", "", "#00C777"));
      if (/\s/.test(w)) return void(!o.hideAlert && a.alert("输入的密码不能包含空格！", "", "", "", "", "", "", "#00C777"))
    }
    1 == t.isloading && wx.showLoading({
        title: "为您登录中..."
      }),
      function(l, C) {
        var v = {
          username: p,
          password: l,
          binding: 4 == m ? 3 : m,
          opendId: d.get("tongcheng.openid")
        };
        t.captcha && (v.captcha = t.captcha), (t.mobileNo || t.MobileNo) && (v.MobileNo = t.mobileNo || t.MobileNo);
        var h = !1;
        t.register_requestId && (h = !0, v.register_requestId = t.register_requestId), t.supplierId && (v.supplierId = t.supplierId), t.verifyType && (v.verifyType = t.verifyType), t.orderSerialId && (v.orderSerialId = t.orderSerialId), t.loginType && (v.loginType = t.loginType), 1 == t.directFlag && (v.directFlag = 1), t.valueEvent && (c.valueEvent = t.valueEvent);
        var w = getApp().globalData.train.recordInfo || {};
        v.createType = w.RiskLevel || "";
        var I = e.setNewDefaultParam(v),
          x = "new-12306denglu-clickdenglu";
        3 != m && d.remove("train_lastinfo");
        var _ = {
          url: i.newkyfw,
          data: {
            para: I,
            sign: C(I)
          },
          success: function(e) {
            1 == t.isloading && wx.hideLoading();
            var i = t.fromRefund,
              C = t.fromChange,
              w = "1_其他";
            if (200 == e.data.status && e.data.data) {
              var I = e.data.data,
                _ = I.MobileNo;
              d.set("train_kyfwResult", I), 3 != m && (d.remove("Train_chooseConcatList"), d.remove("train_costumorList"));
              var T = d.get("train_last12306UserName");
              if (T ? 5 != m && 3 != m && 0 != m || T == p || (d.remove("Train_chooseConcatList"), d.remove("train_costumorList"), d.set("train_last12306UserName", p)) : d.set("train_last12306UserName", p), t.friendType && ("1000" != I.msgCode || "1000" == I.msgCode && ("-2" == I.MobileStatus || "-1" == I.MobileStatus)) && s.PEVT(18449, "ddxxy-hydlsb", {
                  reason: I.msgCode
                }), (1 == o.routerFlag || 2 == o.routerFlag) && ("1000" == I.msgCode && ("-2" == I.MobileStatus || "-1" == I.MobileStatus) && I.guideInfoConfig && I.guideInfoConfig.guideFlag && d.set("train_detail_12306channel_verifymobile_data", {
                  username: p,
                  enPassword: l,
                  data: I
                }), 2 != o.routerFlag || "1218" != I.msgCode && "1429" != I.msgCode && "1432" != I.msgCode || (I.guideInfoConfig && I.guideInfoConfig.guideFlag ? d.set("train_detail_12306channel_verifymobile_data", {
                  username: p,
                  enPassword: l,
                  data: I
                }) : !o.hideAlert && a.alert(I.msgInfo, "", "", "", "", "", "", "#00C777"))), "1000" == I.msgCode || g) {
                if (g) return d.set("train_kyfwPhone", _ || ""), void c.loginsuccessFn(v, r, I); - 1 == I.identityVerifyStatus || -2 == I.identityVerifyStatus ? ("click" == F && 0 == m || h) && (r && r("verifyId", I.identityVerifyStatus), s.collectPoint({
                  value: "1_" + I.msgCode,
                  action: x
                })) : "-2" == I.MobileStatus || "-1" == I.MobileStatus ? (c.recordLoginFail(v, I.msgCode), r && r("checkMobile", null, I), (h || "click" == F && 0 == m) && s.collectPoint({
                  value: "1_" + I.msgCode,
                  action: x
                }), w = "1_手机号需核验") : (d.set("train_kyfwPhone", _ || ""), c.loginsuccessFn(v, r, I), (h || "click" == F && 0 == m) && s.collectPoint({
                  value: "0",
                  action: x
                }), w = "0")
              } else if ("1429" == I.msgCode && "click" == F && 0 == m) I.guideInfoConfig && I.guideInfoConfig.guideFlag ? r && r("newCheckMobile", null, I) : !o.hideAlert && a.alert(I.msgInfo, "", "", "", "", "", "", "#00C777");
              else if ("verify" == F) r && r("verifyFail", I);
              else if ("1213" == I.msgCode)(h || "click" == F && 0 == m) && s.collectPoint({
                value: "1_" + I.msgCode,
                action: x
              }), c.recordLoginFail(v, I.msgCode);
              else if ("1217" == I.msgCode)(h || "click" == F && 0 == m) && s.collectPoint({
                value: "1_" + I.msgCode,
                action: x
              }), c.recordLoginFail(v, I.msgCode), !o.hideAlert && n.showConfirm("密码长期未修改，请重新设置密码", "修改密码", null, "取消", (function(e) {
                if (e) {
                  var t = "";
                  I.certNo && (t = "?failcode1217=1217&certNo=" + I.certNo + "&passengerName=" + I.passengerName + "&certType=" + I.certType), wx.navigateTo({
                    url: "/page/train/12306/forgetpswd/forgetpswd" + t
                  })
                }
              }));
              else if ("1218" == I.msgCode && "click" == F && 0 == m) I.guideInfoConfig && I.guideInfoConfig.guideFlag ? r && r("newCheckMobile", null, I) : !o.hideAlert && a.alert("账号异常，登录失败", "", "", "", "", "", "", "#00C777");
              else if ("1432" != I.msgCode || 0 != m || f)
                if ("1332" == I.msgCode) i || C ? (r && r("logoffForRefundChange"), w = "1_账号已注销") : 0 == m && r && r("logoff");
                else {
                  if ((h || "click" == F && 0 == m) && s.collectPoint({
                      value: "1_" + I.msgCode,
                      action: x
                    }), c.recordLoginFail(v, I.msgCode), r && r("exception", I), "1201" == I.msgCode) return void(!o.hideAlert && a.alert(c.delWordTC(I.msgInfo), "", "", "", "", "", "", "#00C777"));
                  if ("1202" == I.msgCode || "4004" == I.msgCode);
                  else if ("1203" == I.msgCode || "1204" == I.msgCode) "1203" == I.msgCode ? I.msgInfo = "12306官网将在您完成注册后24小时内对您的身份信息进行核验，通过后即可购票。" : I.msgInfo = "您的身份信息未通过核验，根据12306官网最新条款，请携带二代身份证到火车站售票处完成身份核验，通过后即可在网上办理购票。您也可尝试用同程账号购票。";
                  else if ("4001" == I.msgCode) I.msgInfo = "登录12306超时";
                  else if ("1211" == I.msgCode) I.msgInfo = "用户名不存在";
                  else if ("1200" == I.msgCode) I.msgInfo = "操作失败";
                  else if ("1209" == I.msgCode) {
                    if (t._kpDemo) return;
                    I.msgInfo = I.msgInfo
                  } else "1205" == I.msgCode ? I.msgInfo = "账户不可用" : "1332" == I.msgCode ? I.msgInfo = "该账号已被注销，您可重新注册12306账号" : "1210" == I.msgCode ? I.msgInfo = "密码错误" : "1216" == I.msgCode && (I.msgInfo = "手机未核验");
                  "1216" == I.msgCode && "click" == F && 0 == m ? u.triggerCurrPageEvent("showLoginFail") : "1210" == I.msgCode && "click" == F && 0 == m ? u.triggerCurrPageEvent("showPassError") : (!f || "1429" != I.msgCode && "1432" != I.msgCode && "1218" != I.msgCode) && !o.hideAlert && a.alert(I.msgInfo, "", "", "", "", "", "", "#00C777")
                }
              else I.guideInfoConfig && I.guideInfoConfig.guideFlag && 0 != I.guideInfoConfig.guideType ? r && r("newCheckMobile", null, I) : !o.hideAlert && a.alert("登录失败,您的账号需进行手机号码核验", "", "", "", "", "", "", "#00C777")
            } else {
              (h || "click" == F && 0 == m) && s.collectPoint({
                value: "1",
                action: x
              }), c.recordLoginFail(v, "noMsgCode");
              try {
                r && r("exception"), 3 == m && -1 != e.data.error.indexOf("身份信息进行核验") || 3 == m || !o.hideAlert && a.alert(c.delWordTC(e.data.error), "", "", "", "", "", "", "#00C777"), -1 != e.data.error.indexOf("自动登录密码异常") && d.set("Train_logined", {
                  islogined: !1,
                  time: (new Date).getTime()
                })
              } catch (e) {}
            }(i || C) && s.collectPoint({
              value: (i ? "0-" : "1-") + w,
              action: "zgtuigai-ddxqdengluye-clickdenglu"
            })
          },
          fail: function() {
            1 == t.isloading && wx.hideLoading(), console.log("核验页返回登录结果超时"), (h || "click" == F && 0 == m) && s.collectPoint({
              value: "1_登录接口异常",
              action: x
            }), c.recordLoginFail(v, "timeout"), r && r("fail")
          }
        };
        o.autoLoginRequest = wx.request(_)
      }(w, l)
  },
  delWordTC: function(e) {
    var t = e.split("。"),
      i = [];
    for (var a in t) - 1 == t[a].indexOf("同程") && "" != t[a] && i.push(t[a]);
    return i.join("。")
  },
  resetPassengerList: function() {
    d.remove("train.selectPassengerList"), d.remove("train.allPassengerList")
  },
  getIsUserLoginTimeOut: function() {
    var e = this.getTrainUser(),
      t = this.getTrainLogged(),
      i = !d.get("Train_logined");
    return !(!e || t || i)
  },
  loginsuccessFn: function(e, t, i) {
    var a = this.getTrainUser(),
      r = this.getTrainLogged();
    (a && a.username != e.username || !r) && this.resetPassengerList(), d.set("Train_trainUser", {
      username: decodeURIComponent(e.username),
      password: "**********",
      ownerName: i.passengerName,
      ownerCertNo: i.certNo,
      ownerCertType: i.certType
    }), d.set("Train_logined", {
      islogined: !0,
      time: (new Date).getTime()
    }), d.remove("train.hasLogOut12306ByUser"), d.remove("isActiveUserExit"), 0 == e.binding ? s.collectPoint({
      value: this.valueEvent ? this.valueEvent : "0",
      action: "12306login_succee"
    }) : s.collectPoint({
      value: "0",
      action: "12306login_zidongsuccee"
    }), this.sucSetLoc(e), t && t("success")
  },
  sucSetLoc: function(e) {
    if (e && e.username) {
      var t = "train_accountHistory";
      try {
        var i = {},
          a = d.get(t) || [];
        for (var r in a)
          if (a[r].userName == e.username) {
            i = a.splice(r, 1)[0];
            break
          } a.splice(0, 0, {
          userName: e.username,
          fullName: i.fullName || "",
          time: Date.now()
        }), d.set(t, a)
      } catch (e) {}
    }
  },
  logoutTrainUser: function(e) {
    1 === e && d.set("isActiveUserExit", "1"), d.set("train.hasLogOut12306ByUser", "logout"), this.storageLastLogin12306();
    var t = this.getTrainUser() || {};
    t.username && this.exit12306ByInterface(t.username), d.remove("Train_logined"), d.remove("Train_trainUser")
  },
  exit12306ByInterface: function(t, a) {
    var r = e.signParam({
      AccountName: t
    });
    wx.request({
      url: i.trainRoots.online + "KyfwAccountNotShow",
      data: r,
      method: "POST",
      header: {
        "content-type": "application/x-www-form-urlencoded"
      },
      success: function(e) {
        a && a(!0, e)
      },
      fail: function(e) {
        a && a(!1, e)
      }
    })
  },
  storageLastLogin12306: function() {
    var e = this.getTrainUser();
    e && e.username && d.set("train_last12306UserName", e.username)
  },
  getMemberid: function(t) {
    r.getUnionid((function(a) {
      var r = (wx.tcUtil.getUser() || {}).openId || d.get("tongcheng.openid"),
        n = d.get("tongcheng.memberid");
      n ? t && t(n, r, a) : o.requestData({
        url: i.newmemberId,
        data: e.signParam({}),
        success: function(e) {
          e.data.data && 0 != e.data.data.MemberId ? (d.set("tongcheng.memberid", e.data.data.MemberId), t && t(e.data.data.MemberId, r, a)) : (d.set("tongcheng.memberid", ""), t && t("", r, a))
        }
      })
    }))
  }
};