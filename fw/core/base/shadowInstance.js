Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getShadowInstance = function() {
  if (e) return e;
  var o = (0, a.createEventBus)(),
    c = (0, a.getSystemInfo)();
  return (e = r(r({
    business: "common",
    isNewFw: !0,
    abGroup: t.abGroup,
    setAbCache: t.setAbCache,
    $route: {
      name: "",
      path: "",
      referer: "",
      method: ""
    },
    $referer: {
      name: "",
      path: "",
      referer: "",
      method: ""
    }
  }, o), c)).eDate = e.$date = wx.tcDate, e.type = "shadowInstance", e.route = e.is = "common/shadowInstance", e.$fs = (0, a.createFileSystemManager)(e), e.$api = (0, a.createApis)(e), e.$utils = (0, a.createUtils)(e), e.$router = (0, i.createRouter)(e), e.$service = (0, a.createService)({
    baseURL: ""
  }, e), e.$timeZone = (0, a.createTimeZone)(e), e.$userInfo = (0, a.createUserInfo)(e), (0, s.createBasicCheck)(e), e
};
var e, r = require("../../../@babel/runtime/helpers/objectSpread2"),
  t = require("../behaviors/behaviorAbTest"),
  a = require("../create-tools/index"),
  s = require("../plugins/basic/basicCheck"),
  i = require("../plugins/router/index");