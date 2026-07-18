(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    detainmentPop: {
      type: Object,
      value: {
        show: !1,
        title: "",
        subText: "",
        icon: "hot",
        richText: "",
        sureText: "继续预订",
        cancelText: "狠心离开"
      }
    },
    detainmentRedTimeStr: "",
    detainmentRedDay: 0
  },
  methods: {
    sureFn: function() {
      this.triggerEvent("sure")
    },
    cancelFn: function() {
      this.triggerEvent("cancel")
    }
  }
});