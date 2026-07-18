function t() {
  var t;
  (t = wx.tn.AsyncModWrap).invokeMethodAsync.apply(t, arguments)
}
wx.tcfw.registerPlugin("$hotel.baseComponent", (function(e) {
  return {
    ready: function() {
      this.triggerEvent("__component__ready__"), t("beforeUnload.add", this)
    },
    attached: function() {
      this.$emit("__component__attached__" + this.is)
    },
    detached: function() {
      t("beforeUnload.remove", this)
    }
  }
}));