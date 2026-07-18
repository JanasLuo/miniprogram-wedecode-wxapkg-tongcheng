var e = require("../../../../../util/util.js");
Component({
  properties: {
    trainData: {
      type: Object,
      value: {}
    },
    hxOpt: {
      type: Object,
      value: {},
      observer: function(e, a) {
        this.getDaysBetween(e, this.data.trainData)
      }
    },
    duomaiItem: {
      type: Object,
      value: {},
      observer: function(e, a) {
        this.getDaysBetween(e, "duomaiSearch")
      }
    },
    isDuomaiSearch: {
      type: Boolean,
      value: !1
    },
    loveCare: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    paramsCrossDay: {}
  },
  methods: {
    getDaysBetween: function(a, t) {
      if (5 != a.flag) {
        var o = "",
          r = "",
          i = "";
        4 == a.flag ? (o = t.fromDateCn, r = a.midFromDate, i = t.toDateCn) : 3 == a.flag ? (o = "duomaiSearch" == t ? a.fromDateTimeStr : a.fromDate, r = "duomaiSearch" == t ? a.MiddleStationTimeStr : t.fromDateCn, i = "duomaiSearch" == t ? a.ToDateTime : t.toDateCn) : 2 == a.flag ? (o = "duomaiSearch" == t ? a.fromDateTimeStr : t.fromDateCn, r = "duomaiSearch" == t ? a.MiddleStationTimeStr : t.toDateCn, i = "duomaiSearch" == t ? a.ToDateTime : a.toDate) : (o = t.fromDateCn, r = t.toDateCn, i = a.toDate);
        var m = function(a) {
            var t = e.parseDate(a);
            return t = e.format(t, "yyyy-MM-dd"), e.parseDate(t)
          },
          n = function(e, a) {
            var t = (e.getTime() - a.getTime()) / 864e5;
            return isNaN(t) || 0 > t || t > 30 ? 0 : t = Math.floor(t)
          },
          D = m(o),
          s = m(r),
          u = m(i),
          d = {
            day1: n(s, D),
            day2: n(u, D)
          };
        console.log(o, r, i, d), this.setData({
          paramsCrossDay: d
        })
      }
    }
  }
});