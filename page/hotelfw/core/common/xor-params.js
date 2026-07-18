var e = require("../../../../@babel/runtime/helpers/typeof");
exports.__esModule = !0, exports.xorParams = function(r) {
  if (!r || !r.xorparams) return r;
  var a = wx.elong_utils;
  try {
    var s = a.xorData(a.safeDecodeURI(r.xorparams), "elong-limiter-page-params");
    s && (s = a.jsonParse(s)), s && "object" == e(s) && Object.assign(r, s), delete r.xorparams
  } catch (e) {}
  return r
};