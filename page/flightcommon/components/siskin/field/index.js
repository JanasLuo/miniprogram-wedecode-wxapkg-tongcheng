var t = require("../common/input.js");
Component({
  options: {
    multipleSlots: !0
  },
  behaviors: [t.input],
  data: {
    error: null
  },
  methods: {
    handleError: function(t) {
      this.setData({
        error: t.detail
      }), this.triggerEvent("error", t.detail)
    },
    handleFocus: function(t) {
      this.triggerEvent("focus", t.detail)
    },
    handleInput: function(t) {
      this.triggerEvent("input", t.detail)
    },
    handleBlur: function(t) {
      this.triggerEvent("blur", t.detail)
    },
    handleChange: function(t) {
      this.triggerEvent("change", t.detail)
    }
  }
});