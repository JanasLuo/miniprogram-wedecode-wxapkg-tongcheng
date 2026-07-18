Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../create-component/utils"),
  e = new Map,
  n = Behavior({
    lifetimes: {
      attached: function() {
        if ("page" === this.__type__) {
          var t = this.__pageId__;
          e.set(t, this), this.__detached_handlers___.push((function() {
            e.delete(t)
          }))
        }
      }
    },
    methods: {
      getCurrentPage: function() {
        if ("page" === this.type) return this;
        var n = this.__pageId__;
        return e.has(n) ? e.get(n) : (getCurrentPages() || []).find((function(e) {
          return e && (0, t.getPageId)(e) === n
        }))
      },
      _$touchstart: function() {},
      _$touchmove: function() {},
      _$tap: function() {},
      _$scroll: function() {},
      _$touchend: function() {},
      _$touchcancel: function() {},
      _$wxsevtcb: function() {}
    }
  });
exports.default = n;