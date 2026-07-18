var o = require("../../fcommon/scripts/utils.js"),
  r = require("../../fcommon/scripts/ipage.js");
console.log("book3重定向"), r({
  onLoad: function(r) {
    var i = "/page/flight/pay/views/nbook3/nbook3?" + (r && o.formatOptions(r));
    wx.redirectTo({
      url: i
    })
  }
});