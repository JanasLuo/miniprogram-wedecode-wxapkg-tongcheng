Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i])
    }
    return t
  },
  e = require("../../stores/index"),
  r = function() {
    var t = (0, e.getListStore)(),
      r = t.activeTab,
      i = t.tabAllInfo,
      n = t.cityId,
      a = t.cityName,
      o = t.keyword,
      c = t.tabDataList,
      d = t.jumpSearchFlag,
      u = t.jumpBk3Flag,
      s = c[r],
      l = "";
    if (i && i.tabInfoList) {
      var y = i.tabInfoList.find((function(t) {
        return t.tabId === r
      }));
      y && (l = y.tabName || "")
    }
    var f = "",
      b = "",
      v = "",
      I = "",
      m = "",
      h = "";
    return s && s.searchResult && (s.searchResult && (f = s.searchResult.responseId, b = s.resourceCount, h = s.searchResult.searchTag || "", s.searchResult.intendedCity && (v = s.searchResult.intendedCity.name, I = s.searchResult.intendedCity.id)), m = s.selectFilterItems.map((function(t) {
      return t.name
    })).join("&")), {
      cityId: n,
      cityName: a,
      keyword: o || "空",
      activeTab: r,
      activeTabName: l,
      requestId: f,
      filter: m || "空",
      toSearch: d ? "是" : "否",
      toBk3: u ? "是" : "否",
      maxIndex: b,
      sortCity: v,
      sortCityId: I,
      searchtag: h
    }
  };
exports.default = {
  100597: function(i) {
    var n = r(),
      a = n.activeTabName,
      o = n.requestId,
      c = n.keyword,
      d = n.filter,
      u = n.sortCity,
      s = n.sortCityId,
      l = (0, e.getListStore)().productRecommends.find((function(t) {
        return t.sceneryId === i.resourceId
      })),
      y = i.labelList.find((function(t) {
        return "3" === t.tagType
      })) || {};
    return t({
      "tab类型": a,
      "请求id": o,
      keyword: c,
      "筛选条件": d,
      "排序城市": u,
      "排序城市id": s,
      "模型重排分": i.modelScore,
      "位置": i.globalIndex,
      "外显价格": [wx.tcUtil.get(i, "showPrice.prefixDesc"), wx.tcUtil.get(i, "showPrice.showDesc") || i.showPriceDesc].filter(Boolean).join(""),
      "优惠金额": i.benefitsAvailableInfos && i.benefitsAvailableInfos.reduce((function(t, e) {
        return parseFloat((t + Number(e.amount)).toFixed(2))
      }), 0) || wx.tcUtil.get(i, "couponInfo.couponAmount") || "",
      "优惠类型": i.benefitsAvailableInfos && i.benefitsAvailableInfos.map((function(t) {
        return t.labelName
      })).join("&"),
      "下挂小尾巴类型": wx.tcUtil.get(l, "navBarId") && {
        29905: "一日游",
        29908: "讲解服务",
        29909: "人气酒店",
        29910: "门票+讲解",
        29912: "景区接送",
        29916: "游玩项目"
      } [l.navBarId] || "无",
      "下挂名称": [wx.tcUtil.get(l, "title"), wx.tcUtil.get(l, "afterPrice")].filter(Boolean).join("&") || "无",
      "小尾巴产品id": wx.tcUtil.get(l, "uniqueKey") || "",
      "小尾巴产品有无优惠": wx.tcUtil.get(l, "discountAmount") > 0 ? "有" : "无",
      "类型": "recommend" === i.listType ? "推荐结果集" : "搜索结果集",
      searchtag: i.searchTag,
      "标签内容": i.labelList.map((function(t) {
        return t.tagName
      })).join("&"),
      "榜单": [wx.tcUtil.get(i, "rankInfoShow.cityName"), wx.tcUtil.get(i, "rankInfoShow.desc")].filter(Boolean).join(""),
      "评分": i.commentScore,
      "资源类型": "yry" === i.bizType ? "一日游" : "景区",
      "产品id": i.resourceId,
      "产品名称": i.resourceName
    }, i.hotTopic ? {
      "热点标题": i.hotTopic.title || "空",
      "热点类别": i.hotTopic.type || "空",
      "舒适度描述": (i.labelList.find((function(t) {
        return t.trafficFlowType
      })) || {}).tagName || "空"
    } : {}, {
      "玩法标签名": y.tagName || "",
      "节假日氛围文案": i.holidayNotice || "无"
    })
  },
  100599: function(e) {
    var r = e.scenery,
      i = e.clickType;
    return t({}, this[100597](r), {
      "操作": ["卡片点击", "小尾巴点击", "热点点击"][i]
    })
  },
  100632: function() {
    var t = r();
    return {
      "tab类型": t.activeTabName,
      "排序城市": t.sortCity,
      "排序城市id": t.sortCityId
    }
  },
  100633: function() {
    var t = r();
    return {
      "tab类型": t.activeTabName,
      "排序城市": t.sortCity,
      "排序城市id": t.sortCityId
    }
  },
  100616: function(t) {
    return {
      "tab类型": r().activeTabName,
      "内容": t
    }
  },
  100617: function(t) {
    return {
      "tab类型": r().activeTabName,
      "内容": t
    }
  },
  100622: function(t) {
    var e = r(),
      i = e.activeTabName,
      n = e.keyword,
      a = e.filter,
      o = e.sortCity,
      c = e.sortCityId;
    return {
      "tab类型": i,
      "请求id": e.requestId,
      keyword: n,
      "筛选条件": a,
      "排序城市": o,
      "排序城市id": c,
      "类型": "list" === t.listType ? "空搜推荐" : "搜索补偿推荐",
      "位置": t.listIndex,
      "推荐酒店id": t.hotelId,
      "推荐酒店名称": t.hotelName,
      "酒店资源位置": t.hotelIndex + 1,
      "酒店价格": t.hotelPrice || "未展示"
    }
  },
  100623: function(t) {
    var e = r(),
      i = e.activeTabName,
      n = e.keyword,
      a = e.filter,
      o = e.sortCity,
      c = e.sortCityId;
    return {
      "tab类型": i,
      "请求id": e.requestId,
      keyword: n,
      "筛选条件": a,
      "排序城市": o,
      "排序城市id": c,
      "类型": "list" === t.listType ? "空搜推荐" : "搜索补偿推荐",
      "位置": t.listIndex,
      "操作": t.operation,
      "推荐酒店id": t.hotelId,
      "推荐酒店名称": t.hotelName,
      "酒店资源位置": t.hotelIndex + 1,
      "酒店价格": t.hotelPrice || "未展示"
    }
  },
  100626: function(t) {
    var e = r(),
      i = e.activeTabName,
      n = e.keyword,
      a = e.filter;
    return {
      "tab类型": i,
      "排序城市": e.sortCity,
      "排序城市id": e.sortCityId,
      keyword: n,
      "筛选条件": a,
      "推荐酒店资源坑位": t.listIndex,
      "推荐酒店id": t.hotelId,
      "推荐酒店名称": t.hotelName,
      "酒店位置": t.hotelIndex,
      "酒店价格": t.hotelPrice,
      "接口返回次数": t.responseIndex
    }
  },
  100627: function(t) {
    var e = r(),
      i = e.activeTabName,
      n = e.keyword,
      a = e.filter;
    return {
      "tab类型": i,
      "排序城市": e.sortCity,
      "排序城市id": e.sortCityId,
      keyword: n,
      "筛选条件": a,
      "推荐酒店资源坑位": t.listIndex,
      "推荐酒店id": t.hotelId,
      "推荐酒店名称": t.hotelName,
      "酒店位置": t.hotelIndex,
      "酒店价格": t.hotelPrice,
      "接口返回次数": t.responseIndex
    }
  },
  100583: function() {
    var t = r(),
      e = t.activeTabName,
      i = t.sortCity,
      n = t.sortCityId;
    return {
      "tab类型": e,
      "请求id": t.requestId,
      "排序城市": i,
      "排序城市id": n
    }
  },
  100584: function(t) {
    var e = r();
    return {
      "tab类型": e.activeTabName,
      "请求id": e.requestId,
      "停留时长": t
    }
  },
  100585: function() {
    var t = r(),
      e = t.activeTabName,
      i = t.requestId,
      n = t.toSearch,
      a = t.toBk3;
    return {
      "tab类型": e,
      "请求id": i,
      "触发方式": "顶部返回",
      "是否检索": n,
      "浏览资源数": t.maxIndex,
      "是否点击浏览过景区": a
    }
  },
  100598: function(t) {
    var e = r();
    return {
      "tab类型": e.activeTabName,
      "请求id": e.requestId,
      keyword: e.keyword,
      "筛选条件": e.filter,
      "排序城市": e.sortCity,
      "排序城市id": e.sortCityId,
      searchtag: e.searchtag,
      "是否有补偿推荐": t ? "是" : "否"
    }
  },
  100602: function(t) {
    var e = r();
    return {
      "tab类型": e.activeTabName,
      "请求id": e.requestId,
      keyword: e.keyword,
      "排序城市": e.sortCity,
      "排序城市id": e.sortCityId,
      "内容": t.content
    }
  },
  100603: function(e) {
    return t({}, this[100602](e), {
      "点击内容": e.content
    })
  },
  100604: function(t) {
    return this[100602](t)
  },
  100605: function(e) {
    return t({}, this[100602](e), {
      "点击内容": e.content
    })
  },
  100624: function(t) {
    var e = t.listIndex,
      i = t.listType,
      n = t.index,
      a = t.id,
      o = t.name,
      c = r();
    return {
      "tab类型": c.activeTabName,
      "排序城市": c.sortCity,
      "排序城市id": c.sortCityId,
      keyword: c.keyword,
      "筛选条件": c.filter,
      "类型": "list" === i ? "空搜推荐" : "搜索补偿推荐",
      "位置": e + 1,
      "推荐商圈id": a,
      "推荐商圈名称": o,
      "商圈位置": n + 1
    }
  },
  100625: function(t) {
    return this[100624](t)
  },
  100628: function(t) {
    var e = r();
    return {
      "tab类型": e.activeTabName,
      "排序城市": e.sortCity,
      "排序城市id": e.sortCityId,
      bannerid: t.id,
      "banner名称": t.name
    }
  },
  100629: function(t) {
    return this[100628](t)
  },
  100636: function(t) {
    var e = r(),
      i = e.activeTabName,
      n = e.keyword,
      a = e.sortCity,
      o = e.sortCityId;
    return {
      "tab类型": i,
      "请求id": e.requestId,
      keyword: n,
      "排序城市": a,
      "排序城市id": o,
      "位置": t + 1
    }
  },
  100647: function(t) {
    var e = r(),
      i = e.keyword;
    return {
      "tab类型": e.activeTabName,
      keyword: i,
      "排序城市": e.sortCity,
      "排序城市id": e.sortCityId,
      "一级筛选": t.filterTitle,
      "二级筛选": t.menuTitle || t.filterTitle,
      "三级筛选": t.label
    }
  },
  100648: function(t) {
    return this[100647](t)
  },
  100651: function() {
    var t = r(),
      e = t.activeTabName,
      i = t.keyword;
    return {
      "tab类型": e,
      "请求id": t.requestId,
      keyword: i,
      "筛选条件": t.filter,
      "排序城市": t.sortCity,
      "排序城市id": t.sortCityId
    }
  },
  100652: function(e) {
    return t({}, this[100651](), {
      "操作": e
    })
  },
  100690: function() {
    var t = r(),
      i = t.cityId,
      n = t.cityName,
      a = t.sortCity,
      o = t.sortCityId,
      c = (0, e.getListStore)().locationInfo || {},
      d = c.latitude,
      u = void 0 === d ? "" : d,
      s = c.longitude,
      l = void 0 === s ? "" : s,
      y = c.cityId,
      f = void 0 === y ? "" : y,
      b = c.cityName;
    return {
      lbscityid: f,
      lbscityname: void 0 === b ? "" : b,
      userlat: u,
      userlon: l,
      selectcityid: i,
      selectcityname: n,
      intendedcityid: a,
      intendedcityname: o
    }
  },
  100618: function(t) {
    var e = r(),
      i = e.requestId;
    return {
      "tab类型": e.activeTabName,
      "请求id": i,
      "内容": t.content
    }
  },
  100619: function(t) {
    var e = r(),
      i = e.requestId;
    return {
      "tab类型": e.activeTabName,
      "请求id": i,
      "内容": t.content,
      "是否有红包弹窗": t.hasCouponPop
    }
  },
  100620: function(t) {
    var e = r(),
      i = e.requestId;
    return {
      "tab类型": e.activeTabName,
      "请求id": i,
      "内容": t.content,
      "门票对应批次号": t.sceneryNo,
      "酒店对应批次号": t.hotelNo
    }
  },
  100621: function(t) {
    var e = r(),
      i = e.requestId,
      n = e.activeTabName,
      a = t.content,
      o = t.operate,
      c = t.crossInterestInfo,
      d = c.sceneryCouponList,
      u = void 0 === d ? [] : d,
      s = c.hotelCouponList,
      l = void 0 === s ? [] : s,
      y = u.map((function(t) {
        return t.batchNo
      })),
      f = l.map((function(t) {
        return t.batchNo
      }));
    return {
      "tab类型": n,
      "请求id": i,
      "操作": o,
      "内容": a,
      "门票对应批次号": y.join("&") || "",
      "酒店对应批次号": f.join("&") || ""
    }
  },
  100588: function(t) {
    var e = r();
    return {
      tabID: e.activeTab,
      "选择城市": e.cityName,
      keyword: t.title
    }
  },
  100589: function(t) {
    var e = r(),
      i = e.requestId;
    return {
      "tab类型": e.activeTabName,
      "请求id": i,
      keyword: t.title
    }
  },
  100590: function() {
    var t = r();
    return {
      tabID: t.activeTab,
      keyword: t.keyword
    }
  },
  100591: function() {
    var t = r();
    return {
      "tab类型": t.activeTabName,
      "请求id": t.requestId,
      keyword: t.keyword
    }
  },
  100592: function() {
    var t = r(),
      e = t.requestId;
    return {
      "tab类型": t.activeTabName,
      "请求id": e,
      keyword: t.keyword,
      "筛选条件": t.filter
    }
  },
  100593: function(t) {
    var e = r(),
      i = e.requestId,
      n = (e.activeTabName, e.keyword);
    return {
      "tab类型": t.tabName,
      "请求id": i,
      keyword: n
    }
  },
  100594: function(e) {
    return t({}, this[100593](e))
  },
  100614: function(t) {
    var e = r();
    return {
      "tab类型": e.activeTabName,
      "请求id": e.requestId,
      "触发方式": "顶部返回",
      "类型": t && t.type || "",
      "按钮名称": t && t.buttonName || ""
    }
  },
  100615: function(e) {
    var r = (e.type, e.clickType);
    return t({}, this[100614](e), {
      "操作": r
    })
  },
  100630: function(t) {
    var e = r(),
      i = e.activeTabName,
      n = e.sortCity,
      a = e.sortCityId,
      o = t.redPackageInfoList && t.redPackageInfoList.length ? t.redPackageInfoList.map((function(t) {
        return t.batchNo
      })) : [];
    return {
      "tab类型": i,
      "排序城市": n,
      "排序城市id": a,
      "发放项目": t.projectName,
      "弹窗内容": o.join("&") || ""
    }
  },
  100631: function(e) {
    return t({}, this[100630](e), {
      "操作": e.clickType
    })
  },
  100949: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      e = r(),
      i = e.activeTabName,
      n = e.requestId;
    return {
      "tab类型": i,
      "请求id": n,
      "活动类型": 1 === t.cardType ? "畅游卡" : "超省卡",
      "内容": t.couponList ? t.couponList.join("&") : ""
    }
  },
  100950: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return t({}, this[100949](e), {
      "类型": {
        button: "按钮",
        info: "活动说明",
        coupon: "优惠券",
        other: "其他"
      } [e.type],
      "触发方式": e.isSticky ? "收起" : "展开"
    })
  },
  100924: function(t) {
    var e = t.hotTopic,
      r = t.poiid;
    return e ? {
      poiid: r,
      "热点标题": e.title,
      "热点类别": e.type || "空"
    } : {}
  },
  100925: function(t) {
    return this[100924](t)
  }
};