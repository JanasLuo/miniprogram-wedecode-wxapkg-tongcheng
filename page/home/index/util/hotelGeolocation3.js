var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../@babel/runtime/helpers/slicedToArray"),
  r = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = require("../../../../@babel/runtime/helpers/classCallCheck"),
  a = require("../../../../@babel/runtime/helpers/createClass"),
  s = (e(require("../../../../util/regenerator-runtime")), e(require("../../../../util/common"))),
  o = require("../store/index"),
  u = 0,
  c = [],
  l = 0,
  h = 0,
  p = function() {
    function e(t, n, r, a) {
      if (i(this, e), this.defineP(), this.hotelActive = t, n && n.useFakeResult && n.fakeResult) {
        this.useFakeResult = !0;
        var s = n.fakeResult;
        s = !s.cityId || !s.cityName || s.id && s.name ? s : this.convertResult2(s), this.fakeResult = s
      } else this.useFakeResult = !1, this.fakeResult = null;
      this.sponsor = r || null, this.locType = a, this.option = n || {}
    }
    var p, v, d;
    return a(e, [{
      key: "defineP",
      value: function() {
        this.events = [], this.successCallBack = null, this.hotelActive = 0, this.useFakeResult = !1, this.fakeResult = null, this.sponsor = null, this.locType = "", this.locData = {
          init: !0
        }, this.option = {}
      }
    }, {
      key: "start",
      value: (d = r(t().mark((function e(r) {
        var i, a, s, p, v, d, f, m, y, k, g, b, w, R, x;
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (l++, this.appendEvent("开始定位", this.sponsor), e.prev = 1, this.appendEvent("tab", this.hotelActive), !this.useFakeResult) {
                e.next = 6;
                break
              }
              return e.next = 5, this.toUseFakeResult(r);
            case 5:
              return e.abrupt("return", void this.appendEvent("使用虚结果", ""));
            case 6:
              if (this.successCallBack = r, c.push(r), console.log("------ 开始定位 ---------", u), 0 === u) {
                e.next = 8;
                break
              }
              return e.abrupt("return");
            case 8:
              return u = 1, i = wx.tn.getShadowInstance(), a = 3 == this.hotelActive ? {
                getInlandPoiConfig: {
                  extendParams: {
                    isMinsu: 1
                  }
                }
              } : {}, 11 == this.locType || 21 == this.locType || 31 == this.locType || 41 == this.locType ? (a.force = !0, a.skipAuthGuide = !0, a.initiative = !0) : (a.skipAuthGuide = !0, a.initiative = !1), s = function() {
                return new Promise((function(e, t) {
                  setTimeout((function() {
                    t("超时10秒")
                  }), 1e4), i.getLocationInfo(a).then((function(t) {
                    e(t)
                  })).catch((function(e) {
                    t(e)
                  }))
                }))
              }, p = 2 == o.commonVm.getEntrance(), v = 0, d = this.option || {}, f = d.auto, p && f && !h && ((y = this.getPreloadLocInfo()) && (v = Date.now() - y.time), null === (m = wx.trace) || void 0 === m || m.ev("homeLocationStart")), k = Date.now(), e.next = 16, i.$utils.to(s());
            case 16:
              if (g = e.sent, b = n(g, 2), w = b[0], R = b[1], k = Date.now() - k, this.locData = {
                  _id: l,
                  res: w,
                  err: R,
                  t: k
                }, console.log("原始数据", k, w, R), p && f && !h && (h = 1, setTimeout((function() {
                  var e, t, n, r = wx.trace.hash,
                    i = null === (e = r.getBackgroundFetchData) || void 0 === e ? void 0 : e.t,
                    a = null === (t = r.onBackgroundFetchData) || void 0 === t ? void 0 : t.t,
                    s = null === (n = r.homeLocationStart) || void 0 === n ? void 0 : n.t,
                    u = v,
                    c = k,
                    l = w && w.lat && w.lng ? 1 : 0;
                  o.commonVm.ubtEvent("", "酒店", "酒店自动定位耗时", {
                    a: i,
                    b: a,
                    c: s,
                    d: u,
                    e: c,
                    f: l
                  })
                }))), !w) {
                e.next = 27;
                break
              }
              return u = 2, x = this.convertResult2(w), console.log("转换后数据", x), e.next = 26, this.useResult(x, w);
            case 26:
              return e.abrupt("return", e.sent);
            case 27:
              return e.abrupt("return", (u = 3, this.appendEvent("引导开启权限失败", ""), void this.useResult(null)));
            case 30:
              e.prev = 30, e.t0 = e.catch(1), this.appendEvent("异常", e.t0), console.log("catch", e.t0), this.useResult(null), o.commonVm.throwErr(e.t0);
            case 33:
              return e.prev = 33, this.endEvent(), e.finish(33);
            case 36:
            case "end":
              return e.stop()
          }
        }), e, this, [
          [1, 30, 33, 36]
        ])
      }))), function(e) {
        return d.apply(this, arguments)
      })
    }, {
      key: "getPreloadLocInfo",
      value: function() {
        var e = wx.tcUtil.get(wx.comPreConfig, "wxParams") || {},
          t = null,
          n = e.latitude || "",
          r = e.longitude || "",
          i = 1e3 * e.timestamp || 0;
        return n && r && i && (t = {
          lat: n,
          lng: r,
          time: i
        }), t
      }
    }, {
      key: "convertResult2",
      value: function(e) {
        if (!e) return e;
        var t = 0 === e.type ? 0 : 1,
          n = "gcj02" == e.coordType ? 0 : "wgs84" == e.coordType ? 1 : "",
          r = {
            lat: e.lat,
            lng: e.lng,
            coordType: e.coordType,
            coord: n,
            name: e.cityName,
            id: e.cityId,
            address: e.address || "",
            fromType: 1,
            type: 0,
            attachment: e.attachment,
            isOutLand: e.isOutLand,
            currentPage: e.currentPage || "",
            brand: e.brand || "",
            time: e.time || Date.now()
          };
        if (1 === t) {
          var i = "1" == e.isgat;
          Object.assign(r, {
            isgat: i ? 1 : 0,
            type: i ? 0 : 1,
            countryCode: ("澳大利亚" === e.nation ? "AU" : e.countryCode) || "",
            countryName: e.countryName || ""
          })
        }
        return r
      }
    }, {
      key: "useResult",
      value: (v = r(t().mark((function e(n, r) {
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.abrupt("return", new Promise((function(e) {
                try {
                  for (console.log("location queue", c.length); c.length;) {
                    var t = c.shift();
                    t && t(n, r)
                  }
                } catch (e) {
                  o.commonVm.throwErr(e)
                }
                u = 0, e(null)
              })));
            case 1:
            case "end":
              return e.stop()
          }
        }), e)
      }))), function(e, t) {
        return v.apply(this, arguments)
      })
    }, {
      key: "toUseFakeResult",
      value: (p = r(t().mark((function e(n) {
        var r = this;
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.abrupt("return", new Promise((function(e) {
                var t = null;
                try {
                  "function" == typeof n && (t = n(r.fakeResult, r.fakeResult))
                } catch (e) {
                  o.commonVm.throwErr(e)
                }
                e(t)
              })));
            case 1:
            case "end":
              return e.stop()
          }
        }), e)
      }))), function(e) {
        return p.apply(this, arguments)
      })
    }, {
      key: "appendEvent",
      value: function(e, t) {
        try {
          !e && (e = ""), this.events.push({
            pn: e || "",
            pv: null == t ? "" : t
          })
        } catch (e) {}
      }
    }, {
      key: "endEvent",
      value: function() {
        try {
          var e = (this.events || []).map((function(e) {
            var t = e.pv + "";
            return e.pn + (t ? ":" + t : "")
          })).join("^");
          this.trackFlow(e)
        } catch (e) {}
      }
    }, {
      key: "trackFlow",
      value: function(e) {
        var t = "";
        try {
          t = "^" + JSON.stringify(this.locData)
        } catch (e) {}
        s.default.ev("page/home/index/index", 2e3, "919定位结果", e + t, "微信同程入口-小程序-酒店", "酒店")
      }
    }]), e
  }();
exports.default = p;