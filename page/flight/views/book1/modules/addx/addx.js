Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = Behavior({
  showForceShowAddxPopup: !0,
  data: {
    addxParams: {
      odPair: null,
      projectSource: 1,
      subProjectSource: 1,
      pageSource: "Book1",
      bannerShow: !0,
      showPopup: !1
    }
  },
  methods: {
    resetAddxParams: function() {
      this.setData({
        "addxParams.bannerShow": !0,
        "addxParams.showPopup": !1,
        "addxParams.odPair": null
      }), this.showForceShowAddxPopup = !0
    },
    getAddxOdPair: function(a) {
      return {
        departureCity: (a = a || {}).dcn,
        arrivalCity: a.acn,
        departureCityCode: a.fromcitycode || "",
        arrivalCityCode: a.tocitycode || "",
        departureAirportCode: a.fromCode,
        arrivalAirportCode: a.toCode,
        departureDate: a.date || ""
      }
    },
    addxBannerShow: function(a) {
      var o = !!(a = a || {}).detail;
      this.setData({
        "addxParams.bannerShow": o
      })
    },
    addxPannelClose: function() {
      this.setData({
        "addxParams.showPopup": !1
      })
    },
    addxClick: function() {
      this.setData({
        "addxParams.showPopup": !0
      })
    },
    addxParticipate: function() {
      setTimeout((function() {
        wx.showToast({
          title: "任务领取成功",
          icon: "none",
          duration: 2e3
        })
      }), 2e3), this.data.searchParams.rtm = 1, this.refreshPageWatch(null, 1)
    },
    addxForceShow: function(a) {
      a = a || {}, this.showForceShowAddxPopup = !!a.detail, this.handleForcePopPriority("addx", this.showForceShowAddxPopup)
    }
  }
});