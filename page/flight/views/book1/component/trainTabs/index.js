var t, e = require("../../../../../flightcommon/util/iComponent"),
  a = (t = e) && t.__esModule ? t : {
    default: t
  },
  i = require("../../../../fcommon/scripts/setData");
(0, a.default)({
  properties: {
    isFixed: {
      type: Boolean,
      value: !1
    },
    activeTrainTab: {
      type: String,
      default: ""
    },
    offsetTop: {
      type: Number,
      value: 0
    },
    trainTabList: {
      type: Array,
      value: []
    }
  },
  data: {
    cIndex: 0
  },
  attached: function() {},
  methods: {
    switchTab: function(t) {
      var e = this.data.activeTrainTab,
        a = t.currentTarget.dataset,
        r = a.index,
        n = a.type;
      n != e && (i.$setData.call(this, {
        cIndex: r
      }), this.triggerEvent("switchTab", {
        index: r,
        type: n
      }))
    }
  }
});