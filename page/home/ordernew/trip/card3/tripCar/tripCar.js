var e = require("../../bury/index.js"),
  a = require("../../behavior/depBehavior");
Component({
  behaviors: [a],
  properties: {},
  data: {},
  methods: {
    openNav: function() {
      var a = (this.data.order || {}).imageJumpUrl;
      if (a) this._singleOpenUrl(a);
      else if (this.data.order.extendData.departureDetil) {
        var t = this.data.order.extendData,
          r = t.departure,
          i = t.departureDetil,
          d = t.longitude,
          n = t.latitude;
        this.navigation({
          gdLat: n,
          gdLon: d,
          navigationText: i,
          address: "".concat(r, "最佳上车地点")
        });
        var o = "用车导航";
        (0, e.mainPartClick)(this.data.order, o, o)
      } else if (this.data.order.extendData.driverLocationUrl) {
        this._singleOpenUrl(this.data.order.extendData.driverLocationUrl);
        (0, e.mainPartClick)(this.data.order, "城际用车导航", "城际用车导航")
      }
    }
  }
});