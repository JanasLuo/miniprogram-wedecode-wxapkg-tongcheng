var e, t = require("../../../../../flightcommon/util/iComponent");
(0, ((e = t) && e.__esModule ? e : {
  default: e
}).default)({
  properties: {
    shareScreen: {
      type: Object,
      value: {},
      observer: "init"
    }
  },
  data: {},
  methods: {
    init: function() {
      this.screenTimer()
    },
    closeScreen: function() {
      this.triggerEvent("closeScreen")
    },
    goShare: function() {
      this.closeScreenTimer && clearTimeout(this.closeScreenTimer), this.screenTimer()
    },
    screenTimer: function() {
      var e = this;
      this.data.shareScreen && this.data.shareScreen.show && (this.closeScreenTimer = setTimeout((function() {
        e.triggerEvent("closeScreen")
      }), 3e3))
    }
  }
});