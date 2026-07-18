Component({
  properties: {
    preDuoMaiData: Object
  },
  methods: {
    switchOpen: function() {
      this.triggerEvent("switchOpen")
    }
  }
});