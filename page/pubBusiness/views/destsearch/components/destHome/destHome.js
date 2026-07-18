require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, i) {
      return function o(a, n) {
        try {
          var r = e[a](n),
            s = r.value
        } catch (t) {
          return void i(t)
        }
        return r.done ? void t(s) : Promise.resolve(s).then((function(t) {
          o("next", t)
        }), (function(t) {
          o("throw", t)
        }))
      }("next")
    }))
  }
}
var i = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var o in i) Object.prototype.hasOwnProperty.call(i, o) && (t[o] = i[o])
    }
    return t
  },
  o = require("../../../../config"),
  a = require("../../../../util/geo"),
  n = require("../../../../util/performance"),
  r = require("../../../../util/storage"),
  s = require("../../../../util/tool"),
  c = require("../../../../util/track"),
  h = require("../../../../util/wrapConfig"),
  u = require("../util.js"),
  d = getApp().globalData,
  p = d.totalNavHeightNew,
  l = d.statusBarHeightNew,
  g = wx.getSystemInfoSync();
Component((0, h.wrapComponentConfig)({
  properties: {
    pageOptions: {
      type: Object,
      value: {}
    }
  },
  data: {
    options: {},
    scenetype: "",
    statusBarHeight: l,
    toolbarHeight: p,
    navHeight: p - l,
    hideBack: !1,
    showAllResult: !1,
    destAction: "dest",
    locationCity: {},
    srcCityFromGeo: {},
    gpsCity: {},
    paddingBottom: 0,
    destExpose: !1,
    showDzEntrance: !1,
    searchIptHeight: 0,
    topContentHeight: 0,
    destListTopHeight: 44,
    destListScrollBoxHeight: 0
  },
  observers: {
    "searchIptHeight,topContentHeight": function(t, e) {
      var i = this.data,
        o = i.pageOptions,
        a = i.destListTopHeight,
        n = o.options,
        r = void 0 === n ? {} : n;
      this.setData({
        destListScrollBoxHeight: (r.containerHeight || g.windowHeight) - t - e - a
      })
    },
    "keyword,searchList": function(t, e) {
      this.setData({
        showSearchList: e && e.length > 0 && !!e[0].title && !!t
      })
    },
    srcCityFromGeo: function(t) {
      var e = this.data.options,
        i = e.showAsPop,
        o = e.src,
        a = e.srcid;
      this.setData({
        locationCity: i && o && a ? {
          cname: o,
          cid: a
        } : t
      })
    }
  },
  pageLifetimes: {
    show: function() {
      this.setHeight()
    },
    hide: function() {
      (0, u.track)({
        action: "info",
        label: "停留时长",
        value: {
          tp: (new Date).getTime() - this.startTime
        }
      })
    }
  },
  lifetimes: {
    attached: function() {
      var o = this;
      return e(t().mark((function e() {
        var a, r, u, d, p, l, g, v, f, m, w, y, b, H, C, D, k;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              o.startTime = (new Date).getTime(), a = o.data.pageOptions, r = a.options, (u = void 0 === r ? {} : r).showAsPop || ((0, n.reportPerformance)({
                uri: "page/pubBusiness/views/destsearch/components/destHome/destHome"
              }), (0, s.setPageLogData)({
                options: u
              }), (0, h.dot)({
                content: "mini目的地大全",
                category: "pageview"
              }), (0, c.setTrackids)(u, !1)), d = u.refer, p = u.hidetabbar, l = u.pageFrom, g = u.back, v = u.keyword, f = u.pure, m = u.isTabbarPage, y = !["homeLocal", "tailorTab", "charterTab"].includes(w = d || l), b = y && 1 != g ? "search" : "dest", H = "travel" === w && 1 != p || "1" === m, C = ["charteredHome", "charteredHomePop"].includes(w) ? "2" : "1", D = o.getBottomSafeHeight(), k = 2 != f && !["tailorTab", "charterTab"].includes(w), o.setData({
                hideBack: H,
                paddingBottom: H ? D + 60 : D,
                showAllResult: y,
                destAction: b,
                options: i({}, u, {
                  refer: w
                }),
                scenetype: C,
                showDzEntrance: k
              }, (function() {
                o.startGeo()
              })), v || o.destTrackShow(), o.getPrivateConfig(), o.setHeight();
            case 16:
            case "end":
              return t.stop()
          }
        }), e, o)
      })))()
    },
    detached: function() {
      (0, u.track)({
        action: "info",
        label: "停留时长",
        value: {
          tp: (new Date).getTime() - this.startTime
        }
      })
    }
  },
  methods: {
    getBottomSafeHeight: function() {
      var t = wx.tcUtil.getSystemInfoSync() || {},
        e = t.safeArea,
        i = t.screenHeight,
        o = (e || {}).bottom,
        a = 10;
      return o && (a = (a = i - o) > 0 ? a : 10), a
    },
    destTrackShow: function() {
      (0, u.track)({
        action: "show",
        label: "目的地大全曝光"
      }), this.setData({
        destExpose: !0
      })
    },
    startGeo: function() {
      var t = this,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        i = e.detail || {},
        o = i.isAuthor,
        n = void 0 === o || o;
      (0, a.initLoc)({
        isAuthor: n
      }).then((function(e) {
        var i = e.cityObj,
          o = void 0 === i ? {} : i,
          a = e.curCity,
          n = void 0 === a ? {} : a,
          r = o.cname,
          s = o.cid,
          c = o.lon,
          h = o.lat;
        t.setData({
          srcCityFromGeo: {
            cname: r,
            cid: s,
            lon: c,
            lat: h
          },
          gpsCity: n
        })
      })).catch((function(e) {
        var i = e.cname,
          o = e.cid,
          a = o ? {
            cname: i,
            cid: o
          } : {
            cname: "上海",
            cid: "321"
          };
        t.setData({
          srcCityFromGeo: a
        })
      }))
    },
    setHeight: function() {
      var t = this,
        e = this.data,
        i = e.pageOptions,
        o = e.destListTopHeight,
        a = i.options,
        n = void 0 === a ? {} : a;
      wx.nextTick((function() {
        var e = t.createSelectorQuery(),
          i = t;
        n.showAsPop ? (e.select("#top-content").boundingClientRect((function(t) {
          i.setData({
            topContentHeight: t.height
          })
        })).exec(), e.select("#search").boundingClientRect((function(t) {
          i.setData({
            searchIptHeight: t.height
          })
        })).exec()) : e.select("#dest-list").boundingClientRect((function(t) {
          i.setData({
            destListScrollBoxHeight: g.windowHeight - t.top - o
          })
        })).exec()
      }))
    },
    onBack: function() {
      (0, u.track)({
        label: "返回"
      });
      var t = getCurrentPages();
      return t && t.length > 1 ? void wx.navigateBack({
        delta: 1
      }) : void wx.reLaunch({
        url: "/page/home/index/index"
      })
    },
    dispatch: function(t) {
      var e = t.detail,
        i = e.belong,
        o = void 0 === i ? "" : i,
        a = e.keyword,
        n = void 0 === a ? "" : a,
        c = e.cityId,
        h = void 0 === c ? 0 : c,
        u = e.category,
        d = void 0 === u ? "" : u,
        p = e.idpath,
        l = void 0 === p ? "" : p,
        g = this.selectComponent("#top-content");
      n && g.updateHistory(e);
      var v = this.data,
        f = v.destAction,
        m = v.options,
        w = m.refer,
        y = m.pure,
        b = void 0 === y ? "" : y;
      if (m.showAsPop) this.triggerEvent("selectDest", {
        cityName: n,
        cityId: h,
        idpath: l,
        belong: o
      });
      else {
        if ("dest" === f) {
          var H = new Date((new Date).toLocaleDateString()).getTime() + 864e5 - parseInt((new Date).getTime());
          return "homeLocal" === w ? (0, r.setStorageSync)("homeLocal", {
            cityName: n,
            cityId: h,
            belong: o
          }, 72e5) : (0, r.setStorageSync)("selectDestCity", e, H), void wx.navigateBack()
        }(0, s.openUrl)("/tourism/list?dest=" + n + "&category=" + d + "&pure=" + b + "&spm=miniDest")
      }
    },
    getPrivateConfig: function() {
      var i = this;
      return e(t().mark((function e() {
        var a;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, s.djRequest)({
                url: o.baseURL + "/vacation/webapp/private/tcconfig",
                method: "POST",
                data: {
                  key: "private_domain_config",
                  uk: "vacation.fe.web.journey"
                }
              });
            case 2:
              a = t.sent, i.setData({
                privateStrategy: a || {}
              });
            case 4:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    updateKeyword: function(t) {
      var e = t.detail,
        i = this.selectComponent("#search");
      i && i.updateKeyword(e)
    }
  }
}));