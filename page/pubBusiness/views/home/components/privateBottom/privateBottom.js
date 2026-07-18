var t = require("../../../../util/wrapConfig");
Component((0, t.wrapComponentConfig)({
  properties: {
    privateStrategy: {
      type: Object,
      value: {}
    }
  },
  data: {},
  attached: function() {},
  methods: {
    getInfo: function(t) {
      var e = t.detail;
      this.setData(e)
    }
  }
}));