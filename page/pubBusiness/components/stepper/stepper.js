Component({
  properties: {
    value: {
      type: Number,
      value: 1
    },
    min: {
      type: Number,
      value: 1
    },
    max: {
      type: Number,
      value: 1e3
    },
    step: {
      type: Number,
      value: 1
    },
    disabled: {
      type: Boolean,
      value: !1
    },
    index: {
      type: Number,
      value: 0
    }
  },
  data: {},
  methods: {
    getScale: function() {
      var a = 1;
      return this.data.step != parseInt(this.data.step) && (a = Math.pow(10, (this.data.step + "").split(".")[1].length)), a
    },
    blur: function(a) {
      var t = a.detail.value;
      t = isNaN(+t) ? this.data.min : Math.min(Math.max(+t, this.data.min), this.data.max), Object.is(t, this.data.value) || this.setData({
        value: t
      }), this.handleChange(t, "blur")
    },
    calcNum: function(a) {
      if (!this.data.disabled) {
        var t = this.getScale(),
          e = this.data.value * t;
        e += this.data.step * t * ("plus" === a ? 1 : -1), (e = Math.min(Math.max(e / t, this.data.min), this.data.max)) < this.data.min || e > this.data.max || this.handleChange(e, a)
      }
    },
    plus: function() {
      this.calcNum("plus")
    },
    reduce: function() {
      this.calcNum("reduce")
    },
    handleChange: function(a, t) {
      this.data.disabled || this.triggerEvent("change", {
        value: a,
        type: t,
        index: this.data.index
      })
    }
  }
});