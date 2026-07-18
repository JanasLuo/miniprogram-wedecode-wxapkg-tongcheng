var t = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../../../@babel/runtime/helpers/defineProperty"),
  r = require("../../../commonLibs/utils/utils"),
  s = t(require("../../../commonLibs/model/order")),
  i = t(require("../../../commonLibs/utils/track")),
  o = new s.default;
Page({
  data: {
    tabList: [{
      label: "全部订单",
      value: 0,
      showBanner: !0,
      customEnd: !1,
      customEmpty: !1,
      showOperatonLand: !0,
      bannerPositon: "AllTop",
      showRecommendAd: !0,
      render: !1,
      showBook: !0
    }, {
      label: "待付款",
      value: 1,
      showBanner: !1,
      customEnd: !0,
      customEmpty: !0,
      showOperatonLand: !1,
      bannerPositon: "",
      showRecommendAd: !0,
      render: !1,
      showBook: !1
    }, {
      label: "待出行",
      value: 3,
      showBanner: !1,
      customEnd: !0,
      customEmpty: !0,
      showOperatonLand: !1,
      bannerPositon: "",
      showRecommendAd: !0,
      render: !1,
      showBook: !1
    }, {
      label: "待点评",
      value: 2,
      showBanner: !0,
      customEnd: !0,
      customEmpty: !0,
      showOperatonLand: !1,
      bannerPositon: "CommentTop",
      showRecommendAd: !1,
      render: !1,
      showBook: !1
    }],
    selectedTab: "",
    translateX: 0,
    cursorGap: 0,
    pageSetting: {},
    hasNotice: !1,
    cursorOpacity: 0,
    pageOverLimit: {
      1: !1,
      3: !1,
      2: !1
    }
  },
  onLoad: function(t) {
    console.log("onLoad", t);
    var e = t.status;
    ((e = Number(e)) > 3 || e < 0 || isNaN(e)) && (e = 0), this.handleTabRect(e), this.getPageSetting(), (0, i.default)("^个人中心订单曝光^Tab:".concat(this.data.tabList[e].label, "^render:").concat(this.renderer), "newMy"), (0, i.default)("^订单曝光^1^".concat(this.data.tabList[e].label), "newMy"), this.handleCacheTab(e)
  },
  onHide: function() {
    (0, i.default)("^离开个人中心订单^", "newMy")
  },
  initTabIndex: function(t) {
    var e = this;
    t = Number(t), isNaN(t) ? this.setData({
      selectedTab: 0,
      translateX: 0,
      cursorOpacity: 1
    }) : setTimeout((function() {
      e.setData({
        selectedTab: t,
        translateX: e._tabWidth.value * t
      }, (function() {
        setTimeout((function() {
          e.setData({
            cursorOpacity: 1
          })
        }), 10)
      }))
    }), 100)
  },
  handleCacheTab: function(t) {
    this.data.tabList.render || this.setData(n({}, "tabList[".concat(t, "].render"), !0))
  },
  receiveOverLimit: function(t) {
    var e = t.detail || {
        overLimit: !1,
        orderFilter: 3
      },
      a = e.overLimit,
      r = e.orderFilter;
    this.setData(n({}, "pageOverLimit[".concat(r, "]"), a)), (0, i.default)("^超额订单^底部文案已修改^".concat(r, "^overLimit:").concat(a), "newMy")
  },
  handleNoticeShow: function(t) {
    t.detail && this.setData({
      hasNotice: !0
    })
  },
  goConsult: function() {
    (0, r.goConsultFunc)(this.data.pageSetting), (0, i.default)("^订单问题咨询^", "newMy")
  },
  getPageSetting: function() {
    var t = this;
    return a(e().mark((function a() {
      var n, s, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, (0, r.getAB)("20260325_order_union_api");
          case 2:
            if (e.t0 = e.sent, "A" != e.t0) {
              e.next = 11;
              break
            }
            return n = "throttleParams", e.next = 7, o.getOrderUnionConfig({
              configTypes: [n]
            });
          case 7:
            s = e.sent, t.setData({
              pageSetting: s[n] || {}
            }), e.next = 15;
            break;
          case 11:
            return e.next = 13, o.getPageSetting();
          case 13:
            i = e.sent, t.setData({
              pageSetting: i
            });
          case 15:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  switchToAllTab: function() {
    this.onTab({
      currentTarget: {
        dataset: {
          tabIndex: 0
        }
      }
    })
  },
  onTab: function(t) {
    var e = (t.currentTarget.dataset || {}).tabIndex;
    this.setData({
      selectedTab: e
    }), (0, i.default)("^切换到Tab^".concat(this.data.tabList[e].label), "newMy")
  },
  onTabChanged: function(t) {
    var e = t.detail.current;
    t.detail && "touch" === t.detail.source && this.setData({
      selectedTab: e
    }), "skyline" !== this.renderer && this.setData({
      translateX: this._tabWidth.value * e
    }), this.handleCacheTab(e)
  },
  handleTabRect: function(t) {
    var n = this;
    return a(e().mark((function a() {
      var s, i, o, l, u, c, d;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if ("skyline" !== n.renderer) {
              e.next = 12;
              break
            }
            return s = wx.worklet.shared, i = wx.getSystemInfoSync(), o = i.windowWidth, n._tabWidth = s(0), n._translateX = s(0), n._lastTranslateX = s(0), n._scaleX = s(.7), n._windowWidth = s(o), n.cursorGap = s(0), n.addWorkletAnimate(), e.next = 5, (0, r.getBoundingRect)(".tab-item", n);
          case 5:
            return l = e.sent, e.next = 8, (0, r.getBoundingRect)(".select_cursor", n);
          case 8:
            u = e.sent, n._tabWidth.value = l.width, n.setData({
              cursorGap: (l.width - u.width) / 2
            }), n.cursorGap.value = n.data.cursorGap, e.next = 19;
            break;
          case 12:
            return e.next = 14, (0, r.getBoundingRect)(".tab-item", n);
          case 14:
            return c = e.sent, e.next = 17, (0, r.getBoundingRect)(".select_cursor", n);
          case 17:
            d = e.sent, n._tabWidth = {
              value: 0
            }, n._tabWidth.value = c.width, n.setData({
              cursorGap: (c.width - d.width) / 2
            });
          case 19:
            n.initTabIndex(t);
          case 20:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  addWorkletAnimate: function() {
    var t, e = this;
    this.applyAnimatedStyle(".select_cursor", ((t = function() {
      return {
        transform: "translateX(".concat(e._translateX.value + e.cursorGap.value, "px)")
      }
    })._closure = {
      _this4: {
        _translateX: e._translateX,
        cursorGap: e.cursorGap
      }
    }, t.asString = 'function _f(){const{_this4}=jsThis._closure;{return{transform:"translateX(".concat(_this4._translateX.value+_this4.cursorGap.value,"px)")};}}', t.__workletHash = 0xde555a2d27d, t.__location = "page/home/ordernew/sky/pages/my-order/my-order.js (1:3416)", t.__worklet = !0, t))
  },
  onTabTransition: function(t) {
    var e = t.detail.dx / this._windowWidth.value;
    this._translateX.value = this._lastTranslateX.value + e * this._tabWidth.value
  },
  _onTabTransition_worklet_factory_: function() {
    var t, e = this;
    return (t = function(t) {
      var a = t.detail.dx / e._windowWidth.value;
      e._translateX.value = e._lastTranslateX.value + a * e._tabWidth.value
    })._closure = {
      _this5: {
        _windowWidth: e._windowWidth,
        _translateX: e._translateX,
        _lastTranslateX: e._lastTranslateX,
        _tabWidth: e._tabWidth
      }
    }, t.asString = "function _f(t){const{_this5}=jsThis._closure;{var e=t.detail.dx/_this5._windowWidth.value;_this5._translateX.value=_this5._lastTranslateX.value+e*_this5._tabWidth.value;}}", t.__workletHash = 4773828867676, t.__location = "page/home/ordernew/sky/pages/my-order/my-order.js", t.__worklet = !0, t
  },
  onTabTransitionEnd: function(t) {
    this.onTabTransition(t), this._lastTranslateX.value = this._translateX.value
  },
  _onTabTransitionEnd_worklet_factory_: function() {
    var t, e = this,
      a = this._onTabTransition_worklet_factory_();
    return (t = function(t) {
      a(t), e._lastTranslateX.value = e._translateX.value
    })._closure = {
      onTabTransition: a,
      _this6: {
        _lastTranslateX: e._lastTranslateX,
        _translateX: e._translateX
      }
    }, t.asString = "function _f(t){const{onTabTransition,_this6}=jsThis._closure;{onTabTransition(t),_this6._lastTranslateX.value=_this6._translateX.value;}}", t.__workletHash = 0x97d801b60e5, t.__location = "page/home/ordernew/sky/pages/my-order/my-order.js", t.__worklet = !0, t
  }
});