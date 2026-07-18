Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a, s = Object.assign || function(a) {
    for (var s = 1; s < arguments.length; s++) {
      var t = arguments[s];
      for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (a[i] = t[i])
    }
    return a
  },
  t = require("../../../../fcommon/scripts/pages"),
  i = (a = t) && a.__esModule ? a : {
    default: a
  };
exports.default = Behavior({
  passTimer: 0,
  data: {
    showPassengerTips: !1
  },
  methods: {
    isSame: function(a) {
      var s = this.data.searchParams,
        t = s.an || 0,
        i = a.an || 0,
        e = s.cn || 0,
        r = a.cn || 0,
        n = s.baby || 0,
        h = a.baby || 0;
      return t == i && e == r && n == h
    },
    changePassenger: function(a) {
      var s = this.originUrlParams.an || 0,
        t = this.originUrlParams.cn || 0,
        i = this.originUrlParams.baby || 0,
        e = 1 == a.target.dataset.tag,
        r = 227;
      this.setActionSheet(1, {
        show: !0,
        name: "选择出行人数",
        actionContentStyle: ";padding:0;",
        transitionStyle: ";min-height:30vh;",
        tName: "PASSENGER_SELECTOR",
        tData: {
          numList: [s, t, i]
        }
      }), e && (r = 225), this.trackEvent({
        detail: {
          id: r
        }
      })
    },
    hidePassengerTips: function() {
      this.$setData({
        showPassengerTips: !1
      }), getApp().globalData._showPassengerTips_ = -1
    },
    getShowPassengerTipsOrNot: function() {
      var a = getApp().globalData;
      a._showPassengerTips_ = a._showPassengerTips_ || "1";
      var s = {
        showPassengerTips: "1" == a._showPassengerTips_
      };
      this.$setData(s)
    },
    delayClosePassTips: function() {
      var a = this;
      this.passTimer && clearTimeout(this.passTimer), this.passTimer = setTimeout((function() {
        a.data.showPassengerTips && a.hidePassengerTips()
      }), 5e3)
    },
    processChildTicket: function(a) {
      var s = a.cn || 0,
        t = a.baby || 0,
        i = "0,0";
      return s && t ? i = "1,1" : s ? i = "1,0" : t && (i = "0,1"), i
    },
    onChangePassCount: function(a) {
      if (a.detail.list && a.detail.list.length) {
        var t = +a.detail.list[0],
          e = +a.detail.list[1],
          r = +a.detail.list[2];
        if (!this.isSame({
            an: t,
            cn: e,
            baby: r
          })) {
          this.originUrlParams.an = t, this.originUrlParams.cn = e, this.originUrlParams.baby = r;
          var n = this.processChildTicket({
            an: t,
            cn: e,
            baby: r
          });
          this.originUrlParams.childticket = n, this.jump.replacePage(i.default.book1, s({}, this.originUrlParams, {
            date: wx.tcUtil.get(this.data, "searchParams.date", "")
          }))
        }
      }
      this.closeAs()
    },
    trackEvent: function(a) {
      var s = a.detail,
        t = s.id,
        i = s.data;
      this.htTrackB1wb(t, i || {})
    },
    passInitTrack: function() {
      this.data.abModel && this.data.abModel.passengerAB && this.trackEvent({
        detail: {
          id: 228
        }
      })
    },
    tipsShowTrack: function() {
      var a = +this.data.searchParams.cn,
        s = +this.data.searchParams.baby;
      this.data.showPassengerTips && 0 === a && 0 === s && this.data.flightListArr.length && this.trackEvent({
        detail: {
          id: 226
        }
      })
    }
  }
});