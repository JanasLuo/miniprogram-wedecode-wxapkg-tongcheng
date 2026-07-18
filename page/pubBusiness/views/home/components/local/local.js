var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t, e, i) {
  return e in t ? Object.defineProperty(t, e, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = i, t
}

function i(t) {
  if (Array.isArray(t)) {
    for (var e = 0, i = Array(t.length); e < t.length; e++) i[e] = t[e];
    return i
  }
  return Array.from(t)
}
var a = require("../../../../config"),
  n = require("../../../../util/storage"),
  c = require("../../../../util/tool"),
  r = require("../../../../util/wrapConfig"),
  o = require("../util");
Component((0, r.wrapComponentConfig)({
  pageLifetimes: {
    show: function() {
      this.init()
    }
  },
  properties: {
    locationCity: {
      type: Object,
      value: {},
      observer: function(t, e) {
        t && t.cid && this.init()
      }
    },
    gpsCity: {
      type: Object,
      value: {}
    },
    theme: {
      type: Object,
      value: {}
    }
  },
  data: {
    loading: !0,
    recommend: !1,
    activeIndex: 0,
    localList: [],
    cityList: [],
    cityInfo: {},
    currTab: {},
    changing: !1,
    cityActiveIndex: 0
  },
  methods: {
    init: function(t) {
      var e = this,
        i = this.data,
        a = i.cityInfo,
        c = i.cityList,
        r = i.cityActiveIndex,
        o = t || this.getCache();
      (a.cityId != o.cityId || a.cityName != o.cityName) && ((0, n.setStorageSync)("homeLocal", o, 72e5), this.setData({
        loading: !0,
        cityInfo: o,
        activeIndex: 0,
        currTab: {},
        recommend: !!t,
        cityList: t ? c : [],
        cityActiveIndex: t ? r : 0
      }, (function() {
        e.getData()
      })))
    },
    getData: function() {
      var e = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, i) {
            return function a(n, c) {
              try {
                var r = e[n](c),
                  o = r.value
              } catch (t) {
                return void i(t)
              }
              return r.done ? void t(o) : Promise.resolve(o).then((function(t) {
                a("next", t)
              }), (function(t) {
                a("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function n() {
        var r, o, u, l, s, d, y, v, m, h, f, b;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = e.data, o = r.cityInfo, u = r.cityList, l = r.recommend, t.next = 3, (0, c.djRequest)({
                method: "POST",
                url: a.baseURL + "/vacation/webapp/home/local",
                data: o
              });
            case 3:
              s = t.sent, y = (d = s || {}).localList, v = void 0 === y ? [] : y, m = d.cityList, h = void 0 === m ? [] : m, f = v[0] || {
                list: []
              }, b = [o].concat(i(h)), e.setData({
                loading: !1,
                localList: v,
                currTab: f,
                cityList: l ? u : e.cutCityList(b)
              }), e.trackTabView(), e.trackLineView();
            case 10:
            case "end":
              return t.stop()
          }
        }), n, e)
      })))()
    },
    cutCityList: function(t) {
      var e = t.slice(0, 4).filter((function(t) {
        return t.cityName.length >= 3
      })).length >= 3 ? 3 : 4;
      return t.slice(0, e)
    },
    changeCity: function(t) {
      var e = t.currentTarget.dataset,
        i = e.item,
        a = e.index;
      this.setData({
        cityActiveIndex: a
      }), this.init(i), (0, o.track)({
        label: "切换周边城市推荐",
        value: {
          newcity: i.cityName
        }
      })
    },
    trackLineView: function() {
      var t = this,
        e = this.data.currTab,
        i = e.name,
        a = e.list,
        n = void 0 === a ? [] : a;
      n.length && (n.forEach((function(e, i) {
        (0, o.track)({
          action: "view",
          label: "本地玩法_卡片",
          value: t.getLineTrackValue(e, i),
          observer: {
            dom: ".line-" + i,
            relativeTo: ".line-list"
          }
        }, t)
      })), (0, o.track)({
        action: "view",
        label: "查看更多_本地玩法",
        value: {
          tabname: i
        },
        observer: {
          dom: ".more",
          relativeTo: ".line-list"
        }
      }, this))
    },
    trackTabView: function() {
      var t = this,
        e = this.data,
        i = e.localList,
        a = void 0 === i ? [] : i,
        n = e.cityInfo;
      a.length && a.forEach((function(e, i) {
        (0, o.track)({
          action: "view",
          label: "本地玩法_tab",
          value: {
            tabname: e.name,
            tabrank: i + 1,
            selectcity: n.cityName
          },
          observer: {
            dom: "#tab-" + i,
            relativeTo: ".tab-list"
          }
        }, t)
      }))
    },
    getLineTrackValue: function(t, i) {
      var a, n = this.data,
        c = n.currTab,
        r = n.activeIndex,
        o = n.cityInfo,
        u = c.name,
        l = c.type,
        s = t.caseno,
        d = t.id,
        y = t.belong,
        v = t.recommendType,
        m = t.extra,
        h = void 0 === m ? {} : m,
        f = "dz" === l,
        b = "bcy" === l,
        g = (e(a = {
          tabname: u,
          selectcity: o.cityName,
          tabrank: r + 1
        }, f ? "accountid" : "productid", b ? s : d), e(a, f ? "accountorder" : "productorder", i + 1), e(a, "recommendtype", v), e(a, "isIM", h.isIM ? "是" : "否"), a);
      return f || (g.belong = y), g
    },
    getCache: function() {
      var t = this.data,
        e = t.gpsCity,
        i = void 0 === e ? {} : e,
        a = t.locationCity,
        c = void 0 === a ? {} : a,
        r = {},
        o = (0, n.getStorageSync)("homeLocal") || {},
        u = o.cityName,
        l = o.cityId;
      return u && l ? r = {
        cityName: u,
        cityId: l
      } : i.cid && i.cname ? r = {
        cityName: i.cname,
        cityId: i.cid
      } : c.cid && c.cname && (r = {
        cityName: c.cname,
        cityId: c.cid
      }), r
    },
    changeTab: function(t) {
      var e = this,
        i = t.currentTarget.dataset.index,
        a = this.data,
        n = a.activeIndex,
        c = a.localList,
        r = a.cityInfo;
      n !== i && this.setData({
        changing: !0
      }, (function() {
        var t = c[i];
        e.setData({
          activeIndex: i,
          currTab: t,
          changing: !1
        }), e.trackLineView(), (0, o.track)({
          label: "本地玩法_tab",
          value: {
            tabname: t.name,
            tabrank: i + 1,
            selectcity: r.cityName
          }
        })
      }))
    },
    toDest: function() {
      (0, o.track)({
        label: "切换本地城市",
        value: {
          selectcity: this.data.cityInfo.cityName
        }
      }), (0, c.openUrl)("/page/pubBusiness/views/destsearch/destsearch?refer=homeLocal&qdid=qwMcJFAVm&refid=2000370052")
    },
    goDetail: function(t) {
      var e = t.currentTarget.dataset,
        i = e.item,
        a = e.index;
      (0, o.track)({
        label: "本地玩法_卡片",
        value: this.getLineTrackValue(i, a)
      }), (0, c.openUrl)(i.jumpUrl)
    },
    toMore: function() {
      var t = this.data.currTab;
      (0, o.track)({
        label: "查看更多_本地玩法",
        value: {
          tabname: t.name
        }
      }), (0, c.openUrl)(t.jumpUrl)
    }
  }
}));