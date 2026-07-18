var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../store/index.js"),
  i = (e(require("../../../../../util/regenerator-runtime")), getApp()),
  o = "../../../../../",
  r = require(o + "util/common.js"),
  c = (require(o + "util/util.js"), require(o + "util/api.js"), require(o + "util/location.js"), require(o + "util/userInfo.js")),
  n = wx.worklet || {},
  s = n.shared,
  h = (n.Easing, n.runOnJS, n.runOnUI, {
    0: "火车票",
    1: "国内机票",
    2: "汽车票",
    3: "国内酒店",
    4: "船票",
    25: "跨城出行",
    41: "机场巴士",
    42: "城际景区",
    5: "国际机票",
    6: "国际酒店",
    7: "钟点房",
    22: "景区",
    23: "特价机票",
    24: "旅游",
    33: "打车"
  }),
  l = "/page/home/index/index",
  u = "微信同程入口-首页-小程序";
Component({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    isNew2025: {
      type: Boolean,
      value: !1
    },
    tabFold: {
      type: Boolean,
      value: !1
    },
    menuBtnObj: {
      type: Object,
      value: {}
    },
    skin: {
      type: Object,
      value: null
    },
    showAiVoiceBar: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && "skyline" == this.renderer && (this.showAiVoiceBar.value = e)
      }
    },
    redlist: {
      type: Array,
      value: [],
      observer: function(e) {
        if (e && e.length) {
          var t = a.commonVm.storage.searchAIKeys || [];
          e.forEach((function(e) {
            var a = e.SubCacheKey;
            (e.SubscriptShow && a && t.indexOf(a) >= 0 || 0 == e.SubscriptShow) && (e.Subscript = 0), 0 === e.Subscript && (e.SubScriptUrl = "")
          })), this.setData({
            redList2: e
          })
        }
      }
    }
  },
  data: {
    _firstSearchRecommend: !0,
    _searchLocationInfo: null,
    _searchDefault: {},
    list: [{
      title: "搜索目的地/酒店/景点等"
    }],
    redList2: [],
    searchNewWidth: "",
    pageShow: !0
  },
  lifetimes: {
    attached: function() {
      var e = this;
      "skyline" == this.renderer && (this.showAiVoiceBar = s(this.data.showAiVoiceBar)), this.setData({
        renderer: this.renderer
      }), this.setSearchWidth(), setTimeout((function() {
        if ("skyline" == e.renderer) {
          var t = wx.homeUtil.getParent(),
            a = wx.tcUtil.getSystemInfoSync().screenWidth;
          try {
            e.applyAnimatedStyle(".searchBox", ((i = function() {
              var i = t.searchBarWidth.value;
              return i = (.01 * t.searchBarWidth.value * a - (e.showAiVoiceBar.value ? 0 : a / 375 * 40)) / a * 100, {
                width: "".concat(i, "vw")
              }
            })._closure = {
              e: {
                searchBarWidth: t.searchBarWidth
              },
              t: a,
              _this: {
                showAiVoiceBar: e.showAiVoiceBar
              }
            }, i.asString = 'function _f(){const{e,t,_this}=jsThis._closure;{var a=e.searchBarWidth.value;a=(0.01*e.searchBarWidth.value*t-(_this.showAiVoiceBar.value?0:t/375*40))/t*100;return{width:"".concat(a,"vw")};}}', i.__workletHash = 4939678931487, i.__location = "page/home/index/components/search/search.js (1:1733)", i.__worklet = !0, i))
          } catch (t) {}
          try {
            e.applyAnimatedStyle(".search-btn", function() {
              var e = function() {
                return {
                  opacity: t.searchAIOpactiy.value,
                  zIndex: t.navBarOpactiy.value < .2 ? -1 : 101
                }
              };
              return e._closure = {
                e: {
                  searchAIOpactiy: t.searchAIOpactiy,
                  navBarOpactiy: t.navBarOpactiy
                }
              }, e.asString = "function _f(){const{e}=jsThis._closure;{return{opacity:e.searchAIOpactiy.value,zIndex:e.navBarOpactiy.value<0.2?-1:101};}}", e.__workletHash = 0xc5838aceb93, e.__location = "page/home/index/components/search/search.js (1:1933)", e.__worklet = !0, e
            }())
          } catch (t) {}
        }
        var i
      }), 1e3);
      try {
        wx.tcUtil.privacySettingSwitch({
          callback: function(t) {
            if (t.aiChatRobotSwitch) {
              if (!(wx.tcUtil.compareVersion(wx.tcUtil.getSystemInfoSync().SDKVersion, "2.23.4") > 0)) return;
              e.setSearchWidth(), setTimeout((function() {
                var e = wx.homeUtil.getParent(),
                  t = e.data.active;
                if (1 == t) {
                  var i = e.data.flightActive;
                  1 == i && (t = 5), 2 == i && (t = 23), 3 == i && (t = 27)
                } else if (2 == t) {
                  var o = e.data.busActive;
                  1 == o && (t = 4), 2 == o && (t = 25), 3 == o && (t = 41), 4 == o && (t = 42)
                } else 3 == t ? t = a.hotelVm.getTab().tab : 33 == t && (t = 33);
                var c = h[t + ""];
                r.ev("page/home/index/index", 2e3, "顶部AI入口", "^曝光^当前项目:".concat(c, "^"), u, "曝光")
              }), 1e3)
            }
          }
        })
      } catch (e) {}
      getApp().commonEvent.listen((function(t) {
        var a = wx.tcUtil.get(t, "Data.comconfig.chengxinAIUrlA", "");
        e.setSearchWidth(), wx.homeUtil.commonVm.setStorage({
          chengxinAIUrlA: a
        })
      }))
    }
  },
  pageLifetimes: {
    show: function() {
      this.setData({
        pageShow: !0
      })
    },
    hide: function() {
      this.setData({
        pageShow: !1
      })
    }
  },
  methods: {
    jumpNews: function() {
      wx.navigateTo({
        url: "/page/home/news/index/index?wxrefid=2000140212&channel=shouye"
      }), r.ev("page/home/index/index", 2e3, "首页顶部消息icon", "^点击^", u, "公共")
    },
    clickAISearch: function() {
      var e = a.commonVm.storage.chengxinAIUrlA;
      wx.homeUtil.navigateTo({
        url: e || "/page/techcenter/sub/deepTrip-trans/index/index?entranceId=5017454&wxrefid=2000417950"
      });
      var t = this.data.redList2 || [];
      if (t.length > 0) {
        var i = wx.homeUtil.commonVm.storage.searchAIKeys || [],
          o = t[0].SubCacheKey;
        t[0].SubscriptShow && o && -1 == i.indexOf(o) && (t[0].Subscript = 0, this.setData({
          redList2: t
        }), i.push(o), wx.homeUtil.commonVm.setStorage({
          searchAIKeys: i
        }))
      }
      var c = wx.homeUtil.getParent(),
        n = c.data.active;
      if (1 == n) {
        var s = c.data.flightActive;
        1 == s && (n = 5), 2 == s && (n = 23), 3 == s && (n = 27)
      } else if (2 == n) {
        var l = c.data.busActive;
        1 == l && (n = 4), 2 == l && (n = 25), 3 == l && (n = 41), 4 == l && (n = 42)
      } else 3 == n ? n = a.hotelVm.getTab().tab : 33 == n && (n = 33);
      var d = h[n + ""];
      r.ev("page/home/index/index", 2e3, "顶部AI入口", "^点击^当前项目:".concat(d, "^"), u, "点击")
    },
    setSearchWidth: function() {
      try {
        var e = wx.tcUtil.getSystemInfoSync().screenWidth,
          t = this.data.searchNewWidth;
        t = (.952 * e - e / 375 * 40) / e * 100 + "vw", this.setData({
          searchNewWidth: t
        })
      } catch (e) {}
    },
    clickBigSearch: function() {
      var e = this,
        i = wx.homeUtil.getParent(),
        o = this.preSearchHotelPrice(),
        c = o.hotelInDate,
        n = o.hotelOutDate;
      getApp().syncIgnoreDo(i, (function() {
        var o = i.data,
          s = o.active,
          d = (o.hotelActive, o.sceneryActive, i.data.active);
        if (1 == d) {
          var m = i.data.flightActive;
          1 == m && (d = 5), 2 == m && (d = 23), 3 == m && (d = 27)
        } else if (2 == d) {
          var g = i.data.busActive;
          1 == g && (d = 4), 2 == g && (d = 25), 3 == g && (d = 41), 4 == g && (d = 42)
        } else 3 == d ? d = a.hotelVm.getTab().tab : 33 == d && (d = 33);
        var p = h[d + ""],
          v = e.data._searchDefault;
        wx.navigateTo({
          url: "/page/common/search/search?txt=".concat(v.title || "", "&url=").concat(v.url || "", "&type=").concat(v.type || "", "&tag=").concat(v.tag || "", "&tabid=").concat(d, "&pjId=").concat(v.pjId || "", "&globalShowTag=").concat(v.globalShowTag, "&sinkShowTag=").concat(v.sinkShowTag, "&hotelInDate=").concat(c || "", "&hotelOutDate=").concat(n || "")
        }), r.ev(l, 2e3, "一框搜", "^首页搜索点击^项目：" + p, u, "公共"), 3 == s && a.hotelVm.ubtEvent({
          category: "国内酒店-首页",
          label: "大搜",
          value: t({}, a.hotelVm.eLocationType()),
          ch: "index_search"
        })
      })), a.commonVm.requestData({
        url: "https://wx.17u.cn/homemarketapi/search/searchinit",
        method: "POST",
        data: {},
        success: function(e) {},
        fail: function(e) {},
        complete: function() {}
      })
    },
    jumpDetailSearch: function() {
      var e = this.data._searchDefault;
      e.url ? wx.homeUtil.navigateTo({
        url: decodeURIComponent(e.url || "")
      }) : this.clickBigSearch(), r.ev(l, 2e3, "/homesearchclick", e.tag || "", "search", "13")
    },
    swiperSearchChange: function(e) {
      var t = e.detail.current,
        a = this.data.list[t] || {},
        i = {
          title: a.title || "",
          url: encodeURIComponent(a.jumpUrl || ""),
          type: a.jumpType,
          tag: a.tag,
          pjId: a.business,
          globalShowTag: a.tag
        };
      Object.assign(this.data._searchDefault, i), r.ev(l, 2e3, "/defjump/show", a.tag || "", "search", "13")
    },
    _bigSearchRecommend: function() {
      var e = this;
      this.setData({
        searchAuto: !1
      }), this.searchGetLocationInfo().then((function(t) {
        var o, n = t || a._wx.getStorageSync("commonLocationCache") || {};
        (null === (o = n) || void 0 === o || !o.times || Date.now() - n.times > 18e5) && (n = {});
        var s = n.data || {};
        try {
          a.commonVm.mitt.emit("train_rentalCar_continue", s), a.commonVm.mitt.emit("train_rentalCar_once", s), a.commonVm.mitt.emit("tabbar_openxcx_continue", s)
        } catch (t) {}
        var h = wx.homeUtil.getParent(),
          u = h.data.active;
        if (1 == u) {
          var d = h.data.flightActive;
          1 == d && (u = 5), 2 == d && (u = 23), 3 == d && (u = 27)
        } else if (2 == u) {
          var m = h.data.busActive;
          1 == m && (u = 4), 2 == m && (u = 25), 3 == m && (u = 41), 4 == m && (u = 42)
        } else 3 == u && (u = a.hotelVm.getTab().tab);
        if (e.data._firstSearchRecommend) {
          var g = a._wx.getStorageSync("search-default-firstTimes") || 0,
            p = new Date((new Date).toLocaleDateString()).getTime();
          g && g > p && (e.data._firstSearchRecommend = !1), wx.setStorage({
            key: "search-default-firstTimes",
            data: Date.now()
          })
        }
        var v = {
            wgs84: "WGS84",
            gcj02: "GCJ02",
            bd09: "BD09"
          },
          f = !!i.globalData.diyIsClosed;
        c.getOpenid((function(t) {
          a.commonVm.requestData({
            canDowngrade: !0,
            pagePath: "page/home/index/index",
            url: "https://wx.17u.cn/homemarketapi/search/recommend",
            method: "POST",
            canDomainDemotion: !0,
            data: {
              tabId: u,
              openId: t,
              unionId: wx.tcUtil.getUser().unionId,
              cityId: s.Id || (s.TcLocation || {}).id ? "" : wx.tcUtil.get(getApp(), "globalData.homeTrain.storage.trainStartCity.cityId", ""),
              locCId: s.Id || (s.TcLocation || {}).id || "",
              locationCity: s.Id || (s.TcLocation || {}).id || "",
              lat: s.latitude || "",
              lon: s.longitude || "",
              coordType: v[s.locType] || "",
              xcxVersion: i.appVersion,
              sortBytime: "true",
              os: i.globalData.comSystemInfo.system,
              deviceId: "",
              personalsearch: f || !1,
              isFirst: e.data._firstSearchRecommend
            },
            success: function(t) {
              var a = wx.tcUtil.get(t, "data.Data.data", {});
              a.records && a.records.length && (e.data._searchDefault = {
                title: a.records[0].title || "",
                url: encodeURIComponent(a.records[0].jumpUrl || ""),
                type: a.records[0].jumpType,
                tag: a.records[0].tag,
                pjId: a.records[0].business,
                globalShowTag: a.records[0].tag
              }, e.setData({
                list: a.records,
                searchDuration: 1,
                searchAuto: a.records.length > 1
              }), wx.nextTick && wx.nextTick((function() {
                e.setData({
                  searchCurrent: 0,
                  searchDuration: 500
                })
              })), r.ev(l, 2e3, "/defjump/show", e.data._searchDefault.tag || "", "search", "13")), r.ev(l, 2e3, "/homesearchshow", a.dataPoints && a.dataPoints.showTag || "搜索交通/酒店/景点等", "search", "13")
            }
          })
        }))
      }))
    },
    searchGetLocationInfo: function() {
      var e = this;
      return new Promise((function(t, a) {
        e.data._searchLocationInfo ? t && t(e.data._searchLocationInfo) : t && t(null)
      }))
    },
    preSearchHotelPrice: function() {
      var e, t, i, o = this,
        r = wx.homeUtil.getParent(),
        n = (null == r ? void 0 : r.data) || {},
        s = n.active,
        h = n.hotelActive,
        l = n.hdatecheck,
        u = n.ihotelDateObj,
        d = n.minsuDateObj,
        m = null == r || null === (e = r.selfData) || void 0 === e ? void 0 : e.zhDate,
        g = wx.getStorageSync("tongcheng.encryopenid"),
        p = wx.getStorageSync("tongcheng.aesUnionId"),
        v = wx.tcDate().format("YYYY-MM-DD"),
        f = wx.tcDate(v).add(1, "day").format("YYYY-MM-DD");
      if (3 == s) switch (Number(h)) {
        case 0:
          v = (null == l ? void 0 : l.indate) || "", f = (null == l ? void 0 : l.backdate) || "";
          break;
        case 1:
          v = (null == u || null === (t = u.indate) || void 0 === t ? void 0 : t.value) || "", f = (null == u || null === (i = u.outdate) || void 0 === i ? void 0 : i.value) || "";
          break;
        case 2:
          v = m || "", f = m || "";
          break;
        case 3:
          v = (null == d ? void 0 : d.indate) || "", f = (null == d ? void 0 : d.backdate) || ""
      }
      try {
        v = wx.tcDate(new Date(v)).format("YYYY-MM-DD"), f = wx.tcDate(new Date(f)).format("YYYY-MM-DD")
      } catch (r) {
        console.log(r), v = wx.tcDate().format("YYYY-MM-DD"), f = wx.tcDate(v).add(1, "day").format("YYYY-MM-DD")
      }
      return clearTimeout(this.preSearchHotelPriceTimer), this.preSearchHotelPriceTimer = setTimeout((function() {
        clearTimeout(o.preSearchHotelPriceTimer), c.getUnionid((function(e, t, i, o) {
          a.commonVm.requestData({
            url: "https://wx.17u.cn/homemarketapi/hotelsearch/hotelpricelistpreload",
            method: "POST",
            data: {
              inDate: v,
              outDate: f,
              elCookie: a.hotelVm.getElCookie(),
              unionId: e,
              openId: t,
              encryOpenId: g,
              encryUnionId: p
            },
            success: function(e) {
              var t = wx.tcUtil.get(e, "data.Data", {});
              wx.setStorage({
                key: "hotelPreloadPriceData",
                data: t
              })
            },
            fail: function(e) {
              console.log("预请求酒店价格失败", e)
            },
            complete: function() {}
          })
        }))
      }), 500), {
        hotelInDate: v,
        hotelOutDate: f
      }
    }
  }
});