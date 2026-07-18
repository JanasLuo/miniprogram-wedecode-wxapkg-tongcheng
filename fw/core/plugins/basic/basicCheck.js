Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createBasicCheck = r, exports.initBasicCheckPlugin = c;
var e = require("./checkState"),
  t = require("../../create-plugins/index"),
  i = require("./memoryCheck");

function c(e) {
  if ("page" === e.type) return {
    name: "basicCheck",
    created: function() {
      r(this)
    },
    detached: function() {
      (0, i.createMemoryCheck)(this)
    }
  }
}

function r(t) {
  (0, e.initBasicState)(), t.$basicState = t.$utils.createReadOnlyProxy(e.basicState, "$basicState", t)
}(0, t.registerPlugin)("$basicCheck", c);