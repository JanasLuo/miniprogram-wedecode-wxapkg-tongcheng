var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  n = require("../../../commonLibs/utils/utils"),
  t = e(require("../../../commonLibs/utils/track"));
Page({
  data: {},
  onLoad: function(e) {
    var n = this,
      i = this.getOpenerEventChannel();
    i && i.once ? i.once("sendLink", (function(e) {
      n.goTarget(e), (0, t.default)("^按钮实时链接获取^中转页接收成功^".concat(e, "^执行页面重定向^"), "middlePage")
    })) : (0, t.default)("^按钮实时链接获取^未进行页面通信^强制进入^停留在中转页^", "middlePage")
  },
  onShow: function() {
    (0, t.default)("^进入订单中转页面^render:".concat(this.renderer, "^"), "middlePage")
  },
  goTarget: function(e) {
    (0, n.redirectUrl)(e)
  },
  onUnload: function() {
    (0, t.default)("^离开订单中转页面^", "middlePage")
  }
});