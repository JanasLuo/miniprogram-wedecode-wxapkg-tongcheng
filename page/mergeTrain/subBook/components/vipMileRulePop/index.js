var e = require("../../utils/index"),
  i = require("../../utils/enums.js");
(0, e.createComponent)({
  properties: {
    rule: {
      type: String,
      value: ""
    }
  },
  methods: {
    showRuleModal: function() {
      if (this.data.rule) {
        var e = this.selectComponent("#vipMileRulePopInner");
        e && (e.setConfig({
          title: i.VipMileSubsidyPop.RULE_MODAL_TITLE
        }), e.showPopMasker())
      }
    }
  }
});