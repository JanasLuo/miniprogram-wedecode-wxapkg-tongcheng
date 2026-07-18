Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.request = void 0;
var e = require("../tq/tq");
exports.request = function(t) {
  t.canDomainDemotion = !0, t.enableQuicTest = !0, (0, e.request)(t)
};