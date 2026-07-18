var e = require("../../../../../utils/proxy"),
  t = require("../../../../../track/eventTrack");
(0, e.$Component)({
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    cardInfoList: {
      type: Array,
      value: []
    },
    selectBatch: {
      type: Object,
      value: {}
    },
    detailRightInfo: {
      type: Object,
      value: {}
    },
    mileage: {
      type: Object,
      value: {}
    },
    benefitsAbRes: {
      type: Boolean,
      value: !1
    },
    cardExpandStateList: {
      type: Array,
      value: []
    },
    hasResourceCityCardTag: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    currentIndex: 0
  },
  methods: {
    jumpFn: function(e) {
      var a = e.currentTarget.dataset,
        r = a.index,
        i = a.title,
        n = this.data,
        c = n.cardInfoList,
        o = n.detailRightInfo;
      t.EventTrack.track(100051, {
        list: c,
        detailRightInfo: o,
        clickType: i
      }), this.setData({
        currentIndex: r
      })
    },
    closeCardPopAndReload: function() {
      this.triggerEvent("close")
    },
    checkCouponDetail: function(e) {
      var t = e.currentTarget.dataset,
        a = t.item,
        r = t.index;
      this.triggerEvent("checkCouponDetail", {
        item: a,
        index: r
      })
    },
    receiveBatch: function(e) {
      var t = e.currentTarget.dataset.item;
      this.triggerEvent("receiveBatch", t)
    }
  }
});