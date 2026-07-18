var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a])
    }
    return t
  },
  e = require("../../../../../utils/proxy"),
  n = require("../../../../../utils/dateTime"),
  a = require("../../../../../track/eventTrack");
(0, e.$Component)({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    couponData: {
      type: Object,
      value: {}
    }
  },
  data: {
    countdownData: null,
    countdownLoaded: !1,
    endTime: 4
  },
  allms: 0,
  timer: null,
  closeTimer: null,
  methods: {
    closeRedFacePop: function(e) {
      var n = e.currentTarget.dataset.type,
        i = this.data.couponData;
      a.EventTrack.track(100952, t({}, i, {
        clickType: "receive" === n ? "开心收下" : "content" === n ? "空白区域" : "关闭"
      })), this.triggerEvent("close")
    },
    countdownInit: function(t) {
      var e = this;
      return t && t.couponList && t.couponList.length && t.couponList[0] && 0 !== t.couponList[0].ifTodayEnd ? (this.allms = t.couponList[0].endSecond, this.countdownTime(), void(this.timer = setInterval((function() {
        e.countdownTime()
      }), 1e3))) : void this.setData({
        countdownLoaded: !0
      })
    },
    countdownTime: function() {
      var t = {
        countdownData: (0, n.formatDateTimeByTs)(1e3 * this.allms)
      };
      this.data.countdownLoaded || (t.countdownLoaded = !0), this.setData(t), this.allms = this.allms - 1, this.allms < 0 && this.setData({
        countdownData: null
      })
    }
  },
  lifetimes: {
    attached: function() {
      var t = this.data.couponData;
      this.allms = 0, this.timer = null, this.closeTimer = null, this.countdownInit(t)
    },
    ready: function() {
      var e = this,
        n = this.data.couponData;
      this.closeTimer = setInterval((function() {
        return e.data.endTime <= 1 ? (e.triggerEvent("close"), void a.EventTrack.track(100952, t({}, n, {
          clickType: "自动关闭"
        }))) : void e.setData({
          endTime: e.data.endTime - 1
        })
      }), 1e3)
    },
    detached: function() {
      this.timer && (clearInterval(this.timer), this.timer = null), this.closeTimer && (clearInterval(this.closeTimer), this.closeTimer = null)
    }
  }
});