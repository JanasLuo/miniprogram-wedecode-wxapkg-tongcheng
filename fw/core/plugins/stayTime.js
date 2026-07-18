(0, require("../create-plugins/index").registerPlugin)("$stayTime", (function(e) {
  if ("page" === e.type) {
    var n = 0,
      t = Date.now(),
      i = 0;
    return {
      name: "stayTime",
      onShow: function() {
        t || (t = Date.now())
      },
      onHide: o,
      onUnload: o,
      onAppHide: function() {
        i = Date.now()
      },
      onAppShow: function() {
        i && (a("appShow", Date.now(), i), i = 0)
      }
    }
  }

  function o() {
    t && (a("onHide", t, Date.now()), t = 0)
  }

  function a(t, i, o) {
    var a = Math.abs(i - o);
    n += a, e.$$emit("stayTimeChanged", {
      event: t,
      stayTime: a,
      leaveTime: o,
      enterTime: i,
      totalViewTime: n
    })
  }
}));