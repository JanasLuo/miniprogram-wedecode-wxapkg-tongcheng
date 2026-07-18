function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = t(require("../../../../../../util/calendar")),
  a = t(require("../../../scripts/getdate")),
  r = {
    count: 0,
    time: 0
  };
exports.default = {
  jumpCalendarPage: wx.tcUtil.throttle((function() {
    var t = this,
      r = this.data.searchParams,
      i = r.date,
      n = void 0 === i ? "" : i,
      c = r.backDate;
    n && e.default.show({
      startDate: a.default.getTime().format("YYYY-MM-DD"),
      endDate: a.default.getTime().add(1, "year").format("YYYY-MM-DD"),
      currentDate: [n, c],
      basePageUrl: "../../../../",
      rangeText: c ? ["去程", "返程", "去/返"] : [],
      soursePath: "flight",
      startport: this.originUrlParams.fromCode,
      endport: this.originUrlParams.toCode,
      callback: function(e) {
        var a = wx.tcUtil.get(e, "date") || n;
        a != n && t.changeDateCallback(a, "3", n)
      }
    }), c || this.htTrackB1(263, {
      nowDate: wx.tcDate().format("YYYY-MM-DD"),
      currentSearchDate: n
    })
  }), 300, !0),
  changeDateAction: function(t) {
    var e = t.currentTarget.dataset,
      a = e.item,
      i = e.date;
    a.date != i && (r = this.clickLimitAction(r), this.changeDateCallback(a.date, "2", i))
  },
  clickLimitAction: function(t) {
    var e = (new Date).getTime();
    return t.count > 2 && e - t.time <= 1500 ? (wx.showToast({
      title: "点击太快啦",
      mask: !0,
      icon: "none",
      duration: 2e3
    }), {
      count: 0,
      time: e
    }) : {
      count: t.count > 2 ? 0 : t.count + 1,
      time: 0 == t.count ? e : t.time
    }
  }
};