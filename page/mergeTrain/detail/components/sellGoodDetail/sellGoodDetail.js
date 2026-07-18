Component({
  properties: {
    detailInfo: {
      type: Object,
      value: {}
    }
  },
  data: {},
  methods: {
    goSellGoodDetail: function() {
      this.triggerEvent("goSellGoodDetail")
    }
  }
});