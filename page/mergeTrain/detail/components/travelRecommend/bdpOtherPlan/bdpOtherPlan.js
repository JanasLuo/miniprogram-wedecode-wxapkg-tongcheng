Component({
  properties: {
    loveCare: {
      type: Boolean,
      value: !1
    },
    plan: {
      type: Object,
      value: {}
    },
    trainInfo: Object,
    isBdPop: Boolean,
    heguiAbTest: Boolean,
    revision4: {
      type: Boolean,
      value: !1
    },
    grabTitle: {
      type: String,
      value: "抢票成功率"
    },
    grabPreRateConfig: {
      type: Array,
      value: []
    }
  },
  data: {
    show: !1,
    popPlan: {},
    popTrainInfo: {},
    isBusSfcCross: !1
  },
  methods: {
    showPop: function(e, o) {
      var t = !1;
      "bus" != e._type && "sfc" != e._type || "CROSS" != e.showType || (t = !0), this.setData({
        show: !0,
        popPlan: e,
        popTrainInfo: o,
        isBusSfcCross: t
      })
    },
    bdGrab: function() {
      this.triggerEvent("bdGrab")
    }
  }
});