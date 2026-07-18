var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), Object.defineProperty(exports, "_wx", {
  enumerable: !0,
  get: function() {
    return n.default
  }
}), Object.defineProperty(exports, "ajax3", {
  enumerable: !0,
  get: function() {
    return t.ajax3
  }
}), Object.defineProperty(exports, "ajax4", {
  enumerable: !0,
  get: function() {
    return t.ajax4
  }
}), Object.defineProperty(exports, "ajaxScenery", {
  enumerable: !0,
  get: function() {
    return t.ajaxScenery
  }
}), exports.createABTest = function(e) {
  if (o[e]) return o[e];
  var t = {
    p: null,
    ab: "",
    get: function() {
      var t = this;
      return this.p = this.p || new Promise((function(n) {
        r.default.getAbTesting([e], (function(r) {
          t.ab = r[e] || "Z", n(t.ab)
        }))
      }))
    }
  };
  return o[e] = t, t
}, exports.users = exports.getUserLocationAuth = exports.getUnionid = void 0;
var t = require("./ajax3"),
  n = e(require("./wx")),
  r = e(require("../../../../util/userInfo.js")),
  i = {
    unionid: "",
    openid: "",
    memberid: "",
    sectoken: ""
  };
exports.getUnionid = function(e) {
  r.default.getUnionid((function(t, n, r, o) {
    Object.assign(i, {
      unionid: t,
      openid: n,
      memberid: r,
      sectoken: o
    }), e && e(t, n, r, o)
  }), (function() {}), !1, !0)
}, exports.users = i, exports.getUserLocationAuth = function() {
  return new Promise((function(e) {
    wx.getSetting ? wx.getSetting({
      success: function(t) {
        var n = ((t || {}).authSetting || {})["scope.userLocation"];
        e(n ? 0 : void 0 === n ? 1 : 2)
      },
      fail: function(t) {
        e(1), setTimeout((function() {
          throw new Error("home_getSetting_fail")
        }))
      }
    }) : e(0)
  }))
};
var o = {};