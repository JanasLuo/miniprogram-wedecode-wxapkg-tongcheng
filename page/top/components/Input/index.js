(0, require("../../utils/proxy").$Component)({
  behaviors: [],
  properties: {
    value: {
      type: String,
      value: ""
    },
    placeholder: {
      type: String,
      value: "请输入内容"
    },
    type: {
      type: String,
      value: "text"
    },
    maxlength: {
      type: Number,
      value: 140
    }
  },
  data: {
    isFocused: !1
  },
  methods: {
    onInput: function(t) {
      var e = t.detail;
      this.triggerEvent("input", e)
    },
    onFocus: function() {
      this.setData({
        isFocused: !0
      }), this.triggerEvent("focus")
    },
    onBlur: function() {
      this.setData({
        isFocused: !1
      }), this.triggerEvent("blur")
    },
    onClear: function() {
      this.triggerEvent("input", {
        value: ""
      })
    }
  }
});