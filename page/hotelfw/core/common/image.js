exports.__esModule = !0, exports.onImageError = function(e) {
  wx.tn.AsyncModWrap.invokeMethod("onImageError", this, e)
}, exports.replaceImageSize = function(e, t, r) {
  if (!e) return "";
  if (t = t || "", 0 !== (e = (e = e || "").replace("http:", "https:")).indexOf("https:") && (e = "https:" + e), r) e = e.replace(r, t);
  else {
    var n = e.split("/");
    6 === n.length && (n[4] = t, e = n.join("/"))
  }
  return e
};