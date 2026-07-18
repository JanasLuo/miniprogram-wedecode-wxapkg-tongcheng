Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.extend = function(e) {
  e.props && (e.properties = e.props, delete e.props), e.beforeMount && (e.attached = e.beforeMount, delete e.beforeMount), e.mounted && (e.ready = e.mounted, delete e.mounted), e.destory && (e.detached = e.destory, delete e.destory), e.state && (e.data = e.state, delete e.state), e.mixins && (e.behaviors = e.mixins, delete e.mixins), e.ClassNames && (e.externalClasses = e.ClassNames, delete e.ClassNames), e.behaviors = e.behaviors || [], e.behaviors.push(t.mixins), e.options = e.options || {}, e.options = {
    multipleSlots: !0
  }, e.needRecord ? (0, o.default)(e) : Component(e)
};
var e, t = require("./mixins"),
  s = require("../../../util/iComponent"),
  o = (e = s) && e.__esModule ? e : {
    default: e
  };