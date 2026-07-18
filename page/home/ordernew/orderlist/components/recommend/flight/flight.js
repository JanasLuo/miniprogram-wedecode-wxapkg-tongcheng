var t = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
Component({
  properties: {
    desc: String,
    flightList: {
      type: Array,
      value: [],
      observer: function(e, a) {
        if (e && e.length) {
          for (var n = 0; n < e.length; n++) {
            var r = e[n];
            if (r.extendData = r.extendData || {}, r.extendData.startDate) {
              var i = new Date(r.extendData.startDate);
              i ? (r.extendData.startDateDesc = i.getMonth() + 1 + "月" + i.getDate() + "日", r.extendData.weekTxt = t[i.getDay()]) : (r.extendData.startDateDesc = "", r.extendData.weekTxt = "")
            }
          }
          this.setData({
            flightList: e
          })
        }
      }
    },
    banner: {
      type: Object,
      value: {
        url: "",
        picurl: "",
        viewBanner: !1
      }
    }
  },
  data: {},
  methods: {
    bannerLink: function(t) {
      this.triggerEvent("forward", {
        link: this.data.banner.url,
        label: "机票",
        action: "订单空态页Banner",
        category: "微信同程入口-订单-小程序",
        value: "^505_001^0^"
      })
    },
    flightLink: function(t) {
      var e = t.currentTarget.dataset.item,
        a = t.currentTarget.dataset.index;
      if (e) {
        var n = e.extendData || {},
          r = "^505_001^".concat(a, "^").concat(e.productId, "^").concat(n.startCityId, "^").concat(n.endCityId, "^").concat(n.startCityCode, "^").concat(n.endCityCode, "^").concat(n.val, "^");
        this.triggerEvent("forward", {
          link: e.url,
          label: "机票",
          action: "订单空态页",
          category: "微信同程入口-订单-小程序",
          value: r
        })
      }
    }
  }
});