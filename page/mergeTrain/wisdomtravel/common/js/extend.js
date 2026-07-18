Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.extend = function(t) {
  t.props && (t.properties = t.props, delete t.props), t.beforeMount && (t.attached = t.beforeMount, delete t.beforeMount), t.mounted && (t.ready = t.mounted, delete t.mounted), t.destory && (t.detached = t.destory, delete t.destory), t.state && (t.data = t.state, delete t.state), t.mixins && (t.behaviors = t.mixins, delete t.mixins), t.ClassNames && (t.externalClasses = t.ClassNames, delete t.ClassNames), t.behaviors = t.behaviors || [], t.behaviors.push(e.mixins), t.options = t.options || {}, t.options = {
    multipleSlots: !0
  }, Component(t)
};
var e = require("./mixins");