Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.validator = {
  mobile: function(e) {
    return /^1[3,4,5,6,7,8,9]\d{9}$/.test(e)
  }
};