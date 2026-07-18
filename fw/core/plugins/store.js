var e = require("../create-plugins/index"),
  t = new Map;
(0, e.registerPlugin)("$store", (function(e) {
  var r = e.__pageId__;
  if (e.$store && "page" === e.type && !t.has(r)) {
    var s = e.$utils.createReadOnlyProxy(e.$store, "$store", e);
    t.set(r, s), e.__detached_handlers___.push((function() {
      t.delete(r)
    }))
  }
  return {
    created: function() {
      this.$store = t.get(r)
    },
    attached: function() {
      this.$store = t.get(r)
    }
  }
}));