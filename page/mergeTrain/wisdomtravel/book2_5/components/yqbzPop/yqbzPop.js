Component({
  data: {
    skuList: [],
    unit: ""
  },
  methods: {
    show: function(t, s, o) {
      this.setData({
        scrollToTop: !0,
        skuList: t,
        unit: o
      });
      var i = this.selectComponent("#yqbzPop");
      i && i.setConfig({
        title: s.title,
        buttons: s.buttons || []
      }).show()
    }
  }
});