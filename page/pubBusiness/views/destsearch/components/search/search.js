require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function r(i, s) {
        try {
          var n = t[i](s),
            o = n.value
        } catch (e) {
          return void a(e)
        }
        return n.done ? void e(o) : Promise.resolve(o).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var a, r = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (e[r] = a[r])
    }
    return e
  },
  i = require("../../../../behaviors/unRead"),
  s = (a = i) && a.__esModule ? a : {
    default: a
  },
  n = require("../../../../config"),
  o = require("../../../../util/tool"),
  c = require("../../../../util/wrapConfig"),
  l = require("../util.js"),
  u = getApp().globalData.totalNavHeightNew,
  d = wx.getSystemInfoSync();
Component((0, c.wrapComponentConfig)({
  behaviors: [s.default],
  properties: {
    pageOptions: {
      type: Object,
      value: {}
    },
    locationCity: {
      type: Object,
      value: {}
    },
    gpsCity: {
      type: Object,
      value: {}
    },
    showAllResult: {
      type: Boolean,
      value: !1
    },
    destAction: {
      type: String,
      value: "dest"
    },
    paddingBottom: {
      type: Number,
      value: 0
    },
    scenetype: {
      type: String,
      value: ""
    },
    privateStrategy: {
      type: Object,
      value: null
    },
    destExpose: {
      type: Boolean,
      value: !1
    },
    showDzEntrance: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    keyword: "",
    searchList: [],
    loading: !1,
    showSearchList: !1,
    isHarmony: !1,
    resDest: {},
    resultTop: 0,
    resultHeight: 0,
    areasList: []
  },
  lifetimes: {
    attached: function() {
      var e = this.data,
        t = e.pageOptions,
        a = e.destAction,
        r = t.keyword,
        i = void 0 === r ? "" : r,
        s = t.showAsPop,
        n = t.containerHeight,
        o = void 0 === n ? 0 : n,
        c = wx.tcUtil.getSystemInfoSync() || {},
        l = s ? 44 : u + 44;
      this.setData({
        keyword: i,
        isHarmony: "ohos" == c.platform,
        resultTop: l,
        resultHeight: s ? o - l : d.windowHeight - l
      }), "dest" === a && this.getAreas()
    }
  },
  observers: {
    keyword: function(e) {
      e.trim() ? this.getSearchResult() : this.setData({
        searchList: [],
        resDest: {}
      })
    },
    "keyword,searchList": function(e, t) {
      this.setData({
        showSearchList: t && t.length > 0 && !!t[0].title && !!e
      })
    }
  },
  methods: {
    inputEvt: wx.tcUtil.debounce((function(e) {
      var t = e.detail.value;
      this.setData({
        keyword: t
      })
    }), 300),
    delInput: function() {
      var e = this.data,
        t = e.keyword,
        a = e.scenetype,
        r = e.destExpose;
      (0, l.track)({
        label: "关闭按钮",
        value: {
          content: t,
          scenetype: a
        }
      }), this.setData({
        keyword: ""
      }), r || this.triggerEvent("destTrackShow")
    },
    updateKeyword: function(e) {
      this.setData({
        keyword: e || ""
      })
    },
    search: function(e) {
      var t = e.currentTarget.dataset.type,
        a = this.data,
        r = a.destAction,
        i = a.keyword,
        s = a.pageOptions,
        n = a.showAllResult,
        o = a.scenetype;
      if (i) {
        var c = (this.data.searchList || []).filter((function(e) {
            return "destination" === e.bizType
          })) || [],
          u = 1 === c.length ? c[0] : c.find((function(e) {
            return e.title === i
          }));
        if (u || n) {
          var d = u || {},
            h = d.keywordCityId,
            y = d.keywordBelong,
            p = d.keywordPathCityIds;
          this.triggerEvent("dispatch", {
            keyword: "dest" === r ? u.title : i,
            cityId: h || 0,
            belong: y || s.belong || "",
            idpath: p || ""
          });
          var g = {
              content: i,
              contenttype: "keywords",
              scenetype: o
            },
            v = {
              enter: "搜索按钮键盘",
              btn: "搜索按钮"
            } [t];
          n && (0, l.track)({
            label: v,
            value: g
          })
        } else wx.showToast({
          title: "请输入精准的目的地城市/国家哦~",
          icon: "none"
        })
      } else wx.showToast({
        title: "请输入精准的目的地城市/国家哦~",
        icon: "none"
      })
    },
    inputClick: function() {
      (0, l.track)({
        label: "搜索框点击"
      })
    },
    getSearchResult: function() {
      var e = this.data,
        t = e.keyword,
        a = e.areasList,
        r = e.destAction,
        i = a.find((function(e) {
          return e.regionName === t
        }));
      i && "dest" === r ? this.setData({
        searchList: this.handleAreaList(i.areaList, i.regionName)
      }) : (this.setData({
        searchList: []
      }), this.fetchData())
    },
    handleAreaList: function(e, t) {
      var a = this;
      return e.map((function(e) {
        return r({}, e, {
          isAreaCity: !0,
          areaType: a.getareaType(e.keywordSubType),
          highlightSubTitle: '<span style="color: #00A56C">' + t + "</span>-" + e.keywordPathCityNames
        })
      }))
    },
    getareaType: function(e) {
      switch (e) {
        case "city":
        case "scenery":
          return "城市";
        case "province":
          return "省份";
        case "country":
          return "国家";
        default:
          return ""
      }
    },
    getAreas: function() {
      var a = this;
      return t(e().mark((function t() {
        var r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, o.djRequest)({
                method: "POST",
                url: n.baseURL + "/vacation/webapp/config",
                data: {
                  key: "tailor_areas"
                }
              });
            case 2:
              r = e.sent, a.setData({
                areasList: r || []
              });
            case 4:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    fetchData: function() {
      var a = this;
      return t(e().mark((function t() {
        var i, s, c, u, d, h, y, p, g, v, b, f, m, w, k;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a.setData({
                loading: !0
              }), i = a.data, s = i.keyword, c = i.showAllResult, u = i.locationCity, d = i.gpsCity, h = i.pageOptions, y = i.scenetype, e.next = 4, (0, o.djRequest)({
                method: "POST",
                url: n.baseURL + "/vacation/webapp/dest",
                data: {
                  keyword: s,
                  lon: u.lon,
                  lat: u.lat,
                  locationCityId: d.cid,
                  srcId: u.cid,
                  flag: c,
                  isTailor: ["tailorTab", "charterTab"].includes(h.refer),
                  pure: h.pure
                }
              });
            case 4:
              p = e.sent, v = (g = p || {}).list, b = void 0 === v ? [] : v, f = g.destination, m = void 0 === f ? {} : f, a.setData({
                loading: !1,
                searchList: a.getSearchList(p),
                resDest: m
              }), b.length && a.searchListTrackView(b), c && (w = {
                content: s,
                scenetype: y
              }, b.length ? (0, l.track)({
                action: "view",
                label: "搜索下拉",
                value: r({}, w, {
                  num: b.length || 0
                })
              }) : (0, l.track)({
                action: "view",
                label: "无结果",
                value: w
              }), k = b.some((function(e) {
                return ["allTrip"].includes(e.bizType)
              })), (0, l.track)({
                action: "show",
                label: "页面曝光",
                value: r({}, w, {
                  cell: k ? "1" : "2"
                })
              }));
            case 9:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    getSearchList: function(e) {
      var t = this,
        a = e || {},
        i = a.list,
        s = void 0 === i ? [] : i,
        n = a.highLights,
        o = void 0 === n ? [] : n;
      return s && s.length ? s.map((function(e) {
        var a = e.subBizType;
        if (e.labels)
          if ("一日游" === a) e.labels = e.labels.filter((function(e) {
            return "0" !== e.yryFirstLabel || "0" !== e.yryHotLabel
          }));
          else
            for (var i = 0; i < e.labels.length; i++)
              if ("品牌标签" === e.labels[i].paName) {
                e.label = e.labels[i].lbList[0].name;
                break
              } return r({}, e, {
          highlightTitle: t.highlight(o, e)
        })
      })) : []
    },
    highlight: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        a = t.belong,
        r = t.title,
        i = (1 == a ? "(出境)" : "") + r;
      if (!i || 0 === i.length || !e) return "";
      var s = new RegExp(e.join("|"), "g"),
        n = i.replace(s, (function(e) {
          return '<span style="color: #00A56C">' + e + "</span>"
        }));
      return n
    },
    searchListTrackView: function(e) {
      var t = this,
        a = this.data.scenetype;
      e.forEach((function(e, r) {
        var i = t.getTrackInfo(e),
          s = i.label,
          n = i.value;
        s && (0, l.track)({
          action: "view",
          label: s,
          value: n,
          observer: {
            dom: ".search-item2-" + r,
            ratio: .5
          }
        }, t), e.businessEntitys && e.businessEntitys.length && e.businessEntitys.forEach((function(e, r) {
          (0, l.track)({
            action: "view",
            label: "品类宫格",
            value: {
              businessname: e.businessName,
              tag: e.tag,
              scenetype: a
            },
            observer: {
              dom: ".i-block-" + r,
              ratio: .5
            }
          }, t)
        }))
      }))
    },
    getTrackInfo: function(e) {
      var t = this.data,
        a = t.keyword,
        r = t.scenetype,
        i = e.bizType,
        s = e.jpTp,
        n = e.tag,
        o = e.id,
        c = e.title,
        l = void 0 === c ? "" : c,
        u = "";
      return "customWord" == i ? u = "活动卡片" : "destination" == i ? u = "查看目的地" : "0" == s ? u = "商品卡片" : "cruiseCompany" == i || "cruiseSerial" == i || "cruise" === i && "3" === s ? u = "查看游轮" : "theme" === i && (u = "主题场景周边推荐"), {
        label: u,
        value: {
          tag: n,
          productid: o,
          biztype: i,
          content: a,
          title: l,
          name: l,
          scenetype: r
        }
      }
    },
    goToDetail: function(e) {
      var t = e.currentTarget.dataset.item,
        a = t.keywordBelong,
        r = t.keywordCityId,
        i = {
          keyword: t.title,
          belong: a,
          cityId: r,
          idpath: t.keywordPathCityIds
        },
        s = this.getUrl(t);
      if (s) {
        var n = this.getTrackInfo(t),
          c = n.label,
          u = n.value;
        if (c && (0, l.track)({
            label: c,
            value: u
          }), s.canPush) {
          var d = Object.assign({}, i, s.queryObj);
          this.triggerEvent("dispatch", d)
        } else(0, o.openUrl)(s)
      }
    },
    getUrl: function(e) {
      var t = this.data,
        a = t.locationCity,
        r = (t.keyword, t.pageOptions),
        i = a.cid,
        s = a.cname,
        n = r.shareJob,
        o = "";
      i && (o += "cityId=" + i), s && (o += (o ? "&" : "") + "cityName=" + s);
      var c = "";
      switch (e.bizType) {
        case "destination":
          c = {
            canPush: !0
          };
          break;
        case "domesticTour":
          c = "酒景套餐" === e.subBizType && e.isHotelX ? "/journey/hotelscene/detail?lineId=" + e.id + "&lineBelong=2&" + o : this.generateDetailUrl(e, 2, o);
          break;
        case "abroadTour":
          c = this.generateDetailUrl(e, 1, o);
          break;
        case "customTravel":
          c = "/tourism/tailor?wvc6=1&immersionSwitch=1&refid=2000118796&modid=mzccsJdYy";
          break;
        case "visa":
          c = e.id ? "/visa/visa-" + e.id + ".html?tcwvcnew&shareJob=" + (n || "") : "/visa/country-" + e.resCityEnName + ".html?shareJob=&tcwvcnew";
          break;
        case "cruise":
          c = e.id ? "/youlun/tours/" + e.id + ".html" : "/youlun/?refid=2000213948&modid=mPjystriF";
          break;
        case "cruiseCompany":
          c = "/youlun/CruiseSearchList.html?company=" + e.cruiseId + "&refid=2000213948&modid=mPjystriF";
          break;
        case "cruiseSerial":
          c = "/youlun/CruiseSearchList.html?refid=2000213948&modid=mPjystriF" + (e.cruiseId ? "&Cruisedest=" + e.title : "");
          break;
        case "customWord":
          c = e.redirectUrl;
          break;
        case "theme":
          c = {
            url: "list",
            canPush: !0
          }
      }
      return e.isAreaCity && (c = {
        canPush: !0
      }), c
    },
    getSceneryUrl: function(e) {
      var t = "";
      return "一日游" === e.subBizType ? t = "https://wx.17u.cn/localactivity/dayTrip/detail/?productCode=" + e.resourceId + "&wvc3=1&wvc6=1&immersionSwitch=1&compatInput=1&refid=2000070198&of=sc00003442" : (t = "/page/top/pages/scenery/detail/detail?bm=bm&sid=" + e.id + "&wxrefid=2000155876&of=sc00004718", t = "/page/top/pages/scenery/adPortal/adPortal?q=" + encodeURIComponent(t)), t
    },
    generateDetailUrl: function(e, t, a) {
      var r = this.data.pageOptions,
        i = e.type,
        s = e.id,
        n = "lineBelong=" + t + "&" + a + "&pure=" + (r.pure || "");
      return "hotel" === i ? "/journey/tours/" + s + "?" + n : "/tourism/tour.html?lineId=" + s + "&" + n
    },
    goblock: function(e) {
      var t = e.currentTarget.dataset,
        a = t.i,
        r = t.item,
        i = this.data,
        s = i.keyword,
        n = i.scenetype;
      (0, l.track)({
        label: "品类宫格",
        value: {
          businessname: a.businessName,
          tag: a.tag,
          scenetype: n
        }
      });
      var c = r || {},
        u = c.bizType,
        d = c.title,
        h = s;
      if (d) {
        var y = -1;
        "allTrip" === u && (y = d.indexOf("的旅游产品")), y > -1 && (h = d.slice(0, y))
      }
      var p = {
          domesticTour_pkg: "CXY",
          abroadTour_pkg: "CXY",
          domesticTour_dgp: "MDDC",
          abroadTour_dgp: "MDDC",
          domesticTour_fdm: "ZYX",
          abroadTour_fdm: "ZYX",
          domesticTour_hotelscenery: "JJTC",
          abroadTour_hotelscenery: "JJTC",
          domesticTour_wanle: "DDWL",
          abroadTour_wanle: "DDWL",
          customTravel: "DZ"
        },
        g = "";
      if (p[a.businessType]) {
        var v = {
          category: p[a.businessType],
          keyword: h
        };
        this.triggerEvent("dispatch", v)
      } else {
        if ("cruise" === a.businessType) {
          var b = a.uid;
          g = "/youlun/CruiseSearchList.html?Cruisedest=" + ((void 0 === b ? "" : b).split("cruise_destname:")[1] || "") + "&refid=2000213948&modid=mPjystriF"
        } else "cruiseSerial" === a.businessType ? g = "/youlun/CruiseSearchList.html?Cruisedest=" + a.businessName + "&refid=2000213948&modid=mPjystriF" : "customCharteredBus" == a.businessType && (g = "/tourism/charter?wvc6=1&actTabIdx=2&refid=2000239261&modid=qcTLedIeA");
        g && (0, o.openUrl)(g)
      }
    },
    onMsgClick: function() {
      (0, o.openUrl)("/tourism/message")
    },
    getInfo: function(e) {
      var t = e.detail;
      this.setData(t)
    }
  }
}));