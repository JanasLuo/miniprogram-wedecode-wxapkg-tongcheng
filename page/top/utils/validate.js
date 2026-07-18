Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = function() {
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
  t = function(e) {
    if (!e) return new Date;
    if (e instanceof Date) return new Date(e);
    if ("string" == typeof e && /^[0-9]+.?[0-9]*$/.test(e)) e *= 1;
    else if ("string" == typeof e && !/Z$/i.test(e)) {
      var t = e.match(/^(\d{4})-?(\d{1,2})-?(\d{0,2})[^0-9]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?.?(\d{1,3})?$/);
      if (t) return new Date(t[1], t[2] - 1, t[3] || 1, t[4] || 0, t[5] || 0, t[6] || 0, t[7] || 0)
    }
    return new Date(e)
  },
  n = function() {
    function n() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, n)
    }
    return e(n, [{
      key: "isChineseName",
      value: function(e) {
        return /^[\u4e00-\u9fa5]+$/i.test(e)
      }
    }, {
      key: "isSpecialChars",
      value: function(e) {
        return /^[`~!@#$^&*()=|{}':;',\\[\\].<>\/?~！@#￥……&*（）——|{}【】‘；：”“'。，、？%+_]+$/i.test(e)
      }
    }, {
      key: "compareTimeBetweenRange",
      value: function(e, n, r) {
        var i = t(e).getTime(),
          a = t(n).getTime();
        return r > parseInt((i > a ? i - a : a - i) / 1e3 / 60 / 60 / 24)
      }
    }]), n
  }();
exports.default = new n;