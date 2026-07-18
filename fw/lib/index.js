var e = require("../../@babel/runtime/helpers/interopRequireWildcard").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var r = require("../../@babel/runtime/helpers/objectSpread2"),
  o = require("../../util/md5"),
  t = require("../../util/encrypt"),
  i = require("./apis/user"),
  l = require("./apis/request"),
  n = require("./apis/location"),
  u = e(require("../core/index"));
wx.tcfw = r(r({}, u), {}, {
  request: l.request,
  downloadFile: l.downloadFile,
  uploadFile: l.uploadFile,
  requireAsync: l.requireAsync,
  getModExports: l.getModExports,
  getUserProfile: i.getUserProfile,
  tcLogin: i.login,
  elLogin: i.elLogin,
  getElSessionToken: i.getElSessionToken,
  getLocationPoi: n.getLocationPoi,
  getLocationInfo: n.getLocationInfo,
  getLocInfo: n.getLocInfo,
  md5: o.md5,
  AES: t.encryptData
});
var a = wx.tcfw;
exports.default = a;