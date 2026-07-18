function e(e) {
  return "function" == typeof e
}

function n() {
  if (!G) try {
    var e = wx.tcUtil.batchGetStorageSync(["tongcheng.unionid", "tongcheng.openid", "tongcheng.memberid1", "tongcheng.encryopenid", "tongcheng.aesOpenId", "tongcheng.aesUnionId", "elCardNo", "tongcheng.ticket", "elCardNoBindTime", "tongcheng.isNewVisitor"]);
    G = {
      unionId: e[0],
      openId: e[1],
      memberId: e[2],
      encryopenid: e[3],
      aesOpenId: e[4],
      aesUnionId: e[5],
      elCardNo: e[6],
      ticket: e[7],
      elCardNoBindTime: e[8]
    }, A = G.openId, M = G.unionId, N = G.memberId, q = G.encryopenid, j = G.aesUnionId, B = G.aesOpenId, E = G.elCardNo, V = G.ticket, F = G.elCardNoBindTime, G.unionId || setTimeout((function() {
      b || (b = require("common.js")), b.ev("page/home/index/index", 2e3, "无unionid新用户", "", "微信同程入口-首页-小程序", "公共")
    }), 500), (Z = !G.unionId || e[9] || !1) && wx.setStorage({
      key: "tongcheng.isNewVisitor",
      data: !0
    })
  } catch (e) {}
  return G
}

function t() {
  return (getApp() || wx.tcUtil.getApp() || {}).globalData || {}
}

function o(i, a) {
  if (A || (A = n().openId, q = n().encryopenid), A) {
    e(i) && i(A, q);
    var s = _.shift();
    s && o(s)
  } else {
    if (P) return void _.push(i);
    P = !0;
    try {
      if ("1154" == t().scene) return void("function" == typeof a && a({
        msg: "单页模式不支持登录"
      }));
      wx.login({
        success: function(e) {
          w.requestData({
            priority: 1,
            url: "https://wx.17u.cn/wechatappapi/wxUser/login",
            data: {
              code: e.code,
              scene: t().scene
            },
            canDomainDemotion: !0,
            method: "POST",
            success: function(n) {
              var a = n.header && (n.header.Date || n.header.date) || "";
              getApp() && a && (t().timedifference = 1 * new Date(a) - Date.now());
              var c = n.data.content || {};
              A = c.openId, q = c.encryOpenId, B = c.aesOpenId, "function" == typeof i && i(c.openId, c.encryOpenId), P = !1;
              var r = _.shift();
              r && o(r), c.sectoken && (t().TCsectoken = R = c.sectoken, t().TCsectokenOverTime = 1e3 * c.expts), c.unionId && (M = c.unionId, N = c.memberId, j = c.aesUnionId, wx.tcUtil.batchSetStorageSync([{
                key: "tongcheng.unionid",
                value: M
              }, {
                key: "tongcheng.memberid1",
                value: N
              }, {
                key: "tongcheng.aesUnionId",
                value: j
              }, {
                key: "tongcheng.openid",
                value: A
              }, {
                key: "tongcheng.encryopenid",
                value: q
              }, {
                key: "tongcheng.aesOpenId",
                value: B
              }])), c.openId || (b || (b = require("common.js")), b.ev("page/home/index/index", 2e3, "openid_none", e.code, "小程序公共监控上报", "接口数据监控"))
            },
            fail: function(n) {
              P = !1, "function" == typeof a && a(), b || (b = require("common.js")), b.ev("page/home/index/index", 2e3, "openid_fail", e.code, "小程序公共监控上报", "接口数据监控")
            }
          })
        },
        fail: function(e) {
          function n() {
            P = !1, "function" == typeof a && a(), b || (b = require("common.js")), b.ev("page/home/index/index", 2e3, "login_fail", e, "小程序公共监控上报", "接口数据监控")
          }
          wx.cloud ? r({
            success: function(e) {
              if (e.data.openId) {
                A = e.data.openId, q = e.data.encryOpenId, B = e.data.aesOpenId, "function" == typeof i && i(e.data.openId, e.data.encryOpenId), P = !1;
                var a = _.shift();
                a && o(a), e.data.sectoken && (t().TCsectoken = R = e.data.sectoken, t().TCsectokenOverTime = 1e3 * e.data.expts), e.data.unionId && (M = e.data.unionId, N = e.data.memberId, j = e.data.aesUnionId, wx.tcUtil.batchSetStorageSync([{
                  key: "tongcheng.unionid",
                  value: M
                }, {
                  key: "tongcheng.memberid1",
                  value: N
                }, {
                  key: "tongcheng.aesUnionId",
                  value: j
                }, {
                  key: "tongcheng.openid",
                  value: A
                }, {
                  key: "tongcheng.encryopenid",
                  value: q
                }, {
                  key: "tongcheng.aesOpenId",
                  value: B
                }]))
              } else n()
            },
            fail: n
          }) : n()
        }
      })
    } catch (e) {
      b || (b = require("common.js")), P = !1, "function" == typeof a && a(), b.ev("page/home/index/index", 2e3, "wxApi异常", {
        error: c(e),
        api: "getOpenid"
      }, "小程序公共监控上报", "微信前端js报错"), z++ < 2 && setTimeout((function() {
        o(i, a)
      }), 500)
    }
  }
}

function i(u, d) {
  var f = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
    g = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  2 == u && d._userobj_ && a(d._userobj_);
  var p = M,
    h = A,
    l = N;
  p && h && l || (p = M = M || n().unionId, h = A = A || n().openId, l = N = N || n().memberId, q = q || n().encryopenid, B = B || n().aesOpenId, j = j || n().aesUnionId);
  var m = t().TCsectoken || "",
    y = t().TCsectokenOverTime || 0,
    v = 0;
  if (getApp() && (v = t().timedifference), y && y - Date.now() - v <= 1e3 && (t().TCsectoken = m = R = "", t().TCsectokenOverTime = 0, b || (b = require("common.js")), b.ev("page/home/index/index", 2e3, "sectoken_overTime", y - Date.now() - v, "小程序公共监控上报", "接口数据监控")), p && m && (e(u) || 1 != u)) {
    e(u) && u(p, h, l, m);
    var I = O.shift();
    I && I.length && i(I[0], I[1], I[2], I[3])
  } else {
    if (D) {
      var x = [];
      return x.push(u), x.push(d), x.push(f), x.push(g), void O.push(x)
    }
    D = !0, P = !0;
    try {
      if ("1154" == t().scene) return void("function" == typeof d && d({
        msg: "单页模式不支持登录"
      }));
      wx.login({
        success: function(n) {
          w.requestData({
            priority: 1,
            url: "https://wx.17u.cn/wechatappapi/wxUser/login",
            data: {
              code: n.code,
              scene: t().scene
            },
            canDomainDemotion: !0,
            method: "POST",
            success: function(e) {
              var n = e.header && (e.header.Date || e.header.date) || "";
              getApp() && n && (t().timedifference = 1 * new Date(n) - Date.now());
              var a = e.data.content || {};
              A = a.openId, q = a.encryOpenId, J = a.tcRegister, B = a.aesOpenId, P = !1;
              var c = _.shift();
              if (c && o(c), a.sectoken && (t().TCsectoken = R = a.sectoken, t().TCsectokenOverTime = 1e3 * a.expts), a.unionId) {
                D = !1, M = a.unionId, N = a.memberId, j = a.aesUnionId, wx.tcUtil.batchSetStorageSync([{
                  key: "tongcheng.unionid",
                  value: M
                }, {
                  key: "tongcheng.memberid1",
                  value: N
                }, {
                  key: "tongcheng.aesUnionId",
                  value: j
                }, {
                  key: "tongcheng.openid",
                  value: A
                }, {
                  key: "tongcheng.encryopenid",
                  value: q
                }, {
                  key: "tongcheng.aesOpenId",
                  value: B
                }]), "function" == typeof u && u(a.unionId, A, a.memberId, a.sectoken);
                var r = O.shift();
                r && r.length && i(r[0], r[1], r[2], r[3])
              } else if (!a.unionId || !a.sectoken) {
                s(u, A, d, f, g);
                var p = "nopage";
                try {
                  var h = getCurrentPages() || [];
                  p = h[h.length - 1].route
                } catch (e) {}
                return b || (b = require("common.js")), b.ev(p, 2e3, "login_no_unionid", e, "小程序公共监控上报", "接口数据监控"), !1
              }
            },
            fail: function(n) {
              P = !1;
              var a = _.shift();
              a && o(a), D = !1;
              var c = O.shift();
              c && c.length && i(c[0], c[1], c[2], c[3]), g ? e(u) && u(M, A, N, t().TCsectoken || "") : e(d) && d()
            }
          })
        },
        fail: function(n) {
          function a() {
            D = !1, P = !1;
            var a = _.shift();
            a && o(a);
            var c = O.shift();
            c && c.length && i(c[0], c[1], c[2], c[3]), g ? e(u) && u(M, A, N, t().TCsectoken || "") : e(d) && d();
            var r = "nopage";
            try {
              var s = getCurrentPages() || [];
              r = s[s.length - 1].route
            } catch (e) {}
            b || (b = require("common.js")), b.ev(r, 2e3, "login_fail_unionid", n, "小程序公共监控上报", "接口数据监控")
          }
          wx.cloud ? r({
            success: function(e) {
              if (e.data.openId) {
                A = e.data.openId, q = e.data.encryOpenId, J = e.data.tcRegister, B = e.data.aesOpenId, P = !1;
                var n = _.shift();
                if (n && o(n), e.data.sectoken && (t().TCsectoken = R = e.data.sectoken, t().TCsectokenOverTime = 1e3 * e.data.expts), D = !1, e.data.unionId) {
                  M = e.data.unionId, N = e.data.memberId, j = e.data.aesUnionId, wx.tcUtil.batchSetStorageSync([{
                    key: "tongcheng.unionid",
                    value: M
                  }, {
                    key: "tongcheng.memberid1",
                    value: N
                  }, {
                    key: "tongcheng.aesUnionId",
                    value: j
                  }, {
                    key: "tongcheng.openid",
                    value: A
                  }, {
                    key: "tongcheng.encryopenid",
                    value: q
                  }, {
                    key: "tongcheng.aesOpenId",
                    value: B
                  }]), "function" == typeof u && u(e.data.unionId, A, e.data.memberId, e.data.sectoken);
                  var c = O.shift();
                  c && c.length && i(c[0], c[1], c[2], c[3])
                } else e.data.unionId || a()
              } else a()
            },
            fail: a
          }) : a()
        }
      })
    } catch (e) {
      b || (b = require("common.js")), P = !1, b.ev("page/home/index/index", 2e3, "wxApi异常", {
        error: c(e),
        api: "getUnionid"
      }, "小程序公共监控上报", "微信前端js报错"), K++ < 2 && setTimeout((function() {
        i(u, d, f, g)
      }), 500)
    }
  }
}

function a(e) {
  b || (b = require("common.js")), b.clearStorage(["tongcheng.unionid", "tongcheng.openid", "tongcheng.memberid1", "tongcheng.encryopenid", "tongcheng.aesOpenId", "tongcheng.aesUnionId"]), e = JSON.parse(decodeURIComponent(e)), M = e.unionId, A = e.openId, N = e.wxMemberId, q = e.encryOpenId, B = e.aesOpenId, j = e.aesUnionId, t().TCsectoken = e.sectoken, t().TCsectokenOverTime = Date.now() + 36e5, wx.setStorageSync("tongcheng.unionid", M), wx.setStorageSync("tongcheng.openid", A), wx.setStorageSync("tongcheng.memberid1", N), wx.setStorageSync("tongcheng.encryopenid", q), wx.setStorageSync("tongcheng.aesOpenId", B), wx.setStorageSync("tongcheng.aesUnionId", j), wx.isTestAccount = !0
}

function c(e) {
  var n = k,
    t = n.get(e, "reason.name", "") || n.get(e, "name", ""),
    o = n.get(e, "reason.stack") || n.get(e, "stack") || n.get(e, "reason.message") || n.get(e, "message") || e;
  return o && t && t.indexOf("Error") >= 0 ? o = t + "\n" + o : void 0
}

function r(e) {
  try {
    b || (b = require("common.js")), b.ev("page/home/index/index", 2e3, "login_cloud_AB", "A", "小程序公共监控上报", "接口数据监控"), 3 > W ? (W += 1, wx.cloud.init({
      env: "test-7ggeuo9ab5cdbefa",
      traceUser: !0
    }), wx.cloud.callFunction({
      name: "wxlogin",
      config: {
        env: ""
      },
      data: {
        type: "getSectoken",
        openId: A,
        unionId: M,
        aesOpenId: B,
        aesUnionId: j
      },
      success: function(n) {
        e.success({
          data: n.result || {}
        }), n.result.openId ? b.ev("page/home/index/index", 2e3, "login_cloud_success", "", "小程序公共监控上报", "接口数据监控") : b.ev("page/home/index/index", 2e3, "login_cloud_no_openid", n, "小程序公共监控上报", "接口数据监控")
      },
      fail: function(n) {
        e.fail(n), b.ev("page/home/index/index", 2e3, "login_cloud_fail", n, "小程序公共监控上报", "接口数据监控")
      }
    })) : e.fail({})
  } catch (n) {
    e.fail({})
  }
}

function s(n, a, c) {
  var r = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
    s = arguments[4];
  wx.getSetting && wx.getSetting({
    success: function(f) {
      if (f.authSetting && f.authSetting["scope.userInfo"]) wx.getUserInfo({
        success: function(e) {
          d(e, n, a, c);
          try {
            b || (b = require("common.js")), b.ev("page/home/index/index", 2e3, "nickName", e.userInfo.nickName, "首页", "公共")
          } catch (e) {}
        },
        fail: function(e) {
          u(n, a, c)
        }
      });
      else if (r) u(n, a, c);
      else {
        D = !1, P = !1;
        var g = _.shift();
        g && o(g);
        var p = O.length,
          h = O.splice(0, p);
        h.forEach((function(n, o) {
          n && !n[2] && (n[3] ? e(n[0]) && n[0](M, a, N, t().TCsectoken || "") : e(n[1]) && n[1](), delete h[o])
        })), h.forEach((function(e, n) {
          e && O.unshift(e)
        }));
        var l = O.shift();
        l && l.length && i(l[0], l[1], l[2], l[3]), s ? e(n) && n(M, a, N, t().TCsectoken || "") : e(c) && c()
      }
    },
    fail: function() {
      if (r) u(n, a, c);
      else {
        D = !1, P = !1;
        var d = _.shift();
        d && o(d);
        var f = O.shift();
        f && f.length && i(f[0], f[1], f[2], f[3]), s ? e(n) && n(M, a, N, t().TCsectoken || "") : e(c) && c()
      }
    }
  })
}

function u(n, t, o) {
  getApp().userInfo = function(i) {
    i.userInfo ? d(i, n, t, o) : (e(o) && o(), setTimeout((function() {
      if (O.length)
        for (; 0 < O.length;) {
          var n = O.shift();
          n && n.length && e(n[1]) && n[1](), 0 == O.length && (D = !1)
        } else D = !1
    }), 100)), $ = !1
  }, $ || ($ = !0, wx.navigateTo({
    url: "/page/home/userInfo/userInfo?type=1",
    success: function() {
      setTimeout((function() {
        getCurrentPages().filter((function(e) {
          return e && "page/home/userInfo/userInfo" == e.route
        })).length || wx.navigateTo({
          url: "/page/home/userInfo/userInfo?type=1",
          fail: function() {
            $ = !1
          }
        })
      }), 1200)
    },
    fail: function() {
      $ = !1
    }
  }))
}

function d(n, o, a, c) {
  w.requestData({
    priority: 1,
    url: x.unionId,
    data: {
      encryptData: n.encryptedData,
      openId: a,
      iv: n.iv,
      appIdMap: 2
    },
    method: "POST",
    success: function(r) {
      var s = n.header && (n.header.Date || n.header.date) || "";
      getApp() && s && (t().timedifference = 1 * new Date(s) - Date.now()), r.data.sectoken && (t().TCsectoken = R = r.data.sectoken, t().TCsectokenOverTime = 1e3 * r.data.expts), r.data && r.data.unionId ? (M = r.data.unionId, j = r.data.aesUnionId, wx.setStorageSync("tongcheng.unionid", r.data.unionId), wx.setStorageSync("tongcheng.aesUnionId", r.data.aesUnionId), "function" == typeof o && o(r.data.unionId, a, "", r.data.sectoken)) : e(c) && c(), D = !1;
      var u = O.shift();
      u && u.length && i(u[0], u[1], u[2], u[3])
    },
    fail: function(n) {
      e(c) && c(), D = !1;
      var t = O.shift();
      t && t.length && i(t[0], t[1], t[2], t[3])
    }
  })
}

function f(e, n) {
  return new Promise((function(t, o) {
    i((function(e, n, o) {
      "function" == typeof t && t({
        unionid: e,
        openId: n,
        memberid: o
      })
    }), (function(e) {
      "function" == typeof o && o(e)
    }), e, n)
  }))
}

function g(n, o) {
  return t().userInfo ? ("function" == typeof n && n(t().userInfo), !1) : void
  function(n, t, o) {
    U.getUserProfile(o).then((function(t) {
      e(n) && n(t)
    })).catch((function(n) {
      e(t) && t(n)
    }))
  }(n, o)
}

function p() {
  var e = t().hotelSessionToken || "";
  return X || (X = new Promise((function(n, o) {
    i((function(i, a) {
      w.$https({
        priority: 1,
        url: x.getsessionkey,
        canDomainDemotion: !0,
        data: {
          openId: a,
          unionId: i,
          aesOpenId: B,
          aesUnionId: j,
          sessionToken: e || ""
        },
        header: {
          sectoken: t().TCsectoken
        },
        method: "POST"
      }).then((function(i) {
        var a = (i || {}).Data || {},
          c = a.SessionKey;
        if (c) try {
          c != e && c && (t().hotelSessionToken = c), (!E && a.CardNo || E != a.CardNo) && (E = a.CardNo, wx.elong_api.setStorageSync("elCardNo", a.CardNo)), (!F && a.BindDate || F != a.BindDate) && (F = a.BindDate, wx.elong_api.setStorageSync("elCardNoBindTime", F)), "function" == typeof n && n(c, a.CardNo), X = ""
        } catch (e) {
          "function" == typeof o && o(e), X = ""
        } else "function" == typeof o && o(i), X = ""
      })).catch((function(e) {
        "function" == typeof o && o(e), X = ""
      }))
    }), (function(e) {
      "function" == typeof o && o(e || {}), X = ""
    }), !1)
  }))), X
}

function h(e) {
  C().shunt_report(e)
}

function l() {
  return H || (H = new Promise((function(e, o) {
    var i = wx.tcUtil.getSystemInfoSync();
    if (!wx.getPrivacySetting || wx.tcUtil.compareVersion(i.SDKVersion, "2.32.3") < 0) return t().PrivacyInfo = {
      agree: !0
    }, void e({
      agree: !0
    });
    var a = t().PrivacyInfo || {},
      c = a.hasOwnProperty("agree");
    n(), c || !Z ? (t().PrivacyInfo = {
      agree: !Z || a.agree
    }, setTimeout((function() {
      e(t().PrivacyInfo), H = ""
    }), 0)) : m((function(n) {
      t().PrivacyInfo = {
        agree: 0 != n
      }, e({
        agree: 0 != n
      }), 1 == n && (Z = !1, wx.setStorage({
        key: "tongcheng.isNewVisitor",
        data: !1
      })), H = ""
    }))
  }))), H
}

function m(e) {
  return L ? void e(L - 1) : void f().then((function(n) {
    var o = {
      unionId: n.unionid,
      openId: n.openId
    };
    J && (o.newUser = 1, J = 0), w.requestData({
      url: "https://wx.17u.cn/platformpubapi/userPrivacy/getPrivacy",
      data: o,
      method: "post",
      header: {
        "Content-Type": "application/json",
        sectoken: t().TCsectoken
      },
      timeout: 3e3,
      canDomainDemotion: !0,
      complete: function(n) {
        var t = wx.tcUtil.get(n, "data.content.agree", 3);
        console.log(t, "00000"), L = t + 1, e(t)
      }
    })
  })).catch((function() {
    e(3)
  }))
}

function y(e) {
  return new Promise((function(n, t) {
    i((function(t, o, i, a) {
      var c = {
        unionId: t,
        openId: o,
        oldUser: 1
      };
      e && (c.agree = 2 == e ? 1 : 0), w.requestData({
        url: "https://wx.17u.cn/platformpubapi/userElder/getInfo",
        data: c,
        method: "post",
        header: {
          "Content-Type": "application/json",
          sectoken: a
        },
        complete: function(e) {
          n && n(e)
        }
      })
    }), (function(e) {
      n && n(e)
    }))
  }))
}
var v, I = require("./regenerator-runtime"),
  x = ((v = I) && v.__esModule, require("api.js")),
  w = require("util.js"),
  k = require("tcUtil.js"),
  S = {
    index: "/page/home/index/index"
  },
  T = null,
  C = function() {
    return !T && (T = require("abtesting.js").AB), new T
  },
  b = "",
  U = require("./userProfile"),
  O = [],
  D = !1,
  _ = [],
  P = !1,
  A = "",
  M = "",
  N = "",
  q = "",
  j = "",
  B = "",
  R = "",
  E = "",
  V = "",
  F = "";
wx.tcUtil.getUser = function() {
  return n(), {
    openId: A,
    unionId: M,
    memberId: N,
    encryOpenId: q,
    aesUnionId: j,
    aesOpenId: B,
    sectoken: R,
    elCardNo: E
  }
};
var G = "",
  Z = !1,
  z = 0,
  J = !1,
  K = 0,
  W = 0,
  $ = !1,
  X = void 0,
  H = "",
  L = "",
  Q = -1,
  Y = "Z",
  ee = "",
  ne = {},
  te = null;
module.exports = {
  getOpenid: o,
  getUnionid: i,
  getUnionidPromise: f,
  getMemberid: function(n, t) {
    i((function(o, i) {
      var a = (wx.tcfw.getStorageSync || wx.getStorageSync)("tongcheng.memberid");
      a && 0 != a ? e(t) && t(a, i, o) : ((n = JSON.parse(n)).unionId = o, n.openId = i, n.memberId = 0 == a ? "" : a, n = JSON.stringify(n), w.requestData({
        priority: 1,
        url: x.memberId,
        data: {
          para: n
        },
        success: function(n) {
          n.data.data && 0 != n.data.data.MemberId ? (wx.tcfw.setStorageSync("tongcheng.memberid", n.data.data.MemberId), e(t) && t(n.data.data.MemberId, i, o)) : (wx.tcfw.setStorageSync("tongcheng.memberid", ""), e(t) && t("", i, o))
        }
      }))
    }))
  },
  getNewMemberid: function(e, n, t) {},
  getUserInfo: function(e) {
    g(e)
  },
  getUserInfo1: g,
  getTcTicket: function(n) {
    var t = wx.tcfw.getStorageSync || wx.getStorageSync;
    (V = V || t("tongcheng.ticket") || "") ? e(n) && n(V): w.requestData({
      priority: 1,
      url: x.h5ticket,
      data: {
        unionid: M
      },
      success: function(t) {
        (V = t.data.TcTicket || "") && wx.tcfw.setStorageSync("tongcheng.ticket", V), e(n) && n(V)
      },
      fail: function(t) {
        e(n) && n(V)
      }
    })
  },
  getsessiontoken: function() {
    return new Promise((function(e, n) {
      var o = t().hotelSessionToken || "";
      o ? e(o) : p().then((function(n) {
        n && "function" == typeof e && e(n)
      })).catch((function(e) {
        "function" == typeof n && n(e)
      }))
    }))
  },
  getElongCardNo: function() {
    return new Promise((function(e, n) {
      (E = E || wx.elong_api.getStorageSync("elCardNo")) ? e({
        cardNo: E
      }): p().then((function(n) {
        E ? "function" == typeof e && e({
          cardNo: E
        }) : "function" == typeof e && e({
          errCode: 0
        })
      })).catch((function(n) {
        "function" == typeof e && e({
          errCode: 0
        })
      }))
    }))
  },
  checksessiontoken: p,
  getAbTesting: function(e, n, t) {
    return C().shunt_exp(e).then((function(e) {
      return "function" == typeof n && n(e), e
    }))
  },
  getWeABTest: function(e, n) {
    if (wx.getExptInfoSync) {
      var t = wx.getExptInfoSync(e);
      if (n) {
        var o = {};
        n.forEach((function(n, i) {
          var a = t[e[i]] || "";
          a && (o[n] = a)
        })), wx.tcValidate.isempty(o) || h(o)
      }
      return wx.tcValidate.isempty(t) || (b || (b = require("common.js")), b.ev(S.index, 2e3, "获取we分析实验", "" + JSON.stringify(t), "微信同程入口-首页-小程序", "公共")), t
    }
    return {}
  },
  initAbTest: function() {
    C().shunt_all()
  },
  getAbTestingFromCache: function(e, n) {
    C().shunt_exp_fromCache(e, n)
  },
  getAbTestingFromCacheSync: function(e) {
    return C().shunt_exp_fromCacheSync(e)
  },
  getAbTestingFromNet: function(e, n) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    C().shunt_exp_fromNet(e, n, t)
  },
  reportAbTest: h,
  clearABCache: function() {
    C().clearABCache()
  },
  checkTCsectoken: function() {
    b || (b = require("common.js"));
    try {
      wx.checkSession({
        success: function(e) {
          t().TCsectoken ? w.$https({
            url: x.checkstatus,
            header: {
              sectoken: t().TCsectoken
            },
            method: "POST",
            canDomainDemotion: !0
          }).then((function(e) {
            (e = e.data || {}).check || (b.ev("page/home/index/index", 2e3, "校验token失败", "^" + t().TCsectoken + "^校验接口返回false"), i(1, (function(e) {}), !1))
          })).catch((function(e) {
            b.ev("page/home/index/index", 2e3, "校验token失败", "^" + t().TCsectoken + "^校验接口请求失败^" + e), i(1, (function(e) {}), !1)
          })) : (b.ev("page/home/index/index", 2e3, "校验token失败", "不存在token"), i(1, (function(e) {}), !1))
        },
        fail: function(e) {
          b.ev("page/home/index/index", 2e3, "校验token失败", "wx.checkSession失败"), i(1, (function(e) {}), !1)
        }
      })
    } catch (e) {
      b.ev("page/home/index/index", 2e3, "wxApi异常", {
        error: c(e),
        api: "checkSession-fun"
      }, "小程序公共监控上报", "微信前端js报错")
    }
  },
  getOpenGId: function() {
    return new Promise((function(e, n) {
      setTimeout((function() {
        var i = t().shareTicket;
        i ? wx.getShareInfo({
          shareTicket: i,
          success: function(t) {
            o((function(o) {
              w.requestData({
                priority: 1,
                url: "https://wx.17u.cn/appapi/wxextend/getextendinfo",
                method: "POST",
                data: {
                  encryptedData: t.encryptedData,
                  openId: o,
                  iv: t.iv
                },
                success: function(t) {
                  (t = t.data || {}).openGId ? "function" == typeof e && e(t) : "function" == typeof n && n(t)
                },
                fail: function(e) {
                  "function" == typeof n && n(e)
                }
              })
            }), (function(e) {
              "function" == typeof n && n(e)
            }))
          },
          fail: function(e) {
            "function" == typeof n && n(e)
          }
        }) : "function" == typeof n && n({})
      }), 0)
    }))
  },
  checkWXsession: function() {
    return new Promise((function(e, n) {
      wx.checkSession({
        success: function(n) {
          "function" == typeof e && e()
        },
        fail: function(t) {
          wx.login({
            success: function(t) {
              w.requestData({
                url: "https://wx.17u.cn/wechatappapi/wxUser/login",
                data: {
                  code: t.code
                },
                canDomainDemotion: !0,
                method: "POST",
                header: {
                  "Content-Type": "application/json"
                },
                success: function(t) {
                  200 == t.statusCode ? "function" == typeof e && e() : "function" == typeof n && n()
                },
                fail: function(e) {
                  "function" == typeof n && n()
                }
              })
            },
            fail: function(e) {
              "function" == typeof n && n()
            }
          })
        }
      })
    }))
  },
  memberId: N,
  getPrivacyAuthorization: l,
  showPrivacyAuthorization: function(e) {
    return new Promise((function(n, o) {
      l(e).then((function(e) {
        e.agree ? (n && n({
          agree: !0
        }), "") : getApp().appGlobalEvent.emit("PrivacyAuthorization", (function(e) {
          console.log(e, "PrivacyAuthorEvent"), t().PrivacyInfo = {
            agree: "agree" == e.event
          }, n && n({
            agree: "agree" == e.event,
            click: !0
          }), "agree" == e.event && (Z = !1, wx.setStorage({
            key: "tongcheng.isNewVisitor",
            data: !1
          })), ""
        }))
      }))
    }))
  },
  getCareMode: function(e, n) {
    return ee || (ee = new Promise((function(e, o) {
      var i = (getApp() || {}).globalData || {},
        a = i.scene || n.scene,
        c = i.wallet || n.wallet;
      if (Q >= 0) return e && e({
        isCareMode: 1 == Q,
        careModeStatus: Q,
        abResult: Y
      }), void setTimeout((function() {
        ee = ""
      }), 0);
      if (i.isCareMode) return e && e({
        isCareMode: !0,
        careModeStatus: Q || 1,
        abResult: Y
      }), void setTimeout((function() {
        ee = ""
      }), 0);
      if (1019 != a || 1 != c) return e && e({
        isCareMode: !1,
        careModeStatus: 3,
        abResult: Y
      }), void setTimeout((function() {
        ee = ""
      }), 0);
      if (0 > Q) try {
        var r = (wx.tcfw.getStorageSync || wx.getStorageSync)("tc_careMode_status_new"),
          s = r.careModeStatus,
          u = r.abResult || "Z";
        s && (Q = s - 1, Y = u)
      } catch (e) {}
      if (Q >= 0) e && e({
        isCareMode: 1 == Q,
        careModeStatus: Q,
        abResult: Y
      }), setTimeout((function() {
        ee = ""
      }), 0), y().then((function(e) {}));
      else {
        var d = 0;
        try {
          d = wx.getAppBaseInfo().fontSizeScaleFactor
        } catch (e) {}
        d && d > 1.29 ? y().then((function(n) {
          if (wx.tcUtil.get(n, "data.isSucceed", !1)) {
            var o = wx.tcUtil.get(n, "data.content", {});
            Q = o.agree, Y = o.abResult || "Z", 0 != Q && 1 != Q || "A" != Y && "B" != Y || wx.setStorage({
              key: "tc_careMode_status_new",
              data: {
                careModeStatus: Q + 1,
                abResult: o.abResult || "Z"
              }
            }), t().isCareMode = 1 == Q, t().careModeAb = Y
          }
          e && e({
            isCareMode: 1 == Q,
            careModeStatus: Q,
            abResult: Y
          }), ee = ""
        })) : (e && e({
          isCareMode: !1,
          careModeStatus: Q,
          abResult: Y
        }), setTimeout((function() {
          ee = ""
        }), 0))
      }
    }))), ee
  },
  setCareMode: function(e) {
    y(e + 1), ("A" == Y || "B" == Y) && wx.setStorage({
      key: "tc_careMode_status_new",
      data: {
        careModeStatus: e + 1,
        abResult: Y || "Z"
      }
    }), Q = e, t().isCareMode = 1 == e
  },
  getMemberGrade: function(e) {
    return ne.grade && !e ? Promise.resolve(ne) : (te || (te = new Promise((function(e, n) {
      i((function(t, o, i, a) {
        w.requestData({
          url: "https://wx.17u.cn/wechatmypubapi/userInfo/getUserInfo",
          method: "post",
          header: {
            "Content-Type": "application/json",
            sectoken: a
          },
          data: {
            openId: o,
            unionId: t,
            aesOpenId: B,
            aesUnionId: j
          },
          success: function(t) {
            var o = t.data;
            o.isSucceed ? (ne = o.content || {}, e(ne)) : n(o), te = null
          },
          fail: function(e) {
            n(e), te = null
          }
        })
      }), (function(e) {
        n(e), te = null
      }))
    }))), te)
  },
  clearUser: function() {
    A = "", M = "", N = "", q = "", j = "", B = "", R = "", E = "", V = ""
  }
};