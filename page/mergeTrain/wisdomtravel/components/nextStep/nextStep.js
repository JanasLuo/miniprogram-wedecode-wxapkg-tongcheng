var e, t = require("../../common/js/common");
(e = t) && e.__esModule;
Component({
  properties: {
    routeData: Array,
    airRules: Array,
    transferType: String,
    trafficType: String,
    wXxieyi: Boolean,
    wXxieyiAB: String,
    isPriceNormalization: {
      type: Boolean,
      value: !1
    },
    passengers: {
      type: Array,
      value: []
    },
    allAddValue: {
      type: Array,
      value: []
    }
  },
  data: {
    isShowDetail: !1
  },
  methods: {
    checkAgreement: function() {
      var e = this.selectComponent("#agreement");
      return e && e.checkWhetherSelected()
    },
    handleNextStep: function() {
      this.triggerEvent("next")
    }
  }
});