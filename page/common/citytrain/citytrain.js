var t, e, a, i = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  n = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  c = require("../../../@babel/runtime/helpers/objectSpread2"),
  r = (i(require("../../../util/regenerator-runtime")), i(require("../../../util/util"))),
  s = i(require("../../../util/common")),
  p = i(require("../../../util/userInfo")),
  l = i(require("../../../util/location")),
  d = require("../../home/index/store/index"),
  h = i(require("../modules/util")),
  u = getApp(),
  y = "ABCDEFGHJKLMNPQRSTWXYZ".split(""),
  m = function(t, e, i, n) {
    s.default.ev("/page/common/citytrain/citytrain", 2e3, i, n, a ? "微信同程入口-城市选择页-老年版" : t || "微信同程入口-首页-小程序", e || "火车票")
  },
  g = "",
  f = "",
  C = "",
  v = "",
  N = "",
  I = {};
Page(c({
  data: {
    sideWidth: 0,
    totalNavHeight: u.globalData.totalNavHeight,
    trainActive: 0,
    type: 0,
    selectCity: {},
    locationType: 1,
    locationCity: {},
    historyList: {
      0: [],
      1: [],
      2: []
    },
    hotCitys: [],
    hotName: "",
    letters: y,
    rightLetters: ["当前", "历史", "热门"].concat(y),
    swipeLetter: "",
    isSwipe: !1,
    letterCitys: [{}, {}],
    scrollTop: 0,
    toView: "",
    isFocus: !1,
    isSearch: !1,
    searchValue: "",
    searchValueJson: {},
    searchData: [],
    keywordTokens: "",
    isOk: !1,
    trainOutlindCity: "",
    errorList: [],
    headerTop: getApp().globalData.totalNavHeight,
    abTestV: "",
    trainUseCar: {},
    nearbyStationList: [],
    isFixed: !1,
    isLoadingLetter: !1,
    indentMap: {}
  },
  initData: function() {
    var i = d.trainVm.options,
      n = i.trainActive,
      o = void 0 === n ? 0 : n,
      c = i.type,
      r = void 0 === c ? 0 : c,
      s = i.trainStartCity,
      p = i.trainEndCity,
      l = i.oldVersion,
      h = i.trainStartDate,
      u = [s, p][r],
      y = d.trainVm.storage.historyList;
    g = "火车票", e = "/train/homepage";
    var f = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35"],
      C = function(t) {
        y[t] && y[t].forEach((function(e, a) {
          f.indexOf(e.cityId) >= 0 && y[t].splice(a, 1)
        }))
      };
    for (var v in y) C(v);
    if (this.setData({
        trainActive: o,
        type: r,
        selectCity: u,
        historyList: y,
        oldVersion: l,
        trainStartDate: h
      }), a = l) {
      var N = ["选择出发地", "选择目的地"][r] || "";
      N && wx.setNavigationBarTitle({
        title: N
      })
    }
    this.getLocation();
    var I = this.data.letterCitys,
      w = I[r].selectLetter = "A";
    if (this.setData({
        letterCitys: I
      }), this.getLetterCitys(w), wx.createSelectorQuery().in(this).select(".right_box").boundingClientRect().exec((function(e) {
        e && e[0] && e[0].height && (t = e[0])
      })), y[0] && y[0].length > 0) {
      var T = y[0].map((function(t) {
          return t.showName
        })).join(","),
        b = this.data.locationCity || {};
      m("search", "13", "/show/history", "|*|k:".concat(T, "|*|locCId:").concat(b.cityId || "", "|*|resTp:").concat(r + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|"))
    }
  },
  onUnload: function() {
    I.disconnect && I.disconnect()
  },
  getLetterTop: function() {
    return new Promise((function(t) {
      wx.createSelectorQuery().select("#letter_list").boundingClientRect().exec((function(e) {
        if (e && e[0] && e[0].top) {
          var a = e[0].top;
          t(a)
        }
      }))
    }))
  },
  contentScroll: wx.tcUtil.throttle((function(t) {
    this.handleScroll(t)
  }), 200),
  onLoad: function() {
    var t = this;
    return o(n().mark((function e() {
      var a, i, o, c;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            a = d.trainVm.options.oldVersion;
            try {
              i = d.trainVm.options.halfScreen, setTimeout((function() {
                t.setData({
                  renderer: t.renderer,
                  halfScreen: i,
                  isPhoneX: wx.tcValidate.isIPhoneX()
                })
              })), t._useWorklet = "skyline" === t.renderer && !!wx.worklet, t._useWorklet && (t.customRouteContext = wx.router && wx.router.getRouteContext(t) || {}, t.scrollTop = wx.worklet.shared(0), t.startPan = wx.worklet.shared(!1)), a || (o = !!wx.getMenuButtonBoundingClientRect, c = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null, wx.getSystemInfo({
                success: function(e) {
                  var a = o ? e.windowWidth - c.left : 0,
                    i = getCurrentPages();
                  t.setData({
                    sideWidth: a || 0,
                    firstPage: i && 1 == i.length
                  })
                }
              })), m("search", "13", "/show/odSearch", "|*|locCId:|*|resTp:".concat(t.data.type + 1, "|*|pgPath:/train/homepage|*|plat:5|*|pgloc:local|*|state:|*|"))
            } catch (t) {}
            f = wx.getStorageSync("tongcheng.openid") || "", C = wx.getStorageSync("tongcheng.unionid") || "", v = wx.getStorageSync("tongcheng.encryopenid") || "", N = wx.getSystemInfoSync().language, t.getParams(), t.initData(), s.default.page("page/common/citytrain/citytrain", 2e3);
          case 3:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  getParams: function() {
    d.trainVm.options.trainStartCity = d.trainVm.options.trainStartCity || {}, d.trainVm.options.trainEndCity = d.trainVm.options.trainEndCity || {};
    var t = this.options.params;
    try {
      t = JSON.parse(decodeURIComponent(t))
    } catch (t) {}
    if (t && "search" == t.from) {
      var e = t,
        a = e.from,
        i = e.type,
        n = e.startCityName,
        o = e.startCityId,
        c = e.endCityName,
        r = e.endCityId,
        s = {
          showName: n,
          jumpName: n,
          cityName: n,
          cityId: o,
          id: o,
          type: "0",
          bizType: ""
        },
        p = {
          showName: c,
          jumpName: c,
          cityName: c,
          cityId: r,
          id: r,
          type: "0",
          bizType: ""
        };
      d.trainVm.options = {
        from: a,
        type: i,
        trainStartCity: s,
        trainEndCity: p
      }
    }
  },
  getLocation: function() {
    this.setData({
      locationType: 1
    });
    var t = u.globalData.locationInfo || {};
    if (t.latitude && t.longitude) this.handleLocation(t);
    else {
      var e = this.data.type + 1;
      m("search", "13", "/show/odSearch", "|*|locCId:|*|resTp:".concat(e, "|*|pgPath:/train/homepage|*|plat:5|*|pgloc:local|*|state:获取定位|*|")), this.getHotCitys()
    }
  },
  location: function(t) {
    var e = this;
    this.setData({
      locationType: 1
    }), l.default.location({
      showPrivacy: !!t,
      cache: 2400,
      callback: function(t) {
        e.handleLocation(t)
      },
      onGeoError: function(t) {
        m("老年版", "火车票", "定位", "^失败^错误信息:".concat(t ? t.errMsg || "locationFail" : "", "^")), e.getHotCitys()
      }
    })
  },
  handleLocation: function(t) {
    if (1 == t.locationFail) {
      m("老年版", "火车票", "定位", "^失败^错误信息:locationFail^");
      var e = this.data.type + 1;
      m("search", "13", "/show/odSearch", "|*|locCId:|*|resTp:".concat(e, "|*|pgPath:/train/homepage|*|plat:5|*|pgloc:local|*|state:定位失败|*|"))
    }
    var i = (t = t || {}).TcLocation || {};
    if (!(t.latitude && t.longitude && t.Name)) return this.setData({
      locationType: 3
    }), void m("", "", "当前城市", a ? "^点击^定位状态:失败^当前城市:^" : "^tab选中:".concat(g, "^定位状态:失败^当前城市:^"));
    u.globalData.locationInfo = t;
    var n = ((t.detail || {}).ad_info || {}).nation_code,
      o = i.nameShort || t.ShortName || t.Name || "",
      c = i.id || t.Id || "",
      r = {
        showName: o,
        jumpName: o,
        cityName: o,
        cityId: c,
        id: c,
        type: c ? "0" : "",
        bizType: "",
        pinyin: "",
        lat: t.latitude,
        lng: t.longitude,
        nationCode: n,
        tips: 156 == n ? "定位城市" : "不支持购票",
        error: 156 == n ? "" : "3",
        _from: "定位"
      };
    this.setData({
      locationCity: r,
      locationType: 2
    }), this.getShowCar(), this.getNearbyStation(), this.getHotCitys(), m("", "", "当前城市", a ? "^点击^定位状态:成功^当前城市:".concat(o, "^") : "^tab选中:".concat(g, "^定位状态:成功^当前城市:").concat(o, "^"));
    var s = this.data.type + 1;
    m("search", "13", "/show/odSearch", "|*|locCId:".concat(r.cityId || "", "|*|resTp:").concat(s, "|*|pgPath:/train/homepage|*|plat:5|*|pgloc:local|*|state:定位成功|*|"))
  },
  getABResult: function(t) {
    var e = Array.isArray(t) ? t.length : 0;
    if (0 == e) return Promise.resolve(["Z"]);
    var a = new Array(e).fill("Z");
    return new Promise((function(e) {
      p.default.getAbTesting(t, (function(i) {
        a.forEach((function(e, n) {
          a[n] = i[t[n]] || "Z"
        })), e(a)
      }), (function() {
        e(a)
      }))
    }))
  },
  getHotCitys: function() {
    var t = this,
      e = this.data,
      a = e.type,
      i = e.locationCity,
      n = (e.trainActive, {
        service: "hotcity",
        isDestCity: a,
        language: "zh_TW" == N || "zh_HK" == N ? 2 : 1,
        locationCity: i.cityId || "",
        selectCity: d.trainVm.options.trainStartCity.cityId || "",
        version: u.appVersion,
        openId: f,
        unionId: C,
        encryOpenId: v
      });
    d.commonVm.requestData({
      method: "POST",
      url: "https://wx.17u.cn/homeapi/trainsearch/querytrainhotcitylist",
      data: n,
      canDomainDemotion: !0,
      success: function(e) {
        var a = e.data,
          i = [];
        a = r.default.getJSON(a, "Data") || [];
        var n = !1;
        a.forEach((function(t, e) {
          t && t.nameType && (n = "city" == t.nameType);
          var a = {
            showName: t.showname || t.name || "",
            jumpName: t.name || "",
            cityName: t.cityname || "",
            cityId: t.cityid || "",
            id: t.resid || "",
            type: n ? "0" : "9",
            bizType: n ? "" : "0",
            pinyin: t.pinyin || "",
            ab: t.abTest || "",
            code: t.code || "",
            _from: "热门",
            _index: e,
            detail: t.tag ? "".concat(t.tag, "|*|") : ""
          };
          i.push(a)
        })), t.setData({
          hotCitys: i,
          hotName: "热门推荐"
        })
      }
    })
  },
  getLetterCitys: function(t, a) {
    var i = this;
    if (t) {
      var n = this.data,
        o = n.type,
        c = n.letterCitys,
        r = c[o][t] || [];
      (r = r.filter((function(t) {
        return t && !t.error
      }))).length ? a && this.setData({
        toView: a
      }) : (this.setData({
        isLoadingLetter: !0
      }), d.commonVm.requestData({
        method: "POST",
        url: "https://wx.17u.cn/homeapi/trainsearch/querytrainallcitylist",
        canDomainDemotion: !0,
        data: {
          isDestCity: o,
          putIn: t,
          openId: f,
          unionId: C,
          encryOpenId: v,
          abTest: "A"
        },
        success: function(n) {
          var r = n.data,
            s = [];
          (r = wx.tcUtil.get(r, "Data") || []).forEach((function(a) {
            var i = "city" === a.nameType,
              n = {
                showName: a.showname || a.name || "",
                jumpName: a.name || "",
                cityName: a.cityname || "",
                cityId: a.cityid || "",
                id: (i ? a.cityid : a.resid) || "",
                type: i ? "0" : "9",
                bizType: i ? "" : "0",
                pinyin: a.pinyin || "",
                code: a.code || "",
                _from: "字母",
                _letter: t,
                detail: a.tag ? "".concat(a.tag, "pgPath:").concat(e, "|*|unionid:").concat(C, "|*|openid:").concat(f, "|*|") : ""
              };
            s.push(n)
          })), s.length || s.push({
            error: 2,
            jumpName: "暂无符合条件的数据信息"
          }), c[o][t] = s, i.setData({
            letterCitys: c,
            isLoadingLetter: !1
          }, (function() {
            a && i.setData({
              toView: a
            })
          }))
        },
        complete: function() {}
      }))
    }
  },
  selectLetter: function(t) {
    var i = this.data,
      n = i.type,
      o = i.letterCitys,
      c = o[n].selectLetter,
      r = t.currentTarget.dataset,
      s = r.letter,
      p = r.nav;
    if (s) {
      var l = t.currentTarget.id;
      try {
        var d = u.globalData.locationInfo.Id || "",
          h = this.data.type + 1,
          y = this.data.letters.findIndex((function(t) {
            return t == s
          })),
          f = "|*|k:".concat(s, "|*|pos:").concat(y, "|*|locCId:").concat(d, "|*|resTp:").concat(h, "|*|pgPath:").concat(e, "|*|plat:5|*|");
        "letter" == p ? m("search", "13", "/sbox/index/click", f) : "rightletter" == p && m("search", "13", "/sbox/indexRight/click", f)
      } catch (t) {}
      "letter" == p ? (l = "city_letter_title", o[n].selectLetter = s) : "rightletter" == p ? (l = "train_".concat({
        "当前": "location",
        "历史": "history",
        "热门": "hot"
      } [s] || s), 1 == s.length ? o[n].selectLetter = s : this.setData({
        toView: l
      })) : o[n].selectLetter = c = s == c ? "" : s, this.setData({
        letterCitys: o
      }), m("", "", "更多城市", a ? "^点击^首字母:".concat(s, "^状态:").concat(c ? "展开" : "收起", "^") : "^tab选中:".concat(g, "^首字母:").concat(s, "^状态:").concat(c ? "展开" : "收起", "^")), (c || p) && 1 == s.length && this.getLetterCitys(s, l)
    }
  },
  oldLetter: "",
  rightState: !1,
  swipeCallback: function(e) {
    var a = this;
    this.rightState ? this.swipeRight(e) : wx.createSelectorQuery().in(this).select(".right_box").boundingClientRect().exec((function(i) {
      i && i[0] && i[0].height && (t = i[0]), a.rightState = !0, a.swipeRight(e)
    }))
  },
  swipeRight: function(i) {
    var n = this.data,
      o = n.type,
      c = n.rightLetters,
      r = n.letterCitys,
      s = (n.trainActive, (i.touches || [])[0] || (i.changedTouches || [])[0]);
    if (s && t) {
      var p = c.length,
        l = t.height / p,
        d = s.pageY - t.top,
        h = Math.floor(d / l),
        y = c[h = h < 0 ? 0 : h > p - 1 ? p - 1 : h];
      if ("touchend" == i.type || y != this.oldLetter) {
        this.oldLetter = y;
        var f = "train_".concat({
          "当前": "location",
          "历史": "history",
          "热门": "hot"
        } [y] || y);
        if (this.setData({
            toView: f,
            swipeLetter: y,
            isSwipe: !0
          }), "touchend" == i.type) {
          m("", "", "侧边导航栏", a ? "^点击^模块:".concat(y, "^") : "^tab选中:".concat(g, "^").concat(y, "^"));
          try {
            var C = u.globalData.locationInfo.Id || "",
              v = this.data.type + 1,
              N = this.data.letters.findIndex((function(t) {
                return t == y
              })),
              I = "|*|k:".concat(y, "|*|pos:").concat(N + 1, "|*|locCId:").concat(C, "|*|resTp:").concat(v, "|*|pgPath:").concat(e, "|*|plat:5|*|");
            1 == y.length && (r[o].selectLetter = y), m("search", "13", "/sbox/indexRight/click", I)
          } catch (i) {}
          if (this.setData({
              letterCitys: r,
              swipeLetter: "",
              isSwipe: !1
            }), 1 != y.length) return;
          this.getLetterCitys(y, f)
        }
      }
    }
  },
  searchClick: function() {},
  searchBlur: function() {
    this.data.searchValue || this.searchCancel()
  },
  searchFocus: function() {
    var t = this.data,
      i = t.isFocus,
      n = t.isSearch,
      o = t.type,
      c = t.hotCitys,
      r = t.locationCity;
    a ? !i && !n && m("", "", "搜索栏", "^点击^搜索框点击内容:空点^") : !i && !n && m("", "", "搜索栏", "^tab选中:".concat(g, "^搜索框点击内容:空点^"));
    var s = c.map((function(t) {
      return t.showName
    })).join(",");
    m("search", "13", "/show/searchRecommend", "|*|k:".concat(s, "|*|locCId:").concat(r.cityId || "", "|*|resTp:").concat(o + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|")), this.setData({
      isFocus: !0,
      isSearch: !0
    });
    var p = "|*|locCId:".concat(r.cityId || "", "|*|resTp:").concat(o + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|");
    m("search", "13", "/show", p)
  },
  searchCancel: function() {
    this.setData({
      isFocus: !1,
      isSearch: !1,
      isOk: !1,
      searchValue: "",
      searchData: [],
      trainOutlindCity: "",
      errorList: []
    }), m("", "", "搜索栏", a ? "^点击^搜索框点击内容:取消^" : "^tab选中:".concat(g, "^搜索框点击内容:取消^"))
  },
  searchClear: function() {
    var t = this;
    setTimeout((function() {
      t.setData({
        isFocus: !0,
        isOk: !1,
        searchValue: "",
        searchData: [],
        trainOutlindCity: "",
        errorList: []
      })
    }), 50), m("", "", "搜索栏", a ? "^点击^搜索框点击内容:叉号^" : "^tab选中:".concat(g, "^搜索框点击内容:叉号^"))
  },
  searchInput: function(t) {
    var e = (t.detail.value || "").trim();
    if (!e) return this.setData({
      isOk: !1,
      searchValue: "",
      searchData: [],
      trainOutlindCity: "",
      errorList: []
    });
    this.setData({
      searchValue: e
    }), this.trainSearch(e)
  },
  trainSearch: function(t) {
    var i = this,
      n = this.data,
      o = n.type,
      c = n.locationCity,
      r = d.trainVm.options,
      s = r.trainStartCity,
      p = r.isMultiTrip;
    this.setData({
      isOk: !1,
      trainOutlindCity: "",
      errorList: []
    });
    var l = {
      service: "querycity",
      putIn: t,
      locCId: c.cityId || "",
      resTp: 1 == o ? 2 : 1,
      plat: 5,
      pgPath: e,
      version: 367,
      departCityId: s.cityId || "",
      isMultiTrip: p || 0,
      abTest: "",
      openId: f,
      unionId: C,
      encryOpenId: v
    };
    d.commonVm.requestData({
      method: "POST",
      url: "https://wx.17u.cn/homeapi/trainsearch/querytraindropdownlist",
      data: l,
      canDomainDemotion: !0,
      success: function(e) {
        var n = e.data,
          o = {};
        (i.data.searchValue || "").split("").forEach((function(t) {
          o[t] = 1
        })), i.setData({
          searchValueJson: o
        });
        var c = [],
          r = "",
          s = "",
          p = ((n || {}).Data || {}).records || [],
          l = ((n || {}).Data || {}).recommends,
          d = "",
          h = [],
          u = ((n || {}).Data || {}).provincePromptName;
        if (u && c.push({
            provincePromptName: u
          }), p.forEach((function(t) {
            var e = void 0 === t.orgBizType ? t.bizType : t.orgBizType,
              i = void 0 === t.orgType ? t.type : t.orgType,
              n = p[0],
              o = "",
              l = !1;
            "0" == e && (o = 2), "2" == e && (o = 3), "0" != i && "1" != i || (o = 1, s = t.orgCityId), "5" == i && (o = 4), "99" == i && (o = 5), "20" == i && (o = 6), "40" == i && (o = 7), "50" == i && (o = 8), (r != o || 1 == o || n.distance || "1" == n.handleType || 5 == n.type) && (r = o), [2, 3, 6, 7].indexOf(o) > -1 && t.orgCityId == s && (l = !0);
            var u = Number(t.distance) || 0,
              y = "";
            u >= 1 && (y = "约".concat(parseInt(u), "km")), u > 0 && u < 1 && (y = "约".concat(1e3 * u.toFixed(3), "m"));
            var m = {
              showName: t.showName || t.city || "",
              jumpName: t.jumpName || t.city || "",
              provName: t.prov || "",
              provFullName: t.provFullName || "",
              orgType: t.orgType || "",
              orgCityId: t.orgCityId || "",
              cityName: t.city || "",
              cityId: t.cityId || "",
              id: t.id || "",
              type: t.type || "",
              bizType: t.bizType || "",
              pinyin: t.spellName || "",
              code: t.code || "",
              hidden: t.hidden || "0",
              subType: t.subType || "0",
              icon: o,
              distance: u,
              _distance: y,
              detail: t.detail || "",
              handleType: t.handleType || "",
              _from: "搜索",
              newStation: t.newStation || !1,
              _needIndent: l
            };
            2 == t.handleType || 4 == t.handleType ? t.jumpName && t.code && !a && (d = {
              CityName: t.jumpName,
              ShowName: t.jumpName,
              CityCode: t.code || "",
              CityCodeReal: t.code || "",
              CountryName: "",
              nameType: 2 == t.handleType ? "1" : "5",
              type: 0,
              hasAirPort: 1,
              trainOutlindCity: 1,
              _showName: t.showName,
              jumpName: t.jumpName,
              detail: t.detail,
              _from: "搜索"
            }) : 3 == t.handleType ? h.push(m) : "99" == t.type ? t.url && (t.icon = o, t.istrainNum = 1, c.push(t)) : c.push(m)
          })), !c.length && l && l.showName && l.depart && l.dest) {
          var y = l.depart,
            g = l.dest;
          l.depart = {
            showName: y.city || "",
            jumpName: y.city || "",
            cityName: y.city || "",
            cityId: y.cityId || "",
            id: y.cityId || "",
            type: y.type || "",
            bizType: y.bizType || "",
            pinyin: y.pinyin || ""
          }, l.dest = {
            showName: g.city || "",
            jumpName: g.city || "",
            cityName: g.city || "",
            cityId: g.cityId || "",
            id: g.cityId || "",
            type: g.type || "",
            bizType: g.bizType || "",
            pinyin: g.pinyin || ""
          }, l.isRecommends = !0, c.push(l)
        }
        var f = {};
        1 == i.data.searchValue.length && (c.forEach((function(t) {
          var e = t.orgCityId;
          f[e] || (f[e] = {
            num: 0,
            collapse: !0
          }), t._needIndent && (t._indentIndex = f[e].num, f[e].num += 1)
        })), h.forEach((function(t) {
          var e = t.orgCityId;
          f[e] || (f[e] = {
            num: 0,
            collapse: !0
          }), t._needIndent && (t._indentIndex = f[e].num, f[e].num += 1)
        }))), i.setData({
          searchData: c,
          trainOutlindCity: d,
          errorList: h,
          indentMap: f
        });
        var C = ((n || {}).Data || {}).show;
        C && m("search", "13", "/sbox/ac", "".concat(C, "|*|")), m("", "", "搜索栏结果", "^曝光^输入内容:".concat(t, "^"))
      },
      complete: function() {
        i.setData({
          isOk: !0
        })
      }
    })
  },
  collapse: function(t) {
    var e = t.currentTarget.dataset.val || {},
      a = this.data.indentMap;
    a[e.orgCityId] && (a[e.orgCityId].collapse = !1, this.setData({
      indentMap: a
    }))
  },
  toSelectCity: function(t) {
    var i = this.data,
      n = i.type,
      o = i.locationCity,
      c = i.hourAB,
      r = t.currentTarget.dataset.val || {},
      s = t.currentTarget.dataset.hotitem,
      p = t.currentTarget.dataset.index,
      l = t.currentTarget.dataset.delta || 1;
    if (s && m("search", "13", "/sbox/searchRecommend/click", "|*|k:".concat(s.jumpName, "|*|pos:").concat(p + 1, "|*|locCId:").concat((this.data.locationCity || {}).cityId || "", "|*|resTp:").concat(1 * this.data.type == "0" ? "1" : "2", "|*|pgPath:").concat(e, "|*|plat:5|*|ctTp:city|*|pgloc:hot|*|upf:null|*|")), console.log(r), "九龙(红磡)" == (r = JSON.parse(JSON.stringify(r))).jumpName && (r.jumpName = "九龙", r.showName = "九龙站"), 2 != r.error && 3 != r.error && 5 != r.type && !r.provincePromptName) {
      a ? ("历史" == r._from && m("", "", "历史搜索", "^点击^站点名:".concat(r.jumpName, "^")), "热门" == r._from && m("", "", "热门站点", "^点击^站点名:".concat(r.jumpName, "^")), "字母" == r._from && m("", "", "更多城市", "^点击^首字母:".concat(r._letter, "^点击城市:").concat(r.jumpName, "^")), "搜索" == r._from && m("", "", "搜索栏", "^点击^搜索框:选中^选中内容:".concat(r.jumpName, "^")), "附近" == r._from && m("", "", "定位城市推荐站点", "^点击^站点名:".concat(r.jumpName, "^"))) : ("历史" == r._from && m("", "", "历史搜索", "^tab选中:".concat(g, "^").concat(r.jumpName, "^")), "热门" == r._from && m("", "", "热门站点", "^tab选中:".concat(g, "^").concat(r.jumpName, "^")), "字母" == r._from && m("", "", "更多城市", "^tab选中:".concat(g, "^首字母:").concat(r._letter, "^点击城市:").concat(r.jumpName, "^")), "搜索" == r._from && m("", "", "搜索栏", "^tab选中:".concat(g, "^选中内容:").concat(r.jumpName, "^")), "附近" == r._from && m("", "", "定位城市推荐站点", "^tab选中:".concat(g, "^").concat(r.jumpName, "^")));
      var h = 2 == this.data.locationType ? "定位成功" : 3 == this.data.locationType ? "定位失败" : "获取定位";
      if ("定位" == r._from && m("search", "13", "/sbox/local/click", "|*|k:".concat(r.jumpName, "|*|locCId:").concat(o.cityId || "", "|*|resTp:").concat(n + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|state:").concat(h, "|*|")), "附近" == r._from && m("search", "13", "/sbox/near/click", "|*|k:".concat(r.jumpName, "|*|pos:").concat(p + 1, "|*|locCId:").concat(o.cityId || "", "|*|resTp:").concat(n + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|")), "历史" == r._from && m("search", "13", "/sbox/k/history", "|*|k:".concat(r.jumpName, "|*|pos:").concat(p + 1, "|*|locCId:").concat(o.cityId || "", "|*|resTp:").concat(n + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|")), "字母" == r._from && m("search", "13", "/sbox/k/indexkeyword", "|*|k:".concat(r.jumpName, "|*|pos:").concat(p + 1, "|*|locCId:").concat(o.cityId || "", "|*|resTp:").concat(n + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|")), ("搜索" == r._from || r.istrainNum) && r.detail && m("search", "13", r.trainOutlindCity || r.istrainNum ? "/jump" : "/sbox/ac/click", "".concat(r.detail)), ("到达小时达推荐" == r._from || "搜索页小时达推荐" == r._from) && m("search", "13", "/sbox/hourReach/click", "|*|k:".concat(r.jumpName, "|*|locCId:").concat(o.cityId || "", "|*|resTp:2|*|pgPath:/train/homepage|*|plat:5|*|入口:").concat(r._from, "|*|点击类型:城市|*|ab版本:").concat(c, "|*|")), "热门" == r._from && !s) {
        var u = r.detail || "|*|k:".concat(r.jumpName, "|*|pos:").concat(r._index + 1, "|*|locCId:").concat(o.cityId || "", "|*|resTp:").concat(n + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|ctTp:city|*|pgloc:hot|*|upf:null|*|");
        m("search", "13", "/sbox/k/hot", u)
      }
      if ("search" == t.currentTarget.dataset.click) {
        var y = r.detail || "|*|k:".concat(r.jumpName, "|*|pos:").concat(r._index + 1, "|*|locCId:").concat(o.cityId || "", "|*|resTp:").concat(n + 1, "|*|ab:").concat(r.ab, "|*|pgPath:").concat(e, "|*|plat:5|*|ctTp:city|*|pgloc:hot|*|upf:null|*|");
        m("search", "13", "/sbox/searchRecommend/click", y)
      }
      delete r.detail;
      var f = "search" == d.trainVm.options.from;
      f || r.istrainNum || d.trainVm.setCity(r), r.istrainNum ? wx.navigateTo({
        url: r.url
      }) : (r.trainOutlindCity || this.setHistoryCitys(r), f ? this.fromSearchToHome(r) : wx.navigateBack({
        delta: l
      }))
    }
  },
  fromSearchToHome: function(t) {
    var e = d.trainVm.options,
      a = e.trainStartCity,
      i = e.trainEndCity,
      n = {};
    0 == d.trainVm.options.type ? a = t : i = t, a && a.cityId && a.jumpName && (n.trainStartCity = a), i && i.cityId && i.jumpName && (n.trainEndCity = i), d.trainVm.setStorage(n), wx.reLaunch({
      url: "/page/home/index/index?tab=0&integrated=" + this.options.integrated || !1
    })
  },
  setHistoryCitys: function(t) {
    var e = this.data,
      a = e.trainActive,
      i = e.historyList,
      n = i[a];
    if ((t = JSON.parse(JSON.stringify(t)))._from = "历史", t.isRecommends) return this.setHistoryCitys(t.depart), void this.setHistoryCitys(t.dest);
    (n = n.filter((function(e) {
      return e && e.jumpName && e.jumpName != t.jumpName && e.showName && e.showName != t.showName
    }))).unshift(t), n.length >= 6 && (n.length = 6), i[a] = n, this.setData({
      historyList: i
    }), d.trainVm.setStorage({
      historyList: i
    })
  },
  emptyHistory: function() {
    var t = this.data,
      i = t.trainActive,
      n = t.historyList,
      o = t.type;
    n[i] = [], this.setData({
      historyList: n
    }), d.trainVm.setStorage({
      historyList: n
    }), a ? s.default.ev("/page/common/citytrain/citytrain", 2e3, "历史搜索", "^点击^清除历史^", "微信同程入口-城市选择页-老年版", "火车票") : s.default.ev("/page/common/citytrain/citytrain", 2e3, "清除历史", "火车票", "微信同程入口-首页-小程序", "火车票"), m("search", "13", "/sbox/k/history", "|*|k:clear|*|pos:|*|locCId:".concat(this.data.locationCity.cityId || "", "|*|resTp:").concat(o + 1, "|*|pgPath:").concat(e, "|*|plat:5|*|"))
  },
  getShowCar: function() {
    var t = this;
    return o(n().mark((function i() {
      var c, r, s, p, l, h, y, g, f, C, v, N, I, w;
      return n().wrap((function(i) {
        for (;;) switch (i.prev = i.next) {
          case 0:
            c = t.data.locationCity, r = d.trainVm.options, s = r.trainStartCity, p = r.trainEndCity, l = r.trainStartDate, h = r.type, y = r.rentalLocInfo, 0 == h ? s = c : p = c, f = (g = y || {}).cityId, C = g.cityName, v = g.longitude, N = g.latitude, I = g.poiName, w = g.address, s && p && l && !a && d.commonVm.ajax4({
              apis: [{
                method: "train_carxswitch",
                data: {
                  depType: s.type,
                  depCityId: s.cityId || "",
                  depCityName: s.cityName || "",
                  depStationCode: "9" == s.type ? s.code : "",
                  depStationName: "9" == s.type ? s.showName : "",
                  arrType: p.type,
                  arrCityId: p.cityId || "",
                  arrCityName: p.cityName || "",
                  arrStationCode: "9" == p.type ? p.code : "",
                  arrStationName: "9" == p.type ? p.showName : "",
                  depDate: l && l.value || "",
                  permanentAddress: I,
                  permanentCityId: f,
                  permanentCityName: C,
                  permanentLon: v,
                  permanentLat: N,
                  permanentDistrict: w
                }
              }],
              success: function() {
                var a = o(n().mark((function a(i) {
                  var o, c, r, s, p;
                  return n().wrap((function(a) {
                    for (;;) switch (a.prev = a.next) {
                      case 0:
                        o = wx.tcUtil.get(i, "data.Data.train_carxswitch", {}), c = Number(h) + 1, r = {
                          openFlag: 1 == o.switchResult && c == o.type,
                          type: o.type
                        }, t.setData({
                          trainUseCar: r
                        }), r.openFlag && (m("", "", "城市选择页-用车POI选择", "^曝光^".concat(2 == r.type ? "到达" : "出发", "^")), s = u.globalData.locationInfo.Id || "", p = t.data.type + 1, m("search", "13", "/show/usecar", "|*|locCId:".concat(s, "|*|resTp:").concat(p, "|*|pgPath:").concat(e, "|*|plat:5|*|")));
                      case 2:
                      case "end":
                        return a.stop()
                    }
                  }), a)
                })));
                return function(t) {
                  return a.apply(this, arguments)
                }
              }()
            });
          case 4:
          case "end":
            return i.stop()
        }
      }), i)
    })))()
  },
  selectPOI: function(t) {
    var a = this,
      i = this.getUserCarInfo(),
      n = "/page/newusecar/selectAddress/index?".concat(wx.tcUtil.JsonToQuery(i), "&notUsecarBack=true&refId=1316270351");
    wx.navigateTo({
      url: n,
      events: {
        onUsecarPoiInfo: function(t) {
          console.log(t);
          var e = t.usecardelta || 0,
            i = wx.tcUtil.get(getApp(), "globalData.train", {});
          "function" == typeof i.chooseTarget && i.chooseTarget(t), a.toSelectCity({
            currentTarget: {
              dataset: {
                index: 0,
                delta: e + 2,
                val: a.data.locationCity
              }
            }
          })
        }
      }
    });
    var o = 2 == this.data.trainUseCar.type ? "到达" : "出发";
    m("", "", "城市选择页-用车POI选择", "^点击^".concat(o, "^"));
    var c = u.globalData.locationInfo.Id || "",
      r = this.data.type + 1;
    m("search", "13", "/sbox/usecar/click", "|*|locCId:".concat(c, "|*|resTp:").concat(r, "|*|pgPath:").concat(e, "|*|plat:5|*|"))
  },
  getUserCarInfo: function() {
    var t = this.data.locationCity,
      e = Number(d.trainVm.options.type || 0) + 1;
    return 2, {
      cityId: t.cityId,
      cityName: t.cityName,
      productId: [0, 94, 93][e],
      type: ["", "start", "end"][e],
      bizSource: 2
    }
  },
  handleABResult: function() {
    return new Promise((function(t, e) {
      var a = "20240815_abtest_train_choosecity_suggest";
      p.default.getAbTesting([a], (function(e) {
        t("A" == (e = e || {})[a])
      }))
    }))
  },
  getNearbyStation: function() {
    var t = this;
    return o(n().mark((function a() {
      var i, c;
      return n().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return i = t.data.locationCity, a.next = 3, t.handleABResult();
          case 3:
            if (a.sent) {
              a.next = 5;
              break
            }
            return a.abrupt("return");
          case 5:
            c = {
              locationCity: i.cityId,
              lon: i.lng,
              lat: i.lat
            }, d.commonVm.requestData({
              method: "POST",
              url: "https://wx.17u.cn/homeapi/trainsearch/locationcitystationlist",
              data: c,
              canDomainDemotion: !0,
              success: function() {
                var a = o(n().mark((function a(o) {
                  var c, r, s, p, l, h;
                  return n().wrap((function(a) {
                    for (;;) switch (a.prev = a.next) {
                      case 0:
                        c = o.data, r = wx.tcUtil.get(c, "Data.records", []), s = [], r.forEach((function(t, e) {
                          var a = "city" === t.nameType,
                            i = {
                              showName: t.stationName || t.stationJumpName || "",
                              jumpName: t.stationJumpName || "",
                              cityName: t.cityName || "",
                              cityId: t.cityId || "",
                              id: t.id || "",
                              type: a ? "0" : "9",
                              bizType: t.biztype || "",
                              pinyin: t.spellName || "",
                              ab: t.abTest || "",
                              code: t.stationcode || "",
                              distanceShow: t.distanceShow || "",
                              _from: "附近",
                              _index: e,
                              detail: t.detail || ""
                            };
                          s.push(i)
                        })), d.trainVm.storage.trainStartCity, t.data.locationCity.cityId, t.setData({
                          nearbyStationList: s
                        }), p = u.globalData.locationInfo.Id || "", l = t.data.type + 1, s.length > 0 && (m("", "", "定位城市推荐站点", "^曝光^tab选中:".concat(g, "^").concat(i.cityName, "^")), h = s.map((function(t) {
                          return t.showName
                        })).join(","), m("search", "13", "/show/near", "|*|k:".concat(h, "|*|locCId:").concat(p, "|*|resTp:").concat(l, "|*|pgPath:").concat(e, "|*|plat:5|*|")));
                      case 7:
                      case "end":
                        return a.stop()
                    }
                  }), a)
                })));
                return function(t) {
                  return a.apply(this, arguments)
                }
              }()
            });
          case 7:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  }
}, h.default.methods));