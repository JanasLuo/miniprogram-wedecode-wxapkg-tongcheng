function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = Object.assign || function(t) {
  for (var e = 1; e < arguments.length; e++) {
    var i = arguments[e];
    for (var s in i) Object.prototype.hasOwnProperty.call(i, s) && (t[s] = i[s])
  }
  return t
};
exports.getSearchStore = function() {
  var t = getCurrentPages(),
    h = t[t.length - 1] || {};
  return h.searchStore || (h.searchStore = (0, i.observable)({
    statusBarHeight: 40,
    navBarHeight: 0,
    user: {
      unionId: "",
      openId: "",
      memberId: "",
      sectoken: ""
    },
    residentCityId: "",
    residentCityName: "",
    locationInfo: null,
    businessType: 1,
    fromPage: "",
    cityId: "",
    cityName: "",
    keyword: "",
    hotSearchWord: null,
    oldHotSearchWord: null,
    isOldList: !1,
    noTab: !1,
    backData: null,
    searchResult: null,
    isCitySelect: !1,
    storageList: [],
    historyList: [],
    availableList: [],
    pageInited: !1,
    resetStore: function() {
      this.businessType = 1, this.fromPage = "", this.cityId = "", this.cityName = "", this.keyword = "", this.hotSearchWord = null, this.oldHotSearchWord = null, this.isOldList = !1, this.searchResult = !1, this.isCitySelect = !1, this.pageInited = !1
    },
    setNavBarHeight: function() {
      this.statusBarHeight = r.globalData.statusBarHeightNew, this.navBarHeight = r.globalData.totalNavHeightNew - r.globalData.statusBarHeightNew
    },
    setPageParams: function(t) {
      this.cityId = t.cityId, this.cityName = t.cityName, this.businessType = Number(t.businessType) || 1, this.fromPage = t.fromPage, this.keyword = t.keyword, this.noTab = t.noTab, this.hotSearchWord = t.hotSearchWord, this.oldHotSearchWord = t.oldHotSearchWord, this.isOldList = t.isOldList
    },
    setLocationInfo: function(t) {
      this.locationInfo = t.locationInfo, this.pageInited = t.pageInited
    },
    setUser: function(t) {
      this.user = t
    },
    setKeyword: function(t) {
      this.keyword = t
    },
    setSearchResult: function(t) {
      this.searchResult = t
    },
    setCityId: function(t) {
      this.cityId = t
    },
    setCityName: function(t) {
      this.cityName = t
    },
    setCitySelectPage: function(t) {
      this.isCitySelect = t.isCitySelect, this.cityId = t.cityId, this.cityName = t.cityName, this.hotSearchWord = t.hotSearchWord
    },
    getStorageList: function() {
      this.storageList = wx.getStorageSync(n) || [], this.availableList = this.storageList.filter((function(t) {
        return t.__time > Date.now() - o
      }));
      var t = a.default.deepClone(this.availableList),
        e = this.businessType;
      (t = 1 === e || 2 === e ? t.filter((function(t) {
        return t.__pageBusinessType === e
      })) : a.default.removeDuplicates(t, "title", "__pageBusinessType", 1)).sort((function(t, e) {
        return e.__time - t.__time
      })), this.historyList = t
    },
    getResidentCity: function() {
      var t = this;
      s.default.residentCity({
        timeout: 3e3,
        callback: function(e) {
          e && e.Data && (t.residentCityId = e.Data.cityId, t.residentCityName = e.Data.cityName)
        }
      })
    },
    setHistoryItem: function(t, i) {
      var s = this.businessType,
        r = t.title,
        o = t.__pageBusinessType,
        h = a.default.deepClone(this.availableList),
        c = h.findIndex((function(t) {
          return [1, 2].includes(s) ? t.title === r && 1 === t.__pageBusinessType : t.title === r && t.__pageBusinessType === s
        }));
      c > -1 && h.splice(c, 1), o || (t.__pageBusinessType = 2 === s ? 2 : 1, t.__keyword = i), delete t.ch, h.unshift(e({}, t, {
        __time: Date.now()
      })), wx.setStorageSync(n, h), this.getStorageList()
    },
    clearHistory: function() {
      var t = this.businessType,
        e = [];
      [1, 2].includes(t) && (e = this.availableList.filter((function(e) {
        return e.__pageBusinessType !== t
      }))), wx.setStorageSync(n, e), this.getStorageList()
    }
  })), h.searchStore
};
var i = require("../miniStore.js"),
  s = t(require("../../../../util/residentCity")),
  a = t(require("../../utils/index")),
  r = getApp(),
  n = "scenery_search_history",
  o = 6048e5;