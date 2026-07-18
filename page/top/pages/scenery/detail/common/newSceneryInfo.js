var e = require("../../../../utils/config").mobile,
  t = require("../../../../utils/page"),
  i = require("../../../../utils/navigation").default;
module.exports = {
  jumpNoIntro: function() {
    var r = encodeURIComponent(e + "ticketfun/detail/intro?sid=" + this.data.sceneryId + "&tabId=7");
    i.go({
      url: "/page/home/webview/webview?src=" + r
    }), this.trackData(t.getCurrentPageUrlWithArgs(), 2003, "景点介绍点击", "^景区id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
  }
};