Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0;
var e = {
  lines: {},
  getCycle: function(e) {
    e = e || {};
    var t = [];
    return wx.tcValidate.isArray(e.ShipCycle) ? t = e.ShipCycle : wx.tcValidate.isString(e.ShipCycle) && (t = (e.ShipCycle || "").split(";")), t && 0 != t.length ? 1 == t.length && 0 == t[0] ? ["0", "1", "2", "3", "4", "5", "6"] : t.map((function(e) {
      return 7 == e ? "0" : e + ""
    })) : []
  }
};
exports.vm = e;