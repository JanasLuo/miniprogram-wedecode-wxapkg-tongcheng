var e, t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  a = require("../../../@babel/runtime/helpers/defineProperty"),
  n = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  o = require("../../../@babel/runtime/helpers/objectSpread2"),
  c = require("./util/cacheManager"),
  r = require("../../components/subscription/subscriptionCom"),
  s = (t(require("../../../util/regenerator-runtime")), require("../../flightcommon/util/utils"), require("./store/index.js")),
  l = t(require("./modules/pop.js")),
  u = t(require("./modules/topShare.js")),
  d = getApp(),
  h = "../../../",
  m = require(h + "util/common.js"),
  p = require(h + "util/util.js"),
  v = (require(h + "util/api.js"), require(h + "util/userInfo.js")),
  g = (require(h + "util/location.js"), "10"),
  f = "微信同程入口-首页-小程序",
  b = "/page/home/index/index",
  x = null,
  S = require("../../flightcommon/homeEvent/flightEV.js").wkev("首页", "0"),
  w = {
    0: "10",
    1: "20",
    2: "30",
    3: "40",
    24: "70",
    33: "120",
    90: "221"
  },
  y = !1,
  T = !1,
  A = !1,
  _ = wx.worklet || {},
  D = _.shared,
  I = _.Easing,
  C = _.runOnJS,
  k = (_.runOnUI, (e = function(e, t, a) {
    return e + (t - e) * a
  })._closure = {}, e.asString = "function _f(e,t,a){return e+(t-e)*a;}", e.__workletHash = 0xa79dc3f8582, e.__location = "page/home/index/com.js (1:1301)", e.__worklet = !0, e),
  O = function() {
    var e = function(e, t, a) {
      return e > a ? a : e < t ? t : e
    };
    return e._closure = {}, e.asString = "function _f(e,t,a){return e>a?a:e<t?t:e;}", e.__workletHash = 2349290937693, e.__location = "page/home/index/com.js (1:1351)", e.__worklet = !0, e
  }();
module.exports = o(o(o({
  data: o(o({}, u.default.data), {}, {
    isNew2025: !0,
    wideScreen: !1,
    pageScrollTop: 0,
    pageScrollAnimation: !1,
    logoImg: "",
    logoEquityInfo: {},
    renderer: "skyline",
    triggered: !1,
    tabList: s.commonVm.setTabList(),
    hotelTabFirst: s.commonVm.getHotelTabFirst(),
    newHome: !0,
    tabFold: !1,
    topIcons: s.commonVm.storage.topIcons,
    menuBtnObj: s.commonVm.storage.menuBtnObj,
    tripCardObj: {
      card: {},
      type: 1
    },
    hasTripCard: !1,
    is51: !1,
    LastClickDate: {},
    aboutIsShow: !1,
    showClanguage: !1,
    usecarTab: {},
    notice: {},
    twoLevelPath: "https://file.40017.cn/xcxpub/xcx/home/twolevel",
    twoLevelAB: !1,
    viewportTime: 0
  }),
  goPageTop: function(e, t) {
    var a = this;
    this.setData({
      pageScrollAnimation: !!t
    }, (function() {
      a.setData({
        pageScrollTop: e || 0
      })
    }))
  }
}, l.default.methods), u.default.methods), {}, {
  handleScrollUpdate: function(e) {
    var t = this.maxDistance.value || 1,
      a = O(e.detail.scrollTop, 0, t) / t,
      n = I.cubicBezier(.4, 0, .2, 1)(a);
    this.scrollDirection.value = e.detail.deltaY, this.searchBarWidth.value = k(this.searchBarInitPercent.value, this.searchBarPercent.value, n), this.navTitleHeight.value = k(this.navTitleHeightDefault.value, 0, n), this.navTitleTranslateY.value = k(0, -8, n), this.navTitleScale.value = k(1, .96, n), this.navTitleOpacity.value = k(1, 0, n), this.tab1Height.value = k(this.tab1HeightDefault.value, 100, n), this.tab2Height.value = k(0, 100, n), this.icon1Height.value = k(this.icon1HeightDefault.value, 82, n), this.icon2Height.value = k(0, 82, n), this.navBarOpactiy.value = k(1, 0, a), this.newsOpactiy.value = e.detail.isDrag && e.detail.scrollTop < 0 ? 1 : 0, this.searchAIWidth.value = k(128, 44, n), this.searchAIHeight.value = k(48, 44, n), this.searchAIOpactiy.value = k(1, 0, a), C(this.indexPageScroll)(e, 0 == this.navBarOpactiy.value)
  },
  _handleScrollUpdate_worklet_factory_: function() {
    var e = this;
    return function() {
      var t = function(t) {
        var a = e.maxDistance.value || 1,
          n = O(t.detail.scrollTop, 0, a) / a,
          i = I.cubicBezier(.4, 0, .2, 1)(n);
        e.scrollDirection.value = t.detail.deltaY, e.searchBarWidth.value = k(e.searchBarInitPercent.value, e.searchBarPercent.value, i), e.navTitleHeight.value = k(e.navTitleHeightDefault.value, 0, i), e.navTitleTranslateY.value = k(0, -8, i), e.navTitleScale.value = k(1, .96, i), e.navTitleOpacity.value = k(1, 0, i), e.tab1Height.value = k(e.tab1HeightDefault.value, 100, i), e.tab2Height.value = k(0, 100, i), e.icon1Height.value = k(e.icon1HeightDefault.value, 82, i), e.icon2Height.value = k(0, 82, i), e.navBarOpactiy.value = k(1, 0, n), e.newsOpactiy.value = t.detail.isDrag && t.detail.scrollTop < 0 ? 1 : 0, e.searchAIWidth.value = k(128, 44, i), e.searchAIHeight.value = k(48, 44, i), e.searchAIOpactiy.value = k(1, 0, n), C(e.indexPageScroll)(t, 0 == e.navBarOpactiy.value)
      };
      return t._closure = {
        _this2: {
          maxDistance: e.maxDistance,
          scrollDirection: e.scrollDirection,
          searchBarWidth: e.searchBarWidth,
          searchBarInitPercent: e.searchBarInitPercent,
          searchBarPercent: e.searchBarPercent,
          navTitleHeight: e.navTitleHeight,
          navTitleHeightDefault: e.navTitleHeightDefault,
          navTitleTranslateY: e.navTitleTranslateY,
          navTitleScale: e.navTitleScale,
          navTitleOpacity: e.navTitleOpacity,
          tab1Height: e.tab1Height,
          tab1HeightDefault: e.tab1HeightDefault,
          tab2Height: e.tab2Height,
          icon1Height: e.icon1Height,
          icon1HeightDefault: e.icon1HeightDefault,
          icon2Height: e.icon2Height,
          navBarOpactiy: e.navBarOpactiy,
          newsOpactiy: e.newsOpactiy,
          searchAIWidth: e.searchAIWidth,
          searchAIHeight: e.searchAIHeight,
          searchAIOpactiy: e.searchAIOpactiy,
          indexPageScroll: e.indexPageScroll
        },
        clamp: O,
        Easing: {
          cubicBezier: I.cubicBezier
        },
        lerp: k,
        runOnJS: C
      }, t.asString = "function _f(e){const{_this2,clamp,Easing,lerp,runOnJS}=jsThis._closure;{var t=_this2.maxDistance.value||1,a=clamp(e.detail.scrollTop,0,t)/t,i=Easing.cubicBezier(0.4,0.0,0.2,1.0)(a);_this2.scrollDirection.value=e.detail.deltaY,_this2.searchBarWidth.value=lerp(_this2.searchBarInitPercent.value,_this2.searchBarPercent.value,i),_this2.navTitleHeight.value=lerp(_this2.navTitleHeightDefault.value,0,i),_this2.navTitleTranslateY.value=lerp(0,-8,i),_this2.navTitleScale.value=lerp(1,0.96,i),_this2.navTitleOpacity.value=lerp(1,0,i),_this2.tab1Height.value=lerp(_this2.tab1HeightDefault.value,100,i),_this2.tab2Height.value=lerp(0,100,i),_this2.icon1Height.value=lerp(_this2.icon1HeightDefault.value,82,i),_this2.icon2Height.value=lerp(0,82,i),_this2.navBarOpactiy.value=lerp(1,0,a),_this2.newsOpactiy.value=e.detail.isDrag&&e.detail.scrollTop<0?1:0,_this2.searchAIWidth.value=lerp(128,44,i),_this2.searchAIHeight.value=lerp(48,44,i),_this2.searchAIOpactiy.value=lerp(1,0,a),runOnJS(_this2.indexPageScroll)(e,0==_this2.navBarOpactiy.value);}}", t.__workletHash = 0xb9d6096e2e2, t.__location = "page/home/index/com.js", t.__worklet = !0, t
    }()
  },
  dragend: function(e) {
    if ("skyline" == this.renderer) this.tab2Height.value > 0 && this.tab2Height.value < 100 && (this.scrollDirection.value > 0 ? this.goPageTop(this.maxDistance.value, 1) : this.goPageTop(0, 1));
    else {
      var t = e.detail.scrollTop;
      t > 0 && t < s.commonVm.tabScrollTop && (this.selfData.deltaY < 0 || this.goPageTop(0, 1))
    }
  },
  onLoad: function() {
    var e = this;
    if ("A" == s.commonVm.storage["20240722_home_cache"] && (0, c.initCacheManager)(), "skyline" == this.renderer) {
      this.icon1HeightDefault = D(this.data.isNew2025 ? 140 : 162), this.tab1HeightDefault = D(this.data.isNew2025 ? 154 : 162), this.navTitleHeightDefault = D(44), this.searchBarWidth = D(95.2), this.searchBarInitPercent = D(95.2), this.searchBarPercent = D(68), this.tab1Height = D(this.tab1HeightDefault.value), this.tab2Height = D(0), this.icon1Height = D(this.icon1HeightDefault.value), this.icon2Height = D(0), this.navTitleHeight = D(this.navTitleHeightDefault.value), this.navTitleTranslateY = D(0), this.navTitleScale = D(1), this.navTitleOpacity = D(1), this.scrollDirection = D(0), this.maxDistance = D(60), this.searchAIWidth = D(128), this.searchAIHeight = D(48);
      var t = wx.tcUtil.getSystemInfoSync().screenWidth,
        a = this.data.isNew2025 ? 10 : 23;
      this.data.menuBtnObj.left ? (this.maxDistance.value = this.data.menuBtnObj.height + a, this.searchBarPercent.value = (this.data.menuBtnObj.left - 20) / t * 100) : setTimeout((function() {
        e.data.menuBtnObj.left && (e.maxDistance.value = e.data.menuBtnObj.height + a, e.searchBarPercent.value = (e.data.menuBtnObj.left - 20) / t * 100)
      }), 100), this.navBarOpactiy = D(1), this.newsOpactiy = D(0), this.searchAIOpactiy = D(1), this.applyAnimatedStyle(".nav_b_init", function() {
        var t = function() {
          return {
            height: e.navTitleHeight.value + "px"
          }
        };
        return t._closure = {
          _this3: {
            navTitleHeight: e.navTitleHeight
          }
        }, t.asString = 'function _f(){const{_this3}=jsThis._closure;{return{height:_this3.navTitleHeight.value+"px"};}}', t.__workletHash = 7821219758043, t.__location = "page/home/index/com.js (1:4641)", t.__worklet = !0, t
      }()), this.applyAnimatedStyle(".nav_b_inner", function() {
        var t = function() {
          return {
            opacity: e.navTitleOpacity.value,
            transform: "translateY(".concat(e.navTitleTranslateY.value, "px) scale(").concat(e.navTitleScale.value, ")")
          }
        };
        return t._closure = {
          _this3: {
            navTitleOpacity: e.navTitleOpacity,
            navTitleTranslateY: e.navTitleTranslateY,
            navTitleScale: e.navTitleScale
          }
        }, t.asString = 'function _f(){const{_this3}=jsThis._closure;{return{opacity:_this3.navTitleOpacity.value,transform:"translateY(".concat(_this3.navTitleTranslateY.value,"px) scale(").concat(_this3.navTitleScale.value,")")};}}', t.__workletHash = 0xb60afb2776a, t.__location = "page/home/index/com.js (1:4743)", t.__worklet = !0, t
      }())
    }
    if (s.commonVm.getParent = function() {
        return e
      }, s.commonVm.init(), this.setState({
        topIcons: s.commonVm.storage.topIcons,
        renderer: this.renderer || "webview",
        hotel_home_v1: !!getApp().globalData.hotel_home_v1
      }), setTimeout((function() {
        e.getTabScrollTop()
      }), 100), "A" != s.commonVm.storage["20240722_home_cache"] ? v.getAbTesting(["20240722_home_cache"], (function(e) {
        var t = e["20240722_home_cache"];
        "A" == t && (s.commonVm.setStorage({
          "20240722_home_cache": t
        }), (0, c.initCacheManager)())
      })) : (0, c.initCacheManager)(), s.commonVm.ubtEvent("", "公共", "首页实验信息", {
        render: this.renderer
      }), "skyline" == this.renderer) v.reportAbTest({
      "20240903_home_skyline": "A"
    }), s.commonVm.ubtEvent("", "公共", "首页skyline实验", "A");
    else {
      var n = wx.tcUtil.getSystemInfoSync() || {},
        i = n.version,
        o = (n.system || "").toLocaleLowerCase(),
        r = o.indexOf("ios") >= 0 && wx.tcUtil.compareVersion(i, "8.0.53") > 0,
        l = o.indexOf("android") >= 0 && wx.tcUtil.compareVersion(i, "8.0.49") > 0;
      (r || l) && (v.reportAbTest({
        "20240903_home_skyline": "B"
      }), s.commonVm.ubtEvent("", "公共", "首页skyline实验", "B"))
    }
    if (1089 == d.globalData.scene) {
      var u = s._wx.getStorageSync("independent-jumpdate") || "",
        h = wx.tcDate().format();
      u && s.commonVm.ubtEvent("", "公共", "分包下拉场景", "^进入^".concat(u, "^").concat(h))
    }
    "skyline" == this.renderer && (wx.createSelectorQuery().select("#scrollview").node().exec((function(t) {
      e.scrollContext = t[0] && t[0].node
    })), m.ev("/page/home/index/index", 2e3, "skyline首页", "^展示二楼:是^实验组:无^", "SkylineSecondFloor", "曝光")), setTimeout((function() {
      e.setState({
        wideScreen: s.commonVm.isWideScreen()
      })
    }))
  },
  onResize: function(e) {
    this.setState({
      wideScreen: s.commonVm.isWideScreen(e.size)
    })
  },
  onShow: function() {
    var e = this;
    if ("skyline" == this.renderer && this.data.tabFold) var t = 0,
      a = setInterval((function() {
        5 == t++ && clearInterval(a), e.searchBarWidth.value = e.searchBarPercent.value
      }), 10)
  },
  showPrivacyAuthorization: function() {
    var e = this;
    y || (y = !0, wx.tcCommon.showPrivacyAuthorization(1).then((function(t) {
      t && t.click && (t && t.agree ? (s.commonVm.ubtEvent("", "公共", "隐私政策弹窗", "^点击^按钮:同意^首页公共触发^"), e.reLoad()) : s.commonVm.ubtEvent("", "公共", "隐私政策弹窗", "^点击^按钮:不同意^首页公共触发^"))
    })), s.commonVm.ubtEvent("", "公共", "隐私政策弹窗", "^曝光^首页公共触发^"))
  },
  reLoad: function() {
    var e = s.commonVm.urlAddSlash(wx.tcUtil.getPageRoute() || "page/home/index/index");
    e = s.commonVm.urlAddParams(e, this.options), wx.reLaunch({
      url: e
    })
  },
  getTopIcons: function() {
    var e = this,
      t = !!getApp().globalData.hotel_home_v1;
    s.commonVm.ajax4({
      alone: !0,
      data: {
        method: "opeicon",
        projectId: t ? "201" : "200",
        subprojectId: t ? "" : 10,
        scriptKeyFilter: s.commonVm.storage.markKeys,
        newHome: this.data.isNew2025 ? 1 : 0
      },
      complete: function(t) {
        var a = t.data,
          n = wx.tcUtil.get(a, "Data.opeicon", []);
        n = n.length ? n : s.commonVm.getDefTopIcons(), e.setState({
          topIcons: n
        }), s.commonVm.setStorage({
          topIcons: n
        })
      }
    })
  },
  getSearchIcons: function() {
    var e = this;
    s.commonVm.ajax4({
      alone: !0,
      data: {
        method: "opeicon",
        projectId: "100265",
        scriptKeyFilter: s.commonVm.storage.searchAIKeys || []
      },
      complete: function(t) {
        var a = t.data,
          n = wx.tcUtil.get(a, "Data.opeicon", []);
        e.setState({
          searchAIIcons: n
        })
      }
    })
  },
  getEntranceType: function() {
    var e = getApp().globalData,
      t = e.wallet,
      a = e.scene;
    return 1019 == a && 1 == t ? 1 : 1019 == a && 2 == t ? 2 : 3
  },
  isPotentialUser: function() {
    var e = !1,
      t = s._wx.getStorageSync("enter_dropdown_1089") || 0;
    return t && Date.now() - t < 6048e5 && (e = !0), e
  },
  getABTestResult: function(e) {
    return new Promise((function(t, a) {
      try {
        v.getAbTesting([e], (function(a) {
          var n = a[e] || "Z";
          t(n)
        }))
      } catch (e) {
        t("Z")
      }
    }))
  },
  getPotentialUserABValue: function() {
    var e = this;
    return i(n().mark((function t() {
      var a;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!s.commonVm.potentialUserABValue) {
              t.next = 2;
              break
            }
            return t.abrupt("return", s.commonVm.potentialUserABValue);
          case 2:
            return t.next = 4, e.getABTestResult("20260515_jihuopinpaijiaoyu");
          case 4:
            return a = t.sent, t.abrupt("return", (s.commonVm.potentialUserABValue = a, s.commonVm.potentialUserABValue));
          case 6:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  getEquityPool: function() {
    var e = this;
    return i(n().mark((function t() {
      var a, i, o, c;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (a = "https://file.40017.cn/xcxpub/xcx/home/top_logo.png", !getApp().globalData.hotel_home_v1) {
              t.next = 3;
              break
            }
            return t.abrupt("return", void e.setState({
              logoEquityInfo: {},
              logoImg: a
            }));
          case 3:
            if (i = e.getEntranceType(), o = e.isPotentialUser(), 1 != i || !o) {
              t.next = 10;
              break
            }
            return t.next = 7, e.getPotentialUserABValue();
          case 7:
            if (c = t.sent, s.commonVm.ubtEvent("微信同程入口-首页-小程序", "曝光", "同程品牌", "^实验分组:".concat(c, "^")), console.log("getEquityPool", "potentialUser AB value", c), "A" != c) {
              t.next = 10;
              break
            }
            return t.abrupt("return", void e.setState({
              logoEquityInfo: {},
              logoImg: a
            }));
          case 10:
            s.commonVm.getConfigData().then((function(t) {
              var n = (null == t ? void 0 : t.logoEquityInfoV2) || {};
              n.OperLogo && n.OperTitle ? (e.setState({
                logoEquityInfo: n,
                logoImg: n.OperLogo
              }), setTimeout((function() {
                e.requireAsync("/page/activetemplate/util/commonUtils.js")
              }), 2e3), s.commonVm.ubtEvent("首页半浮层", "曝光", "入口", "^曝光^标题[".concat(n.OperTitle, "]^实验号[]^实验组[]^"))) : e.setState({
                logoImg: a
              })
            }));
          case 11:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  getFirstTabName: function(e) {
    var t = (e || this.data).active,
      a = this.data.tabList;
    return ((void 0 === a ? [] : a).filter((function(e) {
      return e && e.index == t
    }))[0] || {}).eventName || ""
  },
  getTabScrollTop: function() {
    var e = this,
      t = wx.createSelectorQuery();
    t.select("#home_index_tab >>> #index_tab").boundingClientRect(), t.select(".fold_temp").boundingClientRect(), t.exec((function(t) {
      var a = wx.tcUtil.get(t, "[0].bottom"),
        n = wx.tcUtil.get(t, "[1].bottom"),
        i = e.data.isNew2025 ? a - n - e.data.menuBtnObj.bottom : a - n - e.data.menuBtnObj.bottom + 13;
      console.log(t, "fold_temp", i), i > 50 && (s.commonVm.tabScrollTop = i, s.commonVm.fold_temp_h = n)
    }))
  },
  getMenuBtnObj: function() {
    var e = null;
    try {
      (e = wx.getMenuButtonBoundingClientRect()) && e.top && e.left && e.height && (this.setState({
        menuBtnObj: e
      }), s.commonVm.setStorage({
        menuBtnObj: e
      }))
    } catch (e) {}
    if (!e) {
      var t = this.data.menuBtnObj ? "1" : "0";
      s.commonVm.ubtEvent("微信同程入口-小程序", "首页错误上报埋点", "getMenuBtnObj", t)
    }
  },
  operationJump: function(e) {
    var t = this,
      a = this.data,
      o = a.active,
      c = a.hotelActive;
    getApp().syncIgnoreDo(this, i(n().mark((function a() {
      var i, l, u, h, p, v, g, x, w, y, T, A, _, D, I, C, k, O, N, E, V, U, P, B, j, H, R, L, F, K, M, q, W, J, z, X, Y, G, Z, Q, $, ee, te, ae, ne, ie, oe, ce, re, se, le, ue, de, he, me, pe, ve;
      return n().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (i = ["火车票", "机票", "汽车票", "酒店"][t.data.active], "24" == t.data.active && (i = "旅游"), "33" == t.data.active && (i = "用车"), l = e.currentTarget.dataset.jumpinfo || e.detail.jumpinfo || {}, u = e.currentTarget.dataset.optype, h = 1 * (e.currentTarget.dataset.index || 0) + 1, p = s._wx.getStorageSync("home-redDots") || "", v = t.getProjectName(), g = t, !l.NeedReceive || t.data.isMileageReceived) {
              a.next = 7;
              break
            }
            return a.abrupt("return", (t.setState({
              isCountdownPaused: !0
            }), t.getMileagePoints(l)));
          case 7:
            if (l && l.SubscriptShow && -1 == p.indexOf(l.SubCacheKey) && (p += l.SubCacheKey + ",", wx.setStorage({
                key: "home-redDots",
                data: p,
                success: function() {
                  var e = {
                      active: g.data.active,
                      trainActive: this.data.trainActive,
                      trainMulActive: this.data.trainMulActive,
                      flightActive: g.data.flightActive,
                      busActive: g.data.busActive,
                      hotelActive: g.data.hotelActive,
                      sceneryActive: g.data.sceneryActive,
                      _usecarActive: g.data._usecarActive
                    },
                    t = e;
                  t.code = 2 == t.active && 2 == t.busActive ? 50 : {
                    0: 10,
                    1: 20,
                    2: 30
                  } [t.active], 0 == t.active && (t.code = {
                    0: 10,
                    1: 100266
                  } [t.trainActive] || 10, 2 != t.trainActive && 10 != t.trainActive || (t.code = [160, 170, 120, 220, 221][t.trainMulActive])), 33 == t.active && (t.code = [160, 170, 120, 220, 221][t._usecarActive]), g.hasGetOpeicon[t.code] = !1, g.getOpeicon(e), g.getHotelIcon("", 1), g.getPubicon()
                }
              })), !l.isPop) {
              a.next = 14;
              break
            }
            if (t.setState({
                showModalStatus: !1
              }), t.popClickEvent(l), s.commonVm.screenJump({
                projectId: l.projectId,
                projectName: l.projectName
              }), !(x = t.getScreenaSubObj(l)).account || !x.tmplIds.length) {
              a.next = 12;
              break
            }
            return a.abrupt("return", void t.screenSubscription(l, x));
          case 12:
            a.next = 15;
            break;
          case 14:
            if ("operate" === u) 1 == g.data.active && S("项目运营位", "0_6", "项目运营位点击", "0_6_1", "^顺序:".concat(h, "^名称:").concat(l.EnName, "^openid:^顺序=用户点击banner的顺位.a=").concat(h)), 3 != g.data.active ? (w = 1 == o ? "tab选中:".concat(s.flightVm.getTabName(), "^") : "", y = "", 0 == g.data.active && 0 == t.data.trainActive && (T = t.data.train12306Status, (null == l ? void 0 : l.Id) == (null == T ? void 0 : T.iconId) && null != T && T.iconRedirectUrl && (l.RedirectUrl = T.iconRedirectUrl), y = "ab:".concat((null == T ? void 0 : T.abVersion) || "Z", "^")), m.ev("page/home/index/index", "2000", "项目运营位", "^点击^顺序:".concat(h, "^名称:").concat(l.EnName, "^实验号:").concat(l.ABTestKey, "^实验结果:").concat(l.ABVersion, "^项目:").concat(v, "^").concat(w).concat(y), f, i)) : (A = t.data, _ = A.hcity, D = A.ihcity, I = A.zhcity, C = A.hotelActive, k = 1 == C ? "北京" : ([_, D, I][C] || {}).name, O = {
              1: "国际酒店",
              2: "钟点房",
              3: "民宿"
            } [C] || "酒店", m.ev("page/home/index/index", "2000", "项目运营位", "^顺序:".concat(h, "^名称:").concat(l.EnName, "^实验号:").concat(l.ABTestKey, "^实验结果:").concat(l.ABVersion, "^城市:").concat(k, "^项目:").concat(v, "^tab选中:").concat(v, "^"), f, O), t.xlog.send("home_tab_hotel_bagongge"), 3 == C && t.xlog.send("home_tab_hotel_bagongge", {
              type: 1 == C ? "g_diy" : 3 == C ? "tujia_diy" : "diy",
              index: h,
              name: l.OperTitle,
              aname: l.EnName
            }), 0 != C && 2 != C && 3 != C || s.hotelVm.ubtEvent({
              label: "宫格-".concat(l.OperTitle),
              value: {
                id: l.Id,
                name: l.OperTitle,
                index: h
              },
              leadlabel: "宫格",
              rid: h,
              rname: l.OperTitle,
              ch: "hotel_gongge_".concat(l.OperTitle)
            })), 3 == (N = t.data.active) && 1 == t.data.hotelActive && (N = 6), 33 == N && (N = [160, 170, 120, 220][t.data._usecarActive]), l.SubCacheKey && (E = s._wx.getStorageSync("ScriptKeyFilter") || [], (V = E[N] || []).push(l.SubCacheKey), E[N] = V, s._wx.setStorageSync("ScriptKeyFilter", E)), l.SubKeyPriority && ((U = s._wx.getStorageSync("SubKeyPriority") || {})[N] = l.SubKeyPriority, s._wx.setStorageSync("SubKeyPriority", U)), t.data.LastClickDate[N] && 0 != l.Subscript && ((P = s._wx.getStorageSync("LastClickDate") || {})[N] = t.data.LastClickDate[N], s._wx.setStorageSync("LastClickDate", P));
            else if ("puboperate" === u) t.getEventTracker()("公共运营位", "点击^顺序:".concat(h, "^名称:").concat(l.EnName, "^项目:").concat(v, "^").concat(h <= 6 ? "一屏" : "二屏")), B = {
              tabName: t.getFirstTabName(),
              enName: l.EnName,
              id: l.Id,
              BusinessLine: l.BusinessLine,
              page: h <= 6 ? 1 : 2,
              index: h
            }, 24 == t.data.active && (B.newVersion = t.data.newTravelVer ? "1" : "0"), s.commonVm.ubtEvent("", "点击", "底部公共运营位", B), S("公共运营位", "0_7", "公共运营位点击", "0_7_1", "^顺序:".concat(h, "^名称:").concat(l.EnName, "^")), 3 == t.data.active && t.xlog.send("home_tab_hotel_more");
            else {
              if (l.isHotel && (t.xlog.send("home_tab_hotel_banner"), m.ev("page/home/index/index", "2000", "tcwx", l.EnName, "AD", "2"), s.hotelVm.ubtEvent({
                  category: "国内酒店-首页",
                  label: "banner",
                  value: {
                    pos: h
                  },
                  rid: l.EnName,
                  rname: l.Title,
                  ch: "hotel_banner"
                })), s.commonVm.ubtEvent("", t.getFirstTabName(), "广告位", "^点击^顺序:".concat(h, "^名称:").concat(l.EnName, "^项目:").concat(v, "^sceneId:").concat(l.SceneId, "^advertiserId:").concat(l.WeiXinAdvertId, "^advertisementName:").concat(l.Title, "^")), l._isTrain) try {
                j = wx.homeUtil.trainVm.storage, H = j.trainActive, R = j.trainTab, L = R.find((function(e) {
                  return e._index == H
                })), F = "^点击^tab:".concat(L ? L.tabName : "火车票", "^位置:").concat(h, "^活动名称:").concat(l.EnName, "^"), s.commonVm.ubtEvent("", "火车票", "广告位", F)
              } catch (e) {}
              l._ad && (1 == l.BannerType || 3 == l.BannerType || 6 == l.BannerType) && m.ev(b, "2000", "tcwx", l.EnName || "", "AD", 2)
            }
          case 15:
            if ("number" != typeof(K = l._tab)) {
              a.next = 20;
              break
            }
            return wx.setStorage({
              data: K,
              key: "home-lasttab"
            }), K, M = "", a.abrupt("return", (1 == K ? (M = 1, t.setState({
              flightActive: 0
            })) : 5 == K ? (M = 1, t.setState({
              flightActive: 1
            })) : 3 == K ? (M = 3, t.setState({
              hotelActive: 0
            })) : 6 == K && (M = 3, t.setState({
              hotelActive: 1
            })), void t.setActive("", M + "")));
          case 20:
            if (3 != g.data.active || "附近酒店" != l.OperTitle && "附近的钟点房" != l.OperTitle && "附近钟点房" != l.OperTitle) {
              a.next = 25;
              break
            }
            return getApp().unlockSyncDo(), q = [12, 22, 32, 42][t.data.hotelActive], t.hotelNearLoction("", q, l.OperTitle), 1 == g.data.hotelActive ? m.ev("page/home/index/index", "2000", "项目运营位", "^顺序:".concat(h, "^名称:").concat(l.EnName, "^实验号:").concat(l.ABTestKey, "^实验结果:").concat(l.ABVersion, "^城市:北京^"), f, "国际酒店") : (W = [g.data.hcity, g.data.ihcity, g.data.zhcity][g.data.hotelActive] || "", m.ev("page/home/index/index", "2000", "项目运营位", "^顺序:".concat(h, "^名称:").concat(l.EnName, "^实验号:").concat(l.ABTestKey, "^实验结果:").concat(l.ABVersion, "^城市:").concat(W.name, "^"), f, "酒店")), a.abrupt("return", !1);
          case 25:
            if (1 != l.MessageSubStatus) {
              a.next = 31;
              break
            }
            if (J = wx.getStorageSync("SubscriptionExpirationTime") || {}, a.t0 = !J[l.EnName] || J[l.EnName] && J[l.EnName] < Date.now(), !a.t0) {
              a.next = 31;
              break
            }
            return a.next = 31, new Promise((function(e, t) {
              (0, r.Subscription)(l.MessageSubTemplate, l.MessageSubAccount, "一次性").then((function(t) {
                e()
              })).catch((function(t) {
                t && 20004 === t.errCode && m.showToast("无法订阅此消息，可以点击右上角“...”-设置-订阅消息中打开授权", "none", 2e3), e()
              })), J[l.EnName] = 1 * (new wx.tcDate).add(l.MessageSubDays, "d"), wx.setStorage({
                key: "SubscriptionExpirationTime",
                data: J
              })
            }));
          case 31:
            if (l.RedirectUrl)
              if (l.RedirectUrl = s.commonVm.locParamReplace(l.RedirectUrl), 3 == o && (l.RedirectUrl = s.hotelVm.urlReplace(l.RedirectUrl)), l.MiniAppId) s.commonVm.navigateTo({
                embeddedApp: l.SplitScreen,
                appId: l.MiniAppId,
                url: l.RedirectUrl,
                success: function() {
                  "operate" === u && g.successJump(e), "banner" === u && g.jumpAppSucc(e)
                },
                fail: function() {
                  "operate" === u && g.cancelJump(e), "banner" === u && g.jumpAppFail(e)
                }
              });
              else if (s.commonVm.isH5(l.RedirectUrl)) l.isHotel && l.isIcon && (2 == c || t.isNewMinsuTab()) ? (z = s.hotelVm.getZWebview(l.RedirectUrl), s.commonVm.navigateTo({
              url: z
            })) : l.isHotel ? (d.elTimeStart(), l.RedirectUrl += -1 != l.RedirectUrl.indexOf("?") ? "&from=tc" : "?from=tc", X = encodeURIComponent(l.RedirectUrl), l.isIcon ? wx.elong_api.navigateTo({
              url: "/page/hotel/pages/webview/webview-0?url=" + X + "&ticket=" + t.ticket + "&needTicket=0"
            }) : wx.elong_api.navigateTo({
              url: "/page/hotel/pages/webview/webview-0?ch=wxbanner&url=" + X + "&ticket=" + t.ticket + "&needTicket=0"
            })) : s.commonVm.navigateTo(l.RedirectUrl);
            else {
              if (G = t.data, Z = G.flightActive, Q = G.sDTimeFull, $ = G.IsDTimeFull, ee = G.RsDTimeFull, te = G.RbackTimeFull, ae = G.goCity, ne = G.IgoCity, ie = G.RgoCity, oe = G.backCity, ce = G.IbackCity, re = G.RbackCity, 0 == Z) Y = t.buildODParams(ae, oe, Q);
              else if (1 == Z) Y = t.buildODParams(ne, ce, $);
              else if (4 == Z) Y = t.buildODParams(ie, re, ee, te);
              else if (3 == Z) try {
                se = s.mFlightVm.getThis(), le = se.data.trackList[0], ue = le.start, de = le.end, he = le.date, Y = t.buildODParams(ue, de, he.value)
              } catch (e) {
                console.log(e)
              } - 1 != (me = l.RedirectUrl.replace(/(.*?src=)(.*)(&navBg.*)/, (function(e, t, a, n) {
                return "".concat(t).concat(encodeURIComponent(decodeURIComponent(a) + Y)).concat(n)
              }))).indexOf("/page/home/index/index") || -1 != me.indexOf("/page/home/shadow/index") ? ((pe = me.split("?")[1]) && (d.globalData.homeOptions = wx.tcUtil.QueryToJson(pe)), "24" == t.data.active || "33" == t.data.active ? (ve = (getApp().globalData.homeOptions || {}).tab, t.setActive && t.setActive({
                detail: {
                  index: ve
                }
              })) : t.backHomeDeal && t.backHomeDeal()) : -1 != me.indexOf("/page/home/mall/mall") || -1 != me.indexOf("/page/home/order/order") || -1 != me.indexOf("/page/home/myinfonew/myinfonew") ? wx.switchTab({
                url: me
              }) : t.navigateToDeal(me)
            }
          case 32:
          case "end":
            return a.stop()
        }
      }), a)
    }))))
  },
  navigateToDeal: function(e) {
    /^\/page\/hotel\//gi.test(e) ? wx.elong_api.navigateTo({
      url: e
    }) : wx.navigateTo({
      url: e
    })
  },
  cancelJumpNavigator: function(e) {
    var t = e;
    0 != t.CancelJumpType && (1 == t.CancelJumpType && wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(t.CancelRedirectUrl)
    }), 2 == t.CancelJumpType && (t.CancelRedirectUrl.indexOf("/page/home/index/index") < 0 && t.CancelRedirectUrl.indexOf("/page/home/mall/mall") < 0 && t.CancelRedirectUrl.indexOf("/page/home/order/order") < 0 && t.CancelRedirectUrl.indexOf("/page/home/myinfonew/myinfonew") < 0 ? wx.navigateTo({
      url: t.CancelRedirectUrl
    }) : wx.switchTab({
      url: t.CancelRedirectUrl
    })))
  },
  successJump: function(e) {
    var t = e.currentTarget.dataset.jumpinfo,
      a = 1 * (e.currentTarget.dataset.index || 0) + 1;
    t.index = a, this.jumpAppEvent(t, "允许", "opeicon")
  },
  cancelJump: function(e) {
    var t = e.currentTarget.dataset.jumpinfo,
      a = 1 * (e.currentTarget.dataset.index || 0) + 1;
    t.index = a, this.jumpAppEvent(t, "取消", "opeicon"), 0 != t.CancelJumpType && (1 == t.CancelJumpType && wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(t.CancelRedirectUrl)
    }), 2 == t.CancelJumpType && (t.CancelRedirectUrl.indexOf("/page/home/index/index") < 0 && t.CancelRedirectUrl.indexOf("/page/home/mall/mall") < 0 && t.CancelRedirectUrl.indexOf("/page/home/order/order") < 0 && t.CancelRedirectUrl.indexOf("/page/home/myinfonew/myinfonew") < 0 ? wx.navigateTo({
      url: t.CancelRedirectUrl
    }) : wx.switchTab({
      url: t.CancelRedirectUrl
    })))
  },
  getMileagePoints: function(e) {
    var t = this,
      a = e.ReceiveKey,
      n = e.ReceiveUrl,
      i = (e.ScreenCode, wx.tcUtil.getUser().unionId || ""),
      o = wx.tcUtil.getUser().openId,
      c = wx.tcUtil.getUser().encryOpenId;
    p.requestData({
      url: n,
      method: "POST",
      header: {
        sectoken: d.globalData.TCsectoken || ""
      },
      data: {
        openId: o,
        unionId: i,
        encryopenid: c,
        ReceiveKey: a
      },
      success: function(e) {
        switch (+e.data.Data.sendMileage) {
          case 1:
            return t.setState({
              "PopAdvert.ScreenCode": t.data.PopAdvert.ScreenCode.replace(/(<img class="btn".*src=")([^"]*)(")/, "$1https://file.40017.cn/touchweixinqq/wxapp/img/prophet/btn2.png$3"),
              isMileageReceived: !0
            }), wx.showToast({
              title: "领取成功",
              mask: !0,
              icon: "none"
            });
          case 2:
            return wx.showToast({
              title: "活动领取次数超限",
              mask: !0,
              icon: "none"
            }), t.setState({
              showModalStatus: !1
            });
          case 3:
            return wx.showToast({
              title: "弹屏已超时",
              mask: !0,
              icon: "none"
            }), t.setState({
              showModalStatus: !1
            })
        }
      },
      fail: function() {
        wx.showToast({
          title: "网络错误",
          mask: !0,
          icon: "none"
        })
      }
    })
  },
  buildNewODParams: function(e, t, a, n) {
    var i = "",
      o = 4 == this.data.flightActive;
    return i = "origType=".concat(e.nameType ? e.nameType : 0 == e.type ? 1 : 0, "&origCode=").concat(e.PortCode || e.CityCode, "&origName=").concat(e.PortName || e.CityName, "&date=").concat(a, "&destType=").concat(t.nameType ? t.nameType : 0 == t.type ? 1 : 0, "&destCode=").concat(t.PortCode || t.CityCode, "&destName=").concat(t.PortName || t.CityName), o && (i += "&backDate=".concat(n)), i
  },
  buildODParams: function(e, t, a, n) {
    var i = "",
      o = encodeURIComponent,
      c = 4 == this.data.flightActive,
      r = 0 == e.type || 1 == e.type,
      s = 0 == t.type || 1 == t.type;
    if (r && s) {
      var l = e.PortCode || e.CityCode,
        u = e.PortName || e.CityName,
        d = t.PortCode || t.CityCode,
        h = t.PortName || t.CityName;
      i = "?dc=".concat(o(l), "&dcn=").concat(o(u), "&dt=").concat(o(a), "&ac=").concat(o(d), "&acn=").concat(o(h))
    } else i = "?dt=".concat(o(a));
    return c && (i += "&at=".concat(o(n))), i
  },
  jumpAppSucc: function(e) {
    var t = e.currentTarget.dataset.jumpinfo || e.detail.jumpinfo || {},
      a = 1 * (e.currentTarget.dataset.index || 0) + 1;
    t.index = a, this.jumpAppEvent(t, "允许")
  },
  jumpAppEvent: function(e, t) {
    var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
      n = this.data,
      i = n.active,
      o = (n.flightActive, n.hotelActive, n.busActive, ["火车票", "机票", "汽车票", "酒店"][i]),
      c = this.getProjectName();
    24 == i && (o = "旅游"), 33 == i && (o = "用车"), m.ev("page/home/index/index", "2000", "opeicon" == a ? "项目运营位" : "广告位", "^顺序:".concat(e.index, "^名称:").concat(e.EnName, "^实验号:").concat(e.ABTestKey, "^实验结果:").concat(e.ABVersion, "^项目:").concat(c, "^跳转弹框:").concat(t), f, o)
  },
  jumpAppFail: function(e) {
    var t = e.currentTarget.dataset.jumpinfo || e.detail.jumpinfo || {},
      a = 1 * (e.currentTarget.dataset.index || 0) + 1;
    t.index = a, this.jumpAppEvent(t, "取消")
  },
  imgErr: function(e) {
    this.tipClose(), m.ev(b, "2000", "公告banner监控", JSON.stringify(this.data.notice[this.data.active] || {}))
  },
  serviceAbnormalTips: function() {
    var e = this,
      t = d.globalData.serviceAbnormal;
    t.event = function() {
      var a = e.data.notice[e.data.active];
      !t.requestFail || a && a.Title ? !t.requestFail && a && "serviceError" == a.EnName && (delete e.data.notice[e.data.active], e.setState({
        notice: e.data.notice
      })) : (e.data.notice[e.data.active] = {
        AppearType: 1,
        Title: "小程序暂时无法正常访问，请您确认手机网络是否正常，或稍后重试~",
        EnName: "serviceError"
      }, e.setState({
        notice: e.data.notice
      }))
    }
  },
  getNotice: function(e, t) {
    var a = this,
      n = this.getProjectName(e),
      i = this,
      o = e || this.data,
      c = o.active,
      r = (o.hotelActive, o._usecarActive),
      l = this.data.isCareMode,
      u = wx.tcUtil.getUser().unionId,
      h = w[c],
      v = c;
    3 != c && (33 == c && r && 4 == r && (h = w[{
      4: 90
    } [r]]), s.commonVm.ajax4({
      alone: !0,
      data: {
        method: "notice",
        projectId: h,
        os: d.globalData.comSystemInfo.system,
        isCareMode: l
      },
      success: function(e) {
        if (200 == e.statusCode) {
          var t = !1;
          Object.keys(i.data.notice).forEach((function(e) {
            var a = i.data.notice[e];
            a && "serviceError" == a.EnName && (t = !0, i.data.notice[e] = "")
          })), t && i.setState({
            notice: i.data.notice
          })
        }
        var o = p.getJSON(e.data, "Data.notice");
        if (i.selfData.hasGetNotice[v] = 1, !o) return i.data.notice[v] = "", void i.setState({
          notice: i.data.notice
        });
        var r = s._wx.getStorageSync("tipsStorage") || "";
        if (o && o.EnName && r.indexOf(o.EnName) >= 0) i.data.notice[v] = "";
        else {
          if (3 == o.AppearType && !o.NoticeHtml || 2 == o.AppearType && !o.ImageUrl || (1 == o.AppearType || 0 == o.AppearType) && !o.Title) return i.data.notice[v] = "", void i.setState({
            notice: i.data.notice
          });
          i.data.notice[v] = o
        }
        if (i.setState({
            notice: i.data.notice
          }), l || a.checkIsSignTaskNotice(o), 1 == c) {
          var d = "flightnotice_image_new" == o.EnName ? "新客" : "flightnotice_image_old" == o.EnName ? "老客" : "公告";
          m.ev(b, "2000", "公告栏老客运营位", "^操作:显示：".concat(d, "^").concat(o.NoticeCode || "", "^").concat(o.NoticeName || ""), f, "机票")
        } else if (3 == c) m.ev(b, "2000", "通知", "^类型:".concat(o.HotelTipType, "^显示^unionid:").concat(u, "^"), f, "酒店");
        else {
          var h, g = 0 == c ? "实验版本:".concat(o.AbVer || "", "^推荐来源:").concat(o.Source || 0, "^签到分流:").concat((null === (h = a.data.trainNoticeSignTask) || void 0 === h ? void 0 : h.ab) || "Z", "^") : "";
          m.ev(b, "2000", "通知", "^类型:".concat(o.EnName, "^显示^项目:").concat(n, "^广告标识:").concat(o.NoticeCode || "", "^").concat(g), f, "公共")
        }
        if (l) {
          var x = 1 == c ? "机票" : "火车票";
          s.commonVm.ubtEvent("微信同程入口-首页-老年版", x, "通知", "\t^曝光^类型:".concat(o.EnName, "^"))
        }
      },
      fail: function() {
        s.hotelVm.noticeCityId = ""
      },
      complete: function() {
        a.stopRefresh()
      }
    }))
  },
  tipClick: function(e) {
    var t = e.currentTarget.dataset.val,
      a = this.data,
      n = a.active;
    a.hotelActive;
    if (1 == n && "flightnotice_image_new" == t.EnName) {
      var i = s._wx.getStorageSync("flight_gift_banner") || "";
      if (i) {
        var o = JSON.parse(i);
        t.RedirectUrl = "".concat(t.RedirectUrl, "?storageGiftNo=").concat(o.goodsSerialNo || "")
      }
    }
    var c = this.data.trainNoticeSignTask;
    this.data.isCareMode || 0 != n || !c || "A" != c.ab && "B" != c.ab || c.key != t.NoticeCode ? 1 == t.ClickEvent ? s.commonVm.navigateTo(t.RedirectUrl) : 2 == t.ClickEvent && wx.showModal({
      title: "温馨提示",
      content: t.Title,
      showCancel: !1
    }) : this.handleToggleTrainSignTask();
    try {
      var r = this.getProjectName();
      if (1 == n) {
        var l = "flightnotice_image_new" == t.EnName ? "新客" : "flightnotice_image_old" == t.EnName ? "老客" : "公告";
        m.ev(b, "2000", "公告栏老客运营位", "^操作:点击：".concat(l, "^").concat(t.NoticeCode || "", "^").concat(t.NoticeName || ""), f, "机票")
      } else if (2 == n) {
        var u = 2 == t.AppearType ? "图片公告" : "文字公告";
        this.getEventTracker()("通知", "项目:".concat(r, "^类型:").concat(u, "^操作:点击"))
      } else if (3 == n) m.ev(b, "2000", "通知", "^类型:".concat(t.HotelTipType, "^点击^unionid:^项目:").concat(r, "^"), f, "酒店");
      else {
        var d, h = 0 == n ? "实验版本:".concat(t.AbVer || "", "^推荐来源:").concat(t.Source || 0, "^签到分流:").concat((null === (d = this.data.trainNoticeSignTask) || void 0 === d ? void 0 : d.ab) || "Z", "^") : "";
        m.ev(b, "2000", "通知", "^类型:".concat(t.EnName, "^点击^项目:").concat(r, "^广告标识:").concat(t.NoticeCode || "", "^").concat(h), f, "公共")
      }
      var p = e.currentTarget.dataset.oldv,
        v = e.currentTarget.dataset.active;
      p && m.ev(b, "2000", "通知", "^点击^类型:".concat(t.EnName, "^"), "微信同程入口-首页-老年版", 1 == v ? "机票" : "火车票")
    } catch (e) {}
  },
  tipClose: function() {
    var e = this.data,
      t = e.notice,
      a = e.active,
      n = e.hotelActive,
      i = e.isCareMode,
      o = 3 == a ? "3-".concat(n) : a,
      c = t[o];
    if (c) {
      var r = s._wx.getStorageSync("tipsStorage") || "",
        l = this.getProjectName();
      if (c && c.EnName) {
        var u = c.EnName;
        s._wx.setStorageSync("tipsStorage", r + u)
      }
      if (1 == a) {
        var d = "flightnotice_image_new" == c.EnName ? "新客" : "flightnotice_image_old" == c.EnName ? "老客" : "公告";
        m.ev(b, "2000", "通知", "^类型:".concat(d, "^关闭^项目:").concat(l, "^"), f, "机票")
      } else if (2 == a) {
        var h = 2 == c.AppearType ? "图片公告" : "文字公告";
        this.getEventTracker()("通知", "项目:".concat(l, "^类型:").concat(h, "^操作:关闭"))
      } else if (3 == a) m.ev("/page/home/index/index", "2000", "通知", "^类型:".concat(c.HotelTipType, "^关闭^unionid:^项目:").concat(l, "^"), f, "酒店");
      else {
        var p = 0 == a ? "实验版本:".concat(c.AbVer || "", "^推荐来源:").concat(c.Source || 0, "^") : "";
        m.ev(b, "2000", "通知", "^类型:".concat(c.EnName, "^关闭^项目:").concat(l, "^广告标识:").concat(c.NoticeCode || "", "^").concat(p), f, "公共")
      }
      if (t[o] = "", this.setState({
          notice: t
        }), i) {
        var v = 1 == a ? "机票" : "火车票";
        s.commonVm.ubtEvent("微信同程入口-首页-老年版", v, "通知", "\t^关闭^类型:".concat(c.EnName, "^"))
      }
    }
  },
  checkIsSignTaskNotice: function(e) {
    var t = this;
    s.commonVm.ajax4({
      url: "https://wx.17u.cn/homemarketapi/home/feconfig",
      apis: [{
        method: "feconfig",
        data: {
          ckey: "FedConfigHomeData"
        }
      }],
      success: function(a) {
        var n = wx.tcUtil.get(a, "data.Data.feconfig.checkInNotice", {});
        if (n.trainNoticeCode && e.NoticeCode == n.trainNoticeCode) {
          var i = "20260311_huocheXqiandao";
          v.getAbTesting([i], (function(e) {
            var a = e[i];
            t.data.trainNoticeSignTask = {
              ab: a,
              key: n.trainNoticeCode
            }
          }))
        }
      }
    })
  },
  tapappearpop: function(e) {
    this.closeAppearPop()
  },
  onloadappearimg: function(e) {
    var t = this.data.appearpop;
    t.imgwidth = e.detail.width, t.imgheight = e.detail.height, this.setState({
      appearpop: t
    })
  },
  getfloat: function() {
    var e = this,
      t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    this.tripCardEvent.listen(i(n().mark((function a() {
      return n().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (a.t0 = getApp().globalData.homeTripCardData.show && 2 == e.data.tripCardObj.type, a.t0) {
              a.next = 12;
              break
            }
            return a.next = 4, e.getStoreCoupons();
          case 4:
            if (a.t1 = e.data.storeAdvertData && e.data.storeAdvertData.isShow || e.data.couponsData && e.data.couponsData.isShow || "close" == t.type, a.t1) {
              a.next = 9;
              break
            }
            return a.next = 8, e.checkViewports();
          case 8:
            a.t1 = a.sent;
          case 9:
            if (a.t2 = a.t1, a.t2) {
              a.next = 12;
              break
            }
            e.getFloatAjax();
          case 12:
          case "end":
            return a.stop()
        }
      }), a)
    }))))
  },
  getStoreAdvert: function() {
    var e = this;
    return new Promise(function() {
      var t = i(n().mark((function t(a, o) {
        var c, r, s;
        return n().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (0 == e.data.active) {
                t.next = 2;
                break
              }
              return t.abrupt("return", void a());
            case 2:
              if (wx.getStorageSync("storeadvert-date") != wx.tcDate().format()) {
                t.next = 4;
                break
              }
              return t.abrupt("return", void a());
            case 4:
              c = e.getLocInfo(), r = c.lat, s = c.lng, m.ev("/page/home/index/index", 2e3, "访问记录", "^".concat(s && r ? "有" : "无", "经纬度场景^"), "商品广告2", "曝光"), v.getUnionid((function(e, t, o, c) {
                var r;
                p.requestData({
                  method: "GET",
                  url: "https://wx.17u.cn/platformflowpool/ad/recommendation/train/tab",
                  data: {
                    bizTypes: [7, 2, 15, 1]
                  },
                  header: {
                    "TC-USER-TOKEN": c || "",
                    "TC-PLATFORM-CODE": "WX_MP",
                    "TC-OS-TYPE": "1"
                  },
                  timeout: 2e3,
                  success: (r = i(n().mark((function e(t) {
                    var i, o, c, r, s, l, u;
                    return n().wrap((function(e) {
                      for (;;) switch (e.prev = e.next) {
                        case 0:
                          if (i = t.data, o = wx.tcUtil.get(i, "data.moduleData", ""), c = wx.tcUtil.get(i, "data.eagleEyeRecommendData", ""), r = wx.tcUtil.get(i, "data.resBizType", ""), s = wx.tcUtil.get(i, "data.abResult", ""), l = wx.tcUtil.get(i, "code", ""), m.ev("/page/home/index/index", 2e3, "接口调用", "^接口调用^结果:".concat(80007 == l ? "无轨迹" : "有轨迹", "^"), "商品广告2", "曝光"), m.ev("/page/home/index/index", 2e3, "实验分流1", "^实验号:20251021_shangpinguanggao1^实验组:".concat(o || c ? "A" : 80005 == l ? "B" : 80006 == l ? "Z" : "", "^"), "商品广告2", "曝光"), o || c) {
                            e.next = 4;
                            break
                          }
                          return e.abrupt("return", void a());
                        case 4:
                          u = 0 != s ? "有项目重叠轨迹" : "无项目重叠轨迹", m.ev("/page/home/index/index", 2e3, "接口调用2", "^接口调用^结果:".concat(u, "^"), "商品广告2", "曝光"), m.ev("/page/home/index/index", 2e3, "卡片", "项目:".concat(["", "火车票", "酒店"][r] || "", "^轨迹接口来源:").concat(o ? "组件" : c ? "鹰眼" : "", "^").concat(u, "^"), "商品广告2", "曝光"), wx.setStorageSync("storeadvert-date", wx.tcDate().format()), a({
                            moduleData: o,
                            eagleEyeRecommendData: c,
                            resBizType: r,
                            abResult: s
                          });
                        case 6:
                        case "end":
                          return e.stop()
                      }
                    }), e)
                  }))), function(e) {
                    return r.apply(this, arguments)
                  }),
                  fail: function() {
                    m.ev("/page/home/index/index", 2e3, "接口调用", "^接口调用^结果:异常^", "商品广告2", "曝光"), a()
                  },
                  complete: function() {}
                })
              }));
            case 6:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e, a) {
        return t.apply(this, arguments)
      }
    }())
  },
  getStoreCoupons: function() {
    var e = this;
    return new Promise(function() {
      var t = i(n().mark((function t(a, o) {
        var c, r, s, l, u, h, g, b, x;
        return n().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              try {
                c = wx.tcUtil.getSystemInfoSync().SDKVersion || "", r = wx.tcUtil.compareVersion(c, "3.9.2") > 0, e.couponSDKVersion = r ? "基础库版本号:3.9.3及以上^" : "基础库版本号:3.9.3以下^"
              } catch (e) {}
              if (!getApp().globalData.storeCouponsReceive) {
                t.next = 3;
                break
              }
              return t.abrupt("return", (e.setState({
                couponsData: {
                  isShow: !1
                }
              }), void a()));
            case 3:
              if (s = d.globalData.scene, !(["1045", "1046", "1084", "1067", "1095", "1068", "1189", "1215", "1201", "1274", "1232", "1230", "1238", "1200", "1228", "1295", "1167", "1065", "1181", "1194", "1179", "1286", "1069", "1037"].indexOf(s + "") < 0)) {
                t.next = 6;
                break
              }
              return t.abrupt("return", (e.setState({
                couponsData: {
                  isShow: !1
                }
              }), void a()));
            case 6:
              if (!(e.data.storeAdvertData && e.data.storeAdvertData.isShow || e.data.couponsData && e.data.couponsData.isShow)) {
                t.next = 8;
                break
              }
              return t.abrupt("return", void a());
            case 8:
              return t.next = 10, e.getStoreAdvert();
            case 10:
              if (!(l = t.sent)) {
                t.next = 14;
                break
              }
              return u = l.moduleData, h = l.eagleEyeRecommendData, g = l.resBizType, b = l.abResult, t.abrupt("return", (e.setState({
                storeAdvertData: {
                  isShow: !0,
                  moduleData: u,
                  eagleEyeRecommendData: h,
                  resBizType: g,
                  abResult: b
                }
              }), void a()));
            case 14:
              if ("24" != e.data.active) {
                t.next = 16;
                break
              }
              return t.abrupt("return", void a());
            case 16:
              x = "";
              try {
                "1" != (x = wx.getExptInfoSync && wx.getExptInfoSync(["expt_1755242399"]).expt_1755242399 || "") && (e.abText2 = wx.getExptInfoSync && wx.getExptInfoSync(["expt_1758526250"]).expt_1758526250 || "", m.ev("/page/home/index/index", 2e3, "鲲鹏券组件", "^实验组:".concat(e.abText2, "^").concat(e.couponSDKVersion), f, "曝光")), m.ev("/page/home/index/index", 2e3, "微信商家券小程序插件", "^实验组:".concat(x, "^").concat(e.couponSDKVersion), f, "曝光")
              } catch (e) {}
              "1" != x && "A" != e.abText2 || wx.getStorageSync("storecoupons-date") == wx.tcDate().format() ? a() : v.getUnionid((function(t, o, c, r) {
                var s;
                p.requestData({
                  method: "POST",
                  url: "https://wx.17u.cn/platformpubapi/wxCoupon/getList",
                  data: {
                    openId: o,
                    unionId: t,
                    activityId: "7d57b94f086741389983766460e60552"
                  },
                  header: {
                    sectoken: r || ""
                  },
                  timeout: 2e3,
                  success: (s = i(n().mark((function t(i) {
                    var o, c, r, s, l;
                    return n().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          return o = i.data, c = wx.tcUtil.get(o, "content.coupons", []), r = wx.tcUtil.get(o, "content.config", {}), c = c.slice(0, 3), s = wx.tcUtil.get(o, "content.received", !1), t.next = 6, e.getStoreCouponsConfig();
                        case 6:
                          if (l = t.sent, !s && 0 != c.length && l) {
                            t.next = 9;
                            break
                          }
                          return t.abrupt("return", (e.setState({
                            couponsData: {
                              isShow: !1
                            }
                          }), m.ev("/page/home/index/index", 2e3, "A" == e.abText2 ? "鲲鹏券组件" : "微信商家券小程序插件", "^浮层不展示^".concat(e.couponSDKVersion), f, "曝光"), void a()));
                        case 9:
                          e.setState({
                            couponsData: {
                              isShow: !0,
                              list: c,
                              activityConfig: r,
                              config: l
                            }
                          }), wx.setStorageSync("storecoupons-date", wx.tcDate().format()), m.ev("/page/home/index/index", 2e3, "A" == e.abText2 ? "鲲鹏券组件" : "微信商家券小程序插件", "^浮层展示^".concat(e.couponSDKVersion, "一级项目tabId:").concat(e.data.active, "^二级项目tab:").concat(e.getProjectName() || "无", "^"), f, "曝光"), a();
                        case 10:
                        case "end":
                          return t.stop()
                      }
                    }), t)
                  }))), function(e) {
                    return s.apply(this, arguments)
                  }),
                  fail: function() {
                    m.ev("/page/home/index/index", 2e3, "A" == e.abText2 ? "鲲鹏券组件" : "微信商家券小程序插件", "^浮层不展示^".concat(e.couponSDKVersion), f, "曝光"), a()
                  },
                  complete: function() {}
                })
              }));
            case 19:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e, a) {
        return t.apply(this, arguments)
      }
    }())
  },
  getStoreCouponsConfig: function() {
    return new Promise((function(e, t) {
      v.getUnionid((function(t, a, n, i) {
        p.requestData({
          method: "POST",
          url: "https://wx.17u.cn/platformpubapi/wxCoupon/getJsConfig",
          data: {
            openId: a,
            unionId: t,
            activityId: "7d57b94f086741389983766460e60552"
          },
          header: {
            sectoken: i || ""
          },
          timeout: 2e3,
          success: function(t) {
            var a = t.data,
              n = wx.tcUtil.get(a, "content", {});
            n.sign && n.send_coupon_params && n.send_coupon_params.length > 0 ? e(n) : e()
          },
          fail: function() {
            e()
          },
          complete: function() {}
        })
      }))
    }))
  },
  storeCouponsClose: function(e) {
    var t = this.data.couponsData || {};
    t.isShow = !1, this.setState({
      couponsData: t
    }), e && m.ev("/page/home/index/index", 2e3, "A" == this.abText2 ? "鲲鹏券组件" : "微信商家券小程序插件", "^浮层点击^动作:关闭^".concat(this.couponSDKVersion), f, "点击")
  },
  storeAdvertClose: function(e) {
    var t = this.data.storeAdvertData || {};
    t.isShow = !1, this.setState({
      storeAdvertData: t
    });
    var a = t.moduleData,
      n = t.eagleEyeRecommendData,
      i = t.resBizType,
      o = 0 != t.abResult ? "有项目重叠轨迹" : "无项目重叠轨迹";
    e && m.ev("/page/home/index/index", 2e3, "卡片", "项目:".concat(["", "火车票", "酒店"][i] || "", "^轨迹接口来源:").concat(a ? "组件" : n ? "鹰眼" : "", "^").concat(o, "^"), "商品广告2", "关闭")
  },
  checkViewports: function() {
    var e = this;
    return i(n().mark((function t() {
      var a, i, o, c, r, l;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (0 == e.data.active && 0 == e.data.viewportTime) {
              t.next = 2;
              break
            }
            return t.abrupt("return", !1);
          case 2:
            return t.next = 4, s.commonVm.waitViewportFloatReady();
          case 4:
            if ((a = s.commonVm.getViewportFloatCandidates()).length) {
              t.next = 7;
              break
            }
            return t.abrupt("return", !1);
          case 7:
            i = [], o = 0;
          case 9:
            if (!(o < a.length)) {
              t.next = 19;
              break
            }
            return c = a[o], t.next = 13, e.isSelectorInViewport(c.selector);
          case 13:
            if (!t.sent) {
              t.next = 15;
              break
            }
            return t.abrupt("return", !1);
          case 15:
            i.push(c);
          case 16:
            o++, t.next = 9;
            break;
          case 19:
            return r = i[0], t.next = 22, s.trainVm.getABfromKey("20260604_huocheXerpingyindao");
          case 22:
            return l = t.sent, t.abrupt("return", !("A" != l || !r.message || (e.data.viewportTime = 1, e.setState({
              trainViewportAB: l,
              trainViewportMsg: r.message,
              hideTrainViewport: !1
            }, (function() {
              setTimeout((function() {
                e.setState({
                  hideTrainViewport: !0
                })
              }), 6e3);
              var t = e.data.trainRecommend,
                a = e.data.trainRecommendAB,
                n = [];
              "A" == a && t.hotelurl && n.push("酒店"), "A" == a && t.carurl && n.push("打车"), "A" != a && t.hotelurlB && n.push("酒店"), "A" != a && t.carurlB && n.push("打车"), m.ev("/page/home/index/index", 2e3, "火车票下滑引导", "^待出行项目:".concat(t._productName, "^曝光:").concat(n.join("、"), "^AB版本:20260416_daichuxingjiaocha_").concat(a, ",20260604_huocheXerpingyindao_").concat(l, "^"), f, "曝光")
            })), !r.message)));
          case 24:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  isSelectorInViewport: function(e) {
    return new Promise((function(t) {
      setTimeout((function() {
        wx.nextTick((function() {
          var a = wx.createSelectorQuery();
          a.select(e).boundingClientRect(), a.exec((function(e) {
            var a = e && e[0],
              n = wx.tcUtil.getSystemInfoSync().windowHeight - 150;
            t(!!(a && a.height > 0 && a.bottom > 0 && a.top < n))
          }))
        }))
      }), 0)
    }))
  },
  comCallBack: function(e) {
    var t = d.globalData.scene;
    ["1045", "1046", "1084", "1067", "1095", "1068", "1189", "1215", "1201", "1274", "1232", "1230", "1238", "1200", "1228", "1295", "1167", "1065", "1181", "1194", "1179", "1286", "1069", "1037"].indexOf(t + "") >= 0 && (0 != e && this.storeAdvertClose(), this.storeCouponsClose())
  },
  getFloatAjax: function() {
    if (!(d.globalData.comSystemInfo.screenHeight < 668)) {
      var e = this,
        t = s._wx.getStorageSync("SerialFilter") || [],
        a = this.getLocInfo(),
        n = a.cityId,
        i = a.provinceID,
        o = w[e.data.active],
        c = s.commonVm.getTabEventName(),
        r = getApp().globalData.hotelSessionToken || "",
        l = wx.tcUtil.getUser(),
        u = l.unionId,
        h = l.memberId,
        v = d.globalData.hotelOf || "100000";
      g = w[e.data.active], p.unionidHttps({
        canDowngrade: !0,
        pagePath: "page/home/index/index",
        notMust: !0,
        url: "https://wx.17u.cn/homemarketapi/home/float",
        method: "POST",
        timeout: 6e3,
        header: {
          elCookie: "SessionToken=".concat(r, "; AUTH_UNIONID=").concat(u, "; outerFrom=").concat(v, "; ").concat(wx.elong_api.getAllCookie() || "")
        },
        data: {
          projectId: o,
          refId: e.data.wxrefid,
          currentCardNo: wx.tcUtil.getUser().elCardNo,
          memberId: h,
          serialFilter: [].concat(t),
          version: "v1.6",
          cityId: n,
          permanentCityId: n,
          provinceID: i
        },
        success: function(a) {
          var n = e.data.floatData;
          if (a.data && a.data.Data && a.data.Data.Float && 1 == a.data.Data.FloatType) {
            var i = a.data.Data,
              o = i.Float.ShowType,
              r = (i.Float || {}).EnName || "",
              l = r ? s._wx.getStorageSync(r) : "";
            i.storOpen = "hasShow" != l, i.open = !0, 1 == o && r && -1 == t.indexOf(r) && (t.push(r), wx.setStorage({
              data: t,
              key: "SerialFilter"
            })), 1 == o && r && i.storOpen && wx.setStorage({
              key: r,
              data: "hasShow"
            }), n[g] = i
          } else n[g] = {};
          e.setState({
            floatData: n
          });
          try {
            var u = a.data.Data.Float || {};
            i.storOpen && m.ev(b, "2000", "个性化运营位", "^名称:".concat(u.Title, "^类型：显示^浮层类型:").concat({
              1: "配置浮层",
              2: "订单浮层",
              3: "推荐浮层",
              4: "酒店任务浮层"
            } [a.data.Data.FloatType + ""], "^人群名:").concat(u.CrowdName, "^场景:").concat(u.SceneId, "^缩写:").concat(u.EnName, "^浮层id:").concat(u.Id, "^"), f, c)
          } catch (e) {}
        }
      })
    }
  },
  floatclose: function() {
    var e = this,
      t = e.data.code,
      a = e.data.active,
      n = e.data.floatData,
      i = wx.tcUtil.get(n, "[".concat(t[a], ".Float"));
    if (i) {
      var o = i.ShowType,
        c = i.EnName,
        r = i.Title;
      n[t[a]].open = !1, 3 != o && 4 != o || wx.setStorage({
        key: c,
        data: "hasShow"
      }), e.setState({
        floatData: n
      }), m.ev(b, "2000", "个性化运营位", "^名称:".concat(r, "^类型：关闭^浮层类型:").concat({
        1: "配置浮层",
        2: "订单浮层",
        3: "推荐浮层",
        4: "酒店任务浮层"
      } [n[t[a]].FloatType + ""], "^人群名:").concat(i.CrowdName, "^场景:").concat(i.SceneId, "^缩写:").concat(c, "^浮层id:").concat(i.Id, "^"), f, s.commonVm.getTabEventName())
    }
  },
  goFloat: function() {
    var e = this,
      t = e.data.code,
      a = e.data.active,
      n = e.data.floatData,
      i = wx.tcUtil.get(n, "[".concat(t[a], ".Float"));
    if (i) {
      var o = i.JumpType,
        c = i.RedirectUrl,
        r = i.MiniAppId,
        l = i.Title,
        u = i.ShowType,
        d = i.EnName;
      switch (n[t[a]].open = !1, e.setState({
          floatData: n
        }), o) {
        case 1:
          wx.navigateTo({
            url: "/page/home/webview/webview?src=" + encodeURIComponent(c)
          });
          break;
        case 2:
          c.indexOf("/page/home/index/index") < 0 && c.indexOf("/page/home/mall/mall") < 0 && c.indexOf("/page/home/order/order") < 0 && c.indexOf("/page/home/myinfonew/myinfonew") < 0 ? this.navigateToDeal(c) : wx.switchTab({
            url: c
          });
          break;
        case 3:
          wx.navigateToMiniProgram({
            appId: r
          });
          break;
        case 4:
          this.setState({
            appearpop: {
              img: i.RedirectUrl,
              isshow: !0
            }
          }), this.closeAppearPop(!0)
      }
      4 == u && d && wx.setStorage({
        key: d,
        data: "hasShow"
      }), m.ev(b, "2000", "个性化运营位", "^名称:".concat(l, "^类型：点击^浮层类型:").concat({
        1: "配置浮层",
        2: "订单浮层",
        3: "推荐浮层",
        4: "酒店任务浮层"
      } [n[t[a]].FloatType + ""], "^人群名:").concat(i.CrowdName, "^场景:").concat(i.SceneId, "^缩写:").concat(d, "^浮层id:").concat(i.Id, "^"), f, s.commonVm.getTabEventName())
    }
  },
  closeAppearPop: function(e) {
    var t = this;
    e ? setTimeout((function() {
      t.setState({
        appearpop: null
      })
    }), 6e3) : this.setState({
      appearpop: null
    })
  },
  tripCardEvent: new p.Event,
  tripPolling: function(e) {
    var t = this;
    x && clearTimeout(x);
    var a = "";
    try {
      var n = getCurrentPages();
      a = n[n.length - 1].route || ""
    } catch (e) {}
    x = setTimeout((function() {
      t.apphide || 2 != e.type || !e.card || "YONGCHE" != e.card.type || "page/home/index/index" != a && "page/home/shadow/index" != a || t.getTripCard(!0)
    }), 5e3)
  },
  getTripCard: function(e) {
    var t = this,
      a = wx.tcUtil.getUser(),
      o = a.openId,
      c = a.unionId,
      r = a.encryOpenId,
      s = this.data,
      l = s.tripCardObj,
      u = s.hasTripCard,
      h = s.PopAdvertLoading,
      m = s.showModalStatus,
      v = {};
    wx.getStorage({
      key: "home_index_trip_card_info",
      complete: function(e) {
        var a = e.data;
        if ((v = (void 0 === a ? {} : a) || {}).num = parseInt(v.num, 10) || 0, !c || !d.globalData.homeTripCardData.show) return t.tripCardEvent.trigger();
        setTimeout((function() {
          g()
        }), 10)
      }
    });
    var g = function() {
        var a = i(n().mark((function a() {
          return n().wrap((function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                if (!(v.num >= 3)) {
                  a.next = 4;
                  break
                }
                a.t0 = t.tripCardEvent.trigger(), a.next = 21;
                break;
              case 4:
                if (2 != l.type || !l.card || "YONGCHE" != l.card.type) {
                  a.next = 19;
                  break
                }
                if (h && !m) {
                  a.next = 9;
                  break
                }
                t.tripPolling(l), a.next = 15;
                break;
              case 9:
                if (a.t2 = !u && e, a.t2) {
                  a.next = 15;
                  break
                }
                return a.next = 13, t.getCarOrder();
              case 13:
                l = a.sent, t.setState({
                  hasTripCard: 2 === l.type,
                  tripCardObj: l
                });
              case 15:
                t.stopRefresh(), a.t1 = void t.tripCardEvent.trigger(), a.next = 20;
                break;
              case 19:
                a.t1 = void f();
              case 20:
                a.t0 = a.t1;
              case 21:
                return a.abrupt("return", a.t0);
              case 22:
              case "end":
                return a.stop()
            }
          }), a)
        })));
        return function() {
          return a.apply(this, arguments)
        }
      }(),
      f = function() {
        l = {
          card: {},
          type: 3
        }, p.requestData({
          method: "POST",
          url: "https://wx.17u.cn/homemarketapi/order/triporder",
          data: {
            openId: o,
            unionId: c,
            encryOpenId: r,
            version: d.appVersion
          },
          header: {
            sectoken: d.globalData.TCsectoken || ""
          },
          timeout: 3e3,
          success: function(e) {
            var t, a = e.data;
            (a = (a || {}).Data) && a.type && a.icon && ("HOTEL" != a.type && "MINSU" != a.type || !(null !== (t = a.bottomTexts) && void 0 !== t && t.length) || a.bottomTexts.forEach((function(e, t) {
              a.bottomTexts[t] = '<div style="display:flex;">'.concat(e, "</div>")
            })), l = {
              card: a,
              type: 2
            })
          },
          fail: function() {},
          complete: function() {
            t.stopRefresh(), l.card && "YONGCHE" == l.card.type && (t.orderNo = l.card.orderSerialNo, t.tripPolling(l)), t.setState({
              hasTripCard: 2 === l.type,
              tripCardObj: l
            }), t.tripCardEvent.trigger()
          }
        })
      }
  },
  orderNo: "",
  getCarOrder: function() {
    var e = this,
      t = wx.tcUtil.getUser(),
      a = t.openId,
      n = t.unionId,
      i = t.encryOpenId;
    return new Promise((function(t, o) {
      var c = {
        card: {},
        type: 3
      };
      p.requestData({
        method: "POST",
        url: "https://wx.17u.cn/homemarketapi/order/tripUseCarOrder",
        data: {
          orderNo: e.orderNo,
          openId: a,
          unionId: n,
          encryopenid: i,
          version: d.appVersion
        },
        header: {
          sectoken: d.globalData.TCsectoken || ""
        },
        timeout: 2e3,
        success: function(e) {
          var a = e.data;
          (a = (a || {}).Data) && a.type && (c = {
            card: a,
            type: 2
          }), t(c)
        },
        fail: function() {
          o()
        },
        complete: function() {
          e.tripPolling(c)
        }
      })
    }))
  },
  hideTripCard: function() {
    this.setState({
      hasTripCard: !1
    })
  },
  adLoadSucc: function(e) {
    var t = e.currentTarget.dataset,
      a = {
        train: "trainTopAdvertList",
        air: "airTopAdvertList",
        bus: "busTopAdvertList",
        hotel: "hotelTopAdvertList",
        travel: "travelTopAdvertList",
        usecar: "carTopAdvertList"
      } [t.project],
      n = this.data[a][t.index].WeiXinAdvertId;
    if (this.WXadinfo[n]) {
      var i = Date.now() - this.WXadinfo[n].time;
      m.ev("page/home/index/index", 2e3, "流量主广告", "^流量主广告:成功^加载时间:".concat(i, "^").concat(n, "^").concat(this.WXadinfo[n].isRefresh || !1, "^"), f, {
        0: "火车票",
        1: "机票",
        2: "汽车票",
        3: "酒店",
        24: "旅游"
      } [this.data.active]), this.WXadinfo[n] = ""
    }
  },
  adLoadError: function(e) {
    var t;
    console.log(e);
    var n = e.currentTarget.dataset,
      i = {
        train: "train",
        air: "air",
        bus: "bus",
        hotel: "hotel",
        travel: "travel",
        usecar: "car"
      },
      o = i[n.project] + "TopAdvertList",
      c = i[n.project] + "Bannercurrent",
      r = this.data[o];
    r[n.index].hide = !0, this.setState((a(t = {}, o, r), a(t, c, n.index - 1 || 0), t));
    var s = {
        0: "火车票",
        1: "机票",
        2: "汽车票",
        3: "酒店",
        24: "旅游",
        33: "用车"
      },
      l = r[n.index].WeiXinAdvertId;
    if (this.WXadinfo[l])
      if ("close" == e.type) m.ev("page/home/index/index", 2e3, "流量主广告", "^流量主广告:关闭^".concat(l, "^").concat(this.WXadinfo[l].isRefresh || !1, "^"), f, s[this.data.active]), this.WXadinfo[l] = "";
      else {
        var u = Date.now() - this.WXadinfo[l].time;
        m.ev("page/home/index/index", 2e3, "流量主广告", "^流量主广告:失败^加载时间:".concat(u, "^").concat(l, "^").concat(this.WXadinfo[l].isRefresh || !1, "^"), f, s[this.data.active]), this.WXadinfo[l] = ""
      }
  },
  getTopadvert: function(e, t) {
    if (!this.isPureHotelTab(e)) {
      var a = e || this.data,
        n = a.active,
        i = (a.hotelActive, a.trainActive),
        o = a._usecarActive;
      g = w[n], 0 == n && (g = {
        0: "10",
        1: "12"
      } [i] || "10"), 33 == n && 4 == o && (g = {
        4: "221"
      } [o] || "120"), 3 != n && (!t && this.selfData.hasGetAdvert[g] || this.getBannerAjaxA(n, g, "", t))
    }
  },
  WXadinfo: {},
  getBannerAjaxA: function(e, t, n, i, o) {
    var c = this,
      r = {
        projectId: t
      };
    if ("70" != t || o && o.name) {
      if (o && o.name) {
        var l = o.id || "",
          u = o.name;
        Object.assign(r, {
          selectCity: 1,
          cityId: l,
          cityName: u,
          provinceId: "",
          provinceName: ""
        })
      }
      s.commonVm.ajax4({
        alone: !0,
        apis: [{
          method: "banner",
          data: r
        }],
        timeout: 6e3,
        success: function(e) {
          var n = e.data,
            o = wx.tcUtil.get(n, "Data.banner", []);
          o.forEach((function(e, a) {
            3 == e.BannerType && e.RecommendParam && (e.showGexingAdv = !0, e.startCity = e.RecommendParam.StartCityName || "", e.endCity = e.RecommendParam.EndCityName || ""), e._ad = 1, (1 == e.BannerType || 3 == e.BannerType || 6 == e.BannerType) && m.ev(b, "2000", "tcwx", e.EnName || "", "AD", 1), 5 == e.BannerType && (c.WXadinfo[e.WeiXinAdvertId] = {}, c.WXadinfo[e.WeiXinAdvertId].time = Date.now(), c.WXadinfo[e.WeiXinAdvertId].isRefresh = i), "10" != t && "12" != t || (e._isTrain = !0)
          }));
          var r = {
            10: "trainTopAdvertList",
            12: "metroTopAdvertList",
            20: "airTopAdvertList",
            30: "busTopAdvertList",
            40: "hotelTopAdvertList",
            70: "travelTopAdvertList",
            120: "carTopAdvertList",
            60: "ihotelTopAdvertList",
            142: "mhotelTopAdvertList",
            221: "zcarTopAdvertList"
          } [t] || "";
          if (r && c.setState(a({}, r, o)), c.selfData.hasGetAdvert[t] = 1, o.length && (c.getEventTracker()("广告位", "广告位显示"), "10" == t || "12" == t)) {
            var l = {
                active: 0,
                trainActive: {
                  10: 0,
                  12: 1
                } [t]
              },
              u = c.getProjectName(l);
            s.commonVm.ubtEvent("", "火车票", "广告位", "^显示^tab:".concat(u, "^"))
          }
        },
        fail: function() {},
        complete: function() {
          c.stopRefresh()
        }
      })
    }
  },
  handleBanner: function() {
    var e = wx.tcUtil.batchGetStorageSync(["closebannerNum", "home-banner-close"]),
      t = e[0] || "",
      a = e[1] || "";
    1 == t && a && (this.setState({
      closeTopAdv: !1
    }), s._wx.setStorageSync("home-banner-close", !1)), 2 == t && a && this.setState({
      closeTopAdv: !0
    })
  },
  onshowBanner: function() {
    s._wx.getStorageSync("home-banner-close") ? this.setState({
      closeTopAdv: !0
    }) : this.setState({
      closeTopAdv: !1
    })
  },
  closeBanner: function() {
    this.setState({
      closeTopAdv: !0
    }), s._wx.setStorageSync("home-banner-close", !0), s._wx.getStorageSync("closebannerNum") ? wx.showModal({
      title: "关闭将错过一大波优惠信息哦~",
      content: "可在“我的”-“设置”中重新开启",
      confirmText: "我知道了",
      showCancel: !1,
      success: function(e) {
        if (e.confirm) try {
          wx.setStorage({
            key: "home-banner-close",
            data: "1"
          })
        } catch (e) {}
        s._wx.setStorageSync("closebannerNum", 2)
      }
    }) : s._wx.setStorageSync("closebannerNum", 1), this.getEventTracker(0)("关闭广告弹窗", "项目:".concat(this.getProjectName())), S("广告位", "0_2", "广告位关闭", "0_2_2", "关闭")
  },
  swiperChange: function(e) {
    var t = e.detail.current,
      a = this.data.airTopAdvertList[t] || {};
    "touch" == e.detail.source && S("广告位", "0_2", "广告位切换", "0_2_1", "^顺序:".concat(t, "^名称:").concat(a.EnName))
  },
  hasGetOpeicon: {},
  getOpeicon: function(e) {
    var t = this,
      o = e.active;
    if (e.code = 2 == e.active && 2 == e.busActive ? 30 : {
        1: 20,
        2: 30,
        33: 120
      } [e.active], e.key = {
        30: "busOperationList",
        50: "sceneryOperationList",
        120: "carOperationList",
        20: "airOperationList"
      } [e.code], 0 == e.active && (e.code = {
        0: 10,
        1: 100266
      } [e.trainActive] || 10, e.key = {
        10: "trainOperationList",
        100266: "metroOperationList"
      } [e.code], (2 == e.trainActive || 10 == e.trainActive) && e.hasOwnProperty("opeId") && e.hasOwnProperty("curJsTabIndex") && (e.code = e.opeId, e.key = "carOperationList[".concat(e.curJsTabIndex, "]"))), 1 == e.active && (e.code = {
        0: 20,
        1: 100021,
        2: 23,
        3: 100024,
        4: 100022
      } [e.flightActive] || 20, e.key = "airOperationList[".concat(e.flightActive, "]"), e.showTabsCar && null != e._fusecarActive && (e.code = e.opeId, e.key = "carOperationList[".concat(e.curJsTabIndex, "]"))), 33 == e.active && (e.code = o = [160, 170, 120, 220, 221][e._usecarActive], e.key += "[".concat(e._usecarActive, "]")), 3 != e.active && e.code && e.key && (!this.hasGetOpeicon[e.code] || 30 == e.code)) {
      if (this.hasGetOpeicon[e.code] && 30 == e.code) {
        var c;
        if (2 == e.active && this.data[e.key] && this.data[e.key].length > 0) return;
        if (2 != e.active && null !== (c = this.data.carOperationList) && void 0 !== c && c[6]) return
      }
      this.hasGetOpeicon[e.code] = !0, this.data.newHome && (e.code = {
        10: 11,
        30: 31,
        20: 21
      } [e.code] || e.code);
      var r, l = (e || this.data).active,
        u = wx.tcUtil.batchGetStorageSync(["ScriptKeyFilter", "SubKeyPriority", "LastClickDate", "home-redDots"]) || [],
        d = u[0] || [],
        h = u[1] || {},
        p = u[2] || {};
      s.commonVm.ajax4({
        apis: [{
          method: "opeicon",
          data: {
            projectId: e.code,
            extData: 0 == l ? wx.homeUtil.trainVm.getExtData() : "",
            scriptKeyFilter: d[o] || [],
            subKeyPriority: h[o] || "",
            lastClickDate: p[o] || "",
            newHome: this.data.isNew2025 ? 1 : 0
          }
        }],
        alone: !0,
        success: (r = i(n().mark((function i(c) {
          var r, d, h, p, v, g, x, S, w, y;
          return n().wrap((function(n) {
            for (;;) switch (n.prev = n.next) {
              case 0:
                if (r = c.data, d = r, h = (r = (r || {}).Data || {}).opeicon || [], d.ServerTime && ((p = t.data.LastClickDate || {})[o] = d.ServerTime, t.data.LastClickDate = p), v = u[3] || "", h.forEach((function(e, t) {
                    if ((e.SubscriptShow && v.indexOf(e.SubCacheKey) >= 0 || 0 == e.SubscriptShow) && (h[t].Subscript = 0), 0 != h[t].Subscript) {
                      var a = ["火车票", "机票", "汽车票", "酒店"][l];
                      "24" == l && (a = "旅游"), "33" == l && (a = "用车"), m.ev(b, "2000", "项目运营位", "^红点^显示^顺序:".concat(1 * t + 1, "^名称:").concat(h[t].SubCacheKey, "^"), f, a)
                    }
                  })), h.length > 5 && (h.length = 5), t.setState(a({}, e.key, h)), g = [], h.forEach((function(e, t) {
                    g.push("顺序:".concat(t + 1, "-名称:").concat(e.EnName))
                  })), x = "", 1 == e.active ? x = "tab选中:".concat(s.flightVm.getTabName(e.flightActive), "^") : 0 == e.active && (S = wx.homeUtil.trainVm.storage.trainTab, w = S.find((function(t) {
                    return t._index == e.trainActive
                  })), x = "tab选中:".concat(w ? w.tabName : "火车票", "^")), y = "", n.t0 = "trainOperationList" == (null == e ? void 0 : e.key), !n.t0) {
                  n.next = 15;
                  break
                }
                return n.next = 14, t.get12306LoginStatus();
              case 14:
                y = "ab:".concat(t.data.train12306Status.abVersion || "Z", "^");
              case 15:
                g.length && s.commonVm.ubtEvent(f, t.getFirstTabName({
                  active: l
                }), "项目运营位", "^曝光^".concat(g.join("^"), "^").concat(x).concat(y));
              case 16:
              case "end":
                return n.stop()
            }
          }), i)
        }))), function(e) {
          return r.apply(this, arguments)
        }),
        fail: function() {
          t.hasGetOpeicon[e.code] = !1
        },
        complete: function() {
          t.stopRefresh()
        }
      })
    }
  },
  get12306LoginStatus: function() {
    var e = this;
    return new Promise((function(t) {
      v.getUnionid((function() {
        s.commonVm.ajax4({
          url: "https://wx.17u.cn/homemarketapi/aggregator/index",
          header: {
            sectoken: d.globalData.TCsectoken || ""
          },
          apis: [{
            method: "train_12306statusv2"
          }],
          success: function(t) {
            var a = t.data,
              n = wx.tcUtil.get(a, "Data.train_12306statusv2", {});
            if (null != n && n.iconId) {
              if (n.iconRedirectUrl) try {
                n.iconRedirectUrl = decodeURIComponent(n.iconRedirectUrl)
              } catch (a) {}
              e.setState({
                train12306Status: n
              })
            } else e.setState({
              train12306Status: {}
            })
          },
          fail: function() {
            e.setState({
              train12306Status: {}
            })
          },
          complete: function() {
            t()
          }
        })
      }))
    }))
  },
  getHotelIcon: function(e, t) {
    var a = this,
      n = e || this.data,
      i = n.active,
      o = n.hotelActive,
      c = this.data,
      r = [c.hcity, c.ihcity, c.zhcity, c.mhcity][o] || {},
      l = this;
    if (3 != i) return !1;
    if (2 != o || !this.data.hasZhotelFeeds) {
      var u = ["41", "60", "110", "142", "150"][o] || "",
        d = o,
        h = this.isNewMinsuTab(e);
      if (u) {
        r.name && (r.name = r.name.replace("市", "")), 1 == o && (r = {
          name: "北京",
          id: "0101"
        });
        var p = "",
          v = "";
        0 == o && (p = this.selfData.hDate || "", v = this.selfData.hBackDate || "");
        var g = i;
        3 == g && 1 == o && (g = 6);
        var x = "getHotelIcon-".concat(u),
          S = {
            projectId: u,
            ECityId: r.id,
            indate: p,
            outdate: v
          };
        if (t && s.commonVm.rmInterceptKey(x), !s.commonVm.interceptFn(x, S)) {
          var w = wx.tcUtil.batchGetStorageSync(["ScriptKeyFilter", "SubKeyPriority", "LastClickDate", "home-redDots"]) || [],
            y = w[0] || [],
            T = w[1] || {},
            A = w[2] || {};
          s.commonVm.ajax4({
            alone: !0,
            data: {
              method: "opeicon",
              projectId: u,
              cityName: r.name,
              eCityId: r.id,
              permanentECityId: wx.tcUtil.get(s.hotelVm, "locInfo.id", ""),
              permanentCityName: wx.tcUtil.get(s.hotelVm, "locInfo.name", ""),
              indate: p,
              outdate: v,
              scriptKeyFilter: y[g] || [],
              subKeyPriority: T[g] || "",
              lastClickDate: A[g] || "",
              newHome: this.data.isNew2025 ? 1 : 0
            },
            complete: function(t) {
              var n = t.data,
                i = wx.tcUtil.get(n, "Data.opeicon", []),
                c = w[3] || "";
              i.forEach((function(e, t) {
                if (e.RedirectUrl && (e.isHotel = !0, e.isIcon = !0, (e.SubscriptShow && c.indexOf(e.SubCacheKey) >= 0 || 0 == e.SubscriptShow) && (i[t].Subscript = 0), 0 != i[t].Subscript)) {
                  m.ev(b, "2000", "项目运营位", "^红点^显示^顺序:".concat(1 * t + 1, "^名称:").concat(i[t].SubCacheKey, "^"), f, ["国内酒店", "国际酒店", "国内酒店", "民宿"][a.data.hotelActive])
                }
              })), i.length = i.length > 5 ? 5 : i.length;
              var r = a.data.hotelOperationList;
              r[d] = i, l.setState({
                hotelOperationList: r
              }), s.hotelVm.setStorage({
                operations2: r
              }), h && a.getMinsuMessage();
              var u = wx.tcUtil.get(n, "ServerTime");
              if (u) {
                var p = a.data.LastClickDate || {};
                p[g + ""] = u, a.data.LastClickDate = p
              }
              var v = [],
                x = [],
                S = [];
              i.forEach((function(e, t) {
                v.push("顺序:".concat(t + 1, "-名称:").concat(e.EnName)), x.push(e.Id), S.push(e.OperTitle)
              })), v.length && s.commonVm.ubtEvent(f, "酒店", "项目运营位", "^曝光^".concat(v.join("^"), "^tab选中:").concat(a.getTabName(e), "^")), !a.isDuanzuTab({
                hotelActive: o
              }) && s.hotelVm.ubtEvent({
                category: s.hotelVm.getTab(o).category,
                action: "view",
                label: "宫格",
                value: {
                  ids: x,
                  names: S
                },
                leadlabel: "宫格"
              })
            }
          })
        }
      }
    }
  },
  bigSearchRecommend: function() {
    var e = this;
    wx.tcCommon.getPrivacyAuthorization(1).then((function(t) {
      if (t && t.agree) {
        var a = e.selectComponent(".topsearch");
        if (a && a._bigSearchRecommend && a._bigSearchRecommend(), !a) {
          var n = e.data.recommendInit || 0;
          e.setState({
            recommendInit: n + 1
          })
        }
      }
    }))
  },
  getPubicon: function() {
    var e = this;
    s.commonVm.ajax4({
      apis: [{
        method: "isshiptab",
        data: {
          refId: this.data.wxrefid
        }
      }, {
        method: "car_tabname",
        data: {}
      }],
      success: function(t) {
        var a = wx.tcUtil.get(t, "data.Data.car_tabname.content", "打车"),
          n = wx.tcUtil.get(t, "data.Data.isshiptab", !1),
          i = n ? "汽车船票" : "汽车票";
        try {
          i = n && "顺风车" == a ? "汽车/船" : i, s.busVm.setStorage({
            busTabName: i
          }), e.setState({
            tabList: s.commonVm.setTabList(),
            hotelTabFirst: s.commonVm.getHotelTabFirst()
          }), m.ev("/page/home/index/index", 2e3, "汽车票tab名称", "^名称:".concat(i, "^操作:显示"), f, "公共")
        } catch (t) {}
        try {
          a += "租车", s.usecarVm.setStorage({
            usecarTabName: a
          }), e.setState({
            tabList: s.commonVm.setTabList()
          })
        } catch (t) {}
        try {
          s.commonVm.ubtEvent("", "曝光", "头部一级tab", "^火车票,机票,酒店,".concat(i, ",").concat(a, ",门票^"))
        } catch (t) {}
      },
      fail: function(e) {}
    }), s.commonVm.ajax4({
      alone: !0,
      data: {
        method: "opeicon",
        projectId: 240
      },
      success: function(t) {
        var a = t.data;
        e.selfData.hasGetPubicon = !0;
        var n = p.getJSON(a, "Data.opeicon") || [],
          i = s._wx.getStorageSync("home-redDots") || "";
        n.forEach((function(e, t) {
          (e.SubscriptShow && i.indexOf(e.SubCacheKey) > 0 || 0 == e.SubscriptShow) && (n[t].Subscript = 0)
        }));
        var o = [];
        o.push(n.slice(0, 6)), n.length > 6 && o.push(n.slice(6, 12)), e.setState({
          pubIcon: o
        }, (function() {
          e.showPubIconEv()
        }))
      },
      fail: function() {
        p.$serverTime.trigger(0)
      },
      complete: function() {
        e.stopRefresh()
      }
    })
  },
  pubIconIntersection: "",
  showPubIconEv: function() {
    var e = this;
    this.pubIconIntersection && this.pubIconIntersection.disconnect(), this.pubIconIntersection = wx.createIntersectionObserver(), this.pubIconIntersection.relativeToViewport({
      bottom: -70
    }).observe(".pub_operation", (function(t) {
      e.pubIconSwiper("", 0), e.pubIconIntersection.disconnect()
    }))
  },
  pubIconSwiper: function(e, t) {
    var a = e && e.detail.current || t || 0,
      n = this.data.pubIcon[a] || [],
      i = [],
      o = [];
    n.forEach((function(e, t) {
      i.push(e.EnName), o.push(e.Id)
    })), this.getEventTracker()("公共运营位", "曝光^名称:".concat(i.join(",") || "", "^").concat(["一屏", "二屏"][a]));
    var c = {
      tabName: this.getFirstTabName(),
      enName: i.join(","),
      id: o.join(","),
      page: a + 1
    };
    s.commonVm.ubtEvent("", "曝光", "底部公共运营位", c)
  },
  getProjectName: function(e) {
    var t = e || this.data,
      a = t.active,
      n = t.trainActive,
      i = t.flightActive,
      o = t.busActive,
      c = t.hotelActive,
      r = (t.sceneryActive, "");
    if (0 == a) {
      var l = wx.homeUtil.trainVm.storage.trainTab.find((function(e) {
        return e._index == n
      }));
      r = l ? l.tabName : "火车票"
    }
    return 1 == a && (r = ["国内机票", "国际机票", "特价机票", "多程"][i] || ""), 2 == a && (r = ["汽车票", "船票", "巴士快线"][o] || ""), 3 == a && (r = ["国内酒店", "国际酒店", "钟点房", "民宿"][c] || ""), 24 == a && (r = "旅游"), 33 == a && (r = ["接送机", "接送火车", "打车", "跨城特惠", "租车"][s._wx.getStorageSync("home-usecarActive") || 0]), r
  },
  getLocInfo: function() {
    var e = getApp().globalData.locationInfo,
      t = (e = e ? {
        data: e
      } : null) || s._wx.getStorageSync("commonLocationCache") || {},
      a = t.data || {},
      n = a.TcLocation || {};
    return {
      locationInfo: t,
      cityId: a.Id || 0,
      provinceID: a.Pid || 0,
      lng: a.longitude || "",
      lat: a.latitude || "",
      country: p.getJSON(a, "detail.address_component.nation") || "",
      province: p.getJSON(a, "detail.address_component.province") || "",
      city: n.nameShort || a.ShortName || a.Name || "",
      region: p.getJSON(a, "detail.address_component.district") || ""
    }
  },
  setMarkStorage: function(e) {
    var t = this,
      a = (e.detail || {}).markinfo || ((e.currentTarget || {}).dataset || {}).markinfo;
    if (a && a.SubscriptShow && 0 != a.Subscript) {
      var n = wx.tcUtil.batchGetStorageSync(["home-redDots", "home-tab-marks"]) || [],
        i = n[0] || "";
      i += a.SubCacheKey + ",", wx.setStorage({
        key: "home-redDots",
        data: i,
        success: function() {}
      });
      var o = n[1] || [];
      o.push({
        SubCacheKey: a.SubCacheKey,
        times: Date.now()
      }), wx.setStorage({
        key: "home-tab-marks",
        data: o,
        success: function() {
          t.getTabmark()
        }
      })
    }
    if (a && 0 !== a.Subscript) {
      m.ev(b, "2000", "tab标识", " ^项目:[".concat({
        0: "火车票",
        1: "机票",
        2: "汽车票",
        3: "酒店",
        24: "旅游",
        33: "用车"
      } [this.data.active], "]^标识名称:[").concat(a.SubCacheKey, "]^操作：点击标签^用户标签：[后台配置用户类型]^"), f, "公共")
    }
  },
  aboutSetting: function() {
    var e = this;
    v.getUnionid((function(t, a, n) {
      s.commonVm.ajax4({
        data: {
          method: "about-frontswitch"
        },
        success: function(t) {
          var a = p.getJSON(t.data, "Data.about") || "",
            n = p.getJSON(t.data, "Data.frontswitch") || {};
          a && e.setState({
            aboutTxt: a.txt,
            aboutIsShow: a.isShow
          }), e.setShowClanguage(), n.usecarTab && e.setState({
            usecarTab: n.usecarTab || {}
          }), n.FlightH2Switch ? d.globalData.FlightH2Switch = !0 : d.globalData.FlightH2Switch = !1, e.setState({
            busTabConf: n.busTab || {}
          })
        },
        fail: function(e) {}
      })
    }), (function() {}), !1, !0)
  },
  goAbout: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=".concat(encodeURIComponent("https://wx.17u.cn/pub/page/about"))
    })
  },
  setShowClanguage: function() {
    var e = "zh_CN" != (wx.tcUtil.getSystemInfoSync() || {}).language;
    this.data.showClanguage !== e && (this.setState({
      showClanguage: e
    }), this.showLangugeEvent())
  },
  changeLanguge: function(e) {
    var t = e.currentTarget.dataset.type,
      a = "page/home/index/index?locale=".concat("2" == t ? "zh-hk" : "en-hk", "&refid=2000511247"),
      n = "";
    try {
      n = wx.getAccountInfoSync().miniProgram.envVersion
    } catch (e) {}
    n = n || "release", s.commonVm.navigateTo({
      appId: "wx3b121da9fc8deed6",
      url: a,
      envVersion: n
    });
    var i = "2" == t ? "繁体" : "英文",
      o = {
        0: "火",
        1: "机",
        3: "酒"
      } [this.data.active] || "";
    s.commonVm.ubtEvent("", "", "切换语言弹窗", "^点击^选择语言[".concat(i, "]^当前tab[").concat(o, "]^"))
  },
  showLangugeEvent: function() {
    var e = this.data,
      t = e.active,
      a = e.showClanguage,
      n = {
        0: "火",
        1: "机",
        3: "酒"
      } [t] || "";
    !A && a && n && (A = 1, s.commonVm.ubtEvent("", "曝光", "切换语言弹窗", "^曝光^当前tab[".concat(n, "]^")))
  },
  tapLogo: function() {
    var e = this.data.logoEquityInfo;
    e.OperLogo && (this.setData({
      isShowEquityPool: !0
    }), s.commonVm.ubtEvent("首页半浮层", "点击", "入口", "^点击^标题[".concat(e.OperTitle, "]^实验号[").concat(e.key, "]^实验组[").concat(e.ab, "]^"))), s.commonVm.ubtEvent("", "公共", "点击logo", "点击logo");
    var t = this.getEntranceType(),
      a = this.isPotentialUser();
    1 == t && a && s.commonVm.ubtEvent("微信同程入口-首页-小程序", "点击", "同程品牌", "^实验分组:".concat(s.commonVm.potentialUserABValue, "^"))
  },
  getOrdersummary: function() {
    s.commonVm.getOrdersummary()
  },
  handlePage: function(e) {
    if (s.commonVm.hasHandlePage = !0, setTimeout((function() {
        s.commonVm.triggerPreload()
      }), 500), clearInterval(d.hangMonitorTimer), d.hangMonitorTimer = null, !T) {
      T = !0;
      var t = getApp().globalData,
        a = t.wallet,
        n = void 0 === a ? "" : a,
        i = t.scene,
        o = void 0 === i ? "" : i,
        c = this.data.active;
      s.commonVm.ubtEvent("", "", "首次触摸页面", "".concat(o, "^").concat(n, "^").concat(c))
    }
    this.setState({
      hideTrainViewport: !0
    })
  },
  onPageScroll: function(e, t) {
    if ("skyline" != this.renderer) {
      var a = e.scrollTop >= s.commonVm.tabScrollTop;
      this.selfData.deltaY = e.deltaY, this.data.tabFold != a && this.setState({
        tabFold: a
      })
    } else this.data.tabFold != t && this.setState({
      tabFold: t
    });
    this.data.hasTripCard && e.scrollTop > 0 && this.setState({
      hasTripCard: !1
    })
  },
  clickAddDesktop: function() {
    if (this.data.showModalStatus) {
      var e = this.selectComponent("#popscreen");
      e && e.clear && e.clear()
    }
    this.setData({
      showModalStatus: !1,
      appearpop: null,
      flightwrap: !1,
      "trainHBInfo.show": !1
    })
  },
  showPriv: function() {
    m.ev("/page/home/index/index", 2e3, "隐私政策弹窗", "^曝光^首页公共触发^站点:中文^", f, "公共"), this.setData({
      privacyBack: !0
    })
  },
  agreePriv: function() {
    m.ev("/page/home/index/index", 2e3, "隐私政策弹窗", "^点击^按钮:同意^站点:中文^", f, "公共"), this.setData({
      privacyBack: !1
    })
  },
  disagreePriv: function() {
    m.ev("/page/home/index/index", 2e3, "隐私政策弹窗", "^点击^按钮:不同意^站点:中文^", f, "公共"), this.setData({
      privacyBack: !1
    })
  },
  PrivacyBackRetain: function() {
    this.data.privacyBack && this.selectComponent("#__PrivacyAuthorization").refuse(), this.setData({
      privacyBack: !1
    }), m.ev("/page/home/index/index", 2e3, "隐私政策弹窗", "^返回^按钮:不同意^站点:中文^", f, "公共")
  },
  backTop: function() {
    if (this.goPageTop(0, 1), this.data.newTravelVer) {
      var e, t = (null === (e = d.globalData.homeTravel) || void 0 === e ? void 0 : e.storage).sCity,
        a = void 0 === t ? {} : t;
      s.commonVm.ubtEvent("门票首页-同程小程序", "click", "回到顶部", {
        "sel-cityname": a.name || "",
        "sel-cityid": a.id || ""
      })
    }
  },
  getSearchBtnTag: function(e) {
    var t = this,
      n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      i = this.data,
      c = i.active,
      r = i.flightActive,
      l = i.trainActive;
    if (-1 != [0, 1, 33].indexOf(c) && (33 != c || e)) {
      if (1 == c && !e && r > 2) return Promise.resolve({});
      var u, d = ["flightBtnLabel", "iflightBtnLabel", "sflightBtnLabel"],
        h = ["国内机票", "国际机票", "特价机票"];
      return 0 == c ? u = [10, 12][l] || 10 : 1 == c && (u = [20, 22, 23][r] || 20), e && (u = e), new Promise((function(i) {
        s.commonVm.ajax4({
          url: "https://wx.17u.cn/homemarketapi/aggregator/index",
          apis: [{
            method: "searchbuttontag",
            data: o({
              projectId: u
            }, n)
          }],
          success: function(n) {
            var o = n.data,
              s = wx.tcUtil.get(o, "Data.searchbuttontag", {}) || {};
            if (1 == c && !e && r <= 2) {
              var u = d[r];
              u && (t.setState(a({}, u, s.type ? s : {})), s.type && m.ev("page/home/index/index", "2000", "查询按钮标签曝光", "^".concat(h[r], "^角标内容:").concat(s.value || "", "^"), "微信同程入口-首页-小程序", "公共"))
            } else if (0 == c && !e) {
              var p = wx.homeUtil.trainVm.storage.trainTab.find((function(e) {
                  return e._index == l
                })),
                v = p ? p.tabName : "火车票";
              0 != l && 1 != l || t.setState(a({}, ["trainBtnLabel", "metroBtnLabel"][l], s)), s && s.type && (m.ev("page/home/index/index", "2000", "查询按钮标签曝光", "^".concat(v, "^角标内容:").concat((null == s ? void 0 : s.value) || "", "^"), "微信同程入口-首页-小程序", "公共"), m.ev("page/home/index/index", "2000", "角标", "^显示^tab:".concat(v, "^"), "微信同程入口-首页-小程序", "火车票"))
            }
            i(s)
          }
        })
      }))
    }
  },
  getTabData: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return new Promise((function(a) {
      s.commonVm.ajax4({
        url: "https://wx.17u.cn/homemarketapi/aggregator/index",
        header: {
          TCxcxVersion: d.appVersion
        },
        apis: [{
          method: "tabdata",
          data: o({
            projectId: e
          }, t)
        }],
        success: function(e) {
          var t = e.data;
          a(t)
        },
        fail: function() {
          a({})
        }
      })
    }))
  }
});