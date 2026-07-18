require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e
}

function n(e) {
  if (Array.isArray(e)) {
    for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
    return n
  }
  return Array.from(e)
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function a(r, i) {
        try {
          var o = t[r](i),
            c = o.value
        } catch (e) {
          return void n(e)
        }
        return o.done ? void e(c) : Promise.resolve(c).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var r = require("../../common/js/api/common"),
  i = require("../../common/js/util.js"),
  o = ["blockTrainCoupon", "HkTrain12306Switch", "sameTrainConfig", "20240717_kkb15toubu", "fftraceIdOpen", "20250403_youhuiPrice"],
  c = {
    "20251114_noBianjieEntrance": [],
    "20251203_hx12306yjgoup": ["B"],
    "20250820_HXCCXQtest": [],
    "20260227_HXB15TTgrab": ["A", "B", "C"],
    "20260416_noGrab": ["A"],
    "20251216_norenlianheyan": [],
    "20260528_HXGrabDesk": ["A"],
    "20260527_WXhxolderseat": ["A"]
  },
  u = {
    "20251216_jpyhbqjh": [],
    "20260414_giftpack_abtest_wx": ["A"],
    "20260507_gnmxyhjgc1": ["A"]
  },
  s = ["hxSplitConfig", "hxPrebookConfig"],
  h = {
    Book15_Share_Config: "Book15_Share_Config",
    Back_Login_Config: "Back_Login_Config",
    Month_Card_Config: "Month_Card_Config"
  },
  l = {
    "20251114_noBianjieEntrance": ["A", "B", "C", "D"]
  },
  b = {
    "20251114_noBianjieEntrance": ["A", "B", "C", "D"],
    "20260513_KTbutieganzhi": ["A"]
  };
module.exports = Behavior({
  data: {
    hxSplitConfig: !0,
    hxPrebookConfig: !0,
    abValueCache: {},
    Book15_Share_Config: null,
    Back_Login_Config: 0
  },
  methods: {
    getAllAbAndSwitch: function(t) {
      var i = this;
      return a(e().mark((function a() {
        var h, f, g, B;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              h = o, e.t0 = t, e.next = "TT" === e.t0 || "TTT" === e.t0 ? 4 : "TB" === e.t0 || "BT" === e.t0 ? 6 : "FT" === e.t0 || "TF" === e.t0 ? 8 : "FF" === e.t0 ? 10 : 12;
              break;
            case 4:
              return h = [].concat(o, n(Object.keys(c)), s), e.abrupt("break", 12);
            case 6:
              return h = [].concat(o, n(Object.keys(l))), e.abrupt("break", 12);
            case 8:
              return h = [].concat(o, n(Object.keys(b))), e.abrupt("break", 12);
            case 10:
              return h = [].concat(o, n(Object.keys(u))), e.abrupt("break", 12);
            case 12:
              return e.next = 14, (0, r.getUnionConfig)({
                keys: h,
                raw: !0
              }, !0);
            case 14:
              if (e.t1 = e.sent, e.t1) {
                e.next = 17;
                break
              }
              e.t1 = {};
            case 17:
              if (f = e.t1, g = f.data || {}, getApp().globalData.hx_abAndSwitch_cache = {
                  page: "page/mergeTrain/wisdomtravel/book1_5/book1_5",
                  srvtime: g && g.srvtime ? g.srvtime : Date.now(),
                  iTrainSwitch: g && g.iTrainSwitch && g.iTrainSwitch || {},
                  keys: [].concat(n(h))
                }, !g.iTrainSwitch) {
                e.next = 26;
                break
              }
              return e.next = 23, i.getAllCommonConfig(t);
            case 23:
              return B = e.sent, e.next = 26, i.setConfig(B, g.iTrainSwitch);
            case 26:
            case "end":
              return e.stop()
          }
        }), a, i)
      })))()
    },
    getAllCommonConfig: function(t) {
      var i = this;
      return a(e().mark((function a() {
        var o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              o = [], e.t0 = t, e.next = "TT" === e.t0 || "TTT" === e.t0 ? 4 : 6;
              break;
            case 4:
              return o = [].concat(n(Object.keys(h))), e.abrupt("break", 6);
            case 6:
              return e.next = 8, (0, r.getCommonConfig)({
                key: o
              });
            case 8:
              if (e.t1 = e.sent, e.t1) {
                e.next = 11;
                break
              }
              e.t1 = {};
            case 11:
              return c = e.t1, e.abrupt("return", c.data || {});
            case 13:
            case "end":
              return e.stop()
          }
        }), a, i)
      })))()
    },
    setConfig: function(t, n) {
      var r = this;
      return a(e().mark((function n() {
        var a, i, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              t && (a = {}, t.Book15_Share_Config && (a.Book15_Share_Config = t.Book15_Share_Config), i = r.setValueWithABKey("20251114_noBianjieEntrance", c), ["A", "C"].includes(i) && (a.Back_Login_Config = t.Back_Login_Config || 1), t.Month_Card_Config && (o = r.setValueWithABKey("20250820_HXCCXQtest", c), a.hxccxqtestAB = t.Month_Card_Config.includes(o)), r.setData(a));
            case 1:
            case "end":
              return e.stop()
          }
        }), n, r)
      })))()
    },
    setAllABAndSwitchWithType: function(t) {
      var n = this;
      return a(e().mark((function a() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              e.t0 = t, e.next = "TT" === e.t0 || "TTT" === e.t0 ? 3 : "TB" === e.t0 || "BT" === e.t0 ? 5 : "FT" === e.t0 || "TF" === e.t0 ? 7 : "FF" === e.t0 ? 9 : 12;
              break;
            case 3:
              return n.setABWithTT(t), e.abrupt("break", 12);
            case 5:
              return n.setABWithTB(), e.abrupt("break", 12);
            case 7:
              return n.setABWithFT(), e.abrupt("break", 12);
            case 9:
              return e.next = 11, n.setABWithFF();
            case 11:
              return e.abrupt("break", 12);
            case 12:
            case "end":
              return e.stop()
          }
        }), a, n)
      })))()
    },
    setABWithFF: function() {
      var t = this;
      return a(e().mark((function n() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return t.data.abValueCache.yhNewStyle = t.setValueWithABKey("20251216_jpyhbqjh", u), t.data.abValueCache.gnmxyhjgc1AB = t.setValueWithABKey("20260507_gnmxyhjgc1", u), e.next = 4, t.getClientABValue("20260525_kongkongB15service", ["A"]);
            case 4:
              a = e.sent, t.setData({
                abValueCache: t.data.abValueCache,
                kongkongB15service: a
              });
            case 6:
            case "end":
              return e.stop()
          }
        }), n, t)
      })))()
    },
    setABWithTT: function(e) {
      var t = this.setValueWithABKey("20251114_noBianjieEntrance", c);
      this.setData({
        hxSplitConfig: this.setValueWithSwitchKey("hxSplitConfig", !0),
        hxPrebookConfig: this.setValueWithSwitchKey("hxPrebookConfig", !0),
        noBianjieEntrance: t,
        noBianjieEntranceAB: ["B", "D"].includes(t),
        noBianjieEntranceYejianAB: this.setValueWithABKey("20251203_hx12306yjgoup"),
        hxB15TTGrab: "TT" == e && this.setValueWithABKey("20260227_HXB15TTgrab", c) && !this.setValueWithABKey("20260416_noGrab", c),
        norenlianheyanAB: this.setValueWithSwitchKey("20251216_norenlianheyan", "Z"),
        hxGrabDeskAB: this.setValueWithABKey("20260528_HXGrabDesk", c),
        wxOlderSeatAB: this.setValueWithABKey("20260527_WXhxolderseat", c)
      })
    },
    setABWithTB: function() {
      this.data.abValueCache.noBianjieEntrance = this.setValueWithABKey("20251114_noBianjieEntrance", l), this.setData({
        abValueCache: this.data.abValueCache
      })
    },
    setABWithFT: function() {
      this.data.abValueCache.noBianjieEntrance = this.setValueWithABKey("20251114_noBianjieEntrance", b), this.data.abValueCache.ftButieganzhiAB = this.setValueWithABKey("20260513_KTbutieganzhi", b), this.setData({
        abValueCache: this.data.abValueCache
      })
    },
    setValueWithSwitchKey: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = getApp().globalData.hx_abAndSwitch_cache || {},
        a = n.iTrainSwitch || {};
      return null != a[e] ? a[e] : t
    },
    setValueWithABKey: function(e, t) {
      var n = (getApp().globalData.hx_abAndSwitch_cache || {}).iTrainSwitch || {},
        a = (t || c)[e] || [];
      return a.length > 0 ? !!a.includes(n[e]) : n[e]
    },
    getABValue: function(n) {
      var r = this;
      return a(e().mark((function a() {
        var o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, i.getAbData)([n]);
            case 2:
              return o = e.sent, c = o[n] || "Z", r.setData(t({}, "abValueCache." + n, c)), e.abrupt("return", c);
            case 6:
            case "end":
              return e.stop()
          }
        }), a, r)
      })))()
    },
    getClientABValue: function(t) {
      var n = this,
        r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      return a(e().mark((function a() {
        var o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, i.getAbData)([t]);
            case 2:
              if (o = e.sent, c = o[t] || "Z", !(r.length > 0)) {
                e.next = 6;
                break
              }
              return e.abrupt("return", !!r.includes(c));
            case 6:
              return e.abrupt("return", c);
            case 7:
            case "end":
              return e.stop()
          }
        }), a, n)
      })))()
    }
  }
});