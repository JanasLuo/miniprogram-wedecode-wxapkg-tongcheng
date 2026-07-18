function e(e) {
  var t = o(e, "__wxExparserNodeId__"),
    n = o(e, "__page__.__wxExparserNodeId__"),
    r = o(e, "is"),
    _ = getCurrentPages().find((function(e) {
      return o(e, "__wxExparserNodeId__") === n
    })),
    s = o(_, "__components__", []),
    i = s.findIndex((function(e) {
      return o(e, "__wxExparserNodeId__") === t
    })),
    c = s.filter((function(e) {
      return e.is === r
    })).findIndex((function(e) {
      return o(e, "__wxExparserNodeId__") === t
    }));
  return {
    components: s,
    componentIndex: i,
    relativeIndex: c
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.eventTrack = void 0;
var t = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t];
    for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
  }
  return e
};
exports.recorderSwitch = function() {
  return !0
}, exports.injectComponent = function() {
  this.__type__ = "component", this.__wxExparserNodeId__ || (this.__wxExparserNodeId__ = (0, r.generateRandomHex)(16));
  try {
    var t = getCurrentPages().length,
      n = getCurrentPages()[t - 1];
    if (!n) return;
    this.__page__ = {
      options: n.options,
      is: n.is,
      __pageIndex__: t - 1,
      __wxExparserNodeId__: n.__wxExparserNodeId__
    }, n.__components__ || (n.__components__ = []), this.__componentIndex__ = n.__components__.length, Object.defineProperty(this, "__componentIndex__", {
      get: function() {
        try {
          return e(this).componentIndex
        } catch (e) {
          return console.log(e), -1
        }
      }
    }), Object.defineProperty(this, "__relativeIndex__", {
      get: function() {
        try {
          return e(this).relativeIndex
        } catch (e) {
          return console.log(e), -1
        }
      }
    }), n.__components__.push(this)
  } catch (e) {
    console.log(e)
  }
}, exports.findComponentIndex = e;
var n = require("../wk/index"),
  r = require("../util/utils"),
  o = wx.tcUtil.get;
exports.eventTrack = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  n.WuKongJS.sendEvent2(t({
    projectName: "国内机票",
    projectId: "1",
    rootPageName: "小程序录屏",
    rootPageCode: "xcxlp",
    subPageName: "小程序录屏",
    subPageCode: "xcxlp"
  }, e))
};