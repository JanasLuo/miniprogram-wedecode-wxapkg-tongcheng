require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../utils/proxy"),
  i = require("../../../../utils/dateTime"),
  e = require("../../../../track/eventTrack");
(0, t.$Component)({
  allms: [],
  timer: null,
  timeoutIds: [],
  properties: {
    newCouponMode: {
      type: Boolean,
      value: !1
    },
    couponFacePopData: {
      type: Object,
      value: {}
    },
    fromPage: {
      type: Number,
      value: 3
    }
  },
  data: {
    visible: !0,
    animationClass: "in-down",
    statusBarHeight: wx.getSystemInfoSync().statusBarHeight + 43,
    startX: 0,
    startY: 0,
    countdownData: [],
    couponList: []
  },
  methods: {
    initCoupon: function() {
      var t = this,
        i = this.properties.couponFacePopData.couponList.slice(0, 2);
      i.forEach((function(i, e) {
        i.showType = [103088, 103202, 103094].includes(i.projectId) ? "酒店" : 14 === i.projectId ? "景区" : "", t.countdownInit(i, e)
      })), this.setData({
        couponList: i
      })
    },
    hideWithAnimation: function() {
      var t = this,
        i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "out-up";
      this.setData({
        animationClass: i
      });
      var e = setTimeout((function() {
        t.setData({
          visible: !1
        }), t.closeTimer()
      }), 300);
      this.timeoutIds.push(e)
    },
    onTouchStart: function(t) {
      this.data.startX = t.touches[0].pageX, this.data.startY = t.touches[0].pageY
    },
    onTouchEnd: function(t) {
      var i = t.changedTouches[0].pageX,
        e = t.changedTouches[0].pageY,
        a = i - this.data.startX,
        o = e - this.data.startY,
        s = Math.abs(a),
        n = Math.abs(o);
      if (!(10 >= s && 10 >= n)) {
        var u = n > s ? "out-up" : a > 0 ? "out-right" : "out-left";
        this.hideWithAnimation(u)
      }
    },
    countdownTime: function(t) {
      var e = this.data.countdownData;
      e[t] = (0, i.formatDateTimeByTs)(1e3 * this.allms[t]), this.setData({
        countdownData: e
      }), this.allms[t] = this.allms[t] - 1, this.allms[t] < 0 && this.hideWithAnimation()
    },
    countdownInit: function(t, i) {
      var e = this;
      t && 1 === t.ifTodayEnd && (this.allms[i] = t.endSecond, this.countdownTime(i), this.timer[i] = setInterval((function() {
        e.countdownTime(i)
      }), 1e3))
    },
    useCoupon: function() {
      var t = this.data.couponFacePopData,
        i = 1 === t.ifSendHotelCoupon;
      e.EventTrack.track(101088, {
        couponFacePopData: t,
        useType: "用户点击"
      }), this.triggerEvent("anchoring", i)
    },
    closeTimer: function() {
      this.timer && this.timer.length && (this.timer.forEach(clearInterval), this.timer = null), this.timeoutIds && this.timeoutIds.length && (this.timeoutIds.forEach(clearTimeout), this.timeoutIds = [])
    }
  },
  lifetimes: {
    attached: function() {
      var t = this;
      this.allms = [], this.timer = [], this.timeoutIds = [], this.initCoupon();
      var i = this.data.couponFacePopData,
        a = setTimeout((function() {
          e.EventTrack.track(101088, {
            couponFacePopData: i,
            useType: "自动消失"
          }), t.hideWithAnimation()
        }), 8e3);
      this.timeoutIds.push(a), e.EventTrack.track(101087, {
        couponFacePopData: i
      })
    },
    detached: function() {
      this.closeTimer()
    }
  },
  pageLifetimes: {
    hide: function() {
      this.setData({
        visible: !1
      })
    }
  }
});