var e = require("../../common/js/date"),
  t = require("../../../../mergeTraincommon/script/tUtil"),
  i = null;
module.exports = Behavior({
  data: {
    maxReducePopInfo: null,
    maxReducePrice: 0,
    maxReducePricePop: null
  },
  methods: {
    showMaxReducePricePop: function() {
      var o = this.data.maxReducePopInfo || {},
        a = o.maxReducePrice,
        r = o.reductPricePopCount;
      if (a && r) {
        var c = t.getStorage("maxReducePricePop"),
          u = (0, e.formatDate)(new Date, "YYYY-MM-DD");
        if (!c || c.date !== u || c.date === u && c.count < r) {
          i = this.selectComponent("#maxReducePricePop"), this.setData({
            maxReducePrice: a
          }, (function() {
            i && i.setConfig({
              title: "",
              zIndex: 110,
              bgClose: !1,
              closeTouch: !0
            }).showPopMasker()
          }));
          var n = (c && c.count ? c.count : 0) + 1;
          t.setStorage("maxReducePricePop", {
            date: u,
            count: n
          });
          var d = this.data.maxReducePopInfo || {},
            s = d.trafficType,
            m = d.fromCity,
            x = d.toCity,
            P = d.transferCity,
            f = d.minPrice,
            p = d.airportSubsidy;
          t.pushEvent("wx-zuoxixuanzenew-zuoxi1-yhjxtc-show", {
            trafficType: s,
            fromCity: m,
            toCity: x,
            middleCity: P || "",
            flightMinPrice: f || 0,
            MaxDiscount: a || 0,
            airportDiscount: p || 0
          })
        }
      }
    },
    hideMaxReducePricePop: function() {
      i && i.hidePopMasker();
      var e = this.data.maxReducePopInfo || {},
        o = e.trafficType,
        a = e.fromCity,
        r = e.toCity,
        c = e.transferCity,
        u = e.minPrice,
        n = e.maxReducePrice,
        d = e.airportSubsidy;
      t.pushEvent("wx-zuoxixuanzenew-zuoxi1-yhjxtc-click", {
        trafficType: o,
        fromCity: a,
        toCity: r,
        middleCity: c || "",
        flightMinPrice: u || 0,
        MaxDiscount: n || 0,
        airportDiscount: d || 0
      })
    }
  }
});