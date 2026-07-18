require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  t = function(e, t) {
    var o = {};
    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (o[r] = e[r]);
    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
      var a = 0;
      for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && (o[r[a]] = e[r[a]])
    }
    return o
  };
exports.__esModule = !0;
var o = require("./base-info.js"),
  r = require("./send.js"),
  a = require("./send.js");
exports.flushXlogQueue = a.flushXlogQueue, exports.sendXlog = function(a, n) {
  var i = n.type,
    l = n.key,
    s = n.isTimingLike,
    g = wx.elong_api,
    c = wx.elong_utils,
    y = wx.tn.getShadowInstance(),
    _ = "timing" === i || "g_timing" === i || "home_tab_hotel" === l,
    p = "xapi" === i || "g_xapi" === l,
    f = "diy" === i || "g_diy" === l,
    d = "lib" === i || "g_lib" === l,
    u = "show" === i;
  try {
    var m = o.getCommonData(),
      b = o.getSystemData();
    n = Object.assign({}, m, b, n)
  } catch (e) {
    console.log("sendXlog.getCommonData error", e)
  }
  try {
    var h = o.getPageInfo(a),
      x = h.hotelName,
      w = t(h, ["hotelName"]);
    (n = Object.assign(_ && y.$basicState.screenRecording && x ? {
      hotelName: x
    } : {}, w, n)).pt = o.aliasPt(n.pt), n.key_rfPt = o.aliasPt(n.key_rfPt)
  } catch (e) {
    console.log("sendXlog.getPageInfo error", e)
  }(_ || d || f) && (Object.assign(n, o.getXlogLocationInfo(!0)), c.set(n, "key_locationinfo.realtimeLocationInfo", g.getCache("realtimeLocation")));
  try {
    var v, k = o.getXlogExtObject(a);
    v = u || f ? {
      startBatteryLevel: k.startBatteryLevel,
      batteryLevel: k.batteryLevel,
      isCharging: k.isCharging,
      boolean_lowPowerModeEnabled: k.boolean_lowPowerModeEnabled,
      batteryUse: k.batteryUse
    } : e({}, k, n.xlogExtObject || {}), n.key_refId = g.getCookie("refid") || "", n.key_app_refid = function() {
      var e = "319527329";
      try {
        var t = getCurrentPages(),
          o = getApp().globalData.wxrefid;
        if (t.length) {
          var r = t[t.length - 1];
          r && (o = (r.options || {}).wxrefid || o)
        }
        return o || e
      } catch (t) {
        return e
      }
    }() || "", n.xlogExtObject = v
  } catch (e) {
    console.log("sendXlog.extObj error", e)
  }
  _ || u || delete n.key_router_method, (p || f || d || ["hotel-image-viewer"].includes(n.pt)) && (["UserCaptureScreen"].includes(n.key) || delete n.par), (p || d || f || _) && Object.assign(n, o.getNetData()),
    function(e) {
      var t = wx.elong_utils,
        o = {};
      try {
        if ("antiCrawlerData" === e.key) {
          var r = e.xlogExtObject || {};
          return o.systemInfo = encodeURIComponent(t.jsonStringify(r.systemInfo || {})), o.key_timeZone = t.get(r, "ecmaIntl.DateTimeFormat.timeZone", ""), ["type", "key", "page_url", "key_component_path", "pt", "xcx_scene", "wifi_SSID", "xcxPubAPPVersion", "key_viewcity", "app_id", "xcxAPPVersion", "key_downgrade2h5", "cardno", "walletEntry", "rf", "cid", "bool_cold", "key_appfrom", "nt", "key_app_launch_path", "wifi_BSSID", "ch", "key_env", "date_regtime", "key_timeZone", "int_batteryUse", "text_stack"].forEach((function(t) {
            o[t] = e[t] || ""
          })), o
        }
      } catch (e) {}
    }(n), y.$emit("on-xlog-send", n);
  var O = "ohos" === n.platform,
    P = "lib" === i && "reqLimit" === l;
  r.reportXlog(n, _ || s || P || O)
};