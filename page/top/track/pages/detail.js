require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = Object.assign || function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (n[o] = t[o])
    }
    return n
  },
  e = require("../eventTrack"),
  t = function(n) {
    return n && n.length ? n.some((function(n) {
      return 2 === n.typeId
    })) ? "产品平替" : "多政策" : "无"
  },
  o = function(n) {
    var e = n.policyInfo || {};
    return "29904" !== n.resourceItem.navigationBarId ? "" : e.needAgainBooking ? "二次预约" : "日历制"
  },
  r = function(n) {
    var e = n && n.policyInfo ? n.policyInfo : {},
      t = e.dramaTicketUrl,
      o = e.showBook35,
      r = e.oneDayTravelUrl,
      i = e.cityPassType,
      u = e.needDirectBook4,
      c = e.multipleAttributes,
      s = e.productMode,
      a = e.specialLimitTypeId,
      p = e.sourceFrom,
      f = e.mealUrl,
      l = e.jumpUrl;
    return t || o ? "跳转独立页" : r ? "跳转bk4" : 1 === i ? 1 === u ? "跳转bk4" : "跳转bk3.5" : 1 === c ? "跳转bk3.5" : 0 === c ? 23241 === s ? 2520226 === a ? "跳转bk4" : "跳转bk3.5" : "跳转bk4" : 1 === p ? "跳转独立页" : f || l ? "跳转外部" : ""
  },
  i = function(n) {
    return {
      "是否带氛围": n.productItem && n.productItem.styleInfo && n.productItem.styleInfo.atmosphereUrl || n.policyInfo && n.policyInfo.useVibes ? "是" : "否",
      "氛围标签": n.productItem && n.productItem.classTypeName || "",
      "节假日氛围文案": n.policyInfo && 1 == n.policyInfo.atmosphereType && n.policyInfo.atmosphereTitle || "无",
      "酒店氛围内容": n.policyInfo && n.policyInfo.useVibes ? n.policyInfo.vibesData && n.policyInfo.vibesData.title || "" : void 0
    }
  },
  u = function(n) {
    return {
      "是否含自定义类标签": n && n.length ? "是" : "否",
      "自定义标签": n && n.length && n.map((function(n) {
        return n.labelName
      })).join("/") || ""
    }
  },
  c = function(e) {
    var t = e.policyInfo || {},
      o = e.policyIndex || 0,
      r = e.hotHotelData || {},
      c = r.paramFilerStr,
      s = void 0 === c ? "" : c,
      a = r.beginDate,
      p = void 0 === a ? "" : a,
      f = r.endDate,
      l = void 0 === f ? "" : f,
      d = r.highPrice,
      m = void 0 === d ? 0 : d,
      y = r.lowPrice,
      I = void 0 === y ? 0 : y,
      h = [(p || "") + (p && l && "~") + (l || ""), s || "", (I || 0) + (m && "-") + (m || 0)].filter((function(n) {
        return n
      }));
    return n({
      "一级分类名称": e.productItem.classTypeName,
      "二级分类名称": "",
      "货架品类名称": e.resourceItem.navigationBarName,
      "货架品类id": e.resourceItem.navigationBarId,
      "产品id": e.productId || t.productId || t.lineId || "",
      "产品名称": e.productName || t.productName || t.lineName || "",
      "货架卡片位置": o + 1,
      "货架侧边栏位置": e.resourceIndex + 1,
      "是否带筛选条件": s || p || l || m || I ? "是" : "否",
      "带筛选条件内容": h.join(","),
      "筛选条件": s,
      "是否兜底图": "29904" !== e.resourceItem.navigationBarId || t.hotelImageUrl ? "否" : "是"
    }, i(e), u(t.emotionLabelList))
  },
  s = function(n) {
    return n && 23241 === n.productMode ? "联票" : "场次票"
  },
  a = function(n, e) {
    return n && 23241 === n.productMode ? e ? "主政策" : "子政策" : "场次票"
  },
  p = function(n) {
    return n && n.list.map((function(n) {
      return 1 === n.priceType ? "日历票" : 2 === n.priceType ? "场次票" : 3 === n.priceType ? "期票" : ""
    })).join("&")
  },
  f = function(n) {
    return {
      linkPointCode: n.hotelCrossLinkPointCode || ""
    }
  },
  l = function(n) {
    return n || "场次票"
  };
exports.default = {
  100109: function(n) {
    return f(n)
  },
  100110: function(n) {
    return f(n)
  },
  100161: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100228: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100243: function(n) {
    return {
      "停留时长": n
    }
  },
  100014: function(n) {
    return {
      "点击位置": n.loc
    }
  },
  100015: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100020: function(n) {
    return {
      "曝光卡片是否含AI": n.isAi ? "是" : "否"
    }
  },
  100021: function(n) {
    return {
      "点击卡片是否含AI": n.isAi ? "是" : "否"
    }
  },
  100022: function(n) {
    return {
      "卡片是否含AI": n.isAi ? "是" : "否"
    }
  },
  100053: function(n) {
    return {
      "曝光标签": n.labelName
    }
  },
  100054: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100057: function(n) {
    return {
      "点击标签": n.labelName
    }
  },
  100034: function(n) {
    return {
      "点评分": n.commentScore,
      "点评条数": n.commentCount
    }
  },
  100035: function(n) {
    return {
      "点评分": n.commentScore,
      "点评条数": n.commentCount
    }
  },
  100036: function(n) {
    return {
      "榜单类型": n.type
    }
  },
  100037: function(n) {
    return {
      "榜单类型": n.type
    }
  },
  100038: function(n) {
    var e = n.labelInfoList.map((function(n) {
      return n.desc
    })).join(", ");
    return {
      "营业状态": n.businessTimeObj.businessState,
      "展示标签": e
    }
  },
  100039: function(n) {
    var e = n.labelInfoList.map((function(n) {
      return n.desc
    })).join(", ");
    return {
      "营业状态": n.businessTimeObj.businessState,
      "展示标签": e
    }
  },
  100113: function(n) {
    return {
      "货架品类名称": n.name,
      "货架品类id": n.id,
      "货架品类对应位置": n.idx,
      "是否含角标": n.jbiao ? "是" : "否",
      "角标名称": n.jbiao || "",
      "侧边栏数量": n.num,
      "类型": n.type || ""
    }
  },
  100114: function(n) {
    return {
      "货架品类名称": n.name,
      "货架品类id": n.id,
      "货架品类对应位置": n.idx,
      "是否含角标": n.jbiao ? "是" : "否",
      "角标名称": n.jbiao || "",
      "类型": n.type || ""
    }
  },
  100160: function(n) {
    return {
      "是否含预约抢日期": n.includeYyq ? "是" : "否",
      "选择日期": n.selectedDate
    }
  },
  100033: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100142: function(e) {
    var t = e.policyInfo || {},
      i = t.productHighLights,
      u = t.mpIncludeInfoList,
      s = void 0 === u ? [] : u,
      a = t.productShowUrl,
      p = t.cityPassType,
      f = (i ? "&亮点" : "") + (s.length ? "&项目" : "") + (a ? "&图片" : "");
    return n({}, c(e), {
      "是否有丰富信息": i || s.length || a ? "是" : "否",
      "信息类型": f.replace("&", ""),
      "票型类型": 1 === p ? "citypass" : "",
      "是否被默认折叠": e.resourceItem && 1 === e.resourceItem.needCollapse ? "是" : "否",
      "跳转类型": r(e),
      "景酒套餐模式": o(e)
    })
  },
  100143: function(e) {
    var t = e.policyInfo || {},
      i = t.productHighLights,
      u = t.mpIncludeInfoList,
      s = void 0 === u ? [] : u,
      a = t.productShowUrl,
      p = t.cityPassType,
      f = (i ? "&亮点" : "") + (s.length ? "&项目" : "") + (a ? "&图片" : "");
    return n({}, c(e), {
      "按钮名称": e.btnName,
      "是否免费": !e.policyInfo || 0 !== e.policyInfo.lowestAmountAdvance && 2 !== e.policyInfo.amountShowType ? "否" : "是",
      "是否有丰富信息": i || s.length || a ? "是" : "否",
      "信息类型": f.replace("&", ""),
      "类型": e.type || "无",
      "票型类型": 1 === p ? "citypass" : "",
      "是否被默认折叠": e.resourceItem && 1 === e.resourceItem.needCollapse ? "是" : "否",
      "跳转类型": r(e),
      "景酒套餐模式": o(e)
    })
  },
  100144: function(e) {
    var t = e.policyInfo || {},
      i = t.productHighLights,
      u = t.mpIncludeInfoList,
      s = void 0 === u ? [] : u,
      a = t.productShowUrl,
      p = t.cityPassType,
      f = (i ? "&亮点" : "") + (s.length ? "&项目" : "") + (a ? "&图片" : "");
    return n({}, c(e), {
      "按钮名称": e.btnName,
      "是否免费": !e.policyInfo || 0 !== e.policyInfo.lowestAmountAdvance && 2 !== e.policyInfo.amountShowType ? "否" : "是",
      "是否有丰富信息": i || s.length || a ? "是" : "否",
      "信息类型": f.replace("&", ""),
      "类型": e.type || "无",
      "票型类型": 1 === p ? "citypass" : "",
      "是否被默认折叠": e.resourceItem && 1 === e.resourceItem.needCollapse ? "是" : "否",
      "跳转类型": r(e),
      "景酒套餐模式": o(e)
    })
  },
  100145: function(n) {
    return c(n)
  },
  100146: function(n) {
    return c(n)
  },
  100147: function(n) {
    return c(n)
  },
  100148: function(n) {
    return c(n)
  },
  100149: function(n) {
    return i(n)
  },
  100150: function(n) {
    return i(n)
  },
  100151: function(e) {
    return n({}, i(e), u(e.policyInfo.emotionLabelList), {
      "类型": e.policyInfo.promotionDescExtendVo && e.policyInfo.promotionDescExtendVo.marketTypeDesc || ""
    })
  },
  100152: function(e) {
    return n({}, i(e), u(e.policyInfo.emotionLabelList), {
      "类型": e.policyInfo.promotionDescExtendVo && e.policyInfo.promotionDescExtendVo.marketTypeDesc || ""
    })
  },
  100153: function(n) {
    return c(n)
  },
  100154: function(n) {
    return c(n)
  },
  100155: function(n) {
    return c(n)
  },
  100157: function(n) {
    return {
      "免费政策名称": n.ticketName
    }
  },
  100158: function(n) {
    return {
      "免费政策名称": n.ticketName
    }
  },
  100387: function(n) {
    return {
      "Tab名称": n.classTypeName,
      "货架名称": n.navigationBarName,
      "货架品类id": n.navigationBarId,
      "货架Tab顺序": n.index + 1,
      "卡片数量": n.length
    }
  },
  100388: function(n) {
    return {
      "Tab名称": n.classTypeName,
      "货架名称": n.navigationBarName,
      "货架品类id": n.navigationBarId,
      "货架Tab顺序": n.index + 1,
      "卡片数量": n.length
    }
  },
  100389: function(n) {
    return {
      "Tab数量": n.tabNum,
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100048: function(n) {
    var e = n && n.list && n.list.length > 0,
      t = n.detailRightInfo || {},
      o = t.cashBackAmount,
      r = t.cityCard;
    return {
      "优惠数量": n.list && n.list.length ? n.list.length > 1 ? "多个" : "单个" : "无",
      "优惠类型": [r && 1 === r.ifActivity ? "畅游卡" : "", e ? "门票红包" : "", o ? "返现活动" : ""].filter(Boolean).join("&"),
      "优惠内容": [e ? n.list.map((function(n) {
        return "￥" + n.amount + (n.shortName || "")
      })).join("&") : "", o ? "￥" + o + "景酒一起订" : "", n && n.hotelHeadTagExpose ? "玩就送酒店券" : ""].filter(Boolean).join("&")
    }
  },
  100049: function(n) {
    return this[100048](n)
  },
  100162: function(n) {
    return {
      "货架品类名称": n.navigationBarName,
      "货架品类id": n.navigationBarId,
      "产品id": n.productId,
      "票型类型": s(n.sceneProps),
      "产品个数": n.sceneInfo && n.sceneInfo.list && n.sceneInfo.list.length,
      "包含票型": p(n.sceneInfo),
      "是否严格场次入园": null === n.planResource || void 0 === n.planResource ? void 0 : 1 === n.planResource ? "否" : "是",
      "类型": t(n.recommendInfos)
    }
  },
  100163: function(n) {
    var e = n.dateList && n.dateList.some((function(n) {
        return 1 === n.precastType
      })),
      o = n.dateList && n.dateList.some((function(n) {
        return 1 === n.allStandByDay
      })),
      r = n.dateList && n.dateList.some((function(n) {
        return 1002 === n.uncertainTravelDay
      })),
      i = n.dateList && n.dateList.some((function(n) {
        return 1001 === n.uncertainTravelDay
      })),
      u = [];
    return e && u.push("预约抢"), o && u.push("候补抢"), r && u.push("未出价预约抢"), i && u.push("未出价提醒"), {
      "货架品类名称": n.navigationBarName,
      "货架品类id": n.navigationBarId,
      "产品id": n.productId,
      "属性名称": n.trackFirstSceneTitle,
      "票型类型": s(n.sceneProps),
      "产品个数": n.sceneInfo && n.sceneInfo.list && n.sceneInfo.list.length,
      "包含票型": p(n.sceneInfo),
      "备用购票类型": u.length ? u.join("&") : "无",
      "类型": t(n.recommendInfos)
    }
  },
  100164: function(n) {
    return {
      "货架品类名称": n.navigationBarName,
      "货架品类id": n.navigationBarId,
      "产品id": n.productId,
      "属性名称": n.sceneName,
      "票型类型": s(n.sceneProps),
      "产品个数": n.sceneInfo && n.sceneInfo.list && n.sceneInfo.list.length,
      "包含票型": p(n.sceneInfo),
      "备用购票类型": n.extraType && 3 === n.extraType ? "未出价预约抢" : n.extraType && 1 === n.extraType ? "预约抢" : n.extraType && 2 === n.extraType ? "候补抢" : "无",
      "是否严格场次入园": null === n.planResource || void 0 === n.planResource ? void 0 : 1 === n.planResource ? "否" : "是",
      "是否替换场次下单": null === n.selectUpdateSession || void 0 === n.selectUpdateSession ? void 0 : n.selectUpdateSession ? "是" : "否",
      "产品品类": n.selectRecommendType ? 1 === n.selectRecommendType ? "景点门票" : "门票+讲解" : ""
    }
  },
  100166: function(n) {
    return {
      "类型": t(n.recommendInfos),
      "产品品类": n.selectRecommendType ? 1 === n.selectRecommendType ? "景点门票" : "门票+讲解" : "",
      "产品id": n.productId
    }
  },
  100167: function(n) {
    var e = [];
    return n.hasPrecast && e.push("预约抢"), n.hasStandBy && e.push("候补抢"), n.hasUncertainSale && e.push("未出价预约抢"), n.hasUncertainRemind && e.push("未出价提醒"), {
      "是否含预约抢日期": n.hasPrecast || n.hasUncertainSale || n.hasUncertainRemind ? "是" : "否",
      "票型类型": s(n.sceneProps),
      "类型": a(n.sceneProps, n.isMain),
      "备用购票类型": e.length ? e.join("&") : "无",
      "是否含低价日期": n.hasLowestPrice ? "是" : "否"
    }
  },
  100168: function(n) {
    return {
      "是否含预约抢日期": n.hasPrecast || n.hasUncertainSale || n.hasUncertainRemind ? "是" : "否",
      "选择日期": n.selectedDate,
      "票型类型": s(n.sceneProps),
      "类型": a(n.sceneProps, n.isMain),
      "备用购票类型": n.hasUncertainSale ? "未出价预约抢" : n.hasUncertainRemind ? "未出价提醒" : n.hasPrecast ? "预约抢" : n.hasStandBy ? "候补抢" : "无",
      "是否低价日期": 1 === n.lowestPriceMark || 2 === n.lowestPriceMark ? "是" : "否"
    }
  },
  100169: function(n) {
    return {
      "票型类型": s(n.sceneProps),
      "类型": a(n.sceneProps, n.isMain)
    }
  },
  100170: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT],
      "票型类型": s(n.sceneProps),
      "类型": a(n.sceneProps, n.isMain)
    }
  },
  100171: function(n) {
    return {
      "属性名称": n.title,
      "票型类型": s(n.sceneProps),
      "类型": a(n.sceneProps, n.isMain)
    }
  },
  100172: function(n) {
    return {
      "属性名称": n.title,
      "选择属性": n.click,
      "票型类型": s(n.sceneProps),
      "类型": a(n.sceneProps, n.isMain),
      "备用购票类型": 1 === n.extraType ? "候补抢" : "无",
      "是否含图片": n.hasImage ? "是" : "否",
      "图片点击": n.imgClick ? "是" : "否",
      "产品id": n.productId
    }
  },
  100173: function(n) {
    return {
      "属性名称": n.title,
      "选择属性": n.select,
      "票型类型": s(n.sceneProps),
      "产品个数": n.sceneProps && n.sceneProps.list && n.sceneProps.list.length,
      "包含票型": p(n.sceneInfo),
      "类型": t(n.recommendInfos),
      "产品品类": n.selectRecommendType ? 1 === n.selectRecommendType ? "景点门票" : "门票+讲解" : ""
    }
  },
  100174: function(n) {
    return {
      "属性名称": n.title,
      "选择属性": n.select,
      "票型类型": s(n.sceneProps),
      "产品个数": n.sceneProps && n.sceneProps.list && n.sceneProps.list.length,
      "包含票型": p(n.sceneInfo),
      "类型": t(n.recommendInfos),
      "产品品类": n.selectRecommendType ? 1 === n.selectRecommendType ? "景点门票" : "门票+讲解" : ""
    }
  },
  100176: function(n) {
    return {
      "是否选择日期/属性": n.hasSelected ? "是" : "否",
      "票型类型": s(n.sceneProps),
      "产品个数": n.sceneProps && n.sceneProps.list && n.sceneProps.list.length,
      "包含票型": p(n.sceneInfo),
      "类型": t(n.recommendInfos),
      "产品品类": n.selectRecommendType ? 1 === n.selectRecommendType ? "景点门票" : "门票+讲解" : ""
    }
  },
  100177: function(n) {
    var e = n.hasPrecast,
      t = n.specialSceneProps,
      o = n.isMain,
      r = n.type;
    return {
      "是否含预约抢日期": e ? "是" : "否",
      "票型类型": t && 23241 === t.productMode ? "联票" : "场次票",
      "类型": t && 23241 === t.productMode ? o ? "主政策" : "子政策" : "场次票",
      "备用购票类型": r,
      "是否含低价日期": n.hasLowestPrice ? "是" : "否"
    }
  },
  100178: function(n) {
    var e = n.includeYyq,
      t = n.selectedDate,
      o = n.sceneProps,
      r = n.isMain,
      i = n.type;
    return {
      "是否含预约抢日期": e ? "是" : "否",
      "选择日期": t,
      "票型类型": o && 23241 === o.productMode ? "联票" : "场次票",
      "点击类型": o && 23241 === o.productMode ? r ? "主政策" : "子政策" : "场次票",
      "备用购票类型": i,
      "是否含低价日期": n.lowPriceFlag ? "是" : "否"
    }
  },
  100179: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100460: function(n) {
    return {
      "点击类型": n[0] || ""
    }
  },
  100501: function(n) {
    return {
      "点击类型": n.isChange ? "切换支付方式" : "点击支付方式",
      "选择支付方式": 1 == n.payType ? "先订后付权益" : "立即支付方式"
    }
  },
  100556: function(n) {
    return n
  },
  100558: function(n) {
    return n
  },
  100560: function(n) {
    return n
  },
  100562: function(n) {
    return n
  },
  100201: function(n) {
    return {
      "卡片位置": n.index,
      "卡片名称": n.name
    }
  },
  100202: function(n) {
    return {
      "卡片位置": n.index,
      "卡片名称": n.name
    }
  },
  100326: function(n) {
    return {
      "是否含图片": n.hasImg ? "是" : "否",
      "点击类型": n.typeName
    }
  },
  100964: function() {
    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return {
      "内容": n.couponList ? n.couponList.join("&") : "",
      "活动类型": 1 === n.cardType ? "畅游卡" : "超省卡"
    }
  },
  100965: function() {
    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return {
      "点击类型": {
        button: "按钮",
        info: "活动说明icon",
        coupon: "优惠券",
        other: "其他"
      } [n.type],
      "内容": n.couponList ? n.couponList.join("&") : "",
      "活动类型": 1 === n.cardType ? "畅游卡" : "超省卡"
    }
  },
  100046: function(n) {
    return {
      "推荐业务": {
        1: "酒店",
        2: "打车",
        3: "租车"
      } [n && !isNaN(Number(n.iconType)) ? Number(n.iconType) : 1] || "酒店"
    }
  },
  100047: function(n) {
    return {
      "推荐业务": {
        1: "酒店",
        2: "打车",
        3: "租车"
      } [n && !isNaN(Number(n.iconType)) ? Number(n.iconType) : 1] || "酒店"
    }
  },
  100846: function(n) {
    if (!Object.keys(n).length) return {};
    var e = 1 === n.num ? 18 === n.productId ? "火车票" : "机票" : "",
      t = n.recommendTrafficList.some((function(n) {
        return 18 === n.productId
      })),
      o = n.recommendTrafficList.some((function(n) {
        return 2 === n.productId || 7 === n.productId
      }));
    return !e && !t && (e = "机票"), !e && t && o && (e = "火车票&飞机票"), {
      "产品个数": n.num,
      "推荐业务": e
    }
  },
  100847: function(n) {
    var e = 18 === n.productId ? "火车票" : "机票";
    return {
      "点击位置": n.index + 1,
      "点击类型": e
    }
  },
  100050: function(n) {
    var e = n.detailRightInfo,
      t = n && n.list && n.list.length > 0,
      o = e && e.cashBackAmount,
      r = e && e.rights && e.rights.length > 0;
    return {
      "优惠数量": n && n.list.length > 1 ? "多个" : "单个",
      "优惠类型": [e && e.cityCard && 1 === e.cityCard.ifActivity ? 1 === e.cityCard.activityType ? "畅游卡" : "超省卡" : "", t ? "门票红包" : "", o ? "返现活动" : ""].filter(Boolean).join("&"),
      "优惠内容": [t ? n.list.map((function(n) {
        return "￥" + n.amount + (n.shortName || "")
      })).join("&") : "", o ? "￥" + o + "景酒一起订" : ""].filter(Boolean).join("&"),
      "专属权益类型": r ? e.rights.map((function(n) {
        return n.title
      })).join("/") : ""
    }
  },
  100051: function(e) {
    return n({}, this[100050](e), {
      "权益点击": e.clickType || ""
    })
  },
  100951: function(n) {
    return {
      "类型": n.couponList.map((function(n) {
        return n.projectName
      })).join("&"),
      "弹窗标题": n.title
    }
  },
  100952: function(n) {
    return {
      "类型": n.couponList.map((function(n) {
        return n.projectName
      })).join("&"),
      "弹窗标题": n.title,
      "点击类型": n.clickType
    }
  },
  100954: function(n) {
    return console.log("100954", n), {
      "点击位置": n.index + 1
    }
  },
  100928: function(n) {
    return {
      "热点类别": n.topHots.itemList.map((function(n) {
        return n.subType
      })).join("&"),
      "热点ID": n.topHots.itemList.map((function(n) {
        return n.id
      })).join("&"),
      "是否含视频": "否"
    }
  },
  100927: function(n) {
    return {
      "热点类别": n.hotItem.subType,
      "热点ID": n.hotItem.id
    }
  },
  100929: function(n) {
    return {
      "热点类别": n.item.subType,
      "热点ID": n.item.id,
      "信息类型": "图片"
    }
  },
  100930: function(n) {
    return {
      "热点ID": n.newSceneryInfo.rankContentResourceInfo.itemList.map((function(n) {
        return n.id
      })).join("&"),
      "信息类型": "图片",
      "点击类型": ["关闭", "返回预订"][n.type]
    }
  },
  101107: function(n) {
    return {
      "热点ID": n.newSceneryInfo.rankContentResourceInfo.itemList.map((function(n) {
        return n.id
      })).join("&"),
      "信息类型": "图片",
      "点击类型": ["关闭", "返回预订"][n.type],
      "停留时长": n.stayTime
    }
  },
  100935: function(n) {
    return {
      "舒适度": n.item.desc,
      trafficFlowType: n.item.trafficFlowType
    }
  },
  100936: function(n) {
    return {
      "舒适度": n.item.desc,
      trafficFlowType: n.item.trafficFlowType
    }
  },
  100210: function(n) {
    return {
      "Tab名称": n.tabName
    }
  },
  100211: function(n) {
    return {
      "Tab名称": n.tabName
    }
  },
  100212: function(n) {
    return {
      "Tab名称": n.tabName,
      "卡片位置": n.index + 1,
      "卡片名称": n.name
    }
  },
  100213: function(n) {
    var e = n.scenery,
      t = n.recommendNearbyCardIndex,
      o = n.tabName;
    return {
      "Tab名称": void 0 === o ? "周边景点" : o,
      "卡片位置": t + 1,
      "卡片名称": e.resourceName
    }
  },
  100215: function(n) {
    return {
      "Tab名称": n.tabName
    }
  },
  100216: function(n) {
    return {
      "Tab名称": n.tabName
    }
  },
  100978: function(n) {
    return {
      "货架品类名称": n.navigationBarName,
      "货架品类id": n.navigationBarId,
      "产品id": n.productId,
      "属性名称": n.trackFirstSceneTitle,
      "票型类型": s(n.sceneProps),
      "产品个数": n.sceneInfo && n.sceneInfo.list && n.sceneInfo.list.length,
      "包含票型": p(n.sceneInfo),
      "备用购票类型": "未出价提醒",
      "按钮名称": 1 === n.subscribeBtnType ? "设置提醒" : "设置成功"
    }
  },
  100979: function(n) {
    return {
      "货架品类名称": n.navigationBarName,
      "货架品类id": n.navigationBarId,
      "产品id": n.productId,
      "属性名称": n.sceneName,
      "票型类型": s(n.sceneProps),
      "产品个数": n.sceneInfo && n.sceneInfo.list && n.sceneInfo.list.length,
      "包含票型": p(n.sceneInfo),
      "备用购票类型": "未出价提醒",
      "按钮名称": 1 === n.subscribeBtnType ? "设置提醒" : "设置成功"
    }
  },
  100298: function(n) {
    return {
      "触发方式": n && n.intercept ? "侧滑返回" : "顶部返回",
      "类型": n && n.type || "",
      "按钮名称": n && n.buttonName || ""
    }
  },
  100299: function(e) {
    var t = e.clickType;
    return n({}, this[100298](e), {
      "操作": t
    })
  },
  100318: function(n) {
    return {
      "优惠类型": n.marketTypeDesc
    }
  },
  100319: function(n) {
    return {
      "点击类型": n.type,
      "优惠类型": n.marketTypeDesc,
      "是否含优惠": n.flag ? "是" : "否"
    }
  },
  100985: function(n) {
    return {
      "货架品类名称": n.unionProps && n.unionProps.navigationBarName || "",
      "货架品类id": n.unionProps && n.unionProps.navigationBarId || "",
      "产品id": n.unionProps && n.unionProps.productId || "",
      "产品名称": n.unionProps && n.unionProps.productName || ""
    }
  },
  100986: function(n) {
    return {
      "货架品类名称": n.unionProps && n.unionProps.navigationBarName || "",
      "货架品类id": n.unionProps && n.unionProps.navigationBarId || "",
      "产品id": n.unionProps && n.unionProps.productId || "",
      "产品名称": n.unionProps && n.unionProps.productName || "",
      "使用人群": n.skuList && n.skuList.map((function(n) {
        return n.consumerShowName
      })).join("&") || ""
    }
  },
  100987: function(n) {
    return {
      "货架品类名称": n.unionProps && n.unionProps.navigationBarName || "",
      "货架品类id": n.unionProps && n.unionProps.navigationBarId || "",
      "产品id": n.unionProps && n.unionProps.productId || "",
      "产品名称": n.unionProps && n.unionProps.productName || "",
      "曝光点击时间间隔": n.passTime,
      "是否包含优惠": n.hasDiscount ? "是" : "否",
      "使用人群和对应数量": n.ticketInfos
    }
  },
  100989: function(n) {
    return {
      "选择日期": n.date
    }
  },
  100990: function(n) {
    return {
      "货架品类名称": n.sceneProps && n.sceneProps.navigationBarName || "",
      "货架品类id": n.sceneProps && n.sceneProps.navigationBarId || "",
      "产品id": n.sceneProps && n.sceneProps.productId || "",
      "产品名称": n.sceneProps && n.sceneProps.productName || ""
    }
  },
  100992: function(n) {
    return {
      "属性类型": n.sceneName || ""
    }
  },
  100993: function(n) {
    return {
      "人群": n.consumers || ""
    }
  },
  100994: function(n) {
    return {
      "人群": n.consumers || "",
      "点击类型": n.type || ""
    }
  },
  100995: function(n) {
    return {
      "是否选择日期/属性": n.hasSelected ? "是" : "否",
      "弹层打开至关闭停留时长": n.passTime
    }
  },
  100180: function(n) {
    return {
      "票型类型": l(n && n.type)
    }
  },
  100181: function(n) {
    return {
      "票型类型": l(n && n.type)
    }
  },
  100316: function(n) {
    return {
      "票型类型": l(n && n.type)
    }
  },
  100317: function(n) {
    return {
      "票型类型": l(n && n.type)
    }
  },
  100186: function(n) {
    return {
      "票型类型": l(n && n.type)
    }
  },
  100187: function(n) {
    return {
      "票型类型": l(n && n.type)
    }
  },
  100188: function(n) {
    return {
      "票型类型": l(n && n.type)
    }
  },
  100189: function(n) {
    return {
      "票型类型": l(n && n.type)
    }
  },
  101e3: function(n) {
    return {
      "票型类型": l(n && n.type),
      "一级Tab名称": n.levelOneName,
      "二级Tab名称": n.levelTwoName
    }
  },
  101001: function(n) {
    return {
      "票型类型": l(n && n.type),
      "一级Tab名称": n.levelOneName,
      "二级Tab名称": n.levelTwoName
    }
  },
  101092: function(n) {
    var e = n.couponList,
      t = n.rights;
    return {
      "酒店新老客": (n.newMemberHotel ? "国内新客" : "国内老客") + "&" + (n.newMemberHotelInternational ? "国际新客" : "国际老客"),
      "酒店红包数": e && e.length || "0",
      "权益个数": t && t.length || "0",
      "酒店权益内容": t && t.map((function(n) {
        return n.title
      })).join("&") || ""
    }
  },
  101093: function(n) {
    return this[101092](n)
  },
  101087: function(n) {
    var e = n.couponFacePopData,
      t = [],
      o = [],
      r = [],
      i = [],
      u = [];
    return e.couponList.forEach((function(n) {
      [103088, 103202, 103094].includes(n.projectId) ? (u.push("酒店"), i.push(e.newMemberHotel ? "新客" : "老客")) : 14 === n.projectId && (u.push("景区"), i.push(e.newMemberScenery ? "新客" : "老客")), t.push(n.amount), o.push(n.couponCountDesc ? "多张" : "1"), r.push(1 === n.ifTodayEnd ? "倒计时" : n.timeDesc)
    })), {
      "类型": u.join("&"),
      "对应新老客": i.join("&"),
      "红包金额": t.join("&"),
      "数量": o.join("&"),
      "外显有效期": r.join("&")
    }
  },
  101088: function(e) {
    var t = e.useType;
    return n({}, this[101087](e), {
      "操作": t
    })
  },
  101098: function(n) {
    var e = n.resourceItem,
      t = n.resourceIndex,
      o = n.productItem;
    return {
      "货架品类id": e.navigationBarId,
      "货架侧边栏位置": t + 1,
      "一级分类名称": o.classTypeName
    }
  },
  101099: function(n) {
    return this[101098](n)
  },
  101096: function(n) {
    return {
      "底bar名称": n.name
    }
  },
  101097: function(n) {
    return this[101096](n)
  },
  101094: function(n) {
    return this[101092](n)
  },
  101095: function(n) {
    return this[101092](n)
  },
  101016: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替"
    }
  },
  101017: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替",
      "点击类型": n && "show" === n.clickType ? "展开" : "收起"
    }
  },
  101018: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替"
    }
  },
  101019: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替",
      "点击类型": n && "show" === n.clickType ? "展开" : "收起"
    }
  },
  101020: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替"
    }
  },
  101021: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替",
      "点击类型": n && "show" === n.clickType ? "展开" : "收起"
    }
  },
  101022: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替"
    }
  },
  101023: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替",
      "点击类型": n && "show" === n.clickType ? "展开" : "收起"
    }
  },
  101024: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替"
    }
  },
  101025: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替",
      "点击类型": n && "show" === n.clickType ? "展开" : "收起"
    }
  },
  101026: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替"
    }
  },
  101027: function(n) {
    return {
      "类型": n && "shelf" === n.type ? "门票货架" : "产品平替",
      "点击类型": n && "show" === n.clickType ? "展开" : "收起"
    }
  },
  101012: function(n) {
    return {
      "产品名称": n.productName || "",
      "产品id": n.productCode || "",
      "类型": "shelf" === n.type ? "门票货架" : "产品平替"
    }
  },
  101013: function(n) {
    return {
      "类型": "shelf" === n.type ? "门票货架" : "产品平替",
      "点击类型": n.clickType || ""
    }
  },
  101105: function() {
    return {
      "点击类型": "关闭"
    }
  },
  101108: function(n) {
    var e = n.newHotelMemberInfo || {};
    return {
      "酒店新老客": (e.newMemberHotel ? "国内新客" : "国内老客") + "&" + (e.newMemberHotelInternational ? "国际新客" : "国际老客"),
      "酒店资源数": n.hotelList && n.hotelList.length || "",
      "酒店资源id": n.hotelList && n.hotelList.map((function(n) {
        return n.hotelId
      })).join("/") || ""
    }
  },
  101109: function(n) {
    var e = n.newHotelMemberInfo || {};
    return {
      "酒店新老客": (e.newMemberHotel ? "国内新客" : "国内老客") + "&" + (e.newMemberHotelInternational ? "国际新客" : "国际老客"),
      "酒店资源数": n.hotelList && n.hotelList.length || "",
      "酒店资源id": n.hotelList && n.hotelList.map((function(n) {
        return n.hotelId
      })).join("/") || "",
      "点击类型": n.type || ""
    }
  },
  101282: function(n) {
    var e = n.item,
      t = n.index,
      o = n.length;
    return e ? {
      "货架品类名称": e.navigationBarName || "",
      "货架品类id": e.navigationBarId || "",
      "货架品类对应位置": t + 1,
      "侧边栏数量": o,
      "类型": o > 3 ? "侧边栏" : "横切"
    } : {}
  },
  101276: function(e) {
    return n({}, c(e), {
      "景酒套餐模式": o(e),
      "优惠内容": e.policyInfo && e.policyInfo.reduceAmount ? "省¥" + e.policyInfo.reduceAmount : ""
    })
  },
  101277: function(n) {
    return this[101276](n)
  },
  101278: function(n) {
    return this[101276](n)
  },
  101279: function(n) {
    return this[101276](n)
  },
  101280: function(n) {
    return this[101276](n)
  },
  101281: function(e) {
    return n({}, this[101276](e), {
      "点击类型": e.clickType || ""
    })
  }
};