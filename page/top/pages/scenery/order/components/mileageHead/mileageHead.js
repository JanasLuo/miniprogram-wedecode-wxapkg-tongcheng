(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    showMileage: Boolean,
    mileageReduceAmount: Number,
    unionId: String
  },
  data: {
    statusBarHeight: wx.getSystemInfoSync().statusBarHeight + 43,
    visible: !1,
    animationClass: "",
    startX: 0,
    startY: 0,
    timeoutIds: []
  },
  lifetimes: {
    attached: function() {
      var t = this,
        a = setTimeout((function() {
          if (t.setData({
              visible: !0,
              animationClass: "in-down"
            }), t.data.showMileage && t.data.visible) {
            var a = wx.tcDate().format("YYYY-MM-DD");
            wx.setStorageSync(getApp().wlGlobalData.mileageHeadBook4CacheKey, function(t, a, e) {
              return a in t ? Object.defineProperty(t, a, {
                value: e,
                enumerable: !0,
                configurable: !0,
                writable: !0
              }) : t[a] = e, t
            }({}, a, !0))
          }
          var e = setTimeout((function() {
            t.hideWithAnimation()
          }), 3e3);
          t.updateTimeoutIds(e)
        }), 2e3);
      this.updateTimeoutIds(a)
    },
    detached: function() {
      this.data.timeoutIds.forEach(clearTimeout), this.setData({
        timeoutIds: []
      })
    }
  },
  methods: {
    updateTimeoutIds: function(t) {
      var a = [].concat(function(t) {
        if (Array.isArray(t)) {
          for (var a = 0, e = Array(t.length); a < t.length; a++) e[a] = t[a];
          return e
        }
        return Array.from(t)
      }(this.data.timeoutIds));
      a.push(t), this.setData({
        timeoutIds: a
      })
    },
    hideWithAnimation: function(t) {
      var a = this,
        e = this.mpGet(t, "currentTarget.dataset.name");
      this.setData({
        animationClass: e || "out-up"
      });
      var i = setTimeout((function() {
        a.setData({
          visible: !1
        })
      }), 400);
      this.updateTimeoutIds(i)
    },
    onTouchStart: function(t) {
      this.setData({
        startX: t.touches[0].pageX,
        startY: t.touches[0].pageY
      })
    },
    onTouchEnd: function(t) {
      var a = t.changedTouches[0].pageX,
        e = t.changedTouches[0].pageY,
        i = a - this.data.startX,
        s = e - this.data.startY,
        o = Math.abs(i),
        n = Math.abs(s);
      if (!(10 >= o && 10 >= n)) {
        var r = n > o ? "out-up" : i > 0 ? "out-right" : "out-left";
        this.hideWithAnimation({
          currentTarget: {
            dataset: {
              name: r
            }
          }
        })
      }
    }
  }
});