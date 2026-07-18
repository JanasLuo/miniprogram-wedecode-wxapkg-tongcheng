var t = require("../../../../util/wrapConfig");
Component((0, t.wrapComponentConfig)({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    room: {
      type: Number,
      value: 1
    },
    adult: {
      type: Number,
      value: 2
    },
    child: {
      type: Number,
      value: 0
    }
  },
  data: {
    maxAdult: 9,
    maxChild: 0,
    animating: !1,
    popAnimation: null,
    maskAnimation: null
  },
  observers: {
    show: function(t) {
      t ? this.showPop() : this.hidePop()
    },
    "adult, child": function(t, i) {
      this.setData({
        maxAdult: 9 - i,
        maxChild: Math.min(9 - t, 2 * t)
      })
    }
  },
  methods: {
    showPop: function() {
      var t = this;
      setTimeout((function() {
        var i = wx.createAnimation({
            duration: 300,
            timingFunction: "ease"
          }),
          a = wx.createAnimation({
            duration: 300,
            timingFunction: "ease"
          });
        i.opacity(1).step(), a.translateY(0).step(), t.setData({
          animating: !0,
          maskAnimation: i.export(),
          popAnimation: a.export()
        })
      }), 0)
    },
    hidePop: function() {
      var t = this,
        i = wx.createAnimation({
          duration: 300,
          timingFunction: "ease"
        }),
        a = wx.createAnimation({
          duration: 300,
          timingFunction: "ease"
        });
      i.opacity(0).step(), a.translateY("100%").step(), this.setData({
        maskAnimation: i.export(),
        popAnimation: a.export()
      }), setTimeout((function() {
        t.setData({
          animating: !1
        })
      }), 300)
    },
    onClose: function() {
      this.triggerEvent("update", {
        show: !1
      })
    },
    preventTouchMove: function() {},
    showToast: function(t) {
      wx.showToast({
        title: t,
        icon: "none",
        duration: 2e3
      })
    },
    onMinusRoom: function(t) {
      var i = t.detail.value;
      this.data.adult > 2 * (i - 1) && this.showToast("入住人数较多，建议增加间数~")
    },
    onChange: function(t) {
      var i = t.detail,
        a = t.currentTarget,
        o = i.value,
        n = a.dataset.stepType;
      if (this.setData(function(t, i, a) {
          return i in t ? Object.defineProperty(t, i, {
            value: a,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }) : t[i] = a, t
        }({}, n, o)), "adult" === n) {
        var e = Math.ceil(o / 2);
        e !== this.data.room && (this.showToast("因出行人数变化，酒店为您调整为" + e + "间"), this.setData({
          room: e
        }))
      }
      return "room" !== n && this.data.adult + this.data.child >= 9 ? void this.showToast("该产品最大预订9人出游") : "child" === n && this.data.maxChild === o ? void this.showToast("1个成人最多可携带2名儿童") : void 0
    },
    onConfirm: function() {
      this.triggerEvent("confirm", {
        room: this.data.room,
        adult: this.data.adult,
        child: this.data.child
      }), this.triggerEvent("update", {
        show: !1
      })
    }
  }
}));