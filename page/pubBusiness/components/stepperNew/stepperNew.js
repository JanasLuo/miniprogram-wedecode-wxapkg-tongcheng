Component({
  properties: {
    value: {
      type: Number,
      value: 1
    },
    min: {
      type: Number,
      value: 0
    },
    max: {
      type: Number,
      value: 9999
    },
    step: {
      type: Number,
      value: 1
    },
    color: {
      type: String,
      value: "#06C584"
    }
  },
  data: {
    minusDisabled: !1,
    plusDisabled: !1
  },
  observers: {
    "value, min, max": function(e, t, i) {
      this.setData({
        minusDisabled: t >= e,
        plusDisabled: e >= i
      })
    }
  },
  methods: {
    onMinus: function() {
      var e = this.data,
        t = e.value,
        i = e.min;
      if (!e.minusDisabled) {
        if (this.triggerEvent("minus", {
            value: t
          }), i >= t) return void this.triggerEvent("overlimit", {
          type: "minus"
        });
        var a = t - this.data.step;
        this.triggerEvent("change", {
          value: a
        })
      }
    },
    onPlus: function() {
      var e = this.data,
        t = e.value,
        i = e.max;
      if (!e.plusDisabled) {
        if (t >= i) return void this.triggerEvent("overlimit", {
          type: "plus"
        });
        var a = t + this.data.step;
        this.triggerEvent("change", {
          value: a
        })
      }
    }
  }
});