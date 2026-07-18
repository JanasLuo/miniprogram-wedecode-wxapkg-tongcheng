var e, s = require("../../../../../page/mergeTraincommon/new/script/utils"),
  o = (e = s) && e.__esModule ? e : {
    default: e
  };
module.exports = Behavior({
  methods: {
    createSessionId: function() {
      getApp().globalData.hx_shelf_sessionId = o.default.uuid()
    },
    resetSessionId: function(e) {
      getApp().globalData.hx_shelf_sessionId = e
    },
    getSessionId: function() {
      getApp().globalData.hx_shelf_sessionId || this.createSessionId()
    },
    destorySessionId: function() {
      getApp().globalData.hx_shelf_sessionId = void 0
    }
  }
});