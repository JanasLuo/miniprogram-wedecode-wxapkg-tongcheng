(0, require("../../utils/proxy").$Component)({
  externalClasses: ["custom-class"],
  properties: {
    minFontSize: {
      type: Number,
      value: 16
    },
    defaultFontSize: {
      type: Number,
      value: 20
    },
    maxLength: {
      type: Number,
      value: 0
    },
    text: {
      type: String,
      value: ""
    }
  },
  data: {
    fontSize: ""
  },
  lifetimes: {
    attached: function() {
      this.getFontSize()
    }
  },
  methods: {
    getFontSize: function() {
      var t = this.data,
        e = t.minFontSize,
        i = t.defaultFontSize,
        n = t.maxLength,
        a = t.text.length,
        o = i;
      a > 0 && a > n && (o = n * i / a, e && e > o && (o = e)), this.setData({
        fontSize: o + "rpx"
      })
    }
  }
});