function n(n) {
  if (Array.isArray(n)) {
    for (var t = 0, e = Array(n.length); t < n.length; t++) e[t] = n[t];
    return e
  }
  return Array.from(n)
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = Object.assign || function(n) {
    for (var t = 1; t < arguments.length; t++) {
      var e = arguments[t];
      for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (n[r] = e[r])
    }
    return n
  },
  e = require("../eventTrack"),
  r = function(n) {
    if (!n) return {};
    var t = n.sceneryName,
      e = n.isHasCart,
      r = n.isAddCart,
      u = n.type;
    return {
      "主景点产品名称": t || "",
      "是否有购物车": e ? "是" : "否",
      "是否购物车加购": r ? "是" : "否",
      "类型": "10" == u ? "人工讲解" : "电子讲解",
      "产品名称": (t || "") + ("10" == u ? "人工" : "电子") + "讲解",
      "产品id": n.id,
      "产品价格": n.price || 0
    }
  },
  u = function(t) {
    var e = 0,
      r = 0,
      u = "其他";
    return [].concat(n(t.couponList || []), n(t.notUsedCouponList || [])).forEach((function(n) {
      n && n.extendData && 1 == n.extendData.cityCardType ? e = 1 : n && n.extendData && 2 == n.extendData.cityCardType && (r = 1)
    })), e && r ? u = "畅游卡&超省卡" : e ? u = "畅游卡" : r && (u = "超省卡"), u
  };
exports.default = {
  100415: function(n) {
    var t = [];
    return n.hasPrecast && t.push("预约抢"), n.hasStandBy && t.push("候补抢"), n.hasUncertainSale && t.push("未出价预约抢"), n.hasUncertainRemind && t.push("未出价提醒"), {
      "是否含预约抢日期": n.hasPrecast || n.hasUncertainSale || n.hasUncertainRemind ? "是" : "否",
      "选择日期": n.selectedDate,
      "备用购票类型": t.length ? t.join("&") : "无",
      "是否含低价日期": n.hasLowestPrice ? "是" : "否"
    }
  },
  100416: function(n) {
    return {
      "是否含预约抢日期": n.hasPrecast || n.hasUncertainSale || n.hasUncertainRemind ? "是" : "否",
      "选择日期": n.selectedDate,
      "备用购票类型": n.hasUncertainSale ? "未出价预约抢" : n.hasUncertainRemind ? "未出价提醒" : n.hasPrecast ? "预约抢" : n.hasStandBy ? "候补抢" : "无",
      "是否低价日期": 1 === n.lowestPriceMark || 2 === n.lowestPriceMark ? "是" : "否"
    }
  },
  100417: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100513: function(n) {
    return {
      "点击类型": n
    }
  },
  100435: function(n) {
    var t = n.touristsData,
      e = void 0 === t ? {} : t,
      r = n.touristsList,
      u = void 0 === r ? [] : r,
      i = n.fastTouristsList,
      o = void 0 === i ? [] : i,
      c = n.basicInfo,
      a = void 0 === c ? {} : c,
      s = a.needPhone,
      f = a.needEnglishName,
      p = a.needName,
      y = a.certificateType,
      l = a.needAllInfo,
      d = [];
    return p && d.push("中文姓名"), f && d.push("英文姓名"), s && d.push("手机号"), y.length > 0 && d.push("证件"), {
      "需填写游客数量": e.needPeopleCount,
      "是否有常旅": u.length > 0 ? "是" : "否",
      "是否展示快捷常旅": o.length > 0 ? "是" : "否",
      "快捷常旅数量": o.length,
      "是否默认选中": u.length > 0 && e.needPeopleCount - e.remainingPeopleCount > 0 ? "是" : "否",
      "填写内容": d.join("&"),
      "是否需游玩人信息": 0 == l ? "不需要填写游玩人信息" : 1 == l ? "只需填写一份游玩人信息" : "需填写所有游玩人信息"
    }
  },
  100438: function(n) {
    return {
      "按钮类型": n.type,
      "是否有常旅": n.touristsList.length > 0 ? "是" : "否"
    }
  },
  100439: function(n) {
    var t = n.touristsList;
    return {
      "点击类型": t.length > 3 ? "选择/新增" : "新增",
      "是否有常旅": t.length > 0 ? "是" : "否"
    }
  },
  100442: function(n) {
    return {
      "类型": n.type
    }
  },
  100443: function(n) {
    return {
      "类型": n.type
    }
  },
  100444: function(n) {
    var t = n.index,
      e = n.limitText;
    return {
      "位置": t + 1,
      "是否通过": e ? "否" : "是",
      "不通过原因": e
    }
  },
  100445: function(n) {
    var t = n.index,
      e = n.limitText;
    return {
      "位置": t + 1,
      "是否通过": e ? "否" : "是",
      "不通过原因": e
    }
  },
  100446: function(n) {
    return {
      "点击类型": n.type
    }
  },
  100456: function(n) {
    return {
      "常旅数量": n.count
    }
  },
  100458: function(n) {
    return {
      "点击类型": n.type
    }
  },
  100654: function(n) {
    return r(n)
  },
  100655: function(n) {
    return r(n)
  },
  100656: function(n) {
    return r(n)
  },
  100657: function(n) {
    return t({}, r(n), {
      "操作": n.action
    })
  },
  100658: function(n) {
    return r(n)
  },
  100659: function(n) {
    return t({}, r(n), {
      "合单支付是否成功": n.isSuccess,
      "合单失败原因": n.failReason || ""
    })
  },
  100660: function(n) {
    return t({}, r(n), {
      "弹窗类型": "已勾选讲解不符推荐规则自动取消"
    })
  },
  100436: function(n) {
    return {
      "填写内容": n
    }
  },
  100448: function(n) {
    return {
      "类型": n.type,
      "填写项数": n.editNum,
      "填写内容": n.value
    }
  },
  100450: function(n) {
    return {
      "类型": n.type,
      "停留时长": n.time + "ms"
    }
  },
  100451: function(n) {
    return {
      "类型": n.type,
      "是否操作": n.isOperated,
      "关闭类型": n.closeType,
      "填写项数": n.num,
      "是否支持多证件下单": n.supportMulti,
      "选择证件": n.cert
    }
  },
  100457: function(n) {
    return {
      "点击类型": n.type,
      "常旅数量": n.touristNum,
      "点击位置": n.clickIndex
    }
  },
  100497: function(n) {
    return {
      "主政策名称": n.name,
      "购物车政策名称": n.product,
      "优惠内容": n.discount
    }
  },
  100550: function(n) {
    var t = n.item,
      e = n.bookingNotesLp;
    return {
      "Tab名称": t.ResourceName + "-" + t.ProductName,
      "产品个数": e.PolicyInfolist.length || 0,
      "包含票型": e.includeTicketList || ""
    }
  },
  100419: function(n) {
    return {
      "是否含预约抢日期": n.hasPrecast ? "是" : "否",
      "选择日期": n.selectDate,
      "备用购票类型": n.type,
      "是否含低价日期": n.hasLowestPrice ? "是" : "否"
    }
  },
  100420: function(n) {
    return {
      "是否含预约抢日期": n.includeYyq ? "是" : "否",
      "选择日期": n.selectedDate,
      "备用购票类型": n.type,
      "是否低价日期": n.lowPriceFlag ? "是" : "否"
    }
  },
  100421: function(n) {
    return {
      "滑动次数": n[e.TRACK_SWIPE_COUNT]
    }
  },
  100423: function(n) {
    return {
      "点击类型": n
    }
  },
  100471: function(n) {
    return {
      "内容": n
    }
  },
  100472: function(n) {
    var t = u(n);
    return {
      "优惠券数量": n.couponList.length + n.notUsedCouponList.length,
      "可用数量": n.couponList.length,
      "优惠类型": t
    }
  },
  100473: function(n) {
    var t = "其他";
    return n.coupon ? t = u({
      couponList: [n.coupon]
    }) : (n.couponList || n.notUsedCouponList) && (t = u(n)), {
      "点击类型": n.type,
      "优惠类型": t
    }
  },
  100829: function(n) {
    var t = [];
    return n.forEach((function(n) {
      t.push(n.shortPolicyId + "&" + n.sortIndexValue)
    })), {
      "屏蔽原因": t.join("-")
    }
  },
  100475: function(n) {
    return {
      "关闭操作": n.type,
      "是否切换优惠": n.isSelected ? "是" : "否",
      "是否为最大优惠": n.isMaxDiscount ? "是" : "否"
    }
  },
  100478: function(n) {
    return {
      "内容": n
    }
  },
  100533: function(n) {
    return {
      "内容": n
    }
  },
  100486: function(n) {
    return {
      "类型": n.type,
      "内容": n.content
    }
  },
  100487: function(n) {
    return {
      "点击类型": n.type,
      "内容": n.content
    }
  },
  100488: function(n) {
    return {
      "类型": n.type
    }
  },
  100489: function(n) {
    return {
      "类型": n.type
    }
  },
  100484: function(n) {
    return {
      "内容": n
    }
  },
  100479: function(n) {
    return {
      "点击类型": n
    }
  },
  100534: function(n) {
    return {
      "点击类型": n
    }
  },
  100538: function(n) {
    return {
      "内容": n
    }
  },
  100548: function(n) {
    return {
      "点击类型": n
    }
  },
  100424: function(n) {
    return {
      "是否已选择": n.selected ? "是" : "否",
      "票型类型": n.type || ""
    }
  },
  100425: function(n) {
    return {
      "票型类型": n.type || "",
      "按钮类型": n.buttonType || ""
    }
  },
  100412: function(n) {
    return {
      "点击类型": n
    }
  },
  100495: function(n) {
    return {
      "实付价": n.isFree ? "免费" : n.totalPrice,
      "优惠金额": n.savePrice,
      "是否有明细": n.selectDate ? "是" : "否",
      "按钮类型": n.btnText
    }
  },
  100503: function(n) {
    return {
      "是否信息简化": 0 === n.needAllInfo ? "是" : "否",
      "按钮类型": n.isSelectEarlyPay ? "先订后付" : "提交订单",
      "购买数量": n.inputAllNum,
      "是否添加购物车": n.inputAllNum > n.inputNum ? "是" : "否",
      "使用优惠": n.prefixAmountStr,
      "优惠类型": n.couponListStr,
      "优惠券类型": n.couponTypeStr,
      "返现类型": 1 === n.cashBackType ? "景酒返现" : 2 === n.cashBackType ? "返现游" : "空",
      "订单总额": n.totalPrice,
      "票型类型": n.ticketType,
      "备用购票类型": n.standbyType,
      "是否勾选备选场次": n.changeShowInfo ? "是" : "否",
      "是否严格场次入园": 0 === n.planResource ? "是" : "否",
      "是否替换场次下单": 1 === n.plan ? "是" : "否"
    }
  },
  100399: function(n) {
    return {
      "备用购票类型": n.standbyType
    }
  },
  100400: function(n) {
    return {
      "备用购票类型": n.standbyType
    }
  },
  100401: function(n) {
    return {
      "备用购票类型": n.standbyType
    }
  },
  100402: function(n) {
    return {
      "备用购票类型": n.standbyType,
      "点击类型": "btn" === n.type ? "知道了" : "关闭"
    }
  },
  100403: function(n) {
    return {
      "备用购票类型": n.standbyType
    }
  },
  100404: function(n) {
    return {
      "备用购票类型": n.standbyType,
      "是否勾选": n.isChecked ? "是" : "否"
    }
  },
  100426: function(n) {
    return {
      "主政策名称": n.name
    }
  },
  100428: function(n) {
    return {
      "主政策名称": n.name,
      "点击类型": n.type + "数字",
      "主政策数量": n.num
    }
  },
  100531: function(n) {
    return {
      "购物车政策名称": n.name,
      "点击类型": n.type + "数字",
      "购物车政策数量": n.num
    }
  },
  100542: function(n) {
    return {
      "购物车政策名称": n.name,
      "位置": n.position
    }
  },
  100429: function(n) {
    return {
      "主政策名称": n.name
    }
  },
  100532: function(n) {
    return {
      "购物车政策名称": n.name
    }
  },
  100431: function(n) {
    return {
      "购物车政策数量": n.len
    }
  },
  100432: function(n) {
    return {
      "购物车政策数量": n.len
    }
  },
  100413: function(n) {
    return {
      "展示天数": n.days
    }
  },
  100414: function(n) {
    return {
      "票型类型": n.ticketType,
      "优惠类型": 0 != n.contentType ? {
        1001: "未来低价",
        1002: "历史低价",
        1003: "新客直降",
        1004: "老客直降",
        1005: "新客优惠",
        1006: "老客优惠",
        1007: "无优惠但门市价>同程价",
        1008: "酒店返现",
        1009: "红包返现",
        1010: "本单赠送权益"
      } [n.contentType] : "",
      "文案内容": n.copyWriting
    }
  },
  100408: function(n) {
    return {
      "点击类型": "btn" === n.type ? "知道了" : "关闭"
    }
  },
  100504: function(n) {
    return {
      "是否填写完整": n.isAll ? "是" : "否",
      "提示原因": n.tip,
      "拦截原因": n.limit,
      "票型类型": n.ticketType
    }
  },
  100505: function(n) {
    return {
      "库存不足产品": n
    }
  },
  100506: function(n) {
    return {
      "库存不足产品": n.name,
      "点击类型": n.btn
    }
  },
  100507: function(n) {
    return {
      "报错类型": n
    }
  },
  100509: function(n) {
    return {
      "点击类型": n
    }
  },
  100518: function(n) {
    return {
      "是否信息简化": 0 === n.needAllInfo ? "是" : "否",
      "按钮类型": n.isSelectEarlyPay ? "先订后付" : "提交订单",
      "购买数量": n.inputAllNum,
      "是否添加购物车": n.inputAllNum > n.inputNum ? "是" : "否",
      "使用优惠": n.prefixAmountStr,
      "优惠类型": n.couponListStr,
      "优惠券类型": n.couponTypeStr,
      "返现类型": 1 === n.cashBackType ? "景酒返现" : 2 === n.cashBackType ? "返现游" : "空",
      "订单总额": n.totalPrice,
      "票型类型": n.ticketType,
      "备用购票类型": n.standbyType,
      "是否勾选备选场次": n.changeShowInfo ? "是" : "否",
      "是否严格场次入园": 0 === n.planResource ? "是" : "否",
      "是否替换场次下单": 1 === n.plan ? "是" : "否"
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
  100396: function(n) {
    return {
      "停留时长": n
    }
  },
  100395: function(n) {
    return {
      "票型类型": n.ticketType,
      "是否信息简化": 0 === n.needAllInfo ? "是" : "否",
      "是否免费景区": 1 === n.isFree ? "是" : "否",
      "货架名称": n.titleName,
      "产品id": n.policyId,
      "主政策名称": n.productExtendName,
      "是否严格场次入园": 0 === n.planResource ? "是" : "否",
      "是否有日游推荐": 1 == n.hasDaytripPackage ? "是" : "否"
    }
  },
  100540: function(n) {
    return {
      "是否有常旅": n.touristsList.length > 0 ? "是" : "否",
      "类型": n.type
    }
  },
  100541: function(n) {
    return {
      "点击类型": n.clickType,
      "类型": n.type
    }
  },
  100843: function(n) {
    return {
      "类型": n.popupType,
      "弹窗内容": n.content,
      "弹窗标题": n.title
    }
  },
  100844: function(n) {
    return {
      "类型": n.popupType,
      "点击类型": n.btnText
    }
  },
  100845: function(n) {
    return {
      "优惠金额": n.savePrice,
      "实付价": n.totalPrice
    }
  },
  100848: function(n) {
    return {
      "是否有常旅": n.noTourists ? "否" : "是",
      "类型": n.model,
      "填写内容": n.label,
      "错误提示": n.errorTips
    }
  },
  100898: function(n) {
    return {
      "文案内容": n.join("")
    }
  },
  100899: function(n) {
    return {
      "文案内容": n.join("")
    }
  },
  100900: function(n) {
    return {
      "票型类型": n.ticketType,
      "文案内容": n.txt
    }
  },
  100916: function(n) {
    return {
      "按钮名称": n.type
    }
  },
  100917: function(n) {
    return {
      "点击类型": n.type
    }
  },
  100914: function(n) {
    var t = n.winFreeOrderList.map((function(n) {
      switch (n.type) {
        case 1:
          return "免单券";
        case 2:
          return "优惠券";
        default:
          return "智能导览"
      }
    }));
    return {
      "产品价格": n.amount,
      "内容": t.join("&")
    }
  },
  100915: function(n) {
    return {
      "点击类型": n
    }
  },
  100919: function(n) {
    return {
      "点击类型": n
    }
  },
  100980: function(n) {
    return {
      "按钮类型": n.btnText,
      "票型类型": n.ticketType,
      "备用购票类型": "未出价提醒"
    }
  },
  100981: function(n) {
    return {
      "点击类型": n.btnText,
      "票型类型": n.ticketType,
      "备用购票类型": "未出价提醒"
    }
  },
  100982: function(n) {
    return {
      "类型": n.txt
    }
  },
  101078: function(n) {
    var t = n.daytripData,
      e = void 0 === t ? {} : t,
      r = n.sceneryData,
      u = void 0 === r ? {} : r;
    return {
      "票型类型": n.ticketType,
      "是否免费景区": 1 === n.isFree ? "是" : "否",
      "货架名称": n.titleName,
      "门票产品id": u.ticketId,
      "门票价格": u.focusPrice,
      "日游价格": e.focusPrice,
      "日游产品code": e.resourceId,
      skuCode: e.ticketId
    }
  },
  101079: function(n) {
    return {
      "点击类型": n.type
    }
  }
};