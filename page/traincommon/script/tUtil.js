var e = require("../../../@babel/runtime/helpers/typeof");

function t(e) {
  if (Array.isArray(e)) {
    for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
    return r
  }
  return Array.from(e)
}

function r(e, t, r) {
  return t in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e
}

function n() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : v.uniontrain,
    t = y[e];
  return t ? t() : void console.error("not found apiRoot by " + e)
}
var i, a = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  o = require("./miniAppTipsData"),
  s = "https://file.40017.cn/trainwechat/product/",
  u = "../../../",
  l = require(u + "util/api.js"),
  c = require(u + "util/calendar.js"),
  g = require(u + "util/util.js"),
  f = require(u + "util/common.js"),
  m = require("./common"),
  d = require("./user"),
  h = require("./sign.js"),
  p = require("../../mergeTraincommon/new/store/storage").storage,
  T = l.trainRoots.online,
  v = {
    uniontrain: 1,
    frontstage: 2,
    travelservice: 3
  },
  y = (r(i = {}, v.uniontrain, (function() {
    return T
  })), r(i, v.frontstage, (function() {
    return M.isProduct ? "https://wx.17u.cn/frontstage/" : "https://wx.t.17u.cn/frontstage/"
  })), r(i, v.travelservice, (function() {
    return M.isProduct ? "https://wx.17u.cn/travelservice/" : "https://wx.t.17u.cn/travelservice/"
  })), i),
  w = getApp(),
  D = {
    isInRequest: !1,
    callFns: null
  },
  b = null,
  P = null,
  S = null,
  A = -1,
  C = require("./tools/wind"),
  I = require("./tools/method"),
  O = require("./tools/pages"),
  x = require("./tools/bpoint"),
  M = {
    isProduct: -1 != T.indexOf("/uniontrain/"),
    fileRoot: s,
    imgRoot: s + "img/",
    showToast: C.showToast,
    hideToast: C.hideToast,
    showLoading: C.showLoading,
    hideLoading: C.hideLoading,
    showAlert: C.showAlert,
    showAlertMsg: C.showAlertMsg,
    showConfirm: C.showConfirm,
    showConfirmMsg: C.showConfirmMsg,
    jsonToQueryString: I.jsonToQueryString,
    queryStringToJson: I.queryStringToJson,
    getCurrPageUrl: O.getCurrPageUrl,
    findPageUrlAt: O.findPageUrlAt,
    findMuchPageUrlAt: O.findMuchPageUrlAt,
    getPrevPageUrl: O.getPrevPageUrl,
    getCurrentPageArgs: O.getCurrentPageArgs,
    getCurrentPageUrlWithArgs: O.getCurrentPageUrlWithArgs,
    refreshCurrentPage: O.refreshCurrentPage,
    collectPoint: x.collectPoint,
    pushEvent: x.pushEvent,
    PEVT: x.PEVT,
    switchHome: f.switchHome,
    showErrMsg: function(e, t) {
      0 != t && this.hideLoading(), this.showToast(e || "网络开小差，请稍后重试")
    },
    changeTimeOutStorage: function(e, t) {
      this.setStorage("Train_logined", {
        islogined: !0,
        time: (new Date).getTime()
      }), t && t(!0)
    },
    show12306TimeOutCofirm: function(e, t) {
      var r = this.getStorage("Train_logined");
      36e5 > (new Date).getTime() - (r && r.time || 0) && e.isWorkTime ? this.changeTimeOutStorage(e, t) : (d.logoutTrainUser(), d.resetPassengerList(), t && t(!1))
    },
    canBookDays: 74,
    oneDayTimes: 864e5,
    getCurrTime: function(e, t) {
      var r = this,
        n = b,
        i = function() {
          if (D.callFns || (D.callFns = []), e && D.callFns.push(e), !D.isInRequest) {
            D.isInRequest = !0;
            var t = function(e, t) {
              var r = D.callFns;
              for (var n in D.callFns = null, D.isInRequest = !1, r) r[n](e, t)
            };
            r.apiGet("worktime.html", r.getApiPara({}), (function(e, n) {
              var i = r.getApiData(e, n, !0);
              if (i && i.srvtime) {
                var a = r.getDateTime(i.srvtime);
                r.setCurrTime(a), r.setIsWorkTime(i.iswork), t(a, i)
              } else t(new Date)
            }), {
              showLoading: !1,
              isWxRequest: !0
            })
          }
        };
      if (!t && n && n.sTime && n.cTime) {
        var a = Date.now() - n.cTime;
        0 > a || a > 6e5 ? i() : e && e(this.getDateTime(n.sTime + a))
      } else i()
    },
    isWorkTime: function(e) {
      var t = P;
      return t && t.time && t.time + 18e4 > Date.now() ? void(e && e(t.val)) : void this.getCurrTime((function(t, r) {
        var n = !0;
        r && (n = r.iswork), e && e(n, r)
      }), !0)
    },
    setCurrTime: function(e) {
      e = this.getDateTime(e), b = {
        sTime: e.getTime(),
        cTime: Date.now()
      }
    },
    setIsWorkTime: function(e) {
      P = {
        time: Date.now(),
        val: e
      }
    },
    getNewTime: function(e, t) {
      var r = new Date(e);
      return r.setDate(r.getDate() + t), r
    },
    getDateOnly: function(e) {
      return e = g.format(e, "yyyy/MM/dd"), new Date(Date.parse(e))
    },
    getDateTime: function(e) {
      var t = void 0 === e ? "undefined" : a(e);
      return "string" == t ? g.parseDate(e) : "number" == t ? new Date(e) : e
    },
    dateMinus: function(e, t) {
      var r = e.getTime() - t.getTime();
      return {
        day: Math.floor(r / 24 / 3600 / 1e3),
        hour: Math.floor(r / 3600 / 1e3 % 24),
        minute: Math.floor(r / 1e3 / 60 % 60),
        second: Math.floor(r / 1e3 % 60)
      }
    },
    getDateAssistStr: function(e, t) {
      e = this.getDateOnly(e), t = this.getDateOnly(t);
      var r = this.dateMinus(t, e);
      return 0 == r.day ? "今天" : 1 == r.day ? "明天" : 2 == r.day ? "后天" : g.format(t, "ww")
    },
    showCalendar: function(e, t, r, n) {
      var i = this;
      this.getCurrTime((function(a) {
        var o = i.getNewTime(a, null == n ? i.canBookDays : n),
          s = g.format(a, "yyyy-MM-dd");
        t = i.getDateTime(t), c.show({
          startDate: s,
          endDate: o,
          selectDate: g.format(t, "yyyy-MM-dd"),
          basePageUrl: e,
          soursePath: "train",
          callback: function(e) {
            var t = new Date(e.times);
            r && r(t, e)
          }
        })
      }))
    },
    setData: function(e, t) {
      var r = e.data,
        n = {},
        i = function(e, t) {
          var i = r[e],
            o = function(e) {
              return e && "object" == (void 0 === e ? "undefined" : a(e)) && !Array.isArray(e)
            };
          if (o(t) && o(i)) {
            for (var s in t) i[s] = t[s];
            t = i
          }
          n[e] = t
        };
      for (var o in t) i(o, t[o]);
      e.setData(n)
    },
    getApiData: function(e, t, r) {
      return e && t && 200 == t.statusCode && t.data ? t.data : (r || this.showErrMsg(), null)
    },
    getBackData: function(e, t, r) {
      var n = this.getApiData(e, t, r);
      return n && 200 == n.status && n.data ? n.data : (r || this.showErrMsg(), null)
    },
    apiSites: v,
    requestRaw: function(e, t) {
      t = Object.assign({
        isPromise: e.isPromise || !1,
        site: v.frontstage
      }, t);
      var r = e.url.indexOf("://") > 0 || 0 == e.url.indexOf("//") ? "" : n(t.site);
      return e.url = r + e.url, e.data || (e.data = {}), e.data = m.signParam(e.data), "POST" !== (e.method || "").toUpperCase() || e.header || (e.header = {
        "Content-Type": "application/x-www-form-urlencoded"
      }), t.isPromise ? g.$https(e) : g.requestData(e)
    },
    request2: function(e) {
      var t = e.apiName,
        r = e.para,
        i = e.callback,
        a = e.opts,
        o = e.method;
      a = Object.assign({
        showLoading: !1,
        site: v.frontstage
      }, a), (r = r || {}).para || (r = m.signParam(r));
      var s = t.indexOf("://") > 0 || 0 == t.indexOf("//") ? "" : n(a.site);
      return this.request(s + t, o, r, i, a)
    },
    apiGet2: function(e, t, r, n) {
      return this.request2({
        apiName: e,
        para: t,
        callback: r,
        opts: n,
        method: "GET"
      })
    },
    apiPost2: function(e, t, r, n) {
      return this.request2({
        apiName: e,
        para: t,
        callback: r,
        opts: n,
        method: "POST"
      })
    },
    apiGet: function(e, t, r, n) {
      return this.request(e, "GET", t, r, n)
    },
    apiPost: function(e, t, r, n) {
      return this.request(e, "POST", t, r, n)
    },
    apiGetPromise: function(e, t) {
      var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        n = arguments[3],
        i = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
      return this.request(e, "GET", t, r, n, i)
    },
    apiPostPromise: function(e, t) {
      var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        n = arguments[3],
        i = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
      return this.request(e, "POST", t, r, n, i)
    },
    getApiPara: function(e, t, r) {
      return e = m.setNewDefaultParam(e), (e = JSON.parse(e)).inviteMemberId ? e.memberId = e.inviteMemberId : e.memberId = this.getStorage("tongcheng.memberid") || "", t ? e : (e = JSON.stringify(e), r ? {
        para: e,
        sign: h(e)
      } : {
        para: e
      })
    },
    getApiPara1: function(e, t, r) {
      return r ? m.signParam(e) : (e = m.setNewDefaultParam(e), t ? JSON.parse(e) : {
        para: e
      })
    },
    request: function(e, t, r, n, i, a) {
      var o = this;
      "function" == typeof r && (n = r, r = null);
      var s = "header,dataType,responseType".split(","),
        u = e.indexOf("://") > 0 || 0 == e.indexOf("//") ? "" : T,
        l = function(e, t) {
          0 != i.showLoading && o.hideLoading(), n && n(e, t)
        },
        c = {
          url: u + e,
          method: t,
          data: r,
          success: function(e) {
            l(!0, e)
          },
          fail: function(e) {
            l(!1, e)
          }
        };
      if (t && "POST" == t.toUpperCase() && (c.header = {
          "Content-Type": "application/x-www-form-urlencoded"
        }), i && i.timeout && i.timeout > 0 && (c.timeout = i.timeout), i)
        for (var f in s) {
          var m = s[f];
          i[m] && (c[m] = i[m])
        } else i = {};
      0 != i.showLoading && this.showLoading();
      return a ? g.$https(c) : i.isPromise ? new Promise((function(e) {
        c.success = null, c.fail = null, c.complete = function(t) {
          0 != i.showLoading && o.hideLoading(), e((t || {}).data)
        }, i.isWxRequest ? wx.request(c) : g.requestData(c)
      })) : i.isWxRequest ? wx.request(c) : g.requestData(c)
    },
    jumpH5Page: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        r = arguments[2],
        n = [];
      (t = t || {
        hideShare: !1,
        needwrap: !1
      }).hideShare && n.push("hideShare=1"), t.needwrap && n.push("needwrap=1"), 1 == r ? wx.redirectTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(e) + (n.length ? "&" + n.join("&") : "")
      }) : wx.navigateTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(e) + (n.length ? "&" + n.join("&") : "")
      })
    },
    shortObj: function(e, t, r) {
      return t && "string" == typeof t ? t.split(".").reduce((function(e, t) {
        return e && e[t]
      }), e) || r : e
    },
    pushListenEvent: function(e) {
      try {
        this.pushEvent("操作异常", encodeURIComponent(JSON.stringify(e)), "page_prompt", "小程序公共监控上报")
      } catch (e) {}
    },
    pageEvent: function(e, t, r, n, i, a) {
      f.page(e || this.getCurrPageUrl(), "2016", this.getPrevPageUrl(), t, r, n, i, a)
    },
    clearPlaintextMemberId: function() {
      var e = this.getStorage("tongcheng.memberid");
      e && /^\d+$/.test(e) && this.removeStorage("tongcheng.memberid")
    },
    getUserInfo: function(e) {
      var t = this;
      this.clearPlaintextMemberId(), d.getMemberid((function(r, n, i) {
        m.userInfo.memberId = r, m.userInfo.openId = n, m.userInfo.unionId = i, e && e({
          memberId: r,
          memberId1: t.getStorage("tongcheng.memberid1"),
          openId: n,
          unionId: i
        })
      }))
    },
    getByteLength: function(e) {
      for (var t = 0, r = 0; r < e.length; r++) e.charCodeAt(r) > 255 ? t += 2 : t++;
      return t
    },
    getStorage: p.get,
    setStorage: p.set,
    removeStorage: p.remove,
    getShareArgs: function(e, t, r, n) {
      return {
        title: e || "同程旅行火车票预订",
        imageUrl: t,
        path: r || "/page/home/index/index",
        success: function(e) {
          n && n(!0, e)
        },
        error: function(e) {
          n && n(!1, e)
        }
      }
    },
    toUrlArgs: function(e) {
      var t = "";
      for (var r in e) t += "&" + r + "=" + e[r];
      return t ? "?" + t.substring(1) : t
    },
    getSessionId: function() {
      return S || (S = this.getStorage("tongcheng.unionid") + "_" + Date.now()), S
    },
    trimall: function(e) {
      return e.replace(/\s/g, "")
    },
    formatDate: function(e, t) {
      return g.format(e, t)
    },
    stringToBool: function(e) {
      try {
        var t = {};
        for (var r in e) t[r] = !/^(false|undefined|NaN)$/g.test(e[r]) && e[r];
        return t
      } catch (t) {
        return e
      }
    },
    isLimitSeat: function(e) {
      return ["商务座", "特等座", "一等座"].indexOf(e = e || "") > -1 || e.indexOf("软座") > -1 || e.indexOf("软卧") > -1 || e.indexOf("动卧") > -1 || e.indexOf("一人软包") > -1
    },
    getNeedCheckPass: function(e) {
      for (var t = [], r = function(e) {
          var t = "";
          switch (e) {
            case 0:
              t = "NI";
              break;
            case 1:
              t = "PP";
              break;
            case 2:
              t = "TB";
              break;
            case 3:
              t = "HX";
              break;
            default:
              t = "ID"
          }
          return t
        }, n = 0; n < e.length; n++) {
        var i = e[n],
          a = r(i.cardType);
        t.push({
          certType: a,
          name: i.name,
          certNo: i.cardNo
        })
      }
      return t
    },
    backList: function(e, t) {
      var r = this.findPageUrlAt("/train/preload/list/list");
      if ((r = Number(r)) > -1) {
        var n = getCurrentPages();
        e && e(n[r]), setTimeout((function() {
          wx.navigateBack({
            delta: n.length - r - 1
          })
        }), 10)
      } else t ? t() : this.showAlert("找不到车次列表页")
    },
    gotoList: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        r = g.parseDate(t.date).getTime(),
        n = (new Date).getTime(),
        i = r > n ? r : n + 864e5;
      t.date = g.format(new Date(i), "yyyy-MM-dd"), M.apiGet2("multiple/getStationInfoByName", M.getApiPara({
        startStationName: t.fromcity,
        endStationName: t.tocity
      }), (function(r, n) {
        var i = M.getBackData(r, n, !0) || {},
          a = i.startStation || {},
          o = i.endStation || {},
          s = 0 == a.level ? a.city : t.fromcity,
          u = 0 == o.level ? o.city : t.tocity;
        s && u && s != u && (t.fromcity = s, t.tocity = u), e.backList((function(e) {
          e.initPageList(t)
        }), (function() {
          var e = Object.keys(t).map((function(e) {
            return e + "=" + t[e]
          })).join("&");
          wx.navigateTo({
            url: "/page/train/preload/list/list?" + e
          })
        }))
      }))
    },
    getTrainData: function(e, t) {
      var r = this,
        n = {
          tQueryKey: e.TQueryKey,
          trainNo: e.TrainNo,
          fromCity: e.FromCn,
          toCity: e.ToCn,
          seatType: e.lisPassengers[0].SeatClassCn,
          depStation: e.FromCn,
          dateTime: e.FromDateTime
        };
      this.apiGet("trainbook.html", {
        para: m.setNewDefaultParam(n)
      }, (function(e, n) {
        var i = r.getBackData(e, n, !0);
        i ? t && t(i) : r.showAlert("未获取到车次相关数据，请重试")
      }))
    },
    setInnerRefid: function(e) {
      getApp().globalData.innerRefid = e
    },
    miniAppTipsData: o.miniAppTrainTipsData,
    getMiniAppTipsData: function(e) {
      var t = this;
      if (-1 == A) {
        A = 0;
        var r = "https://wx.17u.cn/hcpzt/wechatApplet/tipsData";
        this.getEnvConfig() || (r += "Test"), this.apiGet(r, this.getApiPara({}), (function(r, n) {
          var i = t.getApiData(r, n, !0);
          i && "object" == (void 0 === i ? "undefined" : a(i)) ? (t.miniAppTipsData = i, A = 1, "function" == typeof e && e(t.miniAppTipsData)) : A = -1
        }), {
          showLoading: !1
        })
      } else 1 == A && "function" == typeof e && e(this.miniAppTipsData)
    },
    getEnvConfig: function() {
      return !(T.indexOf("wxuniontraintest") > -1)
    },
    isNumberSearchOrder2Landing: function(e, t) {
      var r = e || {},
        n = r.refId,
        i = r.TrainNo,
        a = r.OrderSerId,
        o = r.OrderId || "0";
      if ("493457079" == n) {
        var s = {
          url: "/page/train/numbersearch/paySuccess/paySuccess" + this.toUrlArgs({
            trainNo: i,
            serialId: a,
            orderId: o
          })
        };
        return t ? wx.navigateTo(s) : wx.redirectTo(s), !0
      }
      return !1
    },
    checkSTOnSaleDate: function(e) {
      w.globalData.trainStuTime || (w.globalData.trainStuTime = {
        summerTime: ["06月01日", "11月30日"],
        winterTime: ["12月01日", "03月31日"],
        timeCollect: "12|1|2|3|6|7|8|9|10|11|"
      });
      var t = w.globalData.trainStuTime.timeCollect.split("|"),
        r = void 0,
        n = void 0;
      if ("number" == typeof e) try {
        r = new Date(e)
      } catch (e) {} else if ("string" == typeof e) try {
        r = new Date(e.replace(/-/g, "/"))
      } catch (e) {} else "[object Date]" == Object.prototype.toString.call(e) && (r = e);
      try {
        n = r.getMonth()
      } catch (e) {}
      return t.indexOf((n + 1).toString()) > -1
    },
    async: function() {
      function e(e) {
        a[e] = !0;
        for (var t = 0; i > t; t += 1)
          if (!a[t]) return;
        n(r)
      }
      var t = Array.prototype.slice.call(arguments),
        r = "function" == typeof t[0] ? {} : t.shift(),
        n = t.pop(),
        i = t.length,
        a = {};
      t.forEach((function(t, n) {
        var i = e.bind(null, n);
        setTimeout((function() {
          t(r, i, a)
        }), 0)
      }))
    },
    monitorPageErr: function() {
      this.getEnvConfig()
    },
    isTogetherIng: function(e) {
      var t = this,
        r = {
          startDateTime: e.fromDateTime,
          seat: e.seatName,
          trainNo: e.trainNo
        };
      this.apiPost("GetTogetherOrderInfo", this.getApiPara(r), (function(e, r) {
        var n = t.getBackData(e, r, !0);
        n && n.orderSerialId && t.refreshAllPass(n.orderSerialId)
      }), {
        showLoading: !1
      })
    },
    refreshAllPass: function(e) {
      var r = this,
        n = this.getStorage("train.selectPassengerList_WX_Friends"),
        i = d.getTrainUser(),
        a = i && i.username || "TC",
        o = this.getStorage("train.selectPassengerList_" + a),
        s = [].concat(t(o), t(n)),
        u = !0,
        l = !1,
        c = void 0;
      try {
        for (var g, f = s[Symbol.iterator](); !(u = (g = f.next()).done); u = !0) {
          var m = g.value;
          m.passengerName = m.name, m.passenger12306 = m.is12306, m.import12306Passenger = m.isImport12306Passenger, m.accountOwner = m.IsAccountOwner || 0, m.checkType = m.isChecked, m.passengerType = m.pType, m.lid = m.Lid, m.nickName && (m.nickName = m.nickName.replace(/(?:\uD83C[\uDC00-\uDFFF])|(?:\uD83D[\uDC00-\uDFFF])|[\u2600-\u27FF]/g, ""))
        }
      } catch (e) {
        l = !0, c = e
      } finally {
        try {
          !u && f.return && f.return()
        } finally {
          if (l) throw c
        }
      }
      var h = {
        serialId: e,
        passengerList: s
      };
      this.apiPost("UpdateTogetherPassengerInfo", this.getApiPara(h), (function(e, t) {
        r.getBackData(e, t, !0)
      }))
    },
    getApiUrl: function(e) {
      return T + e
    },
    subscribe: function(e, t, r, n) {
      var i = {
        oneMainTitle: "",
        oneSubTitle: "",
        longMainTitle: "",
        longSubTitle: "",
        longType: 0,
        oneType: 0,
        longIdArr: [],
        oneIdArr: []
      };
      1 == t ? (i.longType = 6, i.longIdArr = ["BOZLPTm3GGSBI1qeLLnhL4zaq6ABs0alst1ktEYB_co"]) : 2 == t ? (i.longType = 5, i.longIdArr = ["apFuY-t5Kll6vJsB135ldahDMfYS25YwTbDe8DCZdt8"]) : 3 == t ? (i.longType = 2, i.longIdArr = ["mwQRTP9ZHVBumULgTtQ5XjHQNpxAoW7nPXQC8mRheHo"], i.oneType = 2, i.oneIdArr = ["DH27P5wf8wHuG5tgN_ZTyyzEWUMGti6L7fjHvkSEffU"]) : 5 == t ? (i.oneType = 4, i.oneIdArr = ["MFyMT2HauFOCtmR1ZFjpmBL1erO3RYP4Yk00exqG5oY"], i.longType = 5, i.longIdArr = ["apFuY-t5Kll6vJsB135ldahDMfYS25YwTbDe8DCZdt8"]) : 6 == t ? i.oneType = 2 : (i.oneType = 1, i.oneIdArr = ["MFyMT2HauFOCtmR1ZFjpmBL1erO3RYP4Yk00exqG5oY", "bUkh2kTTteoK61VWLGWws04OdX0SKZAMrr9x7icF5d8"], i.longType = 4, i.longIdArr = ["mwQRTP9ZHVBumULgTtQ5XjHQNpxAoW7nPXQC8mRheHo", "Wz9_EaMAers3fu75TnofEtGqlYlLdZNeGXB1i8JyPaM"]), e.setConfig({
        flag: t,
        title: {
          long: i.longMainTitle,
          disposable: i.oneMainTitle
        },
        guideLayer: {
          showGuide: !0,
          type: {
            long: i.longType,
            disposable: i.oneType
          }
        },
        serviceNotice: {
          subTitle: {
            long: i.longSubTitle,
            disposable: i.oneSubTitle
          },
          subscription: {
            tmplIds: {
              long: i.longIdArr,
              disposable: i.oneIdArr
            },
            callType: "按钮"
          }
        },
        pointConfig: {
          source: r,
          status: n
        }
      })
    },
    getStuTime: function() {
      return w.globalData.trainStuTime = {
        summerTime: ["06月01日", "11月30日"],
        winterTime: ["12月01日", "03月31日"],
        timeCollect: "12|1|2|3|6|7|8|9|10|11|"
      }, this.apiGetPromise("GetStuBaseConfig", this.getApiPara({}), !1, {
        showLoading: !1
      }).then((function(e) {
        if (e && 200 === e.status && e.data) {
          var t = e.data || {},
            r = (new Date).getFullYear();
          t.winterTime && t.summerTime && (t.winterTime = t.winterTime.split("|"), t.summerTime = t.summerTime.split("|"), t.winterTime[0] = g.format(r + "-" + t.winterTime[0], "MM月dd日"), t.winterTime[1] = g.format(r + "-" + t.winterTime[1], "MM月dd日"), t.summerTime[0] = g.format(r + "-" + t.summerTime[0], "MM月dd日"), t.summerTime[1] = g.format(r + "-" + t.summerTime[1], "MM月dd日"), w.globalData.trainStuTime = t)
        }
        return e
      }))
    },
    compareVersion: function(e) {
      try {
        var t = wx.tcUtil.getSystemInfoSync();
        return wx.tcUtil.compareVersion(t.SDKVersion, e)
      } catch (e) {
        return -1
      }
    },
    compareDataEqual: function(e, t) {
      function r(e, t) {
        if (e === t) return !0;
        if (!n && e == t) return !0;
        if (e && t) {
          var i = Object.prototype.toString.call(e).slice(8, -1),
            a = Object.prototype.toString.call(t).slice(8, -1);
          if (n && i !== a) return !1;
          if ("Object" === i || "Array" === i) {
            if (i !== a) return !1;
            if ("Array" === i && e.length !== t.length) return !1;
            var o = [];
            for (var s in e) {
              if (!r(e[s], t[s])) return !1;
              o.push(s)
            }
            if ("Object" === i)
              for (var u in t)
                if (-1 === o.indexOf(u)) return !1;
            return !0
          }
          if ("Date" === i && "Date" === a) return e.getTime() === t.getTime()
        }
        return !1
      }
      var n = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      return r(e, t)
    },
    getSystemInfoSync: function() {
      try {
        return wx.getSystemInfoSync() || {}
      } catch (e) {
        return {}
      }
    },
    getH5PostData: function(e) {
      if (!e || !w.globalData || !w.globalData.trainH5) return "";
      var t = w.globalData.trainH5[e] || "";
      return delete w.globalData.trainH5[e], t
    },
    cleanH5PostData: function(e) {
      e && w.globalData && w.globalData.trainH5 && delete w.globalData.trainH5[e]
    },
    handleTempData: function(e) {
      var t = this,
        r = {
          handleType: e.type
        };
      1 === e.type && (r.soleKey = e.soleKey), 2 === e.type && (r.handleData = e.handleData), this.apiPost("HandleTmpData", this.getApiPara(r), (function(r, n) {
        var i = t.getBackData(r, n, !0),
          a = "";
        i && i.handleRes && (a = 1 === e.type ? i.handleData : i.soleKey), e.callFn(a)
      }))
    },
    postH5TempData: function(e) {
      if (e.userKey) {
        var t = {
          handleType: 2,
          handleSceneFlag: "cO9aF2iG2aO2",
          handleData: JSON.stringify({
            userKey: e.userKey,
            data: e.data || ""
          })
        };
        this.apiPost2("multiple/handleTmpDataV3", this.getApiPara(t), (function(e, t) {}), {
          isWxRequest: !0
        })
      }
    },
    slice: function(e, t, r) {
      var n = null == e ? 0 : e.length;
      if (!n) return [];
      0 > (t = null == t ? 0 : t) && (t = -t > n ? 0 : n + t), 0 > (r = (r = void 0 === r ? n : r) > n ? n : r) && (r += n), n = t > r ? 0 : r - t >>> 0, t >>>= 0;
      for (var i = -1, a = new Array(n); ++i < n;) a[i] = e[i + t];
      return a
    },
    chunk: function(e, t) {
      t = Math.max(t, 0);
      var r = null == e ? 0 : e.length;
      if (!r || 1 > t) return [];
      for (var n = 0, i = 0, a = new Array(Math.ceil(r / t)); r > n;) a[i++] = this.slice(e, n, n += t);
      return a
    },
    firstLowerCase: function(e) {
      return e.replace(/\b(\w)(\w*)/g, (function(e, t, r) {
        return t.toLowerCase() + r
      }))
    },
    isClass: function(e) {
      return Object.prototype.toString.call(e).slice(8, -1)
    },
    littleCamelCase: function(e) {
      var t = {};
      for (var r in e)
        if (e.hasOwnProperty(r)) {
          var n = e[r],
            i = this.firstLowerCase(r),
            a = this.isClass(n);
          if ("Array" === a) {
            var o = [],
              s = !0,
              u = !1,
              l = void 0;
            try {
              for (var c, g = n[Symbol.iterator](); !(s = (c = g.next()).done); s = !0) {
                var f = c.value;
                o.push(this.littleCamelCase(f))
              }
            } catch (e) {
              u = !0, l = e
            } finally {
              try {
                !s && g.return && g.return()
              } finally {
                if (u) throw l
              }
            }
            t[i] = o
          } else t[i] = "Object" === a ? this.littleCamelCase(n) : n
        } return t
    },
    goInsService: function(e, t) {
      var r = this;
      e.memberId = this.getStorage("tongcheng.memberid") || "", e.openId = this.getStorage("tongcheng.openid") || "";
      var n = this.getStorage("InsServiceLinker") || "";
      this.handleTempData({
        type: 2,
        handleData: JSON.stringify(e),
        callFn: function(e) {
          if (e) {
            var i = r.getStorage("tongcheng.unionid") || "",
              a = "https://www.tongchengbx.com/cshc" + (M.isProduct ? "" : "test") + "/wxmp/#/insDetail?soleKey=" + e + "&unionId=" + i + (n ? "" : "&isUsed=true");
            t && t(), wx.navigateTo({
              url: '/page/train/webapp/h5webview/h5webview?navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(a)
            })
          } else r.showToast("数据存储失败！")
        }
      })
    },
    getInsServiceIsBuy: function() {
      var e = this.getH5PostData("BuyH5TrainIns");
      return e && "object" == (void 0 === e ? "undefined" : a(e)) ? (this.setStorage("InsServiceLinker", e.linker), e.type) : e
    }
  };
M.monitorPageErr(), module.exports = M;