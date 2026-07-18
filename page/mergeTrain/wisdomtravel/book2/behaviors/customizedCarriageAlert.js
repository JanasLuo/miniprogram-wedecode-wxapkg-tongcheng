var e = require("../../common/js/passenger");
module.exports = Behavior({
  methods: {
    isSpePassengerChoosedCustomizedCarriage: function() {
      var e = this.data.choosedSeatShelf || [],
        t = this.data.passengers || [],
        s = e.some((function(e) {
          return e.value && e.value.some((function(e) {
            return "customizedCarriage" === e._type
          }))
        })),
        r = t.filter((function(e) {
          return 1 != e.buyType && "3" == e.pType
        })),
        a = t.filter((function(e) {
          return 1 != e.buyType && "4" == e.pType
        })),
        n = [];
      return r.length && n.push("学生票"), a.length && n.push("残军票"), s && n.length ? (this.setData({
        alertSpeMessage: n.join("/") + "不支持指定车厢服务，如需指定车厢服务将购买成人票（以全价票收取）",
        isShowSpeAlertPop: !0
      }), !0) : void 0
    },
    handleSpeAlertPassenger: function(t) {
      if ("other" !== (t.detail || {}).type) {
        var s = this.data.passengers || [];
        s.forEach((function(e) {
          ("3" == e.pType || "4" == e.pType) && (e.buyType = "1")
        })), e.setPassengers(this.data.transferType, s), this.setData({
          passengers: s,
          isShowSpeAlertPop: !1
        }), this.handleNextStep()
      } else this.setData({
        isShowSpeAlertPop: !1
      })
    }
  }
});