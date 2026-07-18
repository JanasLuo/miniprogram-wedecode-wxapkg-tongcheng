function t(t) {
  return function(r) {
    return wx.tcCommon[t](r).then((function(t) {
      return t.agree
    })).catch((function() {
      return !1
    }))
  }
}
module.exports = {
  $getPrivacyAuthorization: t("getPrivacyAuthorization"),
  $showPrivacyAuthorization: t("showPrivacyAuthorization")
};