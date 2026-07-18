Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.initMonitor = function() {
  ++o > 1 || ((0, e.init)(), (0, t.init)(), (0, i.init)())
}, exports.stopMonitor = function() {
  (o = Math.max(0, o - 1)) <= 0 && ((0, t.stop)(), (0, e.stop)(), (0, i.stop)())
};
var t = require("./app"),
  e = require("./memory"),
  i = require("./basic"),
  o = 0;