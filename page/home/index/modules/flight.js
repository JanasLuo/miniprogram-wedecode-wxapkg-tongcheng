var e = require("../../../../@babel/runtime/helpers/defineProperty"),
  t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../../../util/common"),
  i = require("../store/index.js"),
  r = require("../store/index"),
  o = getApp(),
  l = i.flightVm.storage;

function u(e) {
  if (null == e) return new Date(NaN);
  if ("number" == typeof e) return new Date(e);
  var t = String(e).trim();
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(t)) {
    var n = t.replace(/^(\d{4})-(\d{2})-(\d{2})/, "$1/$2/$3");
    return new Date(n)
  }
  return new Date(t)
}
module.exports = {
  data: {
    mileageCountdown: {},
    showMileageCountdown: !1,
    mileageAB: "Z",
    mileageValue: 0,
    mileagePopId: "",
    flightMileageInfo: {},
    flightMileageCountdown: {},
    showFlightMileageCountdown: !1
  },
  methods: {
    getMileageInfo: function() {
      var e = this;
      return n(t().mark((function r() {
        return t().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              "1019" != o.globalData.scene && e.getShadowScreen({
                active: 1,
                agreeon: ["$lichengzhicong$"]
              }).then(function() {
                var r = n(t().mark((function n(r) {
                  var o, s, c, g;
                  return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        if (null == r || !r.MileageValue) {
                          t.next = 4;
                          break
                        }
                        e.handleMileageTag(r), i.flightVm.setStorage({
                          mileageInfo: r
                        }), t.next = 11;
                        break;
                      case 4:
                        if (null == (o = l.mileageInfo || {}) || !o.MileageValue) {
                          t.next = 11;
                          break
                        }
                        if (s = o.MileageExpiredTime, c = o.serverTimeDiff, g = Date.now() + c, !(Math.floor((u(s) - new Date(g)) / 1e3) <= 0)) {
                          t.next = 10;
                          break
                        }
                        return t.abrupt("return", (clearInterval(e.timer), e.setData({
                          showMileageCountdown: !1
                        }), void i.flightVm.setStorage({
                          mileageInfo: null
                        })));
                      case 10:
                        e.handleMileageTag(o);
                      case 11:
                        (null == r ? void 0 : r.mileageMoney) > 0 && (0, a.ev)("/page/home/index/index", "2000", "里程角标", "^曝光^".concat(r.mileageMoney, "^"), "微信同程入口-首页-小程序", "机票");
                      case 12:
                      case "end":
                        return t.stop()
                    }
                  }), n)
                })));
                return function(e) {
                  return r.apply(this, arguments)
                }
              }());
            case 1:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    },
    handleMileageTag: function(e) {
      var i = this;
      return n(t().mark((function n() {
        var r, o, l, u;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!((r = Math.floor(e.MileageValue / 200)) > 0)) {
                t.next = 7;
                break
              }
              return t.next = 4, i.getABResult("20251211_lichengdaojishi");
            case 4:
              o = t.sent, i.setData({
                mileageAB: o,
                mileageValue: r,
                mileagePopId: e.IndexId
              }), ("A" == o || "C" == o) && (l = e.MileageExpiredTime, u = e.serverTimeDiff, i.mileageCountdown(u, l)), (0, a.ev)("/page/home/index/index", "2000", "查询角标", "^曝光^类型:普通里程^活动id:".concat(e.IndexId, "^标签分流:").concat(o, "^一级tab名称:国内^优惠金额:").concat(r, "^  "), "微信同程入口-首页-小程序", "机票");
            case 7:
            case "end":
              return t.stop()
          }
        }), n)
      })))()
    },
    _startCountdown: function(t) {
      var n, a = this,
        i = t.timeDiff,
        r = t.endTime,
        o = t.timerKey,
        l = t.showKey,
        s = t.countdownKey,
        c = t.onEnd,
        g = function() {
          return Math.floor((u(r).getTime() - (Date.now() + i)) / 1e3)
        },
        d = g();
      if (this[o] && (clearInterval(this[o]), this[o] = null), d <= 0) return this.setData((e(n = {}, l, !1), e(n, s, {
        time: "00:00",
        status: 0
      }), n)), void(c && c());
      this.setData(e({}, l, !0));
      var f = "",
        m = -1,
        h = function() {
          var t;
          if ((d = g()) <= 0) return a[o] && (clearInterval(a[o]), a[o] = null), a.setData((e(t = {}, l, !1), e(t, s, {
            time: "00:00",
            status: 0
          }), t)), void(c && c());
          var n = function(e) {
              if (e > 86400) return {
                timeStr: "".concat(Math.floor(e / 86400), "天内有效"),
                status: 1
              };
              if (e >= 3600) return {
                timeStr: "".concat(Math.floor(e / 3600), "小时内有效"),
                status: 2
              };
              var t = Math.floor(e / 60),
                n = e % 60;
              return {
                timeStr: "".concat(String(t).padStart(2, "0"), "分").concat(String(n).padStart(2, "0"), "秒"),
                status: 0
              }
            }(d),
            i = n.timeStr,
            r = n.status;
          i === f && r === m || (f = i, m = r, a.setData(e({}, s, {
            time: i,
            status: r
          })))
        };
      h(), this[o] = setInterval(h, 1e3)
    },
    mileageCountdown: function(e, t) {
      this._startCountdown({
        timeDiff: e,
        endTime: t,
        timerKey: "timer",
        showKey: "showMileageCountdown",
        countdownKey: "mileageCountdown",
        onEnd: function() {
          return i.flightVm.setStorage({
            mileageInfo: null
          })
        }
      })
    },
    flightMileageCountdown: function(e, t) {
      var n = this;
      this._startCountdown({
        timeDiff: e,
        endTime: t,
        timerKey: "flightMileageTimer",
        showKey: "showFlightMileageCountdown",
        countdownKey: "flightMileageCountdown",
        onEnd: function() {
          return n.setData({
            flightMileageInfo: {}
          })
        }
      })
    },
    getFlightMileage: function() {
      var e = this;
      r.commonVm.ajax4({
        url: "https://wx.17u.cn/homemarketapi/aggregator/index",
        data: {
          method: "flight_btnoverlaytag"
        },
        timeout: 3e3,
        success: function(t) {
          var n, i = t.data,
            r = wx.tcUtil.get(i, "Data.flight_btnoverlaytag") || {},
            o = Object.prototype.hasOwnProperty.call(r, "abVer"),
            l = Object.prototype.hasOwnProperty.call(r, "abHit");
          if (!o && !l || "A" == r.abVer && !!r.abHit || (r = {}), e.setData({
              flightMileageInfo: r
            }), null !== (n = r) && void 0 !== n && n.actEndTime) {
            var s = u(i.ServerTime).getTime() - Date.now(),
              c = Date.now() + s,
              g = u(r.actEndTime).getTime();
            if (g > c) {
              var d, f, m, h, v;
              g - c < 864e6 ? e.flightMileageCountdown(s, r.actEndTime) : e.setData({
                showFlightMileageCountdown: !1,
                flightMileageCountdown: {
                  time: "00:00",
                  status: 0
                }
              });
              5 == r.memberRestriction || r.memberRestriction;
              var w = "";
              5 == r.memberRestriction ? w = r.userTags.join(",") : 6 == r.memberRestriction && (w = "".concat((null === (d = r) || void 0 === d ? void 0 : d.prophetScene) || "", ",").concat((null === (f = r) || void 0 === f ? void 0 : f.prophetUserTags) || "")), w && ",".concat(w), (0, a.ev)("/page/home/index/index", "2000", "查询角标", "^曝光^类型:即时里程^活动id:".concat((null === (m = r) || void 0 === m ? void 0 : m.code) || "", ",").concat(w, "^标签分流:").concat((null === (h = r) || void 0 === h ? void 0 : h.groupTag) || "", ";").concat((null === (v = r) || void 0 === v ? void 0 : v.abVer) || "", "^一级tab名称:国内^优惠金额:").concat(r.ljPrice || "", "^"), "微信同程入口-首页-小程序", "机票")
            } else e.getMileageInfo()
          } else e.getMileageInfo()
        },
        fail: function() {
          e.getMileageInfo()
        }
      })
    }
  }
};