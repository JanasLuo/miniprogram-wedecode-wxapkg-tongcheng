var t = require("../../store/index");
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    isNew2025: {
      type: Boolean,
      value: !0
    },
    tabFold: {
      type: Boolean,
      value: !1
    },
    skin: {
      type: Object,
      value: null
    },
    tabList: {
      type: Array,
      value: [],
      observer: function(t) {
        var e = wx.tcUtil.get(t, "[0].index", 0);
        this.setData({
          hotelTabFirst: 3 === e
        })
      }
    },
    active: {
      type: Number,
      value: 0,
      observer: function(t) {
        t != this.data.selectIndex && this.setData({
          preIndex: t,
          selectIndex: t
        })
      }
    },
    tabMark: {
      type: Object,
      value: {}
    },
    hotelTabMark: {
      type: Object,
      value: {}
    }
  },
  data: {
    selectIndex: 0,
    hotelTabFirst: !1,
    clickTab: !1,
    preIndex: -1
  },
  ready: function() {},
  lifetimes: {
    attached: function() {
      var t = this;
      this.setData({
        renderer: this.renderer,
        preIndex: this.data.active
      });
      try {
        getApp().commonEvent.listen((function(e) {
          var a = wx.tcUtil.get(e, "Data.comconfig.bigEventContent", !1);
          t.setData({
            bigEvent: a
          })
        }))
      } catch (t) {}
      "skyline" == this.renderer && setTimeout((function() {
        var e, a = wx.homeUtil.getParent();
        try {
          t.applyAnimatedStyle(".tab1", ((e = function() {
            return {
              opacity: a.navBarOpactiy.value,
              height: a.tab1Height.value + "rpx"
            }
          })._closure = {
            e: {
              navBarOpactiy: a.navBarOpactiy,
              tab1Height: a.tab1Height
            }
          }, e.asString = 'function _f(){const{e}=jsThis._closure;{return{opacity:e.navBarOpactiy.value,height:e.tab1Height.value+"rpx"};}}', e.__workletHash = 9581723328198, e.__location = "page/home/index/components/tab/tab.js (1:887)", e.__worklet = !0, e)), t.applyAnimatedStyle(".tab2", function() {
            var t = function() {
              return {
                opacity: 1 - a.navBarOpactiy.value,
                height: a.tab2Height.value + "rpx",
                zIndex: a.navBarOpactiy.value < .3 ? 13 : 11
              }
            };
            return t._closure = {
              e: {
                navBarOpactiy: a.navBarOpactiy,
                tab2Height: a.tab2Height
              }
            }, t.asString = 'function _f(){const{e}=jsThis._closure;{return{opacity:1-e.navBarOpactiy.value,height:e.tab2Height.value+"rpx",zIndex:e.navBarOpactiy.value<0.3?13:11};}}', t.__workletHash = 6058938997506, t.__location = "page/home/index/components/tab/tab.js (1:1006)", t.__worklet = !0, t
          }())
        } catch (a) {}
      }), 1e3)
    }
  },
  methods: {
    setActive: function(e) {
      if (!t.commonVm.isLock(500)) {
        var a = e.currentTarget.dataset,
          i = a.index,
          n = a.markinfo,
          r = this.data.selectIndex;
        r != i && (this.setData({
          selectIndex: i,
          preIndex: r,
          clickTab: !0
        }), this.triggerEvent("setActive", {
          index: i,
          markinfo: n
        }))
      }
    }
  }
});