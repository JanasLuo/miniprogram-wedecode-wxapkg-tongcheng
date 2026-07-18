Component({
  properties: {
    showText: String,
    enableCouponCount: Number,
    trainCoupon: {
      type: Object,
      value: {}
    }
  },
  methods: {
    checkCoupon: function() {
      this.triggerEvent("check")
    }
  }
});