Component({
  properties: {
    fs: {
      type: Array,
      value: []
    },
    day1: {
      type: String,
      value: ""
    }
  },
  data: {},
  methods: {
    trainStopClick: function() {
      this.triggerEvent("train-stop-click-fun")
    },
    showpullInByIdCard: function(t) {
      var e = this;
      this.data.timerTem && clearTimeout(this.data.timerTem);
      var a = setTimeout((function() {
        e.setData({
          showpullInByIdCardFlag: !1
        })
      }), 3e3);
      this.setData({
        timerTem: a
      })
    }
  }
});