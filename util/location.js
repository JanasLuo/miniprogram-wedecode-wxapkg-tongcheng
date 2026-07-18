function t() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    e = arguments[1],
    o = null,
    i = void 0 === t.timeout ? 30 : parseInt(t.timeout, 10) || 0;
  void 0 === e && (i = 0), i && (o = setTimeout((function() {
    a({}, t)
  }), 1e3 * i));
  var c = t.callback;
  t.callback = function(t) {
    c && c(t), c = null, clearTimeout(o)
  }, wx.tcUtil.getLocation(r({}, t, {
    type: t && t.type || "wgs84",
    success: function(e) {
      t.getPoi ? t.callback({
        isOk: !0,
        res: e,
        type: e.type || t.type || "",
        locationApi: e.locationApi || ""
      }) : n(e.latitude, e.longitude, t, e.type || t.type || "", e.locationApi || "")
    },
    fail: function(e) {
      a(e, t)
    }
  }))
}

function e(t) {
  var e = getCurrentPages(),
    n = e[e.length - 1];
  wx.createSelectorQuery().select("#setting-id").boundingClientRect((function(e) {
    e ? (n.setData({
      showSetting: !0
    }), n.myEventListener = function(e) {
      (e = e.detail || {}).authSetting && e.authSetting["scope.userLocation"] ? f(t) : a(e, t)
    }) : wx.showModal({
      title: "微信授权",
      content: "为了给您提供身边的酒店、机场、车站等信息，需要获取位置信息",
      cancelText: "稍后设置",
      confirmText: "去设置",
      success: function(e) {
        e.confirm ? wx.openSetting({
          success: function(e) {
            e.authSetting && e.authSetting["scope.userLocation"] ? f(t) : a(e, t)
          }
        }) : a(e, t)
      },
      fail: function(e) {
        a(e, t)
      }
    })
  })).exec()
}

function a(t, e) {
  "[object Object]" === Object.prototype.toString.call(t) ? e.callback && e.callback(l.extend({}, g, t)) : e.callback && e.callback(g), e && "function" == typeof e.onGeoError && e.onGeoError(t)
}

function n(t, e, n, i, c) {
  var s = {},
    u = {},
    g = {},
    f = d.getAddress;
  if (n.isUseCar) {
    f = n.url || "https://wx.17u.cn/carbff/lbs/poi/newRecommend";
    var m = wx.tcUtil.getUser() || {},
      y = m.openId,
      h = m.unionId,
      b = m.encryOpenId,
      w = i.toUpperCase();
    Object.assign(s, {
      longitude: e,
      latitude: t,
      point_type: w || "GCJ02",
      need_best: !0,
      openId: y,
      unionId: h,
      encryOpenId: b
    }), u = {
      tcchannel: 852,
      tcunionid: h,
      tcopenid: y,
      tcuserid: h
    }
  }
  if (n.isBus) {
    f = "https://wx.17u.cn/xcxhomeapi/aggregator/index";
    var v = wx.tcUtil.getUser() || {},
      x = v.openId,
      C = v.unionId,
      U = v.encryOpenId;
    Object.assign(s, {
      apis: [{
        method: "bus_crossregeoaddress",
        data: {
          permanentLon: e,
          permanentLat: t,
          coordType: i || "gcj02"
        }
      }],
      data: {
        source: 0,
        openId: x,
        unionId: C,
        encryOpenId: U
      }
    })
  }
  l.requestData({
    method: n.isUseCar || n.isBus ? "POST" : "GET",
    url: f,
    canDomainDemotion: !0,
    data: r({}, s, {
      location: t + "," + e,
      coord_type: "gcj02" == i ? 5 : 1,
      loc_type: "gcj02" == i ? 5 : 1
    }),
    header: r({}, u, {
      sectoken: getApp().globalData.TCsectoken || ""
    }),
    timeout: 6e3,
    success: function(c) {
      if (n.isUseCar)
        if (n.callback && c.data && c.data.data) {
          var s = wx.tcUtil.get(c, "data.data"),
            u = (wx.tcUtil.get(c, "data.data.bestPoint", ""), wx.tcUtil.get(c, "data.data.recommend_station", "")),
            d = "";
          try {
            var p = u.bestPoiPosition || [];
            d = wx.tcUtil.get(u, "station_list[" + p[0] + "].poi_list[" + p[1] + "]", "")
          } catch (t) {}
          var f = wx.tcUtil.get(c, "data.data.no_entry_area", ""),
            m = "";
          try {
            var y = f.bestPoiPosition || [];
            m = wx.tcUtil.get(f, "station_list[" + y[0] + "].poi_list[" + y[1] + "]", "")
          } catch (t) {}
          var h = d || m || {};
          o(g = {
            latitude: s.lat || t,
            longitude: s.lon || e,
            Id: s.cityId,
            poiName: s.name,
            Name: s.cityName,
            spotTips: s.sub_tip || "",
            pickupSpot: h.name || "",
            _lat: h.latitude || "",
            _lng: h.longitude || "",
            lat: t,
            lng: e,
            locType: i || "wgs84",
            resData: s
          }, n.isUseCar, n.isBus), n.callback(g)
        } else {
          try {
            Object.assign(c.data, {
              lat: t,
              lng: e,
              locType: i || "wgs84"
            })
          } catch (t) {}
          a(c.data, n)
        }
      else if (n.isBus) {
        var b = wx.tcUtil.get(c, "data.Data.bus_crossregeoaddress");
        n.callback && b ? (o(g = r({
          locLat: t,
          locLng: e,
          Id: b.cityId,
          Name: b.cityName,
          locType: i || "wgs84"
        }, b), n.isUseCar, n.isBus), n.callback(g)) : a(c.data, n)
      } else n.callback && c.data && ((c.data.ZoneReturnFiled || {}).Name || c.data.result && c.data.result.address_component && (c.data.result.address_component.locality || c.data.result.address_component.city)) ? ((g = l.extend({
        latitude: t,
        longitude: e,
        locType: i || "wgs84",
        detail: c.data.result,
        Name: (c.data.ZoneReturnFiled || {}).Name || c.data.result.address_component.locality || c.data.result.address_component.city,
        TcLocation: c.data.TcLocation || {}
      }, c.data.ZoneReturnFiled || {})) && (g._time = Date.now()), o(g, n.isUseCar, n.isBus), getApp().globalData.locationInfo = g, n.callback(g)) : a(c.data, n)
    },
    fail: function(t) {
      a(t, n)
    },
    complete: function() {
      p || (p = require("./common.js"));
      var a = getCurrentPages(),
        n = "page/home/index/index";
      a && a.length && (n = a[a.length - 1].route);
      var o = "";
      g.detail && g.detail.poi_count && (o = wx.tcUtil.get(g, "detail.pois[0].category", "")), p.ev(n, 2e3, "定位", "成功^" + (g.Name || "") + "^" + (g.Id || "") + "^lat:" + t + "^lng:" + e + "^" + o + "^定位方式：" + (c ? "onchange" : "api") + "^", "微信同程入口-城市选择页-小程序", "公共定位")
    }
  })
}

function o(t, e, a) {
  m = e ? "useCarLocationCache" : a ? "busLocationCache" : "commonLocationCache", y.set(m, {
    times: (new Date).getTime(),
    data: t
  })
}

function i(t, e, a) {
  m = e ? "useCarLocationCache" : a ? "busLocationCache" : "commonLocationCache";
  var n = !1,
    o = y.get(m),
    i = (new Date).getTime();
  return ("number" == typeof t && Math.abs(i - o.times) < 1e3 * t || !0 === t) && (n = o.data), n
}
var c, r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (t[n] = a[n])
    }
    return t
  },
  s = require("./regenerator-runtime"),
  u = (c = s) && c.__esModule ? c : {
    default: c
  },
  l = require("util.js"),
  d = require("api.js"),
  p = "",
  g = {
    locationFail: !0
  },
  f = function() {
    var n = function(t) {
      return function() {
        var e = t.apply(this, arguments);
        return new Promise((function(t, a) {
          return function n(o, i) {
            try {
              var c = e[o](i),
                r = c.value
            } catch (t) {
              return void a(t)
            }
            return c.done ? void t(r) : Promise.resolve(r).then((function(t) {
              n("next", t)
            }), (function(t) {
              n("throw", t)
            }))
          }("next")
        }))
      }
    }(u.default.mark((function n(o) {
      var c, r, s;
      return u.default.wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            return c = wx.tcCommon.getPrivacyAuthorization, o.showPrivacy && (c = wx.tcCommon.showPrivacyAuthorization), n.next = 4, c().catch((function(t) {}));
          case 4:
            if ((r = n.sent) && r.agree) {
              n.next = 8;
              break
            }
            return a({
              noPrivacy: !0
            }, o), n.abrupt("return");
          case 8:
            if (!(s = i(o.cache, o.isUseCar, o.isBus))) {
              n.next = 13;
              break
            }
            return o.isUseCar || o.isBus || (getApp().globalData.locationInfo = s), o.callback && o.callback(s), n.abrupt("return");
          case 13:
            wx.getSetting({
              success: function(n) {
                var i = n.authSetting["scope.userLocation"];
                o.isAuthor ? i ? t(o, i) : a({}, o) : i || void 0 === i ? o.isNoInit && (o.isUseCar || o.isNewBus) && void 0 === i ? a({}, o) : t(o, i) : o.isNoInit && (o.isUseCar || o.isNewBus) ? a({}, o) : "function" == typeof o.onScopeUserLocationDenied ? o.onScopeUserLocationDenied(o) : e(o)
              },
              fail: function() {
                o.isAuthor ? a({}, o) : t(o, !1)
              }
            });
          case 14:
          case "end":
            return n.stop()
        }
      }), n, this)
    })));
    return function(t) {
      return n.apply(this, arguments)
    }
  }(),
  m = "commonLocationCache",
  y = {
    set: function(t, e) {
      wx.setStorage({
        key: t,
        data: e
      })
    },
    get: function(t, e) {
      return wx.getStorageSync(t) || {}
    },
    clear: function(t, e) {
      wx.setStorageSync(t, !1)
    }
  };
module.exports = {
  location: f
};