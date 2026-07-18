var e = require("../../../../../page/mergeTraincommon/script/tUtil.js"),
  t = require("config.js"),
  n = require("../../../../../util/md5.js"),
  r = decodeURIComponent,
  a = void 0,
  i = void 0,
  o = void 0;
"1" === t.env ? ("https://wx.t.17u.cn/frontstageunionapi", a = "https://wx.17u.cn/frontstageuniontest" + (2 == t.stageEnv ? "2" : ""), (i = "https://wx.17u.cn/wisdomtraveltransfertest") + "2", o = "https://train.17u.cn/smarttravelbff") : "2" === t.env && ("https://wx.17u.cn/frontstageunionapi", a = "https://wx.17u.cn/frontstageunion", i = "https://wx.17u.cn/wisdomtraveltransfer", o = "https://train.17u.cn/smarttravelbff");
var s = {
    transferUrlRoot: "1" === t.env ? "https://wx.17u.cn/hhtraintest/#/" : "https://wx.17u.cn/hhtrain/#/",
    transferUrlNew: "1" === t.env ? "https://wx.17u.cn/vongfongtest" + (2 == t.stageEnv ? "2" : "") + "/wxmp/#/" : "https://wx.17u.cn/vongfong/wxmp/#/",
    getSysTime: a + "/sys/getsystime",
    saveLog: a + "/sys/saveLog",
    getABRes: a + "/abtest/getResult",
    getTailNo: a + "/abtest/tailno",
    calLabel: i + "/combinedTransport/transferPlanShowRecord",
    train: {
      queryTransfer: o + "/intelligenSearch",
      querySimplePlan: i + "/combinedTransport/querySimplePlan",
      querySimplePlanByCM: i + "/combinedTransport/querySimplePlanByCM",
      queryCustomerTransfer: i + "/combinedTransport/querysTransferByCustomMade",
      listCity: i + "/appoint/listCity"
    },
    checkIsCanBook: i + "/nightTicket/checkIsCanBook",
    quan: {
      queryVoucherActivity: a + "/voucheractivity/queryVoucherActivity",
      getVoucher: a + "/voucheractivity/getVoucher"
    },
    entrance: a + "/trainbus/entrance",
    tips: "https://wx.17u.cn/hcpzt/hx/minip/tips",
    travelPlan: o + "/travelPlan",
    configuration: o + "/configuration",
    shelfSearch: o + "/shelfSearch",
    ttCombinSeatQuery: o + "/ttCombinSeatQuery",
    userAccountCodeCheck: o + "/userAccountCodeCheck",
    getRecommendMix: o + "/recommend/mix",
    getCombinationPlan: o + "/getCombinationPlan",
    getDiscountTags: o + "/queryDicountTags"
  },
  c = {
    openId: r(e.getStorage("tongcheng.openid")) || "",
    unionId: r(e.getStorage("tongcheng.unionid")) || "",
    memberId: r(e.getStorage("tongcheng.memberid")) || "",
    platId: t.channel
  };
module.exports = {
  apiUrl: s,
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
  formatTime: function(e, t, n) {
    t = t || "h", n = n || "m";
    var r = Math.ceil(e / 60);
    return r > 60 ? r % 60 == 0 ? r / 60 + t : Math.floor(r / 60) + t + r % 60 + n : 60 === r ? "1" + t : r + n
  },
  countMToDayText: function(e, t) {
    var n = String(e),
      r = Math.floor((60 * n.slice(0, 2) + 1 * n.slice(-2) + Number(t)) / 1440);
    return r || ""
  },
  replaceDate: function(e) {
    return e.replace(/\-/g, "/")
  },
  wrapLink: function(e, t, n) {
    var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
      a = r.isBackAlert,
      i = void 0 !== a && a,
      o = r.backAlterDuration,
      s = void 0 === o ? 3e3 : o,
      c = i ? "&isBackAlert=1&duration=" + s : "";
    if (n && (e += "&fromMiniSource=" + n), console.log("1", e), e) {
      var m = encodeURIComponent;
      if (t) return "/page/mergeTrain/webapp/transfer/pages/webviewNew/webviewNew?needwrap=1&src=" + m(e) + c;
      var u = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https://wx.17u.cn/flight/getopenid.html?url=" + m(e) + "&showwxpaytitle=1&response_type=code&scope=snsapi_base&state=123&connect_redirect=1#wechat_redirect";
      return "/page/mergeTrain/webapp/transfer/pages/webview/webview?src=" + m(u) + c
    }
  },
  timeStamp: function(e) {
    return Math.floor((new Date).getTime() / 1e3 / 60 / e)
  },
  wxPromise: function(e) {
    return function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return new Promise((function(n, r) {
        t.success = function(e) {
          n((e.data.code, e))
        }, t.fail = function(e) {
          r(e)
        }, e(t)
      }))
    }
  },
  localStore: {
    set: function(t, n) {
      var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
        a = 0;
      if ("number" == typeof r) {
        var i = 864e5;
        a = -1 === r ? -1 : i * r
      } else a = new Date(r.replace(/-/g, "/")).getTime();
      var o = {
        item: n,
        expoiration: a
      };
      e.setStorage(t, o)
    },
    get: function(t) {
      var n = e.getStorage(t) || {},
        r = n.expoiration;
      if (r) {
        var a = (new Date).getTime();
        if (-1 === r || r >= a) return n.item
      }
    }
  },
  getWaConfig: function(n) {
    var r = this,
      a = this.localStore.get(t.keyConfig.wxTips);
    return a && Object.keys(a).length > 0 ? void n(a) : void e.apiGet(s.tips, {}, (function(e, a) {
      e && a ? (r.localStore.set(t.keyConfig.wxTips, a.data, .001), n && n(a.data)) : n({})
    }), {
      showLoading: !1
    })
  },
  setParam: function(e) {
    return JSON.stringify(Object.assign({}, c, e || {}))
  },
  setPostParam: function(e) {
    return Object.assign({}, c, e || {})
  },
  sign: function(e, r) {
    r = r || "HX-1";
    var a = t.jdySignKey[r];
    return n.md5(r + e + n.md5(a))
  },
  checkNightTime: function(e, t) {
    function n(e) {
      var t = !0,
        n = e.trainDate;
      if (n) {
        var r = +new Date(n.substring(0, 4) + "/" + n.substring(4, 6) + "/" + n.substring(6, 8) + " 00:00:00"),
          o = +new Date(i.split(" ")[0].replace(/\-/g, "/") + " 00:00:00"),
          u = +new Date("1990/01/01 " + e.fromTime);
        (r - o) / 1e3 / 60 / 60 / 24 == 1 && (u = +new Date("1990/01/02 " + e.fromTime)), t = !(n == s && (e.fromTime.split(":")[0] >= c.split(":")[0] && f >= u || u < +new Date("1990/01/01 " + a.nightEndTime)) || (r - o) / 1e3 / 60 / 60 / 24 == 1 && f >= u && p > m)
      }
      return t
    }
    var r = {
        isNight: !1,
        canBook: !0,
        endTimeDate: ""
      },
      a = {
        nightEndTime: "06:40"
      },
      i = e.result.time,
      o = e.result.nightTime,
      s = i.split(" ")[0].replace(/\-/g, ""),
      c = o.split("-")[0],
      m = +new Date("1990/01/01 " + o.split("-")[0]),
      u = +new Date("1990/01/01 " + o.split("-")[1]),
      p = +new Date("1990/01/01 " + i.split(" ")[1]),
      l = +new Date("1990/01/01 " + c),
      f = +new Date("1990/01/01 " + a.nightEndTime);
    if (l > f && (f = +new Date("1990/01/02 " + a.nightEndTime)), m > u && (p > m || u > p) || u > m && p > m && u > p) {
      if (r.isNight = !0, t) {
        var g = new Date(i.replace(/\-/g, "/"));
        m > u && p > m ? (g.setDate(g.getDate() + 1), r.endTimeDate = g) : r.endTimeDate = g;
        for (var h = 0, T = t.length; T > h; h++) {
          if (!n(t[h])) {
            r.canBook = !1;
            break
          }
        }
      }
    } else r = {
      isNight: !1,
      canBook: !0
    };
    return r
  },
  getShowNearData: function(e) {
    var t = [];
    return e.forEach((function(e) {
      var n = e,
        r = [];
      e.transferDtos && e.transferDtos.forEach((function(e) {
        var t = e.saleDateTime,
          n = t ? t.slice(5, 7) + "月" + t.slice(8, 10) + "日" + t.slice(11, 16) + "起售" : "",
          a = Object.assign({}, e, {
            presellText: n
          });
        r.push(a)
      })), n.transferDtos = r, t.push(n)
    })), t
  },
  getShowData: function(e) {
    var t = [];
    return e.forEach((function(e) {
      var n = {
          bookState: e.bookState,
          isYs: e.isYs,
          labelWithDesc: e.labelWithDesc,
          transferType: e.transferType,
          TotalTime: e.TotalTime,
          totalTimeStr: e.totalTimeStr,
          totalPrice: e.totalPrice,
          WaitTime: e.WaitTime,
          waitTimeStr: e.waitTimeStr,
          day: e.day,
          transferStation: e.transferStation,
          transferCity: e.transferCity,
          transferStation2: e.transferStation2,
          transferStation3: e.transferStation3,
          fromStation: e.fromStation,
          toStation: e.toStation
        },
        r = [];
      e.transferDtos && e.transferDtos.forEach((function(e) {
        var t = [];
        e.mLp.forEach((function(e) {
          t.push({
            seatName: e.seatName,
            price: e.price,
            seats: e.seats,
            roomDes: e.roomDes
          })
        }));
        var n = e.saleDateTime,
          a = "F" == e.transferType ? {
            fromTime: e.fromTime,
            transferType: e.transferType,
            toTime: e.toTime,
            addDay: e.addDay,
            mLp: t,
            flightNo: e.flightNo,
            originAirportShortName: e.originAirportShortName,
            arriveAirportShortName: e.arriveAirportShortName,
            airCompanyName: e.airCompanyName,
            airCompanyShorterName: e.airCompanyShorterName,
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
            trainNo: e.trainNo,
            presellText: n ? n.slice(5, 7) + "月" + n.slice(8, 10) + "日" + n.slice(11, 16) + "起售" : "",
            mLp: t
          },
          i = e.selectTicket || e.ticket || {};
        a.selectTicket = {
          seats: i.seats,
          seatName: i.seatName,
          seatType: i.seatType || i.brc,
          ticketNum: i.ticketNum || i.ticketsNum,
          ticketsNum: i.ticketNum || i.ticketsNum,
          roomStr: i.roomStr
        }, a.ticket = a.selectTicket, r.push(a)
      })), e.v_type && (n.v_type = e.v_type), n.transferDtos = r, t.push(n)
    })), t
  },
  calLabel: function(t) {
    t && t.map((function(t) {
      t.unionId = e.getStorage("tongcheng.unionid")
    })), e.apiPost(s.calLabel, t, (function() {}), {
      header: {
        "Content-Type": "application/json"
      },
      showLoading: !1
    })
  },
  tsDate: function(e) {
    return [e.slice(0, 4), e.slice(4, 6), e.slice(6, 8)].join("-")
  }
};