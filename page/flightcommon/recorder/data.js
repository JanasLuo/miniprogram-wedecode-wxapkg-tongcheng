function e(e) {
  if (Array.isArray(e)) {
    for (var r = 0, t = Array(e.length); r < e.length; r++) t[r] = e[r];
    return t
  }
  return Array.from(e)
}

function r(e) {
  if (!e) return -1;
  var r = (e || {}).__wxExparserNodeId__,
    t = getCurrentPages();
  return t.length && r ? t.findIndex((function(e) {
    return e && e.__wxExparserNodeId__ === r
  })) : -1
}

function t(e) {
  if (!e) return ["", "", -1, "", [-1, -1]];
  var t = e.route,
    o = e.is,
    n = t || o,
    i = g(e, "__type__", "");
  return [n, i, function(e) {
    return -1 === e || 0 > e - v ? -1 : e - v
  }("component" === i ? g(e, "__page__.__pageIndex__", -1) : r(e)), g(e, "__page__.is", ""), [g(e, "__componentIndex__", -1), g(e, "__relativeIndex__", -1)]]
}

function o(r) {
  var o = t(r),
    i = (r || {}).data,
    a = void 0 === i ? {} : i;
  a && n(["setData", Date.now(), ""].concat(e(o), [(0, c.cloneJson)(a)]))
}

function n(e) {
  x && l.record(e)
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.startPageIndex = exports.isRecording = exports.recordIns = void 0;
var i = Object.assign || function(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = arguments[r];
    for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o])
  }
  return e
};
exports.initData = function(a, s, d) {
  _ = !0, m || (m = !0, _ = !1, wx.onAppRoute((function(r) {
    if (_) _ = !1;
    else try {
      if (r) {
        var o = r.openType,
          i = void 0 === o ? "" : o,
          a = (r.path, getCurrentPages().length),
          s = getCurrentPages()[a - 1];
        if (!s) return;
        if (I.indexOf(s.route || s.is) > -1) return exports.isRecording = x = !1, void l.reset();
        var d = t(s);
        if (d[2] < 0) return exports.isRecording = x = !1, void l.reset();
        var p = (s || {}).data,
          u = void 0 === p ? {} : p;
        n(["route", Date.now(), i].concat(e(d), [(0, c.cloneJson)(u)]))
      }
    } catch (e) {
      console.log(e)
    }
  }))), exports.startPageIndex = v = r(a), exports.isRecording = x = !0;
  var u = t(a);
  n(["meta", Date.now(), ""].concat(e(u), [i({
    commitId: p.commitId,
    systemInfo: f() || {}
  }, d)])), n(["initPage", Date.now(), ""].concat(e(u), [""])), o(a)
}, exports.setRecording = function(e) {
  exports.isRecording = x = e
}, exports.getPageIndex = r, exports.getBaseInfo = t, exports.setDataInitAdd = function(e, r) {
  this.recording = !0, "component" === r && this.isRecorderInitAdd || (this.isRecorderInitAdd = !0, o(this))
}, exports.dataFirstAdd = o, exports.dataChangeAdd = function(r, o) {
  var i = t(r);
  n(["setData", Date.now(), ""].concat(e(i), [(0, c.cloneJson)(o)]))
}, exports.eventAdd = function(r, o) {
  if (r) {
    var i = t(o),
      a = r.type,
      s = void 0 === a ? "" : a;
    if (r.currentTarget, s && "scroll" === s) {
      var d = r.detail,
        c = void 0 === d ? {} : d,
        p = r.currentTarget,
        u = void 0 === p ? {} : p,
        g = c.scrollLeft,
        f = void 0 === g ? -1 : g,
        l = c.scrollTop,
        x = void 0 === l ? -1 : l,
        v = u.id,
        _ = void 0 === v ? "" : v;
      if (!_) return;
      var m = [Number.parseInt(f), Number.parseInt(x), _];
      if (m.indexOf(-1) > -1) return;
      n(["viewScroll", Date.now(), ""].concat(e(i), [m]))
    }
  }
}, exports.pageScrollAdd = function(r, o) {
  if (r) {
    var i = t(o);
    n(["pageScroll", Date.now(), ""].concat(e(i), [
      [r.scrollTop || 0]
    ]))
  }
}, exports.recorderAdd = n;
var a, s = require("./record"),
  d = (a = s) && a.__esModule ? a : {
    default: a
  },
  c = require("../util/utils"),
  p = require("../util/git"),
  u = wx.tcUtil,
  g = u.get,
  f = u.getSystemInfoSync,
  l = exports.recordIns = (0, d.default)({
    maxDataSize: 1e6,
    maxDelay: 30,
    resendTime: 3
  }),
  x = exports.isRecording = !1,
  v = exports.startPageIndex = -1,
  _ = !1,
  m = !1,
  I = ["page/home/index/index", "page/home/ordernew/order", "page/home/my/my", "page/home/mallshop/store/index", "page/iflight/flightList/pages/book1/book1", "page/home/webview/webview"];