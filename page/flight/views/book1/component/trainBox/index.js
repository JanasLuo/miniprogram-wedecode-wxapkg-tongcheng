var t, e = require("../../../../../flightcommon/util/iComponent");
(0, ((t = e) && t.__esModule ? t : {
  default: t
}).default)({
  properties: {
    activeTrainTab: {
      type: String,
      default: ""
    },
    isShowTitle: {
      type: Boolean,
      default: !1
    },
    trains: {
      type: Array,
      value: []
    },
    trainsTransit: {
      type: Array,
      value: []
    },
    showTrainAb: {
      type: String,
      value: ""
    }
  },
  data: {
    imgUrlBase: "https://file.40017.cn/assets/miniApp/book1/train/"
  },
  methods: {
    jumpTrainDetail: function(t) {
      var e = t.detail,
        i = e.type,
        a = void 0 === i ? "" : i,
        r = e.item,
        n = void 0 === r ? {} : r,
        o = e.index,
        l = e.form,
        s = void 0 === l ? "" : l;
      this.triggerEvent("jumpTrainDetail", {
        type: a,
        item: n,
        index: o,
        form: s
      })
    }
  }
});