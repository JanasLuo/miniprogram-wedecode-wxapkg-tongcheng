var e, t = require("../../../util/iComponent");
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
    shareInfo: {
      type: Object,
      value: {
        title: "",
        path: "",
        imageUrl: ""
      }
    },
    zIndex: {
      type: Number,
      value: 25e3
    }
  }
});