function e() {
  return wx.elong_utils.guid() + "_" + Date.now()
}
exports.__esModule = !0;
var n, o = require("./getEnterOpts.js"),
  t = [
    ["subref", "h5subchannel", "SubRef"],
    ["if", "innerFrom", "InnerFrom"],
    ["of", "outerFrom", "OuterFrom", 18e5],
    ["businessscene", "businessscene", "BusinessScene", 18e5],
    ["ch", "ch", "Ch"],
    ["ch", "ch2", "Ch2"],
    ["uch", "uch", "UCh"],
    ["ref", "H5Channel", "Ref"],
    ["h5cookieid", "H5CookieId", "H5CookieId", 3122064e6],
    ["suid", "suid", "suid", 18e5]
  ];
exports.statCookiesMethods = (n = {}, t.forEach((function(e) {
  var o = (e[0], e[1]),
    t = e[2],
    i = e[3];
  n["get" + t] = function() {
    return this.$api.getCookie(o)
  }, n["set" + t] = function(e) {
    this.$api.setCookie(o, e, i ? Date.now() + i : null)
  }
})), n), exports.updateStatCookies = function(e) {
  var n = e || {};
  t.map((function(e) {
    var o = e[0],
      t = n[o];
    return "ref" === o && (t = (n.ref || "wxqbh5") + ",Normal"), [e[0], e[1], e[2], e[3], t]
  })).forEach((function(e) {
    var n = (e[0], e[1]),
      o = (e[2], e[3]),
      t = e[4];
    null != t && wx.elong_api.setCookie(n, t, o ? Date.now() + o : null)
  }))
}, exports.setXcxSessionId = function() {
  var n = wx.elong_api,
    o = "xcxSessionId",
    t = n.getCookie(o);
  n.setCookie(o, t || e(), Date.now() + 3e5)
}, exports.setDiyIsClosed = function() {
  wx.elong_api.setCookie("diyIsClosed", wx.elong_utils.get(getApp(), "globalData.diyIsClosed"))
}, exports.setNormalCookies = function() {
  var n = wx.tn.getShadowInstance(),
    t = n.$api,
    i = n.$utils,
    s = n.userInfo;
  wx.tn.__initUser__ = s.login().catch(i.noop).finally((function() {
    wx.tn.__initUser__ = !0
  }));
  var r = i.get(getApp(), "globalData", {}),
    u = r.scene || t.getLaunchOptionsSync && t.getLaunchOptionsSync().scene || "",
    c = ["", "tcqb_xcx", "elqb_xcx"][r.wallet] || "";
  [{
    k: "H5Channel",
    vf: function() {
      return "wxqbh5,Normal"
    }
  }, {
    k: "ch",
    vf: function() {
      return "wxhome"
    }
  }, {
    k: "ch2",
    vf: function() {
      return "wxhome"
    }
  }, {
    k: "chid",
    vf: function() {
      return "wxqbh5"
    }
  }, {
    k: "ext_param",
    vf: function() {
      return "bns=3&ct=5&hoff=" + u + "&opens=" + c
    }
  }, {
    k: "innerFrom",
    vf: function() {
      return "120000"
    }
  }, {
    k: "outerFrom",
    vf: function() {
      return "1000000"
    },
    e: Date.now() + 18e5
  }, {
    k: "refid",
    vf: o.getEnterOptsRefId
  }, {
    k: "H5CookieId",
    vf: t.getDeviceId,
    e: Date.now() + 3122064e6
  }, {
    k: "deviceId",
    vf: t.getDeviceId,
    e: Date.now() + 3122064e6
  }, {
    k: "xcxLifeTimeId",
    vf: i.guid
  }, {
    k: "H5SessionId",
    vf: e
  }].forEach((function(e) {
    try {
      var n = e.k,
        o = e.vf,
        i = e.e;
      t.getCookie(n) || t.setCookie(n, o(), i || null)
    } catch (i) {}
  }))
};