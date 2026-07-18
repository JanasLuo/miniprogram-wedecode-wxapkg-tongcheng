var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../@babel/runtime/helpers/typeof");

function r(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function a(n, i) {
        try {
          var o = t[n](i),
            s = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a])
    }
    return e
  },
  i = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  o = r(require("../../../../../page/mergeTraincommon/new/script/utils")),
  s = r(require("../../../../../page/mergeTraincommon/new/script/reqService")),
  c = require("../../../../../page/mergeTraincommon/new/script/api"),
  u = "../../../../../page/",
  f = "../../../../../util/",
  m = require(u + "mergeTraincommon/script/tUtil.js"),
  l = require(u + "mergeTraincommon/new/script/config.js"),
  p = (require(f + "regenerator-runtime.js"), require(f + "util.js")),
  g = require("config.js"),
  d = require(f + "md5.js"),
  h = decodeURIComponent,
  y = void 0,
  T = void 0,
  v = void 0,
  S = void 0;
"1" === g.env ? (v = "https://wx.t.17u.cn/frontstageunionapi", y = "https://wx.17u.cn/frontstageuniontest" + (2 == g.stageEnv ? "2" : ""), (T = "https://wx.17u.cn/wisdomtraveltransfertest") + "2", S = "https://train.uat.17u.cn/smarttravelbff") : "2" === g.env && (v = "https://wx.17u.cn/frontstageunionapi", y = "https://wx.17u.cn/frontstageunion", T = "https://wx.17u.cn/wisdomtraveltransfer", S = "https://train.17u.cn/smarttravelbff");
var b = {
    transferUrlRoot: "1" === g.env ? "https://wx.17u.cn/hhtraintest/#/" : "https://wx.17u.cn/hhtrain/#/",
    transferUrlNew: "1" === g.env ? "https://wx.17u.cn/vongfongtest" + (2 == g.stageEnv ? "2" : "") + "/wxmp/#/" : "https://wx.17u.cn/vongfong/wxmp/#/",
    smarttravelUrlNew: "1" === g.env ? "https://train.qa.17u.cn/smarttravel/wxmp/#/" : "https://train.17u.cn/smarttravel/wxmp/#/",
    getSysTime: y + "/sys/getsystime",
    saveLog: y + "/sys/saveLog",
    getABRes: y + "/abtest/getResult",
    getTailNo: y + "/abtest/tailno",
    tailNoAndExp: v + "/abtest/tailNoAndExp",
    calLabel: T + "/combinedTransport/transferPlanShowRecord",
    train: {
      queryTransfer: T + "/combinedTransport/queryPlan",
      queryTransferNew: S + "/intelligenSearch",
      querySimplePlan: T + "/combinedTransport/querySimplePlan",
      querySimplePlanByCM: T + "/combinedTransport/querySimplePlanByCM",
      queryCustomerTransfer: T + "/combinedTransport/querysTransferByCustomMade",
      listCity: T + "/appoint/listCity",
      commonConfig: S + "/commonConfig",
      querycitybycode: S + "/querycitybycode"
    },
    checkIsCanBook: T + "/nightTicket/checkIsCanBook",
    quan: {
      queryVoucherActivity: y + "/voucheractivity/queryVoucherActivity",
      getVoucher: y + "/voucheractivity/getVoucher"
    },
    entrance: y + "/trainbus/entrance",
    tips: "https://wx.17u.cn/hcpzt/hx/minip/tips",
    getCache: y + "/wx/getCache",
    putCache: y + "/wx/putCache",
    wxSearchBusValidate: S + "/wxSearchBusValidate",
    getWorkTime: S + "/getWorkTime",
    listPageCoupon: S + "/flight/listCoupon",
    searchBusShelf: S + "/searchBusShelf",
    getDiscountTagData: S + "/queryDicountTags"
  },
  w = {
    openId: h(m.getStorage("tongcheng.openid")) || "",
    unionId: h(m.getStorage("tongcheng.unionid")) || "",
    memberId: h(m.getStorage("tongcheng.memberid")) || "",
    platId: g.channel
  },
  D = function(e, t) {
    var r = {},
      a = (e || []).find((function(e, r) {
        return (e = e || {}).engine == t
      }));
    return r = (a || {}).resp, a && a.cache_req && (r.cache_req = a.cache_req), a && a.cache_key && (r.cache_key = a.cache_key), {
      newRes: r,
      dataSign: (a || {}).dataSign || ""
    }
  },
  N = function(e, t, r, a) {
    var s = getApp().globalData.locationInfo || {
        longitude: "",
        latitude: ""
      },
      c = getApp().globalData.train.isSearchAuth;
    "object" === (void 0 === e ? "undefined" : i(e)) && (e.diyIsClosed = !!m.getStorage("diyIsClosed"));
    var u = {
      engine: r || "intelligen_travel",
      sceneId: t || "trainListBottom",
      req: e,
      qs: !0 === (a || {}).qs
    };
    a && a.reqHeader && (u.reqHeader = a.reqHeader), a && a.reqMethode && (u.reqMethode = a.reqMethode, u.reqApi = a.reqApi), a && a.cache_type && ("set" === a.cache_type || "set_and_send" == a.cache_type) && (u.cache_type = a.cache_type);
    var f = [u];
    if (a && a.cache_req && a.cache_req.engine) {
      var p = n({}, a.cache_req, {
        cache_type: a && a.cache_type || "get_and_resp",
        cache_key: a && a.cache_key || ""
      });
      f.unshift(p)
    }
    return {
      unionId: m.getStorage("tongcheng.unionid"),
      mid: m.getStorage("tongcheng.memberid") || "",
      openId: m.getStorage("tongcheng.openid") || "",
      refId: getApp().globalData.wxrefid,
      pid: l.pid,
      appId: l.appId,
      newApp: 1,
      native: l.native,
      traceId: o.default.uuid(),
      engines: f,
      longitude: s.longitude || "",
      latitude: s.latitude || "",
      isAuth: c,
      dataSign: (a || {}).dataSign || ""
    }
  },
  C = function(e) {
    try {
      e = e || [], e = Array.isArray(e) ? e : [e];
      var t = getApp().globalData.hx_commonConfig_cache;
      if (!t) return null;
      var r = function(e, t) {
        e = e || [];
        var r = Array.isArray(e) ? e : [e];
        if (!t) return r;
        var a = Object.keys(t) || [];
        return r.filter((function(e) {
          return !a.includes(e)
        }))
      }(e, t);
      if (r && r.length) return m.pushEvent("HX_COMMONCONFIG_UNCACHED_KEYS", {
        notCachedKeys: r
      }), null;
      var a = function(e, t) {
        e = e || [], e = Array.isArray(e) ? e : [e], t = t || {};
        var r = {};
        return e.forEach((function(e) {
          r[e] = t[e]
        })), r
      }(e, t);
      return n({
        srvtime: t.srvtime
      }, a)
    } catch (e) {
      return null
    }
  },
  k = function(e, t) {
    e = e || [];
    try {
      var r = getApp().globalData.hx_abAndSwitch_cache;
      if (!r) return null;
      if (r.page !== function() {
          var e = getCurrentPages();
          return e[e.length - 1].route
        }()) return null;
      var a = r.keys || [],
        i = e.filter((function(e) {
          return !a.includes(e)
        }));
      if (i && i.length) return null;
      var o = function(e, t, r) {
        t = t || {}, r = r || !1;
        var a = {};
        return (e = e || []).forEach((function(e) {
          a[e] = r || "boolean" == typeof t[e] ? t[e] : "A" === String(t[e])
        })), a
      }(e, r.iTrainSwitch, t);
      return {
        iTrainSwitch: n({}, o)
      }
    } catch (e) {
      return null
    }
  },
  x = {};
module.exports = {
  apiUrl: b,
  setIntelligenSearchParam: N,
  getIntelligenSearchResult: D,
  roomDesc: {
    Y: "经济舱",
    C: "公务舱",
    F: "头等舱",
    G: "经济舱",
    J: "公务舱",
    R: "经济舱",
    W: "经济舱",
    Y0: "儿童舱位"
  },
  formatTime: function(e, t, r) {
    t = t || "h", r = r || "m";
    var a = Math.ceil(e / 60);
    return a > 60 ? a % 60 == 0 ? a / 60 + t : Math.floor(a / 60) + t + a % 60 + r : 60 === a ? "1" + t : a + r
  },
  countMToDayText: function(e, t) {
    var r = String(e),
      a = Math.floor((60 * r.slice(0, 2) + 1 * r.slice(-2) + Number(t)) / 1440);
    return a || ""
  },
  replaceDate: function(e) {
    return e.replace(/\-/g, "/")
  },
  wrapLink: function(e, t, r) {
    if (r && (e += "&fromMiniSource=" + r), e) {
      var a = encodeURIComponent;
      if (t) return "/page/mergeTrain/wisdomtravel/webview/webview?needwrap=1&src=" + a(e);
      var n = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https://wx.17u.cn/flight/getopenid.html?url=" + a(e) + "&showwxpaytitle=1&response_type=code&scope=snsapi_base&state=123&connect_redirect=1#wechat_redirect";
      return "/page/mergeTrain/wisdomtravel/webview/webview?src=" + a(n)
    }
  },
  timeStamp: function(e) {
    return Math.floor((new Date).getTime() / 1e3 / 60 / e)
  },
  wxPromise: function(e) {
    return function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return new Promise((function(r, a) {
        t.success = function(e) {
          r((e.data.code, e))
        }, t.fail = function(e) {
          a(e)
        }, e(t)
      }))
    }
  },
  localStore: {
    set: function(e, t) {
      var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
        a = 0;
      if ("number" == typeof r) {
        var n = 864e5;
        a = -1 === r ? -1 : (new Date).getTime() + n * r
      } else a = new Date(r.replace(/-/g, "/")).getTime();
      var i = {
        item: t,
        expoiration: a
      };
      m.setStorage(e, i)
    },
    get: function(e) {
      var t = m.getStorage(e) || {},
        r = t.expoiration;
      if (r) {
        var a = (new Date).getTime();
        if (-1 === r || r >= a) return t.item
      }
    },
    remove: function(e) {
      m.removeStorage(e)
    }
  },
  getWaConfig: function(e) {
    var t = this,
      r = this.localStore.get(g.keyConfig.wxTips);
    return r && Object.keys(r).length > 0 ? void e(r) : void m.apiGet(b.tips, {}, (function(r, a) {
      r && a ? (t.localStore.set(g.keyConfig.wxTips, a.data, .002), e && e(a.data)) : e({})
    }), {
      showLoading: !1
    })
  },
  setParam: function(e) {
    return JSON.stringify(Object.assign({}, w, e || {}))
  },
  setPostParam: function(e) {
    return Object.assign({}, w, e || {})
  },
  sign: function(e, t) {
    t = t || "HX-1";
    var r = g.jdySignKey[t];
    return d.md5(t + e + d.md5(r))
  },
  getConfiguration: function(t) {
    var r = this;
    return a(e().mark((function a() {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, s.default.apiPost(c.apiList.getConfiguration, {
              key: t
            });
          case 2:
            return n = e.sent, e.abrupt("return", n);
          case 4:
          case "end":
            return e.stop()
        }
      }), a, r)
    })))()
  },
  getCommonConfig: function(t, r) {
    var n = this;
    return a(e().mark((function a() {
      var i, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r) {
              e.next = 4;
              break
            }
            if (!(i = C(t))) {
              e.next = 4;
              break
            }
            return e.abrupt("return", i);
          case 4:
            return e.next = 6, s.default.apiPost(b.train.commonConfig, {
              key: t
            });
          case 6:
            return o = e.sent, e.abrupt("return", o);
          case 8:
          case "end":
            return e.stop()
        }
      }), a, n)
    })))()
  },
  querycitybycode: function(t) {
    var r = this;
    return a(e().mark((function a() {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, s.default.apiPost(b.train.querycitybycode, t);
          case 2:
            return n = e.sent, e.abrupt("return", n);
          case 4:
          case "end":
            return e.stop()
        }
      }), a, r)
    })))()
  },
  getSMTConfiguration: function(t, r) {
    var n = this;
    return a(e().mark((function a() {
      var i, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r) {
              e.next = 4;
              break
            }
            if (!(i = k(t, !0))) {
              e.next = 4;
              break
            }
            return e.abrupt("return", i);
          case 4:
            return e.next = 6, s.default.apiPost(c.apiList.getSMTConfiguration, {
              keys: t,
              raw: !0
            });
          case 6:
            return o = e.sent, e.abrupt("return", o);
          case 8:
          case "end":
            return e.stop()
        }
      }), a, n)
    })))()
  },
  checkNightTime: function(e, t) {
    function r(e) {
      var t = !0,
        r = e.trainDate;
      if (r) {
        var a = +new Date(r.substring(0, 4) + "/" + r.substring(4, 6) + "/" + r.substring(6, 8) + " 00:00:00"),
          o = +new Date(i.split(" ")[0].replace(/\-/g, "/") + " 00:00:00"),
          f = +new Date("1990/01/01 " + e.fromTime);
        (a - o) / 1e3 / 60 / 60 / 24 == 1 && (f = +new Date("1990/01/02 " + e.fromTime)), t = !(r == s && (e.fromTime.split(":")[0] >= c.split(":")[0] && p >= f || f < +new Date("1990/01/01 " + n.nightEndTime)) || (a - o) / 1e3 / 60 / 60 / 24 == 1 && p >= f && m > u)
      }
      return t
    }
    var a = {
        isNight: !1,
        canBook: !0,
        endTimeDate: ""
      },
      n = {
        nightEndTime: "06:40"
      },
      i = e.result.time,
      o = e.result.nightTime,
      s = i.split(" ")[0].replace(/\-/g, ""),
      c = o.split("-")[0],
      u = +new Date("1990/01/01 " + o.split("-")[0]),
      f = +new Date("1990/01/01 " + o.split("-")[1]),
      m = +new Date("1990/01/01 " + i.split(" ")[1]),
      l = +new Date("1990/01/01 " + c),
      p = +new Date("1990/01/01 " + n.nightEndTime);
    if (l > p && (p = +new Date("1990/01/02 " + n.nightEndTime)), u > f && (m > u || f > m) || f > u && m > u && f > m) {
      if (a.isNight = !0, t) {
        var g = new Date(i.replace(/\-/g, "/"));
        u > f && m > u ? (g.setDate(g.getDate() + 1), a.endTimeDate = g) : a.endTimeDate = g;
        for (var d = 0, h = t.length; h > d; d++) {
          if (!r(t[d])) {
            a.canBook = !1;
            break
          }
        }
      }
    } else a = {
      isNight: !1,
      canBook: !0
    };
    return a
  },
  getShowNearData: function(e) {
    var t = [];
    return e.forEach((function(e) {
      var r = e,
        a = [];
      e.transferDtos && e.transferDtos.forEach((function(e) {
        var t = e.saleDateTime,
          r = t ? t.slice(5, 7) + "月" + t.slice(8, 10) + "日" + t.slice(11, 16) + "起售" : "",
          n = Object.assign({}, e, {
            presellText: r
          });
        a.push(n)
      })), r.transferDtos = a, t.push(r)
    })), t
  },
  getShowData: function(e) {
    var t = [];
    return e.forEach((function(e) {
      var r = {
          bookState: e.bookState,
          isYs: e.isYs,
          labelWithDesc: e.labelWithDesc,
          transferType: e.transferType,
          totalTime: e.totalTime,
          itemId: e.itemId,
          totalTimeStr: e.totalTimeStr,
          totalPrice: e.totalPrice,
          waitTime: e.waitTime,
          waitTimeStr: e.waitTimeStr,
          day: e.day,
          transferStation: e.transferStation,
          fromCity: e.fromCity,
          toCity: e.toCity,
          transferCity: e.transferCity,
          transferStation2: e.transferStation2,
          transferStation3: e.transferStation3,
          fromStation: e.fromStation,
          toStation: e.toStation,
          baseTransferPlanType: e.baseTransferPlanType,
          lineSeatsLabel: e.lineSeatsLabel || "",
          sameTrainPlan: e.sameTrainPlan,
          extInfo: e.extInfo || {},
          newLabelWithDesc: e.newLabelWithDesc,
          newPlanLabel: e.newPlanLabel,
          isTongCheLabel: e.isTongCheLabel,
          subType: e.subType || "",
          busRouteId: e.busRouteId || "",
          relateRecallInfoList: e.relateRecallInfoList || [],
          transferPlanId: e.transferPlanId,
          firRecSeatType: e.firRecSeatType || "",
          secRecSeatType: e.secRecSeatType || "",
          tags: e.tags || [],
          typeCode: e.typeCode
        },
        a = [],
        n = 0;
      e.transferDtos && e.transferDtos.forEach((function(e) {
        var t = [];
        e.isYuYue && (n += 1), e.mLp.forEach((function(e) {
          t.push({
            seatName: e.seatName,
            price: e.price,
            seats: e.seats,
            roomDes: e.roomDes,
            brc: e.brc,
            roomStr: e.roomStr,
            ticketsNum: e.ticketsNum,
            ticketNum: e.ticketNum,
            seatType: e.seatType,
            flagDesc: e.flagDesc
          })
        }));
        var r = e.saleDateTime,
          i = "F" == e.transferType ? {
            fromTime: e.fromTime,
            transferType: e.transferType,
            toTime: e.toTime,
            addDay: e.addDay,
            flyOffTime: e.flyOffTime,
            mLp: t,
            flightNo: e.flightNo,
            originAirportShortName: e.originAirportShortName,
            arriveAirportShortName: e.arriveAirportShortName,
            airCompanyName: e.airCompanyName,
            airCompanyShorterName: e.airCompanyShorterName,
            transferTypeLabel: e.transferTypeLabel,
            aCPlaneType: e.aCPlaneType
          } : {
            fromTime: e.fromTime,
            fromStation: e.fromStation,
            transferType: e.transferType,
            toTime: e.toTime,
            toStation: e.toStation,
            trainDate: e.trainDate,
            tickets: e.tickets,
            addDay: e.addDay,
            busDate: e.busDate,
            trainNo: e.trainNo,
            isYuYue: e.isYuYue,
            transferTypeLabel: e.transferTypeLabel,
            presellText: r ? r.slice(5, 7) + "月" + r.slice(8, 10) + "日" + r.slice(11, 16) + "起售" : "",
            mLp: t,
            fromCityId: e.fromCityId,
            toCityId: e.toCityId,
            trainId: e.trainId
          },
          o = e.selectTicket || e.ticket || {};
        i.selectTicket = {
          seats: o.seats,
          seatName: o.seatName,
          seatType: o.seatType || o.brc,
          ticketNum: o.ticketNum || o.ticketsNum,
          ticketsNum: o.ticketNum || o.ticketsNum,
          roomStr: o.roomStr,
          flagDesc: o.flagDesc || ""
        }, i.ticket = i.selectTicket, a.push(i)
      })), e.v_type && (r.v_type = e.v_type), r.transferDtos = a, r.preGrabCount = n, t.push(r)
    })), t
  },
  getShowDataNew: function(e) {
    var t = (e || {}).mixPlans || [],
      r = function(e) {
        var t = e.segmentList || [],
          r = !1,
          a = !1,
          n = 2,
          i = "0";
        return t.forEach((function(e) {
          var t = t = e.tickets || {};
          r || (r = (t.recommendedSeat || {}).seats > 0), a || (a = 0 == (t.recommendedSeat || {}).seats), ("2" === e.saleFlag || "3" === e.saleFlag) && (i = "1")
        })), r && a ? n = 1 : !r && a && (n = 0), {
          bookState: r ? "1" : "0",
          isYs: i,
          baseTransferPlanType: n
        }
      },
      a = function(e) {
        var t = ((e || {}).segmentList || []).map((function(e) {
          return "FLIGHT" == e.segmentTypeName ? "飞机" : e.trafficNo && "K" === e.trafficNo[0] || e.trafficNo && "T" === e.trafficNo[0] || e.trafficNo && "Z" === e.trafficNo[0] ? "普快" : e.trafficNo && "C" === e.trafficNo[0] || e.trafficNo && "D" === e.trafficNo[0] || e.trafficNo && "G" === e.trafficNo[0] ? "高铁" : "火车"
        }));
        return "TTT" == e.transferType ? "三程火车" : t.filter((function(e) {
          return !!e
        })).join("转")
      },
      n = [];
    return t.forEach((function(e) {
      var t = wx.tcDate(p.format(e.segmentList[1].fromDateTime, "yyyy-MM-dd hh:mm:ss")).diff(p.format(e.segmentList[0].toDateTime, "yyyy-MM-dd hh:mm:ss"), "minute"),
        i = "换乘" + function(e) {
          var t = 0,
            r = 0;
          return e >= 60 ? (t = parseInt(e / 60), r = e % 60) : r = e, (t > 0 ? t + "时" : "") + (r > 0 ? r + "分" : "")
        }(t);
      (e.segmentList || []).map((function(e) {
        var t = e.tickets || {},
          r = e.seatName,
          a = {};
        for (var n in t) t[n].seatName == r && (a = t[n]);
        t.recommendedSeat = a
      }));
      var o = {
          bookState: r(e).bookState,
          isYs: r(e).isYs,
          labelWithDesc: "",
          transferType: e.transferType,
          totalTime: e.totalRunTimeMinutes,
          itemId: e.itemId,
          totalTimeStr: (e.segmentList.length > 1 ? "全程" : "") + e.totalRunTimeDesc,
          totalPrice: e.totalPrice,
          waitTime: t,
          waitTimeStr: i,
          day: e.crossDays,
          transferStation: e.segmentList[0].toStationName,
          fromCity: e.fromCity,
          toCity: e.toCity,
          transferCity: e.segmentList[0].toCityName,
          transferStation2: e.segmentList[0].toStationName == (e.segmentList[1] || {}).fromStationName ? "" : (e.segmentList[1] || {}).fromStationName,
          transferStation3: (e.segmentList[1] || {}).toStationName == (e.segmentList[2] || {}).fromStationName ? "" : (e.segmentList[2] || {}).fromStationName,
          fromStation: e.fromStation,
          toStation: e.toStation,
          baseTransferPlanType: r(e).baseTransferPlanType,
          lineSeatsLabel: a(e) || "",
          sameTrainPlan: e.sameTrainPlan,
          extInfo: e.extInfo || {},
          newLabelWithDesc: e.newLabelWithDesc,
          jumpUrl: e.jumpUrl,
          hasJumpUrl: !0,
          transferPlanId: e.transferPlanId,
          firRecSeatType: (e.segmentList[0] || {}).seatName || "",
          secRecSeatType: (e.segmentList[1] || {}).seatName || "",
          fromDateTime: e.fromDateTime,
          toDateTime: e.toDateTime
        },
        s = [],
        c = 0;
      e.segmentList && e.segmentList.forEach((function(e) {
        ("2" === e.saleFlag || "3" === e.saleFlag) && (c += 1), e.transferType = e.transferType || "FLIGHT" == e.segmentTypeName ? "F" : "T";
        var t = e.preSaleTime,
          r = "F" == e.transferType ? {
            fromTime: e.fromTime,
            transferType: e.transferType,
            toTime: e.toTime,
            addDay: e.crossDays,
            flyOffTime: e.fromDateTime,
            mLp: [],
            flightNo: e.trafficNo,
            originAirportShortName: e.fromStationName,
            arriveAirportShortName: e.arriveAirportShortName,
            airCompanyName: e.toStationName,
            airCompanyShorterName: e.airCompanyShorterName,
            transferTypeLabel: e.transferTypeLabel || "",
            aCPlaneType: e.aCPlaneType || ""
          } : {
            fromStationCode: e.fromStationCode,
            toStationCode: e.toStationCode,
            trainClass: e.trainClass,
            fromTime: e.fromTime,
            fromStation: e.fromStationName,
            transferType: e.transferType || "T",
            toTime: e.toTime,
            toStation: e.toStationName,
            trainDate: e.trainDate,
            tickets: e.tickets,
            addDay: e.crossDays,
            busDate: e.busDate,
            trainNo: e.trafficNo,
            isYuYue: "2" === e.saleFlag || "3" === e.saleFlag,
            transferTypeLabel: e.transferTypeLabel,
            presellText: t ? t.slice(5, 7) + "月" + t.slice(8, 10) + "日" + t.slice(11, 16) + "起售" : "",
            fromCityId: e.fromCityId,
            toCityId: e.toCityId,
            fromDate: e.fromDate,
            toDate: e.toDate,
            fromDateTime: e.fromDateTime,
            toDateTime: e.toDateTime
          },
          a = (e.tickets || {}).recommendedSeat || {};
        r.selectTicket = {
          price: a.price,
          seats: a.seats,
          seatName: a.seatName,
          seatType: a.seatClassCode,
          ticketNum: a.seats,
          ticketsNum: a.seats,
          roomStr: a.roomStr,
          flagDesc: a.flagDesc || ""
        }, r.ticket = r.selectTicket, s.push(r)
      })), o.transferDtos = s, o.preGrabCount = c, n.push(o)
    })), n
  },
  calLabel: function(e) {
    e && e.map((function(e) {
      e.unionId = m.getStorage("tongcheng.unionid")
    })), m.apiPost(b.calLabel, e, (function() {}), {
      header: {
        "Content-Type": "application/json"
      },
      showLoading: !1
    })
  },
  tsDate: function(e) {
    return [e.slice(0, 4), e.slice(4, 6), e.slice(6, 8)].join("-")
  },
  getUnionIdAbTest: function(e) {
    return new Promise((function(t, r) {
      var a = m.getStorage("tongcheng.memberid") || "",
        n = m.getStorage("tongcheng.openid") || "",
        i = m.getStorage("tongcheng.unionid") || "",
        o = null;
      wx.request({
        url: S + "/getUnionIdAbTest?keyNames=" + e + "&openId=" + n + "&unionId=" + i + "&mid=" + a + "&pid=852",
        method: "GET",
        success: function(e) {
          o = ((e || {}).data || {}).data
        },
        complete: function() {
          t(o)
        }
      })
    }))
  },
  intelligenSearch: function(e, t, r, a) {
    return new Promise((function(n, i) {
      a && a._cacheData ? n(a._cacheData) : s.default.tRequest({
        url: b.train.queryTransferNew,
        params: N(e, r, t, a),
        type: "POST"
      }).then((function(e) {
        var r = {
          code: 200,
          data: e
        };
        if (e) {
          var a = D(e, "cross_tab_flight_direct_v2"),
            i = a && a.newRes;
          i && i.cache_key && (r.cache_res = i);
          var o = D(e, t),
            s = o.newRes,
            c = o.dataSign;
          r.data = s, r.dataSign = c
        }
        n(r)
      })).catch((function() {
        n(null)
      }))
    }))
  },
  getHXAbtestNew: function(e) {
    var t = x.abMap,
      r = void 0 === t ? {} : t,
      a = x.abOtherData,
      i = void 0 === a ? {} : a;
    if (Object.keys(r).length) return e && e(r, i);
    var o = m.getStorage("tongcheng.memberid") || "",
      c = m.getStorage("tongcheng.openid") || "",
      u = m.getStorage("tongcheng.unionid") || "",
      f = [].join("|"),
      l = function() {
        x.abMap = r, x.abOtherData = i, e && e(r, i)
      };
    s.default.apiGet(S + "/getExpNoVersion?expNo=" + f + "&openId=" + c + "&unionId=" + u + "&mid=" + o + "&pid=852").then((function(e) {
      e && ((r = n({}, e || {}))["20210610-getAuthPhoneBrand"] && (i = {
        "20210610-getAuthPhoneBrand": r["20210610-getAuthPhoneBrand"]
      }));
      l()
    })).catch((function() {
      l()
    }))
  },
  getSign: function(e) {
    var t = d.md5("1e9943902ccb4fd7bf4cc9c761e45356");
    return d.md5("HX-2searchTransferPlan" + e + t)
  },
  setCommPara: function(e) {
    var t = getApp().globalData.locationInfo || {
        longitude: "",
        latitude: ""
      },
      r = getApp().globalData.train.isSearchAuth,
      a = {
        unionId: m.getStorage("tongcheng.unionid"),
        mid: m.getStorage("tongcheng.memberid") || "",
        openId: m.getStorage("tongcheng.openid") || "",
        refId: getApp().globalData.wxrefid,
        pid: l.pid,
        appId: l.appId,
        newApp: 1,
        native: l.native,
        traceId: o.default.uuid(),
        longitude: t.longitude || "",
        latitude: t.latitude || "",
        isAuth: r
      };
    return Object.assign(a, e || {}), a
  },
  configuration: function(t, r) {
    var i = this;
    return a(e().mark((function a() {
      var o, u;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r) {
              e.next = 4;
              break
            }
            if (!(o = k(t.keys, t.raw))) {
              e.next = 4;
              break
            }
            return e.abrupt("return", o);
          case 4:
            return e.next = 6, s.default.apiPost(c.apiList.getSMTConfiguration, n({}, t));
          case 6:
            return u = e.sent, e.abrupt("return", u);
          case 8:
          case "end":
            return e.stop()
        }
      }), a, i)
    })))()
  },
  getDiscountTagData: function(t) {
    var r = this;
    return a(e().mark((function a() {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, s.default.apiPost(b.getDiscountTagData, t);
          case 2:
            return n = e.sent, e.abrupt("return", n);
          case 4:
          case "end":
            return e.stop()
        }
      }), a, r)
    })))()
  },
  reqPost: function(e, t) {
    if ("commonConfig" === e) {
      var r = C(t.key);
      if (r) return Promise.resolve(r)
    }
    var a = S + "/" + e,
      n = this.setCommPara(t);
    return s.default.apiPost(a, n)
  },
  reqGet: function(e, t) {
    var r = S + "/" + e,
      a = this.setCommPara(t);
    return s.default.apiGet(r, a)
  }
};