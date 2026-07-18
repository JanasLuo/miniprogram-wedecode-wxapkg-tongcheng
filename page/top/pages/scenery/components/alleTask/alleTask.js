(0, require("../../../../utils/proxy").$Component)({
  properties: {
    alleTaskObj: {
      type: Object,
      value: null
    }
  },
  data: {},
  methods: {
    finishTask: function() {
      this.triggerEvent("finishTaskFrontFn")
    }
  }
});