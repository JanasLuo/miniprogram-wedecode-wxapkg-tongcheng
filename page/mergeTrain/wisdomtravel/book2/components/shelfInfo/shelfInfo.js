Component({
  properties: {
    name: {
      value: "",
      type: String
    },
    routes: {
      type: Array,
      value: []
    }
  },
  data: {
    isSelected: !0,
    list: [2, 4],
    taxiList: [1],
    hotelList: [1, 3],
    foodList: [2, 3],
    anjianList: [2, 3],
    showDetail: !1,
    resurantList: [1, 2, 3],
    currentPassengerIndex: 0,
    selectedBaggeages: [],
    firstHasBaggege: {},
    secondHasBaggege: {},
    totalBaggegePrice: 0,
    totalBaggegeWeight: 0,
    baggageInfo: {},
    passengers: []
  },
  attached: function() {
    this.setData({
      currentResurantList: this.data.resurantList.slice(0, 1)
    })
  },
  methods: {
    toggleInfo: function() {
      var e = this.data.showDetail ? this.data.resurantList.slice(0, 1) : this.data.resurantList;
      this.setData({
        currentResurantList: e,
        showDetail: !this.data.showDetail
      })
    },
    setPassengers: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      this.setData({
        passengers: e
      }), this.init()
    },
    init: function(e, t) {
      var a = this;
      e && this.setBaggageInfo(t), this.setData({
        currentPassengerIndex: 0
      });
      for (var g = [], s = this.data, n = s.baggageInfo, i = s.firstHasBaggege, r = s.secondHasBaggege, o = n.firstTrip, c = void 0 === o ? [] : o, d = n.secondTrip, l = void 0 === d ? [] : d, f = (n.hasFirst, n.hasTwoTrip, this.data.passengers), h = function(e) {
          for (var t = [], s = [], n = -1, i = -1, r = 0; r < c.length; r++) {
            var o = (c[r].passengerQuantities || []).findIndex((function(t) {
              return t.passengerIndex == e
            }));
            c[r].checked && o > -1 ? (t[r] = c[r], n = r) : t[r] = null
          }
          for (var d = 0; d < l.length; d++) {
            var f = (l[d].passengerQuantities || []).findIndex((function(t) {
              return t.passengerIndex == e
            }));
            l[d].checked && f > -1 ? (s[d] = l[d], i = d) : s[d] = null
          }
          g.push({
            first: t,
            second: s
          }), n > -1 && a.setTotalInfo(g, "1", n), i > -1 && a.setTotalInfo(g, "2", i)
        }, B = 0; B < f.length; B++) h(B);
      var u = {},
        v = {};
      for (var I in g) void 0 !== i[I] && (u[I] = i[I]), void 0 !== r[I] && (v[I] = r[I]);
      this.setData({
        selectedBaggeages: g,
        firstHasBaggege: u,
        secondHasBaggege: v
      })
    },
    updateOrderInfo: function(e, t) {
      this.setBaggageInfo(e), this.setPassengers(t);
      var a = this.data,
        g = a.selectedBaggeages,
        s = a.totalBaggegePrice,
        n = a.firstHasBaggege,
        i = a.secondHasBaggege,
        r = a.totalBaggegeWeight;
      this.triggerEvent("confirm", {
        selectedBaggeages: g,
        totalBaggegePrice: s,
        totalBaggegeWeight: r,
        firstHasBaggege: n,
        secondHasBaggege: i
      })
    },
    setBaggageInfo: function(e) {
      this.setData({
        baggageInfo: e
      })
    },
    setTotalInfo: function(e, t, a) {
      var g = this.data,
        s = g.currentPassengerIndex,
        n = g.baggageInfo,
        i = g.firstHasBaggege,
        r = g.secondHasBaggege,
        o = g.totalBaggegePrice,
        c = g.totalBaggegeWeight,
        d = "1" == t ? "first" : "second",
        l = "1" == t ? "firstTrip" : "secondTrip",
        f = "1" == t ? i : r;
      if (n[l]) {
        for (var h = 0; h < n[l].length; h++) e[s][d][a] ? f[s] = a : f[s] = -1;
        var B = this.getBaggegeTotal(e);
        o = B.total, c = B.weight, this.setData({
          firstHasBaggege: i,
          secondHasBaggege: r,
          totalBaggegePrice: o,
          totalBaggegeWeight: c
        })
      }
    },
    toggleBaggage: function(e) {
      var t = e.currentTarget.dataset,
        a = t.index,
        g = t.router,
        s = this.data,
        n = s.selectedBaggeages,
        i = s.currentPassengerIndex,
        r = s.baggageInfo,
        o = (s.firstHasBaggege, s.secondHasBaggege, s.totalBaggegePrice, s.totalBaggegeWeight, "1" == g ? "first" : "second"),
        c = "1" == g ? "firstTrip" : "secondTrip"; - 1 != a ? n[i][o][a] || (n[i][o] = [], n[i][o][a] = r[c][a]) : n[i][o] = [];
      this.setData({
        selectedBaggeages: n
      }), this.setTotalInfo(n, g, a)
    },
    getBaggegeTotal: function(e) {
      this.data.baggageInfo, e = e || [];
      for (var t = function(e) {
          e = e || [];
          for (var t = 0, a = 0, g = 0; g < e.length; g++) e[g] && (a += ((e[g].extendInfo || {}).baggage || {}).allowance || 0, t += e[g].salePrice);
          return {
            price: t,
            allowance: a
          }
        }, a = 0, g = 0, s = 0; s < e.length; s++) {
        var n = e[s],
          i = n.first,
          r = n.second,
          o = t(i),
          c = t(r);
        a = a + o.price + c.price, g = g + o.allowance + c.allowance
      }
      return {
        total: a,
        weight: g
      }
    },
    togglePassenger: function(e) {
      var t = e.currentTarget.dataset.index;
      this.setData({
        currentPassengerIndex: t
      })
    },
    confirmBaggage: function() {
      var e = this.data,
        t = e.selectedBaggeages,
        a = e.totalBaggegePrice,
        g = e.firstHasBaggege,
        s = e.secondHasBaggege,
        n = e.totalBaggegeWeight;
      this.triggerEvent("confirm", {
        selectedBaggeages: t,
        totalBaggegePrice: a,
        totalBaggegeWeight: n,
        firstHasBaggege: g,
        secondHasBaggege: s
      })
    }
  }
});