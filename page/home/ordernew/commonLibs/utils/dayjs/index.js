var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = e(require("./dayjs.min"));
t.default.extend((function(e, t, r) {
  t.prototype.isToday = function() {
    var e = "YYYY-MM-DD",
      t = r();
    return this.format(e) === t.format(e)
  }
})), t.default.extend((function(e, t, r) {
  t.prototype.isYesterday = function() {
    var e = "YYYY-MM-DD",
      t = r().subtract(1, "day");
    return this.format(e) === t.format(e)
  }
}));
var r = t.default;
exports.default = r;