var e = require("../../../../utils/proxy.js"),
  t = require("../../../../track/eventTrack");
(0, e.$Component)({
  properties: {
    priceList: {
      type: Object,
      value: []
    },
    selectedDate: {
      type: String,
      value: ""
    },
    calendarDes: {
      type: Object,
      value: {}
    },
    isLowestPrice: {
      type: Boolean,
      value: !1
    },
    moreDateTopBgColor: {
      type: String,
      value: "#fff"
    },
    countryId: {
      type: Number,
      value: 1
    },
    holidayDesc: {
      type: Object,
      value: {}
    },
    ticketIndex: {
      type: Number,
      value: 0
    },
    selectedDateList: {
      type: Array,
      value: []
    },
    isUnionTicket: {
      type: Boolean,
      value: !1
    },
    fromType: {
      type: String,
      value: ""
    },
    sceneProps: {
      type: Object,
      value: {}
    },
    isMain: {
      type: Boolean,
      value: !1
    },
    isMultiAttr: {
      type: Boolean,
      value: !1
    },
    isSelectedAll: {
      type: Boolean,
      value: !1
    },
    dateTopBgColor: {
      type: String,
      value: ""
    }
  },
  data: {
    showPriceList: [],
    hasPrecast: !1,
    hasDayDiff: !1,
    hasStandBy: !1,
    hasUncertainSale: !1,
    hasUncertainRemind: !1,
    hasLowestPrice: !1,
    scrollLeft: 0,
    showCalendarPop: !1,
    popShowPriceList: [],
    showMoreLowestPrice: 0
  },
  pageWidth: 0,
  rpx2px: .5,
  scrollTimer: null,
  cacheSelectDate: "",
  cachePriceListStr: "",
  observers: {
    "priceList, selectedDate": function(e, t) {
      var a = this,
        i = this.renderShowPriceList(),
        n = null;
      if (!this.data.isUnionTicket) {
        var r = [];
        if (e.filter((function(e) {
            return !e.disabled && null !== e.price && void 0 !== e.price
          })).forEach((function(e) {
            r.find((function(t) {
              return t === e.price
            })) || r.push(e.price)
          })), r.length > 1) n = r.sort((function(e, t) {
          return ("number" == typeof e ? e : 0) - ("number" == typeof t ? t : 0)
        }))[0]
      }
      this.setData({
        showPriceList: i,
        hasPrecast: -1 !== i.findIndex((function(e) {
          return 1 == e.precastType
        })),
        hasStandBy: -1 !== i.findIndex((function(e) {
          return 1 == e.allStandByDay
        })),
        hasUncertainSale: -1 !== i.findIndex((function(e) {
          return 1002 == e.uncertainTravelDay
        })),
        hasUncertainRemind: -1 !== i.findIndex((function(e) {
          return 1001 == e.uncertainTravelDay
        })),
        hasLowestPrice: -1 !== i.findIndex((function(e) {
          return 1 === e.lowestPriceMark
        })),
        hasDayDiff: i.length && 1 != i[0].precastType && i[0].dayDiff || !1,
        popShowPriceList: e.filter((function(e) {
          return !e.disabled
        })),
        showMoreLowestPrice: n
      }, (function() {
        (a.cacheSelectDate !== t || a.cachePriceListStr !== JSON.stringify(e.map((function(e) {
          return e.buildDate
        })))) && (a.cacheSelectDate = t, a.cachePriceListStr = JSON.stringify(e.map((function(e) {
          return e.buildDate
        }))), a.scrollTimer && clearTimeout(a.scrollTimer), a.scrollTimer = setTimeout((function() {
          t ? a.scrollToCenter(t) : a.scrollToLeft()
        }), 200))
      }))
    }
  },
  ready: function() {
    try {
      var e = wx.getSystemInfoSync();
      this.pageWidth = e.windowWidth, this.rpx2px = e.windowWidth / 750
    } catch (e) {}
  },
  methods: {
    renderShowPriceList: function() {
      var e = this.data,
        t = e.selectedDate,
        a = e.priceList;
      if (a.length) {
        if ("" !== t) {
          var i = a.findIndex((function(e) {
              return e.buildDate === t
            })),
            n = i >= 15 ? i - 15 : 0,
            r = a.length - 1 - i >= 15 ? i + 15 : a.length;
          return a.slice(n, r)
        }
        return a.slice(0, 15)
      }
      return []
    },
    handleDateItemClick: function(e) {
      var a = e.currentTarget.dataset.item,
        i = this.data.isUnionTicket;
      if (a.buildDate !== this.data.selectedDate) {
        if (a.disabled) return void wx.showToast({
          title: "换其他日期试试吧",
          icon: "none",
          duration: 1500
        });
        "citypass" === this.data.fromType ? t.EventTrack.track(100989, {
          date: a.buildDate
        }) : t.EventTrack.track("calendarTicket" === this.data.fromType ? 100416 : 100168, {
          hasPrecast: 1 == a.precastType,
          hasStandBy: 1 == a.allStandByDay,
          hasUncertainSale: 1002 == a.uncertainTravelDay,
          hasUncertainRemind: 1001 == a.uncertainTravelDay,
          selectedDate: a.buildDate,
          sceneProps: this.data.sceneProps,
          isMain: this.data.isMain,
          lowestPriceMark: a.lowestPriceMark
        }), this.triggerEvent("handleDateListClick", a.buildDate), i && this.triggerEvent("handleUnionDateListClick", {
          date: a.buildDate,
          ticketIndex: this.data.ticketIndex
        })
      }
    },
    handleMoreDateClick: function() {
      var e = this.data,
        a = e.isUnionTicket,
        i = e.ticketIndex,
        n = e.selectedDateList,
        r = e.fromType,
        s = e.hasPrecast,
        c = e.hasStandBy,
        l = e.selectedDate,
        o = e.sceneProps,
        d = e.isMain,
        h = e.hasUncertainSale,
        u = e.hasUncertainRemind;
      if (!a || 0 === i || n[0]) {
        this.setData({
          showCalendarPop: !0
        });
        var p = [];
        s && p.push("预约抢"), c && p.push("候补抢"), h && p.push("未出价预约抢"), u && p.push("未出价提醒"), "citypass" !== r && t.EventTrack.track("calendarTicket" === r ? 100419 : 100177, {
          hasPrecast: s || h || u,
          selectDate: l,
          specialSceneProps: o,
          isMain: d,
          type: p.length ? p.join("&") : "无",
          hasLowestPrice: this.data.hasLowestPrice
        }), this.triggerEvent("selectMoreDate", {
          ticketIndex: i
        })
      } else wx.showToast({
        title: "请选择主票日期",
        icon: "none",
        image: "",
        duration: 1500,
        mask: !1
      })
    },
    closeCalendarPop: function() {
      this.setData({
        showCalendarPop: !1
      })
    },
    setCalendarSelectDate: function(e) {
      var t = this.data.isUnionTicket;
      e.detail !== this.data.selectedDate && (this.triggerEvent("handleDateListClick", e.detail), t && this.triggerEvent("handleUnionDateListClick", {
        date: e.detail,
        ticketIndex: this.data.ticketIndex
      }))
    },
    scrollToCenter: function(e) {
      var t = this,
        a = this.data.showPriceList.findIndex((function(t) {
          return t.buildDate === e
        })); - 1 !== a && this.createSelectorQuery().selectAll(".price-calendar-item").boundingClientRect((function(e) {
        if (e && e.length > a) {
          var i = e[a].left - e[0].left;
          t.setData({
            scrollLeft: i - t.pageWidth / 2 + 90 * t.rpx2px
          })
        }
      })).exec()
    },
    scrollToLeft: function() {
      this.setData({
        scrollLeft: 0
      })
    }
  }
});