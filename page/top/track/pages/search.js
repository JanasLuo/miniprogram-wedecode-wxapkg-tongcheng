Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = function() {
    var e = getCurrentPages();
    return e[e.length - 1].searchStore || {}
  },
  r = function(e) {
    if (!e) return "";
    switch (e) {
      case "POI":
        return "景区词";
      case "DEST_THEME":
        return "目的地+主题词";
      case "PURE_DEST":
        return "目的地";
      case "PURE_THEME":
        return "景区主题词";
      case "DEST_POI":
        return "目的地+景区词";
      case "CONTAINS_THEME":
        return "主题词+普通关键词";
      case "CONTAINS_POI":
        return "景区词+普通关键词";
      case "POI_AROUND_THEME":
        return "主题词+景区词";
      case "NEARBY":
        return "特殊词";
      case "BUSINESS":
        return "业务场景词";
      case "COMMON_KEYWORD":
        return "普通关键词";
      case "DEST_STOP_WORD_O":
        return "目的地+普通关键词";
      case "DEST_AROUND_THEME":
        return "目的地+主题词+普通关键词";
      default:
        return "普通关键词"
    }
  },
  n = function(e, r, n) {
    var t = e && e.showDesc || r;
    return isNaN(Number(t)) ? t || "" : "" + (e && e.prefixDesc || "") + t + "元" + ("wifi" === n ? "/天起" : "起")
  },
  t = function(t, u) {
    var c = u.resource,
      s = u.index,
      i = u.cityIndex,
      a = e(),
      o = a.keyword,
      f = a.searchResult,
      d = {
        "搜索词": o
      };
    if (!f) return d;
    d.关键词解析类型 = r(f.scene);
    var h = c.destination,
      m = c.searchTag,
      O = c.title,
      T = c.viewType,
      l = c.resourceId,
      E = c.commentScore,
      b = c.fullMatchSecondTitleList,
      S = c.rankInfoShow,
      _ = c.showPrice,
      N = c.showPriceDesc,
      D = c.promotionLabelList,
      g = c.destInfoList,
      v = c.themeList,
      k = c.emsInfo,
      w = c.bookShowDesc,
      I = c.hotDest;
    switch (Object.assign(d, {
        searchTag: m,
        "位置": s + 1
      }), t) {
      case 100741:
      case 100742:
        d.业务词条类型 = function(e) {
          return "destDayTour" === e ? "日游" : "destCard" === e ? "电话卡" : "destWifi" === e ? "Wi-Fi" : "目的地"
        }(T);
        var P = h && h.level;
        d.类型 = 1 === P ? "国家" : 2 === P ? "省份" : "地级市";
        break;
      case 100743:
      case 100744:
        d.展示名称 = O, d.业务词条类型 = "destSceneryPure" === T ? "门票" : "destDayTourPure" === T ? "日游" : o;
        break;
      case 100745:
      case 100746:
        var y = I[i];
        d.展示名称 = y && (y.shortName || y.name) || "", d.城市位置 = i + 1;
        break;
      case 100747:
      case 100748:
      case 100749:
      case 100750:
        Object.assign(d, {
          poiid: l,
          "景点名称": O,
          "评分": E || "",
          "标签": b && b.join(",") || "",
          "亮点": "",
          "外显价格": n(_, N, T),
          "榜单": S ? "" + S.cityName + S.desc : "",
          "优惠类型": D && D.length && D.map((function(e) {
            return e.label
          })).join(",") || ""
        });
        break;
      case 100751:
      case 100752:
        Object.assign(d, {
          poiid: l,
          "景点名称": O,
          "评分": E || "",
          "景点位置": g && g[0] && g[0].destName || "",
          "标签": v && v.map((function(e) {
            return e.secondThemeName
          })).join(",") || "",
          "亮点": "",
          "外显价格": n(_, N, T)
        });
        break;
      case 100753:
      case 100754:
        Object.assign(d, {
          "产品id": l,
          "产品名称": O,
          "所属城市": h && (h.shortName || h.name) || ""
        });
        break;
      case 100755:
      case 100756:
        Object.assign(d, {
          "产品id": l,
          "产品名称": O
        });
        break;
      case 100757:
      case 100758:
      case 100759:
      case 100760:
        Object.assign(d, {
          "产品id": l,
          "产品名称": O,
          "取货方式": k || "",
          "可订日期": w || "",
          "外显价格": n(_, N, T)
        })
    }
    return d
  };
exports.default = {
  100733: function(e) {
    return {
      "停留时长": e
    }
  },
  100764: function() {
    var r = e(),
      n = r.keyword,
      t = r.hotSearchWord;
    return {
      keyword: n,
      "是否底纹词": t && t.title ? "是" : "否"
    }
  },
  100765: function(e) {
    var r = e.item,
      n = e.index;
    return {
      "历史搜索词": r.__keyword,
      "位置": n + 1
    }
  },
  100766: function(e) {
    return this[100765](e)
  },
  100770: function(e) {
    return {
      "按钮": e ? "清空" : "取消"
    }
  },
  100775: function(e) {
    var r = e.item,
      n = e.index;
    return {
      "搜索词": r.title,
      "搜索词类型": r.IsFromApi ? "推荐" : "人工",
      "位置": n + 1
    }
  },
  100776: function(e) {
    return this[100775](e)
  },
  100781: function(e) {
    var r = e.item,
      n = e.index;
    return {
      "产品id": r.resId,
      "产品名称": r.name,
      "位置": n + 1
    }
  },
  100782: function(e) {
    return this[100781](e)
  },
  100783: function(e) {
    return this[100781](e)
  },
  100784: function(e) {
    return this[100781](e)
  },
  100785: function(e) {
    return this[100781](e)
  },
  100786: function(e) {
    return this[100781](e)
  },
  100737: function() {
    var n = e(),
      t = n.keyword,
      u = n.searchResult;
    return {
      "搜索词": t,
      "搜索词字数": t && t.length || 0,
      "关键词解析类型": r(u && u.scene),
      searchtag: u && u.resources && u.resources[0] && u.resources[0].searchTag || ""
    }
  },
  100738: function() {
    return this[100737]()
  },
  100741: function(e) {
    return t(100741, e)
  },
  100743: function(e) {
    return t(100743, e)
  },
  100744: function(e) {
    return t(100744, e)
  },
  100745: function(e) {
    return t(100745, e)
  },
  100746: function(e) {
    return t(100746, e)
  },
  100747: function(e) {
    return t(100747, e)
  },
  100748: function(e) {
    return t(100748, e)
  },
  100749: function(e) {
    return t(100749, e)
  },
  100750: function(e) {
    return t(100750, e)
  },
  100751: function(e) {
    return t(100751, e)
  },
  100752: function(e) {
    return t(100752, e)
  },
  100753: function(e) {
    return t(100753, e)
  },
  100754: function(e) {
    return t(100754, e)
  },
  100755: function(e) {
    return t(100755, e)
  },
  100756: function(e) {
    return t(100756, e)
  },
  100757: function(e) {
    return t(100757, e)
  },
  100758: function(e) {
    return t(100758, e)
  },
  100759: function(e) {
    return t(100759, e)
  },
  100760: function(e) {
    return t(100760, e)
  },
  100761: function(e) {
    return t(100761, e)
  },
  100762: function(e) {
    return t(100762, e)
  }
};