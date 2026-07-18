var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var r in o) Object.prototype.hasOwnProperty.call(o, r) && (e[r] = o[r])
    }
    return e
  },
  o = require("./state.js"),
  r = (e = o) && e.__esModule ? e : {
    default: e
  },
  a = require("./dataservice"),
  c = require("./utils").wk,
  i = void 0,
  n = {
    1: "book1",
    2: "book1.5",
    3: "book2",
    4: "book3",
    RT3: "往返book2",
    RT4: "往返book3",
    nG1: "新往返book1",
    nG2: "新往返book1.5",
    8: "book2.5",
    "LCbook1.5": "联程book1.5",
    KT2: "空铁book2",
    "KT1.5": "空铁book1.5",
    xc: "虚舱页面",
    nbook1: "新book1"
  },
  k = function(e) {
    var o = r.default._rid;
    o && e && e.extra && (wx.tcValidate.isString(e.extra) ? e.extra += "^标识id:[" + o + "]" : wx.tcValidate.isObject(e.extra) && (e.extra._rid = o)), i || (i = a.getTraceId()), c.sendEvent2(t({
      projectId: "1",
      pageUrl: e.pageUrl,
      rootPageName: n[e.rootPageCode],
      traceId: i
    }, e, {
      traceType: "event"
    }))
  };
module.exports = {
  wk: c,
  wkTrackEvent: k,
  wkLocationTrack: function(e, t, o, r) {
    try {
      this.createSelectorQuery().select(e).boundingClientRect((function(e) {
        e && k({
          awc: e.width,
          ahc: e.height,
          axc: parseInt(t.touches[0].clientX - e.left),
          ayc: parseInt(t.touches[0].clientY - e.top),
          rootPageCode: o,
          pageUrl: r,
          ac: "HCI"
        })
      })).exec()
    } catch (t) {}
  }
};