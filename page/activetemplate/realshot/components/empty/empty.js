Component({
  properties: {
    type: {
      type: String,
      value: "network"
    },
    title: {
      type: String,
      value: ""
    },
    desc: {
      type: String,
      value: ""
    }
  },
  data: {},
  methods: {
    onRetry: function() {
      this.triggerEvent("retry")
    }
  }
});