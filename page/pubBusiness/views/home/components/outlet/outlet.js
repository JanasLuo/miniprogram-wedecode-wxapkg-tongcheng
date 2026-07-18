var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = require("../../../../config"),
  n = require("../../../../util/storage"),
  r = require("../../../../util/tool"),
  a = require("../../../../util/wrapConfig"),
  i = require("../util");
Component((0, a.wrapComponentConfig)({
  properties: {
    locationCity: {
      type: Object,
      value: {},
      observer: function(t, e) {
        (t && t.cid) != (e && e.cid) && this.initStores()
      }
    }
  },
  data: {
    loading: !0,
    storeData: {}
  },
  methods: {
    initStores: function() {
      var a = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, n) {
            return function r(a, i) {
              try {
                var o = e[a](i),
                  c = o.value
              } catch (t) {
                return void n(t)
              }
              return o.done ? void t(c) : Promise.resolve(c).then((function(t) {
                r("next", t)
              }), (function(t) {
                r("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function i() {
        var o, c, u, s, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a.setData({
                loading: !0,
                storeData: {}
              }), o = (0, n.getStorageSync)("poiLngLat") || {}, c = o.lon, u = o.lat, s = {
                cityId: a.data.locationCity.cid,
                newrf: "storeCount,nearestDistance"
              }, c && (s.longitude = c), u && (s.latitude = u), t.next = 8, (0, r.djRequest)({
                method: "POST",
                url: e.baseURL + "/vacation/webapp/outlet/nearbyStores",
                data: s
              });
            case 8:
              l = t.sent, a.setData({
                loading: !1,
                storeData: l || {}
              }, (function() {
                l && l.storeCount > 0 && a.doTrack("view")
              }));
            case 10:
            case "end":
              return t.stop()
          }
        }), i, a)
      })))()
    },
    doTrack: function(t) {
      var e = "门店区域",
        n = {
          distance: this.data.storeData.nearestDistance + "km"
        };
      "view" === t ? (0, i.track)({
        action: "view",
        label: e,
        value: n,
        observer: {
          dom: ".outlet-wrap"
        }
      }, this) : "click" === t && (0, i.track)({
        label: e,
        value: n
      })
    },
    onClick: function() {
      var t = (0, n.getStorageSync)("poiLngLat") || {},
        e = t.lon,
        a = t.lat,
        i = this.data.locationCity,
        o = "/journey/outletview/index?cityId=" + i.cid + "&cityName=" + i.cname + (e ? "&longitude=" + e : "") + (a ? "&latitude=" + a : "");
      this.doTrack("click"), (0, r.openUrl)(o)
    }
  }
}));