require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/typeof");

function t(t, n) {
  "object" != e(t) || n || (n = t, t = "");
  var o = i({
    type: ""
  }, n = n || {});
  ["timing", "xapi", "ihotel", "unknown", "lib", "show", "discard_lib"].includes(t) ? o.type = t : (o.type = n.type || "diy", o.key = t);
  var u = a(this);
  if (u > 0 && "home_tab_hotel" !== n.key && ["diy", "timing", "xapi", "lib"].includes(o.type) && (o.type = "g_" + o.type), !wx.tn.AsyncModWrap.invokeMethod("xlogBeforeCheck", o.type, o)) {
    null == o.key_regionType && (o.key_regionType = u), o.long_clientLogTimeStamp = Date.now();
    var s = this || wx.tn.lastPage || wx.tn.getShadowInstance();
    "created" === s.__status__ ? setTimeout((function() {
      return r(s, o)
    }), 0) : r(s, o)
  }
}
var i = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  n = require("../xlog/index.js"),
  r = n.sendXlog,
  o = n.flushXlogQueue,
  a = require("./regionType.js").calcRegionType;
module.exports = {
  xlog: t,
  batchXlog: function(e) {
    var i = this;
    Array.isArray(e) && e.length && e.forEach((function(e) {
      var n = e || {},
        r = n.key,
        o = n.value;
      r && t.call(i, r, o)
    }))
  },
  setXEnd: function() {
    this.$api.setCache("_routeEndTime", Date.now())
  },
  getXEnd: function() {
    return this.$api.getCache("_routeEndTime")
  },
  setXStart: function() {
    this.$api.setCache("_routeStartTime", Date.now())
  },
  getXStart: function() {
    return this.$api.getCache("_routeStartTime")
  },
  flushXlogQueue: o
};