var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../@babel/runtime/helpers/typeof");

function n(e, t) {
  return Object.prototype.toString.call(e).toLowerCase() === ("[object " + t + "]").toLowerCase()
}

function r(e) {
  return n(e, "object")
}
var o, i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  a = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  u = "../../../../../util/",
  c = require(u + "common.js"),
  s = require("../../../../mergeTraincommon/script/tUtil.js"),
  l = require(u + "userInfo.js"),
  f = require("../../../../mergeTraincommon/script/user.js"),
  g = require("../../../../mergeTraincommon/new/store/store").trainStore,
  m = function(e, t) {
    if (t) {
      var n = e.split("?"),
        r = [];
      for (var o in t) {
        var i = t[o];
        "object" == (void 0 === i ? "undefined" : a(i)) && (i = JSON.stringify(i)), r.push(o + "=" + i)
      }
      return n && n.length > 1 && r.push(n[1]), n[0] + "?" + r.join("&")
    }
    return e
  },
  d = function(e, t) {
    if (!e || !t) return -1;
    try {
      var n = s.getDateTime(s.formatDate(s.getDateTime(e), "yyyy-MM-dd")),
        r = s.getDateTime(s.formatDate(s.getDateTime(t), "yyyy-MM-dd")),
        o = new Date(r.getFullYear(), n.getMonth(), n.getDate()),
        i = r.getFullYear() - n.getFullYear();
      return n.getTime() > r.getTime() ? -1 : o.getTime() <= r.getTime() ? i : --i
    } catch (e) {
      return -1
    }
  },
  h = (o = function(e) {
    return function() {
      var t = e.apply(this, arguments);
      return new Promise((function(e, n) {
        return function r(o, i) {
          try {
            var a = t[o](i),
              u = a.value
          } catch (e) {
            return void n(e)
          }
          return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
            r("next", e)
          }), (function(e) {
            r("throw", e)
          }))
        }("next")
      }))
    }
  }(e().mark((function t(n) {
    var r;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return r = new Promise((function(e, t) {
            l.getAbTesting(n, (function(r) {
              if (r) {
                var o = {};
                n.forEach((function(e) {
                  o["" + e] = r[e] || "Z"
                })), e(o)
              } else t(new Error("getABTest error"))
            }))
          })), e.abrupt("return", r.then((function(e) {
            return e
          })).catch((function(e) {
            return null
          })));
        case 2:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e) {
    return o.apply(this, arguments)
  });
module.exports = {
  travelTitle: function(e) {
    return {
      FF: "中转",
      TT: "中转",
      TF: "火车转飞机",
      TI: "中转",
      FT: "飞机转火车",
      IT: "中转",
      TB: "火车转汽车",
      BT: "汽车转火车",
      TTT: "中转"
    } [e]
  },
  judgeDataType: n,
  isObject: r,
  downloadFileAction: function(e, t) {
    wx.showLoading({
      title: "加载中",
      mask: !0
    }), wx.downloadFile({
      url: e,
      success: function(e) {
        var n = e.tempFilePath;
        wx.openDocument({
          filePath: n,
          success: function() {
            t && t(n)
          }
        })
      },
      complete: function() {
        wx.hideLoading()
      }
    })
  },
  getFlyOffTimeIsOver90Day: function(e) {
    var t = !1;
    if (e) {
      var n = wx.tcDate(new Date).clearTime();
      wx.tcDate(wx.tcDate(e).clearTime()).diff(n, "day") >= 90 && (t = !0)
    }
    return t
  },
  getDialogParams: function(e) {
    return e ? {
      show: !0,
      title: e.title || "",
      content: e.content,
      showCancel: e.showCancel || !1,
      confirmText: e.confirmText || "确定",
      cancelText: e.cancelText || "取消",
      success: e.success,
      cancel: e.cancel,
      confirmStyle: e.confirmStyle || "",
      cancelStyle: e.cancelStyle || "",
      isHtml: e.isHtml || !1,
      tName: e.tName || "",
      tData: e.tData || {},
      zIndex: e.zIndex || 20100,
      contentStyle: e.contentStyle || ""
    } : null
  },
  jumpH5Page: function(e, t) {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(m(e, t))
    })
  },
  jumpH5PageAuth: function(e) {
    var t = {
      url: m("/page/home/webview/webview", {
        needwrap: e.auth ? 1 : 0,
        src: encodeURIComponent(m(e.url, e.requestParam)),
        hideShare: e.showShare ? 0 : 1
      })
    };
    "redirect" == e.jumpType ? wx.redirectTo(t) : wx.navigateTo(t)
  },
  uuid: function(e) {
    var t = (new Date).getTime();
    return (e || "xxxxxxxxxxxxxxxxyxxxxxxxxxxxxxxx").replace(/[xy]/g, (function(e) {
      var n = (t + 16 * Math.random()) % 16 | 0;
      return t = Math.floor(t / 16), ("x" === e ? n : 3 & n | 8).toString(16)
    }))
  },
  conversionDate: function(e) {
    var t = null;
    try {
      t = [e.substr(0, 4), e.substr(4, 2), e.substr(6, 2)].join("-")
    } catch (n) {
      t = e
    }
    return t
  },
  countEndDateTime: function(e, t, n) {
    var r = new Date([e.slice(0, 4), e.slice(4, 6), e.slice(6, 8)].join("-") + " " + t + ":00"),
      o = new Date(r.getTime() + 24 * n * 60 * 60 * 1e3);
    return o instanceof Date ? wx.tcDate(o).format("YYYY-MM-DD HH:mm:ss") : ""
  },
  toast: function(e) {
    return "string" == typeof e ? wx.showToast({
      title: e,
      icon: "none"
    }) : r(e) ? wx.showToast(e) : void 0
  },
  handleRepeatDataByPassenger: function(e) {
    var t = [];
    return (e || []).forEach((function(e) {
      var n = e.pType,
        r = e.name,
        o = e.cardNo,
        i = e.cardType;
      2 != n && t.find((function(e) {
        return e.pType === n && e.name === r && e.cardNo === o && e.cardType === i
      })) || t.push(e)
    })), t
  },
  timeDiff: function(e, t) {
    if (e && t) {
      var n = e.replace(/-/g, "/"),
        r = t.replace(/-/g, "/"),
        o = new Date(r),
        i = new Date(n);
      return parseInt(o.getTime() - i.getTime()) / 6e4
    }
  },
  pushHxEv: function(e, t, n, r, o, i) {
    var a = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
      u = getCurrentPages(),
      s = u[u.length - 1].route;
    c.ev(s, "2016", r || "click", n || "", i || "Category", e, "", "", "", t, "", o, s, a)
  },
  reasonMap: {
    101210001: "您好，存在乘客已购买了当天同行程另一航班的机票，是否仍要继续下单",
    101210002: "您好，存在乘客已购买了当天同行程另一航班的机票，是否仍要继续下单",
    1012057: "您已预订了相同航班订单未完成支付，请到订单中心操作原单或预订其他行程",
    101205701: "您已存在相同行程待支付订单，请前往原订单查看航班信息，并进行支付或取消原订单后重新预订",
    101205702: "您已存在相同行程待支付订单，请前往原订单查看航班信息，并进行支付或取消原订单后重新预订",
    1012063: "您已存在相同行程待支付订单，请前往原订单查看航班信息，并进行支付或取消原订单后重新预订",
    1012058: "您已存在相同行程待支付订单，请前往原订单查看航班信息，并进行支付或取消原订单后重新预订",
    101205601: "您当前预订的航班与已购买过的航班时间冲突，可能来不及换乘，建议您重新规划您的行程",
    101206201: "您好，存在乘客已预订相同航班，请勿重复下单，确认后再操作",
    LY0510020012: "您好，存在乘客已预订相同航班，请勿重复下单，确认后再操作",
    101205602: "您好，存在乘客已预订相同航班，请勿重复下单",
    101206202: "您好，存在乘客已预订相同航班，请勿重复下单",
    11053: "抱歉，目前的乘客不符合机票预订要求，请重新选择乘客下单或预订其他行程",
    1012208: "抱歉，目前的乘客不符合机票预订要求，请重新选择乘客下单或预订其他行程",
    3011: "抱歉，目前舱位已经售完，请重新预订其他行程",
    3020: "抱歉，目前舱位已经售完，请重新预订其他行程",
    5007: "抱歉，目前舱位已经售完，请重新预订其他行程",
    50021: "抱歉，您的下单次数过多，暂时无法下单。建议您支付完成后再预订或联系24小时服务热线95711进行电话预订。",
    10017: "您好，存在乘客被国家机关列入失信人名单，暂时无法预订机票\t",
    1012067: "抱歉，您本次预订机票未能成功，建议您重新查询预订其他行程；如需帮助您可以联系24小时服务热线95711进行电话预订",
    3008: "抱歉，您本次预订机票未能成功，建议您重新查询预订其他行程；如需帮助您可以联系24小时服务热线95711进行电话预订",
    11020: "抱歉，本行程仅支持航司会员预订，请先完成认证/注册",
    11013: "抱歉，本行程仅支持航司会员预订，请先完成认证/注册",
    11014: "您好，享受该优惠价格，乘客中需包含航空会员，请确认后再预订",
    11027: "抱歉，目前的乘客数量不符合机票预订要求，请重新选择乘客",
    11023: "抱歉，特惠产品不支持儿童预订，如有需求请选择其他产品",
    4004: "抱歉，机票抵用券使用失败，请稍后重试或取消抵用券提交",
    11054: "抱歉，该机票产品限定证件类型，请确认后重试",
    2031: "抱歉，您的证件号可能有误，请仔细核对",
    2095: "抱歉，根据相关规定入藏航线乘客必须使用身份证，请确认后重试",
    101206203: "您当前预定的航班与已购买过的航班时间冲突，可能来不及换乘，建议 重新规划您的行程",
    101206204: "您当前预定的航班与已购买过的航班时间冲突，可能来不及换乘，建议 重新规划您的行程",
    "101210001_new": "您当前预订的航班与已购买过的航班时间冲突，可能来不及换乘，建议您重新规划您的行程",
    "101210002_new": "您当前预订的航班与已购买过的航班时间冲突，可能来不及换乘，建议您重新规划您的行程",
    "1012057_new": "您已存在相同行程待支付订单，请前往原订单查看航班信息，并进行支付或取消原订单后重新预订",
    "101205602_new": "您当前预订的航班与已购买过的航班时间冲突，可能来不及换乘，建议您重新规划您的行程",
    "101206202_new": "您当前预订的航班与已购买过的航班时间冲突，可能来不及换乘，建议您重新规划您的行程",
    "101206201_new": "您当前预订的航班与已购买过的航班时间冲突，可能来不及换乘，建议您重新规划您的行程",
    "101206203_new": "您当前预订的航班与已购买过的航班时间冲突，可能来不及换乘，建议您重新规划您的行程",
    "101206204_new": "您当前预订的航班与已购买过的航班时间冲突，可能来不及换乘，建议您重新规划您的行程",
    1012250: "航司要求非大陆籍旅客填写邮箱",
    1012251: "请正确填写邮箱信息，如a@b.c"
  },
  checkIsSuccess: function(e) {
    return !(!e || 200 !== e.code || !e.data)
  },
  trim: function(e) {
    return e.replace(/\s/g, "")
  },
  convertIdType: function(e) {
    return {
      1: 1,
      5: 13,
      6: 17,
      3: 7,
      4: 6,
      0: 8
    } [e + ""] || 1
  },
  getAgeNumber: d,
  isChild: function(e, t) {
    return 14 > d(e, t)
  },
  getAgeNumberNew: function(e, t) {
    if (!e || !t) return -1;
    try {
      var n, r = new Date(t.replace(/-/g, "/")),
        o = new Date(e.replace(/-/g, "/")),
        i = o.getFullYear(),
        a = o.getMonth() + 1,
        u = o.getDate(),
        c = r.getFullYear(),
        s = r.getMonth() + 1,
        l = r.getDate();
      if (c == i) n = 0;
      else {
        var f = c - i,
          g = (l - u) / 365;
        n = f > 0 ? s == a ? f + g : f + (s - a) / 12 + g : -1
      }
      return n
    } catch (e) {
      return -1
    }
  },
  getCurrentPage: function() {
    var e = getCurrentPages();
    return e && e.length ? e[e.length - 1] : {}
  },
  intMToHM: function(e, t) {
    var n = e % 60,
      r = {
        en: {
          h: "h",
          m: "m"
        },
        ch: {
          h: "时",
          m: "分"
        }
      } [t || "en"];
    return n > 0 ? (e - n) / 60 == 0 ? n + r.m : (e - n) / 60 + r.h + n + r.m : 0 == n ? e / 60 + r.h : void 0
  },
  flightConlictMap: {
    101205701: "TO_PAY_CODE",
    101205702: "TO_PAY_CODE",
    1012063: "TO_PAY_CODE",
    1012058: "TO_PAY_CODE",
    1012057: "TO_PAY_CONINUE_CODE",
    101205601: "TO_PAYED_CODE",
    LY0510020012: "TO_PAYED_CODE",
    101205602: "TO_PAYED_DIFFMID_CODE",
    101210001: "TO_PAYED_DIFFFLIGHT_CODE",
    101206201: "TO_PAYED_DIFFFLIGHT_CODE",
    101206203: "TO_PAYED_DIFFFLIGHT_CODE",
    101210002: "TO_PAYED_DIFF_CODE",
    101206202: "TO_PAYED_DIFF_CODE",
    101206204: "TO_PAYED_DIFF_CODE"
  },
  sleep: function(e) {
    return new Promise((function(t) {
      setTimeout((function() {
        t()
      }), e)
    }))
  },
  compareWithAsterisk: function(e, t) {
    var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (e == t) return !0;
    if (!e || !t) return !1;
    if ("string" != typeof e && (e = String(e)), "string" != typeof t && (t = String(t)), e.length !== t.length) return !1;
    n && (e = e.toUpperCase(), t = t.toUpperCase());
    for (var r = "*", o = 0, i = e.length; i > o; o++)
      if (e[o] !== t[o] && e[o] !== r && t[o] !== r) return !1;
    return !0
  },
  buildOptions2Query: function(e) {
    if (!e || "object" !== (void 0 === e ? "undefined" : a(e))) return "";
    var t = [];
    for (var n in e) e.hasOwnProperty(n) && void 0 !== e[n] && null !== e[n] && t.push(encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
    return t.join("&")
  },
  getAbData: h,
  getLoginDetailTrack: function() {
    var e = s.getStorage("hx_detail_12306channel_verify_data") || {},
      t = f.getTrainLogged();
    return {
      isLogin: t ? "Y" : "N",
      autoLoginCode: t ? "" : e.code
    }
  },
  setTrainLoginExtLoginPageArgs: function(e, t, n, r) {
    var o = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      a = g.getStore("commonTrack") || {},
      u = a.skuDetail || [{}];
    n = n || s.getStorage("hx_trafficInfos_LoginPage") || [];
    var c = wx.tcUtil.get(t, "extendInfo.attach12306") || !1,
      l = r || c,
      f = {};
    if (n && n.length && t && (r || c)) {
      var m = !r && c,
        d = n[0],
        h = Array.isArray(n) ? n.reduce((function(e, t) {
          return t.seating && 4 === t.seating.flag ? e + 2 : e + 1
        }), 0) : 0,
        D = n.reduce((function(e, t) {
          return e + (t.seating ? Number(t.seating.price) : 0)
        }), 0),
        p = h * Number(t.salePrice);
      f = {
        ticketAmount: D,
        incrementAmount: p || 0,
        reductionAmount: t.realSaleReduce,
        depStationCode: d.fromStationCode,
        arrStationCode: d.toStationCode
      }, m && (delete f.ticketAmount, delete f.reductionAmount), console.log(f, "trainData传入火车票字段")
    }
    return n && n.length && o && (f.loadUseCar = !!o, f.useHxStationCode = !0, f.depDate = wx.tcDate(n[0].fromDateTime).format("YYYY-MM-DD"), f.hxDepStationCode = n[0].fromStationCode, f.hxArrStationCode = n[n.length - 1].toStationCode), i({
      fromPage: e,
      showPreferentialGuid: l
    }, f, {
      skuDetail: {
        b15_shelf_code: u[0].b15_shelf_code,
        channelCode: u[0].channelCode,
        b15_sku_code: u[0].b15_sku_code
      }
    })
  }
};