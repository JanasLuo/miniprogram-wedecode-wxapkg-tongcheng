var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = e(require("../../../../util/userInfo")),
  a = require("../store/index"),
  r = {
    data: {
      hasTopShare: !1
    },
    methods: {
      getTopShareAB: function(e) {
        var r = this;
        if (!this.data.showCareSwitch) {
          var o = "20251104_shouyefenxiangdingyue";
          t.default.getAbTesting([o], (function(t) {
            var i = a.commonVm.topShareAB = t[o] || "Z",
              n = "A" == i;
            r.setState({
              hasTopShare: n
            }), a.commonVm.ubtEvent("", "公共", "分享功能", "^实验组别:".concat(i, "^")), n && e && e()
          }))
        }
      },
      clickTopShare: function() {
        a.commonVm.ubtEvent("", "公共", "分享功能", "^点击分享功能^首页tab:".concat(this.data.active, "^"))
      }
    }
  };
exports.default = r;