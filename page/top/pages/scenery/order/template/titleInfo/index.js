var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r])
    }
    return t
  },
  e = require("../../../../../track/eventTrack");
module.exports = {
  handelHotelList: function(e) {
    if (e.hotelIncludeItem && e.hotelIncludeItem.resourceHotelIncludes && e.hotelIncludeItem.resourceHotelIncludes.length) {
      var n = ["play", "live", "enjoy"];
      return e.hotelIncludeItem.resourceHotelIncludes.map((function(e) {
        var r = n[e.itemType - 1];
        return t({}, e, {
          icon: "https://file.40017.cn/img140017cnproduct/mpwl/order/icon-" + r + "@2x.png"
        })
      }))
    }
    return []
  },
  openEarlyPopup: function(t) {
    var n = t.currentTarget.dataset,
      r = n.des,
      a = void 0 === r ? "" : r,
      c = n.title,
      o = void 0 === c ? "" : c,
      p = !0;
    "openEarlyPopup" === t.type && (p = t.detail.flag, t.detail.title && ("预约抢" === t.detail.title ? e.EventTrack.track(100402, {
      standbyType: t.detail.title,
      type: t.detail.type
    }) : e.EventTrack.track("100408"))), o && ("预约抢" === o ? (e.EventTrack.track(100400, {
      standbyType: o
    }), e.EventTrack.track(100401, {
      standbyType: o
    })) : e.EventTrack.track("100407")), this.setData({
      visiableEarlyPopup: p,
      earlyBookDes: a,
      earlyBookTitle: o
    })
  },
  openStandByPopup: function() {
    var t = this.data.precastDescInfo,
      n = t.standByBtnTxt,
      r = t.standByDescTxt;
    this.setData({
      tipsPop: {
        show: !0,
        title: {
          text: n,
          color: "#333"
        },
        content: [{
          text: r,
          color: "#666"
        }],
        bgUrl: "https://file.40017.cn/img140017cnproduct/mpwl/order/tips_popup_standby.png",
        btnType: "text",
        submitFn: function() {
          e.EventTrack.track(100402, {
            standbyType: n,
            type: "btn"
          })
        }
      }
    }), e.EventTrack.track(100400, {
      standbyType: n
    }), e.EventTrack.track(100401, {
      standbyType: n
    })
  },
  openUncertainTravelDayPopup: function() {
    this.setData({
      tipsPop: {
        show: !0,
        title: {
          text: "预约抢",
          color: "#00B075"
        },
        richText: {
          text: this.data.precastDescInfo.uncertainBookHtmlTxt,
          color: "#666"
        },
        bgUrl: "https://file.40017.cn/img140017cnproduct/mpwl/order/tips_popup_standby.png",
        btnType: "text",
        submitFn: function() {
          e.EventTrack.track(100402, {
            standbyType: "未出价预约抢",
            type: "btn"
          })
        }
      }
    }), e.EventTrack.track(100400, {
      standbyType: "未出价预约抢"
    }), e.EventTrack.track(100401, {
      standbyType: "未出价预约抢"
    })
  }
};