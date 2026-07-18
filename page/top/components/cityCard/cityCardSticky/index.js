(0, require("../../../utils/proxy").$Component)({
  properties: {
    cityCard: {
      type: Object,
      value: {}
    },
    isList: {
      type: Boolean,
      value: !1
    },
    isDetail: {
      type: Boolean,
      value: !1
    },
    detailBottomBarVisible: {
      type: Boolean,
      value: !1
    },
    stickyVisible: {
      type: Boolean,
      value: !1
    }
  },
  methods: {
    openActivityPage: function(e) {
      var t = e.currentTarget.dataset.type;
      this.triggerEvent("openActivityPage", t)
    }
  }
});