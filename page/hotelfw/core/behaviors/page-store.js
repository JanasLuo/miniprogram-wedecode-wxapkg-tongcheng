function e(e) {
  return t.get(e.__pageId__)
}
exports.__esModule = !0;
var t = new Map;
exports.default = Behavior({
  lifetimes: {
    created: function() {
      var s = this.__pageId__;
      t.has(s) || t.set(s, {}), "page" === this.type && (this[Symbol.for("pageStore")] = e(this), this.__detached_handlers___.push((function() {
        t.delete(s)
      })))
    }
  },
  methods: {
    $pageStore: function(t, s) {
      var i = e(this);
      return i ? (void 0 !== s && (i[t] = s), i[t]) : void 0
    }
  }
});