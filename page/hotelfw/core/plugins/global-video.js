var o = Symbol("careActionKeys");
wx.tcfw.registerPlugin("$hotel.globalVideo", (function(e) {
  function t() {
    setTimeout((function() {
      console.log("[globalVideo] <video-canvas> 初始化成功，耗时 " + (Date.now() - e.__createdTime__) + " ms"), clearTimeout(i), e[o].forEach((function(o) {
        e.$emit.apply(e, ["__globalAction__"].concat(o))
      })), e[o] = []
    }), 50)
  }

  function n(t, n, c) {
    var i = [c, t].concat(Array.from(n));
    e.__canvasVideo__ ? e.$emit.apply(e, ["__globalAction__"].concat(i)) : e[o].push(i)
  }

  function c() {
    e.$$off("invokeMethod", n), e.$$off("__globalVideoAttached__", t), e[o] = []
  }
  if (!1 !== wx.tn.AsyncModWrap.invokeMethod("checkGlobalVideoConfig", e)) {
    e[o] = [], e.$$once("__globalVideoAttached__", t), e.$$on("invokeMethod", n);
    var i = setTimeout((function() {
      c(), console.log("[globalVideo] <video-canvas> 初始化失败，超过 4000ms 还未就绪")
    }), 4e3);
    return {
      detached: function() {
        clearTimeout(i), c()
      }
    }
  }
}));