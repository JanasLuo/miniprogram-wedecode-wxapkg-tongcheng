(0, require("../../utils/proxy").$Component)({
  properties: {
    text: {
      type: String,
      value: ""
    },
    styleConfig: {
      type: Object,
      value: {
        fontSize: 20,
        strokeSize: 6,
        fillColor: "#111",
        strokeColor: "#fff",
        extraStyle: ""
      }
    },
    fromMap: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    fillStyle: "",
    strokeStyle: ""
  },
  created: function() {},
  lifetimes: {
    attached: function() {
      this.dealStyleInfo()
    }
  },
  methods: {
    dealStyleInfo: function() {
      var t = this.data.styleConfig,
        e = void 0 === t ? {} : t,
        o = "line-height:" + e.fontSize + "rpx;font-size:" + e.fontSize + "rpx;color:" + e.fillColor + ";";
      e.extraStyle && (o += e.extraStyle), this.setData({
        fillStyle: o,
        strokeStyle: o + "-webkit-text-stroke:" + e.strokeColor + " " + e.strokeSize + "rpx;"
      })
    }
  }
});