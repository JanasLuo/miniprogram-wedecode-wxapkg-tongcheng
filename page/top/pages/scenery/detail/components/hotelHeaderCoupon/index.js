var t, n = require("../../../../../utils/proxy"),
  e = require("../../../../../utils/dateTime"),
  i = require("../../../../../utils/navigation"),
  o = (t = i) && t.__esModule ? t : {
    default: t
  };
(0, n.$Component)({
  properties: {
    couponInfo: {
      type: Object,
      value: {},
      observer: function(t) {
        t && this.initCouponInfo(t)
      }
    }
  },
  data: {
    countdownData: null,
    canScroll: !1
  },
  allms: 0,
  timer: null,
  methods: {
    initCouponInfo: function(t) {
      var n = t.couponList,
        e = t.rights;
      (e && e.length > 3 || n && n.length > 3) && this.setData({
        canScroll: !0
      }), !n || 1 !== n.length || e && e.length || 1 !== n[0].timeDescType || this.countdownInit(n[0])
    },
    countdownInit: function(t) {
      var n = this;
      this.allms = t.couponCountdownSeconds, this.countdownTime(), this.timer = setInterval((function() {
        n.countdownTime()
      }), 1e3)
    },
    handleCouponClick: function(t) {
      var n = (t.currentTarget.dataset || {}).url;
      n && o.default.go({
        url: n
      })
    },
    countdownTime: function() {
      var t = (0, e.formatDateTimeByTs)(1e3 * this.allms);
      this.setData({
        countdownData: t
      }), this.allms = this.allms - 1, this.allms < 0 && this.triggerEvent("close")
    }
  },
  lifetimes: {
    detached: function() {
      this.timer && (clearInterval(this.timer), this.timer = null)
    }
  }
});