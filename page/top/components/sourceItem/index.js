var e = require("../../utils/proxy"),
  i = require("../../utils/index");
(0, e.$Component)({
  properties: {
    item: {
      type: Object,
      value: null
    },
    index: {
      type: String,
      value: 0
    },
    size: {
      type: String,
      value: "medium"
    },
    hideType: {
      type: String,
      value: "2"
    }
  },
  data: {
    integer: 0,
    decimal: "",
    imageUrl: ""
  },
  observers: {
    item: function(e) {
      if (e) {
        if (e.minPrice) {
          var t = e.minPrice.toString().split(".");
          this.setData({
            integer: t[0],
            decimal: t.length > 1 ? t[1] : ""
          })
        }
        this.setData({
          imageUrl: (0, i.newSetImageSize)(e.imageUrl, "680x480")
        })
      }
    }
  },
  lifetimes: {
    attached: function() {},
    ready: function() {
      this.triggerEvent("ready")
    },
    detached: function() {}
  },
  methods: {
    jump: function() {
      var e = this.data,
        i = e.item,
        t = e.index;
      this.triggerEvent("jump", {
        item: i,
        index: t
      })
    }
  }
});