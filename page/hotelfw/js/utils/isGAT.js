exports.__esModule = !0;
var e = require("./getcitytype");
exports.default = function(t, i) {
  return e.CITYID_GAT.indexOf(t + "") > -1 || i && (i.indexOf("香港") > -1 || i.indexOf("澳门") > -1 || i.indexOf("台湾") > -1)
};