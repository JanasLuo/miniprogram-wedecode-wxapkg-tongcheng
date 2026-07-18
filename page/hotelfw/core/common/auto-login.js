exports.__esModule = !0, exports.autoLogin = function(n) {
  var o = n.$utils;
  n.userInfo.login().then((function(i) {
    i && o.isFunction(n.onLoginSuccess) && n.onLoginSuccess(i)
  })).catch((function(i) {
    i && o.isFunction(n.onLoginFail) && n.onLoginFail(i)
  }))
};