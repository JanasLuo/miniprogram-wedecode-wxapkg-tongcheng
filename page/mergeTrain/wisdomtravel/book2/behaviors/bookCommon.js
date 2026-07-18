var e = require("../../../../mergeTraincommon/script/tUtil.js");
module.exports = Behavior({
  methods: {
    checkStoreKey: function(r) {
      var t = (r || {}).storeKey,
        o = this.options.storeKey;
      if (o && o != t) {
        var n = getCurrentPages(),
          i = n[n.length - 1] || {},
          a = n[n.length - 2] || {};
        e.pushEvent("hx-page-load-error", {
          pageUrl: i.route,
          jumpUrl: a.route || "page/home/index/index"
        }), setTimeout((function() {
          n.length > 1 ? wx.navigateBack() : wx.reLaunch({
            url: "/page/home/index/index"
          })
        }), 300)
      }
    }
  }
});