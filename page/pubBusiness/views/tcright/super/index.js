Component({
  properties: {
    data: {
      type: Array,
      value: []
    },
    more: {
      type: Object,
      value: {}
    }
  },
  methods: {
    click: function(t) {
      this.triggerEvent("click", {
        fromChildComp: !0,
        info: t.currentTarget.dataset
      })
    }
  }
});