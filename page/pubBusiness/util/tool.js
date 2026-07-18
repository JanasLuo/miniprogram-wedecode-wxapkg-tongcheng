require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  if (Array.isArray(e)) {
    for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
    return r
  }
  return Array.from(e)
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(o, i) {
        try {
          var a = t[o](i),
            u = a.value
        } catch (e) {
          return void r(e)
        }
        return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.timeOfDayEnd = exports.imgUriFmt = exports.dot = exports.setPageLogData = exports.randomStr = exports.openUrl = exports.urlWithDepCity = exports.queryUrlStr = exports.setUrlParams = exports.djRequest = exports.groupBy = exports.getUserID = void 0;
var n, o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  i = require("../../../util/util"),
  a = (n = i) && n.__esModule ? n : {
    default: n
  },
  u = require("../config"),
  c = require("./storage"),
  s = require("../../../util/userInfo.js"),
  p = "",
  l = exports.getUserID = function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 5e3;
    return new Promise((function(t, r) {
      var n = null,
        o = !1,
        i = function(e) {
          o || (o = !0, n && (clearTimeout(n), n = null), p = e.unionId, t(e))
        },
        a = function(e) {
          o || (o = !0, n && (clearTimeout(n), n = null), r(e))
        };
      if (p) i({
        unionId: p
      });
      else {
        try {
          var u = wx.tcfw.getStorageSync("tongcheng.unionid");
          return void(u && i({
            unionId: u
          }))
        } catch (e) {
          m({
            level: "error",
            status: 500,
            category: "unionId.getStorage获取失败",
            module: "global"
          })
        }
        n = setTimeout((function() {
          o || (m({
            level: "error",
            status: 500,
            category: "unionId.getUnionid超时",
            module: "global"
          }), a(new Error("获取用户信息超时(" + e + "ms)")))
        }), e);
        try {
          s.getUnionid((function(e) {
            e ? i({
              unionId: e
            }) : a(new Error("获取到的unionId为空"))
          }), (function(e) {
            m({
              level: "error",
              status: 500,
              category: "unionId.getUnionid.fail",
              module: "global",
              content: e
            }), a(new Error("获取用户信息失败: " + e))
          }))
        } catch (e) {
          var c = e.message || e.toString();
          m({
            level: "error",
            status: 500,
            category: "userInfo.getUnionid调用异常",
            module: "global",
            content: c
          }), a(new Error("调用获取用户信息接口异常: " + c))
        }
      }
    }))
  },
  d = (exports.groupBy = function(e, t) {
    return e.map("function" == typeof t ? t : function(e) {
      return e[t]
    }).reduce((function(t, r, n) {
      return t[r] = (t[r] || []).concat(e[n]), t
    }), {})
  }, exports.djRequest = function() {
    var t = r(e().mark((function t(r) {
      var n, i, u;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r && r.url) {
              e.next = 2;
              break
            }
            return e.abrupt("return");
          case 2:
            if (n = wx.tcUtil.getPage(-1), -1 === r.url.indexOf("/vacation/webapp/")) {
              e.next = 15;
              break
            }
            return r.header = o({}, r.header || {}, {
              "Content-Type": "application/json",
              "X-Track-Page": n.pageLogId || ""
            }), e.prev = 5, e.next = 8, l();
          case 8:
            i = e.sent, u = i.unionId, r.header["X-Wechat-Token-U"] = u, e.next = 15;
            break;
          case 13:
            e.prev = 13, e.t0 = e.catch(5);
          case 15:
            if (!r.success || "function" != typeof r.success) {
              e.next = 19;
              break
            }
            a.default.requestData(r), e.next = 20;
            break;
          case 19:
            return e.abrupt("return", new Promise((function(e, t) {
              a.default.requestData(o({}, r, {
                success: function(t) {
                  var r = t.data;
                  e(r)
                },
                fail: function(t) {
                  e()
                }
              }))
            })));
          case 20:
          case "end":
            return e.stop()
        }
      }), t, void 0, [
        [5, 13]
      ])
    })));
    return function(e) {
      return t.apply(this, arguments)
    }
  }()),
  f = exports.setUrlParams = function(e, t) {
    for (var r in t) {
      var n = t[r];
      if (null != n && "" !== n)
        if (-1 === e.indexOf(r + "=") || e.indexOf(r + "=") === e.length - r.length - 1) e += (-1 === e.indexOf("?") ? "?" : "&") + r + "=" + n;
        else {
          var o = e.match(new RegExp(r + "=([^&]*)"));
          !o || null !== o[1] && "" !== o[1] && "null" !== o[1] && "undefined" !== o[1] || (e = e.replace(new RegExp(r + "=([^&]*)"), r + "=" + n))
        }
    }
    return e
  },
  g = exports.queryUrlStr = function(e, t) {
    var r = new RegExp("(^|\\?|&)" + e + "=([^\\?&#]*)(\\?|&|#|$)", "i"),
      n = (t || location.href).match(r);
    return n && n[2] ? decodeURIComponent(n[2]) : ""
  },
  v = exports.urlWithDepCity = function(e) {
    if (e.includes("/actgateway/act_csr/")) try {
      var t = (0, c.getStorageSync)("selectCity") || {
          cid: "321",
          cname: "上海"
        },
        r = t.cid,
        n = t.cname;
      g("src", e) || (e = f(e, {
        src: n
      })), g("srcid", e) || (e = f(e, {
        srcid: r
      }))
    } catch (e) {}
    return e
  },
  x = (exports.openUrl = function(e) {
    if (e) {
      var t = void 0;
      if ((e = v(e)).startsWith("/page")) t = e;
      else if ((e.startsWith("/tourism") || e.startsWith("/journey") || e.startsWith("/jolly") || e.startsWith("/youlun") || e.startsWith("/visa")) && (e = "" + u.baseURL + e), e.includes("//wx.17u.cn") || e.includes("//wx.t.17u.cn")) {
        var r = (0, c.getStorageSync)("journey_trackids") || {},
          n = r.outid,
          o = r.prmid,
          i = r.qdid,
          a = r.modid,
          s = r.refid,
          p = e + (e.indexOf("?") + 1 ? "&" : "?") + (e.includes("refid") ? "" : "refid=" + s);
        p = f(p, {
          outid: n,
          prmid: o,
          qdid: i,
          modid: a
        }), t = "/page/home/webview/webview?isSocket=pezde9teupfzdc1fr5bu9wxbjczibbic&src=" + encodeURIComponent(p)
      } else t = "/page/home/webview/webview?src=" + encodeURIComponent(e);
      wx.navigateTo({
        url: t
      })
    }
  }, exports.randomStr = function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 32,
      r = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
      n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    return r && (n += "0123456789"), [].concat(t(new Array(e))).map((function() {
      return n[Math.floor(Math.random() * n.length)]
    })).join("")
  }),
  h = (exports.setPageLogData = function(e) {
    var t = e.pageLogId,
      r = void 0 === t ? x(16) : t,
      n = e.options,
      o = void 0 === n ? {} : n,
      i = wx.tcUtil.getPage();
    i.pageLogId = r, i.options = Object.assign({}, i.options, o)
  }, function() {
    var t = r(e().mark((function t() {
      var r, n, o, i, a, u, c, s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {}, e.prev = 1, n = wx.tcUtil.getPage(), o = void 0, i = void 0, a = "", n ? (o = n.route, i = n.options, a = n.pageLogId || "") : (u = wx.getLaunchOptionsSync(), o = u.path, i = u.query, a = u.scene), r = {
              type: "webapp",
              channel: "mini",
              page: a,
              baseUrl: "/",
              uri: o,
              query: i ? "?" + wx.tcUtil.JsonToQuery(i) : ""
            }, e.next = 8, l();
          case 8:
            c = e.sent, s = c.unionId, r.unionId = s, r.session = s, e.next = 16;
            break;
          case 14:
            e.prev = 14, e.t0 = e.catch(1);
          case 16:
            return e.abrupt("return", r);
          case 17:
          case "end":
            return e.stop()
        }
      }), t, void 0, [
        [1, 14]
      ])
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }()),
  m = exports.dot = function() {
    var t = r(e().mark((function t() {
      var r, n, i, a, c, s, p = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = p.content, n = p.category, i = "performance" === n ? "P0" : "P2", a = Object.prototype.toString.call(r), (["[object Error]", "[object ErrorEvent]"].includes(a) || a.toLowerCase().includes("error")) && (r = {
              eventType: a,
              message: r.stack || r.message || ""
            }), e.next = 6, h();
          case 6:
            c = e.sent, s = o({
              env: "release" === u.ENV ? "product" : "stage"
            }, c, p, {
              content: r,
              priority: i
            }), d({
              method: "POST",
              url: "https://vacation" + ("release" === u.ENV ? "" : ".t") + ".17u.cn/fe/dot",
              data: s,
              success: function(e) {},
              fail: function(e) {
                console.error("日志上报失败：", e)
              }
            });
          case 9:
          case "end":
            return e.stop()
        }
      }), t, void 0)
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }();
exports.imgUriFmt = function(e) {
  var t = e.url,
    r = e.width,
    n = void 0 === r ? "" : r,
    o = e.height,
    i = void 0 === o ? "" : o,
    a = e.cut,
    u = void 0 !== a && a,
    c = e.tag,
    s = void 0 === c ? "ori" : c;
  return "string" != typeof t ? t : /(pic[345]\.40017\.cn|pavo\.elongstatic\.com)/gi.test(t) ? (t = t.replace("http://", "https://"), /pic\d+\.40017\.cn/.test(t) ? n || i ? (t = t.replace(/_(\d*)x(\d*)_(00|01|02|03)/gi, "")).replace(/\.(jpg|png|jpeg)$/gi, "_" + n + "x" + i + "_" + (u || n && i ? "00" : "02") + ".$1") : t : t.includes("pavo.elongstatic.com") ? t.replace(/(pavo\.elongstatic\.com\/i\/)(.*)(\/)/gi, "$1" + s + "$3") : t) : t
}, exports.timeOfDayEnd = function() {
  return new Date((new Date).toLocaleDateString()).getTime() + 864e5 - parseInt((new Date).getTime())
};