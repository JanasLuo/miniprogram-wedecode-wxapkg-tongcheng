require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    routeIndex: Number,
    seatType: {
      type: String,
      value: ""
    },
    total: {
      type: Number,
      observer: function(e, t) {
        this.reset()
      }
    },
    shelfETicketSeat: {
      type: Object,
      value: {},
      observer: function(e) {
        this.setData({
          onlineSeat: e.onlineSeatShow
        })
      }
    },
    showMZ: {
      type: Boolean,
      value: !1
    },
    shelfETicketSeatShowLength: {
      type: Number,
      value: 0
    },
    notShowSeatNum: {
      type: Number,
      value: 5
    },
    hideRoute: {
      type: Boolean,
      value: !1
    },
    choosedSeatShelf: {
      type: Array,
      value: []
    },
    id: {
      type: Number,
      value: 0
    }
  },
  data: {
    chooseSeats: [],
    seatsNum: 0,
    chooseSeat: {},
    mzTips: ["优先按指定座席出票，若指定座席无票，将自动分配其他座席"],
    showMZTips: !1
  },
  methods: {
    selectSeat: function(e) {
      var t = this.data,
        a = t.onlineSeat.seatList1,
        s = t.onlineSeat.seatList2,
        i = t.chooseSeats;
      if (this.setData({
          showMZTips: !0
        }), 1 == t.total) {
        i = [];
        for (var h = 0; h < a.length; h++) h == e.currentTarget.id ? (a[h].checked = !a[h].checked, a[h].checked && i.push(a[h])) : a[h].checked = 0
      } else {
        if (1 == e.currentTarget.dataset.flag) {
          for (var n = "", c = 0; c < a.length; c++) c == e.currentTarget.id && (a[c].checked = !a[c].checked, a[c].checked && i.push(a[c]), a[c].checked || (n = a[c].submitSeat));
          if ("" != n)
            for (var o = 0; o < i.length; o++) n == i[o].submitSeat && i.splice(o, 1)
        } else {
          for (var r = "", l = 0; l < s.length; l++) l == e.currentTarget.id && (s[l].checked = !s[l].checked, s[l].checked && i.push(s[l]), s[l].checked || (r = s[l].submitSeat));
          if ("" != r)
            for (var u = 0; u < i.length; u++) r == i[u].submitSeat && i.splice(u, 1)
        }
        if (this.counts() > this.data.total)
          for (var d = i.splice(-2, 1), S = 0; S < a.length; S++) a[S].submitSeat == d[0].submitSeat && (a[S].checked = 0), s[S].submitSeat == d[0].submitSeat && (s[S].checked = 0)
      }
      this.setData({
        chooseSeats: i,
        onlineSeat: t.onlineSeat,
        seatsNum: this.counts()
      });
      var f = this.data.shelfETicketSeat || [];
      this.triggerEvent("change", {
        shelfETicketSeat: f
      })
    },
    counts: function() {
      for (var e = 0, t = 0, a = 0; a < this.data.onlineSeat.seatList1.length; a++) this.data.onlineSeat.seatList1[a].checked && e++;
      if (this.data.total > 1)
        for (var s = 0; s < this.data.onlineSeat.seatList2.length; s++) this.data.onlineSeat.seatList2[s].checked && t++;
      return e + t
    },
    reset: function() {
      var e = this.data.onlineSeat;
      this.data.chooseSeats = [];
      for (var t = this.data.onlineSeat && this.data.onlineSeat.seatList1 && this.data.onlineSeat.seatList1.length, a = 0; t > a; a++) e.seatList1[a].checked = 0, e.seatList2[a].checked = 0;
      this.setData({
        onlineSeat: e,
        seatsNum: 0
      });
      var s = this.data.shelfETicketSeat || [];
      this.triggerEvent("change", {
        shelfETicketSeat: s
      })
    }
  }
});