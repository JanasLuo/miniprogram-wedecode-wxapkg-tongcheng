Page({
  data: {
    pageOptions: {},
    hidetabbar: !1,
    optionsLoading: !0
  },
  onLoad: function(a) {
    this.setData({
      pageOptions: {
        options: a
      },
      hidetabbar: 1 == a.hidetabbar,
      optionsLoading: !1
    })
  }
});