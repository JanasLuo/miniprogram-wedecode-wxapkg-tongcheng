function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t) {
  if (Array.isArray(t)) {
    for (var e = 0, a = Array(t.length); e < t.length; e++) a[e] = t[e];
    return a
  }
  return Array.from(t)
}
var a = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  i = t(require("../../../../util/common")),
  s = t(require("../../../../util/util")),
  r = require("../../config"),
  n = require("../../util/geo"),
  c = require("../../util/storage"),
  o = (getApp(), require("../../util/track")),
  h = o.setTrackids,
  u = o.tcTrackEvent;
Page({
  data: {
    selectCity: {},
    locationType: 1,
    locationCity: {},
    historyList: [],
    hotCitys: [],
    letterCitys: [],
    rightLetters: ["当前", "热门"].concat("ABCDEFGHJKLMNPQRSTWXYZ".split("")),
    searchVal: "",
    searchData: [],
    noResult: !1,
    scrollTop: 0,
    toView: "",
    swipeLetter: "",
    letter: [{
      title: "当前"
    }, {
      title: "热门"
    }],
    senium: !1,
    biz: "",
    nearbyCities: [],
    showPoiNote: !1,
    noCityInfo: !1
  },
  onShow: function() {
    this.getHistory()
  },
  onLoad: function(t) {
    var e = this,
      a = ((0, c.getStorageSync)("journey_trackids") || {}).refid;
    this.refid = t.wxrefid || t.refid || getApp().globalData.wxrefid || s.default.defaultRefid || a || "", h(t), this.backUrl = t.backUrl || "";
    var r = t.fromCity,
      n = t.formCity,
      o = t.fromCityId;
    if (n || r) {
      var l = {
        cid: o,
        cname: decodeURIComponent(n || r)
      };
      if ("mhome" == t.page) this.setData({
        selectCity: l
      });
      else {
        var d = new Date((new Date).toLocaleDateString()).getTime() + 864e5 - parseInt((new Date).getTime());
        (0, c.setStorageSync)("selectCity", l, d), setTimeout((function() {
          e.getStorageData()
        }), 0)
      }
    }
    this.setData({
      senium: "senium" === t.fromPage,
      biz: t.biz
    }), this.startGeo(), i.default.newPage({
      pagename: "/page/pubBusiness/views/dep/dep",
      productCode: 193,
      innerRefid: this.refid,
      immediately: !0
    }), u("cvg2021_xdj_citypage", "citypage_pageshow", "城市选择页曝光", {
      refid: this.refid
    })
  },
  getCities: function() {
    var t = this;
    s.default.requestData({
      method: "POST",
      url: r.baseURL + "/vacation/webapp/dep",
      success: function() {
        var i, s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          r = s.data || {},
          n = r.hotCitys,
          c = void 0 === n ? [] : n,
          o = r.allCitys,
          h = void 0 === o ? [] : o,
          u = h.map((function(t) {
            return a({}, t, {
              cityList: (t.cityList || []).map((function(t) {
                return {
                  cname: t.cityName,
                  cid: t.cityId,
                  cpys: t.py,
                  cnameLone: t.nameLone
                }
              }))
            })
          })),
          l = c.map((function(t) {
            return {
              cname: t.cityName,
              cid: t.cityId,
              cnameLone: t.nameLone
            }
          })),
          d = wx.tcfw.getStorageSync("xcx_pubbusiness_home_20220210") || {},
          y = d || {},
          g = y.historyList,
          f = void 0 === g ? [] : g;
        f.length > 0 && t.data.rightLetters.splice(1, 0, "历史"), (i = t.data.letter).push.apply(i, e(u)), t.setData({
          cities: u,
          hotCitys: l,
          letter: t.data.letter,
          rightLetters: t.data.rightLetters
        })
      }
    })
  },
  tryAgain: function() {
    this.startGeo({
      isAuthor: !1
    })
  },
  startGeo: function() {
    var t = this,
      e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      a = e.detail || e,
      i = a.isAuthor,
      s = void 0 === i || i;
    (0, n.initLoc)({
      isAuthor: s
    }).then((function(e) {
      var a = e.cityObj,
        i = void 0 === a ? {} : a,
        s = (e.curCity, i.cname),
        r = i.cid,
        n = (0, c.getStorageSync)("LbsCity");
      t.setData({
        locationType: 2,
        locationCity: {
          cname: s,
          cid: r
        },
        gpsCity: n
      }, (function() {
        t.getCities()
      }))
    })).catch((function(e) {
      var a = e.cname,
        i = e.cid,
        s = i ? {
          cname: a,
          cid: i
        } : {
          cname: "上海",
          cid: "321"
        };
      t.setData({
        locationType: 3,
        locationCity: s
      }, (function() {
        t.getCities()
      }))
    }))
  },
  searchInput: function(t) {
    var e = t.detail.value || "";
    return e ? (this.setData({
      searchVal: e
    }), void this.fuzzySearch(e)) : this.setData({
      searchVal: "",
      searchData: [],
      noResult: !1
    })
  },
  fuzzySearch: function(t) {
    if (this.noResult = !1, t = t.replace(/\s/g, "")) {
      var e = [];
      this.data.cities.forEach((function(a) {
        a.cityList.forEach((function(a) {
          (a.cname.indexOf(t) > -1 || /[a-zA-Z]/gi.test(t) && a.cpys.toLowerCase() == t.toLowerCase()) && e.push(a)
        }))
      })), this.noResult = !0, this.setData({
        noResult: this.noResult
      }), this.highLights(e)
    } else this.setData({
      searchData: [],
      noResult: !1
    })
  },
  highLights: function(t) {
    var e = this.data.searchVal;
    t.map((function(a, i) {
      if (e && e.length > 0) {
        var s = new RegExp(e, "g"),
          r = '<span class="search_text">' + e + "</span>";
        t[i].lightName = a.cname.replace(s, r)
      }
    })), this.setData({
      searchData: t
    })
  },
  searchClear: function() {
    this.setData({
      searchVal: "",
      searchData: [],
      noResult: !1
    })
  },
  handleSite: function(t) {
    var e = t.currentTarget.dataset.val || {},
      a = e = JSON.parse(JSON.stringify(e)),
      i = a.cid,
      s = a.cname,
      r = a.portCode,
      n = a.portName,
      o = new Date((new Date).toLocaleDateString()).getTime() + 864e5 - parseInt((new Date).getTime()),
      h = {
        cid: i,
        cname: s,
        portCode: r,
        portName: n
      };
    "dp" === this.data.biz ? (0, c.setStorageSync)("selectAirportCity", h, o) : (0, c.setStorageSync)("selectCity", h, o), this.setHistoryCitys(e), this.backH5Data(e), wx.navigateBack({
      delta: 1
    })
  },
  handleLetter: function(t) {
    var e = this,
      a = t.currentTarget.dataset.val || {},
      i = {
        "当前": "xdj_location",
        "历史": "xdj_history",
        "临近": "xdj_nearby",
        "热门": "xdj_hot"
      } [a];
    this.setData({
      toView: i || a,
      swipeLetter: a
    }), setTimeout((function() {
      e.setData({
        swipeLetter: ""
      })
    }), 1e3)
  },
  selectCity: function(t) {
    var e = t.currentTarget.dataset.val || {};
    e = JSON.parse(JSON.stringify(e));
    var a = this.data.locationCity,
      i = t.currentTarget.dataset.type,
      s = e,
      r = s.cid,
      n = s.cname,
      o = s.id,
      h = s.name,
      l = s.portCode,
      d = s.portName;
    "location" != i && u("cvg2021_xdj_citypage", "city_click", "城市切换点击", {
      location: a.cname,
      changecity: n || h,
      refid: this.refid
    });
    var y = {
        cid: r || o,
        cname: n || h,
        portCode: l,
        portName: d
      },
      g = new Date((new Date).toLocaleDateString()).getTime() + 864e5 - parseInt((new Date).getTime());
    "dp" === this.data.biz ? (0, c.setStorageSync)("selectAirportCity", y, g) : (0, c.setStorageSync)("selectCity", y, g), this.backH5Data(e), wx.navigateBack()
  },
  backH5Data: function(t) {
    this.backUrl && getApp().comWebSetH5Data({
      data: t,
      backUrl: this.backUrl
    })
  },
  setStorageData: function(t) {
    var e = wx.tcfw.getStorageSync("xcx_pubbusiness_home_20220210") || {};
    for (var a in e.historyList = e.historyList || [], e) a == t.key && (e[a] = t.value);
    wx.tcfw.setStorageSync("xcx_pubbusiness_home_20220210", e)
  },
  getStorageData: function() {
    var t = wx.tcfw.getStorageSync("xcx_pubbusiness_home_20220210") || {},
      e = (0, c.getStorageSync)("selectCity") || {};
    this.setData({
      selectCity: e,
      historyList: t.historyList || []
    })
  },
  getHistory: function() {
    var t = (wx.tcfw.getStorageSync("xcx_pubbusiness_home_20220210") || {} || {}).historyList,
      e = void 0 === t ? [] : t;
    this.setData({
      historyList: e
    })
  },
  setHistoryCitys: function(t) {
    var e = (wx.tcfw.getStorageSync("xcx_pubbusiness_home_20220210") || {} || {}).historyList,
      a = void 0 === e ? [] : e,
      i = a.find((function(e) {
        return e.cid == t.cid
      }));
    i && i.cid || (a.unshift({
      cid: t.cid,
      cname: t.cname
    }), this.setData({
      historyList: a
    }), this.setStorageData({
      key: "historyList",
      value: a
    }))
  }
});