Component({
  properties: {
    transferType: {
      type: String,
      value: ""
    },
    si: {
      type: Number,
      value: 0
    },
    s: {
      type: Object,
      value: {}
    },
    fromSource: {
      type: Number,
      value: "1"
    },
    moreTrainStyle: {
      type: Boolean,
      value: !1
    },
    day1: {
      type: String,
      value: ""
    },
    laosStations: {
      type: Array,
      value: []
    },
    tg_Type: {
      type: String,
      value: ""
    },
    threeSameTrainType: Number
  },
  data: {
    isTI: !1
  },
  attached: function() {
    this.init()
  },
  ready: function() {},
  methods: {
    init: function() {
      var t = this.data.transferType;
      this.setData({
        isTI: "TI" == t || "IT" == t
      })
    },
    trainStopClick: function(t) {
      var e = t.currentTarget.dataset.ss;
      this.triggerEvent("train-stop-click-fun", {
        ss: e
      })
    },
    showpullInByIdCard: function(t) {
      var e = this,
        a = t.currentTarget.dataset;
      if (!a.source || 2 != a.source) {
        this.setData({
          showpullInByIdCardFlag: !0
        }), this.data.timerTem && clearTimeout(this.data.timerTem);
        var r = setTimeout((function() {
          e.setData({
            showpullInByIdCardFlag: !1
          })
        }), 3e3);
        this.setData({
          timerTem: r
        })
      }
    }
  }
});