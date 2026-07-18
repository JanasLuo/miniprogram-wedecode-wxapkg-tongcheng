var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, c) {
        try {
          var i = t[a](c),
            o = i.value
        } catch (e) {
          return void r(e)
        }
        return i.done ? void e(o) : Promise.resolve(o).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.collectService = exports.CollectScene = exports.CollectState = void 0;
var r = function() {
    function e(e, t) {
      for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
      }
    }
    return function(t, r, n) {
      return r && e(t.prototype, r), n && e(t, n), t
    }
  }(),
  n = require("../../../mergeTraincommon/service/api/collect"),
  a = require("../../../mergeTraincommon/new/script/enum"),
  c = require("../../../mergeTraincommon/script/tUtil.js"),
  i = "https://file.40017.cn/trainwechat/miniapp/listv1/shopcart/",
  o = {
    A: {
      iconUrl: i + "icon-cart.png",
      iconCheckedUrl: i + "icon-cart-check.png"
    },
    B: {
      iconUrl: i + "icon-add.png",
      iconCheckedUrl: i + "icon-add-check.png"
    },
    C: {
      iconUrl: i + "icon-love.png",
      iconCheckedUrl: i + "icon-love-check.png"
    }
  },
  l = (exports.CollectState = {
    NotCollected: 0,
    Collected: 1
  }, exports.CollectScene = {
    TicketMonitor: 0,
    TicketAvailable: 1,
    SaleReminder: 2
  }, function() {
    function i() {
      (function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      })(this, i), this.collectCache = new Map
    }
    return r(i, [{
      key: "generateCacheKey",
      value: function(e, t, r, n, a) {
        return e + "_" + t + "_" + r + "_" + n + "_" + a
      }
    }, {
      key: "getCollectList",
      value: (l = t(e().mark((function t(r, a, c) {
        var i, o, l = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, (0, n.getCollectList)({
                departStationCode: r,
                arriveStationCode: a,
                departDate: c
              });
            case 3:
              if (i = e.sent, !Array.isArray(i.list)) {
                e.next = 9;
                break
              }
              return o = new Map, i.list.forEach((function(e) {
                if (e.trainCode) {
                  var t = l.generateCacheKey(e.departStationCode, e.arriveStationCode, e.departTime, e.arriveTime, e.trainCode);
                  o.set(t, e.id)
                }
              })), this.collectCache.set(c, o), e.abrupt("return", {
                list: i.list,
                totalCount: i.totalCount || i.list.length || 0
              });
            case 9:
              return e.abrupt("return", {
                list: [],
                totalCount: 0
              });
            case 12:
              return e.prev = 12, e.t0 = e.catch(0), e.abrupt("return", {
                list: [],
                totalCount: 0
              });
            case 15:
            case "end":
              return e.stop()
          }
        }), t, this, [
          [0, 12]
        ])
      }))), function(e, t, r) {
        return l.apply(this, arguments)
      })
    }, {
      key: "getTrainCollectId",
      value: function(e, t, r, n, a, c) {
        var i = this.generateCacheKey(e, t, r, n, a);
        return this.collectCache.has(c) && this.collectCache.get(c).get(i) || null
      }
    }, {
      key: "isTrainCollected",
      value: function(e, t, r, n, a, c) {
        return null !== this.getTrainCollectId(e, t, r, n, a, c)
      }
    }, {
      key: "addCollect",
      value: function() {
        var r = t(e().mark((function t(r, a) {
          var c;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.prev = 0, e.next = 3, (0, n.addCollect)(r);
              case 3:
                if (c = e.sent, a && Object.assign(a, c || {}), !c || !c.result) {
                  e.next = 9;
                  break
                }
                return e.next = 8, this.getCollectList(r.departStationCode, r.arriveStationCode, r.departDate);
              case 8:
                return e.abrupt("return", !0);
              case 9:
                return e.abrupt("return", !1);
              case 12:
                return e.prev = 12, e.t0 = e.catch(0), e.abrupt("return", !1);
              case 15:
              case "end":
                return e.stop()
            }
          }), t, this, [
            [0, 12]
          ])
        })));
        return function(e, t) {
          return r.apply(this, arguments)
        }
      }()
    }, {
      key: "deleteCollect",
      value: function() {
        var r = t(e().mark((function t(r, a, c, i, o, l, u) {
          var s;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (e.prev = 0, r || (r = this.getTrainCollectId(a, c, i, o, l, u)), r) {
                  e.next = 4;
                  break
                }
                return e.abrupt("return", !1);
              case 4:
                return e.next = 6, (0, n.cancelCollect)({
                  id: r
                });
              case 6:
                if (!(s = e.sent) || !s.result) {
                  e.next = 11;
                  break
                }
                return e.next = 10, this.getCollectList(a, c, u);
              case 10:
                return e.abrupt("return", !0);
              case 11:
                return e.abrupt("return", !1);
              case 14:
                return e.prev = 14, e.t0 = e.catch(0), e.abrupt("return", !1);
              case 17:
              case "end":
                return e.stop()
            }
          }), t, this, [
            [0, 14]
          ])
        })));
        return function(e, t, n, a, c, i, o) {
          return r.apply(this, arguments)
        }
      }()
    }, {
      key: "clearCache",
      value: function(e) {
        return e ? void this.collectCache.delete(e) : void this.collectCache.clear()
      }
    }, {
      key: "clearAllCache",
      value: function() {
        this.collectCache.clear()
      }
    }, {
      key: "getCollectIconConfig",
      value: function() {
        var e = c.getGlobalTrainData("shopCartAB") || "";
        return o[e] || {
          iconUrl: "",
          iconCheckedUrl: ""
        }
      }
    }, {
      key: "showCollect",
      value: function(e) {
        var t = e.SaleFlag;
        return !!c.getGlobalTrainData("listCollectSwitch") && (0 !== (e.ticketstatus || []).length && -1 === [a.LimiterSaleState.Stop, a.LimiterSaleState.Shutdown].indexOf(t))
      }
    }]), i;
    var l
  }()),
  u = exports.collectService = new l;
exports.default = u;