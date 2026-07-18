var t = require("../relations"),
  e = function(e) {
    function o() {
      var o = e.call(this) || this;
      o.business = "hotel", o.options = {
        virtualHost: !0,
        multipleSlots: !0
      }, o.relations = {
        parent: {
          type: "parent",
          target: t,
          linked: function(t) {
            this.gestureLayer = t
          }
        }
      }, o.properties = {
        name: {
          type: String,
          value: ""
        },
        enableScroll: {
          type: Boolean,
          value: !0
        },
        scrollWithAnimation: {
          type: Boolean,
          value: !1
        },
        scrollIntoView: String,
        scrollIntoViewOffset: {
          type: Number,
          value: 0
        },
        scrollTop: {
          type: Number,
          value: 0
        }
      }, o.observers = {
        scrollIntoView: function(t) {
          t && this.intoView()
        }
      }, o.data = {
        swiperIndex: 0
      };
      var n = [t];
      return o.$utils.isSdkPass("2.19.2") && n.push("wx://proxy-swiper-item"), o.behaviors = n, o
    }
    return function() {
      wx.tn.tsCommon.__extends.apply("", arguments)
    }(o, e), o.prototype.intoView = function() {
      var t = this,
        e = this.data,
        o = e.scrollIntoViewOffset,
        n = e.scrollIntoView,
        l = 0;
      this.scrollComponent && (l = this.scrollComponent.scrollTop.value), this.calcScrollIntoView(n, ".layer--scroll >>> .layer--scroll-view", o, l).then((function(e) {
        null != e && t.setData({
          scrollTop: e
        })
      }))
    }, o.prototype.scrollInit = function(t) {
      this.scrollComponent = t
    }, o.prototype.setActive = function(t) {
      this.scrollComponent ? this.scrollComponent.setCurrent(t) : this.gestureLayer && t && (this.gestureLayer.scrollTop.value = 0)
    }, o
  }(wx.tn.BaseComponent);
wx.tn.Component(new e);