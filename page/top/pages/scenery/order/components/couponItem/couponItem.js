(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    coupon: {
      type: Object,
      value: null
    },
    usedType: {
      type: Boolean,
      value: !0
    },
    popVisible: {
      type: Boolean,
      value: !0,
      observer: function(o, e) {
        o && this.setData({
          isHideDescribe: !1
        })
      }
    }
  },
  methods: {
    showCouponDescribe: function(o) {
      this.setData({
        isHideDescribe: !this.data.isHideDescribe
      })
    },
    onCheck: function(o) {
      var e = o.currentTarget.dataset.coupon;
      if (3 !== e.selectChoice) {
        var i = {
          policyId: []
        };
        i.batchNo = e.batchNo, i.couponCode = e.batchCouponCode, i.promotionId = e.promotionId, i.promotionTypeId = e.promotionTypeId, i.actionType = 2 === e.selectChoice ? 1 : 0, e.policySingleInfos && e.policySingleInfos.length && e.policySingleInfos.forEach((function(o) {
          o.promotionId === e.promotionId && i.policyId && i.policyId.push(o.policyId.toString())
        })), this.triggerEvent("onCheckCoupon", i)
      }
    }
  }
});