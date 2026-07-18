Component({
  properties: {
    info: {
      type: Object,
      value: {}
    },
    active: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    info: function(t) {
      var i = this,
        e = t.popPic,
        n = t.suspensionButtonShow;
      e && (this.setData({
        showDialog: !0
      }), setTimeout((function() {
        i.oPopAnim(), setTimeout((function() {
          1 == n && wx.nextTick((function() {
            i.initPopupImgRect(), i.initIconRect()
          }))
        }), 250)
      }), 400))
    }
  },
  data: {
    showDialog: !1,
    closeAnim: null,
    iconAnim: null,
    popupRect: {},
    iconRect: {},
    isAnim: !0,
    imageHeight: 0,
    imageWidth: 0
  },
  methods: {
    onImageLoad: function(t) {
      var i = t.detail,
        e = i.width,
        n = i.height,
        o = 0,
        a = 0;
      e >= n ? (o = 540, a = 540 / e * n) : (a = 722, o = 722 / n * e), this.setData({
        imageHeight: a,
        imageWidth: o
      })
    },
    onPopPicClick: function(t) {
      this.triggerEvent("clickPop", {
        fromChildComp: !0,
        info: t.currentTarget.dataset
      })
    },
    onIconClick: function(t) {
      this.triggerEvent("clickIcon", {
        fromChildComp: !0,
        info: t.currentTarget.dataset
      }), this.showPopup()
    },
    getTranslateData: function() {
      var t = this.data,
        i = t.popupRect,
        e = t.iconRect;
      return {
        x: e.left + e.width / 2 - (i.left + i.width / 2),
        y: e.top + e.height / 2 - (i.top + i.height / 2)
      }
    },
    onClose: function() {
      var t = this;
      if (!this.data.isAnim) {
        if (0 == this.properties.info.suspensionButtonShow) {
          var i = this.cAnim();
          i.scale(.8).opacity(0).step(), this.setData({
            closeAnim: i.export(),
            isAnim: !0
          })
        } else {
          var e = this.getTranslateData(),
            n = e.x,
            o = e.y,
            a = this.cAnim();
          a.translateX(n).translateY(o).scale(0).opacity(.4).step();
          var s = this.cAnim(100);
          s.scale(1).opacity(1).step(), this.setData({
            closeAnim: a.export(),
            iconAnim: s.export(),
            isAnim: !0
          })
        }
        setTimeout((function() {
          t.setData({
            showDialog: !1
          })
        }), 250)
      }
    },
    initRect: function(t, i) {
      var e = this,
        n = this.createSelectorQuery();
      n.select(t).boundingClientRect(), n.exec((function(t) {
        e.setData(function(t, i, e) {
          return i in t ? Object.defineProperty(t, i, {
            value: e,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }) : t[i] = e, t
        }({}, i, t[0]))
      }))
    },
    initPopupImgRect: function() {
      this.initRect(".ad-popup__img", "popupRect")
    },
    initIconRect: function() {
      this.initRect(".ad-icon", "iconRect")
    },
    cAnim: function(t) {
      return wx.createAnimation({
        duration: t || 250,
        timingFunction: "ease-out",
        transformOrigin: "50% 50%"
      })
    },
    oPopAnim: function() {
      var t = this.cAnim();
      t.translateX(0).translateY(0).scale(1).opacity(1).step(), this.setData({
        closeAnim: t.export(),
        isAnim: !1
      })
    },
    showPopup: function() {
      var t = this;
      this.data.showDialog || (this.setData({
        showDialog: !0
      }), setTimeout((function() {
        t.oPopAnim()
      }), 100))
    }
  }
});