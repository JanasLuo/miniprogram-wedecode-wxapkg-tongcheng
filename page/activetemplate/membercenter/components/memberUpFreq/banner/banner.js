var t = require("../../../util/index"),
  a = t.ajax,
  e = t.go,
  n = t.vmV3;
Component({
  properties: {},
  data: {
    bannerList: null
  },
  lifetimes: {
    attached: function() {
      this.getBannerList()
    }
  },
  methods: {
    getBannerList: function() {
      var t = this;
      a({
        url: "memberportal/getBannerList",
        method: "get",
        data: {}
      }).then((function(a) {
        var e, r = a.data || {};
        if (200 == r.code && (null === (e = r.data) || void 0 === e ? void 0 : e.length) > 0) {
          t.setData({
            bannerList: r.data
          });
          for (var i = 0; i < r.data.length; i++) {
            var d = r.data[i];
            n.evFreq("运营位模块", "曝光^先知人群：".concat(d.advTitle), "曝光")
          }
        }
      }))
    },
    clickBanner: function(t) {
      var a = t.currentTarget.dataset.item;
      n.evFreq("运营位模块", "点击^先知人群：".concat(a.advTitle), "点击"), e(a.jumpLinkUrl)
    }
  }
});