var e, t = require("../common/popup"),
  o = require("../../../../util/iComponent");
(0, ((e = o) && e.__esModule ? e : {
  default: e
}).default)({
  options: {
    multipleSlots: !0,
    virtualHost: !0
  },
  properties: {
    iconType: {
      type: String,
      value: ""
    },
    position: {
      type: String,
      value: "center"
    }
  },
  behaviors: [t.popup],
  data: {
    name: "DL"
  }
});