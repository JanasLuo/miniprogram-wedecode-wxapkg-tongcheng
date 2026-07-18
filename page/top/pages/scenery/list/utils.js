var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, i) {
        try {
          var o = t[a](i),
            s = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}

function n(e) {
  var t = e.theme,
    r = e.themeid,
    n = e.ThemeIds,
    a = e.filter,
    i = e.distance,
    o = e.dayTripTheme,
    s = e.sort,
    u = e.tab,
    c = e.filterType,
    f = [],
    d = t || r || n;
  if (d && d.split(",").forEach((function(e) {
      f.push({
        type: y.ListFilterItemType.THEME,
        value: e
      })
    })), o && o.split(",").forEach((function(e) {
      f.push({
        type: y.ListFilterItemType.TRAVEL_OPTION,
        value: e
      })
    })), a) {
    var l = y.ListFilterItemType.SCENERY_FILTER;
    "0" === u ? l = y.ListFilterItemType.ALL_TAB_FILTER : "2" === u && (l = y.ListFilterItemType.DAY_TRAVEL_FILTER), a.split(",").forEach((function(e) {
      f.push({
        type: c || l,
        value: e,
        __menuType: l
      })
    }))
  }
  return i && i.split(",").forEach((function(e) {
    f.push({
      type: "DISTANCE",
      value: e
    })
  })), s && f.push({
    type: y.ListFilterItemType.SORT,
    value: s
  }), f
}

function a(e) {
  if (e && e.tabInfoList) {
    var t = (0, y.getListStore)(),
      r = Number(p.default.getOptions().tab || -1);
    (0 > r || r > 2) && (r = -1);
    var n = e.tabInfoList.filter((function(e) {
        return e.tabId && (e.tabId === r || e.total)
      })) || [],
      a = [];
    a = n.length < 2 ? e.tabInfoList.filter((function(e) {
      return e.tabId === r
    })) || [] : e.tabInfoList.filter((function(e) {
      return 0 === e.tabId || e.tabId === r || e.total
    })) || [];
    var i = t.tabAllInfo ? JSON.parse(JSON.stringify(t.tabAllInfo)) : null;
    i ? i.tabInfoList && (i.tabInfoList.forEach((function(t) {
      if (!a.some((function(e) {
          return e.tabId === t.tabId
        }))) {
        var r = e.tabInfoList.find((function(e) {
          return e.tabId === t.tabId
        }));
        a.push(r || t)
      }
    })), i.tabInfoList = a, i.notice = e.notice || "") : i = s({}, e, {
      tabInfoList: a
    }), i.tabInfoList.sort((function(e, t) {
      return e.tabId - t.tabId
    })), t.setTabAllInfo(i)
  }
}

function i(e, t, r) {
  return e.children ? e.children.findIndex((function(e) {
    return e.type === t && e.value === r
  })) : -1
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.fetchTabConfig = exports.reSearch = exports.getCityName = exports.initPageParams = void 0;
var o, s = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  u = (exports.initPageParams = (o = r(e().mark((function t(r, a) {
    var i, o, s, f, d, p, b, m, h, v, T, g, L, x, _;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return i = r.keyword, o = r.keyWord, s = r.wxkeyword, f = r.tab, d = r.noTab, e.next = 3, (0, I.getCityByQuery)(!0);
        case 3:
          return p = e.sent, b = p.id, m = p.name, h = f ? Number(f) : 1, v = n(r), e.next = 10, l.default.getCacheUserInfo();
        case 10:
          T = e.sent, g = T.unionId, L = T.openId, x = T.memberId, _ = T.sectoken, (0, y.getListStore)().setPageParams({
            cityId: b,
            cityName: decodeURIComponent(m),
            keyword: decodeURIComponent(i || o || s || ""),
            activeTab: h > -1 && 3 > h ? h : 1,
            noTab: "1" === d,
            queryFilter: v,
            user: {
              unionId: g,
              openId: L,
              memberId: x,
              sectoken: _
            }
          }), b && !m && u(b), a(), c();
        case 19:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e, t) {
    return o.apply(this, arguments)
  }), exports.getCityName = function() {
    var t = r(e().mark((function t(r) {
      var n, a, i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, d.default.getCityInfoV2({
              params: {
                ids: r
              }
            });
          case 3:
            if (n = e.sent, !b.default.isNetworkError(n)) {
              e.next = 7;
              break
            }
            return b.default.recordFail({
              type: "getCityName",
              url: b.default.GET_CITY_INFO_URL,
              params: {
                cityId: r
              },
              error: n
            }), e.abrupt("return");
          case 7:
            b.default.markSuccess({
              type: "getCityName",
              _networkRecoverRetry: i._networkRecoverRetry
            }), a = n && n.Body && n.Body[0] ? n.Body[0].name : "", (0, y.getListStore)().setCityName(a), e.next = 16;
            break;
          case 12:
            e.prev = 12, e.t0 = e.catch(0), b.default.recordFail({
              type: "getCityName",
              url: b.default.GET_CITY_INFO_URL,
              params: {
                cityId: r
              },
              error: e.t0
            }), console.log("getCityName error", e.t0);
          case 16:
          case "end":
            return e.stop()
        }
      }), t, this, [
        [0, 12]
      ])
    })));
    return function(e) {
      return t.apply(this, arguments)
    }
  }()),
  c = exports.reSearch = function() {
    var t = r(e().mark((function t() {
      var r, n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if ((r = (0, y.getListStore)()).resetPageData(), r.getPromotionPlans(), r.noTab) {
              e.next = 6;
              break
            }
            return e.next = 6, f(n);
          case 6:
          case "end":
            return e.stop()
        }
      }), t, this)
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }(),
  f = exports.fetchTabConfig = function() {
    var t = r(e().mark((function t() {
      var r, n, i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = (0, y.getListStore)(), e.prev = 1, r.setTabCompleted(!1), e.next = 5, d.default.searchListTabInfo({
              params: {
                chooseDestId: Number(r.cityId),
                keyword: r.keyword,
                tabType: r.activeTab
              },
              retryCount: 1
            });
          case 5:
            if (n = e.sent, !b.default.isNetworkError(n)) {
              e.next = 9;
              break
            }
            return b.default.recordFail({
              type: "searchListTabInfo",
              url: b.default.SEARCH_LIST_TAB_INFO_URL,
              error: n
            }), e.abrupt("return");
          case 9:
            b.default.markSuccess({
              type: "searchListTabInfo",
              _networkRecoverRetry: i._networkRecoverRetry
            }), n && n.Body && n.Body.tabAllInfo && a(n.Body.tabAllInfo), r.setPageScroll(), e.next = 18;
            break;
          case 14:
            e.prev = 14, e.t0 = e.catch(1), b.default.recordFail({
              type: "searchListTabInfo",
              url: b.default.SEARCH_LIST_TAB_INFO_URL,
              error: e.t0
            }), console.log("fetchTabConfig error", e.t0);
          case 18:
            return e.prev = 18, r.setTabCompleted(!0), e.finish(18);
          case 21:
          case "end":
            return e.stop()
        }
      }), t, this, [
        [1, 14, 18, 21]
      ])
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }();
exports.resetCityIdAndKeyword = function(e) {
  var t = (0, y.getListStore)(),
    r = e.cityId,
    n = e.keyword,
    a = t.cityId,
    i = t.keyword;
  "cityId" in e || (r = a), "keyword" in e || (n = i), t.setCityIdAndKeyword(e), (String(r) !== String(a) || n !== i) && c()
}, exports.setTabConfig = a, exports.initFilters = function(e, t) {
  t.forEach((function(t) {
    var r = null,
      n = t.type,
      a = t.value;
    n === y.ListFilterItemType.SORT ? (e.some((function(e, o) {
      var s = i(e, n, a);
      return s > -1 && (r = {
        menuIndex: o,
        sectionIndex: 0,
        childIndex: s,
        name: t.name || e.children[s].name
      }, !0)
    })), r && Object.assign(t, r)) : (e.some((function(e, o) {
      return !!e.children && e.children.some((function(e, s) {
        var u = i(e, n, a);
        return u > -1 && (r = {
          menuIndex: o,
          sectionIndex: s,
          itemIndex: u,
          name: t.name || e.children[u].name
        }, !0)
      }))
    })), r && Object.assign(t, r))
  }))
};
var d = t(require("../../../utils/api")),
  l = t(require("../../../utils/User")),
  p = t(require("../../../utils/navigation")),
  I = require("../../../utils/location"),
  y = require("../../../stores/index"),
  b = t(require("./networkRecover"));
require("../../../../../util/userInfo");