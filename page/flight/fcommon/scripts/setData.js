var t = require("../../../../@babel/runtime/helpers/typeof");

function e(t, e) {
  Object.keys(e).forEach((function(n) {
    ! function(t, e, n) {
      var r = JSON.stringify(e).match(s);
      if (!r) return t;
      for (var i = t, o = 0, c = r.length; c > o; o++) {
        if (null == i[r[o]]) {
          if (o + 1 === c) {
            i[r[o]] = n;
            break
          }
          i[r[o]] = /\d+/.test(r[o + 1]) ? [] : {}
        } else if (o + 1 === c) i[r[o]] = n;
        else {
          var f = /\d+/.test(r[o + 1]) ? "Array" : "object";
          "Array" !== f || Array.isArray(i[r[o]]) ? "object" === f && "object" !== a(i[r[o]]) && (i[r[o]] = {}) : i[r[o]] = []
        }
        i = i[r[o]]
      }
    }(t, n, e[n])
  }))
}

function n(t) {
  -1 === o.indexOf(t) && 1 === o.push(t) && c(r)
}

function r() {
  var t = void 0,
    e = o;
  for (o = []; t = e.pop();) i(t)
}

function i(t) {
  var e = t._pendingStates,
    n = {};
  e.forEach((function(t) {
    n = Object.assign(n, t)
  })), t._pendingStates = [];
  var r = void 0,
    i = t._pendingCallbacks;
  i && i.length && (r = [].concat(function(t) {
    if (Array.isArray(t)) {
      for (var e = 0, n = Array(t.length); e < t.length; e++) n[e] = t[e];
      return n
    }
    return Array.from(t)
  }(i)), i.length = 0), t.setData(n, (function() {
    for (; r && r.length;) r.shift().call(t)
  }))
}
require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
  return t(e)
} : function(e) {
  return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
};
exports.syncData = e, exports.enqueueRender = n;
var o = [],
  s = /[^.,\s\[\]\'\"]+/g,
  c = function(t) {
    for (var e, n = arguments.length, r = Array(n > 1 ? n - 1 : 0), i = 1; n > i; i++) r[i - 1] = arguments[i];
    t = "function" == typeof t ? (e = t).bind.apply(e, [null].concat(r)) : t, wx.nextTick ? wx.nextTick(t) : t()
  };
module.exports = {
  $setData: function(t, r) {
    if (t) {
      var i = wx.tcUtil.getApp().globalData.tqZipAB || "Z";
      if (!["A", "B", "C"].includes(i)) return this.setData(t, r);
      e(this.data, t), this._pendingStates = this._pendingStates ? this._pendingStates : [], this._pendingStates.push(t)
    }
    "function" == typeof r && (this._pendingCallbacks = this._pendingCallbacks || []).push(r), n(this)
  }
};