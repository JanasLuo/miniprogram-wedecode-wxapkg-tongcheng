var t, e = require("../../../../../flightcommon/util/iComponent");
(0, ((t = e) && t.__esModule ? t : {
  default: t
}).default)({
  properties: {
    list: {
      type: Array,
      value: []
    },
    showTrainAb: {
      type: String,
      value: ""
    },
    from: {
      type: String,
      value: ""
    }
  },
  data: {
    imgUrlBase: "https://file.40017.cn/assets/miniApp/book1/train/"
  },
  methods: {
    jumpTrainDetail: function(t) {
      var e = this.data.from,
        i = t.currentTarget.dataset,
        r = i.item,
        a = i.index;
      this.triggerEvent("jumpTrainDetail", {
        type: "zd",
        item: r,
        index: a,
        from: e
      })
    }
  }
});