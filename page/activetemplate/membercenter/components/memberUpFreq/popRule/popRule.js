Component({
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    title: {
      type: String,
      value: "规则说明"
    },
    text: {
      type: String,
      value: "",
      optionalTypes: [null, void 0]
    },
    button: {
      type: String,
      value: "知道了"
    }
  },
  data: {},
  methods: {
    clickClose: function() {
      this.setData({
        visible: !1
      })
    }
  }
});