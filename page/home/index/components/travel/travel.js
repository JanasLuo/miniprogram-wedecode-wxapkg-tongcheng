var t = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../@babel/runtime/helpers/defineProperty"),
  a = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../../@babel/runtime/helpers/slicedToArray");
require("../../../../../@babel/runtime/helpers/Objectentries");
var o = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  s = t(require("../../../../../util/util")),
  c = t(require("../../../../../util/location")),
  r = require("../../store/index.js"),
  l = require("../../store/storage"),
  h = getApp(),
  d = function(t, e, a, i) {
    var n = r.travelVm.calcIf(r.travelVm.if),
      o = r.travelVm.calcOf(r.travelVm.of),
      s = r.travelVm.calcCh(r.travelVm.ch, "46");
    r.commonVm.ubtEvent({
      pagename: "/page/home/index/index",
      category: t,
      action: e || "旅游",
      label: a,
      value: i,
      inf: n,
      ch: s,
      of: o,
      expandfield: {
        inf: n,
        ch: s,
        of: o
      }
    })
  },
  u = function(t) {
    r.commonVm.ubtEvent(o({
      pagename: "/page/home/index/index",
      action: "旅游"
    }, t))
  },
  f = !1,
  g = "xcx_home_index_travel_20200728",
  v = 0,
  m = 0,
  y = !1,
  p = !1,
  L = l.storageInfo[g] || {},
  b = {};
L.sCity = L.sCity || {
  name: "北京",
  id: "53",
  pid: "3",
  fromType: 0,
  time: 0
}, L.sLocCity = L.sLocCity || {
  name: "北京",
  id: "53",
  pid: "3",
  fromType: 0,
  time: 0
}, L.sRedDots = L.sRedDots || {}, L.subscriptedMap = L.subscriptedMap || {};
var C = h.globalData.homeTravel = {
    storageKey: g,
    storage: L,
    setStorage: function(t) {
      for (var e in t) C.storage[e] = t[e];
      wx.tcfw.setStorageSync(C.storageKey, C.storage)
    }
  },
  w = C.storage,
  I = w.sCity,
  x = w.sLocCity,
  T = w.sicon1,
  S = void 0 === T ? [] : T,
  D = w.sicon2,
  k = void 0 === D ? [] : D,
  _ = w.sicon3,
  V = void 0 === _ ? [] : _,
  A = w.sres2,
  N = void 0 === A ? {} : A,
  M = w.sres4,
  P = void 0 === M ? {} : M,
  E = w.sres5,
  R = void 0 === E ? {} : E,
  U = w.searchConfig,
  j = void 0 === U ? {} : U,
  O = w.hotWordList,
  q = void 0 === O ? [] : O,
  W = w.iconInfoList,
  B = void 0 === W ? [] : W,
  H = w.rankInfo,
  J = void 0 === H ? {} : H,
  z = w.bannerList,
  K = void 0 === z ? [] : z,
  Y = w.likeInfo,
  X = void 0 === Y ? {} : Y,
  G = !1,
  Q = 2,
  F = Date.now();
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    skin: {
      type: Object,
      value: null
    },
    newHome: {
      type: Boolean,
      value: !1
    },
    isNew2025: {
      type: Boolean,
      value: !1
    },
    active: {
      type: Number,
      value: 0,
      observer: function(t, e) {
        if (24 != t && 24 == e) {
          var a = this.getLocationMsg(),
            i = (Date.now() - F) / 1e3;
          this.track("页面停留(打开-》关闭）", o(o({}, a), {}, {
            staytime: "".concat(i, "ms")
          }), "staytime")
        } else 24 == t && 24 != e && (F = Date.now())
      }
    },
    sceneryActive: {
      type: Number,
      value: 0
    },
    wxrefid: {
      type: String,
      value: ""
    },
    setActiveIndex: {
      type: Number,
      value: 0,
      observer: function() {
        this.init()
      }
    },
    homeLoadIndex: {
      type: Number,
      value: 0,
      observer: function() {
        this.data.hasShareUrl = !!C.shareUrl, this.init()
      }
    },
    pullDownRefreshIndex: {
      type: Number,
      value: 0,
      observer: function(t) {
        24 == this.data.active && (this.data.hasShareUrl = !1, this.getSceneryData(0))
      }
    },
    pageShowIndex: {
      type: Number,
      value: 0,
      observer: function(t) {
        24 == this.data.active && (F = Date.now())
      }
    },
    pageHideIndex: {
      type: Number,
      value: 0,
      observer: function(t) {
        if (24 == this.data.active) {
          var e = this.getLocationMsg(),
            a = (Date.now() - F) / 1e3;
          this.track("页面停留(打开-》关闭）", o(o({}, e), {}, {
            staytime: "".concat(a, "ms")
          }), "staytime")
        }
      }
    }
  },
  data: {
    hasShareUrl: !1,
    newTravel: !0,
    sicon1: S,
    sicon2: k,
    sicon3: V,
    sres2: N,
    sres4: P,
    sres5: R,
    sScrollX: 0,
    sScrollY: 0,
    sCity: I,
    sLocCity: x,
    sLocType: 1,
    sLocAuth: -1,
    skeywords: {
      list: [{
        txt: "城市/景点/关键字",
        type: 0
      }],
      index: 0
    },
    sceneryCityUrl: {},
    hotItemsActive: 0,
    searchConfig: j,
    hotWordList: q,
    iconInfoList: B,
    rankInfo: J,
    bannerList: K,
    likeInfo: X,
    changed: 0,
    showAuthTip: !1,
    showCityTip: !1
  },
  attached: function() {
    this.setData({
      renderer: this.renderer
    })
  },
  observers: {
    sLocAuth: function() {
      var t = this,
        e = this.data,
        a = e.showAuthTip,
        i = e.sLocAuth;
      a || v > 0 || 1 != i && 2 != i || (this.setData({
        showAuthTip: !0
      }), v++, setTimeout((function() {
        t.setData({
          showAuthTip: !1
        })
      }), 3e3), this.data.newTravel ? this.track("城市切换提醒", this.getCityMsg("去定位"), "exposure") : d("微信同程入口-首页-小程序", "旅游", "城市切换提醒", "^操作:曝光".concat(this.getCityMsg("去定位", !0))))
    },
    "sCity, sLocCity, sLocType": function() {
      var t = this,
        e = this.data,
        a = e.sCity,
        i = e.sLocCity,
        n = e.sLocType,
        o = e.showCityTip,
        s = e.showAuthTip,
        c = e.changed;
      s || o || m > 0 || 2 != n || 1 == c || i.id && i.id != a.id && (this.setData({
        showCityTip: !0
      }), m++, setTimeout((function() {
        t.setData({
          showCityTip: !1
        })
      }), 3e3), this.data.newTravel ? this.track("城市切换提醒", this.getCityMsg("去切换"), "exposure") : d("微信同程入口-首页-小程序", "旅游", "城市切换提醒", "^操作:曝光".concat(this.getCityMsg("去切换", !0))))
    }
  },
  methods: {
    track: function(t, e) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "exposure";
      d("门票首页-同程小程序", a, t, e)
    },
    getCityMsg: function(t) {
      var e, a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        i = wx.tcUtil.getUser().unionId,
        o = this.data,
        s = o.sCity,
        c = o.sLocCity,
        r = o.sLocType,
        l = {
          "选择城市": (null == s ? void 0 : s.name) || "",
          "选择城市id": (null == s ? void 0 : s.id) || "",
          "有无定位": 2 == r ? "有" : "无",
          "按钮文案": t,
          "定位城市": 2 == r && (null == c ? void 0 : c.name) || "",
          "定位城市id": 2 == r && (null == c ? void 0 : c.id) || "",
          "用户id": i || "",
          deviceid: (null === (e = getApp()) || void 0 === e ? void 0 : e.fp) || ""
        };
      return a ? "^" + Object.entries(l).map((function(t) {
        var e = n(t, 2),
          a = e[0],
          i = e[1];
        return "".concat(a, ":").concat(i)
      })).join("^") + "^" : l
    },
    hasClick: function() {
      if (f) return !0;
      f = !0, setTimeout((function(t) {
        f = !1
      }), 1e3)
    },
    init: function() {
      if (24 == this.data.active) {
        C = h.globalData.homeTravel, F = Date.now(), p || (p = !0, this.track("Page_Load", this.getLocationMsg()));
        var t = C.storage,
          e = t.sCity,
          a = t.sLocCity,
          i = t.sicon1,
          n = void 0 === i ? [] : i,
          o = t.sicon2,
          s = void 0 === o ? [] : o,
          c = t.sicon3,
          r = void 0 === c ? [] : c,
          l = t.sres2,
          d = void 0 === l ? {} : l,
          u = t.sres4,
          f = void 0 === u ? {} : u,
          g = t.sres5,
          v = void 0 === g ? {} : g,
          m = t.searchConfig,
          y = void 0 === m ? {} : m,
          L = t.hotWordList,
          b = void 0 === L ? [] : L,
          w = t.iconInfoList,
          I = void 0 === w ? [] : w,
          x = t.rankInfo,
          T = void 0 === x ? {} : x,
          S = t.bannerList,
          D = void 0 === S ? [] : S,
          k = t.likeInfo,
          _ = void 0 === k ? {} : k;
        this.setData({
          sCity: e,
          sLocCity: a,
          sicon1: n,
          sicon2: s,
          sicon3: r,
          sres2: d,
          sres4: f,
          sres5: v,
          searchConfig: y,
          hotWordList: b,
          iconInfoList: I,
          rankInfo: T,
          bannerList: D,
          likeInfo: _
        }), this.sInit()
      }
    },
    sInit: function() {
      var t = this;
      return i(a().mark((function e() {
        var i, n, o, s, c, r;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = t.data, n = i.sceneryActive, o = i.sLocType, s = i.searchConfig, c = i.hotWordList, 0 == n && 1 == o) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              return e.next = 5, t.getTravelVserion();
            case 5:
              r = e.sent, t.setData({
                newTravel: r
              }, (function() {
                !y && s && Object.keys(s).length && c && c.length && (y = !0, t.track("Page_Show", t.getLocationMsg()))
              })), wx.tcCommon.getPrivacyAuthorization(1).then((function(e) {
                e && e.agree && (Q = 1), t.getSceneryData(0), t.sLocation()
              })), t.triggerEvent("settravelver", {
                newVer: t.data.newTravel
              });
            case 7:
            case "end":
              return e.stop()
          }
        }), e)
      })))()
    },
    getTravelVserion: function() {
      var t = this;
      return new Promise((function(e) {
        var a = wx.getExptInfoSync(["expt_1772004294"]).expt_1772004294;
        try {
          d("微信同程入口-首页-小程序", "公共", "景区首页改版", {
            ABtest: a
          })
        } catch (e) {}
        "1" == a ? wx.tcfw.requireAsync({
          path: "/page/home/subPackages/finger/modules/index.js",
          priority: 1
        }).then((function() {
          t.track("上划查看更多内容", t.getEvtMsg(), "exposure"), e(!0)
        })).catch((function() {
          e(!1)
        })) : e(!1)
      }))
    },
    sLocation: function() {
      var t = this;
      return i(a().mark((function e() {
        var i;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, r.travelVm.getUserLocationAuth();
            case 2:
              i = e.sent, t.setData({
                sLocAuth: i
              }), 0 == i ? t.handleLocation() : t.setData({
                sLocType: 3
              });
            case 4:
            case "end":
              return e.stop()
          }
        }), e)
      })))()
    },
    handleLocation: function() {
      var t, e, a = this,
        i = r.travelVm.getLocationEnabled(),
        n = null === (t = (e = wx).getAppAuthorizeSetting) || void 0 === t ? void 0 : t.call(e),
        o = null == n ? void 0 : n.locationAuthorized;
      if (0 == i || 3 == i || "denied" == o) return this.setData({
        sLocType: 3
      }), void wx.showToast({
        title: "开启定位服务，获取附近特惠景区推荐",
        icon: "none",
        duration: 3e3
      });
      var s = this.data,
        l = s.sCity,
        h = s.wxrefid;
      l.fromType = l.fromType || 0, l.time = l.time || 0, c.default.location({
        showPrivacy: !1,
        timeout: 8,
        cache: 30,
        callback: function(t) {
          var e = (t = JSON.parse(JSON.stringify(t || {}))).TcLocation || {},
            i = e.nameShort || t.ShortName || t.Name || "",
            n = e.id || t.Id || "";
          if (i) {
            var o = {
              name: i,
              id: n,
              pid: t.Pid,
              lat: t.latitude,
              lng: t.longitude,
              fromType: 1
            };
            a.setData({
              sLocCity: o,
              sLocType: 2
            }), C.setStorage({
              sLocCity: o
            }), 0 !== a.data.sLocAuth && a.setData({
              sLocAuth: 0
            }), d("", "旅游", "定位成功", "^选择城市id:".concat(l.id, "^常住城市id:^refid:").concat(h, "^"))
          } else G = !0, a.setData({
            sLocType: 3
          }), wx.showToast({
            title: "定位超时，请手动选择城市",
            icon: "none",
            duration: 3e3
          }), d("", "旅游", "定位失败", "^选择城市id:".concat(l.id, "^常住城市id:^refid:").concat(h, "^"))
        }
      })
    },
    handleOpenSetting: function() {
      var t = this;
      if (!this.hasClick()) {
        this.data.newTravel ? this.track("城市切换提醒", this.getCityMsg("去定位"), "click") : d("微信同程入口-首页-小程序", "旅游", "城市切换提醒", "^操作:点击".concat(this.getCityMsg("去定位", !0)));
        var e = getApp().globalData.PrivacyInfo;
        if (e && e.agree) return Q = 1, void this.openSetting();
        wx.tcCommon.showPrivacyAuthorization().then((function(e) {
          e && e.agree && (Q = 1, t.openSetting())
        }))
      }
    },
    openSetting: function() {
      var t = this,
        e = this.data.sLocAuth,
        a = function(e) {
          t.data.sLocAuth !== e && t.setData({
            sLocAuth: e
          }), t.handleLocation()
        }; - 1 != e && (1 == e ? r.travelVm.getLocationAuth().then((function(e) {
        0 == e ? a(0) : t.data.sLocAuth !== e && t.setData({
          sLocAuth: e
        })
      })) : wx.openSetting({
        success: function(t) {
          t.authSetting && t.authSetting["scope.userLocation"] && a(0)
        }
      }))
    },
    toSKeyWords: function() {
      if (!this.hasClick()) {
        var t = this.data.sCity,
          e = r.travelVm.calcIf(r.travelVm.if),
          a = r.travelVm.calcOf(r.travelVm.of),
          i = r.travelVm.calcCh(r.travelVm.ch, "3"),
          n = "/page/top/pages/scenery/search/search?cityId=".concat(t.id, "&cityName=").concat(t.name, "&fromPage=index");
        wx.navigateTo({
          url: n
        }), u({
          label: "关键词搜索",
          value: "^类型:点击^",
          inf: e,
          ch: i,
          of: a,
          expandfield: {
            inf: e,
            ch: i,
            of: a
          }
        })
      }
    },
    toSelectSCity: function() {
      var t = this;
      if (!this.hasClick()) {
        var e = this.data,
          a = e.sCity,
          i = (e.wxrefid, e.sLocCity, r.travelVm.calcIf(r.travelVm.if)),
          n = r.travelVm.calcOf(r.travelVm.of),
          o = r.travelVm.calcCh(r.travelVm.ch, "2"),
          s = "/page/top/pages/scenery/citySelect/citySelect?cityId=".concat(a.id, "&cityName=").concat(a.name, "&fromPage=index&businessType=1");
        wx.navigateTo({
          url: s,
          events: {
            acceptSelectedCity: function(e) {
              if (console.log("acceptSelectedCity", e), e && e.shortName && e.cityId) {
                var a = {
                  name: e.shortName,
                  id: e.cityId,
                  pid: "",
                  fromType: 2,
                  time: Date.now()
                };
                t.callbackCity(a)
              }
            }
          }
        }), u({
          label: "城市选择",
          value: "^操作:点击^",
          inf: i,
          ch: o,
          of: n,
          expandfield: {
            inf: i,
            ch: o,
            of: n
          }
        })
      }
    },
    callbackCity: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = this.data,
        a = e.wxrefid,
        i = e.sLocCity;
      b = this.data.sCity, this.data.changed = 1, this.setData({
        showCityTip: !1,
        sCity: t
      }), C.setStorage({
        sCity: t
      }), this.getSceneryData(1);
      var n = i.id && 1 == i.fromType ? i.id : "";
      d("", "旅游", "城市选择", "^选择城市id:".concat(t.id, "^定位城市id:").concat(n, "^常住城市id:^refid:").concat(a, "^"))
    },
    handleChangeLoc: function() {
      var t = this.data,
        e = (t.wxrefid, t.sLocCity);
      b = this.data.sCity, this.setData({
        sCity: o({}, e),
        showCityTip: !1
      }), C.setStorage({
        sCity: this.data.sCity
      }), this.getSceneryData(1), this.data.newTravel ? this.track("城市切换提醒", this.getCityMsg("去切换"), "click") : d("微信同程入口-首页-小程序", "旅游", "城市切换提醒", "^操作:点击".concat(this.getCityMsg("去切换", !0)))
    },
    getSceneryData: function() {
      var t = this,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
        a = this.data,
        i = a.sCity,
        n = a.sLocCity,
        c = a.wxrefid,
        l = void 0 === c ? "" : c,
        f = C.storage.sRedDots,
        g = h.globalData.diyIsClosed || !1;
      if (this.data.newTravel) this.getNewTravelData(e);
      else {
        r.commonVm.ajaxScenery({
          data: o(o({
            method: "scenery_themeicon-scenery_opeiconv2-scenery_hotsale-scenery_yry"
          }, this.getParams()), {}, {
            diyIsClosed: g,
            newHome: this.data.isNew2025 ? 1 : 0
          }),
          header: {
            TCPrivacy: Q
          },
          success: function(t) {
            var e = t.data;
            v(e)
          },
          fail: function(t) {
            setTimeout((function() {}), 0)
          },
          complete: function() {
            setTimeout((function() {}), 0)
          }
        });
        var v = function(e) {
            var a = wx.tcUtil.get,
              n = s.default.getJSON(e, "Data.scenery_themeicon") || [];
            n.length = n.length >= 20 ? 20 : n.length, n.forEach((function(t, e) {
              t._index = e, t._label = "icon", t._value = "^操作:点击^名称:".concat(t.Title || "", "^顺序:").concat(e + 1, "^所选城市:").concat(i.name, "^"), t.RedMark = 1 != t.RedMark || f[t.TagId] ? 0 : 1, d("", "", "icon", "^操作:曝光^名称:".concat(t.Title || "", "^顺序:").concat(e + 1, "^所选城市:").concat(i.name, "^"))
            }));
            var o = s.default.getJSON(e, "Data.scenery_opeiconv2.list") || [],
              c = o.filter((function(t) {
                return t && 25055 === t.Type
              }));
            c.length = c.length >= 1 ? 1 : 0, c.forEach((function(t, e) {
              t._index = e, t._label = "中部运营位", t._value = "^操作:点击^所选城市:".concat(i.name, "^广告名称:").concat(t.Title || "", "^广告ID:").concat(t.TagId || "", "^"), d("", "", "中部运营位", "^操作:曝光^所选城市:".concat(i.name, "^广告名称:").concat(t.Title || "", "^广告ID:").concat(t.TagId || "", "^"))
            }));
            var r = o.filter((function(t) {
              return t && 25034 === t.Type
            }));
            r.forEach((function(t, e) {
              t._index = e, t._i = c.length + e, t._label = "图片运营位", t._value = "^操作:点击^顺序:".concat(e + 1, "^名称:").concat(t.Title || "", "^所选城市:").concat(i.name, "^"), d("", "", "图片运营位", "^操作:曝光^顺序:".concat(e + 1, "^名称:").concat(t.Title || "", "^所选城市:").concat(i.name, "^"))
            }));
            var l = {};
            l.list = a(e, "Data.scenery_hotsale.BookingModel", []), l.list.length < 3 && (l.list.length = 0), l.list.forEach((function(t, e) {
              t._label = "爆款推荐", t._value = "^景点^操作:点击^所选城市:".concat(i.name, "^名称:").concat(t.SNAME || "", "^顺序:").concat(e + 1, "^"), d("", "", "爆款推荐", "^操作:曝光^所选城市:".concat(i.name, "^景点名称:").concat(t.SNAME || "", "^景点ID:").concat(t.SID || "", "^"))
            }));
            var h = {};
            h.list = a(e, "Data.scenery_yry", []), h.list.length < 3 && (h.list.length = 0), h.list.forEach((function(t, e) {
              t.finalJumpUrl = "/page/scenery/localactivity/detail/detail?productCode=".concat(t.seriaId, "&if=SC00001071"), t._label = "热门日游", t._value = "^景点^操作:点击^所选城市:".concat(i.name, "^名称:").concat(t.SNAME || "", "^顺序:").concat(e + 1, "^"), d("", "", "热门日游", "^操作:曝光^所选城市:".concat(i.name, "^景点名称:").concat(t.SNAME || "", "^景点ID:").concat(t.SID || "", "^"))
            })), h.list.length && d("", "", "热门日游", "^操作:曝光^所选城市:".concat(i.name, "^")), t.setData({
              sicon1: n,
              sicon2: c,
              sicon3: r,
              sres2: l,
              sres5: h,
              sScrollX: 0,
              sScrollY: 0,
              hotItemsActive: 0
            }), C.setStorage({
              sicon1: n,
              sicon2: c,
              sicon3: r,
              sres2: l,
              sres5: h
            })
          },
          m = {
            alone: !0,
            data: o(o({
              method: "scenery_guessyoulike"
            }, this.getParams()), {}, {
              diyIsClosed: g
            }),
            header: {
              TCPrivacy: Q
            },
            success: function(t) {
              var e = t.data;
              y(e)
            },
            fail: function(t) {
              p()
            },
            complete: function() {}
          };
        setTimeout((function() {
          r.commonVm.ajaxScenery(m)
        }), 500);
        var y = function(e) {
            var a = wx.tcUtil.get,
              o = {},
              s = [
                [],
                []
              ],
              c = [],
              h = [0, 0],
              f = a(e, "Data.scenery_guessyoulike", []);
            if (f.length && n.lat && n.lng && i.id == n.id && !G) {
              var g = r.travelVm.calcIf(r.travelVm.if),
                v = r.travelVm.calcOf(r.travelVm.of),
                m = r.travelVm.calcCh(r.travelVm.ch, "7");
              f.unshift({
                ImageUrl: "https://file.40017.cn/appresource/image/wx/scenic/guessLikeNearbyV2.png",
                finalJumpUrl: "/page/top/pages/scenery/list/list?cityId=".concat(n.id || "", "&cityname=").concat(n.name || "", "&activity=&adid=&adtype=&tabId=&wxkeyword=&themeid=&isnearby=&sortbydistance=5&issearchbytimenow=&wxrefid=").concat(l, "&from=189&if=").concat(g, "&of=").concat(v, "&ch=").concat(m),
                isThemeResource: 2
              }), u({
                label: "猜你喜欢",
                value: "^本异地:".concat(i.id == n.id ? "本地" : "异地", "^操作:曝光^类型:离我最近^所选城市:").concat(i.name, "^定位城市:").concat(n.name, "^"),
                inf: g,
                ch: m,
                of: v,
                expandfield: {
                  inf: g,
                  ch: m,
                  of: v
                }
              })
            }
            f.forEach((function(t, e) {
              var o = [],
                r = a(t, "SceneryClassifyList[0].ClassifyName", "");
              r && o.push({
                type: 1,
                label: r
              }), a((t.SceneryLabel || []).filter((function(t) {
                return 0 == (t.LabelID + "").indexOf("21009")
              })), "[0].LabelName", "") && o.push({
                type: 2,
                label: "券"
              }), t.isBookToday && o.push({
                type: 2,
                label: "可订今日"
              }), (t.SceneryLabel || []).filter((function(t) {
                return "安心游" === t.LabelName
              })).length && o.push({
                type: 2,
                label: "安心游"
              }), (t.SceneryLabel || []).filter((function(t) {
                return "可砍价" === t.LabelName || "砍" === t.LabelName
              })).length && o.push({
                type: 2,
                label: "砍"
              }), o.length > 4 && (o.length = 4), t.labels = o, t._index = e, t._label = "猜你喜欢", t._value = "^本异地:".concat(i.id == n.id ? "本地" : "异地", "^接口id:429^类型:").concat(2 == t.isThemeResource ? "离我最近" : t.isThemeResource ? "虚拟主题" : "景点", "^操作:点击^所选城市:").concat(i.name, "^定位城市:").concat(n.name, "^名称:").concat(t.SNAME || t.Title || "", "^景点id:").concat(t.isThemeResource ? "" : t.SID, "^顺序:").concat(e + 1, "^");
              var l = t.isThemeResource ? 210 : 268,
                u = h[0] <= h[1] ? 0 : 1;
              h[u] += l, s[u].push(t), c.push(t), d("", "", "猜你喜欢", "^本异地:".concat(i.id == n.id ? "本地" : "异地", "^操作:曝光^类型:").concat(2 == t.isThemeResource ? "离我最近" : t.isThemeResource ? "虚拟主题" : "景点", "^所选城市:").concat(i.name, "^定位城市:").concat(n.name, "^名称:").concat(t.SNAME || t.Title || "", "^景点id:").concat(t.isThemeResource ? "" : t.SID, "^顺序:").concat(e + 1, "^"))
            })), o.ok = !!c.length, o.originalList = c, o._url = "/page/top/pages/scenery/list/list?cityId=".concat(i.id, "&cityname=").concat(i.name, "&wxspm=48.32503.32545.7&wxrefid=").concat(l, "&if=").concat(r.travelVm.calcIf(r.travelVm.if), "&of=").concat(r.travelVm.calcOf(r.travelVm.of), "&ch=").concat(r.travelVm.calcCh(r.travelVm.ch, "41")), o._label = "猜你喜欢", o._value = "^更多景点^", t.setData({
              sres4: o
            }), C.setStorage({
              sres4: o
            })
          },
          p = function() {
            var e = {
              ok: !1,
              list: [],
              originalList: []
            };
            t.setData({
              sres4: e
            }), C.setStorage({
              sres4: e
            })
          };
        this.triggerEvent("changecity", i)
      }
    },
    getNewTravelData: function(t) {
      var e = this;
      if (t) {
        var a = {
          searchConfig: this.data.searchConfig,
          hotWordList: this.data.hotWordList,
          iconInfoList: this.data.iconInfoList,
          rankInfo: this.data.rankInfo,
          bannerList: this.data.bannerList,
          likeInfo: this.data.likeInfo,
          sCity: b
        };
        Promise.all([this.getSearchHeader(), this.getIconList(), this.getRankInfo(), this.getBannerList(), this.getLikeInfo()]).catch((function() {
          wx.showToast({
            title: "城市切换失败，请稍后重试",
            icon: "none",
            duration: 3e3
          }), e.setData(a), C.setStorage(a)
        }))
      } else this.getSearchHeader(), this.getIconList(), this.getRankInfo(), this.getBannerList(), this.getLikeInfo()
    },
    getParams: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        e = this.data,
        a = e.sCity,
        i = e.sLocCity,
        n = h.globalData.diyIsClosed || !1,
        o = {
          cityId: a.id || "",
          cityName: a.name || "",
          provinceId: a.pid || "0",
          lat: i.lat || "",
          lon: i.lng || "",
          permanentCityId: i.id || "",
          if: r.travelVm.if || "",
          of: r.travelVm.of || "",
          ch: r.travelVm.ch || "",
          diyIsClosed: n,
          newHome: this.data.isNew2025 ? 1 : 0
        };
      return t && (delete o.provinceId, delete o.permanentCityId), o
    },
    getEvtMsg: function() {
      var t = this.data.sCity,
        e = void 0 === t ? {} : t;
      return {
        "sel-cityname": e.name || "",
        "sel-cityid": e.id || ""
      }
    },
    getLocationMsg: function() {
      var t = this.getParams(),
        e = t.cityName,
        a = t.cityId;
      return o(o({}, this.getEvtMsg()), {}, {
        "lbs-cityname": e,
        "lbs-cityid": a,
        "loc-cityname": "",
        "loc-cityid": "",
        user: wx.tcUtil.getUser().unionId || "",
        deviceid: h.fp
      })
    },
    getSearchHeader: function() {
      var t = this;
      return new Promise((function(e, a) {
        r.commonVm.ajax4({
          url: "https://wx.17u.cn/homemarketapi/aggregator/scenery",
          apis: [{
            method: "scenery_searchsug",
            data: o({}, t.getParams(1))
          }],
          success: function(a) {
            var i = a.data,
              n = wx.tcUtil.get(i, "Data.scenery_searchsug", {}),
              o = {
                placeholder: n.placeholder || "",
                searchButtonConfig: n.searchButtonConfig || {}
              },
              s = n.hotWordList || [];
            t.setData({
              searchConfig: o,
              hotWordList: s
            }, (function() {
              y || (y = !0, t.track("Page_Show", t.getLocationMsg()))
            })), C.setStorage({
              searchConfig: o,
              hotWordList: s
            }), e()
          },
          fail: function(t) {
            a(t)
          }
        })
      }))
    },
    getIconList: function() {
      var t = this;
      return new Promise((function(e, a) {
        r.commonVm.ajax4({
          url: "https://wx.17u.cn/homemarketapi/aggregator/scenery",
          apis: [{
            method: "scenery_iconlist",
            data: o({}, t.getParams(1))
          }],
          success: function(a) {
            var i = a.data,
              n = wx.tcUtil.get(i, "Data.scenery_iconlist", {}).iconInfoList || [];
            t.setData({
              iconInfoList: n
            }), C.setStorage({
              iconInfoList: n
            }), e()
          },
          fail: function(t) {
            a(t)
          }
        })
      }))
    },
    getRankInfo: function() {
      var t = this;
      return new Promise((function(e, a) {
        r.commonVm.ajax4({
          url: "https://wx.17u.cn/homemarketapi/aggregator/scenery",
          apis: [{
            method: "scenery_ranklist",
            data: o({}, t.getParams(1))
          }],
          success: function(a) {
            var i = a.data,
              n = wx.tcUtil.get(i, "Data.scenery_ranklist", {});
            t.setData({
              rankInfo: n
            }), C.setStorage({
              rankInfo: n
            }), e()
          },
          fail: function(t) {
            a(t)
          }
        })
      }))
    },
    getLikeInfo: function() {
      var t = this;
      return new Promise((function(e, a) {
        r.commonVm.ajax4({
          url: "https://wx.17u.cn/homemarketapi/aggregator/scenery",
          apis: [{
            method: "scenery_guessyoulikelist",
            data: o({}, t.getParams(1))
          }],
          success: function(a) {
            var i = a.data,
              n = wx.tcUtil.get(i, "Data.scenery_guessyoulikelist", {});
            t.setData({
              likeInfo: n
            }), C.setStorage({
              likeInfo: n
            }), e()
          },
          fail: function(t) {
            a(t)
          },
          complete: function() {
            var e = (t.data.likeInfo || {}).cardList || [];
            t.triggerEvent("settraveldataempty", {
              travelDataEmpty: 0 == e.length
            })
          }
        })
      }))
    },
    getBannerList: function() {
      var t = this;
      return new Promise((function(e, a) {
        r.commonVm.ajax4({
          url: "https://wx.17u.cn/homemarketapi/aggregator/scenery",
          apis: [{
            method: "scenery_banner",
            data: o({}, t.getParams(1))
          }],
          success: function(a) {
            var i = a.data,
              n = wx.tcUtil.get(i, "Data.scenery_banner", {}).bannerList || [];
            t.setData({
              bannerList: n
            }), C.setStorage({
              bannerList: n
            }), e()
          },
          fail: function(t) {
            a(t)
          }
        })
      }))
    },
    onTabCheck: function(t) {
      var e = t.currentTarget.dataset.index;
      this.data.hotItemsActive != e && this.setData({
        hotItemsActive: e,
        sScrollY: 0
      })
    },
    jump: function(t) {
      var a = t.currentTarget.dataset,
        i = a.val,
        n = a.url;
      console.log(i);
      var o = 0 == this.data.sceneryActive ? "sicon1" : "ticon1",
        s = this.data[o];
      if (i) {
        "icon" == i._label && 1 == i.RedMark && i.TagId && (s[i._index].RedMark = 0, this.setData(e({}, o, s)), C.storage.sRedDots[s[i._index].TagId] = !0, C.storage[o] = s, C.setStorage()), n = n || "";
        var c = wx.tcUtil.getQueryString,
          r = c("if", n),
          l = c("of", n),
          h = c("ch", n);
        i._label && i._value && (r && l && h ? u({
          label: i._label,
          value: i._value,
          inf: r,
          ch: h,
          of: l,
          expandfield: {
            inf: r,
            ch: h,
            of: l
          }
        }) : d("", "", i._label, i._value))
      }
    },
    getWaterfallData: function(t) {
      var e = t.detail || {};
      this.setData({
        leftList: e.leftList || [],
        rightList: e.rightList || []
      })
    }
  }
});