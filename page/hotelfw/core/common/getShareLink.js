module.exports = function(e, t) {
  void 0 === e && (e = "/page/hotel/pages/sky/list/index"), void 0 === t && (t = "/page/home/index/index?tab=3"), wx.elong_utils.isObject(e) && (e.target && (e = e.target), e.backUrl && (t = e.backUrl));
  var r = encodeURIComponent;
  return "/page/home/transfer/transfer?shareUrl=" + r(e) + "&homeUrl=" + r(t)
};