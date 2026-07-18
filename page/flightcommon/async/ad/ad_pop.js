var e, t = require("../../util/iComponent");
(0, ((e = t) && e.__esModule ? e : {
  default: e
}).default)({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    imageUrl: {
      type: String,
      value: ""
    },
    titleUrl: {
      type: String,
      value: ""
    },
    zIndex: {
      type: Number,
      value: 25e3
    }
  },
  data: {
    imgMaxHeight: {
      value: 0,
      text: "0px"
    }
  },
  methods: {
    close: function() {
      this.setData({
        show: !1
      })
    },
    imageLoad: function(e) {
      var t = 750 / (e.currentTarget.dataset.ratio || e.detail.width / e.detail.height);
      t > this.data.imgMaxHeight.value && this.setData({
        imgMaxHeight: {
          value: t,
          text: t + "rpx"
        }
      })
    },
    imageLoad2: function(e) {
      this.selectComponent("#ADPOPUP").updateScrollHeight()
    }
  }
});