var t = require("../../../../../@babel/runtime/helpers/typeof");
require("../../../../../@babel/runtime/helpers/Arrayincludes");
var c = require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  n = require("../../../../../util/common"),
  a = require("../instance/instance"),
  o = !1;
module.exports = function() {
  function e(t) {
    return t.extendData || {}
  }

  function r(t, c) {
    var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "行程助手首页焕新",
      e = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "行程助手";
    (0, n.ev)("page/home/order/order", "2053", t || "", c || "", e || "行程助手", a || "行程助手首页焕新"), t && t.indexOf("点击") > -1 && !o && a && "行程空态页面" == a && (o = !0, s("空态页点击", "^空态页点击^", "行程空态页面"))
  }

  function i(t, c, n, a) {
    var o = e(t).passengerList ? e(t).passengerList.length : "",
      r = "主卡区点击" === a,
      i = function(t) {
        if ("huixing" == t.projectTag || "jiaotonghuoche" == t.projectTag || "jiaotongguoneijipiao" == t.projectTag || "jiaotongguojijipiao" == t.projectTag) try {
          var c = {
            sc: t.startCity.cityName,
            dc: t.destinationCity.cityName,
            dep: t.firstOrder.vehicle.depStation,
            psg: t.firstOrder.vehicle.passengerList.length
          };
          return t.secondOrder ? c.arr = t.secondOrder.vehicle.arrStation : c.arr = t.firstOrder.vehicle.arrStation, c
        } catch (t) {
          return {}
        }
        return {}
      }(t);
    return "^项目名称:".concat(t.actureProjectTag, "^").concat(n || "", "^").concat(t.createSource, "^").concat(c, "^").concat(o || i.psg || "", "^").concat(e(t).departure || t.startCity.cityName || i.sc || "", "^").concat(e(t).destination || t.destinationCity.cityName || i.dc || "", "^").concat(e(t).dptStation || e(t).depStationNew || e(t).depCityAirPort || i.dep || "", "^").concat(e(t).arrStation || e(t).arrStationNew || e(t).arrCityAirPort || i.arr || "", "^").concat((r && "huixing" == t.projectTag || "jiaotonghuoche" == t.projectTag || "jiaotongguoneijipiao" == t.projectTag || "jiaotongguojijipiao" == t.projectTag) && t.trkPoint || "", "^来源文案:").concat(t.tags && t.tags.length && t.tags[0] && t.tags[0].tagName || "", "^")
  }

  function u(t, c, n) {
    return "^项目名称:".concat(t.actureProjectTag, "^业务").concat(c.entranceType, "^").concat(t.createSource, "^").concat(c.channel || c.refId, "^").concat("A" == c.abRes ? c.t_content : c.title, "|").concat(c.buttonText, "|").concat(c.tags ? c.tags.join("|") : "", "^").concat(e(t).departure || t.startCity.cityName, "^").concat(e(t).destination || t.destinationCity.cityName, "^").concat(e(t).dptStation || e(t).depStationNew || e(t).depCityAirPort || "", "^").concat(e(t).arrStation || e(t).arrStationNew || e(t).arrCityAirPort || "", "^").concat(n + 1, "^").concat(c.labelText || "", "^").concat(t.orderSerialId, "^").concat(c.t_type, "^")
  }

  function d(t, c, n, o, r, i, u) {
    var d = a.getRootIns && (0, a.getRootIns)() || null,
      l = wx.tcUtil.get(d, "data.btmHtlAB", "Z");
    return "^项目名称:".concat(t.actureProjectTag, "^").concat(c, "^").concat(n, "^").concat(t.createSource, "^").concat(i, "^").concat(o, "^").concat(e(t).departure || t.startCity.cityName, "^").concat(e(t).destination || t.destinationCity.cityName, "^").concat(e(t).dptStation || e(t).depStationNew || e(t).depCityAirPort || "", "^").concat(e(t).arrStation || e(t).arrStationNew || e(t).arrCityAirPort || "", "^位置:").concat(r, "^标签内容:").concat(u, "^20260109_huoji_jiudianjiekou:").concat(l, "^")
  }

  function l(t, c, n, o, r, i, u, d, l, g, s) {
    var f = a.getRootIns && (0, a.getRootIns)() || null,
      p = wx.tcUtil.get(f, "data.topHtlAB", "Z");
    return "^项目名称:".concat(t.actureProjectTag, "^曝光的业务:").concat(c, "^曝光类型:").concat(n, "^卡片来源:").concat(t.createSource, "^订单数量:").concat(f && f.cdNum || 0, "^曝光业务的主标题:").concat(o, "^副标题:").concat(r, "^出发城市:").concat(e(t).departure || t.startCity.cityName, "^到达城市:").concat(e(t).destination || t.destinationCity.cityName, "^出发车站（机场）:").concat(e(t).dptStation || e(t).depStationNew || e(t).depCityAirPort || "", "^到达车站（机场）:").concat(e(t).arrStation || e(t).arrStationNew || e(t).arrCityAirPort || "", "^位置:").concat(i, "^权益:").concat(u, "^").concat(d ? "曝光方式:" + d : "", "^返现金额:").concat(l, "^子任务金额:").concat(g, "^任务类型:").concat(1 == s ? "n选n" : 0 == s ? "n选1" : "", "^20260528_toubu_huiyuanqy:").concat(p, "^")
  }

  function g(t, n, a) {
    var o = n || {},
      e = o.actureProjectTag,
      r = o.createSource,
      i = o.startCity,
      u = (void 0 === i ? {} : i).cityName,
      d = o.destinationCity,
      l = (void 0 === d ? {} : d).cityName,
      g = o.extendData,
      s = void 0 === g ? {} : g,
      f = s.depStation,
      p = s.arrStation,
      h = "";
    try {
      if (n && "huixing" === n.projectTag) {
        var S, y = [n.firstOrder && n.firstOrder.projectTag, n.secondOrder && n.secondOrder.projectTag].filter(Boolean),
          m = c(y);
        try {
          for (m.s(); !(S = m.n()).done;) {
            var j = S.value;
            j && j.includes("jipiao") && (h += "机"), j && j.includes("huoche") && (h += "火")
          }
        } catch (t) {
          m.e(t)
        } finally {
          m.f()
        }
      }
    } catch (t) {}
    return "^项目名称:".concat(e, "^").concat(t, "^角标:").concat(a || "", "^").concat(r, "^").concat(u, "^").concat(l, "^").concat(f, "^").concat(p, "^").concat(h, "^")
  }

  function s(t, c) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "行程助手首页焕新",
      a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "行程助手";
    r(t, c, n, a)
  }
  return {
    indexShow: function(t) {
      r("卡片数量", "^cardnumber^".concat(t.cardCount, "^").concat(t.groupInfoList.length, "^"))
    },
    cardShow: function(t) {
      var c, n = {},
        a = "actureProjectTag";
      for (var o in t.groupInfoList.map((function(t) {
          t.cardList.map((function(t) {
            n[t[a]] && n[t[a]].length ? n[t[a]].push(t) : n[t[a]] = [t]
          }))
        })), n) c = "", n[o].map((function(t, n) {
        c += "^".concat(t.orderStatusDesc, "^").concat(t.orderSerialId, "^").concat(t.createSource)
      })), r(o, "^".concat(o, "^").concat(n[o].length).concat(c, "^"))
    },
    noticeShow: function(t) {
      var c = t.reminderInfo.type ? "".concat(t.reminderInfo.type) : "";
      r("通知区曝光", "^项目名称:".concat(t.actureProjectTag, "^").concat(t.reminderInfo.intelligentReminder || t.reminderInfo.intelligentReminder, "^").concat(t.createSource, "^").concat(c, "^"))
    },
    noticeClick: function(t) {
      var c = t.reminderInfo.type ? "".concat(t.reminderInfo.type) : "";
      r("通知区点击", "^项目名称:".concat(t.actureProjectTag, "^").concat(t.reminderInfo.intelligentReminder, "^").concat(t.createSource, "^").concat(c, "^"))
    },
    mainPartShow: function(t, c, n) {
      var a = "主卡区曝光";
      r(a, i(t, c, n, a))
    },
    mainPartClick: function(t, c, n) {
      if (t && t.actureProjectTag) {
        r("主卡区点击", i(t, c, n, "主卡区点击"))
      }
    },
    clientPartShow: function(t, c) {
      c.map((function(c, n) {
        r("收客区曝光", u(t, c, n))
      }))
    },
    clientPartClick: function(t, c, n) {
      r("收客区点击", u(t, c, n))
    },
    clientPartExtendShow: function(t, c) {
      r("收客区展开收起曝光", "^项目名称:".concat(c.actureProjectTag, "^").concat(t ? "默认收起" : "默认展开", "^").concat(c.createSource, "^"))
    },
    clientPartExtendClick: function(t, c) {
      r("收客区展开收起点击", "^项目名称:".concat(c.actureProjectTag, "^").concat(t ? "展开" : "收起", "^").concat(c.createSource, "^"))
    },
    functionPartShow: function(t, c) {
      t.map((function(t) {
        r("功能区曝光", g(t.butText, c, t.title))
      }))
    },
    functionPartClick: function(t, c, n) {
      r("功能区点击", g(t, n, c))
    },
    bottomShow: function(t, c) {
      var n = "底部活动入口曝光";
      t.map((function(t) {
        r(n, "^".concat(n, "^").concat(c || "", "^").concat(t.EntranceText, "^").concat(t.EntranceUrl, "^"))
      }))
    },
    bottomClick: function(t, c) {
      var n = "底部活动入口点击";
      r(n, "^".concat(n, "^").concat(c || "", "^").concat(t.EntranceText, "^").concat(t.EntranceUrl, "^"))
    },
    userLocation: function(t) {
      var c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = c.detail,
        a = void 0 === n ? {} : n,
        o = a.address_component,
        e = void 0 === o ? {} : o,
        i = e.city,
        u = c.Name,
        d = c.latitude,
        l = c.longitude;
      r("定位", "^定位^".concat(d ? "定位成功" : "定位失败", "^").concat(i || u, "^").concat(t ? "已授权" : "未授权", "^lat:").concat(d, "^lng:").concat(l, "^"))
    },
    evtTrack: s,
    addCalendarShow: function(t, c) {
      t && t.length && t.forEach((function(t) {
        t && t.cardList && t.cardList.length && t.cardList.forEach((function(t) {
          t && t.isCanAddCalendar && c && s("添加日程曝光", "^项目名称:".concat(t.actureProjectTag, "^添加日程曝光^").concat(t.createSource, "^"))
        }))
      }))
    },
    addCalendarClick: function(c, n, a) {
      s("添加日程点击", "^项目名称:".concat(c.actureProjectTag, "^添加日程点击^").concat(c.createSource, "^").concat(n ? "成功" : "失败", "^CB:").concat("object" == t(a) ? JSON.stringify(a) : a, "^"))
    },
    crShow: function(t, c, n, a, o, e, i) {
      r("推荐区曝光", d(t, c, n, a, o, e, i))
    },
    crClick: function(t, c, n, a, o, e, i) {
      r("推荐区点击", d(t, c, n, a, o, e, i))
    },
    crNewShow: function(t, c, n, a, o, e, i, u, d, g) {
      r("头部服务卡片曝光", l(t, c, n, a, o, e, i, "", u, d, g))
    },
    crNewClick: function(t, c, n, a, o, e, i, u, d, g) {
      r("头部服务卡片点击", l(t, c, n, a, o, e, i, "", u, d, g))
    },
    crNewRealShow: function(t, c, n, a, o, e, i, u, d) {
      r("头部服务卡片实际曝光", l(t, c, n, a, o, e, i, u, "", "", d))
    }
  }
}();