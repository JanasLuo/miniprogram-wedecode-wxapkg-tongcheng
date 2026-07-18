var e = require("./routerManager"),
  r = require("../../create-plugins/index"),
  t = require("./preload");

function n(r, t) {
  (0, e.triggerPageEvent)(this.__routeIndex__, r, t)
}(0, r.registerPlugin)("$router", (function(r) {
  return {
    name: "routerPlugin",
    created: function() {
      this.fireEvent = n
    },
    attached: function() {
      this.$route = (0, e.relationRoute)(this), this.$referer = (0, e.relationReferer)(this)
    },
    onLoad: function(r) {
      var t = this;
      this.__routeIndex__ = +r.__routeIndex__, this.options = (0, e.mergePageParams)(r, this.__routeIndex__), this.__detached_handlers___.push((function() {
        (0, e.destroyPageInstance)(t.__routeIndex__)
      })), (0, e.checkBeforeEnterExec)(this)
    },
    onReady: function() {
      var e = this.__class__;
      e && e.onPreload && (0, t.registerPreloadByPath)(this.is, e.onPreload)
    }
  }
}));