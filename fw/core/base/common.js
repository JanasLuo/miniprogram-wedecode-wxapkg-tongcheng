Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.newSetData = function(e) {
  var t = e.setData;
  return function(e) {
    this.$$emit("beforeSetData", {
      ctx: this,
      data: e
    }), t.apply(this, arguments)
  }
}, exports.setSkylineRenderer = function(e) {
  "skyline" === e.renderer && e.setData({
    renderer: "skyline",
    __renderer__: "skyline",
    isSkyline: !0
  })
};