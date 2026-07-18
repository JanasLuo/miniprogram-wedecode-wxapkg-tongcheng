var t = require("../../../../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.popup = void 0;
var e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (t[a] = i[a])
    }
    return t
  },
  i = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  a = require("./utils");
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
        this.setData({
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
          a = "";
        "light-gradient" == t && "DL" == e && (i = "background: linear-gradient(180deg, #E4F9F5 0%, rgba(228,249,245,0) 100%) 0 0 / 100% 360rpx no-repeat, #FFFFFF;"), "deep-gradient" == t && "AS" == e && (i = "background: linear-gradient(180deg, #06C584 0%, rgba(228,249,245,0) 100%) 0 0 / 100% 240rpx no-repeat, #FFFFFF;", a = "color: #FFFFFF;"), "deep" == t && (i = "background: #06C584;", a = "color: #FFFFFF;"), "light" == t && (i = "background: #E4F9F5;"), this.setData({
          TSS: i,
          CI: a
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
    },
    compatiblePosition: {
      type: String,
      value: "absolute"
    },
    scrollStyle: {
      type: String,
      value: ""
    }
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
      }), 50)
    }
  },
  data: {
    isSkyline: !1,
    tabScrollWidth: "auto",
    svReady: !0
  },
  lifetimes: {
    attached: function() {
      this.setData({
        isSkyline: "skyline" === this.renderer
      })
    }
  },
  methods: {
    TM: function() {},
    show: function() {
      var t = this,
        e = this.data || {},
        i = e.position,
        a = e.name,
        n = e.isIn,
        r = e.animation,
        s = e.display;
      if ("bottom" === i && wx.tcValidate && this.setData({
          IX: wx.tcValidate.isIPhoneX()
        }), s && this.setData({
          type: ""
        }), this.setData({
          display: !0,
          SWA: !1,
          SWD: 0,
          svReady: !0
        }), this.setDu(r), "PP" == a)
        if (n) {
          for (var o = this.data.transitionStyle, l = /(max|min)?-?height:\s*(\d+(?:\.\d+)?(?:px|vw|vh|rpx));?/g, c = void 0, u = []; null !== (c = l.exec(o));) u.push(c);
          var h = u.reduce((function(t, e) {
            return e[1] && "max" === e[1].toLowerCase() ? t.max = e[2] : e[1] && "min" === e[1].toLowerCase() ? t.min = e[2] : t.h = e[2], t
          }), {
            max: "",
            min: "",
            h: ""
          });
          setTimeout((function() {
            t.triggerEvent("TSH", h)
          }), 50)
        } else this.setOut()
    },
    hide: function() {
      this.setData({
        type: "in"
      }), this.close("hide")
    },
    close: function(t) {
      var e = this,
        a = this.data || {},
        n = a.name,
        r = a.isIn,
        s = a.duration,
        o = a.show,
        l = "AS" == n || "DL" == n || "PP" == n && !r;
      t = "object" == (void 0 === t ? "undefined" : i(t)) ? t.detail : t, this.timerC || (this.timerC = !0, l ? (o && this.setData({
        show: !1
      }), this.triggerEvent("beforeClose", t)) : this.triggerEvent("close", t), setTimeout((function() {
        return e.data.show || (l && ("hide" != t && (t && e.triggerEvent(t), t && ("cancel" == t || "confirm" == t) && e.triggerEvent("callback", t), e.triggerEvent("close", t)), e.triggerEvent("afterClose", t)), e.setData({
          display: !1,
          type: "",
          svReady: e.data.isSkyline
        })), void(e.timerC = !1)
      }), s))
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
      var i = t.detail || {};
      this.TSHV = e({}, i), this.setSH()
    },
    setOut: function() {
      var t = this,
        e = (this.data || {}).duration;
      this.timerO || (this.timerO = !0, this.setData({
        type: "out"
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
        }), e.SX = !1, e.TTSIY = !0) : e.tap = i
      }), 100)
    },
    HS: function(t) {
      var e = this;
      if (this.SE = !1, clearTimeout(this.timerS), this.timerS = setTimeout((function() {
          e.SE = !0, e.TTSIY = !1, e.tap && (e.setData({
            SIY: e.tap
          }), e.tap = !1)
        }), 100), !this.TTSIY) {
        if (!this.SX) return void(this.SX = !0);
        var i = !0,
          a = !1,
          n = void 0;
        try {
          for (var r, s = this.data.titleList[Symbol.iterator](); !(i = (r = s.next()).done); i = !0) {
            var o = r.value;
            if (o.height > t.detail.scrollTop) {
              this.AX1 != o.id && this.setX(o.id);
              break
            }
          }
        } catch (t) {
          a = !0, n = t
        } finally {
          try {
            !i && s.return && s.return()
          } finally {
            if (a) throw n
          }
        }
      }
    },
    HSL: function() {
      var t = this.data,
        e = t.titleList,
        i = t.SIX;
      if (!(e.length <= 0)) {
        var a = e[e.length - 1].id;
        a != i && this.setX(a)
      }
    },
    HSU: function() {
      var t = this.data,
        e = t.titleList,
        i = t.SIX;
      if (!(e.length <= 0)) {
        var a = e[0].id;
        a != i && this.setX(a)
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
        i = this.TSHV || {};
      this.createSelectorQuery().selectAll("#HD,#FT,#tab").boundingClientRect().exec((function(n) {
        if (n && n[0] && Array.isArray(n[0])) {
          var r = n[0].find((function(t) {
              return "HD" === t.id
            })),
            s = n[0].find((function(t) {
              return "FT" === t.id
            })),
            o = n[0].find((function(t) {
              return "tab" === t.id
            })),
            l = r && r.height || 0,
            c = s && s.height || 0,
            u = o && o.height || 0;
          e.setData({
            HH: l,
            FH: c
          });
          var h = {
              max: (0, a.calcUnitSize)(i.max + " - " + l + "px - " + c + "px") + "px",
              min: (0, a.calcUnitSize)(i.min + " - " + l + "px - " + c + "px") + "px",
              h: i.h ? (0, a.calcUnitSize)(i.h + " - " + l + "px - " + c + "px") + "px" : null
            },
            p = e.data,
            S = p.swiper,
            d = p.activeBar,
            f = p.titleList,
            v = d || (f[0] && f[0].id || ""),
            y = "",
            g = e.data.offset || 0;
          e.data.isSkyline ? e.calcSH({
            value: h,
            tab: o,
            offset: g,
            isUpdate: t,
            siy: v
          }) : (y = "max-height: calc(" + h.max + " - " + u + "px - " + g + "rpx);min-height: calc(" + h.min + " - " + u + "px - " + g + "rpx);" + (h.h ? "height: calc(" + h.h + " - " + u + "px - " + g + "rpx);" : ""), e.setData({
            SS: y,
            tabScrollWidth: "100%",
            SIY: v
          })), e.setData({
            swiper: "maxHeight" == S ? "calc(" + h.max + " - " + u + "px - " + g + "rpx)" : S,
            SIX: v
          }), t || (e.SE = !0, e.data.isSkyline || setTimeout((function() {
            e.setData({
              SWA: !0,
              SWD: 300
            })
          }), 0), e.setOut())
        }
      }))
    },
    setSWA: function(t) {
      var e = this,
        i = t.siy,
        a = t.isUpdate;
      i ? this.setData({
        SIY: i
      }, (function() {
        a || e.setData({
          SWA: !0,
          SWD: 300
        })
      })) : a || this.setData({
        SWA: !0,
        SWD: 300
      })
    },
    calcSH: function(t) {
      var e = this,
        i = t.value,
        n = t.tab,
        r = t.offset,
        s = t.isUpdate,
        o = t.siy,
        l = this.data,
        c = l.swiper,
        u = l.titleList;
      c && u.length > 1 ? this.setSWA({
        siy: o,
        isUpdate: s
      }) : this.createSelectorQuery().select("#fd-vs-c").boundingClientRect().exec((function(t) {
        if (t && t[0]) {
          var l = n && n.height || 0,
            c = t[0].height,
            u = (0, a.calcUnitSize)(i.min + " - " + l + "px - " + r + "rpx"),
            h = (0, a.calcUnitSize)(i.max + " - " + l + "px - " + r + "rpx"),
            p = i.h ? "" + (0, a.calcUnitSize)(i.h + " - " + l + "px - " + r + "rpx") : "",
            S = "height:" + (p || (u > c ? u : c > h ? h : c)) + "px;" + (s ? "transition: height 0.3s ease-in-out;" : "");
          e.setData({
            SS: S
          }, (function() {
            return e.setSWA({
              siy: o,
              isUpdate: s
            })
          }))
        } else e.setSWA({
          siy: o,
          isUpdate: s
        })
      })), this.createSelectorQuery().select(".fd-sc-b").boundingClientRect().exec((function(t) {
        if (t && t[0]) {
          var i = t[0].width,
            a = n && n.width || 0;
          e.setData({
            tabScrollWidth: a >= i ? "100%" : i + "px"
          })
        }
      }))
    },
    setTL: function() {
      var t = this,
        e = this.data.titleList,
        i = 0;
      e.forEach((function(a, n) {
        t.createSelectorQuery().select("#y-" + a.id).boundingClientRect().exec((function(t) {
          t && t[0] && (i += t[0].height, a.height = i)
        })), t.createSelectorQuery().select("#x-" + a.id).boundingClientRect().exec((function(t) {
          t && t[0] && (a.WX = t[0].width)
        })), t.createSelectorQuery().select("#swiper").boundingClientRect().exec((function(t) {
          t && t[0] && (a.SWH = t[0].height)
        })), t.createSelectorQuery().select("#" + a.id + "-footer").boundingClientRect().exec((function(t) {
          t && t[0] && (a.FH = t[0].height, a.SWH = "calc(" + a.SWH + "px - " + t[0].height + "px)")
        })), t.createSelectorQuery().select("#w-" + a.id).boundingClientRect().exec((function(i) {
          i && i[0] && (a.WW = i[0].width, n == e.length - 1 && (t.setData({
            titleList: e
          }), t.getLS(t.data.SIX, e)))
        }))
      }))
    },
    getLS: function(t, e) {
      var i = this;
      if (t && e.length > 1) {
        var a = 0;
        e.forEach((function(n, r) {
          n.id === t && n.WW && n.WX && (n.WX += 0 == r ? -14 : r == e.length - 1 ? 14 : 0, i.setData({
            LS: Object.assign(n, {
              TSX: "translateX(" + (a + parseInt(n.WX - n.WW) / 2) + "px)"
            })
          })), a += n.WX, n.WW
        }))
      }
    },
    reCalcSvh: function() {
      this.setSH(!0)
    },
    updateScrollHeight: function() {
      var t = this,
        e = this.data.name;
      !this.data.isSkyline || "AS" !== e && "DL" !== e || setTimeout((function() {
        t.reCalcSvh()
      }), 100)
    }
  }
});