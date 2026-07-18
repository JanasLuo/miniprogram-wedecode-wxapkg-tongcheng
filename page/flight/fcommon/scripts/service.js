var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a])
    }
    return e
  },
  t = require("./dataservice.js");
module.exports = {
  getApiHandler: function(r, a) {
    var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "POST",
      o = {
        data: a,
        timeout: a.timeout || t.timeout,
        method: i
      };
    return a.header && !wx.tcValidate.isempty(a.header) && (o.header = a.header, delete a.header), new Promise((function(a, i) {
      t.requestData(r, e({}, o, {
        callback: function(e) {
          e && e.res && 200 == e.res.statusCode ? a(e.res.data || {}) : (wx.hideLoading(), i())
        }
      }))
    }))
  }
};