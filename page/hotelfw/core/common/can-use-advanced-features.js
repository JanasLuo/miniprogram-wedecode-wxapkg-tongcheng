exports.__esModule = !0;
var e, a = !0;
exports.canUseAdvancedFeatures = function() {
  if (e && Date.now() - e < 6e4) return a;
  e = Date.now();
  var t = wx.tn.getShadowInstance(),
    r = t.$basicState,
    o = t.systemInfo,
    n = r.benchmarkLevel,
    s = r.modelLevel,
    l = -1 !== n && 10 > n,
    d = -1 !== s && 3 === s;
  return a = "devtools" === o.platform || !d && !l && (!r.isLowPowerModeEnabled && (!(r.isCharging && r.BatteryLevel < 30) && !(r.BatteryLevel <= 20))), t.xlog("lib", {
    key: "canUseAdvancedFeatures",
    value: a,
    msg: {
      modelLevel: s,
      benchmarkLevel: n,
      isLowPowerModeEnabled: r.isLowPowerModeEnabled,
      isCharging: r.isCharging,
      BatteryLevel: r.BatteryLevel
    }
  }), a
};