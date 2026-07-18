function t(t, e, a) {
  var r = t.__pageId__;
  n[r] = n[r] || {}, n[r][e] = a
}

function e(t, e) {
  var a = t.__pageId__;
  return n[a] && n[a][e]
}
var a = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0;
var n = {};
exports.default = Behavior({
  lifetimes: {
    attached: function() {
      var t = this;
      "page" === this.type && this.__detached_handlers___.push((function() {
        var r = e(t, "tracePointData") || [],
          i = e(t, "tracePointOther") || {};
        (r && r.length || Object.keys(i).length) && t.xlog("tracePoint", a({}, i, {
            text_content: r
          })),
          function(t) {
            var e = t.__pageId__;
            delete n[e]
          }(t)
      }))
    }
  },
  methods: {
    tracePoint: function(a, n) {
      var r = e(this, "tracePointData") || [],
        i = {
          key: a,
          now: wx.tcDate().format("yyyy-MM-DD HH:mm:ss:SSS")
        };
      null != n && (i.value = n), r.push(i), t(this, "tracePointData", r), this.$emit("on-xlog-send", {
        type: "tracePoint",
        value: i
      })
    },
    tracePointOther: function(n) {
      var r = e(this, "tracePointOther") || {};
      t(this, "tracePointOther", a({}, r, n))
    }
  }
});