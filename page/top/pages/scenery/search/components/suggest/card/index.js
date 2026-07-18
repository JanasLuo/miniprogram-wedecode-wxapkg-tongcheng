var e = require("../../../../../../utils/proxy"),
  r = require("../../../../../../utils/index");
(0, e.$Component)({
  properties: {
    resource: {
      type: Object,
      value: {},
      observer: function(e) {
        e && this.setData({
          resourceHeadImage: (0, r.newSetImageSize)(e.resourceHeadImage, "220x300")
        })
      }
    }
  }
});