function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t) {
  return t.length > 1 ? t.find((function(t) {
    return 1 == t.ccid
  })) : t[0]
}
var a = t(require("../../../../../../util/regenerator-runtime")),
  i = t(require("../../../../fcommon/scripts/utils")),
  r = t(require("../../../../fcommon/scripts/commonscript")),
  n = t(require("../../../../fcommon/scripts/state")),
  o = require("../../../../fcommon/scripts/privacyAuth");
t(require("../../book1Common"));
module.exports = {
  goBook15: function(t) {
    var e = this;
    (t = t || {}).currentTarget = t.currentTarget || {}, (0, o.showPrivacyAuthorization)().then((function(a) {
      a && a.next ? e.goBook15Action(t) : e.privacyAuthorizationRefresh(a)
    }));
    var a = t.currentTarget.dataset || {},
      i = a.from,
      r = a.item;
    "recommend" === i && this.b1TrackEntry("7", {
      list: this.data.recModel.recentDirectFlight || [],
      item: r,
      ac: 3,
      mid: 28
    })
  },
  clickUpgrade: function(t) {
    t.currentTarget.dataset.upgrade = !0, this.goBook15(t)
  },
  goBook15Action: function(t) {
    var i = this;
    return function(t) {
      return function() {
        var e = t.apply(this, arguments);
        return new Promise((function(t, a) {
          return function i(r, n) {
            try {
              var o = e[r](n),
                c = o.value
            } catch (t) {
              return void a(t)
            }
            return o.done ? void t(c) : Promise.resolve(c).then((function(t) {
              i("next", t)
            }), (function(t) {
              i("throw", t)
            }))
          }("next")
        }))
      }
    }(a.default.mark((function r() {
      var n, o, c, s, d, u, h, f, l, m, p, v, g, b, T, k, y, w, x;
      return a.default.wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (t = t || {}, a.t0 = i.checkPageStayPop, !a.t0) {
              a.next = 6;
              break
            }
            return a.next = 5, i.checkPageStayPop();
          case 5:
            a.t0 = a.sent;
          case 6:
            if (!a.t0) {
              a.next = 9;
              break
            }
            return a.abrupt("return");
          case 9:
            if (n = i, o = (t.detail && t.detail.currentTarget || t.currentTarget).dataset, c = o.item, s = o.findex, d = o.cindex, u = o.rindex, h = o.upgrade, f = o.recommend, (c = c || {}).$recommend = !!f, l = c.ps && c.ps.gt || {}, m = c.ps && c.ps.df && c.ps.df.t, c.oIndex = c.$recommend ? u : s * i.data.pageData.perPageNum + d, c.__upgrade__ = !!h, !m) {
              a.next = 20;
              break
            }
            return i.delayFlightTips(c), a.abrupt("return", !1);
          case 20:
            wx.tcValidate.isempty(l) ? i.submitTmp(c) : (p = l.gtcs || [], v = e(p) || {}, g = v.cc, b = void 0 === g ? "" : g, T = i.data.flightListArr.length && i.data.flightListArr[0] ? i.data.flightListArr[0].length : 0, l.gtst ? i.$setData({
              currentDialog: {
                show: !0,
                title: "温馨提示",
                content: "抱歉，该航班全舱位售罄，是否需要抢票",
                confirmText: "去抢票",
                cancelText: "暂不需要",
                success: function() {
                  var t = {
                    currentTarget: {
                      dataset: {
                        cabininfo: {
                          cc: b,
                          fn: c.fn,
                          atp: c.atp,
                          allCabinOut: !0
                        },
                        fnPos: T + (s + 1) * (d + 1)
                      }
                    }
                  };
                  n.grabTouch(t)
                }
              }
            }) : (k = !1, y = i.data.bottomFilter.filterData.cabins, (w = (w = void 0 === y ? [] : y) || []).length && w.indexOf("1") > -1 || !p.length || (k = w.some((function(t) {
              return p.some((function(e) {
                return t == e.ccid
              }))
            }))), c.lps && 0 != c.lps.length ? k ? wx.showToast({
              title: "无对应舱等产品信息，请清空舱等筛选",
              duration: 1500,
              icon: "none"
            }) : i.submitTmp(c) : (x = {
              currentTarget: {
                dataset: {
                  cabininfo: {
                    cc: b,
                    fn: c.fn,
                    atp: c.atp,
                    allCabinOut: !0
                  },
                  fnPos: T + (s + 1) * (d + 1)
                }
              }
            }, i.grabTouch(x))));
          case 21:
          case "end":
            return a.stop()
        }
      }), r, i)
    })))()
  },
  shareGoBook15: function(t) {
    var e = this;
    (0, o.showPrivacyAuthorization)().then((function(a) {
      a && a.next ? e.shareGoBook15Action(t) : e.privacyAuthorizationRefresh(a)
    }))
  },
  shareGoBook15Action: function(t) {
    var e = t.currentTarget.dataset.item;
    return e.ps && e.ps.df && e.ps.df.t ? (this.delayFlightTips(), !1) : void this.submitTmp(e)
  },
  delayFlightTips: function(t) {
    this.$setData({
      currentDialog: {
        show: !0,
        title: "温馨提示",
        tName: "stopSell",
        tData: {
          text: "" + t.asn + t.fn + "航班线上已停止售卖；如有购买需要，请至" + t.dasn + t.dat + "航站楼" + t.asn + "柜台询问购买。",
          remark: "*票价以柜台为准"
        },
        confirmText: "知道了"
      }
    })
  },
  submitTmp: function(t) {
    var e = t.istt,
      a = t.istf,
      i = t.dt;
    e || a || ((i && new Date(i.replace(/-/g, "/")).getTime()) - (new Date).getTime() <= 72e5 ? this.handleNearFly(t) : (this.jump.resetPageState(), this.submitToBook1_5(t)))
  },
  handleNearFly: function(t) {
    var e = this;
    r.default.checkNearFlightHandler(t.dt, (function(a) {
      var i = a.isNeedRemind;
      return void 0 !== i && i ? (e.$setData({
        currentDialog: {
          show: !0,
          title: "温馨提示",
          content: "航班临近起飞时间，请先到值机柜台确认可以值机再预订，因误机产生损失需自行承担。支付成功后3分钟内告知出票结果，若出票失败，订单自动取消并全额退款。",
          confirmText: "同意预订",
          cancelText: "取消",
          success: function() {
            e.submitToBook1_5(t), e.htTrackB1(79, {
              ac: 2
            })
          },
          cancel: function() {
            e.htTrackB1(80, {
              ac: 3
            })
          }
        }
      }), void e.htTrackB1(78, {
        ac: 1
      })) : void e.submitToBook1_5(t)
    }))
  },
  submitToBook1_5: function(t) {
    var e = this.data.searchParams,
      a = e.date,
      i = void 0 === a ? "" : a,
      r = e.fromcitycode,
      o = void 0 === r ? "" : r,
      c = e.tocitycode,
      s = void 0 === c ? "" : c,
      d = e.dcn,
      u = void 0 === d ? "" : d,
      h = e.acn,
      f = void 0 === h ? "" : h,
      l = e.takeChildOrBaby,
      m = void 0 === l ? 0 : l,
      p = e.an,
      v = void 0 === p ? 0 : p,
      g = e.cn,
      b = void 0 === g ? 0 : g,
      T = e.baby,
      k = void 0 === T ? 0 : T,
      y = (t.dt, t.at, t.fn),
      w = void 0 === y ? "" : y,
      x = t.ast,
      P = void 0 === x ? "" : x,
      B = t.dst,
      A = void 0 === B ? "" : B,
      C = t.dac,
      D = t.aac,
      F = (t.ps, t.$recommend),
      L = t.refid;
    F || this.$setData({
      "listModel.checkFlightKey": A + P + w
    }), n.default.newGuestReduce = this.newGuestData;
    var G = wx.tcUtil.get(this.data.recModel, "posList", []);
    if (G && G.length) {
      var _ = G.find((function(t) {
        return t && "GNYX" == t.name
      }));
      if (_ && _.data) {
        var O = _.data,
          U = O.activities,
          N = void 0 === U ? [] : U,
          S = O.newUser,
          $ = O.marketAB;
        N && N.length && (n.default.marketData = {
          ZLList: N.filter((function(t) {
            return "ZL" == t.componentCode
          })),
          LQList: N.filter((function(t) {
            return "LQ" == t.componentCode
          })),
          QUPList: N.filter((function(t) {
            return "QUP" == t.componentCode
          })),
          marketAB: S ? $ : ""
        })
      }
    }
    var I = t.newLps && t.newLps.dct || "";
    t.__upgrade__ && (I = wx.tcUtil.get(t, "newLps.buc.pgt") || I);
    var R = {
      tt: 1,
      dcn: u,
      acn: f,
      dcc: o,
      acc: s,
      dac: C,
      aac: D,
      dd: i,
      fn: w,
      pt: m,
      isFromTop: !0,
      clickIndex: t.oIndex,
      dct: I,
      an: v,
      cn: b,
      baby: k
    };
    L && (R.refid = L), t.$recommend && (R.dcn = t.dcn, R.acn = t.acn, R.dcc = t.dcc, R.acc = t.acc, R.dd = t.dd, R.isFromTop = !1), this.jumpBook1_5(0, R), this.b1TrackEntry("3", t)
  },
  grabTouch: function(t) {
    var e = this;
    (0, o.showPrivacyAuthorization)().then((function(a) {
      a && a.next ? e.grabTouchAction(t) : e.privacyAuthorizationRefresh(a)
    }))
  },
  grabTouchAction: function(t) {
    var e = t.currentTarget.dataset,
      a = e.flight,
      i = e.cabininfo,
      r = e.fnPos,
      n = i.atp,
      o = i.fn,
      c = i.cc,
      s = i.allCabinOut;
    a && (n = a.atp, o = a.fn), this.fetchGrabFlight(c, o), this.b1TrackEntry("4", {
      fn: o,
      atp: n,
      cc: c,
      allCabinOut: s,
      fnPos: r
    })
  },
  collectGrabParams: function(t, e) {
    var a = this.data.searchParams,
      i = a.toCity,
      r = void 0 === i ? "" : i,
      n = a.fromCity,
      o = void 0 === n ? "" : n,
      c = a.date,
      s = void 0 === c ? "" : c,
      d = a.takeChildOrBaby,
      u = this.originUrlParams,
      h = u.fromCode,
      f = void 0 === h ? "" : h,
      l = u.toCode,
      m = void 0 === l ? "" : l;
    return {
      Departure: "-" == f ? "" : f,
      Arrival: "-" == m ? "" : m,
      GetType: "0",
      IsBaby: d,
      QueryType: "1",
      FlightNo: e,
      DepartureName: o,
      ArrivalName: r,
      DepartureDate: s,
      CabinLevelFilter: "0",
      CabinCode: t,
      ProductType: "1",
      GoFlight: "",
      GoFlyTime: "",
      AirCode: e && e.substr(0, 2) || "",
      GoArrivalTime: "",
      IsBook15: 1
    }
  },
  fetchGrabFlight: function(t, e) {
    var a = this;
    i.default.checkAuth((function() {
      var i = a.collectGrabParams(t, e);
      i.srt = 1, a.ds.requestData(a.URI.book1UrlApi.fetchList, {
        method: "POST",
        data: i,
        callback: function(e) {
          a.handleGrabFlightData(e, t)
        }
      })
    }))
  },
  handleGrabFlightData: function(t, e) {
    wx.hideLoading();
    var a = t.res,
      i = void 0 === a ? {} : a;
    if (!t.error) {
      var r = (i.data || {
          body: {}
        }).body,
        n = r.ArriveCity,
        o = void 0 === n ? "" : n,
        c = r.FlyOffCity,
        s = void 0 === c ? "" : c,
        d = r.FlightInfoSimpleList,
        u = function(t, e) {
          var a = e.cabins,
            i = void 0 === a ? [] : a;
          return t && i.length ? i.filter((function(e) {
            return e.realRoomCode == t
          }))[0] : void 0
        }(e, (void 0 === d ? [] : d)[0] || {}) || {};
      this.fetchSaveGrabData(u, s, o)
    }
  },
  fetchSaveGrabData: function(t, e, a) {
    var i = (t || {}).stag,
      r = void 0 === i ? "" : i;
    if (r) {
      var n = {
        tag: r,
        fromCity: encodeURIComponent(e),
        toCity: encodeURIComponent(a),
        isXCXPath: 1,
        srt: 1,
        platcode: 501
      };
      this.jump.jumpH5Page("https://wx.17u.cn/flightgrab/wechat/grabinfo", n)
    } else wx.showToast({
      title: "抢票失败，请您见谅",
      duration: 1500,
      icon: "none"
    })
  },
  showShareFlight: function(t) {
    var e = t.currentTarget.dataset,
      a = e.findex,
      i = e.cindex,
      r = (this.data.flightListArr[a] || [])[i] || null;
    if (r) {
      this.$setData(function(t, e, a) {
        return e in t ? Object.defineProperty(t, e, {
          value: a,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = a, t
      }({}, "flightListArr[" + a + "][" + i + "].ssl", !r.ssl));
      var n = r || {},
        o = n.sls,
        c = void 0 === o ? [] : o,
        s = n.ssl,
        d = void 0 !== s && s,
        u = n.at,
        h = void 0 === u ? "" : u,
        f = n.dt,
        l = void 0 === f ? "" : f,
        m = n.atp,
        p = void 0 === m ? "" : m;
      d && this.htTrackB1wb(117, {
        baseParams: this.data.searchParams || {},
        flightBase: {
          sls: c,
          at: h,
          dt: l,
          atp: p
        }
      })
    }
  },
  openBtsPop: function(t) {
    var e = t.currentTarget.dataset || {},
      a = e.tt,
      i = e.td;
    "21" == a ? (this.$setData({
      backPopupShow: !0
    }), this.htTrackB1wb(192, {
      extra: i
    }), this.cashBackTemp = e, this.htTrackB1wb(219, e), this.htTrackB1wb(218, e)) : "28" == a && this.eduPopOpen()
  },
  confirmAttackPop: function() {
    this.cashBackTemp && this.htTrackB1wb(217, this.cashBackTemp)
  }
};