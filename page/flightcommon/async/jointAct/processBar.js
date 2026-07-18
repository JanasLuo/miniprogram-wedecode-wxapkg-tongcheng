Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = function(t, e) {
  if (Array.isArray(t)) return t;
  if (Symbol.iterator in Object(t)) return function(t, e) {
    var a = [],
      r = !0,
      n = !1,
      o = void 0;
    try {
      for (var i, s = t[Symbol.iterator](); !(r = (i = s.next()).done) && (a.push(i.value), !e || a.length !== e); r = !0);
    } catch (t) {
      n = !0, o = t
    } finally {
      try {
        !r && s.return && s.return()
      } finally {
        if (n) throw o
      }
    }
    return a
  }(t, e);
  throw new TypeError("Invalid attempt to destructure non-iterable instance")
};
exports.processBar = Behavior({
  properties: {
    page: {
      type: String,
      value: "BOOK1"
    },
    orderFee: {
      type: Number,
      value: 0
    }
  },
  methods: {
    handleBarInfo: function() {
      var e = this;
      if (this.data.actInfo) {
        var a = this.data.actInfo;
        "BOOK3" === this.data.page && this.data.orderFee ? a.paymentAmount + this.data.orderFee >= a.targetAmount ? this.setData({
          barText: "完成出行后可领取"
        }) : this.setData({
          barText: "本单出行后¥" + (a.paymentAmount + this.data.orderFee)
        }) : a.paymentAmount ? a.paymentAmount < a.targetAmount ? this.setData({
          barText: "已消费¥" + a.paymentAmount
        }) : this.setData({
          barText: "完成出行后可领取"
        }) : this.setData({
          barText: "全平台消费可参与"
        }), wx.nextTick((function() {
          var a = e.createSelectorQuery();
          a.selectAll(".joint-act-process-inner-text").boundingClientRect(), a.selectAll(".target").boundingClientRect(), a.selectAll(".joint-act-process").boundingClientRect(), a.exec((function(a) {
            if (a) {
              var r = t(a || [], 3),
                n = r[0],
                o = void 0 === n ? [] : n,
                i = r[1],
                s = void 0 === i ? [] : i,
                u = r[2],
                d = void 0 === u ? [] : u,
                c = d[0] && d[0].width || 0,
                l = s[0] && s[0].width || 0,
                h = o[0] && o[0].width || 0,
                m = (e.data.actInfo.paymentAmount + (e.data.orderFee || 0)) / e.data.actInfo.targetAmount,
                p = 0;
              m >= 1 ? p = c - h - 6 : (p = m * (c - l) - h - 6, p = Math.max(p, 5)), e.setData({
                barWidth: p
              })
            }
          }))
        }))
      }
    }
  }
});