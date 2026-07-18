Component({
  properties: {
    prefInfo: {
      type: Object,
      value: {}
    }
  },
  data: {},
  methods: {
    showInfo: function() {
      var t = this.selectComponent("#infoPop"),
        e = this.data.prefInfo,
        o = e.actTitle,
        n = e.actInfo;
      t.setConfig({
        title: o
      }), this.selectComponent("#infoHtml").init(n), t.showPopMasker()
    }
  }
});