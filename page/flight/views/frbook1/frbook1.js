var o = require("../../fcommon/scripts/utils.js"),
  e = require("../../fcommon/scripts/pages.js"),
  r = require("../../fcommon/scripts/staticwkconfig").wkTrackEvent;
require("../../fcommon/scripts/ipage.js")({
  onShow: function() {
    o.pageTrack()
  },
  onLoad: function(o) {
    this.jump.replacePage("/page/flight/sky/pages/frbook1/frbook1", o), this.frBook1Track()
  },
  frBook1Track: function() {
    r({
      rootPageCode: "nG1",
      pageUrl: e.frbook1,
      subPageName: "页面类型",
      subPageCode: "1_22",
      actionName: "定向skyline",
      actionCode: "1_22_2",
      extra: ""
    })
  }
});