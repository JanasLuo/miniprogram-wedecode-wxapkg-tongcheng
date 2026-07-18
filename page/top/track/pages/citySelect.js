Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n])
    }
    return t
  },
  e = require("../../utils/page"),
  r = function() {
    var t = getCurrentPages();
    return t[t.length - 1].searchStore || {}
  },
  n = function() {
    var t = (0, e.getCurrentPageArgs)(),
      r = t.businessType,
      n = "";
    return "0" === r ? n = "综合" : "1" === r ? n = "门票" : "2" === r && (n = "日游"), "index" === t.fromPage ? "首页" : n
  },
  i = function(t, i) {
    var u = t.resource,
      a = t.index,
      o = r(),
      d = o.keyword,
      c = o.searchResult,
      s = (0, e.getCurrentPageArgs)().cityId,
      l = {
        "搜索词": d
      };
    if (!c) return l;
    var y = u.destIdShow,
      C = u.title,
      f = u.destId,
      v = u.destLevel,
      I = 0,
      p = y ? y.split(",").map(Number).reverse() : [];
    return "3" === v ? I = Number(f) : "4" === v && (I = p[3] || 0), 100793 === i && (l.进入页面城市id = s, l.离开页面城市id = 0 === I ? s : I), l.位置 = String(a + 1), l.sug词 = C, l.类型 = function(t) {
      switch (t) {
        case "0":
          return "洲";
        case "1":
          return "国家";
        case "2":
          return "省份";
        case "3":
          return "城市";
        case "4":
          return "区县";
        default:
          return "其他"
      }
    }(v || ""), l.来源 = n(), l
  };
exports.default = {
  100788: function() {
    return {
      "来源": n()
    }
  },
  100789: function(e) {
    return t({}, this[100788](), {
      "停留时长": e
    })
  },
  100790: function() {
    var t = r().keyword;
    return {
      "来源": n(),
      "搜索词": t,
      "搜索词字数": t ? t.length : 0
    }
  },
  100791: function() {
    return this[100788]()
  },
  100792: function(t) {
    return i(t, 100792)
  },
  100793: function(t) {
    return i(t, 100793)
  },
  100794: function() {
    return {
      "搜索词": r().keyword,
      "来源": n(),
      "关键词解析类型": ""
    }
  },
  100795: function() {
    return this[100794]()
  },
  100796: function(t) {
    var e = t.selectCityId,
      r = t.locationCityId;
    return {
      "来源": n(),
      "进入页面城市id": e,
      "定位城市id": r
    }
  },
  100797: function(t) {
    var e = t.name,
      r = t.selectCityId,
      i = t.locationCityId;
    return {
      "tab名称": e,
      "来源": n(),
      "进入页面城市id": r,
      "定位城市id": i
    }
  },
  100799: function(t) {
    var e = t.name,
      r = t.locationText,
      i = t.selectCityId,
      u = t.locationCityId;
    return {
      "tab名称": e,
      "定位城市": r,
      "进入页面城市id": i,
      "定位城市id": u,
      "离开页面城市id": u,
      "来源": n()
    }
  },
  100801: function(t) {
    return {
      "tab名称": t.name,
      "历史城市": t.historyCity,
      "位置": t.index + "",
      "进入页面城市id": t.selectCityId,
      "定位城市id": t.locationCityId,
      "离开页面城市id": t.leaveCityId + "",
      "来源": n()
    }
  },
  100803: function(t) {
    var e = t.name,
      r = t.popularCity,
      i = t.index,
      u = t.selectCityId,
      a = t.locationCityId,
      o = t.isLabel;
    return {
      "tab名称": e,
      "热门城市": r,
      "位置": i + "",
      "进入页面城市id": u,
      "定位城市id": a,
      "离开页面城市id": t.leaveCityId + "",
      "是否配置标签": o ? "是" : "否",
      "来源": n()
    }
  },
  100805: function(t) {
    var e = t.name,
      r = t.popularCityOne,
      i = t.popularCityTwo,
      u = t.popularCityThree,
      a = t.selectCityId;
    return {
      "tab名称": e,
      "热配项一级名称": r,
      "热配项二级名称": i,
      "热配项三级名称": u,
      "定位城市id": t.locationCityId,
      "进入页面城市id": a,
      "离开页面城市id": t.leaveCityId + "",
      "来源": n()
    }
  },
  100807: function(t) {
    var e = t.name,
      r = t.letterCityOne,
      i = t.letterCityTwo,
      u = t.selectCityId;
    return {
      "tab名称": e,
      "字母导航栏一级名称": r,
      "字母导航栏二级名称": i,
      "定位城市id": t.locationCityId,
      "进入页面城市id": u,
      "离开页面城市id": t.leaveCityId + "",
      "来源": n()
    }
  }
};