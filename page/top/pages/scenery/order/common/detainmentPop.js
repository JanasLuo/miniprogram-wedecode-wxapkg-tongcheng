var t, e = require("../../../../utils/dateTime"),
  o = require("../../../../utils/navigation"),
  n = (t = o) && t.__esModule ? t : {
    default: t
  },
  r = require("../../../../track/eventTrack"),
  a = (new Date).toDateString(),
  i = (wx.tn.regeneratorRuntime, {
    stock: {
      1: {
        title: "库存紧张",
        subText: function(t) {
          return t.everyDayOrderCountV2 + "人正在预订"
        },
        content: "数量有限，抢先预订"
      },
      2: {
        title: "即将售罄",
        subText: function(t) {
          return "仅剩" + t.leftStock + "张"
        },
        content: "库存不足，请及时预订"
      }
    }
  });
module.exports = {
  isShowDetainmentPop: function() {
    try {
      if (!this.data.selectDate) return !1;
      if (Date.now() - this.enterTimes < 5e3) return !1;
      if (this.getCache().showPopupNum >= 5) return !1;
      var t, e = this.getPolicyPopupRecord(),
        o = this.data.basicInfo,
        n = o.hasHoliday,
        r = o.stockPopUpType,
        a = 1 === r || 2 === r,
        i = this.getRedLenAndEndDate().redLen > 0;
      return !!(t = 1 === n ? this.getPopupTypeByPriority({
        type: "stock",
        condition: !e.hasStockPopup && a
      }, {
        type: "red",
        condition: !e.hasRedPopup && i
      }) : this.getPopupTypeByPriority({
        type: "red",
        condition: !e.hasRedPopup && i
      }, {
        type: "stock",
        condition: !e.hasStockPopup && a
      })) && ("stock" === t ? this.showStockPopup() : "red" === t && this.showRedPopup())
    } catch (t) {
      return console.error("isShowDetainmentPop error:", t), !1
    }
  },
  getPopupTypeByPriority: function() {
    for (var t = arguments.length, e = Array(t), o = 0; t > o; o++) e[o] = arguments[o];
    var n = !0,
      r = !1,
      a = void 0;
    try {
      for (var i, s = e[Symbol.iterator](); !(n = (i = s.next()).done); n = !0) {
        var p = i.value;
        if (p.condition) return p.type
      }
    } catch (t) {
      r = !0, a = t
    } finally {
      try {
        !n && s.return && s.return()
      } finally {
        if (r) throw a
      }
    }
    return ""
  },
  getCache: function() {
    var t = {
        date: a,
        showPopupNum: 0,
        policyRecords: {}
      },
      e = wx.getStorageSync("order_detainment_pop");
    return e && e.date === a ? e : t
  },
  getPolicyPopupRecord: function() {
    var t = this.getCache().policyRecords || {},
      e = this.data.basicInfo;
    return t[e.policyId + "&" + e.calendarTravelDate] || {
      hasStockPopup: !1,
      hasRedPopup: !1
    }
  },
  updatePolicyPopupRecord: function(t) {
    var e = this.getCache();
    e.policyRecords || (e.policyRecords = {});
    var o = this.data.basicInfo,
      n = o.policyId + "&" + o.calendarTravelDate;
    e.policyRecords[n] || (e.policyRecords[n] = {
      hasStockPopup: !1,
      hasRedPopup: !1
    }), e.showPopupNum++, "stock" === t ? e.policyRecords[n].hasStockPopup = !0 : e.policyRecords[n].hasRedPopup = !0, wx.setStorageSync("order_detainment_pop", e)
  },
  showStockPopup: function() {
    try {
      var t = this.data.basicInfo,
        e = t.stockPopUpType;
      this.timer && clearInterval(this.timer);
      var o = i.stock[e] || i.stock[1],
        n = o.title,
        a = "function" == typeof o.subText ? o.subText(t) : o.subText,
        s = o.content;
      return this.setData({
        detainmentPop: {
          show: !0,
          title: n,
          subText: a,
          icon: "hot",
          richText: s,
          popupType: "库存类"
        },
        detainmentRedTimeStr: "",
        detainmentRedDay: 0
      }, (function() {
        r.EventTrack.track("100843", {
          popupType: "库存类",
          content: s,
          title: n + " " + a
        })
      })), this.updatePolicyPopupRecord("stock"), !0
    } catch (t) {
      return console.error("showStockPopup error:", t), !1
    }
  },
  showRedPopup: function() {
    var t = this;
    try {
      this.timer && clearInterval(this.timer);
      var e = this.getRedLenAndEndDate(),
        o = e.redLen,
        n = e.earliest;
      n && this.getTimeStr(n);
      var a = (this.data.basicInfo || {}).everyDayOrderCount,
        i = this.frontPromotionData && this.frontPromotionData.showInfos ? this.frontPromotionData.showInfos.reduceAmount : 0,
        s = '您有<span style=" color:#FF6B22;font-weight: 600">' + o + "张</span>优惠券待使用</span>";
      return a && (s = '<span style=" color:#FF6B22;font-weight: 600">' + a + "</span>人正在预订</span>"), this.setData({
        detainmentPop: {
          show: !0,
          title: "现在下单",
          subText: "立减" + i + "元",
          icon: a ? "hot" : "quan",
          richText: s,
          cancelText: "放弃优惠",
          popupType: "优惠类"
        }
      }, (function() {
        var e;
        e = t.data.detainmentRedTimeStr ? "优惠仅剩最后" + t.data.detainmentRedTimeStr : a ? a + "人正在预订" : "您有" + o + "优惠券待使用", r.EventTrack.track("100843", {
          popupType: "优惠类",
          content: e,
          title: "现在下单 立减" + i + "元"
        })
      })), this.updatePolicyPopupRecord("red"), !0
    } catch (t) {
      return console.error("showRedPopup error:", t), !1
    }
  },
  getRedLenAndEndDate: function() {
    var t = this.frontPromotionData && this.frontPromotionData.showInfos && this.frontPromotionData.showInfos.mergerPromotionInfos || [],
      e = this.frontPromotionData && this.frontPromotionData.showInfos && this.frontPromotionData.showInfos.profitInfos || [],
      o = t.filter((function(t) {
        return 1 === t.selectChoice
      })) || [];
    0 == e.length && 1 == o.length && 21111 === o[0].promotionTypeId && (o = []);
    var n = o.length + e.length,
      r = o.length ? o[0].endDate : "";
    return o.length && o.forEach((function(t) {
      t.endDate && t.endDate < r && (r = t.endDate)
    })), {
      redLen: n,
      earliest: r
    }
  },
  getTimeStr: function(t) {
    var o = this,
      n = Math.floor(Date.parse(t.replace(/-/g, "/")) - Date.now()),
      r = (0, e.formatDateTimeByTs)(n),
      a = r.dd,
      i = r.hh,
      s = r.mm,
      p = r.ss;
    0 >= n || a > 3 ? this.setData({
      detainmentRedTimeStr: "",
      detainmentRedDay: 0
    }) : a >= 1 && 3 >= a ? this.setData({
      detainmentRedDay: a,
      detainmentRedTimeStr: a + "天"
    }) : (this.setData({
      detainmentRedDay: 0,
      detainmentRedTimeStr: i + ":" + s + ":" + p
    }), this.timer = setInterval((function() {
      if ((n = n - 1e3 - o.data.allHideTime) > 0) {
        var t = (0, e.formatDateTimeByTs)(n),
          r = t.hh,
          a = t.mm,
          i = t.ss;
        o.setData({
          detainmentRedTimeStr: r + ":" + a + ":" + i
        })
      } else clearInterval(o.timer), o.setData({
        detainmentRedTimeStr: "00:00:00"
      })
    }), 1e3))
  },
  handleSure: function() {
    this.timer && clearInterval(this.timer);
    var t = this.data.detainmentPop,
      e = t.popupType,
      o = t.sureText,
      n = void 0 === o ? "继续预订" : o;
    this.setData({
      detainmentPop: null,
      detainmentRedTimeStr: ""
    }), r.EventTrack.track("100844", {
      popupType: e,
      btnText: n
    })
  },
  handleCancel: function() {
    var t = this;
    this.timer && clearInterval(this.timer);
    var e = this.data.detainmentPop,
      o = e.popupType,
      a = e.cancelText,
      i = void 0 === a ? "狠心离开" : a;
    this.setData({
      detainmentPop: null,
      detainmentRedTimeStr: ""
    }, (function() {
      r.EventTrack.track("100844", {
        popupType: o,
        btnText: i
      }), setTimeout((function() {
        n.default.back({
          fail: function() {
            t.goDetail()
          }
        })
      }), 500)
    }))
  }
};