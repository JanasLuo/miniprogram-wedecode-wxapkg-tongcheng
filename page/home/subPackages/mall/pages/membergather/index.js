require("../../../../index/store/index");
Page({
  data: {
    wxrefid: ""
  },
  onLoad: function(e) {
    var a = (null == e ? void 0 : e.wxrefid) || "2000227161";
    this.setData({
      wxrefid: a
    })
  },
  onShareAppMessage: function() {
    return {
      title: "省钱3步走：领券立减、出行返现金、达标领好礼，快来领福利！",
      path: "/page/home/subPackages/mall/pages/membergather/index"
    }
  }
});