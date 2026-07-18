var e = (0, require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../util/tripApi")),
  t = require("../util/helper"),
  o = getApp();
module.exports = Behavior({
  data: {
    mockPanel: !1,
    stateApi: !1
  },
  _mockCounter: 0,
  methods: {
    mcu: function() {
      (0, t.isProdEnv)() || (this._mockCounter = this._mockCounter || 0, this._mockCounter++, 5 === this._mockCounter && (this._mockCounter = 0, this.setData({
        mockPanel: !0
      })))
    },
    setMockSectoken: function(e) {
      var t = e.detail.value;
      this.mockSectoken = t
    },
    setMockCardId: function(e) {
      var t = e.detail.value;
      this.mockCardId = t
    },
    changeStage: function(o) {
      (0, t.isProdEnv)() || (e.default.tripBaseUrl = "https://wx".concat(o.detail.value ? ".t" : "", ".17u.cn"))
    },
    ensureMockUser: function() {
      null != this.mockSectoken ? e.default.wxUserInfo = {
        sectoken: this.mockSectoken
      } : e.default.wxUserInfo = null, null != this.mockCardId && (o.orderTravelGlobal.cardId = this.mockCardId), this.setData({
        mockPanel: !1
      })
    }
  }
});