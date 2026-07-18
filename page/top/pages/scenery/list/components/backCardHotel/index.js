require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  if (Array.isArray(e)) {
    for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
    return r
  }
  return Array.from(e)
}

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(o, i) {
        try {
          var a = t[o](i),
            s = a.value
        } catch (e) {
          return void r(e)
        }
        return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  i = require("../../../../../utils/proxy"),
  a = require("../../../../../stores/index"),
  s = t(require("../../../../../utils/api")),
  c = t(require("../../../../../utils/navigation")),
  u = require("../../../../../utils/index"),
  l = (wx.tn.regeneratorRuntime, "recommendHotelList_HotelList"),
  f = "recommendHotelList_hotelShows";
(0, i.$Component)({
  properties: {
    sceneryInfo: {
      type: Object,
      value: {}
    },
    listIndex: {
      type: Number,
      value: -1
    }
  },
  data: {
    title: "",
    hotelList: [],
    hotelShow: 0
  },
  lifetimes: {
    attached: function() {
      var t = this;
      return n(e().mark((function r() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              t.hotelConfig = {
                diffScenicConfig: 0,
                hotelShowsConfig: 0
              }, t.handleHotelInfo();
            case 2:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    }
  },
  methods: {
    handleHotelInfo: function() {
      var t = this;
      return n(e().mark((function r() {
        var n, o, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, t.getUniformConfig();
            case 2:
              if (t.resetCacheIfNeeded(), n = t.data.sceneryInfo.resourceId || "", o = wx.getStorageSync("recommendHotelList_sceneryInfo") || [], i = wx.getStorageSync(f) || 0, !(!o.includes(n) && String(t.data.sceneryInfo.cityId) !== String((0, a.getListStore)().residentCityId))) {
                e.next = 13;
                break
              }
              if (o.push(n), !(o.length % t.hotelConfig.diffScenicConfig == 0 && o.length / t.hotelConfig.diffScenicConfig >= 1 && o.length / t.hotelConfig.diffScenicConfig <= t.hotelConfig.hotelShowsConfig && i < t.hotelConfig.hotelShowsConfig)) {
                e.next = 13;
                break
              }
              return e.next = 13, t.getHotelList();
            case 13:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    getUniformConfig: function() {
      var t = this;
      return n(e().mark((function r() {
        var n, o, i, s, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, a.getListStore)().getHotelConfig();
            case 2:
              if (e.t0 = e.sent, e.t0) {
                e.next = 5;
                break
              }
              e.t0 = {};
            case 5:
              n = e.t0, o = n.diffScenicConfig, i = void 0 === o ? 0 : o, s = n.hotelShowsConfig, c = void 0 === s ? 0 : s, t.hotelConfig = {
                diffScenicConfig: i,
                hotelShowsConfig: c
              };
            case 11:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    resetCacheIfNeeded: function() {
      var e = (new Date).toDateString();
      e != wx.getStorageSync("recommendHotelList_lastResetDate") && (wx.setStorageSync("recommendHotelList_sceneryInfo", []), wx.setStorageSync(l, []), wx.setStorageSync(f, 0), wx.setStorageSync("recommendHotelList_lastResetDate", e))
    },
    getHotelParams: function() {
      var e = (0, a.getListStore)(),
        t = e.locationInfo,
        r = e.cityId,
        n = e.activeTab,
        o = e.residentCityId,
        i = e.user,
        s = this.data.sceneryInfo;
      return {
        limitHotelIdList: wx.getStorageSync(l) || [],
        requestOrigin: 6,
        userKey: i && i.unionId || "",
        tab: n,
        selectCityId: r,
        locationCityId: t && t.cityId || "",
        liveCityId: o || "",
        lat: s && s.gLat || "",
        lon: s && s.gLon || "",
        userLat: t && t.latitude || "",
        userLon: t && t.longitude || "",
        resourceId: s && s.resourceId || "",
        resourceName: s && s.resourceName || ""
      }
    },
    getHotelList: function() {
      var t = this;
      return n(e().mark((function n() {
        var i, a, c, g, d, h, S, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, i = t.getHotelParams(), e.next = 4, s.default.getChannelRecommendHotelListAB({
                params: i
              });
            case 4:
              a = e.sent, c = wx.getStorageSync(f) || 0, g = wx.getStorageSync(l) || [], a && a.IsSucess && 200 === a.StateCode && a.Body && (c++, wx.setStorageSync(f, c), d = a.Body, h = d.resourceName, S = d.hotelList, m = void 0 === S ? [] : S, t.setData({
                title: h,
                hotelList: m.map((function(e) {
                  return o({}, e, {
                    imgUrl: (0, u.newSetImageSize)(e.imgUrl, "180x")
                  })
                })),
                hotelShow: c
              }), console.log("hotelList", t.data.hotelList), g.push.apply(g, r(m.filter((function(e) {
                return e && e.resourceId
              })).map((function(e) {
                return e && e.resourceId
              })))), wx.setStorageSync(l, g)), e.next = 13;
              break;
            case 10:
              e.prev = 10, e.t0 = e.catch(0), console.log("获取酒店列表失败", e.t0);
            case 13:
            case "end":
              return e.stop()
          }
        }), n, t, [
          [0, 10]
        ])
      })))()
    },
    navigateToHotelDetail: function(e) {
      var t = (e.currentTarget.dataset || {}).item;
      t && t.url && c.default.go({
        url: t.url
      })
    }
  }
});