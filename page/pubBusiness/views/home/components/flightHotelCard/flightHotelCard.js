var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function o(i, r) {
        try {
          var d = e[i](r),
            n = d.value
        } catch (t) {
          return void a(t)
        }
        return d.done ? void t(n) : Promise.resolve(n).then((function(t) {
          o("next", t)
        }), (function(t) {
          o("throw", t)
        }))
      }("next")
    }))
  }
}

function a(t) {
  return ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][(0, s.default)(t).day()]
}

function o(t) {
  return (0, s.default)(t).isSame((0, s.default)(), "day")
}
var i, r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var o in a) Object.prototype.hasOwnProperty.call(a, o) && (t[o] = a[o])
    }
    return t
  },
  d = require("../../../../config"),
  n = require("../../../../util/dayjs"),
  s = (i = n) && i.__esModule ? i : {
    default: i
  },
  c = require("../../../../util/storage"),
  u = require("../../../../util/tool"),
  l = require("../../../../util/wrapConfig"),
  p = require("../util");
Component((0, l.wrapComponentConfig)({
  properties: {
    locationCity: {
      type: Object,
      value: {}
    },
    locationType: {
      type: Number,
      value: 1
    },
    config: {
      type: Object,
      value: {},
      observer: function(t) {
        this.setData({
          btnTip: t.tabTip || {}
        })
      }
    },
    isAgent: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    depCityName: "",
    depCityId: "",
    depPortName: "",
    depPortCode: "",
    destCityName: "",
    destCityId: "",
    destPortName: "",
    destPortCode: "",
    checkInMonth: "",
    checkInDay: "",
    checkInLabel: "",
    checkOutMonth: "",
    checkOutDay: "",
    checkOutDate: "",
    checkOutLabel: "",
    startDate: "",
    endDate: "",
    nights: 0,
    room: 1,
    adult: 2,
    child: 0,
    showCityPop: !1,
    cityPopType: "dep",
    showCalendar: !1,
    calendarDefaultDate: [],
    calendarTopText: {
      start: "出发",
      end: "返回"
    },
    showScaler: !1,
    hasInit: !1
  },
  observers: {
    locationCity: function(t) {
      this.changeDepData()
    },
    "startDate, endDate": function(t, e) {
      var a = (0, s.default)(t).valueOf(),
        o = (0, s.default)(e).valueOf();
      this.setData({
        calendarDefaultDate: [a, o]
      }), this.getDate()
    }
  },
  lifetimes: {
    attached: function() {
      this.init()
    }
  },
  pageLifetimes: {
    show: function() {
      this.init()
    }
  },
  methods: {
    init: function() {
      var t = (0, c.getStorageSync)("dpSearch") || {},
        e = t.depCityName,
        a = void 0 === e ? "" : e,
        o = t.depCityId,
        i = void 0 === o ? "" : o,
        r = t.depPortName,
        d = void 0 === r ? "" : r,
        n = t.depPortCode,
        u = void 0 === n ? "" : n,
        l = t.destCityName,
        p = void 0 === l ? "" : l,
        h = t.destCityId,
        m = void 0 === h ? "" : h,
        f = t.destPortName,
        y = void 0 === f ? "" : f,
        C = t.destPortCode,
        D = void 0 === C ? "" : C,
        v = t.room,
        P = void 0 === v ? 1 : v,
        N = t.adult,
        g = void 0 === N ? 2 : N,
        b = t.child,
        w = void 0 === b ? 0 : b,
        I = t.startDate,
        k = void 0 === I ? "" : I,
        S = t.endDate,
        T = void 0 === S ? "" : S,
        M = (0, s.default)(),
        Y = k && (0, s.default)(k),
        O = T && (0, s.default)(T),
        q = !Y || Y.isBefore(M) ? M : Y,
        U = O && O.isBefore(M) ? M.add(3, "day") : O;
      this.setData({
        depCityName: a,
        depCityId: i,
        depPortName: d,
        depPortCode: u,
        destCityName: p,
        destCityId: m,
        destPortName: y,
        destPortCode: D,
        room: P,
        adult: g,
        child: w,
        startDate: q.format("YYYY-MM-DD"),
        endDate: U && U.format("YYYY-MM-DD")
      })
    },
    changeDepData: function() {
      var a = this;
      return e(t().mark((function e() {
        var o, i, r, n, s, l, p, h, m, f, y, C, D, v, P;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (o = a.data, i = o.locationCity, r = o.hasInit, s = (n = i || {}).cid, l = n.cname, s && l) {
                t.next = 4;
                break
              }
              return t.abrupt("return");
            case 4:
              if (p = (0, c.getStorageSync)("dpSearch") || {}, h = p.depCityName, m = void 0 === h ? "" : h, f = p.depCityId, y = void 0 === f ? "" : f, r || !m || !y) {
                t.next = 8;
                break
              }
              return a.setData({
                hasInit: !0
              }), t.abrupt("return");
            case 8:
              return t.next = 10, (0, u.djRequest)({
                method: "POST",
                url: d.baseURL + "/vacation/webapp/getCityAirport",
                data: [{
                  cityName: l,
                  cityId: s
                }]
              });
            case 10:
              C = t.sent, D = (C || [])[0] || {}, v = D.airports, P = D.nearAirports, v && v.length ? a.setData({
                depCityName: l,
                depCityId: s,
                depPortName: "",
                depPortCode: "",
                hasInit: !0
              }) : P && P.length ? a.setData({
                depCityName: P[0].name,
                depCityId: P[0].id,
                depPortName: P[0].portName,
                depPortCode: P[0].portCode,
                hasInit: !0
              }) : a.setData({
                depCityName: "",
                depCityId: "",
                depPortName: "",
                depPortCode: "",
                hasInit: !0
              });
            case 13:
            case "end":
              return t.stop()
          }
        }), e, a)
      })))()
    },
    onSelectDep: function() {
      this.setData({
        showCityPop: !0,
        cityPopType: "dep"
      }), (0, p.track)({
        label: "机酒一起订组件选择出发地"
      })
    },
    onSelectDest: function() {
      this.setData({
        showCityPop: !0,
        cityPopType: "dest"
      }), (0, p.track)({
        label: "机酒一起订组件选择目的地"
      })
    },
    onCityPopUpdate: function(t) {
      this.setData({
        showCityPop: t.detail.show
      })
    },
    onCitySelect: function(t) {
      var e = t.detail;
      "dep" === this.data.cityPopType ? this.setData({
        depCityName: e.depCityName || "",
        depCityId: e.depCityId || "",
        depPortName: e.depPortName || "",
        depPortCode: e.depPortCode || ""
      }) : this.setData({
        destCityName: e.destCityName || "",
        destCityId: e.destCityId || "",
        destPortName: e.destPortName || "",
        destPortCode: e.destPortCode || ""
      })
    },
    onSelectDate: function() {
      this.setData({
        showCalendar: !0
      }), (0, p.track)({
        label: "机酒一起订组件选择日期"
      })
    },
    onCalendarConfirm: function(t) {
      var e = t.detail.date;
      Array.isArray(e) && 2 === e.length && this.setData({
        startDate: e[0] || "",
        endDate: e[1] || ""
      })
    },
    getDate: function() {
      var t = this.data,
        e = t.startDate,
        i = t.endDate,
        r = e ? (0, s.default)(e).format("YYYY-MM-DD") : "",
        d = i ? (0, s.default)(i).format("YYYY-MM-DD") : "",
        n = {};
      r && (n.checkInMonth = (0, s.default)(r).format("M"), n.checkInDay = (0, s.default)(r).format("D"), n.checkInLabel = o(r) ? "今天" : a(r)), d && (n.checkOutMonth = (0, s.default)(d).format("M"), n.checkOutDay = (0, s.default)(d).format("D"), n.checkOutLabel = o(d) ? "今天" : a(d)), r && d && (n.nights = function(t, e) {
        return Math.ceil((0, s.default)(e).diff((0, s.default)(t), "day", !0))
      }(r, d)), this.setData(n)
    },
    onCalendarUpdate: function(t) {
      this.setData({
        showCalendar: t.detail.show
      })
    },
    onSelectRoom: function() {
      this.setData({
        showScaler: !0
      }), (0, p.track)({
        label: "机酒一起订组件选择人数"
      })
    },
    onScalerConfirm: function(t) {
      var e = t.detail,
        a = e.room,
        o = e.adult,
        i = e.child;
      this.setData({
        room: a,
        adult: o,
        child: i
      })
    },
    onScalerUpdate: function(t) {
      this.setData({
        showScaler: t.detail.show
      })
    },
    showToast: function(t) {
      wx.showToast({
        title: t,
        icon: "none",
        duration: 2e3
      })
    },
    onSearch: function() {
      var t = this.data,
        e = t.depCityName,
        a = t.depCityId,
        o = t.depPortName,
        i = t.depPortCode,
        d = t.destCityName,
        n = t.destCityId,
        s = t.destPortName,
        l = t.destPortCode,
        h = t.room,
        m = t.adult,
        f = t.child,
        y = t.startDate,
        C = t.endDate;
      if (a)
        if (n)
          if (a != n)
            if (C) {
              var D = {
                  depCityName: e,
                  depCityId: a,
                  depPortName: o,
                  depPortCode: i,
                  destCityName: d,
                  destCityId: n,
                  destPortName: s,
                  destPortCode: l,
                  startDate: y,
                  endDate: C,
                  room: h,
                  adult: m,
                  child: f
                },
                v = (0, u.setUrlParams)("/tourism/th/resource", r({}, D, {
                  refid: "2000837375",
                  qdid: "qlUr0MPdk"
                }));
              (0, c.setStorageSync)("dpSearch", D, 12096e5), (0, p.track)({
                label: "查询机机酒一起订",
                value: {
                  adult: m,
                  kid: f,
                  room: h,
                  src: e,
                  destinationcity: d,
                  departime: y,
                  returntime: C,
                  ticket: "comeback"
                }
              }), this.data.isAgent ? this.toAgent(D) : ((0, u.openUrl)(v), this.triggerEvent("submit", {
                tabType: this.data.config.tabType
              }))
            } else this.showToast("请选择返回日期");
      else this.showToast("出发地和目的地不可以相同");
      else this.showToast("请选择目的地");
      else this.showToast("请选择出发地")
    },
    toAgent: function(a) {
      var o = this;
      return e(t().mark((function e() {
        var i, r, n, s, c, l, p, h, m, f, y;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = a.depCityName, r = a.destCityName, n = a.startDate, s = a.endDate, c = a.room, l = a.adult, p = a.child, t.next = 3, (0, u.djRequest)({
                method: "POST",
                data: {
                  entranceName: "dpSearch",
                  meta: {
                    depCityName: i,
                    destCityName: r,
                    startDate: n,
                    endDate: s,
                    room: c,
                    adult: l,
                    child: p
                  }
                },
                url: d.baseURL + "/vacation/webapp/agent/stash"
              });
            case 3:
              h = t.sent, m = h.entranceName, f = h.shoptoken, y = (0, u.setUrlParams)("/tourism/agents", {
                entranceName: m,
                shoptoken: f,
                refid: "2000948852",
                modid: "q4CitEznY"
              }), (0, u.openUrl)(y), o.triggerEvent("submit", {
                tabType: o.data.config.tabType
              });
            case 8:
            case "end":
              return t.stop()
          }
        }), e, o)
      })))()
    },
    onServiceClick: function(t) {
      (0, p.track)({
        label: "机酒一起订组件文案"
      });
      var e = t.currentTarget.dataset.item.jumpUrl;
      e && (0, u.openUrl)(e)
    }
  }
}));