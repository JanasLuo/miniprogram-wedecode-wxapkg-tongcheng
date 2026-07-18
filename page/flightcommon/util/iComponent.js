Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./utils"),
  t = require("../recorder/index");
exports.default = function(r) {
  (r = r || {}).lifetimes && r.lifetimes.attached ? (0, e.rewrite)(r.lifetimes, "attached", (function() {
    t.registerRecorderComponent.call(this)
  })) : (0, e.rewrite)(r, "attached", (function() {
    t.registerRecorderComponent.call(this)
  })), r.lifetimes && r.lifetimes.detached ? (0, e.rewrite)(r.lifetimes, "detached", (function() {
    t.unregisterRecorderComponent.call(this)
  })) : (0, e.rewrite)(r, "detached", (function() {
    t.unregisterRecorderComponent.call(this)
  })), Component(r)
};