Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.TimeZone = void 0;
var e = require("../../../../@babel/runtime/helpers/construct"),
  t = require("../../../../@babel/runtime/helpers/classCallCheck"),
  i = require("../../../../@babel/runtime/helpers/createClass");

function n() {
  var e = wx.tcfw.getShadowInstance().$api,
    t = Date.now();
  return e.getCache("enableLocalTimeZone") ? t : t + (+e.getCache("serverTimeDiff") || 0)
}
var r = function() {
  function r() {
    t(this, r), this.DEFAULT_FORMAT = "YYYY-MM-DD HH:mm:ss", this.DEFAULT_TIME_ZONE_OFFSET = 0, this.LOCAL_GTM_NUM = 6e4, this.COMPUTE_TIMEZONE_OFFSET_NUM = 36e5, this[Symbol.for("nocopy")] = !0
  }
  return i(r, [{
    key: "_defaultDate",
    value: function() {
      return wx.tcDate(Date.now()).getTimezoneDate()
    }
  }, {
    key: "getClientDateObject",
    value: function() {
      for (var t = arguments.length, i = new Array(t), n = 0; n < t; n++) i[n] = arguments[n];
      return e(Date, i)
    }
  }, {
    key: "checkTimeZoneOffset",
    value: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      if (e < -12 || e > 14) throw new Error("时区偏移量必须在-12~14之间, 当前值: ".concat(e));
      return e
    }
  }, {
    key: "dateTimeIsValid",
    value: function(e) {
      var t = wx.tcDate(e).isValid();
      if (!t) throw new Error("日期时间非法, 当前值: ".concat(e));
      return t
    }
  }, {
    key: "getTimeZoneOffset",
    value: function() {
      return -wx.tcDate(n()).$zone
    }
  }, {
    key: "_getZoneTime",
    value: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.DEFAULT_FORMAT;
      return (t = t || this.DEFAULT_FORMAT) === Date ? e.toDate() : t === Number ? e.valueOf() : e.format(t)
    }
  }, {
    key: "_transformTimezone",
    value: function(e, t) {
      var i = e.getTime() + e.getTimezoneOffset() * this.LOCAL_GTM_NUM;
      return wx.tcDate(new Date(i + this.COMPUTE_TIMEZONE_OFFSET_NUM * t))
    }
  }, {
    key: "getTime",
    value: function(e) {
      e = e || this.DEFAULT_FORMAT;
      var t = wx.tcDate(n());
      return this._getZoneTime(t, e)
    }
  }, {
    key: "getTimeByTimeZone",
    value: function(e, t) {
      e = e || this.DEFAULT_TIME_ZONE_OFFSET, t = t || this.DEFAULT_FORMAT, this.checkTimeZoneOffset(e);
      var i = wx.tcDate(n()).toDate(),
        r = this._transformTimezone(i, e);
      return this._getZoneTime(r, t)
    }
  }, {
    key: "timeZoneConvert",
    value: function(e, t, i, n) {
      var r, a = this;
      if (e = e || this._defaultDate(), t = t || this.DEFAULT_TIME_ZONE_OFFSET, i = i || this.DEFAULT_TIME_ZONE_OFFSET, n = n || this.DEFAULT_FORMAT, this.dateTimeIsValid(e), [t, i].forEach((function(e) {
          return a.checkTimeZoneOffset(e)
        })), "number" == typeof e) {
        var o = e + this.COMPUTE_TIMEZONE_OFFSET_NUM * (i - t);
        r = wx.tcDate(o)
      } else r = this._transformTimezone(wx.tcDate(e).toDate(), i);
      return this._getZoneTime(r, n)
    }
  }, {
    key: "anyTimeDiff",
    value: function(e, t, i, n) {
      var r = this;
      e = e || this._defaultDate(), t = t || this.DEFAULT_TIME_ZONE_OFFSET, i = i || this._defaultDate(), n = n || this.DEFAULT_TIME_ZONE_OFFSET, [e, i].forEach((function(e) {
        return r.dateTimeIsValid(e)
      })), [t, n].forEach((function(e) {
        return r.checkTimeZoneOffset(e)
      }));
      var a = this.timeZoneConvert(e, t, 0, Date),
        o = this.timeZoneConvert(i, n, 0, Date);
      return wx.tcDate(a).diff(o)
    }
  }, {
    key: "isBefore",
    value: function(e, t, i, n) {
      return this.anyTimeDiff(e, t, i, n) < 0
    }
  }, {
    key: "isSame",
    value: function(e, t, i, n) {
      return 0 === this.anyTimeDiff(e, t, i, n)
    }
  }, {
    key: "isAfter",
    value: function(e, t, i, n) {
      return this.anyTimeDiff(e, t, i, n) > 0
    }
  }, {
    key: "isBetween",
    value: function(e, t, i, n, r, a) {
      return this.isBefore(e, t, r, a) && this.isAfter(e, t, i, n)
    }
  }]), r
}();
exports.TimeZone = r;