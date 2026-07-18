exports.__esModule = !0;
var e = function() {
    return wx.tn.tsCommon.__importStar.apply("", arguments)
  }(require("./util.js")),
  t = require("../../../js/utils/getcitytype.js"),
  r = require("./promisify");
exports.createUtils = function(i) {
  return i = Object.create(i), Object.assign(i, e, {
    promisify: r,
    getCityType: t.getCityType
  }), Object.freeze(i)
};