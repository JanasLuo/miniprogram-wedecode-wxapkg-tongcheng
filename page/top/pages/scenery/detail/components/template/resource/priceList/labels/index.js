(0, require("../../../../../../../../utils/proxy").$Component)({
  properties: {
    resourceItem: {
      type: Object,
      value: null
    },
    productItem: {
      type: Object,
      value: null
    },
    resourceIndex: {
      type: Number,
      value: 0
    },
    policyInfo: {
      type: Object,
      value: null
    },
    policyIndex: {
      type: Number,
      value: 0
    },
    labelList: {
      type: Array,
      default: function() {
        return []
      }
    }
  },
  lifetimes: {},
  data: {},
  methods: {
    openBookInfoPop: function() {
      this.triggerEvent("openBookInfoPop")
    }
  }
});