require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/typeof");

function t(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e
}

function n() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P.uniontrain,
    t = A[e];
  return t ? t() : void console.error("not found apiRoot by " + e)
}
var r, i, a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  o = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  s = require("./../new/script/enum"),
  u = require("../new/script/utils"),
  l = (i = u) && i.__esModule ? i : {
    default: i
  },
  g = require("../new/store/store"),
  c = require("../new/store/storage"),
  f = require("../../traincommon/script/miniAppTipsData"),
  d = require("../new/script/base"),
  m = new d.BaseTpl,
  h = "https://file.40017.cn/trainwechat/product/",
  p = "../../../",
  v = require(p + "util/api.js"),
  y = require(p + "util/calendar.js"),
  T = require(p + "util/util.js"),
  S = require(p + "util/common.js"),
  w = require("../../traincommon/script/common.js"),
  C = require("./user"),
  D = require("../../traincommon/script/sign.js"),
  b = v.trainRoots.online,
  P = {
    uniontrain: 1,
    frontstage: 2,
    travelservice: 3
  },
  A = (t(r = {}, P.uniontrain, (function() {
    return b
  })), t(r, P.frontstage, (function() {
    return E.isProduct ? "https://wx.17u.cn/frontstage/" : "https://wx.t.17u.cn/frontstage/"
  })), t(r, P.travelservice, (function() {
    return E.isProduct ? "https://wx.17u.cn/travelservice/" : "https://wx.t.17u.cn/travelservice/"
  })), r),
  I = getApp(),
  M = {
    isInRequest: !1,
    callFns: null
  },
  N = null,
  O = null,
  k = null,
  x = -1,
  L = require("../../traincommon/script/tools/wind"),
  U = require("../../traincommon/script/tools/method"),
  q = require("../../traincommon/script/tools/pages"),
  j = require("../../traincommon/script/tools/bpoint"),
  B = null,
  R = null,
  _ = {
    new: {
      seatNames: "硬座,硬卧,二等座,无座,一等座,一等卧,二等卧,动卧,高级动卧",
      seatNameTips: "硬座/硬卧/二等座/一等座/动卧/无座",
      mainTitle: "价格折上折，出行更优惠",
      subTitle: "价格折上折，出行更优惠",
      icon1: "https://file.40017.cn/trainwechat/product/miniapp/student-tips-icon.png",
      icon2: "https://file.40017.cn/trainwechat/product/miniapp/student-tips-txt.png",
      isNew: "1"
    }
  },
  E = {
    isProduct: -1 != b.indexOf("/uniontrain/"),
    fileRoot: h,
    imgRoot: h + "img/",
    showToast: L.showToast,
    hideToast: L.hideToast,
    showLoading: L.showLoading,
    hideLoading: L.hideLoading,
    showAlert: L.showAlert,
    showAlertMsg: L.showAlertMsg,
    showConfirm: L.showConfirm,
    showConfirmMsg: L.showConfirmMsg,
    jsonToQueryString: U.jsonToQueryString,
    queryStringToJson: U.queryStringToJson,
    getCurrPageUrl: q.getCurrPageUrl,
    findPageUrlAt: q.findPageUrlAt,
    findMuchPageUrlAt: q.findMuchPageUrlAt,
    getPrevPageUrl: q.getPrevPageUrl,
    getCurrentPageArgs: q.getCurrentPageArgs,
    getCurrentPageUrlWithArgs: q.getCurrentPageUrlWithArgs,
    refreshCurrentPage: q.refreshCurrentPage,
    collectPoint: j.collectPoint,
    pushEvent: j.pushEvent,
    PEVT: j.PEVT,
    switchHome: S.switchHome,
    requestPassengerCompleteAB: function(e) {
      return null !== B ? void(e && e(B)) : void m.apiGet(m.tApi.getUnionIdAbTest, {
        keyNames: "TrainCommonTravelerConfig",
        type: 1
      }).then((function(t) {
        var n = {
          passengerShow: !1,
          mobileShow: !1,
          content: ""
        };
        t && t.TrainCommonTravelerConfig && (n = {
          passengerShow: t.TrainCommonTravelerConfig.switch.passengerShow,
          mobileShow: t.TrainCommonTravelerConfig.switch.mobileShow,
          content: t.TrainCommonTravelerConfig.switch.data
        }, B = n), e && e(n)
      }))
    },
    getPassVerifPolicyConfig: function(e) {
      var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return !t && R ? void(e && e(R)) : void m.apiGet(m.tApi.getPassVerifPolicyConfig).then((function(t) {
        t && (R = t), e && e(t || {})
      }))
    },
    redirectToUrl: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = Object.keys(t).map((function(e) {
          return e + "=" + t[e]
        })).join("&");
      n && (n = "?" + n), wx.redirectTo({
        url: "" + e + n
      })
    },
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
      var n = this.getStorage("Train_logined");
      36e5 > (new Date).getTime() - (n && n.time || 0) && e.isWorkTime ? this.changeTimeOutStorage(e, t) : t && t(!1)
    },
    canBookDays: 74,
    oneDayTimes: 864e5,
    getCurrTime: function(e, t) {
      var n = this,
        r = N,
        i = function() {
          if (M.callFns || (M.callFns = []), e && M.callFns.push(e), !M.isInRequest) {
            M.isInRequest = !0;
            var t = function(e, t) {
              var n = M.callFns;
              for (var r in M.callFns = null, M.isInRequest = !1, n) n[r](e, t)
            };
            m.apiGet(m.tApi.getWorkTime).then((function(e) {
              var r = null;
              if (e && void 0 !== e.IsWorkTime && (r = {
                  data: {
                    iswork: e.IsWorkTime
                  },
                  iswork: e.IsWorkTime,
                  srvtime: T.format(n.getDateTime(e.srvtime || n.getServerDate()), "yyyy-MM-dd hh:mm:ss"),
                  beginWorkTime: e.beginWorkTime || "",
                  endWorkTime: e.endWorkTime || ""
                }), r && r.srvtime) {
                var i = n.getDateTime(r.srvtime);
                n.setCurrTime(i), n.setIsWorkTime(r.iswork), t(i, r)
              } else t(n.getServerDate())
            }))
          }
        };
      if (!t && r && r.sTime && r.cTime) {
        var a = Date.now() - r.cTime;
        0 > a || a > 6e5 ? i() : e && e(this.getDateTime(r.sTime + a))
      } else i()
    },
    isWorkTime: function(e) {
      var t = O;
      return t && t.time && t.time + 18e4 > Date.now() ? void(e && e(t.val)) : void this.getCurrTime((function(t, n) {
        var r = !0;
        n && (r = n.iswork), e && e(r, n)
      }), !0)
    },
    setCurrTime: function(e) {
      e = this.getDateTime(e), N = {
        sTime: e.getTime(),
        cTime: Date.now()
      }
    },
    setIsWorkTime: function(e) {
      O = {
        time: Date.now(),
        val: e
      }
    },
    getNewTime: function(e, t) {
      var n = new Date(e);
      return n.setDate(n.getDate() + t), n
    },
    getDateOnly: function(e) {
      return e = T.format(e, "yyyy/MM/dd"), new Date(Date.parse(e))
    },
    getDateTime: function(e) {
      var t = void 0 === e ? "undefined" : o(e);
      return "string" == t ? T.parseDate(e) : "number" == t ? new Date(e) : e
    },
    dateMinus: function(e, t) {
      var n = e.getTime() - t.getTime();
      return {
        day: Math.floor(n / 24 / 3600 / 1e3),
        hour: Math.floor(n / 3600 / 1e3 % 24),
        minute: Math.floor(n / 1e3 / 60 % 60),
        second: Math.floor(n / 1e3 % 60)
      }
    },
    toDate: function(e) {
      return new Date((e || "").replace(/-/g, "/"))
    },
    getDateAssistStr: function(e, t) {
      e = this.getDateOnly(e), t = this.getDateOnly(t);
      var n = this.dateMinus(t, e);
      return 0 == n.day ? "今天" : 1 == n.day ? "明天" : 2 == n.day ? "后天" : T.format(t, "ww")
    },
    showCalendar: function(e, t, n, r) {
      var i = this;
      this.getCurrTime((function(a) {
        var o = i.getNewTime(a, null == r ? i.canBookDays : r),
          s = T.format(a, "yyyy-MM-dd");
        t = i.getDateTime(t), y.show({
          startDate: s,
          endDate: o,
          selectDate: T.format(t, "yyyy-MM-dd"),
          basePageUrl: e,
          soursePath: "train",
          callback: function(e) {
            var t = new Date(e.times);
            n && n(t, e)
          }
        })
      }))
    },
    setData: function(e, t) {
      var n = e.data,
        r = {},
        i = function(e, t) {
          var i = n[e],
            a = function(e) {
              return e && "object" == (void 0 === e ? "undefined" : o(e)) && !Array.isArray(e)
            };
          if (a(t) && a(i)) {
            for (var s in t) i[s] = t[s];
            t = i
          }
          r[e] = t
        };
      for (var a in t) i(a, t[a]);
      e.setData(r)
    },
    getApiData: function(e, t, n) {
      return e && t && 200 == t.statusCode && t.data ? t.data : (n || this.showErrMsg(), null)
    },
    getBackData: function(e, t, n) {
      var r = this.getApiData(e, t, n);
      return r && 200 == r.status && r.data ? r.data : (n || this.showErrMsg(), null)
    },
    apiSites: P,
    requestRaw: function(e, t) {
      t = Object.assign({
        isPromise: e.isPromise || !1,
        site: P.frontstage
      }, t);
      var r = e.url.indexOf("://") > 0 || 0 == e.url.indexOf("//") ? "" : n(t.site);
      return e.url = r + e.url, e.data || (e.data = {}), e.data = w.signParam(e.data), "POST" !== (e.method || "").toUpperCase() || e.header || (e.header = {
        "Content-Type": "application/x-www-form-urlencoded"
      }), t.isPromise ? T.$https(e) : T.requestData(e)
    },
    request2: function(e) {
      var t = e.apiName,
        r = e.para,
        i = e.callback,
        a = e.opts,
        o = e.method;
      a = Object.assign({
        showLoading: !1,
        site: P.frontstage
      }, a), (r = r || {}).para || (r = w.signParam(r));
      var s = t.indexOf("://") > 0 || 0 == t.indexOf("//") ? "" : n(a.site);
      return this.request(s + t, o, r, i, a)
    },
    apiGet2: function(e, t, n, r) {
      return this.request2({
        apiName: e,
        para: t,
        callback: n,
        opts: r,
        method: "GET"
      })
    },
    apiPost2: function(e, t, n, r) {
      return this.request2({
        apiName: e,
        para: t,
        callback: n,
        opts: r,
        method: "POST"
      })
    },
    apiGet: function(e, t, n, r) {
      return this.request(e, "GET", t, n, r)
    },
    apiPost: function(e, t, n, r) {
      return this.request(e, "POST", t, n, r)
    },
    apiGetPromise: function(e, t) {
      var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        r = arguments[3],
        i = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
      return this.request(e, "GET", t, n, r, i)
    },
    apiPostPromise: function(e, t) {
      var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        r = arguments[3],
        i = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
      return this.request(e, "POST", t, n, r, i)
    },
    getApiPara: function(e, t, n, r) {
      return e = w.setNewDefaultParam(e), e = JSON.parse(e), r ? e.memberId = r : e.inviteMemberId ? e.memberId = e.inviteMemberId : e.memberId = this.getStorage("tongcheng.memberid") || "", t ? e : (e = JSON.stringify(e), n ? {
        para: e,
        sign: D(e)
      } : {
        para: e
      })
    },
    getApiPara1: function(e, t, n) {
      return n ? w.signParam(e) : (e = w.setNewDefaultParam(e), t ? JSON.parse(e) : {
        para: e
      })
    },
    request: function(e, t, n, r, i, a) {
      var o = this;
      "function" == typeof n && (r = n, n = null);
      var s = "header,dataType,responseType".split(","),
        u = e.indexOf("://") > 0 || 0 == e.indexOf("//") ? "" : b,
        l = function(e, t) {
          0 != i.showLoading && o.hideLoading(), r && r(e, t)
        },
        g = {
          url: u + e,
          method: t,
          data: n,
          success: function(e) {
            l(!0, e)
          },
          fail: function(e) {
            l(!1, e)
          }
        };
      if (t && "POST" == t.toUpperCase() && (g.header = {
          "Content-Type": "application/x-www-form-urlencoded"
        }), i && i.timeout && i.timeout > 0 && (g.timeout = i.timeout), i)
        for (var c in s) {
          var f = s[c];
          i[f] && (g[f] = i[f])
        } else i = {};
      0 != i.showLoading && this.showLoading();
      return a ? T.$https(g) : i.isPromise ? new Promise((function(e) {
        g.success = null, g.fail = null, g.complete = function(t) {
          0 != i.showLoading && o.hideLoading(), e((t || {}).data)
        }, i.isWxRequest ? wx.request(g) : T.requestData(g)
      })) : i.isWxRequest ? wx.request(g) : T.requestData(g)
    },
    jumpH5Page: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments[2],
        r = [];
      (t = t || {
        hideShare: !1,
        needwrap: !1
      }).hideShare && r.push("hideShare=1"), t.needwrap && r.push("needwrap=1"), 1 == n ? wx.redirectTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(e) + (r.length ? "&" + r.join("&") : "")
      }) : wx.navigateTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(e) + (r.length ? "&" + r.join("&") : "")
      })
    },
    shortObj: function(e, t, n) {
      return t && "string" == typeof t ? t.split(".").reduce((function(e, t) {
        return e && e[t]
      }), e) || n : e
    },
    pushListenEvent: function(e) {
      try {
        this.pushEvent("操作异常", encodeURIComponent(JSON.stringify(e)), "page_prompt", "小程序公共监控上报")
      } catch (e) {}
    },
    pageEvent: function(e, t, n, r, i, a) {
      S.page(e || this.getCurrPageUrl(), "2016", this.getPrevPageUrl(), t, n, r, i, a)
    },
    clearPlaintextMemberId: function() {
      var e = this.getStorage("tongcheng.memberid");
      e && /^\d+$/.test(e) && this.removeStorage("tongcheng.memberid")
    },
    getUserInfo: function(e) {
      var t = this;
      this.clearPlaintextMemberId(), C.getMemberid((function(n, r, i) {
        w.userInfo.memberId = n, w.userInfo.openId = r, w.userInfo.unionId = i, e && e({
          memberId: n,
          memberId1: t.getStorage("tongcheng.memberid1"),
          openId: r,
          unionId: i
        })
      }))
    },
    getByteLength: function(e) {
      for (var t = 0, n = 0; n < e.length; n++) e.charCodeAt(n) > 255 ? t += 2 : t++;
      return t
    },
    getStorage: c.storage.get,
    setStorage: c.storage.set,
    removeStorage: c.storage.remove,
    getShareArgs: function(e, t, n, r) {
      return {
        title: e || "同程旅行火车票预订",
        imageUrl: t,
        path: n || "/page/home/index/index",
        success: function(e) {
          r && r(!0, e)
        },
        error: function(e) {
          r && r(!1, e)
        }
      }
    },
    getOnlyShareKey: function(e, t) {
      var n = wx.tcUtil.getUser();
      return encodeURIComponent(e + "_" + t + "_" + encodeURIComponent((n || {}).aesUnionId) + "_" + this.getServerDate().getTime())
    },
    getSharePath: function(e) {
      var t = d.tEnum.OnlyShareFrom,
        n = (I.globalData.train || {})._listOptions;
      return n ? (n.onlyShareFrom = t.SGD_SHARE, n.onlyShareKey = this.getOnlyShareKey(e, t.SGD_SHARE), "page/mergeTrain/preload/list/list" + this.toUrlArgs(n)) : ""
    },
    toUrlArgs: function(e) {
      var t = "";
      for (var n in e) t += "&" + n + "=" + e[n];
      return t ? "?" + t.substring(1) : t
    },
    getSessionId: function() {
      return k || (k = this.getStorage("tongcheng.unionid") + "_" + Date.now()), k
    },
    trimall: function(e) {
      return e.replace(/\s/g, "")
    },
    formatDate: function(e, t) {
      return T.format(e, t)
    },
    stringToBool: function(e) {
      try {
        var t = {};
        for (var n in e) t[n] = !/^(false|undefined|NaN)$/g.test(e[n]) && e[n];
        return t
      } catch (t) {
        return e
      }
    },
    isLimitSeat: function(e) {
      return ["商务座", "特等座", "一等座", "优选一等"].indexOf(e = e || "") > -1 || e.indexOf("软座") > -1 || e.indexOf("软卧") > -1 || e.indexOf("动卧") > -1 || e.indexOf("一人软包") > -1
    },
    getNeedCheckPass: function(e) {
      for (var t = [], n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.cardType,
          a = r.name,
          o = r.cardNo;
        o && o.indexOf("*") > -1 || t.push({
          certType: i,
          name: a,
          certNo: o
        })
      }
      return t
    },
    backWebview: function(e, t) {
      var n = getCurrentPages(),
        r = -1;
      for (var i in n) {
        if (decodeURIComponent(this.shortObj(n[i], "options.src", "")).indexOf(e) > -1) {
          r = i;
          break
        }
      }
      r > -1 ? wx.navigateBack({
        delta: n.length - r - 1
      }) : t && t()
    },
    backList: function(e, t) {
      var n = this.findPageUrlAt("/mergeTrain/preload/list/list");
      if ((n = Number(n)) > -1) {
        var r = getCurrentPages();
        e && e(r[n]), setTimeout((function() {
          wx.navigateBack({
            delta: r.length - n - 1
          })
        }), 10)
      } else t ? t() : this.showAlert("找不到车次列表页")
    },
    gotoList: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        n = T.parseDate(t.date).getTime(),
        r = (new Date).getTime(),
        i = n > r ? n : r + 864e5;
      t.date = T.format(new Date(i), "yyyy-MM-dd"), E.apiGet2("multiple/getStationInfoByName", E.getApiPara({
        startStationName: t.fromcity,
        endStationName: t.tocity
      }), (function(n, r) {
        var i = E.getBackData(n, r, !0) || {},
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
            url: "/page/mergeTrain/preload/list/list?" + e
          })
        }))
      }))
    },
    getPureSubmitParams: function(e, t) {
      var n = {
        memberId: this.getStorage("tongcheng.memberid") || "",
        openId: this.getStorage("tongcheng.openid") || "",
        OpenId: this.getStorage("tongcheng.openid") || "",
        outUserNo: this.getStorage("tongcheng.openid") || "",
        UnionId: this.getStorage("tongcheng.unionid") || "",
        OrderPlatId: 501,
        QdId: "-99999",
        MiniAppsFlag: 1,
        ChannelKey: "47595184",
        MemberAccNo: "",
        AppVision: "V002",
        MothedName: "bookorderfortouch",
        MothedVersion: "V1.0.1"
      };
      if (e) {
        var r = {};
        r.name = e.ContactName, r.phone = e.NewContactPhone, r.mail = "", n.contactInfo = r
      } else if (!e && t) n = a({}, n, t);
      else {
        var i = I.globalData.train.train308OrderInfo || {},
          o = i.trainData;
        n.contactInfo = i.contactInfo, n.passengers = i.passengers, n.trainInfo = i.trainInfo, n.trainInfo.price = o.price, n.trainNo = o.trainNo, n.orderType = 0, n.tQueryKey = o.tQueryKey, n.fromCityPy = o.fromCityPy, n.toCityPy = o.toCityPy, n.JourneyType = o.JourneyType, n.StartStationState = o.StartStationState, n.EndStationState = o.EndStationState
      }
      return n
    },
    getTrainData: function(e, t) {
      var n = this,
        r = {
          tQueryKey: e.TQueryKey,
          trainNo: e.TrainNo,
          fromCity: e.FromCn,
          toCity: e.ToCn,
          seatType: e.lisPassengers[0].SeatClassCn,
          depStation: e.FromCn,
          dateTime: e.FromDateTime
        };
      this.apiGet("trainbook.html", {
        para: w.setNewDefaultParam(r)
      }, (function(e, r) {
        var i = n.getBackData(e, r, !0);
        i ? t && t(i) : n.showAlert("未获取到车次相关数据，请重试")
      }))
    },
    setInnerRefid: function(e) {
      getApp().globalData.innerRefid = e
    },
    miniAppTipsData: f.miniAppTrainTipsData,
    getMiniAppTipsData: function(e) {
      var t = this;
      this.getBffConfig(), this.getPassNumLimitCfg(), -1 == x ? (x = 0, m.apiPost(m.tApi.getConfiguration, {
        key: "WechatAppletTipsData"
      }).then((function(n) {
        n && n.iTrainConfig && n.iTrainConfig.WechatAppletTipsData ? (t.miniAppTipsData = n.iTrainConfig.WechatAppletTipsData, x = 1, "function" == typeof e && e(t.miniAppTipsData)) : x = -1
      }))) : 1 == x && "function" == typeof e && e(this.miniAppTipsData)
    },
    getBffConfig: function() {
      var e = this,
        t = ["TraditionalChineseData", "RarelyUsedChineseData"];
      return this._getBffConfigPromise || (this._getBffConfigPromise = new Promise((function(n) {
        m.apiPost(m.tApi.getBffData, {
          keys: t
        }).then((function(t) {
          var r = (t || {}).bffConfig;
          r ? (I.globalData.train || (I.globalData.train = {}), I.globalData.train.bffConfig = r) : e._getBffConfigPromise = null, n(r)
        }))
      }))), this._getBffConfigPromise
    },
    getPassNumLimitCfg: function() {
      var e = this;
      return this._getPassNumLimitCfgPromise || (this._getPassNumLimitCfgPromise = new Promise((function(t) {
        var n = "kpMoreConfig";
        if (g.trainStore.getStore(n)) t(e.getPassNumLimitCfgSync());
        else {
          var r = "GuideMultiPersonPurchaseConfig";
          m.apiPost(m.tApi.getConfiguration, {
            keys: [r]
          }).then((function(i) {
            var a = wx.tcUtil.get(i, "iTrainConfig." + r);
            if (a) {
              var o = {
                open: !0,
                num: a.newPopNum,
                maxNum: a.newCheckedLimitNum
              };
              g.trainStore.setStore(n, o)
            } else e._getPassNumLimitCfgPromise = null;
            t(e.getPassNumLimitCfgSync())
          }))
        }
      }))), this._getPassNumLimitCfgPromise
    },
    getPassNumLimitCfgSync: function() {
      var e = g.trainStore.getStore("kpMoreConfig");
      return Object.assign({
        open: !0,
        num: 19,
        maxNum: 9,
        addUpperLimit: 30
      }, e || {})
    },
    isPassHasNoSeat: function(e) {
      for (var t = e.lisPassengers, n = [], r = 0; r < t.length; r++) n.push(t[r].SeatClassCn);
      return n.indexOf("无座") > -1
    },
    getEnvConfig: function() {
      return !(b.indexOf("wxuniontraintest") > -1)
    },
    isNumberSearchOrder2Landing: function(e, t) {
      var n = e || {},
        r = n.refId,
        i = n.TrainNo,
        a = n.OrderSerId,
        o = n.OrderId || "0";
      if ("493457079" == r) {
        var s = {
          url: "/page/mergeTrain/numbersearch/paySuccess/paySuccess" + this.toUrlArgs({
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
      var t = I.globalData.trainStuTime.studentSaleIntervals;
      return !t || !t.length || t.findIndex((function(t) {
        return !(!wx.tcDate(e).isSame(wx.tcDate(t.startDate)) && !wx.tcDate(e).isSame(wx.tcDate(t.endDate))) || !(!wx.tcDate(e).isAfter(wx.tcDate(t.startDate), "date") || !wx.tcDate(e).isBefore(wx.tcDate(t.endDate), "date"))
      })) > -1
    },
    checkSTOnSaleMonth: function(e) {
      I.globalData.trainStuTime || (I.globalData.trainStuTime = {
        summerTime: ["01月01日", "06月30日"],
        winterTime: ["07月01日", "12月31日"],
        timeCollect: "12|1|2|3|4|5|6|7|8|9|10|11|"
      });
      var t = I.globalData.trainStuTime.timeCollect.split("|"),
        n = void 0,
        r = void 0;
      if ("number" == typeof e) try {
        n = new Date(e)
      } catch (e) {} else if ("string" == typeof e) try {
        n = new Date(e.replace(/-/g, "/"))
      } catch (e) {} else "[object Date]" == Object.prototype.toString.call(e) && (n = e);
      try {
        r = n.getMonth()
      } catch (e) {}
      return t.indexOf((r + 1).toString()) > -1
    },
    async: function() {
      function e(e) {
        a[e] = !0;
        for (var t = 0; i > t; t += 1)
          if (!a[t]) return;
        r(n)
      }
      var t = Array.prototype.slice.call(arguments),
        n = "function" == typeof t[0] ? {} : t.shift(),
        r = t.pop(),
        i = t.length,
        a = {};
      t.forEach((function(t, r) {
        var i = e.bind(null, r);
        setTimeout((function() {
          t(n, i, a)
        }), 0)
      }))
    },
    monitorPageErr: function() {
      this.getEnvConfig()
    },
    isTogetherIng: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        r = !!e.togetherToken,
        i = 1 == t.passSource && 1 == t.addType && t.Lid,
        a = "DEL" == n;
      r && i && a && m.apiPost(m.tApi.unselectPassengerShare, {
        token: e.togetherToken,
        id: t.Lid
      })
    },
    getApiUrl: function(e) {
      return b + e
    },
    subscribe: function(e, t, n, r, i) {
      var a = {
        oneMainTitle: "",
        oneSubTitle: "",
        longMainTitle: "",
        longSubTitle: "",
        longType: 0,
        oneType: 0,
        longIdArr: [],
        oneIdArr: []
      };
      1 == t ? (a.longType = 6, a.longIdArr = ["BOZLPTm3GGSBI1qeLLnhL4zaq6ABs0alst1ktEYB_co"], a.oneIdArr = ["DBgQt-d7k751k9lchc3ewmzJinyvdT8yCUVdtlu8fYk"]) : 2 == t ? (a.longType = 5, a.longIdArr = ["apFuY-t5Kll6vJsB135ldahDMfYS25YwTbDe8DCZdt8"]) : 3 == t ? (a.longType = 2, a.longIdArr = ["mwQRTP9ZHVBumULgTtQ5XjHQNpxAoW7nPXQC8mRheHo"], a.oneType = 2, a.oneIdArr = ["DH27P5wf8wHuG5tgN_ZTyyzEWUMGti6L7fjHvkSEffU", "w63IzLCDwLiqnwyhPgZy5OHM0tADObBOH_WidWvULZk"]) : 5 == t ? (a.oneType = 4, a.oneIdArr = ["MFyMT2HauFOCtmR1ZFjpmBL1erO3RYP4Yk00exqG5oY"], a.longType = 5, a.longIdArr = ["apFuY-t5Kll6vJsB135ldahDMfYS25YwTbDe8DCZdt8"]) : (a.oneType = 1, a.oneIdArr = ["MFyMT2HauFOCtmR1ZFjpmBL1erO3RYP4Yk00exqG5oY", "bUkh2kTTteoK61VWLGWws04OdX0SKZAMrr9x7icF5d8"], a.longType = 4, a.longIdArr = ["mwQRTP9ZHVBumULgTtQ5XjHQNpxAoW7nPXQC8mRheHo", "Wz9_EaMAers3fu75TnofEtGqlYlLdZNeGXB1i8JyPaM"]), e.setConfig({
        flag: t,
        title: {
          long: a.longMainTitle,
          disposable: a.oneMainTitle
        },
        guideLayer: {
          showGuide: !0,
          type: {
            long: a.longType,
            disposable: a.oneType
          }
        },
        serviceNotice: {
          subTitle: {
            long: a.longSubTitle,
            disposable: a.oneSubTitle
          },
          subscription: {
            tmplIds: {
              long: a.longIdArr,
              disposable: a.oneIdArr
            },
            callType: "按钮"
          }
        },
        pointConfig: {
          source: n,
          status: r
        }
      })
    },
    getStuTime: function() {
      return I.globalData.trainStuTime = {
        summerTime: ["01月01日", "06月30日"],
        winterTime: ["07月01日", "12月31日"],
        timeCollect: "12|1|2|3|4|5|6|7|8|9|10|11|"
      }, m.apiGet(m.tApi.getStuBaseConfig, {}).then((function(e) {
        var t = (e || {}).studentSaleIntervals;
        if (t && Array.isArray(t)) {
          var n = e;
          return n.winterTime && n.summerTime && 2 == t.length && (n.winterTime = [T.format(t[1].startDate, "MM月dd日"), T.format(t[1].endDate, "MM月dd日")], n.summerTime = [T.format(t[0].startDate, "MM月dd日"), T.format(t[0].endDate, "MM月dd日")], I.globalData.trainStuTime = n), {
            data: n,
            status: 200
          }
        }
        return e
      }))
    },
    loadStuSellCfg: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      if (this._stuSellCfg) return Promise.resolve(this.getStuCfg(t));
      if (!this._loadStuSellCfgPromise) {
        var n = "stuSellCfg";
        this._loadStuSellCfgPromise = new Promise((function(r) {
          m.apiPost(m.tApi.getConfiguration, {
            key: n
          }).then((function(i) {
            var a = ((i || {}).iTrainConfig || {})[n];
            a && "object" === (void 0 === a ? "undefined" : o(a)) ? e._stuSellCfg = a : e._loadStuSellCfgPromise = null, r(e.getStuCfg(t))
          }))
        }))
      }
      return this._loadStuSellCfgPromise
    },
    isGoNewStuCfg: function() {
      return !0
    },
    getStuCfg: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
        t = this._stuSellCfg || {},
        n = this.isGoNewStuCfg(e) ? "new" : "";
      t[n] || (t = _);
      var r = Object.assign({}, t[n] || {});
      return null == r.isNew && (r.isNew = ""), r.seatNameArr = (r.seatNames || "").split(","), r.getSeatCodes = function() {
        return E.getSeatCodeByName(r.seatNameArr)
      }, r.isMatchSeat = function(e) {
        return (Array.isArray(e) ? e : [e]).every((function(e) {
          return r.seatNameArr.includes(e)
        }))
      }, r.isMatchSeatCode = function(e) {
        var t = r.getSeatCodes();
        return (Array.isArray(e) ? e : [e]).every((function(e) {
          return t.includes(e)
        }))
      }, r
    },
    isMatchStuSeat: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return this.getStuCfg(t).isMatchSeat(e)
    },
    isMatchStuSeatCode: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return this.getStuCfg(t).isMatchSeatCode(e)
    },
    getSeatCodeByName: function(e) {
      var t = s.seatClassEnum,
        n = function(e) {
          for (var n in t)
            if (e == t[n]) return n;
          return ""
        };
      return Array.isArray(e) ? e.map(n) : n(e)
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
      function n(e, t) {
        if (e === t) return !0;
        if (!r && e == t) return !0;
        if (e && t) {
          var i = Object.prototype.toString.call(e).slice(8, -1),
            a = Object.prototype.toString.call(t).slice(8, -1);
          if (r && i !== a) return !1;
          if ("Object" === i || "Array" === i) {
            if (i !== a) return !1;
            if ("Array" === i && e.length !== t.length) return !1;
            var o = [];
            for (var s in e) {
              if (!n(e[s], t[s])) return !1;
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
      var r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      return n(e, t)
    },
    getSystemInfoSync: function() {
      try {
        return wx.getSystemInfoSync() || {}
      } catch (e) {
        return {}
      }
    },
    getH5PostData: function(e) {
      if (!e || !I.globalData || !I.globalData.trainH5) return "";
      var t = I.globalData.trainH5[e] || "";
      return delete I.globalData.trainH5[e], t
    },
    cleanH5PostData: function(e) {
      e && I.globalData && I.globalData.trainH5 && delete I.globalData.trainH5[e]
    },
    handleTempData: function(e) {
      var t = {
        handleType: e.type
      };
      1 === e.type && (t.soleKey = e.soleKey), 2 === e.type && (t.handleData = e.handleData), m.apiPost(m.tApi.handleTmpData, t).then((function(t) {
        var n = "";
        t && t.handleRes && (n = 1 === e.type ? t.handleData : encodeURIComponent(t.soleKey)), e.callFn(n)
      }))
    },
    slice: function(e, t, n) {
      var r = null == e ? 0 : e.length;
      if (!r) return [];
      0 > (t = null == t ? 0 : t) && (t = -t > r ? 0 : r + t), 0 > (n = (n = void 0 === n ? r : n) > r ? r : n) && (n += r), r = t > n ? 0 : n - t >>> 0, t >>>= 0;
      for (var i = -1, a = new Array(r); ++i < r;) a[i] = e[i + t];
      return a
    },
    chunk: function(e, t) {
      t = Math.max(t, 0);
      var n = null == e ? 0 : e.length;
      if (!n || 1 > t) return [];
      for (var r = 0, i = 0, a = new Array(Math.ceil(n / t)); n > r;) a[i++] = this.slice(e, r, r += t);
      return a
    },
    firstLowerCase: function(e) {
      return e.replace(/\b(\w)(\w*)/g, (function(e, t, n) {
        return t.toLowerCase() + n
      }))
    },
    isClass: function(e) {
      return Object.prototype.toString.call(e).slice(8, -1)
    },
    littleCamelCase: function(e) {
      var t = {};
      for (var n in e)
        if (e.hasOwnProperty(n)) {
          var r = e[n],
            i = this.firstLowerCase(n),
            a = this.isClass(r);
          if ("Array" === a) {
            var o = [],
              s = !0,
              u = !1,
              l = void 0;
            try {
              for (var g, c = r[Symbol.iterator](); !(s = (g = c.next()).done); s = !0) {
                var f = g.value;
                o.push(this.littleCamelCase(f))
              }
            } catch (e) {
              u = !0, l = e
            } finally {
              try {
                !s && c.return && c.return()
              } finally {
                if (u) throw l
              }
            }
            t[i] = o
          } else t[i] = "Object" === a ? this.littleCamelCase(r) : r
        } return t
    },
    postH5TempData: function(e) {
      if (!e.userKey) return Promise.resolve();
      var t = {
        orderSerialId: this.getStorage("tongcheng.unionid"),
        pre: "h5TempData",
        handleType: 2,
        handleData: JSON.stringify({
          userKey: e.userKey,
          data: e.data || ""
        })
      };
      return m.apiPost(m.tApi.handleTmpDataV2, t)
    },
    goInsService: function(e, t, n) {
      var r = this;
      e.memberId = this.getStorage("tongcheng.memberid") || "", e.openId = this.getStorage("tongcheng.openid") || "";
      var i = this.getStorage("InsServiceLinker_v2") || "",
        a = e.skin || "Z",
        o = e.navType || "0",
        s = {
          frontColor: "#ffffff",
          backgroundColor: "#06C584"
        };
      e.custom && Object.assign(s, e.custom), this.handleTempData({
        type: 2,
        handleData: JSON.stringify(e),
        callFn: function(e) {
          if (e) {
            var u = r.getStorage("tongcheng.unionid") || "",
              c = g.trainStore.getStore("tTraceId") || l.default.uuid(),
              f = "https://www.tongchengbx.com/cshc/wxmp/#/feInsDetail?soleKey=" + e + "&newApp=1&sectoken=" + I.globalData.TCsectoken + "&unionId=" + u + (i ? "" : "&isUsed=true") + "&skin=" + a + "&navType=" + o + "&traceId=" + c;
            t && t(), wx.navigateTo({
              url: '/page/mergeTrain/webapp/h5webview/h5webview?navBg={"frontColor":"' + s.frontColor + '", "backgroundColor":"' + s.backgroundColor + '"}&src=' + encodeURIComponent(f)
            })
          } else n && n(), r.showToast("数据存储失败！")
        }
      })
    },
    getInsServiceIsBuy: function() {
      var e = this.getH5PostData("H5TrainInsAgreement"),
        t = this.getH5PostData("BuyH5TrainIns");
      return !t && e && "notChecked" == e ? e : t && "object" == (void 0 === t ? "undefined" : o(t)) ? (this.setStorage("InsServiceLinker_v2", t.linker), t.type) : t
    },
    calCrossDay: function(e, t) {
      var n = e.split(" ")[0].replace(/-/g, "/"),
        r = t.split(" ")[0].replace(/-/g, "/");
      return (new Date(r).getTime() - new Date(n).getTime()) / 864e5
    },
    getPassMobileNoVerifyAb: function() {
      var e = "passengerMobileNoVerify",
        t = (I.globalData.train || {})[e];
      return null == t && ((I.globalData.train || {})[e] = !1, m.apiGet(m.tApi.getUnionIdAbTest, {
        keyNames: e
      }).then((function(t) {
        (I.globalData.train || {})[e] = !!(t || {})[e]
      }))), !!t
    },
    getPassMobStatus: function(e) {
      var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1";
      return null == t && (t = !0), void 0 === n && (n = "1"), t && E.getPassMobileNoVerifyAb() && n ? 1 : e
    },
    getAgeNumber: function(e, t) {
      try {
        var n = this.getDateTime(this.formatDate(this.getDateTime(e), "yyyy-MM-dd")),
          r = this.getDateTime(this.formatDate(this.getDateTime(t), "yyyy-MM-dd")),
          i = new Date(r.getFullYear(), n.getMonth(), n.getDate()),
          a = r.getFullYear() - n.getFullYear();
        return n.getTime() > r.getTime() ? -1 : i.getTime() <= r.getTime() ? a : --a
      } catch (e) {
        return -1
      }
    },
    getServerDate: function() {
      return m.$getServerDate()
    },
    parseMoney: function(e) {
      return "number" == typeof e && (e = Number(e.toFixed(2))), e
    },
    trainXrule: function(e) {
      return new Promise((function(t) {
        m.apiPost(m.tApi.trainXrule, {
          pageId: e.pageId,
          depStationCode: e.depStation || e.depStationCode,
          arriveStationCode: e.arrStation || e.arrStationCode,
          departureDate: e.date || e.depDate
        }).then((function(e) {
          t(e && e.minTicketPrice ? e : null)
        }))
      }))
    },
    getTrainXCommonParam: function() {
      return {
        show: !1,
        bannerShow: !1,
        bannerPopCanShow: !1,
        bannerPopShow: !1,
        channel: 852,
        projectSource: 2,
        subProjectSource: 2,
        pageSource: "",
        minTicketPrice: 0,
        odPair: {
          departureCityCode: "",
          arrivalCityCode: "",
          departureStationCode: "",
          arrivalStationCode: "",
          departureDate: "",
          departureAirportCode: "",
          arrivalAirportCode: "",
          departureCityName: "",
          arrivalCityName: "",
          departureStationName: "",
          arrivalStationName: ""
        },
        traceInfo: {
          projectId: "18",
          rootPageName: "",
          rootPageCode: ""
        }
      }
    },
    mileageAddRecordCheck: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = "marketing_miles_add_record";
      try {
        var r = this.getStorage(n) || {},
          i = T.format(this.getServerDate(), "yyyyMMdd");
        return r[e] == i || (t && (r[e] = i, this.setStorage(n, r)), !1)
      } catch (e) {
        return this.removeStorage(n), !1
      }
    },
    setGlobalTrainData: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (e) {
        var n = I.globalData.train || {};
        if (null == t) return void delete n[e];
        n[e] = t, I.globalData.train || (I.globalData.train = n)
      }
    },
    getGlobalTrainData: function(e) {
      return e && I.globalData.train ? I.globalData.train[e] : null
    },
    grabRateTxt: function(e) {
      var t = this.getGlobalTrainData("grabPreRateConfig") || [];
      if (t.length) {
        t.sort((function(e, t) {
          return e.rate - t.rate
        }));
        var n = t.find((function(t) {
          return e <= t.rate
        }));
        if (n) return n.level
      }
      return 60.9 >= e ? "较高" : "高"
    },
    holdFastTap: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
        n = void 0,
        r = function() {
          if (!n) {
            n = setTimeout((function() {
              n = null
            }), t);
            for (var r = arguments.length, i = Array(r), a = 0; r > a; a++) i[a] = arguments[a];
            e && e.apply(this, i)
          }
        };
      return r
    }
  };
E.monitorPageErr(), module.exports = E;