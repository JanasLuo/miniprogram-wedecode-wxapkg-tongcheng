var e = require("../../../../../utils/proxy");
require("../../../../../utils/util");
(0, e.$Component)({
  behaviors: [],
  properties: {
    filterInfo: {
      type: Array,
      value: []
    },
    lowPrice: {
      type: Number,
      value: 0
    },
    highPrice: {
      type: Number,
      value: 1500
    },
    selectedStar: {
      type: Array,
      value: []
    }
  },
  data: {
    min: 0,
    max: 1500,
    minValue: 0,
    maxValue: 1500,
    showPriceText: "",
    starsInfo: [],
    isMulti: !1
  },
  lifetimes: {
    attached: function() {
      this.handleSelectedPrice(), this.handleStarsData(), this.handleShowPrice()
    }
  },
  methods: {
    handleStarsData: function() {
      var e = this.properties,
        t = e.filterInfo,
        i = e.selectedStar,
        n = t.find((function(e) {
          return 4 === e.filterId
        }));
      n && n.subFilters && (n.subFilters.forEach((function(e) {
        var t = e.name.split("/");
        i.forEach((function(t) {
          t.filterId === e.filterId && (e.isSelected = !0)
        })), e.title = t[0], e.subTitle = t[1]
      })), this.setData({
        starsInfo: n.subFilters || [],
        isMulti: !!n.multi
      }))
    },
    handleSelectedPrice: function() {
      var e = this.properties,
        t = e.lowPrice,
        i = e.highPrice,
        n = this.data,
        a = n.minValue,
        r = n.maxValue;
      (t !== a || i !== r) && this.setData({
        minValue: t,
        maxValue: i
      })
    },
    handleShowPrice: function() {
      var e = this.data,
        t = e.max,
        i = e.min,
        n = e.minValue,
        a = e.maxValue,
        r = [{
          condition: function() {
            return n === i && a === t
          },
          execute: function() {
            return "不限"
          }
        }, {
          condition: function() {
            return a === t
          },
          execute: function() {
            return "¥" + n + "+"
          }
        }, {
          condition: function() {
            return n === i
          },
          execute: function() {
            return "¥" + a + "以下"
          }
        }, {
          condition: function() {
            return n === a
          },
          execute: function() {
            return "¥" + n
          }
        }, {
          condition: function() {
            return !0
          },
          execute: function() {
            return "¥" + n + "-" + a
          }
        }],
        u = !0,
        s = !1,
        o = void 0;
      try {
        for (var c, l = r[Symbol.iterator](); !(u = (c = l.next()).done); u = !0) {
          var f = c.value;
          if (f.condition()) return void this.setData({
            showPriceText: f.execute()
          })
        }
      } catch (e) {
        s = !0, o = e
      } finally {
        try {
          !u && l.return && l.return()
        } finally {
          if (s) throw o
        }
      }
    },
    onSliderChange: function(e) {
      var t = this,
        i = e.detail,
        n = i.min,
        a = i.max;
      this.setData({
        minValue: n,
        maxValue: a
      }, (function() {
        t.handleShowPrice()
      }))
    },
    selectedStar: function(e) {
      var t = this.data.isMulti,
        i = e.currentTarget.dataset.index,
        n = this.data.starsInfo;
      t ? n[i].isSelected = !n[i].isSelected || !n[i].isSelected : (n.forEach((function(e) {
        e.isSelected = !1
      })), n[i].isSelected = !0), this.setData({
        starsInfo: n
      })
    },
    resetData: function() {
      var e = this.data,
        t = e.starsInfo,
        i = e.min,
        n = e.max;
      t.forEach((function(e) {
        e.isSelected = !1
      })), this.setData({
        minValue: i,
        maxValue: n,
        showPriceText: "不限",
        starsInfo: t
      })
    },
    toView: function() {
      var e = this.data,
        t = e.minValue,
        i = e.maxValue,
        n = e.starsInfo.filter((function(e) {
          return e.isSelected
        }));
      this.triggerEvent("toView", {
        minValue: t,
        maxValue: i,
        selectedStars: n
      })
    },
    closePop: function() {
      this.triggerEvent("closePop")
    }
  }
});