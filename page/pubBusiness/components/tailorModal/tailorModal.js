var e = require("../../util/tool"),
  t = require("../../util/wrapConfig");
Component((0, t.wrapComponentConfig)({
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    biz: {
      type: String,
      value: "tailor",
      observer: function(e) {
        this.setData({
          specialist: "usecar" === e ? "包车管家" : "定制师"
        })
      }
    },
    succeed: {
      type: Boolean,
      value: !1
    },
    orderNo: {
      type: String,
      value: ""
    },
    mobile: {
      type: String,
      value: ""
    },
    destName: {
      type: String,
      value: ""
    }
  },
  data: {
    specialist: "定制师",
    timePeriod: "day"
  },
  lifetimes: {
    attached: function() {
      this.setTimePeriod()
    }
  },
  methods: {
    setTimePeriod: function() {
      var e = "day",
        t = (new Date).getHours();
      t >= 5 && 9 > t ? e = "morning" : (5 > t || t >= 22) && (e = "night"), this.setData({
        timePeriod: e
      })
    },
    onCheck: function() {
      (0, e.openUrl)("/jolly/tailor/order?tailorIdStr=" + this.data.orderNo), this.setData({
        visible: !1
      })
    },
    onClose: function() {
      this.setData({
        visible: !1
      })
    }
  }
}));