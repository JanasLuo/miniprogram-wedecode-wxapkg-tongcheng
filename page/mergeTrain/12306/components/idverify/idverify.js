var t = require("../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {},
  data: {
    verifyStatus: 0,
    showNoLogin: !1,
    showSelf: !1
  },
  methods: {
    init: function(e) {
      (-1 == e.verifyStatus || -2 == e.verifyStatus) && (this.setData({
        showSelf: !0,
        verifyStatus: e.verifyStatus,
        showNoLogin: e.showNoLogin
      }), t.pushEvent("denglu-shenfenxuheyantanchuang-show", "场景value:" + (-1 == this.data.verifyStatus ? "0" : "1")))
    },
    close: function() {
      this.setData({
        showSelf: !1
      }), t.pushEvent("denglu-shenfenxuheyantanchuang-clickzhidaole", "场景value:" + (-1 == this.data.verifyStatus ? "0" : "1"))
    }
  }
});