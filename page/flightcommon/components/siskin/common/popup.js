var t = require("../../../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
  return t(e)
} : function(e) {
  return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
};
exports.popup = Behavior({
  properties: {
    show: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        t ? this.show() : this.hide()
      }
    },
    overlayClose: {
      type: Boolean,
      value: !0
    },
    dragClose: {
      type: Boolean,
      value: !0
    },
    swipeRightClose: {
      type: Boolean,
      value: !1
    },
    position: {
      type: String,
      value: "bottom"
    },
    transitionStyle: {
      type: String,
      value: ""
    },
    overlayStyle: {
      type: String,
      value: ""
    },
    animation: {
      type: Boolean,
      value: !0,
      observer: function(t) {
        this.setDu(t)
      }
    },
    zIndex: {
      type: Number,
      value: 300
    },
    overlay: {
      type: Boolean,
      value: !0
    },
    title: {
      type: String,
      value: ""
    },
    titleStyle: {
      type: String,
      value: ""
    },
    subTitle: {
      type: String,
      value: ""
    },
    subTitleStyle: {
      type: String,
      value: ""
    },
    confirmText: {
      type: String,
      value: ""
    },
    cancelText: {
      type: String,
      value: ""
    },
    iconType: {
      type: String,
      value: "close"
    },
    closeIcon: {
      type: String,
      value: ""
    },
    headerStyle: {
      type: String,
      value: ""
    },
    contentStyle: {
      type: String,
      value: ""
    },
    footerStyle: {
      type: String,
      value: ""
    },
    buttonType: {
      type: String,
      value: "default",
      observer: function(t) {
        t || "DL" != this.data.name || this.setData({
          buttonType: "default"
        }), this.setData({
          plain: -1 != t.indexOf("plain")
        })
      }
    },
    backgroundType: {
      type: String,
      value: "",
      observer: function(t) {
        var e = this.data.name,
          i = "",
          n = "";
        "light-gradient" == t && "DL" == e && (i = "background: linear-gradient(180deg, #E4F9F5 0%, rgba(228,249,245,0) 100%) 0 0 / 100% 360rpx no-repeat, #FFFFFF;"), "deep-gradient" == t && "AS" == e && (i = "background: linear-gradient(180deg, #06C584 0%, rgba(228,249,245,0) 100%) 0 0 / 100% 240rpx no-repeat, #FFFFFF;", n = "color: #FFFFFF;"), "deep" == t && (i = "background: #06C584;", n = "color: #FFFFFF;"), "light" == t && (i = "background: #E4F9F5;"), this.setData({
          TSS: i,
          CI: n
        })
      }
    },
    titleList: {
      type: Array,
      value: [],
      observer: function(t) {
        this.setData({
          hasSubTitle: t.some((function(t) {
            return t.subTitle
          }))
        })
      }
    },
    activeBar: {
      type: String,
      value: ""
    },
    fixedCount: {
      type: Number,
      value: 4
    },
    swiper: {
      type: String,
      value: ""
    },
    vertical: {
      type: Boolean,
      value: !1
    },
    circular: {
      type: Boolean,
      value: !1
    },
    offset: {
      type: Number,
      value: 0
    },
    cancelStyle: {
      type: String,
      value: ""
    },
    cancelDisabled: {
      type: Boolean,
      value: !1
    },
    confirmStyle: {
      type: String,
      value: ""
    },
    confirmDisabled: {
      type: Boolean,
      value: !1
    },
    bounces: {
      type: Boolean,
      value: !0
    },
    tabStyle: {
      type: String,
      value: ""
    },
    isIn: {
      type: Boolean,
      value: !1
    },
    type: {
      type: String,
      value: ""
    },
    tabLineStyle: {
      type: String,
      value: ""
    },
    scrollTop: {
      type: Number,
      value: 0
    }
  },
  data: {
    svReady: !0,
    transitionType: ""
  },
  observers: {
    SIY: function(t) {
      t && this.setData({
        current: this.data.titleList.findIndex((function(e) {
          return e.id === t
        }))
      })
    },
    SIX: function(t, e) {
      var i = this;
      t != e && setTimeout((function() {
        i.setTL()
      }), 0)
    }
  },
  methods: {
    TM: function() {},
    show: function() {
      var t = this,
        e = this.data || {},
        i = e.position,
        n = e.name,
        a = e.isIn,
        r = e.animation,
        o = e.display;
      if (this._closeSrc = "", "bottom" === i && wx.tcValidate && this.setData({
          IX: wx.tcValidate.isIPhoneX()
        }), o && this.setData({
          type: "",
          transitionType: ""
        }), this.setData({
          display: !0,
          SWA: !1,
          SWD: 0,
          svReady: !0
        }), this.setDu(r), "PP" == n)
        if (a) {
          for (var s = this.data.transitionStyle, l = /(max|min)?-?height:\s*(\d+(?:\.\d+)?(?:px|vw|vh|rem|pt|em|%));?/g, c = void 0, u = []; null !== (c = l.exec(s));) u.push(c);
          var h = u.reduce((function(t, e) {
            return e[1] && "max" === e[1].toLowerCase() ? t.max = e[2] : e[1] && "min" === e[1].toLowerCase() ? t.min = e[2] : t.h = e[2], t
          }), {
            max: "",
            min: "",
            h: ""
          });
          setTimeout((function() {
            t.triggerEvent("TSH", Object.assign(h))
          }), 0)
        } else this.setOut()
    },
    hide: function() {
      var t = "swipe-right" === this._closeSrc;
      this.setData({
        type: "in",
        transitionType: t ? "out" : "in"
      }), this.close("hide")
    },
    close: function(t) {
      var i = this,
        n = this.data || {},
        a = n.name,
        r = n.isIn,
        o = n.duration,
        s = n.show,
        l = "AS" == a || "DL" == a || "PP" == a && !r;
      t = "object" == (void 0 === t ? "undefined" : e(t)) ? t.detail : t, this.timerC || (this.timerC = !0, "hide" !== t && (this._closeSrc = t), l ? (s && this.setData({
        show: !1
      }), this.triggerEvent("beforeClose", t)) : this.triggerEvent("close", t), setTimeout((function() {
        return i.data.show || (l && ("hide" != t && (t && i.triggerEvent(t), t && ("cancel" == t || "confirm" == t) && i.triggerEvent("callback", t), i.triggerEvent("close", t)), i.triggerEvent("afterClose", t)), i.setData({
          display: !1,
          type: "",
          transitionType: "",
          svReady: !1
        })), void(i.timerC = !1)
      }), o))
    },
    iconClose: function() {
      this.close("icon")
    },
    cancel: function() {
      this.data.cancelDisabled || this.close("cancel")
    },
    confirm: function() {
      this.data.confirmDisabled || this.close("confirm")
    },
    getSH: function(t) {
      var e = this,
        i = t.detail || {},
        n = "",
        a = "";
      wx.createSelectorQuery().in(this).select("#HD").boundingClientRect().exec((function(t) {
        t && t[0] && (n = t[0].height, e.setData({
          HH: n
        }))
      })), wx.createSelectorQuery().in(this).select("#FT").boundingClientRect().exec((function(t) {
        t && t[0] && (a = t[0].height, e.setData({
          FH: a
        }), setTimeout((function() {
          e.setSH({
            max: i.max + " - " + n + "px - " + a + "px",
            min: i.min + " - " + n + "px - " + a + "px",
            h: i.h ? i.h + " - " + n + "px - " + a + "px" : null
          })
        }), 10))
      }))
    },
    setOut: function() {
      var t = this,
        e = (this.data || {}).duration;
      this.timerO || (this.timerO = !0, this.setData({
        type: "out",
        transitionType: "out"
      }), setTimeout((function() {
        t.timerO = !1, t.triggerEvent("afterOpen")
      }), e))
    },
    setDu: function(t) {
      this.setData({
        duration: t ? "center" == this.data.position ? 100 : 300 : 0
      })
    },
    TC: function(t) {
      var e = this,
        i = t.currentTarget.id.split("-")[1];
      clearTimeout(this.timerT), this.timerT = setTimeout((function() {
        e.setX(i), e.SE ? (e.setData({
          SIY: i
        }), e.SX = !1) : e.tap = i
      }), 100)
    },
    HS: function(t) {
      var e = this;
      if (this.SE = !1, clearTimeout(this.timerS), this.timerS = setTimeout((function() {
          e.SE = !0, e.tap && (e.setData({
            SIY: e.tap
          }), e.tap = !1)
        }), 100), this.SX) {
        var i = !0,
          n = !1,
          a = void 0;
        try {
          for (var r, o = this.data.titleList[Symbol.iterator](); !(i = (r = o.next()).done); i = !0) {
            var s = r.value;
            if (s.height > t.detail.scrollTop) {
              this.AX1 != s.id && this.setX(s.id);
              break
            }
          }
        } catch (t) {
          n = !0, a = t
        } finally {
          try {
            !i && o.return && o.return()
          } finally {
            if (n) throw a
          }
        }
      } else this.SX = !0
    },
    HSL: function() {
      var t = this.data,
        e = t.titleList,
        i = t.SIX;
      if (!(e.length <= 0)) {
        var n = e[e.length - 1].id;
        n != i && this.setX(n)
      }
    },
    HSU: function() {
      var t = this.data,
        e = t.titleList,
        i = t.SIX;
      if (!(e.length <= 0)) {
        var n = e[0].id;
        n != i && this.setX(n)
      }
    },
    setX: function(t) {
      var e = this;
      clearTimeout(this.timerX), this.timerX = setTimeout((function() {
        e.setData({
          SIX: t,
          current: e.data.titleList.findIndex((function(e) {
            return e.id === t
          }))
        }), e.triggerEvent("tabChange", t), e.triggerEvent("activeBar", t)
      }), 100), this.AX1 = t
    },
    SWC: function(t) {
      var e = this.data.titleList[t.detail.current].id;
      this.setX(e)
    },
    setSH: function(t) {
      var e = this,
        i = this.data,
        n = i.swiper,
        a = i.activeBar,
        r = i.titleList,
        o = a || (r[0] && r[0].id || ""),
        s = "";
      wx.createSelectorQuery().in(this).select("#tab").boundingClientRect().exec((function(i) {
        if (i && i[0]) {
          var a = e.data.offset || 0;
          s = "max-height: calc(" + t.max + " - " + i[0].height + "px - " + a + "rpx);min-height: calc(" + t.min + " - " + i[0].height + "px - " + a + "rpx);" + (t.h ? "height: calc(" + t.h + " - " + i[0].height + "px - " + a + "rpx);" : ""), e.setData({
            SS: s
          }), e.setData({
            swiper: "maxHeight" == n ? "calc(" + t.max + " - " + i[0].height + "px - " + a + "rpx)" : n,
            SIX: o,
            SIY: o
          }), e.SE = !0, setTimeout((function() {
            e.setData({
              SWA: !0,
              SWD: 300
            })
          }), 0), e.setOut()
        }
      }))
    },
    setTL: function() {
      var t = this,
        e = this.data.titleList,
        i = 0;
      e.forEach((function(n, a) {
        wx.createSelectorQuery().in(t).select("#y-" + n.id).boundingClientRect().exec((function(t) {
          t && t[0] && (i += t[0].height, n.height = i)
        })), wx.createSelectorQuery().in(t).select("#x-" + n.id).boundingClientRect().exec((function(t) {
          t && t[0] && (n.WX = t[0].width)
        })), wx.createSelectorQuery().in(t).select("#swiper").boundingClientRect().exec((function(t) {
          t && t[0] && (n.SWH = t[0].height)
        })), wx.createSelectorQuery().in(t).select("#" + n.id + "-footer").boundingClientRect().exec((function(t) {
          t && t[0] && (n.FH = t[0].height, n.SWH = "calc(" + n.SWH + "px - " + t[0].height + "px)")
        })), wx.createSelectorQuery().in(t).select("#w-" + n.id).boundingClientRect().exec((function(i) {
          i && i[0] && (n.WW = i[0].width, a == e.length - 1 && (t.setData({
            titleList: e
          }), t.getLS(t.data.SIX, e)))
        }))
      }))
    },
    getLS: function(t, e) {
      var i = this;
      if (t && e.length > 1) {
        var n = 0;
        e.forEach((function(a, r) {
          a.id === t && a.WW && a.WX && (a.WX += 0 == r ? -14 : r == e.length - 1 ? 14 : 0, i.setData({
            LS: Object.assign(a, {
              TSX: "translateX(" + (n + parseInt(a.WX - a.WW) / 2) + "px)"
            })
          })), n += a.WX, a.WW
        }))
      }
    }
  }
});