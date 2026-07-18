var t = require("../../utils/proxy").$Component,
  i = wx.getSystemInfoSync();
t({
  options: {
    multipleSlots: !0
  },
  behaviors: [],
  properties: {
    config: {
      type: Object,
      observer: function(t, i) {
        this.setConfig(t)
      }
    }
  },
  data: {
    customs: {
      isExplain: !1,
      isDealIphoneX: !0,
      isUseBeforeSlot: !1,
      showBtn: !0,
      component: "",
      position: "bottom",
      top: 78,
      radius: "",
      maskBg: "",
      maskBgColor: "",
      popBgColor: "",
      mainStyle: "",
      headStyle: "",
      buttonStyle: "",
      tipStyle: "",
      title: "",
      subTitle: "",
      tips: "",
      bottomTips: "",
      bgClose: !0,
      showCloseColor: "",
      showCloseBtn: !0,
      showCloseBtn2: !1,
      closeFn: "",
      exeCloseFn: !1,
      scrollToTop: !1,
      scrollToView: !1,
      buttons: [],
      overflowVisible: !1
    },
    scrollHeight: "100%",
    hideLength: 40,
    boxStyle: "",
    maskBgStyle: "",
    tipsStyle: "",
    contentStyle: "",
    maskBgAnimate: "",
    tipsAnimate: "",
    boxAnimate: "",
    isIphoneX: i.model.indexOf("iPhone X") > -1 || i.model.indexOf("iPhone11") > -1,
    showPop: !1,
    isAnimating: !1,
    scrollTop: 0,
    isBrace: !1,
    canUseWxs: function(t, i) {
      t = t.split("."), i = i.split(".");
      for (var s = Math.max(t.length, i.length); t.length < s;) t.push("0");
      for (; i.length < s;) i.push("0");
      for (var e = 0; s > e; e++) {
        var n = parseInt(t[e]),
          o = parseInt(i[e]);
        if (n > o) return 1;
        if (o > n) return -1
      }
      return 0
    }(i.SDKVersion, "2.4.4") >= 0,
    checked: !1
  },
  created: function() {
    this.windowHeight = i.windowHeight, this.isOpen = !1, this.hasPullRefresh = !1, this.isIos = "ios" == i.platform, this.hasDoEvent = !1, this.doTransitionEnd = !1
  },
  methods: {
    setConfig: function(t) {
      var i = Object.assign(this.data.customs, t),
        s = "",
        e = "",
        n = "",
        o = "";
      if (s += i.mainStyle, i.top && (s += "top:" + 2 * i.top + "rpx;"), "" !== i.radius) {
        var a = "";
        if (0 == i.radius) a = "border-radius: 0;";
        else {
          var h = 2 * i.radius + "rpx";
          a = "border-radius:" + h + " " + h + " 0 0;"
        }
        i.isUseBeforeSlot ? n += a : s += a
      }
      i.tipStyle && (o += i.tipStyle), i.popBgColor && (s += "background-color:" + i.popBgColor + ";"), i.overflowVisible && (s += "overflow:visible;"), i.maskBgColor && (e = "background-color:" + i.maskBgColor + ";"), i.maskBg && (e = "background:" + i.maskBg + ";"), i.maskTop && (e += "top:" + 2 * i.maskTop + "rpx;"), this.setData(Object.assign({
        customs: i,
        tipsStyle: o,
        boxStyle: s,
        maskBgStyle: e,
        contentStyle: n
      }, this.setTransition()))
    },
    _myEvent: function(t) {
      var i = this;
      if (!this.hasDoEvent)
        if (this.hasDoEvent = !0, t.exefn && t.fn) {
          ("function" == typeof t.fn ? t.fn() : t.component ? this.curPage[t.component][t.fn]() : this.curPage[t.fn]()) ? this.hidePopMasker(): (this.hasDoEvent = !1, this.isFromTouchEnd && (this.isFromTouchEnd = !1, this.resetBox()))
        } else t.isAfterHide ? this.hidePopMasker((function() {
          t.fn && ("function" == typeof t.fn ? t.fn() : t.component ? i.curPage[t.component][t.fn]() : i.curPage[t.fn]())
        })) : (!t.isHide && this.hidePopMasker(), t.fn && ("function" == typeof t.fn ? t.fn(this.data.checked, (function() {
          i.hasDoEvent = !1
        })) : t.component ? this.curPage[t.component][t.fn]() : this.curPage[t.fn]()))
    },
    _transitionEnd: function() {
      this.doTransitionEnd = !0, this.isOpen ? (this.setData({
        isAnimating: !1
      }), this.showCallBack && this.showCallBack()) : (this.setData({
        showPop: !1,
        isAnimating: !1
      }), this.hideCallBack && this.hideCallBack())
    },
    noAction: function() {},
    _setCurPageInfo: function() {
      if (!this.curPage) {
        var t = getCurrentPages();
        this.curPage = t[t.length - 1], this.hasPullRefresh = !(!this.curPage || !this.curPage.onPullDownRefresh), t = null
      }
    },
    _getScrollTop: function(t) {
      try {
        wx.createSelectorQuery().selectViewport().scrollOffset().exec((function(i) {
          t && t(i[0].scrollTop)
        }))
      } catch (i) {
        t && t(0)
      }
    },
    checkScrollHeight: function() {
      var t = this;
      try {
        var i = wx.createSelectorQuery().in(this);
        i.select(".popup-mask-box").boundingClientRect(), i.select(".popup-body").boundingClientRect(), i.select(".scroll-view").boundingClientRect(), i.exec((function(i) {
          if (i && i.length) {
            var s = "";
            if (i[0]) {
              var e = Math.round(i[0].height / 4) || 40;
              e != t.data.hideLength && (s = {
                hideLength: e
              })
            }
            i[1] && i[2] && i[1].height != i[2].height && (s ? s.scrollHeight = i[1].height + "px" : s = {
              scrollHeight: i[1].height + "px"
            }), s && t.setData(s)
          }
        }))
      } catch (t) {}
    },
    _setShowData: function(t) {
      var i = this,
        s = {
          showPop: !0,
          isBrace: t,
          isAnimating: !0
        };
      this.data.customs.scrollToTop && (s.scrollTop = 0), this.setData(s, (function() {
        i.timer = setTimeout((function() {
          i.checkScrollHeight(), i.setData(i.setTransition(), (function() {
            i.checkAnimateStatus()
          })), t && wx.pageScrollTo({
            scrollTop: 1,
            duration: 0
          })
        }), 60)
      }))
    },
    showPopMasker: function(t) {
      var i = this;
      this.isOpen || this.data.isAnimating || (clearTimeout(this.timer), clearTimeout(this.checkTimer), this.showCallBack = t || "", this.isOpen = !0, this.hasDoEvent = !1, this.doTransitionEnd = !1, this._setCurPageInfo(), this.hasPullRefresh && !this.isIos ? this._getScrollTop((function(t) {
        i._setShowData(0 == t)
      })) : this._setShowData(!1), wx.setPageStyle({
        style: {
          height: "100%",
          overflow: "hidden"
        }
      }))
    },
    hidePopMasker: function(t) {
      var i = this;
      this.isOpen && !this.data.isAnimating && (clearTimeout(this.timer), clearTimeout(this.checkTimer), this.isOpen = !1, this.doTransitionEnd = !1, this.hideCallBack = t || "", this.setData(Object.assign({
        isAnimating: !0
      }, this.setTransition()), (function() {
        i.checkAnimateStatus()
      })), wx.setPageStyle({
        style: {
          overflow: "initial"
        }
      }))
    },
    setTransition: function() {
      var t = "",
        i = "",
        s = "";
      return this.isOpen ? (t = "opacity: 1;", s = "-webkit-transition:transform 200ms ease-in;transition:transform 200ms ease-in;", "center" != this.data.customs.position && (i = "-webkit-transform:translate3d(0, 0, 0);transform:translate3d(0, 0, 0);-webkit-transition:transform 200ms ease-out;transition:transform 200ms ease-out;")) : i = "center" != this.data.customs.position ? "-webkit-transition:transform 200ms ease-in;transition:transform 200ms ease-in;" : "-webkit-transition:transform 0.3s ease-out;transition:transform 0.3s ease-out;", {
        maskBgAnimate: t,
        boxAnimate: i,
        tipsAnimate: s
      }
    },
    checkAnimateStatus: function() {
      var t = this;
      this.checkTimer = setTimeout((function() {
        t.doTransitionEnd || t._transitionEnd(), t.hasDoEvent = !1
      }), 300)
    },
    _cancel: function(t) {
      this.data.isAnimating || (this.isFromTouchEnd = !(t || {}).type, this._myEvent({
        fn: this.data.customs.closeFn,
        component: this.data.customs.component,
        exefn: this.data.customs.exeCloseFn
      }))
    },
    btnClick: function(t) {
      var i = this.data.customs.buttons[1 * t.target.dataset.index] || {};
      i.component = this.data.customs.component, this._myEvent(i)
    },
    _onStart: function(t) {
      if (!this.data.isAnimating) {
        if (this.isMove) return void(this.isLock = !0);
        if (this.isLock = !1, this.endTime && Date.now() - this.endTime < 200) return void(this.isLock = !0);
        this.isLock = !1, this.endTime = "";
        var i = t.touches || t.changedTouches;
        1 == i.length && (this.deltaY = 0, this.lastDeltaY = 0, this.pointY = i[0].pageY)
      }
    },
    _onMove: function(t) {
      this.isMove = !0, this.data.isAnimating || this.isLock || (this.deltaY = (t.touches[0] || t.changedTouches[0]).pageY - this.pointY, this.deltaY < 0 && (this.deltaY = 0), this.deltaY !== this.lastDeltaY && (this.setData({
        boxAnimate: "-webkit-transform:translate3d(0, " + this.deltaY + "px, 0);transform:translate3d(0, " + this.deltaY + "px, 0);-webkit-transition:none;transition:none;"
      }), this.lastDeltaY = this.deltaY + 0))
    },
    _onEnd: function(t) {
      if (0 != this.deltaY && !this.data.isAnimating) {
        var i = t.touches || t.changedTouches;
        return i.length && 0 == i[0].identifier || (this.endTime = Date.now(), this.deltaY >= this.data.hideLength ? (!this.hideTime || this.endTime - this.hideTime >= 300) && (this.hideTime = Date.now(), this._cancel()) : this.resetBox()), void(this.isMove = !1)
      }
      this.isMove = !1
    },
    _onChecked: function() {
      this.setData({
        checked: !this.data.checked
      })
    },
    resetBox: function() {
      this.setData({
        boxAnimate: "-webkit-transform:translate3d(0, 0, 0);transform:translate3d(0, 0, 0);-webkit-transition:transform 200ms ease-out;transition:transform 200ms ease-out;"
      })
    }
  }
});