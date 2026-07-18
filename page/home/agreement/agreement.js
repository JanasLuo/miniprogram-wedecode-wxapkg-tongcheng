var t = require("../../../util/util");
Page({
  data: {
    list: ""
  },
  getList: function() {
    var e = this;
    t.requestData({
      url: "https://wx.17u.cn/appapi/home/Config?key=wxapp.agreement.json",
      data: {},
      method: "GET",
      success: function(t) {
        e.setData({
          list: t.data.list
        })
      },
      fail: function() {},
      complete: function() {}
    })
  },
  getIgnore: function() {
    require("../../../util/ignore")
  },
  onLoad: function() {
    this.getList()
  }
});