Component({
  properties: {
    data: {
      type: Array,
      value: []
    },
    hotIsShowRemain: {
      type: Boolean,
      value: !1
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