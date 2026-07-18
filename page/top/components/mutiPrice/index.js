(0, require("../../utils/proxy").$Component)({
  properties: {
    priceUnit: {
      type: null | String,
      value: ""
    },
    txtBefore: {
      type: String,
      value: ""
    },
    customTxtBe: {
      type: String,
      value: ""
    },
    customTxtBeStyle: {
      type: String,
      value: ""
    },
    price: {
      type: null,
      value: 0,
      observer: function(e) {
        this.dealPriceInfo(e), this.dealStyleInfo()
      }
    },
    styleConfig: {
      type: Object,
      value: {
        beAmtSize: 30,
        afAmtSize: 22,
        amtColor: "",
        preSize: 22,
        tailSize: 20,
        preStyle: "",
        tailStyle: "",
        beAmtStyle: "",
        afAmtStyle: ""
      }
    },
    showTxtAfter: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    p0: "",
    p1: "",
    preStyle: "",
    priceUnit: "",
    tailStyle: "",
    beAmtStyle: "",
    afAmtStyle: ""
  },
  created: function() {},
  lifetimes: {
    attached: function() {
      this.dealPriceInfo(this.data.price), this.dealStyleInfo()
    },
    detached: function() {}
  },
  methods: {
    dealPriceInfo: function(e) {
      var t = "",
        i = "";
      if ((e = String(e)).length) {
        var l = e.split(".");
        t = l[0], l.length > 1 && (i = l[1])
      }
      this.setData({
        p0: t,
        p1: i
      })
    },
    dealStyleInfo: function() {
      if (this.data.styleConfig) {
        var e = this.data.styleConfig,
          t = void 0 === e ? {} : e,
          i = t.beAmtStyle,
          l = void 0 === i ? "" : i,
          a = t.afAmtStyle,
          o = void 0 === a ? "" : a,
          r = t.preStyle,
          n = void 0 === r ? "" : r,
          S = t.tailStyle,
          p = void 0 === S ? "" : S;
        t.beAmtSize && (l += "line-height:" + t.beAmtSize + "rpx;font-size:" + t.beAmtSize + "rpx;"), t.afAmtSize && (o += "line-height:" + t.afAmtSize + "rpx;font-size:" + t.afAmtSize + "rpx;"), t.preSize && (n += "line-height:" + t.preSize + "rpx;font-size:" + t.preSize + "rpx;"), t.tailSize && (p += "line-height:" + t.tailSize + "rpx;font-size:" + t.tailSize + "rpx;"), t.amtColor && (l += "color:" + t.amtColor + ";", o += "color:" + t.amtColor + ";"), this.setData({
          preStyle: n,
          tailStyle: p,
          beAmtStyle: l,
          afAmtStyle: o
        })
      }
    }
  }
});