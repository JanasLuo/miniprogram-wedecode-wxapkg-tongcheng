function o(o, t, a) {
  return t in o ? Object.defineProperty(o, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : o[t] = a, o
}
var t = require("../../../../mergeTraincommon/script/tUtil.js");
module.exports = Behavior({
  data: {
    adInfo: {
      bannerCode: "WX_Flight_Multi_B1.5Banner",
      popCode: "WX_Flight_Multi_B1.5WLPopFC",
      showPopup: !1,
      tourInfo: null,
      isAdBannershown: !1,
      canShowAdPop: void 0,
      n: 0
    },
    isRefresh: !1
  },
  methods: {
    initTourInfo: function(t, a, n) {
      if (2 == t.length) {
        var i, e = t[0] || {},
          r = t[1] || {},
          d = {
            orgCityCode: e.fromCityCode || "",
            orgCityShortName: e.fromCity || "",
            destCityCode: r.toCityCode || "",
            destCityShortName: r.toCity || "",
            refId: n || "",
            departureDate: e.fromDateTime || "",
            arrivalTime: r.toDateTime || "",
            departureStationName: e.fromStation || "",
            arrivalStationName: r.toStation || "",
            departureStationCode: e.fromStationCode || "",
            arrivalStationCode: r.toStationCode || "",
            exposureSwitch: a ? 0 : 1
          };
        console.log("initTourInfo exposureSwitch=" + (a ? 0 : 1)), this.setData((o(i = {}, "adInfo.tourInfo", d), o(i, "adInfo.n", this.data.adInfo.tourInfo && d.exposureSwitch != this.data.adInfo.tourInfo.exposureSwitch ? (new Date).getTime() : this.data.adInfo.n), i))
      }
    },
    canNotShowAdPop: function() {
      var t = this;
      console.log("cannotShowAdPop"), this.data.adInfo.canShowAdPop = !1, this.setData(o({}, "adInfo.canShowAdPop", !1), (function() {
        t.checkAndShowPopups()
      }))
    },
    canShowAdPop: function() {
      var t = this;
      console.log("canShowAdPop"), this.data.adInfo.canShowAdPop = !this.data.isRefresh, this.setData(o({}, "adInfo.canShowAdPop", !this.data.isRefresh), (function() {
        t.checkAndShowPopups()
      }))
    },
    showAdPop: function() {
      this.setData(o({}, "adInfo.showPopup", !0)), this.adTrack("wx-xuanjizujian-tanchuang-show")
    },
    adBannerShown: function() {
      this.setData(o({}, "adInfo.isAdBannershown", !0)), this.adTrack("wx-xuanjizujian-banner-show")
    },
    adBannerClick: function() {
      this.adTrack("wx-xuanjizujian-banner-click")
    },
    adBannerOffer: function(o) {
      o.detail.success && this.doRefresh()
    },
    doRefresh: function() {
      this.data.isRefresh = !0, this.data.adInfo.canShowAdPop = void 0, this.setData(o({
        isRefresh: !0
      }, "adInfo.canShowAdPop", void 0)), this.handleRefresh()
    },
    adPopClick: function() {
      this.doRefresh(), this.adTrack("wx-xuanjizujian-tanchuang-click")
    },
    adTrack: function(o) {
      var a = this.data,
        n = a.trafficInfos,
        i = a.transferType,
        e = a.outRefid;
      if (n && 2 == n.length) {
        var r = this.options,
          d = r.refid,
          s = r.refId,
          h = r.planCode;
        t.pushEvent(o, {
          trafficType: i,
          refId: d || s || "",
          planCode: h || "",
          outrefId: e || "",
          flightNo: n[0].trafficNo + "," + n[1].trafficNo
        })
      }
    }
  }
});