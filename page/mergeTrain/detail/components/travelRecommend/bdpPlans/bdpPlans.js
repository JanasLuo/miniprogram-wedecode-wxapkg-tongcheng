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
    grabPreRateConfig: {
      type: Array,
      value: []
    }
  },
  data: {
    show: !1,
    popPlan: {},
    popTrainInfo: {}
  },
  methods: {
    bdGrab: function() {
      this.triggerEvent("bdGrab")
    },
    showPop: function(e, o) {
      this.setData({
        show: !0,
        popPlan: e,
        popTrainInfo: o
      })
    }
  }
});