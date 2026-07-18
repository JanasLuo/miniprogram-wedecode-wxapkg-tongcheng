var t = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = t(require("../../../../util/common"));

function r(t, r, n, i, o) {
  var a = getCurrentPages() || [],
    u = (a[a.length - 1] || {}).route || "pageNo";
  e.default.ev(u, o || 2e3, n || "小程序报错", i, t || "小程序公共监控上报", r || "微信前端js报错")
}
var n = {
    isRandom: 1 === parseInt(100 * Math.random()),
    isSend: !1,
    arr: [],
    push: function(t) {
      !this.isSend && this.arr.push(t)
    },
    send: function() {
      var t = this.arr.length;
      t && !this.isSend && (this.arr.sort((function(t, e) {
        return e.time - t.time
      })), t > 10 && (this.arr.length = 10), this.arr.forEach((function(e) {
        return e.num = t
      })), this.isRandom && r("", "", "小程序同步API时间", JSON.stringify(this.arr)), this.isSend = !0)
    }
  },
  i = {};
["setStorage", "getStorage", "getNetworkType"].forEach((function(t) {
  return i[t] = function(t) {
    return function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return new Promise((function(r) {
        var n, i = null;
        try {
          e.success = function(t) {
            return n = t
          }, e.fail = function(t) {
            return i = t
          }, e.complete = function() {
            return r([i, n])
          }, wx[t](e)
        } catch (t) {
          r([t, n])
        }
      }))
    }
  }(t)
})), ["setStorageSync", "getStorageSync", "removeStorageSync"].forEach((function(t) {
  return i[t] = function(t) {
    return function() {
      var e;
      try {
        var i, o = Date.now();
        e = (i = wx)[t].apply(i, arguments), n.push({
          time: Date.now() - o,
          lsKey: arguments.length <= 0 ? void 0 : arguments[0],
          key: t
        })
      } catch (e) {
        r("", "", "", "".concat(t, " : ").concat(arguments.length <= 0 ? void 0 : arguments[0], " : ").concat(e))
      }
      return e
    }
  }(t)
})), i._apiTime = n;
var o = i;
exports.default = o;