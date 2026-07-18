var e, t = require("../../../../flightcommon/util/iComponent");
(0, ((e = t) && e.__esModule ? e : {
  default: e
}).default)({
  properties: {
    list: {
      type: Array,
      value: []
    }
  },
  data: {},
  attached: function() {},
  methods: {
    callTel: function(e) {
      var t = (e.currentTarget.dataset || {}).tel,
        a = void 0 === t ? "" : t;
      a && wx.makePhoneCall({
        phoneNumber: a
      })
    }
  }
});