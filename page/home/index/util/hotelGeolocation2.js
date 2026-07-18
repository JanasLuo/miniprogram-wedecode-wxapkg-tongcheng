var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createHotelGeo = exports.convertResult2 = void 0;
var r = require("../../../../@babel/runtime/helpers/construct"),
  t = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  o = e(require("./hotelGeolocation3.js"));
exports.createHotelGeo = function(e, u) {
  r(o.default, t(e)).start(u)
};
exports.convertResult2 = function(e) {
  return (new o.default).convertResult2(e)
};