Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.SEAT_CODES = exports.STUDENT_SEATS = exports.SLEEPER_SEATS = exports.SEAT_CLASS_CODES = void 0, exports.renderSeatClass = function(e) {
  return S[e] || ""
};
var e = require("../../../../mergeTraincommon/new/script/config"),
  S = exports.SEAT_CLASS_CODES = e.seatClassEnum;
exports.SLEEPER_SEATS = ["3", "4", "5", "6", "A", "C", "F", "G", "H", "L"], exports.STUDENT_SEATS = ["1", "3", "O", "W"], exports.SEAT_CODES = {
  0: "无座",
  1: "座位",
  2: "上铺",
  3: "中铺",
  4: "下铺",
  5: "卧铺"
};