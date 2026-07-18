exports.__esModule = !0;
var e = require("../../../fw/core/plugins/router/routerManager.js"),
  t = function() {
    function t(t) {
      void 0 === t && (t = {});
      var i = wx.tn.lastPage || {};
      if (this.pageUrl = t.pageUrl || i ? i.route : "", this.currPage = i, i._enterTime = i._enterTime || Date.now(), !i.$route) {
        var r = e.findRoute(i);
        r.name = {
          "page/home/index/index": "xcx-home"
        } [r.path] || r.name, i.__pvid__ = r.pvid = wx.elong_utils.guid(), i.$route = r
      }
      this.pt = t.pt || t.pageUrl || this.pageUrl
    }
    return t.prototype.send = function(e, t) {
      void 0 === e && (e = ""), void 0 === t && (t = {});
      var i = wx.tn.getShadowInstance(),
        r = this.currPage || i;
      if (r) {
        var a = require("../core/common/xlog").xlog;
        t = Object.assign(t, {
          isTimingLike: !0,
          page_url: this.pageUrl,
          pt: this.pt
        }), r.$api || (r.$api = i.$api, r.$utils = i.$utils, r.abGroup = i.abGroup), a.call(r, e, t)
      }
      i.$emit("homeTabChange")
    }, t
  }();
exports.default = t;