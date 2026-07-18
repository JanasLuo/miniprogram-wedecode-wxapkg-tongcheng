(0, require("../../../../../../utils/proxy").$Component)({
  externalClasses: ["custom-class"],
  properties: {
    prefix: {
      type: String,
      value: ""
    },
    suffix: {
      type: String,
      value: ""
    },
    priceDesc: {
      type: [String, Number],
      value: "",
      observer: function(e) {
        e && this.pressPriceArr(e)
      }
    },
    isCardWithOutDiscountLabel: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    priceArr: []
  },
  lifetimes: {},
  methods: {
    pressPriceArr: function(e) {
      return isNaN(Number(e)) || !e ? [] : void this.setData({
        priceArr: e.toString().split(".") || []
      })
    }
  }
});