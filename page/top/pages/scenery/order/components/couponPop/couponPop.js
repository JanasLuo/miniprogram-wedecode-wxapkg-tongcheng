function t(t) {
  if (Array.isArray(t)) {
    for (var o = 0, e = Array(t.length); o < t.length; o++) e[o] = t[o];
    return e
  }
  return Array.from(t)
}
var o = require("../../../../../utils/proxy"),
  e = require("../../../../../track/eventTrack"),
  n = getApp().wlGlobalData,
  a = !1;
(0, o.$Component)({
  properties: {
    showCouponPop: {
      type: Boolean,
      value: !1,
      observer: function(t, o) {
        t && (a = !1)
      }
    },
    isCouponsDataObs: {
      type: Boolean,
      value: !1,
      observer: function(o, a) {
        if (o) {
          var s = n.frontPromotionData,
            r = [],
            i = [].concat(t(s.showInfos.canNotUsePromotionInfos)) || [];
          r.push.apply(r, t(s.showInfos.profitInfos || [])), r.push.apply(r, t(s.showInfos.mergerPromotionInfos || []));
          var c = {
            reduceAmount: s.showInfos.reduceAmount || 0,
            maxReduceSelect: s.maxReduceSelect || 0,
            notUsedCouponList: i,
            couponList: r
          };
          !r.length && i.length && (c.isHideNotUse = !1, e.EventTrack.track(100476)), this.setData(c)
        }
      }
    }
  },
  data: {
    isHideNotUse: !0
  },
  created: function() {},
  attached: function() {},
  methods: {
    onClose: function(t) {
      var o = t.currentTarget.dataset.type;
      this.setData({
        showCouponPop: !1
      }), this.triggerEvent("closeCouponPop", !1), e.EventTrack.track(100475, {
        type: "back" === o ? "返回预订" : "取消",
        isSelected: a,
        isMaxDiscount: this.data.maxReduceSelect
      })
    },
    onCheckCoupon: function(t) {
      var o = t.detail;
      this.triggerEvent("choiceCoupon", o), a = !0
    },
    showNotUsedCoupon: function(t) {
      this.data.couponList.length && (this.setData({
        isHideNotUse: !this.data.isHideNotUse
      }), this.data.isHideNotUse || e.EventTrack.track(100476))
    }
  }
});