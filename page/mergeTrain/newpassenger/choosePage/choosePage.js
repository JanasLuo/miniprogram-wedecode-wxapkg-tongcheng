var t, e = require("../../../mergeTraincommon/new/script/api"),
  a = require("../../../mergeTraincommon/new/script/reqService.js"),
  i = (t = a) && t.__esModule ? t : {
    default: t
  },
  r = require("../../../mergeTraincommon/script/tUtil.js"),
  n = getApp();
Page({
  data: {
    placeholder: "",
    keywords: "",
    list: [],
    searchList: [],
    letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    showLetter: !1,
    selectedLetter: "",
    isRunSearch: !1,
    showClear: !1,
    scrollTop: 0,
    inputFocus: !1
  },
  pageRawData: [],
  searchRawData: [],
  onLoad: function(t) {
    r.pageEvent(), wx.hideShareMenu();
    var e = t.type,
      a = "",
      i = "",
      n = "",
      s = "province" !== e,
      o = function(t, e, r) {
        n = "选择" + t, i = r || "", a = "请输入" + e
      },
      u = {
        country: function() {
          return o("国家/地区", "国家/地区名称")
        },
        province: function() {
          return o("省份", "省份名称")
        },
        city: function() {
          return o("城市", "城市中文名或拼音", "A")
        },
        school: function() {
          return o("学校", "学校中文名或拼音", "A")
        }
      } [e];
    u && u(), wx.setNavigationBarTitle({
      title: n
    }), this.setData({
      placeholder: a,
      showLetter: s,
      selectedLetter: i
    }), this.queryData()
  },
  queryData: function(t, e) {
    var a = this,
      i = this.options.type;
    if (i) {
      var r = this["query" + (i[0].toUpperCase() + i.substring(1))];
      r && r(t, (function(t, i) {
        var r = a.data.isRunSearch;
        a.setData(function(t, e, a) {
          return e in t ? Object.defineProperty(t, e, {
            value: a,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }) : t[e] = a, t
        }({}, r ? "searchList" : "list", t)), a[r ? "searchRawData" : "pageRawData"] = i, e && e()
      }))
    }
  },
  queryCountry: function(t, a) {
    var s = this;
    this.pageRawData && this.pageRawData.length || (this.pageRawData = n.globalData.train.allCountry || []);
    var o = this.pageRawData;
    return o && o.length ? (o = this.filterExcludeId(o), void(a && a(this.country2List(t, o), o))) : (r.showLoading(), void i.default.apiGet(e.apiList.queryAllCountry).then((function(e) {
      r.hideLoading();
      var i = void 0,
        n = e && e.countryInfoList || [];
      i = n && n.length ? n : [{
        value: "中国CHINA",
        id: "CN"
      }], i = s.filterExcludeId(i), a && a(s.country2List(t, i), i)
    })))
  },
  filterExcludeId: function(t) {
    var e = this;
    return (t || []).filter((function(t) {
      return t.id !== e.options.excludeId
    }))
  },
  country2List: function(t, e) {
    t = (t || "").toUpperCase();
    for (var a = [], i = this.data.isRunSearch, r = 0; r < e.length; r++) {
      var n = e[r];
      i && (n.value || "").toUpperCase().indexOf(t) < 0 || (i || 0 == (n.id || "").toUpperCase().indexOf(t)) && a.push({
        index: r,
        text: n.value
      })
    }
    return a
  },
  onInput: function(t) {
    var e = this;
    this.setData({
      keywords: t.detail.value
    }), this.timer && clearTimeout(this.timer), this.timer = setTimeout((function() {
      var t = (e.data.keywords || "").trim();
      t ? e.queryData(t) : (e.searchRawData = [], e.setData({
        searchList: []
      }))
    }), 300)
  },
  onFocus: function() {
    this.setData({
      isRunSearch: !0,
      searchList: this.data.keywords ? this.data.searchList : [],
      showClear: !0
    })
  },
  onBlur: function() {
    var t = {
      showClear: !1
    };
    this.data.keywords || (t.isRunSearch = !1), this.setData(t)
  },
  onClear: function() {
    this.setData({
      keywords: "",
      showClear: !1,
      inputFocus: !0
    })
  },
  onLetterTap: function(t) {
    var e = t.target.dataset.val;
    this.setData({
      keywords: "",
      scrollTop: 0,
      isRunSearch: !1,
      selectedLetter: e
    }), this.queryData(e)
  },
  onSelected: function(t) {
    var e, a = this.options.type,
      i = t.currentTarget.dataset.index,
      r = this[this.data.isRunSearch ? "searchRawData" : "pageRawData"][i];
    (e = "country" === a ? {
      text: r.value,
      code: r.id
    } : {
      text: r.ChineseName,
      code: r.StationTelecode
    }) && this.noticePreviousPage(e)
  },
  noticePreviousPage: function(t) {
    var e = this,
      a = getCurrentPages(),
      i = a[a.length - 2];
    wx.navigateBack({
      delta: 1,
      complete: function() {
        i && i.receiveChooseData && i.receiveChooseData(e.options.type, t, e.options.tag || "")
      }
    })
  },
  onShow: function() {}
});