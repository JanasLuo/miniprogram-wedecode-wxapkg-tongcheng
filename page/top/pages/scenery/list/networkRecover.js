var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t, r, n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  a = require("../../../utils/networkRecover"),
  i = (r = a) && r.__esModule ? r : {
    default: r
  },
  o = require("../../../utils/enum"),
  s = (0, i.default)({
    pageType: "list",
    debug: __wxConfig && "develop" === __wxConfig.envVersion,
    debugPrefix: "[scenery-network-recover]",
    getFailureKey: function(e) {
      return e ? "searchList" === e.type ? "searchList_" + e.tabIndex : e.type || "" : ""
    },
    retry: (t = function(e) {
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
    }(e().mark((function t(r) {
      var a, i, o, s, u, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (a = this.context || {}, i = a.getCityName, !r.getCityName || !i) {
              e.next = 5;
              break
            }
            return this.log("retry getCityName", r.getCityName), e.next = 5, i(r.getCityName.params.cityId, {
              _networkRecoverRetry: !0
            });
          case 5:
            if (!r.searchListTabInfo) {
              e.next = 12;
              break
            }
            if (this.log("retry tabConfig", r.searchListTabInfo), o = this.context || {}, !(s = o.reSearch)) {
              e.next = 11;
              break
            }
            return e.next = 11, s({
              _networkRecoverRetry: !0
            });
          case 11:
            return e.abrupt("return");
          case 12:
            if (u = this.context || {}, (c = u.listStore) && c.search) {
              e.next = 15;
              break
            }
            return e.abrupt("return");
          case 15:
            return this.log("retry searchList", Object.keys(r).map((function(e) {
              return r[e]
            })).filter((function(e) {
              return e && "searchList" === e.type
            })).map((function(e) {
              return e.tabIndex
            }))), e.next = 18, Promise.all(Object.keys(r).map((function(e) {
              return r[e]
            })).filter((function(e) {
              return e && "searchList" === e.type
            })).map((function(e) {
              return c.search(n({}, e.params, {
                _networkRecoverRetry: !0
              })).catch((function(e) {
                return e
              }))
            })));
          case 18:
          case "end":
            return e.stop()
        }
      }), t, this)
    }))), function(e) {
      return t.apply(this, arguments)
    })
  });
s.SEARCH_LIST_TAB_INFO_URL = "/wlfrontend/module/ticketFun/searchListTabInfo", s.SEARCH_LIST_URL = "/wlfrontend/module/list/searchList", s.GET_CITY_INFO_URL = "/wlfrontend/module/utils/getCityInfoV2", s.isNetworkError = a.isNetworkError, s.getNetworkSnapshot = a.getNetworkSnapshot, s.isFirstPageClearTabNetworkError = function(e, t, r) {
  return 1 === e && !0 === t && (0, a.isNetworkError)(r)
}, s.handleSearchListFail = function(e, t) {
  var r = e || {},
    n = r.tabIndex,
    a = r.page,
    i = r.clearTabData,
    s = (this.context || {}).listStore,
    u = s && s.tabDataList ? s.tabDataList[n] : null;
  u && (u.pageFinished = !0, u.requestStatus = o.ApiRequestStatus.TIMEOUT, this.log("handleSearchListFail", {
    tabIndex: n,
    page: a,
    clearTabData: i,
    error: t
  }), this.recordFail({
    type: "searchList",
    tabIndex: n,
    page: a,
    clearTabData: i,
    params: e,
    url: "/wlfrontend/module/list/searchList",
    error: t
  }))
}, exports.default = s;