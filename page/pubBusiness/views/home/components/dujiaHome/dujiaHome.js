var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, i) {
      return function a(o, n) {
        try {
          var r = e[o](n),
            s = r.value
        } catch (t) {
          return void i(t)
        }
        return r.done ? void t(s) : Promise.resolve(s).then((function(t) {
          a("next", t)
        }), (function(t) {
          a("throw", t)
        }))
      }("next")
    }))
  }
}
var i, a = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (t[a] = i[a])
    }
    return t
  },
  o = require("../../../../behaviors/unRead"),
  n = (i = o) && i.__esModule ? i : {
    default: i
  },
  r = require("../../../../config"),
  s = require("../../../../util/geo"),
  c = require("../../../../util/performance"),
  d = require("../../../../util/storage"),
  l = require("../../../../util/tool"),
  p = require("../../../../util/track"),
  u = require("../../../../util/wrapConfig"),
  h = require("../util.js"),
  v = getApp().globalData.statusBarHeightNew,
  g = "https://pic5.40017.cn/i/ori/1FMwfZjQ1KE.png";
Component((0, u.wrapComponentConfig)({
  behaviors: [n.default],
  properties: {
    pageOptions: {
      type: Object,
      value: {}
    }
  },
  data: {
    geoLoading: !0,
    locationType: 1,
    locationCity: {},
    gpsCity: {},
    showPoiDialog: !1,
    showPoiNote: !1,
    noCityInfo: !1,
    headerLoading: !0,
    mainLoading: !0,
    bottomLoading: !0,
    swiperAuto: !0,
    headFixed: !1,
    privateMiddleExpand: !1,
    navbarHeight: v + 37 - 2,
    statusBarHeight: v,
    current: 0,
    navList: [],
    navpopList: [],
    entranceList: [],
    labelList: [],
    labelMore: {},
    destList: [],
    privateConfig: {},
    tileConfig: {},
    adInfo: {},
    localTheme: {},
    unRead: 0,
    privateStrategy: {},
    isShowActivityPop: !1,
    yToView: "",
    isTabbarPage: !1,
    isScrolling: !1,
    operationData: {},
    isNewer: !1,
    lowerTime: 0,
    backIconData: {
      text: "推荐",
      icon: g,
      target: "privateMiddle"
    },
    isShowTailorCard: !1,
    isShowDestPop: !1,
    isAgent: !1,
    tailorDestCity: {
      cityName: "",
      cityId: "",
      idpath: "",
      belong: 0
    },
    destPopOptions: {},
    bookingCardTab: []
  },
  observers: {
    locationCity: function(t) {
      if (t.cid) {
        var e = this.data.destPopOptions;
        this.setData({
          destPopOptions: a({}, e, {
            srcid: t.cid,
            src: t.cname
          })
        })
      }
    }
  },
  pageLifetimes: {
    show: function() {
      !this.data.swiperAuto && this.setData({
        swiperAuto: !0
      }), this.startTime = (new Date).getTime();
      var t = (0, d.getStorageSync)("selectCity") || {},
        e = t.cid,
        i = (this.data.locationCity || {}).cid;
      1 * e && 1 * i && 1 * e != 1 * i && (this.data.noCityInfo && this.setData({
        showPoiNote: !1
      }), this.setData({
        locationType: 2,
        locationCity: t
      }, (function() {
        wx.pageScrollTo({
          scrollTop: 0,
          duration: 0
        })
      })))
    },
    hide: function() {
      this.setData({
        swiperAuto: !1,
        isShowDestPop: !1
      }), (0, h.track)({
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
      (0, c.reportPerformance)({
        uri: "page/pubBusiness/views/home/components/dujiaHome/dujiaHome"
      });
      var t = this.data.pageOptions.options;
      (0, l.setPageLogData)({
        options: t
      }), (0, u.dot)({
        content: "mini度假首页",
        category: "pageview"
      }), (0, p.setTrackids)(t, !1);
      var e = t.refer,
        i = t.hidetabbar,
        a = "travel" === e && 1 != i;
      this.setData({
        isTabbarPage: a,
        refer: e,
        hidetabbar: i,
        destPopOptions: {
          refer: "tailorTab",
          isTabbarPage: a ? "1" : ""
        }
      }), this.setPoiNoteText(t), this.startGeo(), this.getHeader(), this.getMain(), this.getPrivateConfig(), this.bottomContent(), this.setDefaultTailorDest()
    },
    detached: function() {
      (0, h.track)({
        action: "info",
        label: "停留时长",
        value: {
          tp: (new Date).getTime() - this.startTime
        }
      })
    }
  },
  methods: {
    startGeo: function() {
      var t = this,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        i = e.detail || {},
        a = i.isAuthor,
        o = void 0 === a || a;
      (0, s.initLoc)({
        ctx: this,
        isAuthor: o
      }).then((function(e) {
        var i = e.cityObj,
          a = void 0 === i ? {} : i,
          o = e.curCity,
          n = void 0 === o ? {} : o,
          r = a.cname,
          s = a.cid;
        t.setData({
          locationType: 2,
          locationCity: {
            cname: r,
            cid: s
          },
          gpsCity: n,
          geoLoading: !1
        })
      })).catch((function(e) {
        var i = e.cname,
          a = e.cid,
          o = a ? {
            cname: i,
            cid: a
          } : {
            cname: "上海",
            cid: "321"
          };
        t.setData({
          locationType: 3,
          locationCity: o,
          geoLoading: !1
        })
      }))
    },
    setPoiNoteText: function(t) {
      (0, d.getStorageSync)("selectCity") || "" || t.fromCityId || this.setData({
        noCityInfo: !0
      })
    },
    getHeader: function() {
      var i = this;
      return e(t().mark((function e() {
        var a, o, n, s, c, d, p, u;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, l.djRequest)({
                method: "POST",
                url: r.baseURL + "/vacation/webapp/home/header"
              });
            case 2:
              a = t.sent, n = (o = a || {}).navbar, s = void 0 === n ? [] : n, c = o.navpop, d = void 0 === c ? [] : c, p = o.navtheme, u = void 0 === p ? {} : p, i.setData({
                navList: s,
                navpopList: d,
                navTheme: u,
                headerLoading: !1
              });
            case 5:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    getMain: function() {
      var i = this;
      return e(t().mark((function e() {
        var a, o, n, s, c, d, p, u, v, g, f, m, b, w, y, T, D, C, P, S, x, L, k, M, I, O, q, A, j, N, R, H;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, l.djRequest)({
                method: "POST",
                url: r.baseURL + "/vacation/webapp/home/main"
              });
            case 2:
              a = t.sent, n = (o = a || {}).entrance, s = void 0 === n ? [] : n, c = o.label, d = void 0 === c ? [] : c, p = o.labelMore, u = void 0 === p ? {} : p, v = o.dest, g = void 0 === v ? [] : v, f = o.privateConfig, m = void 0 === f ? {} : f, b = o.tileConfig, w = void 0 === b ? {} : b, y = o.isNewer, T = o.ad, D = void 0 === T ? [] : T, C = o.localTheme, P = void 0 === C ? {} : C, S = o.isShowTailorCard, x = void 0 !== S && S, L = o.bookingCardTab, k = void 0 === L ? [] : L, M = o.isAgent, I = void 0 !== M && M, O = P.img, q = void 0 === O ? "" : O, A = P.icon, j = void 0 === A ? "https://pic5.40017.cn/i/ori/1E3YqBCXMZi.png" : A, N = P.iconBottom, R = void 0 === N ? "#CBF6DE" : N, H = P.activityName, i.setData({
                entranceList: s,
                labelList: d,
                labelMore: u,
                destList: g,
                privateConfig: m,
                tileConfig: w,
                isNewer: y,
                adInfo: D[0] || {},
                localTheme: {
                  activityName: H,
                  img: q,
                  icon: j,
                  iconBottom: R
                },
                mainLoading: !1,
                isShowTailorCard: x,
                bookingCardTab: k,
                isAgent: I
              }), (0, h.track)({
                action: "show",
                label: "旅游度假首页"
              });
            case 7:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    getPrivateConfig: function() {
      var i = this;
      return e(t().mark((function e() {
        var a;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, l.djRequest)({
                url: r.baseURL + "/vacation/webapp/private/tcconfig",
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
    bottomContent: function() {
      var i = this;
      return e(t().mark((function e() {
        var a, o, n, s, c, p;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, l.djRequest)({
                method: "POST",
                url: r.baseURL + "/vacation/webapp/isInHotelTask"
              });
            case 2:
              a = t.sent, o = (a || {}).data, s = !1, c = {}, (n = void 0 !== o && o) && (p = (0, d.getStorageSync)("hotelTaskActivityPop"), s = !p && n, c = {
                activityName: "省钱任务入口",
                icon: "https://pic5.40017.cn/i/ori/1EwcYqsPK9O.gif",
                jumpUrl: "https://wx.17u.cn/actgateway/act_csr/41ac7b5fe5abf5764fc4199b125d00da?refid=2000460159&prmid=pZEw0FeY9"
              }), i.setData({
                isShowActivityPop: s,
                operationData: c,
                bottomLoading: !1
              });
            case 8:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    closeAllPop: function() {
      var t = this.selectComponent("#navbar");
      t && t.closePop && t.closePop();
      var e = this.selectComponent("#activityPop");
      e && e.close && e.close()
    },
    changeCurCity: function() {
      var t = new Date((new Date).toLocaleDateString()).getTime() + 864e5 - parseInt((new Date).getTime());
      (0, d.setStorageSync)("selectCity", this.data.gpsCity, t), this.setData({
        locationCity: this.data.gpsCity
      })
    },
    onScroll: wx.tcUtil.throttle((function(t) {
      if (!this.data.loading) {
        this.closeAllPop();
        var e = this.data,
          i = e.navbarHeight,
          a = e.headFixed,
          o = e.privateMiddleExpand,
          n = t.detail.scrollTop;
        n >= i ? !a && this.setData({
          headFixed: !0
        }) : a && this.setData({
          headFixed: !1
        }), n >= 20 ? !o && this.setData({
          privateMiddleExpand: !0
        }) : o && this.setData({
          privateMiddleExpand: !1
        }), this.scrolling(), this.setTabbarIcon(n)
      }
    }), 200, {
      trailing: !0
    }),
    scrolling: function() {
      var t = this;
      this.data.isScrolling || this.setData({
        isScrolling: !0
      }), this.scrollTimer && clearTimeout(this.scrollTimer), this.scrollTimer = setTimeout((function() {
        t.setData({
          isScrolling: !1
        })
      }), 200)
    },
    setTabbarIcon: function(i) {
      var a = this;
      return e(t().mark((function e() {
        var o, n;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!a.data.isTabbarPage) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              return t.next = 4, a.getPrivateMiddleTop();
            case 4:
              o = a.data.privateMiddleTop + i - 5, n = i >= o ? {
                text: "返回顶部",
                icon: "https://pic5.40017.cn/i/ori/1FM94UBDU6k.png",
                target: "top"
              } : {
                text: "推荐",
                icon: g,
                target: "privateMiddle"
              }, a.setData({
                backIconData: n
              });
            case 7:
            case "end":
              return t.stop()
          }
        }), e, a)
      })))()
    },
    getPrivateMiddleTop: function() {
      var t = this;
      return new Promise((function(e) {
        wx.nextTick((function() {
          t.createSelectorQuery().select("#privateMiddle").boundingClientRect((function(i) {
            t.setData({
              privateMiddleTop: i.top || 0
            }, e)
          })).exec()
        }))
      }))
    },
    backTo: function() {
      var t = this.data.backIconData;
      this.setData({
        yToView: t.target
      })
    },
    backTop: function() {
      this.setData({
        yToView: "top"
      })
    },
    onScrollToLower: function() {
      this.setData({
        lowerTime: (new Date).getTime()
      })
    },
    setDefaultTailorDest: function() {
      var t = (0, d.getStorageSync)("destsearchlistHis") || [];
      "string" == typeof t && (t = JSON.parse(t));
      var e = (t = t.filter((function(t) {
          return t.cityId && !t.isScenery
        })))[0] || {},
        i = e.cityId,
        a = void 0 === i ? "" : i,
        o = e.keyword,
        n = void 0 === o ? "" : o,
        r = e.idpath,
        s = void 0 === r ? "" : r,
        c = e.belong,
        l = void 0 === c ? 0 : c;
      this.setData({
        tailorDestCity: {
          cityName: n,
          cityId: a,
          idpath: s,
          belong: l
        }
      })
    },
    openDestPop: function() {
      this.setData({
        isShowDestPop: !0
      })
    },
    onSelectDest: function(t) {
      this.setData({
        tailorDestCity: t.detail
      })
    }
  }
}));