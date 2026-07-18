var t = Object.assign || function(t) {
  for (var e = 1; e < arguments.length; e++) {
    var o = arguments[e];
    for (var a in o) Object.prototype.hasOwnProperty.call(o, a) && (t[a] = o[a])
  }
  return t
};
(0, require("../../../../utils/proxy").$Component)({
  properties: {
    showRedsInfo: {
      type: Boolean,
      value: !1
    },
    noBookInfo: {
      type: Boolean,
      value: !1
    },
    showOrder: {
      type: Boolean,
      value: !1
    },
    couponDetailDes: {
      type: Array,
      value: []
    },
    redsBatchno: {
      type: String,
      value: ""
    },
    bookingNotesReds: {
      type: Object,
      value: null
    },
    noshowback: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  lifetimes: {
    created: function() {},
    attached: function() {
      var t = wx.getSystemInfoSync().windowHeight,
        e = 750 / wx.getSystemInfoSync().windowWidth;
      this.setData({
        scrollHeight: (.7 * t - 115) * e,
        scrollHeightOneItem: (.7 * t - 70.5) * e
      })
    },
    ready: function() {
      var t = this;
      this.data.couponDetailDes.forEach((function(e, o) {
        e.batchNo == t.data.redsBatchno && t.setData({
          scrollx: "item" + o
        })
      }))
    },
    detached: function() {}
  },
  methods: {
    closeRedsInfo: function() {
      this.triggerEvent("closeRedsInfo", t({}, this.data.bookingNotesReds, {
        fromRedsInfo: !0,
        noBookInfo: this.data.noBookInfo
      }))
    },
    changeTab: function(t) {
      var e = t.currentTarget.dataset.redsbatchno,
        o = t.currentTarget.dataset.id;
      this.setData({
        redsBatchno: e,
        scrollx: o
      })
    }
  }
});