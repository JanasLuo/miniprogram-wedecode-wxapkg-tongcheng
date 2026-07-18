var t, e = require("../../../../flightcommon/util/iComponent");
(0, ((t = e) && t.__esModule ? t : {
  default: t
}).default)({
  properties: {
    bottomSort: {
      type: Object,
      value: {}
    }
  },
  data: {},
  methods: {
    onBottomSort: function(t) {
      var e = t.currentTarget.dataset,
        o = {
          show: !1,
          sort: e.sort,
          name: e.name
        };
      this.triggerEvent("click-sort", o)
    }
  },
  ready: function() {}
});