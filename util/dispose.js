wx.tcUtil.redirectTo = function() {
  var i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  i.fail && i.fail({
    errMsg: "redirectTo:fail"
  })
}, wx.tcUtil.addToDesktop = function() {
  var i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  i.fail && i.fail({
    errMsg: "addToDesktop:fail"
  })
};