var e = require("../../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  o = require("../../../mergeTraincommon/script/tUtil"),
  r = require("../../../mergeTraincommon/new/script/baseCore").createComponent,
  n = wx.tcUtil ? wx.tcUtil.get : o.shortObj;
exports.createComponent = r, exports.getVal = n, exports.tUtil = o, exports.isEmptyObject = function(e) {
  return null === e || "object" !== (void 0 === e ? "undefined" : t(e)) || 0 === Object.keys(e).length
};