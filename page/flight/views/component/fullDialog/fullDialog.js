var e, t = require("../../../../flightcommon/util/iComponent");
(0, ((e = t) && e.__esModule ? e : {
  default: e
}).default)({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    zIndex: Number
  },
  data: {
    increment: 100
  },
  methods: {
    clickAction: function() {
      this.triggerEvent("close")
    }
  }
});