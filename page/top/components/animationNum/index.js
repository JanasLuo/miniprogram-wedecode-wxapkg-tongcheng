(0, require("../../utils/proxy").$Component)({
  properties: {
    preTotalPrice: {
      type: Number,
      value: 0
    },
    price: {
      type: Number || String,
      value: "",
      observer: function(e, t) {
        this.animateFn()
      }
    },
    valuesCount: {
      type: Number,
      value: 3
    },
    duration: {
      type: Number,
      value: 200
    },
    noNeed: {
      type: String,
      value: 0
    }
  },
  data: {
    pList: [],
    CUBICBEZIER: "ease-out",
    translateOffset: -90
  },
  lifetimes: {
    attached: function() {},
    detached: function() {}
  },
  methods: {
    generatePriceArray: function(e, t, a) {
      if (1 == this.properties.noNeed) return [this.parseDecimal(t, 2)];
      var i = [this.parseDecimal(t, 2)];
      if (e !== t) {
        for (var r = (t - e) / (a - 1), n = 1; a - 1 > n; n++) i.push(this.parseDecimal(e + n * r, 0));
        i.push(this.parseDecimal(e, 2))
      }
      return t > e ? i.reverse() : i
    },
    parseDecimal: function(e, t) {
      return parseFloat(e.toFixed(t))
    },
    animateFn: function() {
      var e = this,
        t = this.properties,
        a = t.preTotalPrice,
        i = t.price,
        r = t.valuesCount,
        n = t.duration,
        s = this.generatePriceArray(a, i, r),
        u = -44 * (s.length - 1);
      this.setData({
        pList: s,
        translateOffset: u
      }, (function() {
        e.setData({
          currentOffset: i > a ? u : 0,
          animationClass: i > a ? "price-up-animation" : "price-down-animation"
        }), setTimeout((function() {
          e.setData({
            animationClass: ""
          })
        }), n)
      }))
    }
  }
});