Component({
  properties: {
    desc: String,
    hotelList: {
      type: Array,
      value: [],
      observer: function(t, e) {
        t && t.length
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
        label: "酒店",
        action: "订单空态页Banner",
        category: "微信同程入口-订单-小程序",
        value: "^505_001^0^"
      })
    },
    hotelLink: function(t) {
      var e = t.currentTarget.dataset.item,
        a = t.currentTarget.dataset.index;
      if (e) {
        var r = e.extendData || {},
          n = "^505_001^".concat(a, "^").concat(e.productId, "^").concat(r.resId, "^").concat(r.val, "^");
        this.triggerEvent("forward", {
          link: e.url,
          label: "酒店",
          action: "订单空态页",
          category: "微信同程入口-订单-小程序",
          value: n
        })
      }
    }
  }
});