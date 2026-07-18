var o = require("../../fcommon/scripts/utils.js"),
  e = require("../../fcommon/scripts/pages.js"),
  s = require("../../fcommon/scripts/staticwkconfig").wkTrackEvent;
require("../../fcommon/scripts/ipage.js")({
  onShow: function() {
    o.pageTrack()
  },
  onLoad: function(o) {
    this.jump.replacePage(e.skybook1, o), this.book1Track()
  },
  book1Track: function() {
    s({
      rootPageCode: "nbook1",
      pageUrl: e.skybook1,
      subPageName: "老book1重定向",
      subPageCode: "1_1",
      actionName: "重定向skyline",
      actionCode: "1_1_1",
      extra: ""
    })
  }
});