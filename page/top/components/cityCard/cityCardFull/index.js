(0, require("../../../utils/proxy").$Component)({
  properties: {
    cityCard: {
      type: Object,
      value: {}
    }
  },
  methods: {
    openActivityPage: function(t) {
      var e = t.currentTarget.dataset.type;
      this.triggerEvent("openActivityPage", e)
    }
  }
});