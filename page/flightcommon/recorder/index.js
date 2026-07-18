Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.recorderStart = function(r, t, o) {
  if (o.force || !e.recordIns._user_info.recordId) {
    var n = e.recordIns.init(o);
    return (0, e.initData)(r, t, o), n
  }
}, exports.recorderEnd = function(r) {
  e.recordIns._user_info.recordId && e.recordIns.stop(r)
}, exports.registerRecorderPage = function(o) {
  (0, t.recorderSwitch)() && (e.setDataInitAdd.call(this, o, "page"), r.replaceSetData.call(this), (0, r.replacePageMethods)(this))
}, exports.unregisterRecorderPage = function() {
  this.recording = !1
}, exports.registerRecorderComponent = function() {
  (0, t.recorderSwitch)() && (t.injectComponent.call(this), e.setDataInitAdd.call(this, "component"), r.replaceSetData.call(this), (0, r.replaceComponentMethods)(this))
}, exports.unregisterRecorderComponent = function() {
  this.recording = !1;
  var e = (0, t.findComponentIndex)(this),
    r = e.components,
    o = e.componentIndex;
  r.splice(o, 1)
};
var e = require("./data"),
  r = require("./replace"),
  t = require("./common");