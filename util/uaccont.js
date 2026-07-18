function e(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(a, u) {
        try {
          var s = t[a](u),
            i = s.value
        } catch (e) {
          return void n(e)
        }
        return s.done ? void e(i) : Promise.resolve(i).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t, n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  r = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, n, r) {
      return n && e(t.prototype, n), r && e(t, r), t
    }
  }(),
  a = require("./regenerator-runtime"),
  u = (t = a) && t.__esModule ? t : {
    default: t
  },
  s = (require("./common.js"), require("./util.js")),
  i = require("userInfo.js"),
  o = function() {
    function t() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, t)
    }
    return r(t, [{
      key: "isBind",
      value: (a = e(u.default.mark((function e() {
        var t;
        return u.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, this.requestData("https://wx.17u.cn/xcxpubapi/pubmember/isbind");
            case 2:
              return t = e.sent, e.abrupt("return", t);
            case 4:
            case "end":
              return e.stop()
          }
        }), e, this)
      }))), function() {
        return a.apply(this, arguments)
      })
    }, {
      key: "requestData",
      value: function() {
        var t = e(u.default.mark((function e(t) {
          var r, a, i, o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return u.default.wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return o = o || {}, r = this, e.prev = 2, e.next = 5, this.getUnionId();
              case 5:
                return a = e.sent, console.log(a), e.next = 9, new Promise((function(e, u) {
                  s.requestData({
                    url: t,
                    header: {
                      "Content-Type": "application/json",
                      sectoken: a.sectoken,
                      wxapp: 0
                    },
                    data: n({
                      openId: a.openId,
                      unionId: a.unionId
                    }, o),
                    method: "POST",
                    success: function(t) {
                      var n = r.getResponseResult(t);
                      n ? e(n) : u(r.getResponseMessage(t))
                    },
                    fail: function(e) {
                      console.log(e), u("网络请求出错:" + t)
                    }
                  })
                }));
              case 9:
                return i = e.sent, e.abrupt("return", i);
              case 13:
                throw e.prev = 13, e.t0 = e.catch(2), e.t0;
              case 16:
              case "end":
                return e.stop()
            }
          }), e, this, [
            [2, 13]
          ])
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }()
    }, {
      key: "gotoBind",
      value: function() {
        var t = e(u.default.mark((function e(t) {
          return u.default.wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, this.isBind();
              case 2:
                if (!e.sent.IsBind) {
                  e.next = 7;
                  break
                }
                return e.abrupt("return", {
                  isBind: !0,
                  message: "already bound"
                });
              case 7:
                this.gotoBindPage(t);
              case 8:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }()
    }, {
      key: "sendCode",
      value: function() {
        var t = e(u.default.mark((function e(t) {
          var n;
          return u.default.wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, this.requestData("https://wx.17u.cn/xcxpubapi/pubmember/sendmessge", {
                  mobile: t
                });
              case 2:
                return n = e.sent, e.abrupt("return", {
                  success: n.IsSuccess,
                  message: n.ErrMsg
                });
              case 4:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }()
    }, {
      key: "gotoBindPage",
      value: function(e) {
        e = e || {}, wx.navigateTo({
          url: "/page/activetemplate/bindnew/index?bindoption=" + encodeURIComponent(JSON.stringify(e))
        })
      }
    }, {
      key: "bindWidthAuth",
      value: function() {
        var t = e(u.default.mark((function e(t) {
          var n;
          return u.default.wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (!(t && t.detail && t.detail && t.detail.encryptedData && t.detail.iv)) {
                  e.next = 9;
                  break
                }
                return e.next = 3, this.requestData("https://wx.17u.cn/xcxpubapi/pubmember/wxbind", {
                  encryptedData: t.detail.encryptedData,
                  iv: t.detail.iv,
                  code: t.detail.code
                });
              case 3:
                if (!(n = e.sent) || !n.IsSuccess) {
                  e.next = 8;
                  break
                }
                return e.abrupt("return", {
                  success: !0,
                  message: "",
                  mobile: n.Mobile
                });
              case 8:
                return e.abrupt("return", {
                  success: !1,
                  message: n && n.ErrMsg ? n.ErrMsg : "登录失败",
                  mobile: n.Mobile,
                  code: n.ErrCode
                });
              case 9:
                return e.abrupt("return", {
                  success: !1,
                  message: "登录失败"
                });
              case 10:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }()
    }, {
      key: "getUnionId",
      value: function() {
        var t = e(u.default.mark((function e() {
          return u.default.wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.abrupt("return", new Promise((function(e, t) {
                  i.getUnionid((function(t, n, r, a) {
                    e({
                      unionId: t,
                      openId: n,
                      memberId: r,
                      sectoken: a
                    })
                  }), (function() {
                    t("get unionid fail")
                  }), !0)
                })));
              case 1:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function() {
          return t.apply(this, arguments)
        }
      }()
    }, {
      key: "doBind",
      value: function() {
        var t = e(u.default.mark((function e(t, n) {
          var r;
          return u.default.wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, this.requestData("https://wx.17u.cn/xcxpubapi/pubmember/bind", {
                  mobile: t,
                  validateCode: n
                });
              case 2:
                return r = e.sent, e.abrupt("return", {
                  success: r.IsSuccess,
                  message: r.ErrMsg,
                  code: r.ErrCode
                });
              case 4:
              case "end":
                return e.stop()
            }
          }), e, this)
        })));
        return function(e, n) {
          return t.apply(this, arguments)
        }
      }()
    }, {
      key: "getResponseResult",
      value: function(e) {
        return e && e.data && e.data.Data ? e.data.Data : null
      }
    }, {
      key: "getResponseMessage",
      value: function(e) {
        return e && e.data ? e.data.Message : null
      }
    }]), t;
    var a
  }();
exports.default = o;