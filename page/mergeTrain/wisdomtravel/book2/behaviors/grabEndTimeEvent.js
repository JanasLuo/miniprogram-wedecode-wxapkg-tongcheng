var e = require("../../../../../@babel/runtime/helpers/typeof"),
  a = Object.assign || function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
    }
    return e
  },
  t = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(a) {
    return e(a)
  } : function(a) {
    return a && "function" == typeof Symbol && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : e(a)
  };
module.exports = Behavior({
  data: {
    grabDeadlineValue: 0,
    grabEndTime: {},
    grabDeadlineOptions: [],
    grabDeadlineContent: "",
    grabDeadlineSelectable: !1
  },
  methods: {
    resetGrabDeadlineState: function() {
      this.setData({
        grabDeadlineValue: 0,
        grabEndTime: {},
        grabDeadlineOptions: [],
        grabDeadlineContent: "",
        grabDeadlineSelectable: !1
      })
    },
    formatGrabDeadlineLabel: function(e) {
      var a = Number(e);
      return Number.isFinite(a) ? 60 > a ? "发车前" + a + "分钟" : "发车前" + a / 60 + "小时" : ""
    },
    getDefaultGrabDeadlineOptions: function() {
      var e = this;
      return [10, 20, 60, 120].map((function(a) {
        return {
          value: a,
          label: e.formatGrabDeadlineLabel(a),
          isDefault: 20 === a
        }
      }))
    },
    getFallbackGrabDeadlineOption: function() {
      return {
        value: 10,
        minute: 10,
        label: this.formatGrabDeadlineLabel(10),
        isDefault: !0
      }
    },
    normalizeGrabDeadlineConfig: function(e) {
      var n = this;
      return Array.isArray(e) && e.length ? e.map((function(e) {
        if (!e || "object" !== (void 0 === e ? "undefined" : t(e))) return null;
        var i = Array.isArray(e.minuteTimeList) ? e.minuteTimeList.map((function(e) {
          var t = Number(e && e.minute);
          return Number.isFinite(t) ? a({}, e, {
            value: t,
            minute: t,
            label: n.formatGrabDeadlineLabel(t)
          }) : null
        })).filter(Boolean).sort((function(e, a) {
          return e.value - a.value
        })) : [];
        return a({}, e, {
          level: Number(e.level),
          minuteTimeList: i
        })
      })).filter(Boolean) : []
    },
    parseDateTime: function(e) {
      if (!e) return 0;
      var a = new Date(String(e).replace(/-/g, "/")).getTime();
      return Number.isFinite(a) ? a : 0
    },
    getGrabDepartureTime: function() {
      var e = this.data,
        a = e.routes,
        t = void 0 === a ? [] : a,
        n = e.planInfo,
        i = void 0 === n ? {} : n,
        r = e.tg_Type,
        l = "TTT_BASE_BASE_G" === (this.data.options || {}).subType,
        u = l && i.grabSteps || [],
        o = Array.isArray(u) ? u.findIndex((function(e) {
          return Number(e) > 0
        })) : -1,
        b = o > -1 ? o + 1 : "TG_T" === r ? 1 : "T_T_TG" === r ? 3 : 2,
        s = i.trafficInfos || [];
      return ((l && o > -1 ? t[b - 1] : t.find((function(e) {
        return Number(e.stageNo) === b
      }))) || t[b - 1] || s[b - 1] || {}).fromDateTime || i.fromDateTime || ""
    },
    getDefaultGrabDeadlineValue: function() {
      var e = this.data.planInfo || {};
      if (e && e.isT_TG) {
        var a = this._grabDeadlineConfig || this.normalizeGrabDeadlineConfig(this.data.GrabOrderTimeList);
        if (this._grabDeadlineConfig = a, a.length) {
          var t = this.getGrabDepartureTime(),
            n = this.parseDateTime(t),
            i = n ? n - Date.now() : 0,
            r = i > 0 ? Math.floor(i / 6e4) : 0,
            l = i > 0 ? i / 36e5 : 0,
            u = null;
          r >= 0 && 10 > r ? u = a.find((function(e) {
            return 4 === e.level
          })) : r >= 10 && 30 > r ? u = a.find((function(e) {
            return 5 === e.level
          })) : r >= 0 && 60 > r ? u = a.find((function(e) {
            return 6 === e.level
          })) : l >= 1 && 3 > l ? u = a.find((function(e) {
            return 1 === e.level
          })) : l >= 3 && 168 > l ? u = a.find((function(e) {
            return 2 === e.level
          })) : l >= 168 && (u = a.find((function(e) {
            return 3 === e.level
          })));
          var o = u && Array.isArray(u.minuteTimeList) ? u.minuteTimeList : this.getDefaultGrabDeadlineOptions(),
            b = Number(this.data.grabDeadlineValue),
            s = o.find((function(e) {
              return e.value === b
            })) || o.find((function(e) {
              return e.isDefault
            })) || o[0] || {};
          this.setData({
            grabDeadlineOptions: o,
            grabDeadlineContent: u && u.content || "选择最晚截止时间，到期未抢到票订单自动取消",
            grabDeadlineValue: s.value || 0,
            grabEndTime: s,
            grabDeadlineSelectable: o.length > 1
          })
        } else {
          var f = this.getFallbackGrabDeadlineOption();
          this.setData({
            grabDeadlineOptions: [f],
            grabDeadlineContent: "",
            grabDeadlineValue: f.value,
            grabEndTime: f,
            grabDeadlineSelectable: !1
          })
        }
      } else this.resetGrabDeadlineState()
    },
    grabEndTimeClick: function() {
      this.data.grabDeadlineSelectable && (this.grabDeadlinePicker = this.selectComponent("#grabDeadlinePicker"), this.grabDeadlinePicker && this.grabDeadlinePicker.show())
    },
    confirmGrabDeadline: function(e) {
      var a = e.detail || {},
        t = Number(a.value);
      Number.isFinite(t) && this.setData({
        grabDeadlineValue: t,
        grabEndTime: a
      })
    }
  }
});