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
    fs: {
      type: Array,
      value: []
    },
    fromSource: {
      type: Number,
      value: "1"
    },
    day1: {
      type: String,
      value: ""
    },
    planInfo: {
      type: Object,
      value: {}
    },
    tg_Type: {
      type: String,
      value: ""
    },
    threeSameTrainType: {
      type: Number,
      value: [],
      observer: function(t) {
        if (t && t > 0) {
          var e = [1, 3].indexOf(t) > -1 ? 1 : 0;
          this.setData({
            sIndex: e
          })
        }
      }
    },
    tcDuomaiInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    sIndex: 0
  },
  attached: function() {
    this.init()
  },
  ready: function() {},
  methods: {
    init: function() {},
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