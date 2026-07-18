var e = require("../../../../../../../../utils/dateTime");
(0, require("../../../../../../../../utils/proxy").$Component)({
  properties: {
    qgInfo: {
      type: Object,
      value: null
    },
    isYS: {
      type: Boolean,
      value: !1
    },
    isShowTime: {
      type: Boolean,
      value: !1
    },
    serverTimeMS: {
      type: Number,
      default: 0
    },
    policyInfo: {
      type: Object,
      value: null
    }
  },
  data: {
    qgTime: null,
    nextQgTime: null
  },
  methods: {
    initQgTime: function() {
      var i = this,
        t = this.data,
        n = t.qgInfo,
        s = t.policyInfo,
        l = t.serverTimeMS;
      if (n && s.seckillTimes && s.seckillTimes.length) {
        var m = s.seckillTimes,
          a = s.seckillTimes.find((function(i) {
            return l < (0, e.formatGetTime)(i.endTime)
          }));
        a && (this.selectTimeIndex = m.indexOf(a), wx.nextTick((function() {
          i.countDownQgTime(), i.timer = setInterval((function() {
            i.countDownQgTime()
          }), 1e3)
        })))
      }
    },
    countDownQgTime: function() {
      var i = this,
        t = this.data,
        n = t.policyInfo,
        s = t.serverTimeMS,
        l = n.seckillTimes,
        m = l[this.selectTimeIndex],
        a = Number(s) + this.allms,
        T = (0, e.formatGetTime)(m.beginTime),
        r = (0, e.formatGetTime)(m.endTime),
        o = (0, e.formatDateTimeByTs)(T - a);
      if (this.allms = this.allms + 1e3, T > a) {
        var c = {
          qgTime: o && 0 === o.dd && "00" === o.hh ? o : null,
          nextQgTime: null
        };
        (JSON.stringify(this.data.qgTime) !== JSON.stringify(c.qgTime) || JSON.stringify(this.data.nextQgTime) !== JSON.stringify(c.nextQgTime)) && this.setData(c)
      } else if (a >= T && r >= a) {
        var u = l.find((function(e, t) {
            return e.stock > 0 && t > i.selectTimeIndex
          })),
          h = {
            qgTime: (0, e.formatDateTimeByTs)(r - a)
          };
        0 === m.stock && u && (h.nextQgTime = (0, e.formatDateTimeByTs)((0, e.formatGetTime)(u.beginTime) - a)), this.setData(h)
      } else a > r && (this.selectTimeIndex >= l.length - 1 ? this.clearTimer() : (this.selectTimeIndex = this.selectTimeIndex + 1, this.countDownQgTime()), ("null" !== JSON.stringify(this.data.qgTime) || "null" !== JSON.stringify(this.data.nextQgTime)) && this.setData({
        qgTime: null,
        nextQgTime: null
      }))
    },
    clearTimer: function() {
      this.timer && (clearInterval(this.timer), this.timer = null)
    }
  },
  lifetimes: {
    attached: function() {
      this.selectTimeIndex = -1, this.allms = 0, this.timer = null
    },
    ready: function() {
      this.initQgTime()
    },
    detached: function() {
      this.clearTimer()
    }
  }
});