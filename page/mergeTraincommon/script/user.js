require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function i(e) {
  return function() {
    var i = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function r(n, o) {
        try {
          var a = i[n](o),
            s = a.value
        } catch (e) {
          return void t(e)
        }
        return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var t = require("../../traincommon/script/common.js"),
  r = "../../../util/",
  n = (require(r + "api.js"), require(r + "common.js")),
  o = require(r + "userInfo.js"),
  a = (require(r + "util.js"), require("../new/script/reqService.js").default),
  s = require("../new/script/api.js"),
  u = (require("../../traincommon/script/tools/wind"), require("../../traincommon/script/tools/bpoint")),
  c = require("../../traincommon/script/tCom.js"),
  l = getApp(),
  d = (require("../../../util/regenerator-runtime.js"), require("../new/script/enum.js").VerifyCode),
  g = require("../new/store/storage.js").storage,
  m = {
    lastTime: 0,
    promise: null
  };
module.exports = {
  newAutoLogin: function(e, i, t, r) {
    var n = g.get("tongcheng.memberid");
    e && n && this.newtrainlogin1({
      type: 3,
      username: e,
      password: "********",
      isloading: r || !1,
      directFlag: t && t.directFlag,
      orderSerialId: t && t.orderSerialId,
      isForceSuc: t && t.isForceSuc
    }, i, t)
  },
  loginedTime: 60,
  getTrainLogged: function() {
    var e = g.get("Train_loginedNew");
    return !!(e && e.time && (new Date).getTime() - e.time < 60 * this.loginedTime * 1e3) && e.islogined
  },
  getUnionIdAbs: function(t) {
    var r = this;
    return i(e().mark((function i() {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, a.apiGet(s.apiList.getUnionIdAbTest, {
              keyNames: Array.isArray(t) ? t.join("|") : t
            });
          case 2:
            return n = e.sent, e.abrupt("return", n || {});
          case 4:
          case "end":
            return e.stop()
        }
      }), i, r)
    })))()
  },
  isLimitTryAutoLogin: function() {
    var t = this;
    return i(e().mark((function i() {
      var r, n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = "limitAutoLogin", t._limitAutoLoginSwitchPromise || (t._limitAutoLoginSwitchPromise = t.getUnionIdAbs(r)), e.next = 4, t._limitAutoLoginSwitchPromise;
          case 4:
            return n = e.sent, e.abrupt("return", !!n[r]);
          case 6:
          case "end":
            return e.stop()
        }
      }), i, t)
    })))()
  },
  handleLimitAutoLogin: function(t) {
    var r = this;
    return i(e().mark((function i() {
      var n, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, r.isLimitTryAutoLogin();
          case 2:
            if (e.sent && !(["success", "fail"].indexOf(t) > -1)) {
              e.next = 6;
              break
            }
            return m.promise = null, e.abrupt("return");
          case 6:
            try {
              n = g.get("train_kyfwResultNew") || {}, o = n.code || "", -1 === ["LY0513000002"].indexOf(o) && (m.promise = null)
            } catch (e) {
              m.promise = null, u.pushEvent("handleLimitAutoLoginErr", String(e))
            }
          case 7:
          case "end":
            return e.stop()
        }
      }), i, r)
    })))()
  },
  getTrainLoggedWithAutologin: function(e) {
    var i = this;
    try {
      if (this.getTrainLogged()) return Promise.resolve(!0);
      if (!g.get("tongcheng.unionid")) return Promise.resolve(!1)
    } catch (e) {
      return u.pushEvent("handleLimitAutoLoginErr"), Promise.resolve(!1)
    }
    if (u.pushEvent("callTrainAutologin_all"), m.promise) {
      if (m.lastTime + 6e5 > Date.now()) return u.pushEvent("callTrainAutologin_intercept"), m.promise;
      m.promise = null
    }
    m.lastTime = Date.now();
    var t = new Promise((function(t, r) {
      i.newtrainlogin1({
        type: 6,
        username: "",
        password: "",
        isloading: !1,
        page: e || ""
      }, (function(e, r, n) {
        t("success" == e), i.handleLimitAutoLogin(e)
      }), {
        hideAlert: !0,
        scope: {
          data: {}
        }
      })
    }));
    return m.promise = t, t
  },
  getTrainUser: function() {
    return g.get("Train_trainUserNew") || null
  },
  recordLoginFail: function(e, i) {
    if (0 == e.binding) {
      var t = l.globalData.train || {};
      u.collectPoint({
        value: {
          failCode: i || "0",
          newUserVersion: t.newUserLoginPostponed,
          isNewUser: t.isNewUser,
          isCommuteUser: t._userFlag,
          commuteUserVersion: t.CommutersSkipTraininfo
        },
        action: "12306login_fail"
      })
    } else u.collectPoint({
      value: i || "0",
      action: "12306login_zidongfail"
    })
  },
  newtrainlogin1: function(e, i, t) {
    var r = t.scope,
      o = (t.sign, t.isForceSuc),
      m = this,
      F = e.type,
      f = e.fromHoubuVerify || !1,
      h = r.data.switchCountFlag,
      p = t.from;
    if (h) _ = e.username, x = e.password;
    else var v = g.get("Train_trainUserNew"),
      w = v ? v.username : "",
      L = v ? v.password : "",
      _ = e.username || w,
      x = e.password || L;
    if (0 == F || 3 == F || 5 == F) {
      if (wx.hideToast(), !_) return void(!t.hideAlert && n.alert("请输入12306账号", "", "", "", "", "", "", "#00C777"));
      if (_.length < 6) return void(!t.hideAlert && n.alert("用户名长度不能少于6个字符！", "", "", "", "", "", "", "#00C777"));
      if (/\s/.test(_)) return void(!t.hideAlert && n.alert("输入的用户名不能包含空格！", "", "", "", "", "", "", "#00C777"));
      if (!(/^[A-Za-z]{1}\w{0,29}$/.test(_) || /^((13[0-9])|(14[0-9])|(15[0-9])|(18[0-9])|(17[0-9])|(16[0-9])|(19[0-9]))\d{8}$/.test(_) || /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/i.test(_) || /^(((85[2|3])|886)-)\d{0,26}$/.test(_))) return void(!t.hideAlert && n.alert("登录名格式不正确，请重新输入!", "", "", "", "", "", "", "#00C777"));
      if (!x) return void(!t.hideAlert && n.alert("请输入12306密码", "", "", "", "", "", "", "#00C777"));
      if (x.length < 6) return void(!t.hideAlert && n.alert("密码长度不能少于6个字符", "", "", "", "", "", "", "#00C777"));
      if (/\s/.test(x)) return void(!t.hideAlert && n.alert("输入的密码不能包含空格！", "", "", "", "", "", "", "#00C777"))
    }
    1 == e.isloading && wx.showLoading({
        mask: !0
      }),
      function(r, h) {
        var v = {
          username: _,
          password: r
        };
        0 == F && (v.type = "login", v.binding = 0), (3 == F || 6 == F) && (v.type = "autoLogin"), e.captcha && (v.captcha = e.captcha), (e.mobileNo || e.MobileNo) && (v.mobile = e.mobileNo || e.MobileNo);
        var w = !1;
        e.register_requestId && (w = !0, v.register_requestId = e.register_requestId), e.merchant && (v.merchant = e.merchant), e.pageSource && (v.pageSource = e.pageSource), e.page && (v.page = e.page);
        var L = "new-12306denglu-clickdenglu";
        3 != F && g.remove("train_lastinfo"), t.autoLoginRequest = a.tRequest({
          url: s.apiList.loginIn,
          params: v
        }).then((function(a) {
          1 == e.isloading && wx.hideLoading();
          var s = e.fromRefund,
            h = e.fromChange,
            x = "1_其他";
          if (a) {
            var b = a,
              A = b.mobile;
            if (g.set("train_kyfwResultNew", b), 3 != F && 6 != F && (g.remove("Train_chooseConcatList"), g.remove("train_costumorList")), 6 == F && !a.success) return "trainDetail" === e.page && [d[1432], d[1429], d[1218]].includes(b.code) && !l.globalData.train.jumped_autologin_verify && g.set("train_detail_12306channel_verify_data", b), "hxBook15" === e.page && [d[1432], d[1429], d[1218]].includes(b.code) && !l.globalData._hxGoToVerify && g.set("hx_detail_12306channel_verify_data", b), void i("");
            var C = g.get("train_last12306UserNameNew"),
              D = b.success ? _ : b.username;
            if (C ? 5 != F && 3 != F && 0 != F && 6 != F || C == D || (g.remove("Train_chooseConcatList"), g.remove("train_costumorList"), g.set("train_last12306UserNameNew", D)) : g.set("train_last12306UserNameNew", D), (1 == t.routerFlag || 2 == t.routerFlag) && (b.success && ("-2" == b.mobileStatus || "-1" == b.mobileStatus) && g.set("train_detail_12306channel_verifymobile_data", {
                username: _,
                enPassword: r,
                data: b
              }), 2 != t.routerFlag || "LY0513000907" != b.code && "LY0513000908" != b.code && "LY0513000006" != b.code || g.set("train_detail_12306channel_verifymobile_data", {
                username: _,
                enPassword: r,
                data: b
              })), b.success || o) {
              if (o) return g.set("train_kyfwPhone", A || ""), void m.loginsuccessFn(v, i, b); - 1 == b.status || -2 == b.status ? ("click" == p && 0 == F || w) && (i && i("verifyId", b.status), u.collectPoint({
                value: "1_" + b.messsage,
                action: L
              })) : "-2" == b.mobileStatus || "-1" == b.mobileStatus ? (m.recordLoginFail(v, b.code), i && i("checkMobile", null, b), (w || "click" == p && 0 == F) && u.collectPoint({
                value: "1_" + b.code,
                action: L
              }), x = "1_手机号需核验") : (g.set("train_kyfwPhone", A || ""), m.loginsuccessFn(v, i, b), (w || "click" == p && 0 == F) && u.collectPoint({
                value: "0",
                action: L
              }), x = "0")
            } else if ("LY0513000007" == b.code && "click" == p && 0 == F) i && i("usernameIsInvalidPhone", null, b);
            else if ("LY0513000006" == b.code && "click" == p && 0 == F) i && i("newCheckMobile", null, b);
            else if ("LY0513000900" != b.code && "LY0513000907" != b.code && "LY0513000908" != b.code && "LY0513000909" != b.code || "click" != p || 0 != F)
              if ("verify" == p) i && i("verifyFail", b);
              else if ("1213" == b.code)(w || "click" == p && 0 == F) && u.collectPoint({
              value: "1_" + b.code,
              action: L
            }), m.recordLoginFail(v, b.code);
            else if ("LY0513000005" == b.code && "autoLogin" != v.type)(w || "click" == p && 0 == F) && u.collectPoint({
              value: "1_" + b.msgCode,
              action: L
            }), m.recordLoginFail(v, b.msgCode), i && i("pwdEdit", null, b);
            else if ("LY0513000907" == b.code && "click" == p && 0 == F) i && i("newCheckMobile", null, b);
            else if ("LY0513000006" != b.code || 0 != F || f)
              if ("LY0513000904" == b.code) s || h ? (i && i("logoffForRefundChange"), x = "1_账号已注销") : 0 == F && i && i("logoff");
              else {
                if ((w || "click" == p && 0 == F) && u.collectPoint({
                    value: "1_" + b.message,
                    action: L
                  }), m.recordLoginFail(v, b.message), i && i("exception", b), "LY0513000905" == b.code) return void(!t.hideAlert && n.alert(m.delWordTC(b.message), "", "", "", "", "", "", "#00C777"));
                if ("LY0513000006" == b.code && "click" == p && 0 == F) c.triggerCurrPageEvent("showLoginFail");
                else if ("LY0513000901" == b.code && "click" == p && 0 == F) c.triggerCurrPageEvent("showPassError");
                else if (!f || "LY0513000907" != b.code && "LY0513000908" != b.code && "LY0513000006" != b.code) {
                  if ("LY0513000902" == b.code && e._kpDemo) return;
                  if ("LY0513000913" == b.code && "click" == p) return;
                  b.feError && !t.hideAlert && n.alert(b.feError.message, "", "", "", "", "", "", "#00C777")
                }
              }
            else i && i("newCheckMobile", null, b);
            else i && i("newCheckMobile", null, b)
          } else {
            (w || "click" == p && 0 == F) && u.collectPoint({
              value: "1",
              action: L
            }), m.recordLoginFail(v, "noMsgCode");
            try {
              i && i("exception"), 3 == F && -1 != a.data.error.indexOf("身份信息进行核验") || 3 == F || !t.hideAlert && n.alert(m.delWordTC(a.data.error), "", "", "", "", "", "", "#00C777"), -1 != a.data.error.indexOf("自动登录密码异常") && g.set("Train_loginedNew", {
                islogined: !1,
                time: (new Date).getTime()
              })
            } catch (e) {}
          }(s || h) && u.collectPoint({
            value: (s ? "0-" : "1-") + x,
            action: "zgtuigai-ddxqdengluye-clickdenglu"
          })
        })).catch((function(t) {
          console.log(t), 1 == e.isloading && wx.hideLoading(), console.log("核验页返回登录结果超时"), (w || "click" == p && 0 == F) && u.collectPoint({
            value: "1_登录接口异常",
            action: L
          }), m.recordLoginFail(v, "timeout"), i && i("fail")
        }))
      }(x)
  },
  delWordTC: function(e) {
    var i = e.split("。"),
      t = [];
    for (var r in i) - 1 == i[r].indexOf("同程") && "" != i[r] && t.push(i[r]);
    return t.join("。")
  },
  getIsUserLoginTimeOut: function() {
    var e = this.getTrainUser(),
      i = this.getTrainLogged(),
      t = !g.get("Train_loginedNew");
    return !(!e || i || t)
  },
  loginsuccessFn: function(e, i, t) {
    g.set("Train_trainUserNew", {
      username: t.username || decodeURIComponent(e.username),
      password: "**********",
      ownerName: t.passengerName,
      ownerCertNo: t.certNo,
      ownerCertType: t.certType,
      ownerPhone: t.mobile,
      accountName: t.accountName || "",
      status: t.status
    }), g.set("Train_loginedNew", {
      islogined: !0,
      time: (new Date).getTime()
    }), g.remove("train.hasLogOut12306ByUser"), g.remove("isActiveUserExit"), 0 == e.binding ? u.collectPoint({
      value: "0",
      action: "12306login_succee"
    }) : u.collectPoint({
      value: "0",
      action: "12306login_zidongsuccee"
    }), this.sucSetLoc(e), i && i("success")
  },
  sucSetLoc: function(e) {
    if (e && e.username) {
      var i = "train_accountHistoryNew";
      try {
        var t = {},
          r = g.get(i) || [];
        for (var n in r)
          if (r[n].userName == e.username) {
            t = r.splice(n, 1)[0];
            break
          } r.splice(0, 0, {
          userName: e.username,
          fullName: t.fullName || "",
          time: Date.now()
        }), g.set(i, r)
      } catch (e) {}
    }
  },
  logoutTrainUser: function(e) {
    1 === e && g.set("isActiveUserExit", "1"), g.set("train.hasLogOut12306ByUser", "logout"), this.storageLastLogin12306();
    var i = this.getTrainUser() || {};
    i.username && this.exit12306ByInterface(i.username), g.remove("Train_loginedNew"), g.remove("Train_trainUserNew")
  },
  exit12306ByInterface: function(e, i) {
    t.signParam({
      AccountName: e
    }), a.tRequest({
      url: s.apiList.loginOut,
      params: {
        username: e
      }
    }).then((function(e) {
      i && i(!0, e)
    })).catch((function() {
      i && i(!1, res)
    }))
  },
  storageLastLogin12306: function() {
    var e = this.getTrainUser();
    e && e.username && g.set("train_last12306UserNameNew", e.username)
  },
  getMemberid: function(e) {
    o.getUnionid((function(i) {
      var t = (wx.tcUtil.getUser() || {}).openId || g.get("tongcheng.openid"),
        r = g.get("tongcheng.memberid");
      r ? e && e(r, t, i) : a.tRequest({
        url: s.apiList.getWxMemberId,
        params: {}
      }).then((function(r) {
        r && r.memberId ? (g.set("tongcheng.memberid", r.memberId), e && e(r.memberId, t, i)) : (g.set("tongcheng.memberid", ""), e && e("", t, i))
      })).catch((function() {
        g.set("tongcheng.memberid", ""), e && e("", t, i)
      }))
    }))
  }
};