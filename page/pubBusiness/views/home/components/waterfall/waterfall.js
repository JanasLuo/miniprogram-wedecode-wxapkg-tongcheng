var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function i(r, a) {
        try {
          var s = t[r](a),
            o = s.value
        } catch (e) {
          return void n(e)
        }
        return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}
var n = require("../../../../config"),
  i = require("../../../../util/tool"),
  r = require("../../../../util/wrapConfig");
Component((0, r.wrapComponentConfig)({
  properties: {
    locationCity: {
      type: Object,
      value: {},
      observer: function(e, t) {
        (e && e.cid) != (t && t.cid) && this.init()
      }
    },
    gpsCity: {
      type: Object,
      value: {}
    },
    privateStrategy: {
      type: Object,
      value: {}
    },
    lowerTime: {
      type: Number,
      value: 0,
      observer: function(e, t) {
        var n = this,
          i = this.data,
          r = i.isEnd,
          a = i.pageNo,
          s = i.loading;
        e === t || r || s || this.setData({
          pageNo: a + 1
        }, (function() {
          n.getFeeds()
        }))
      }
    }
  },
  data: {
    jumpQuery: {
      refid: "2000436000",
      qdid: "q09F9YNAF",
      prmid: "pzo4jjV0Y"
    },
    loading: !0,
    pageNo: 1,
    pageSize: 30,
    isEnd: !1,
    feedList: [{
      type: "left",
      list: []
    }, {
      type: "right",
      list: []
    }],
    allList: [],
    rankMap: {
      ad: 0,
      195: 0,
      186: 0,
      194: 0,
      193: 0,
      200: 0
    },
    columnHeights: []
  },
  observers: {
    feedList: function(e, t) {
      this.setData({
        allList: e.flatMap((function(e) {
          return e.list
        }))
      })
    }
  },
  methods: {
    init: function() {
      var e = this;
      this.setData({
        pageNo: 1,
        isEnd: !1,
        rankMap: {
          ad: 0,
          195: 0,
          186: 0,
          194: 0,
          193: 0,
          200: 0
        },
        feedList: [{
          type: "left",
          list: []
        }, {
          type: "right",
          list: []
        }]
      }, (function() {
        e.getFeeds()
      }))
    },
    getFeeds: function() {
      var r = this;
      return t(e().mark((function t() {
        var a, s, o, c, u, l, p, f, d, h, v, g, m, y, b, x, C, k, w, L, H, D, N, S, j;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return r.setData({
                loading: !0
              }), a = r.data, s = a.locationCity, o = a.gpsCity, c = a.pageNo, u = a.pageSize, l = a.rankMap, p = a.feedList, f = a.allList, d = o.lat, h = void 0 === d ? "" : d, v = o.lon, g = void 0 === v ? "" : v, e.next = 5, (0, i.djRequest)({
                method: "POST",
                url: n.baseURL + "/vacation/webapp/home/feeds",
                data: {
                  locationCityId: o.cid,
                  selectCityId: s.cid,
                  lat: h,
                  lon: g,
                  pageNo: c,
                  pageSize: u
                }
              });
            case 5:
              for (m = e.sent, y = m || [], b = [], x = [], C = !0, k = !1, w = void 0, e.prev = 12, L = function() {
                  var e = D.value;
                  f.find((function(t) {
                    return t.resId === e.resId
                  })) ? b.push(e) : (e.rank = ++l[e.productType], 193 == e.productType && (e.portCityId = s.cid), x.push(e))
                }, H = y[Symbol.iterator](); !(C = (D = H.next()).done); C = !0) L();
              e.next = 21;
              break;
            case 17:
              e.prev = 17, e.t0 = e.catch(12), k = !0, w = e.t0;
            case 21:
              e.prev = 21, e.prev = 22, !C && H.return && H.return();
            case 24:
              if (e.prev = 24, !k) {
                e.next = 27;
                break
              }
              throw w;
            case 27:
              return e.finish(24);
            case 28:
              return e.finish(21);
            case 29:
              N = b.length >= y.length / 2 || c >= 13 || y.length <= 15, x.length > 1 && (S = x.filter((function(e, t) {
                return t % 2 == 0
              })), j = x.filter((function(e, t) {
                return t % 2 == 1
              })), p[0].list = p[0].list.concat(S), p[1].list = p[1].list.concat(j)), r.setData({
                loading: !1,
                feedList: p,
                isEnd: N,
                rankMap: l
              }, r.fixContentHeight);
            case 32:
            case "end":
              return e.stop()
          }
        }), t, r, [
          [12, 17, 21, 29],
          [22, , 24, 28]
        ])
      })))()
    },
    fixContentHeight: function() {
      var n = this;
      return t(e().mark((function i() {
        var r, a, s, o;
        return e().wrap((function(i) {
          for (;;) switch (i.prev = i.next) {
            case 0:
              return i.next = 2, n.getColumnHeights();
            case 2:
              if (r = n.data, a = r.columnHeights, s = r.feedList, r.isEnd, !(350 > Math.abs(a[0] - a[1]))) {
                i.next = 6;
                break
              }
              return i.abrupt("return");
            case 6:
              o = [], a[0] > a[1] ? (o = s[0].list.slice(-3), s[0].list = s[0].list.slice(0, -3)) : (o = s[1].list.slice(-3), s[1].list = s[1].list.slice(0, -3)), n.setData({
                feedList: s
              }, t(e().mark((function t() {
                var i, r, a, s, c, u, l, p, f;
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      i = !0, r = !1, a = void 0, e.prev = 3, s = o[Symbol.iterator]();
                    case 5:
                      if (i = (c = s.next()).done) {
                        e.next = 15;
                        break
                      }
                      return u = c.value, e.next = 9, n.getColumnHeights();
                    case 9:
                      l = n.data, p = l.columnHeights, f = l.feedList, p[0] > p[1] ? f[1].list.push(u) : f[0].list.push(u), n.setData({
                        feedList: f
                      });
                    case 12:
                      i = !0, e.next = 5;
                      break;
                    case 15:
                      e.next = 21;
                      break;
                    case 17:
                      e.prev = 17, e.t0 = e.catch(3), r = !0, a = e.t0;
                    case 21:
                      e.prev = 21, e.prev = 22, !i && s.return && s.return();
                    case 24:
                      if (e.prev = 24, !r) {
                        e.next = 27;
                        break
                      }
                      throw a;
                    case 27:
                      return e.finish(24);
                    case 28:
                      return e.finish(21);
                    case 29:
                    case "end":
                      return e.stop()
                  }
                }), t, n, [
                  [3, 17, 21, 29],
                  [22, , 24, 28]
                ])
              }))));
            case 9:
            case "end":
              return i.stop()
          }
        }), i, n)
      })))()
    },
    getColumnHeights: function() {
      var e = this;
      return new Promise((function(t) {
        wx.nextTick((function() {
          e.createSelectorQuery().selectAll(".list-v").boundingClientRect((function(n) {
            e.setData({
              columnHeights: n.map((function(e) {
                return e.height || 0
              }))
            }, t)
          })).exec()
        }))
      }))
    }
  }
}));