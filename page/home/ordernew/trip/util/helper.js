var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  o = (e(require("../../../../../util/regenerator-runtime")), e(require("../../../../../util/util"))),
  i = e(require("../../../../../util/userInfo")),
  a = e(require("../util/tripApi")),
  s = e(require("../../../../../util/location")),
  c = e(require("../../../../../util/common")),
  u = require("../bury/index.js"),
  l = null,
  f = wx.tcUtil.getSystemInfoSync(),
  d = f.SDKVersion,
  p = {
    brand: f.brand,
    model: f.model,
    system: f.system
  },
  m = null,
  g = {
    isPC: !1,
    isPhone: !1
  };
module.exports = function() {
  function e(e, t, n, r, o, i) {
    try {
      (0, u.evtTrack)(e, "^".concat(t, "^").concat(n, "^").concat(JSON.stringify(r || {}), "^").concat(JSON.stringify(o || {}), "^").concat(JSON.stringify(i || {}), "^"))
    } catch (e) {}
  }

  function f() {
    return new Promise((function(e, t) {
      i.default.getUnionid((function(t, n, r, o) {
        a.default.wxUserInfo && (t = a.default.wxUserInfo.unionId, n = a.default.wxUserInfo.openId, o = a.default.wxUserInfo.sectoken), e({
          openId: n,
          unionId: t,
          sectoken: o
        })
      }), (function(e) {
        t(e)
      }))
    }))
  }

  function h() {
    return new Promise((function(e) {
      m ? e(m) : wx.getSystemInfo({
        success: function(t) {
          var n = t.platform;
          "windows" == n || "mac" == n ? g.isPC = !0 : g.isPhone = !0, "devtools" === n ? (m = "ios", e("ios")) : (m = n, e(n)), console.log("---platform---\x3e", n)
        },
        fail: function(t) {
          m = "", e("")
        }
      })
    }))
  }
  return {
    isPC: function() {
      return g.isPC
    },
    isProdEnv: function() {
      return __wxConfig && "release" === __wxConfig.envVersion
    },
    compareVersion: function(e) {
      return c.default.compareVersion(d, e)
    },
    getDeviceOsInfo: h,
    getQueryString: function(e, t) {
      var n = new RegExp("(^|&)" + e + "=([^&]*)(&|$)", "i"),
        r = (t ? "?" + t : "?").substring(1).match(n);
      return r && r[2] ? decodeURIComponent(r[2]) : ""
    },
    _getLocation: function(e) {
      return new Promise((function(t, n) {
        wx.getSetting({
          success: function(n) {
            if (((n || {}).authSetting || {})["scope.userLocation"]) {
              e = e || {};
              var r = Object.assign({
                cache: 600,
                type: "gcj02",
                isHighAccuracy: !0,
                highAccuracyExpireTime: 3e3
              }, e);
              r.callback = function(e) {
                var n = {
                  lon: e && e.longitude || "",
                  lat: e && e.latitude || ""
                };
                n.lon && n.lat || (n = {});
                var r = wx.tcUtil.get(e, "detail.address_reference.landmark_l2.location", {});
                r.lng && r.lat || (r = {}), l = {
                  localLon: r.lng || n.lon || "",
                  localLat: r.lat || n.lat || "",
                  localCityName: e.Name || "",
                  localCityId: e.Id || e.cityId || "",
                  localAddress: "",
                  localAddressDetail: ""
                }, t(e), (0, u.evtTrack)("待出行-定位", "^poi:".concat(JSON.stringify(r), "^公共:").concat(JSON.stringify(n), "^"))
              }, s.default.location(r)
            } else t("")
          },
          fail: function(e) {
            t("")
          }
        })
      }))
    },
    handleWxJump: function(e) {
      e && (e = /^\//.test(e) ? e : "/".concat(e), /^\/page\/hotel\//gi.test(e) ? wx.elong_api.navigateTo({
        url: e
      }) : wx.navigateTo({
        url: e
      }))
    },
    formatTime: function(e) {
      if (e <= 0) return {
        dd: 0,
        hh: 0,
        mm: 0,
        ss: 0,
        sss: 0
      };
      var t = 36e5,
        n = 864e5,
        r = Math.floor(e / n);
      e %= n;
      var o = Math.floor(e / t);
      e %= t;
      var i = Math.floor(e / 6e4);
      return e %= 6e4, {
        dd: r,
        hh: o,
        mm: i,
        ss: Math.floor(e / 1e3),
        sss: e %= 1e3
      }
    },
    _fetchData: (v = r(n().mark((function i(s, c, u, d) {
      var m, g, v;
      return n().wrap((function(i) {
        for (;;) switch (i.prev = i.next) {
          case 0:
            if (c) {
              i.next = 2;
              break
            }
            return i.abrupt("return");
          case 2:
            return i.next = 4, r(n().mark((function e() {
              var t, r, o;
              return n().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.next = 2, f();
                  case 2:
                    return t = e.sent, r = encodeURIComponent(t.sectoken || ""), e.next = 6, h();
                  case 6:
                    return o = e.sent, e.abrupt("return", {
                      platform: "WX_MP",
                      accountSystem: 1,
                      secToken: r || "",
                      userToken: r || "",
                      userKey: t.unionId || "",
                      openId: t.openId || "",
                      osType: "ios" == o ? 1 : 0,
                      versionType: "ios" == o ? 1 : 0,
                      appVersion: getApp().appVersion,
                      "TC-PLATFORM-CODE": "WX_MP",
                      "TC-USER-TOKEN": r || "",
                      "TC-OS-TYPE": "ios" == o ? 1 : 0
                    });
                  case 8:
                  case "end":
                    return e.stop()
                }
              }), e)
            })))();
          case 4:
            if (i.t0 = i.sent, i.t0) {
              i.next = 7;
              break
            }
            i.t0 = "";
          case 7:
            return m = i.t0, s = s || {}, g = t({
              deviceInfo: p
            }, l || {}), Object.assign(s, g), Object.assign(m, d || {}), v = a.default.tripBaseUrl + c, i.abrupt("return", (0 === c.indexOf("http") && (v = c), new Promise((function(t, n) {
              o.default.requestData({
                url: v,
                method: u || "POST",
                data: s || {},
                timeout: 1e4,
                header: m,
                canDomainDemotion: !0,
                success: function(r) {
                  var o = r || {},
                    i = o.statusCode,
                    a = o.data,
                    s = void 0 === a ? {} : a,
                    c = s.code,
                    u = s.rspCode,
                    l = s.data;
                  200 !== i || 0 !== u && 0 !== c && 200 !== c ? (n(l), e("请求无结果", "返回2", v)) : l || v.indexOf("/footprintapi/travel/switchstate") > -1 ? t(l) : (n(l), e("请求无结果", "返回1", v))
                },
                fail: function(t) {
                  n(t), e("请求异常", "异常", v, m, s, t)
                }
              })
            }))));
          case 13:
          case "end":
            return i.stop()
        }
      }), i)
    }))), function(e, t, n, r) {
      return v.apply(this, arguments)
    }),
    _fetchUserinfo: f
  };
  var v
}();