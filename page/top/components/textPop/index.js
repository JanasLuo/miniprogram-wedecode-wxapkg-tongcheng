(0, require("../../utils/proxy").$Component)({
  properties: {
    textPopObj: {
      type: Object,
      value: null
    }
  },
  data: {
    isSkyline: !1
  },
  lifetimes: {
    attached: function() {
      this.setData({
        isSkyline: "skyline" === this.renderer
      })
    },
    detached: function() {}
  },
  methods: {
    close: function() {
      this.triggerEvent("close"), this.properties.textPopObj.closeFn && this.properties.textPopObj.closeFn()
    },
    submit: function() {
      this.triggerEvent("close"), this.properties.textPopObj.submitFn && this.properties.textPopObj.submitFn()
    }
  }
});