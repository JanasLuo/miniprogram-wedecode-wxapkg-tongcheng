require("../../../../../../util/common");
var r = require("../../../../utils/page");
module.exports = {
  arrowPriceExplainChange: function() {
    var e = !this.data.showMorePriceExplain;
    this.trackData(r.getCurrentPageUrlWithArgs(), 2003, "价格说明", "^价格说明展开收起^" + (e ? "展开" : "收起") + "^景点id:" + this.data.sceneryId + "^", "", "景点详情页"), this.setData({
      showMorePriceExplain: e
    })
  }
};