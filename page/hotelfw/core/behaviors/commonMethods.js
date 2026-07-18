exports.__esModule = !0;
var e = require("../base/common.js"),
  t = require("../../js/nextTick.js");
exports.default = Behavior({
  methods: function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  }({}, e.getCommonMethods(), {
    setState: t.setState,
    $setData: t.$setData,
    listenBeforeunload: function(e, t, o) {
      void 0 === t && (t = ""), void 0 === o && (o = 0), wx.tn.AsyncModWrap.invokeMethodAsync("beforeUnload.listen", this, e, t, o)
    },
    toggleBetterPageContainer: function(e) {
      this.$$emit("togglePageContainer", e)
    },
    calcScrollIntoView: function(e, t, o, n) {
      var r = this.selectOwnerComponent();
      return Promise.all([this.getRect(e, r), this.getRect(t), this.getScrollViewOffset(t).catch((function() {
        return {}
      }))]).then((function(e) {
        var t = e[0],
          r = e[1],
          s = e[2];
        return t && r && s ? (s.scrollTop || n || 0) + t.top - r.top - (+o || 0) : null
      }))
    },
    getScrollViewOffset: function(e, t) {
      var o = this;
      return new Promise((function(n) {
        (t || o).createSelectorQuery().select(e).scrollOffset(n).exec()
      }))
    }
  })
});