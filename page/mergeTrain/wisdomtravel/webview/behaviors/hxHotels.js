var e, r = require("../../../../mergeTraincommon/new/script/utils"),
  t = (e = r) && e.__esModule ? e : {
    default: e
  };
require("../../../../mergeTraincommon/script/tUtil");
module.exports = Behavior({
  data: {
    hxHotelsTraceId: ""
  },
  methods: {
    checkHxHotelsUrl: function(e) {
      return (e || "").indexOf(".17u.cn/hhcross/wxmp/") > -1
    },
    getHxHotelsUrl: function(e, r) {
      var o = t.default.uuid();
      this.setData({
        hxHotelsTraceId: o
      });
      var n = e || {};
      n.src = void 0, n.navBg = void 0;
      var i = Object.keys(n || {}).map((function(e) {
        return n[e] ? e + "=" + n[e] : void 0
      })).filter((function(e) {
        return !!e
      })).concat("hxHotelsTraceId=" + o).join("&");
      return console.log("================> 机酒交叉连接", r + "?" + i), r + "?" + i
    }
  }
});