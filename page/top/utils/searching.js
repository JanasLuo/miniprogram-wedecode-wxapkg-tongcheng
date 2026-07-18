Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.searching = void 0;
var e, i = require("./navigation"),
  r = (e = i) && e.__esModule ? e : {
    default: e
  },
  a = require("../../../util/config"),
  t = getApp(),
  o = require("../../../util/util.js"),
  l = require("../utils/config").mobile,
  n = function(e) {
    var i = "";
    if (2 == e.funcType) {
      var n = ["国内·港澳台"];
      e.isShowwInternational && n.push("国际"), i = l + "scenery_1/citySelect?clientType=wxxcx&cityId=" + e.cityId + "&fromPage=list&tabList=" + JSON.stringify(n) + "&wxVersion=" + a.appVersion + "&unionId=" + e.unionId
    } else {
      var c = e.hotwordList && e.hotwordKey >= 0 ? e.hotwordList[e.hotwordKey] : "";
      i = l + "scenery_1/newSearch?ch=19&clientType=wxxcx&cityId=" + e.cityId + "&keyWords=" + e.keyWords + "&hotSearchWord=" + JSON.stringify(c) + "&fromPage=list&wxVersion=" + a.appVersion + "&unionId=" + e.unionId
    }
    var s = o.extend(!0, {}, e, {
      callback: "wlSearchingCallback"
    });
    t.wlGlobalData.wlSearchingCallback = function(i) {
      return e.callback && e.callback(i)
    }, t.wlGlobalData.wlSearchingParam = s, t.globalData.topWebviewUrl = i, r.default.go({
      url: "/page/top/pages/webview/webview",
      params: {
        ch: e.ch || ("2" == e.funcType ? 18 : 19)
      }
    })
  };
exports.searching = n, exports.default = {
  searching: n
};