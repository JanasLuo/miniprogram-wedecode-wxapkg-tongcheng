function t(t) {
  if (Array.isArray(t)) {
    for (var e = 0, a = Array(t.length); e < t.length; e++) a[e] = t[e];
    return a
  }
  return Array.from(t)
}
require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var a = [],
        n = !0,
        s = !1,
        i = void 0;
      try {
        for (var r, o = t[Symbol.iterator](); !(n = (r = o.next()).done) && (a.push(r.value), !e || a.length !== e); n = !0);
      } catch (t) {
        s = !0, i = t
      } finally {
        try {
          !n && o.return && o.return()
        } finally {
          if (s) throw i
        }
      }
      return a
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  a = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (t[n] = a[n])
    }
    return t
  },
  n = require("../../../../train/public/smart"),
  s = require("../../utils/enums"),
  i = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    trainInfo: {
      type: Object,
      value: {}
    },
    sEntity: {
      type: Object,
      value: null,
      observer: function(t) {
        this.onlineSeatShow(t)
      }
    },
    total: {
      type: Number,
      observer: function() {
        this.reset()
      }
    }
  },
  data: {
    maxPassengers: 5,
    chooseSeats: [],
    onlineSeat: {
      isShow: 0,
      isGDC: !1,
      categoryType: "",
      seatList1: [],
      seatList2: [],
      silent: 0,
      isNeedSilent: 0
    },
    seatsNum: 0,
    tips: null
  },
  methods: {
    onlineSeatShow: function(t) {
      if (t) {
        var e = this.data.trainInfo,
          s = (0, n.getVal)(e, "feature.trainFlag", ""),
          i = e.type || "",
          r = a({}, this.data.onlineSeat);
        r.silent = s.indexOf("Q") > -1 ? 1 : 0, r.isShow = 1, r.isGDC = ["GD", "D", "C"].includes(i), r.categoryType = t.categoryType;
        var o = null,
          c = function(e) {
            var s = t.products.map((function(t) {
                return o || (o = (0, n.getVal)(t, "extendInfo.configTextList.subTitle")), a({}, t, {
                  seat: t.productName,
                  checked: 0,
                  submitSeat: "" + e + t.productName,
                  submitRows: e + 1
                })
              })),
              i = s.findIndex((function(t) {
                return t.productName.indexOf("C") > -1
              }));
            return s.splice(i + 1, 0, {
              seat: "过道"
            }), s
          };
        r.seatList1 = c(0), r.seatList2 = c(1), this.setData({
          tips: o,
          seatsNum: 0,
          onlineSeat: r
        })
      } else this.setData({
        "onlineSeat.isShow": 0
      })
    },
    selectSeat: function(a) {
      var n = this.data,
        s = n.onlineSeat,
        i = n.total,
        r = s.seatList1,
        o = s.seatList2,
        c = Number(a.currentTarget.id) || 0,
        u = a.currentTarget.dataset.flag,
        l = 1 == i || 1 == u ? r : o,
        h = 1 == i ? [] : [].concat(t(this.data.chooseSeats)),
        d = l[c];
      if (d && "过道" !== d.seat) {
        if (d.checked = !d.checked, d.checked) h.push(d);
        else {
          var f = h.findIndex((function(t) {
            return t.submitSeat === d.submitSeat
          }));
          f > -1 && h.splice(f, 1)
        }
        if (1 == i && l.forEach((function(t, e) {
            e !== c && (t.checked = 0)
          })), i > 1 && this.counts() > i) {
          var S = h.splice(-2, 1),
            p = e(S, 1)[0];
          [r, o].forEach((function(t) {
            var e = t.find((function(t) {
              return t.submitSeat === p.submitSeat
            }));
            e && (e.checked = 0)
          }))
        }
        this.setData({
          chooseSeats: h,
          onlineSeat: this.data.onlineSeat,
          seatsNum: this.counts()
        })
      }
    },
    counts: function() {
      var t = this.data.onlineSeat,
        e = t.seatList1,
        a = t.seatList2,
        n = e.filter((function(t) {
          return t.checked
        })).length,
        s = 0;
      return this.data.total > 1 && (s = a.filter((function(t) {
        return t.checked
      })).length), n + s
    },
    reset: function() {
      var t = this.data.onlineSeat;
      this.data.chooseSeats = [];
      for (var e = 0; e < this.data.onlineSeat.seatList1.length; e++) t.seatList1[e].checked = 0, t.seatList2[e].checked = 0;
      this.setData({
        onlineSeat: t,
        seatsNum: 0
      })
    },
    validate: function() {
      var t = this.data,
        e = t.chooseSeats,
        a = t.total;
      return !(e.length > 0 && e.length !== a) || (i.showToast("请按照乘客数选择座位"), !1)
    },
    setCreateOrder: function(e) {
      var n, i = this.data;
      if (0 !== i.chooseSeats.length) {
        Array.isArray(e.ancillaries) || (e.ancillaries = []);
        var r = 1,
          o = [];
        i.chooseSeats.forEach((function(t) {
          var e = o.find((function(e) {
            return e.compressData === t.data
          }));
          if (e) e.quantity++, e.passengerQuantities.push({
            passengerIndex: r++,
            quantity: 1
          }), e.useExtJson.rows.push(t.submitRows), e.useExtJson.rows.sort((function(t, e) {
            return t - e
          })), e.useExtJson.acceptOtherSeat = s.ACCEPT_OTHER_SEAT.YES;
          else {
            var a = t.extendInfo,
              n = a.attach12306,
              i = a.categoryName;
            o.push({
              categoryType: t.categoryType,
              attach12306: n,
              categoryName: i,
              compressData: t.data,
              recommendId: t.recommendId || "",
              quantity: 1,
              passengerQuantities: [{
                passengerIndex: r++,
                quantity: 1
              }],
              salePrice: t.salePrice,
              useExtJson: {
                rows: [t.submitRows],
                acceptOtherSeat: s.ACCEPT_OTHER_SEAT.YES,
                defaultSelection: 0
              }
            })
          }
        }));
        var c = o.map((function(t) {
          return a({}, t, {
            useExtJson: JSON.stringify(t.useExtJson)
          })
        }));
        (n = e.ancillaries).push.apply(n, t(c)), this.data.onlineSeat.isNeedSilent && (e.train.silentFlag = !0)
      }
    },
    isNeedSilent: function() {
      var t = this.data.onlineSeat;
      this.setData({
        "onlineSeat.isNeedSilent": t.isNeedSilent ? 0 : 1
      })
    }
  }
});