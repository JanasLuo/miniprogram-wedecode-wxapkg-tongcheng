var t = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    fs: {
      type: Array,
      value: []
    },
    transferType: {
      type: String,
      value: "TTT"
    },
    isDifferentStation: {
      type: String,
      value: ""
    },
    isFromListRecSameTrain: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  methods: {
    trainStopClick: function(t) {
      var e = t.currentTarget.dataset.ss;
      this.triggerEvent("train-stop-click-fun", {
        train: e
      })
    },
    transferMapClick: function(e) {
      t.pushEvent("hxwx-new-zxxz-train-zzhc-click", {
        trafficGuide: "换乘导航"
      }), this.triggerEvent("transfer-map-click-fun", e)
    },
    transferTipClick: function(e) {
      t.pushEvent("hxwx-new-zxxz-train-zzhc-click", {
        trafficGuide: "换乘攻略"
      }), this.triggerEvent("transfer-tip-click-fun", e.currentTarget.dataset)
    }
  }
});