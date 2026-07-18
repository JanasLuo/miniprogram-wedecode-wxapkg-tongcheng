function t(t) {
  if ("skyline" == t.renderer) {
    var n = t.path || "",
      o = e.find((function(t) {
        return 0 == n.indexOf(t.path)
      }));
    if (o) {
      var p = 1 * wx.tcDate(o.expts);
      Date.now() > p && (o.project = "")
    }
    a.setData({
      showType: o && o.project || "",
      path: n
    })
  }
}
require("../util/util");
var e = "",
  a = "";
Component({
  properties: {},
  data: {
    showType: "",
    showFull: !1
  },
  lifetimes: {
    attached: function() {
      if (a = this, getApp().commonEvent.listen((function(a) {
          (e = wx.tcUtil.get(a, "Data.comconfig.AppBar", [])).length && getApp().appGlobalEvent.off("appRouteEvent", t).on("appRouteEvent", t, !0)
        })), "1037" == getApp().globalData.scene) {
        var n = !1;
        "embedded" == (wx.getApiCategory && wx.getApiCategory()) && (n = !0), this.setData({
          showFull: n
        })
      }
    }
  },
  methods: {
    tapBar: function() {}
  }
});