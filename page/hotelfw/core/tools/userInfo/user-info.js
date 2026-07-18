var e = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  n = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  };
exports.__esModule = !0;
var t, o, i, r, s, a, u, c = require("../../common/listenHotelPageOrTab"),
  l = c.isHotelPage,
  d = c.isHotelPageOrTab;
wx.tn.regeneratorRuntime;
exports.userInfo = ((t = {})[Symbol.for("nocopy")] = !0, t._retryCount = 0, t.cleanAuthData = function() {
  return e(this, void 0, void 0, (function() {
    var e = this;
    return n(this, (function(n) {
      switch (n.label) {
        case 0:
          return [4, this.$service.request({
            method: "POST",
            url: "/api/sub/flow/home/cleanAuthCache",
            timeout: 5e3,
            retry: 1
          })];
        case 1:
          return n.sent(), ["AUTH_UNIONID", "tunionid", "topenid", "openid", "OpenId", "userProperty", "SessionToken"].forEach((function(n) {
            e.$api.removeCookie(n)
          })), ["sessiontoken", "cardno"].forEach((function(n) {
            e.$api.removeEStorage(n)
          })), getApp().globalData.hotelSessionToken = "", o = i = r = s = "", [2]
      }
    }))
  }))
}, t.login = function(t) {
  return e(this, void 0, void 0, (function() {
    var e, o, a, u, c, l, d, g, f;
    return n(this, (function(n) {
      switch (n.label) {
        case 0:
          return o = (e = this).$api, a = e.$utils, u = e.userInfo, (c = e.options) && c.noLogin ? [2] : (u.setElUnionId(), l = function(e) {
            return setTimeout((function() {
              return u.startHeartbeat()
            }), 0), {
              sessionToken: e,
              openid: i,
              unionid: r,
              cardno: s
            }
          }, d = o.getCookie("SessionToken") || o.getEStorage("sessiontoken") || a.get(getApp(), "globalData.hotelSessionToken", "") || o.getStorageSync("elong.sessiontoken") || "", o.getCookie("AUTH_UNIONID") ? [3, 2] : [4, u.getUnionid(t)]);
        case 1:
          n.sent(), n.label = 2;
        case 2:
          if (!r || !i) return [2, {
            errMsg: "登录失败，无法获取 unionid & openid"
          }];
          if (d && o.getEStorage("cardno") && !t) return [3, 9];
          n.label = 3;
        case 3:
          return n.trys.push([3, 5, , 9]), [4, u.getSessionToken(t)];
        case 4:
          return g = n.sent(), o.setCache("isAlreadyLoggedIn", !0), [2, l(g)];
        case 5:
          return f = n.sent(), u._retryCount < 10 ? (u._retryCount++, this.xlog("lib", {
            key: "login_retry",
            retryCount: u._retryCount,
            stack: f,
            key_isAlreadyLoggedIn: o.getCache("isAlreadyLoggedIn") || !1
          }), [4, a.sleep(3e3)]) : [3, 7];
        case 6:
          return n.sent(), [2, u.login(t)];
        case 7:
          return u._retryCount = 0, this.xlog("lib", {
            key: "login_fail",
            stack: f,
            key_isAlreadyLoggedIn: o.getCache("isAlreadyLoggedIn") || !1
          }), [2, Promise.reject({
            errorCode: "LOGIN_FAIL",
            errMsg: "登录失败",
            errInfo: f
          })];
        case 8:
          return [3, 9];
        case 9:
          return [2, l(d)]
      }
    }))
  }))
}, t.authLogin = function() {
  return u || (this.userInfo._retryCount = 0, (u = this.userInfo.login(!0)).finally((function() {
    u = null
  })), u)
}, t.getOpenId = function(e) {
  var n = this,
    t = function() {
      return {
        openId: i,
        openid: i
      }
    };
  return i ? Promise.resolve(t()) : this.userInfo.initOpenIdAndUnionId(e).then(t).catch((function(t) {
    if (e) throw n.xlog("lib", {
      key: "get_openid_fail",
      stack: t
    }), t
  }))
}, t.getOpenid = function(e) {
  return this.userInfo.getOpenId(e)
}, t.getUnionId = function(e) {
  var n = this,
    t = function() {
      return {
        unionId: r,
        openId: i,
        openid: i,
        memberId: o
      }
    };
  return r && i && o ? Promise.resolve(t()) : this.userInfo.initOpenIdAndUnionId(e).then(t).catch((function(t) {
    if (e) throw n.xlog("lib", {
      key: "get_unionid_fail",
      stack: t
    }), t
  }))
}, t.getUnionid = function(e) {
  return this.userInfo.getUnionId(e)
}, t.initOpenIdAndUnionId = function(e) {
  var n = this;
  return void 0 === e && (e = !0), this.$userInfo.getUnionid({
    isMust: e
  }).then((function(e) {
    o = e.memberId, i = e.openId, r = e.unionId;
    var t = n.$api,
      s = Date.now() + 31536e6;
    i && ["openid", "OpenId", "topenid"].forEach((function(e) {
      return t.setCookie(e, i, s)
    })), r && ["tunionid", "AUTH_UNIONID"].forEach((function(e) {
      return t.setCookie(e, r, s)
    }));
    var a = "encryptUnionId";
    if (!t.getEStorage(a)) {
      var u = wx.tn.AsyncModWrap.invokeMethod("encryptStr", r);
      u && t.setEStorage(a, u)
    }
  })).catch((function(t) {
    if (e) throw n.xlog("lib", {
      key: "init_openid_unionid_fail",
      stack: t
    }), t
  }))
}, t.getSessionToken = function(e) {
  var n = this;
  return e && this.$utils.set(getApp(), "globalData.hotelSessionToken", ""), this.$userInfo.getElSessionToken().then((function(t) {
    var o = t ? t.sessiontoken : "",
      i = n.$api;
    if (e && i.clearAllServiceCache(), o) {
      var r = i.getEStorage("elCardNo") || i.getStorageByMultiKeys(["elCardNo", "elong.elCardNo"]) || "",
        a = Date.now() + 2592e5;
      return i.setCookie("SessionToken", o, a), i.setEStorage("sessiontoken", o, a), r && 192928 != +r && (s = r, i.setEStorage("cardno", r)), o
    }
    throw new Error("获取 sessionToken 失败")
  })).catch((function(t) {
    if (e) throw n.xlog("lib", {
      key: "get_sessiontoken_fail",
      stack: t
    }), t
  }))
}, t.getUserInfo = function() {
  var e = this;
  return this.$userInfo.getUserProfile().catch((function(n) {
    throw e.xlog("lib", {
      key: "get_userinfo_fail",
      stack: n
    }), n
  }))
}, t.startHeartbeat = function() {
  try {
    var e = this.userInfo;
    clearTimeout(a);
    var n = wx.tn.lastPage || {};
    d(n.is) && (a = setTimeout((function() {
      return e.login()
    }), 18e4))
  } catch (e) {}
}, t.setElUnionId = function() {
  var e = this,
    n = e.$api,
    t = e.$utils,
    o = e.is,
    i = void 0 === o ? "" : o,
    r = e.options,
    s = void 0 === r ? {} : r,
    a = e.userInfo,
    u = n.getLaunchOptionsSync ? t.get(n.getLaunchOptionsSync(), "query.elUnionid") : "",
    c = s.elUnionid || u,
    d = n.getCache("elUnionid"),
    g = l(i),
    f = i.indexOf("booking/index") > -1,
    h = i.indexOf("booking-cart/index") > -1;
  return g && (f || h) && d ? void a.removeElUnionId() : void(!d && c && g && n.setCache("elUnionid", c))
}, t.removeElUnionId = function() {
  var e = this.$api;
  e.removeCache("elUnionid"), e.removeCookie("SessionToken"), ["tunionid", "AUTH_UNIONID"].forEach((function(n) {
    return e.removeCookie(n)
  }))
}, t.bindCtx = function(e) {
  return new Proxy(exports.userInfo, {
    get: function(n, t) {
      return "function" == typeof n[t] ? n[t].bind(e) : n[t]
    }
  })
}, t);