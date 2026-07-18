function e(e) {
  try {
    if (r(e.route)) {
      var t = function(e) {
        var r = e.match(/^(https?:\/\/)?([^\/:?#]+)(:[0-9]+)?(\/[^?#]*)?(\?[^#]*)?(#.*)?$/);
        if (!r) throw new Error("Invalid URL");
        return {
          protocol: r[1] || "",
          hostname: r[2] || "",
          port: r[3] ? r[3].substring(1) : "",
          pathname: r[4] || "",
          search: r[5] || "",
          hash: r[6] || ""
        }
      }(decodeURIComponent(e.options.url));
      return t.protocol + t.hostname + t.pathname + t.hash.split("?")[0]
    }
    return ""
  } catch (e) {
    return ""
  }
}

function r(e) {
  return e.includes("/webcore/") || e.includes("/webview/")
}
require("../../../../@babel/runtime/helpers/Arrayincludes"), exports.__esModule = !0, exports.getWebviewURL = e, exports.checkH5PathRouter = function(t) {
  var o = t.$route,
    n = t.$referer,
    s = e(t);
  if (s && o && wx.elong_utils.set(t, "$route.h5Path", s), n && r(n.path)) {
    var u = getCurrentPages().slice(-2)[0];
    if (u && u.route === n.path) {
      var a = e(u);
      a && wx.elong_utils.set(t, "$referer.h5Path", a)
    }
  }
};