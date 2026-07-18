var e = require("../../../utils/proxy"),
  t = require("../../../utils/System.js").default,
  n = require("./popup-cache.js");
(0, e.$Component)({
  buffer: !1,
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    disableRoot: {
      type: Boolean,
      value: !1
    },
    destroyOnClose: {
      type: Boolean,
      value: !0
    },
    hideContent: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    visible: function(e) {
      e !== this.buffer && (this.buffer = e, e && (this._openTime = Date.now(), this.push(), this.setData({
        delayVisible: !0
      })))
    }
  },
  data: {
    leven: -1,
    count: 0,
    mountPageContainer: !1,
    delayVisible: !1,
    isDev: t.isDevelop,
    isSkyline: !1
  },
  methods: {
    _calcDuration: function() {
      var e = this._openTime ? Math.floor((Date.now() - this._openTime) / 1e3) : 0;
      return {
        staySeconds: e,
        stayTime: [Math.floor(e / 3600), Math.floor(e % 3600 / 60), e % 60].map((function(e) {
          return String(e).padStart(2, "0")
        })).join(":")
      }
    },
    closeAndUnmount: function() {
      this.setData({
        delayVisible: !1,
        count: n.count
      }), this.pop(), this.triggerEvent("closeAndUnmount")
    },
    afterleave: function() {
      var e = this.data.visible,
        t = this.data,
        n = t.leven,
        o = t.count;
      return e && n !== o ? void console.log("弹框【" + n + "】被意外的侧滑关闭，已阻止该弹框关闭") : (console.log("关闭来源:", e ? "侧滑" : "点击蒙层、外部关闭"), this.closeAndUnmount(), e && this.close(), void this.triggerEvent("afterleave"))
    },
    close: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = e.currentTarget || {},
        n = t.dataset,
        o = void 0 === n ? {
          closeType: "base"
        } : n,
        i = this._calcDuration(),
        a = i.staySeconds,
        s = i.stayTime;
      !this.data.mountPageContainer && this.closeAndUnmount(), this.triggerEvent("close", {
        type: o.closeType,
        staySeconds: a,
        stayTime: s
      })
    },
    push: function() {
      var e = this,
        o = n.count + 1;
      n.on(n.COUNT, o, (function(i) {
        t.weappConfig.disablePopupPageContainer || n.mount(o), e.setData({
          count: i
        })
      })), t.weappConfig.disablePopupPageContainer || n.on(n.PAGE_CONTAINER, o, (function(t) {
        return new Promise((function(n) {
          if (e.data.mountPageContainer !== t) {
            console.log("第【" + o + "】个弹框", (t ? "挂载" : "销毁") + "了page-container");
            var i = !1,
              a = function() {
                !i && n(), i = !0
              };
            e.setData({
              mountPageContainer: t
            }, a), setTimeout(a, 200)
          }
        }))
      })), n.push(), this.setData({
        leven: o,
        count: n.count
      })
    },
    pop: function() {
      -1 !== this.data.leven && (n.afterleave(this.data.leven), n.pop(), n.off(n.COUNT, this.data.leven), n.off(n.PAGE_CONTAINER, this.data.leven), this.setData({
        leven: -1,
        count: 0
      }), this.buffer = !1)
    }
  },
  lifetimes: {
    attached: function() {
      this.setData({
        isSkyline: "skyline" === this.renderer
      })
    },
    detached: function() {
      console.log("第【" + this.data.leven + "】个弹框", "被卸载"), this.pop()
    }
  }
});