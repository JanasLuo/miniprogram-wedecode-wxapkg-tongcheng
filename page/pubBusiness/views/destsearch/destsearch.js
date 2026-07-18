var o = require("../../util/wrapConfig");
Page((0, o.wrapPageConfig)({
  data: {
    pageOptions: {},
    optionsLoading: !0
  },
  onLoad: function(o) {
    this.setData({
      pageOptions: {
        options: o
      },
      optionsLoading: !1
    })
  }
}));