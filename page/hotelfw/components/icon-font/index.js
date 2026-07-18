Component({
  options: {
    virtualHost: !0
  },
  properties: {
    size: {
      type: String,
      value: ""
    },
    color: {
      type: String,
      value: ""
    },
    char: {
      type: String,
      value: ""
    },
    type: {
      type: String,
      value: "iconfont3"
    },
    myStyle: {
      type: String,
      value: ""
    }
  },
  data: {},
  observers: {
    char: function(t) {
      this.updateUnicode(t)
    }
  },
  attached: function() {
    this.data.char && this.updateUnicode(this.data.char)
  },
  methods: {
    updateUnicode: function(t) {
      t && this.setData({
        unicode: String.fromCharCode(parseInt(t, 16))
      })
    },
    tap: function() {
      this.triggerEvent("onTap")
    }
  }
});