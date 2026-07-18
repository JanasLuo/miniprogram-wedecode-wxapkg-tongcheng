var e = require("../../../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../../../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.queryDishonestyList = exports.adjustPassNum = exports.switchHome = exports.backToPage = exports.scrollAssignArea = exports.jumpPassList = exports.jumpPassEdit = void 0;
var r, n = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        n = !0,
        o = !1,
        s = void 0;
      try {
        for (var i, a = e[Symbol.iterator](); !(n = (i = a.next()).done) && (r.push(i.value), !t || r.length !== t); n = !0);
      } catch (e) {
        o = !0, s = e
      } finally {
        try {
          !n && a.return && a.return()
        } finally {
          if (o) throw s
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  o = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  s = require("../../../../../../common/js/api/index.js"),
  i = exports.jumpPassEdit = function(e) {
    e = e || {};
    var t = {
      url: "/page/mergeTrain/wisdomsub/views/ffPassEdit/ffPassEdit?" + wx.tcUtil.JsonToQuery(e)
    };
    wx.navigateTo(t)
  },
  a = exports.jumpPassList = function(e) {
    e = e || {};
    var t = {
      url: "/page/mergeTrain/wisdomsub/views/ffPassList/ffPassList?" + wx.tcUtil.JsonToQuery(e)
    };
    wx.navigateTo(t)
  },
  u = exports.scrollAssignArea = function(e, t, r) {
    var o = wx.createSelectorQuery();
    o.select(e).boundingClientRect(), o.selectViewport().scrollOffset(), o.exec((function(e) {
      var o = n(e || [], 2),
        s = o[0],
        i = o[1];
      if (s && i) {
        var a = (s.top || 0) + (i.scrollTop || 0) - t;
        wx.pageScrollTo({
          scrollTop: a,
          duration: 200,
          complete: function() {
            r && r()
          }
        })
      } else r && r()
    }))
  },
  l = exports.backToPage = function(e) {
    var t = function(e) {
      var t = 0,
        r = getCurrentPages();
      if (r && r.length)
        for (var n = 0, o = r.length - 1; o > n; n++) {
          var s = r[n];
          if (wx.tcUtil.get(s, "route") === e) {
            t = o - n;
            break
          }
        }
      return t
    }(e);
    t > 0 ? wx.navigateBack({
      delta: t
    }) : this.switchHome({
      tab: 1
    })
  },
  c = exports.switchHome = function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    getApp().globalData.homeOptions = e, getApp().globalData.hometab = e.tab, wx.switchTab({
      url: "/page/home/index/index"
    })
  },
  f = exports.adjustPassNum = function(e, t, r) {
    return t > 2 * e && (t = 2 * e), r > e && (r = e), {
      adultNum: e,
      childNum: t,
      babyNum: r
    }
  },
  p = exports.queryDishonestyList = (r = function(e) {
    return function() {
      var t = e.apply(this, arguments);
      return new Promise((function(e, r) {
        return function n(o, s) {
          try {
            var i = t[o](s),
              a = i.value
          } catch (e) {
            return void r(e)
          }
          return i.done ? void e(a) : Promise.resolve(a).then((function(e) {
            n("next", e)
          }), (function(e) {
            n("throw", e)
          }))
        }("next")
      }))
    }
  }(e().mark((function t(r) {
    var n, o, i;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return n = r.map((function(e) {
            return {
              certNo: e.certNo,
              certType: e.certType,
              linkerName: e.linkerName
            }
          })), e.next = 3, (0, s.queryDishonesty)({
            passengerList: n
          });
        case 3:
          return o = e.sent, i = wx.tcUtil.get(o, "data.data.data.dishonestPersonList") || [], e.abrupt("return", i.filter((function(e) {
            return e.dishonest
          })) || []);
        case 6:
        case "end":
          return e.stop()
      }
    }), t, void 0)
  }))), function(e) {
    return r.apply(this, arguments)
  });
module.exports = {
  clone: function e(t) {
    var r;
    if ("object" == (void 0 === t ? "undefined" : o(t)))
      if (null === t) r = null;
      else if (t instanceof Array) {
      r = [];
      for (var n = 0, s = t.length; s > n; n++) r.push(e(t[n]))
    } else
      for (var i in r = {}, t) r[i] = e(t[i]);
    else r = t;
    return r
  },
  jumpPassEdit: i,
  jumpPassList: a,
  getFFPassName: function(e, t) {
    var r = e || {},
      n = r.linkerName,
      o = r.full_english_name,
      s = n || o;
    return 1 != t && 2 != t && (s = s || e.full_english_name), 2 != t && 13 != t && s || !o || (s = o), s
  },
  scrollAssignArea: u,
  backToPage: l,
  switchHome: c,
  adjustPassNum: f,
  queryDishonestyList: p
};