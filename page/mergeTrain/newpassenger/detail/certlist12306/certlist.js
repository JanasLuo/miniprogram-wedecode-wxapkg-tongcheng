var e = require("../../detail/certlistBehavior.js");
Component({
  behaviors: [e],
  properties: {
    loveCare: {
      type: Boolean,
      value: !1
    },
    hx: {
      type: Object,
      value: {}
    },
    selectedPassType: {
      type: Object,
      value: {}
    },
    certNoTips: {
      type: String,
      value: ""
    }
  },
  data: {},
  methods: {}
});