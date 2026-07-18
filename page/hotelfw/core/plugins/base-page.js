function t() {
  var t;
  return (t = wx.tn.AsyncModWrap).invokeMethod.apply(t, arguments)
}

function e() {
  var t;
  (t = wx.tn.AsyncModWrap).invokeMethodAsync.apply(t, arguments)
}
exports.__esModule = !0;
var i = require("../common/timing.js"),
  o = require("../common/cookies.js"),
  n = require("../common/pvid.js"),
  s = require("../common/appfrom.js"),
  a = require("../common/auto-login.js"),
  r = require("../common/xor-params.js"),
  h = require("../common/traceBee.js");
wx.tcfw.registerPlugin("$hotel.basePage", (function(c) {
  return {
    created: function() {
      this.__pvid__ = n.getPvidByPageCreated(), this.getXStart() || this.setXStart(), this._sendXlogTiming = !1, this.$performance && this.$performance.set("PAGE_CREATED", this.__createdTime__ || Date.now()), e("startUbtWatch")
    },
    attached: function() {
      this.$route.pvid = this.__pvid__, this.options = this.getOptions(), t("invokeAttached", this)
    },
    onLoad: function(n) {
      this.options = n = r.xorParams(n), n.preload && !Array.isArray(n.preload) && (n.preload = [n.preload]), s.setPageAppfrom(c, c.$route.name, n), o.updateStatCookies(n), a.autoLogin(c), h.traceBeeInit(c), t("resetLocation", this), e("listenBasePerformance", this), e("initHeroElementsCheck", this), t("invokeOnload", this, n), this.setXEnd(), i.sendXlogTiming.call(c)
    },
    onReady: function() {
      e("initEventChains", this), e("beforeUnload.add", this, "unshift"), e("startRealtimeLocation", this)
    },
    onUnload: function() {
      t("uploadOverLimitLog", this), t("sendEventChains", this), i.startHomeStayTime.call(this), e("stopRealtimeLocation", this), this.setXStart()
    },
    onShow: function() {
      e("forceUpdateVersion", this)
    },
    onHide: function() {
      t("sendEventChains", this), this.setXStart()
    },
    onMemoryWarning: function(t) {
      this.xlog("lib", {
        key: "MemoryWarning",
        page_url: this.route,
        stack: t
      })
    },
    detached: function() {
      t("pageUnloadSendData", this), n.clearPvidCache(this)
    }
  }
}));