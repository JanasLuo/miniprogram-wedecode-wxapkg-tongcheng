var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function r(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function n(a, i) {
        try {
          var u = e[a](i),
            o = u.value
        } catch (t) {
          return void r(t)
        }
        return u.done ? void t(o) : Promise.resolve(o).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n])
    }
    return t
  },
  a = require("../../../../../utils/proxy"),
  i = e(require("../../../../../utils/api")),
  u = e(require("../../../../../utils/navigation")),
  o = require("../../../../../utils/index"),
  s = require("../../../../../utils/promise"),
  l = e(require("../../../../../utils/User"));
wx.tn.regeneratorRuntime;
(0, a.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    guestCityId: {
      type: String,
      value: ""
    },
    fewResults: {
      type: Number,
      value: 0
    },
    _tabIndex: {
      type: Number,
      value: -1
    },
    listType: {
      type: String,
      value: "list"
    },
    listIndex: {
      type: Number,
      value: -1
    },
    _locationInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    hotelList: [],
    listUrl: ""
  },
  _task: null,
  lifetimes: {
    ready: function() {
      this.getHotelList()
    },
    detached: function() {
      this._task && this._task.cancel()
    }
  },
  methods: {
    getHotelParam: function() {
      var e = this;
      return r(t().mark((function r() {
        var n, a, i, u, o, s, c, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = e.data._locationInfo || {}, a = n.cityId, i = n.longitude, u = n.latitude, o = e.data, s = o.guestCityId, c = o.fewResults, t.next = 4, l.default.getUnionid();
            case 4:
              return d = t.sent, t.abrupt("return", {
                unionId: d,
                locCityId: a,
                lon: i,
                lat: u,
                cityId: s || "",
                tabId: e.data._tabIndex,
                recommendResource: "recommend" === e.data.listType ? 1 : 0,
                fewResults: void 0 !== c ? Number(c) : 0
              });
            case 6:
            case "end":
              return t.stop()
          }
        }), r, e)
      })))()
    },
    getHotelList: function() {
      var e = this;
      return r(t().mark((function r() {
        var a, u, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, e.getHotelParam();
            case 2:
              return a = t.sent, t.prev = 3, u = i.default.hotelBooking({
                params: a
              }), e._task = (0, s.createCancelablePromise)(u), t.next = 8, e._task;
            case 8:
              l = t.sent, e._task = null, 200 === l.StateCode && l.Body && e.setData({
                hotelList: l.Body.hotelList && l.Body.hotelList.map((function(t) {
                  return n({}, t, {
                    imgUrl: (0, o.newSetImageSize)(t.imgUrl, "390x")
                  })
                })) || [],
                listUrl: l.Body.listUrl || ""
              }), t.next = 16;
              break;
            case 13:
              t.prev = 13, t.t0 = t.catch(3), console.log("获取酒店数据失败", t.t0);
            case 16:
            case "end":
              return t.stop()
          }
        }), r, e, [
          [3, 13]
        ])
      })))()
    },
    navigateToHotelList: function() {
      u.default.go({
        url: this.data.listUrl || ""
      })
    },
    navigateToHotelDetail: function(t) {
      var e = (t.currentTarget.dataset || {}).item;
      e && e.url && u.default.go({
        url: e.url
      })
    }
  }
});