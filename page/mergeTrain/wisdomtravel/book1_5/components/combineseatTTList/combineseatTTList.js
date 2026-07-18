require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../../../@babel/runtime/helpers/typeof");

function a(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function i(r, n) {
        try {
          var o = e[r](n),
            s = o.value
        } catch (t) {
          return void a(t)
        }
        return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
          i("next", t)
        }), (function(t) {
          i("throw", t)
        }))
      }("next")
    }))
  }
}
var i = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  n = require("../../../common/js/util"),
  o = (require("../../../../../../util/regenerator-runtime.js"), require("../../../../../mergeTraincommon/script/tUtil")),
  s = {};
Component({
  properties: {
    hxB15TTGrab: Boolean,
    book15NewStyle: Boolean,
    boo15SameTrainDuomaiConfig: Object,
    planCode: String,
    type: Number,
    transferType: String,
    isWorkTime: Boolean,
    combinationSeats: {
      type: Array,
      value: []
    },
    trafficInfos: {
      type: Array,
      value: [],
      observer: function(t) {
        this.init()
      }
    },
    outRefid: {
      type: String,
      value: ""
    },
    isLaosTrain: {
      type: Boolean,
      value: !1
    },
    ttSeatEventData: {
      type: Object,
      value: {}
    },
    fourthTrainAB: String,
    supportNearLine: Boolean,
    directTrain: {
      type: Number,
      value: 0
    }
  },
  data: {
    active: [0, 0],
    activePosition: [152, 152],
    scrollIntoView: ["", ""],
    firstSeat: {},
    secondSeat: {},
    thirdSeat: {},
    isTTAndAllSameTrain: !1,
    hasYuYue: !1
  },
  methods: {
    init: function() {
      var t = this,
        e = 2 === this.data.trafficInfos.length && this.data.combinationSeats.length;
      if ("TTT" == this.data.transferType && (e = 3 === this.data.trafficInfos.length && this.data.combinationSeats.length), e) {
        var a = this.data.combinationSeats[0],
          i = a.firstSeat,
          r = void 0 === i ? {} : i,
          n = a.secondSeat,
          o = void 0 === n ? {} : n,
          s = a.thirdSeat,
          f = void 0 === s ? {} : s,
          c = !1;
        this.data.trafficInfos.forEach((function(e, a) {
          var i = null,
            n = null,
            s = null;
          if (e.isYuYue && (c = !0), e.seatList && e.seatList.length) {
            if (e.isYuYue) {
              if (i = a, n = 0, "--" == (s = e.seatList[0]).price)
                for (var m = 1; m < e.seatList.length; m++)
                  if ("--" != e.seatList[m].price) {
                    n = m, s = e.seatList[m];
                    break
                  }
            } else(e.seatList || []).forEach((function(t, c) {
              var m = 0 === a ? r : 1 === a ? o : f;
              if (t.seatKey === m.seatKey && (i = a, n = c, s = t, "--" == t.price))
                for (var l = c + 1; l < e.seatList.length; l++)
                  if ("--" != e.seatList[l].price) {
                    n = l, s = e.seatList[l];
                    break
                  }
            }));
            t.handleSeatData(t.data.active, i, n, s, !0)
          }
        })), this.setData({
          hasYuYue: c
        })
      }
    },
    onClickSeat: function(t) {
      var e = (t.currentTarget || {}).dataset,
        a = void 0 === e ? {} : e,
        i = a.index,
        r = a.rindex,
        n = a.disable,
        s = a.item,
        f = s.flag,
        c = 0 === i ? this.data.secondSeat : this.data.firstSeat;
      if (this.data.hxB15TTGrab) {
        var m = 0 === s.seats && 6 != s.flag,
          l = 4 === s.flag,
          d = c && 0 === c.seats && 6 != c.flag,
          u = c && 4 === c.flag,
          h = this.data.trafficInfos || [],
          T = 0 === i ? 1 : 0,
          S = h[i] && h[i].isYuYue,
          g = h[T] && h[T].isYuYue;
        if (!S && !g && (m || l) && (d || u) && (m || d)) {
          var p = "";
          return m && d ? p = "GG" : m && u || d && l ? p = "T_TT" : (m || d) && (p = "TG"), p && o.pushEvent("wx-zuoxixuanzenew-zuoxi-warning", {
            trafficType: p
          }, "click"), void this.toast("暂不支持当前方案预订，请选择其他方案")
        }
      }
      if (4 === f) {
        var v = 0 === i ? this.data.secondSeat : this.data.firstSeat;
        if (v && 4 === v.flag) {
          var y = this.data.trafficInfos || [],
            b = y[0] || {},
            x = y[y.length - 1] || {};
          if (b.trainCode && b.trainCode === x.trainCode && 2 === y.length) return void this.toast("不支持两程同车换座");
          if ("A" !== this.data.fourthTrainAB) return void this.toast("不支持两程同车换座")
        }
        if (this.data.hasYuYue) return void this.toast("坐席暂不可订")
      }
      if (6 === c.flag && 6 === s.flag) return this.toast("仅支持更换一程");
      var D = this.data.active;
      if (n) {
        if ("--" == s.price) return;
        this.toast("座席已售空")
      } else {
        if (6 === s.flag) {
          var I = this.data.trafficInfos || [],
            N = s.nearLines || [];
          o.pushEvent("hx-B15Approaching-show", {
            seat: s.seatName,
            seatindex: i + 1,
            directTrain: this.data.directTrain ? 1 : 0,
            directTrainNum: this.data.directTrain,
            Originalinfo: {
              Price: 0 === i ? this.data.firstSeat.price : this.data.secondSeat.price,
              fromTime: I[i].fromDateTime,
              toTime: I[i].toDateTime
            },
            Approchinfo: N && N[0] ? {
              Price: N[0].seatList[0].price,
              fromTime: N[0].fromDateTime,
              toTime: N[0].toDateTime
            } : null
          })
        }
        this.handleSeatData(D, i, r, s)
      }
    },
    handleNoSeatGuide: function() {
      this.triggerEvent("showNoSeatGuide"), o.pushEvent("hxccxqy_wuzuo_module_click", r({}, s.hxccxqy_tchz_card_show || {}))
    },
    checkSameTrainNoSeat: function(e) {
      var i = this;
      return a(t().mark((function a() {
        var f, c, m, l, d, u, h, T, S;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              void 0 === e.hasSameTrainNoSeat && (e.hasSameTrainNoSeat = !1, 4 === e.flag && (f = e.sameTrainPlanInfo || [], (c = f.filter((function(t) {
                return "无座" === t.seatName
              }))).length > 0 && (e.hasSameTrainNoSeat = c.length > 0, 2 === c.length ? (m = c.reduce((function(t, e) {
                return t + (e.runTime || 0)
              }), 0), l = m ? (0, n.intMToHM)(m, "ch") : "", e.noSeatTitle = "全部行程为无座(" + l + ")") : (d = c[0], u = f.findIndex((function(t) {
                return "无座" === t.seatName
              })), h = 0 === u ? "第1段" : "第2段", T = d.runTime ? (0, n.intMToHM)(d.runTime, "ch") : "", e.noSeatTitle = h + "行程无座(" + T + ")")), S = i.data.trafficInfos || [], s.hxccxqy_tchz_card_show = {
                depStationName: f[0].fromStation || "",
                arrStationName: f[1].toStation || "",
                depTime: f[0].fromDate + " " + f[0].fromTime,
                arrTime: f[1].toDate + " " + f[1].toTime,
                tripType: (S[0] || {}).sameTrain ? "同车" : "中转",
                noSeatTime: c.length ? f.find((function(t) {
                  return "无座" === t.seatName
                })).runTime + "分" : ""
              }, o.pushEvent("hxccxqy_tchz_card_show", r({}, s.hxccxqy_tchz_card_show, {
                hasNoSeatDesc: e.hasSameTrainNoSeat ? "true" : "false",
                seat: f.map((function(t) {
                  return t.seatName
                })).join(", ")
              }))));
            case 1:
            case "end":
              return t.stop()
          }
        }), a, i)
      })))()
    },
    newUITrack: function(t, e) {
      var a = null;
      4 == e.flag && e.sameTrainPlanInfo && e.sameTrainPlanInfo.length ? a = {
        fromcity: e.sameTrainPlanInfo[0].fromCity,
        fromcityid: e.sameTrainPlanInfo[0].fromCityId,
        tocity: e.sameTrainPlanInfo[1].toCity,
        tocityid: e.sameTrainPlanInfo[1].toCityId,
        fromdate: e.sameTrainPlanInfo[0].fromDate,
        planCode: this.data.planCode,
        category: "same_train"
      } : e.guaranteeInfo && (a = {
        fromcity: e.guaranteeInfo.fromPlace,
        tocity: e.guaranteeInfo.toPlace,
        fromdate: e.fromDateTime,
        planCode: this.data.planCode
      }), a && o.pushEvent(t, a)
    },
    handleSeatData: function(e, r, n, s, f) {
      var c = this;
      return a(t().mark((function a() {
        var m, l, d, u, h, T, S, g;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (null != n && null != r) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              if (m = s.isSpSeat, l = e[r] == n && !f, e[r] != n || ![2, 3].includes(s.flag) || f) {
                t.next = 8;
                break
              }
              s.isSpSeat = !0, t.next = 13;
              break;
            case 8:
              return e[r] = n, c.setData({
                active: e
              }), s.isSpSeat = s.flag && [4, 6].includes(s.flag), t.next = 13, c.checkSameTrainNoSeat(s);
            case 13:
              [2, 3].includes(s.flag) && (s.guaranteeInfo && "object" === i(JSON.parse(s.guaranteeInfo)) && (s.guaranteeInfoObj = JSON.parse(s.guaranteeInfo)), d = c.data.trafficInfos[r], 2 === s.flag ? s.diffToStation = d.toStation : s.diffFromStation = d.fromStation), 4 === s.flag && s.sameTrainPlanInfo && s.sameTrainPlanInfo.length && s.sameTrainPlanInfo.every((function(t) {
                return t.seatName
              })) ? (c.triggerEvent("setChoosedThreeSameTrain", {
                index: r,
                sameTrainPlanInfo: s.sameTrainPlanInfo
              }, {
                bubbles: !0,
                composed: !0
              }), c.sameTrainPlanInfoIndex = r, u = s.sameTrainPlanInfo || [], s.seatOneName = u[0].seatName, s.seatTwoName = u[1].seatName) : f || r != c.sameTrainPlanInfoIndex || c.triggerEvent("setChoosedThreeSameTrain", {
                index: r,
                sameTrainPlanInfo: []
              }, {
                bubbles: !0,
                composed: !0
              }), h = c.data.scrollIntoView, s.isSpSeat && !m && [2, 3, 4].includes(s.flag) && c.newUITrack(4 == s.flag ? "hx-b15-zxxz-sametrainGuide-show" : "hx-b15-zxxz-buymoreGuide-show", s), 0 === r ? (f && (h[0] = "seat-" + r + "-" + n, c.setData({
                scrollIntoView: h
              })), c.setData({
                firstSeat: s
              })) : 1 === r ? (f && (h[1] = "seat-" + r + "-" + n, c.setData({
                scrollIntoView: h
              })), c.setData({
                secondSeat: s
              })) : 2 === r && (f && (h[2] = "seat-" + r + "-" + n, c.setData({
                scrollIntoView: h
              })), c.setData({
                thirdSeat: s
              })), l || (c.computeIsTTAndAllSameTrain(), T = 0 === s.seats && 6 != s.flag, S = 0 === r ? c.data.secondSeat : c.data.firstSeat, g = S && 0 === S.seats && 6 != S.flag, c.emitSeat(f, {
                isGrab: T || g,
                segIndex: r
              }), (T || g) && o.pushEvent("wx-zuoxixuanzenew-TGAAvailable", {}, "click"), c.handleSrcollOberser());
            case 19:
            case "end":
              return t.stop()
          }
        }), a, c)
      })))()
    },
    toast: function(t) {
      wx.showToast({
        title: t,
        icon: "none"
      })
    },
    handleSrcollOberser: function(t) {
      var e = this,
        a = this.createSelectorQuery(),
        i = [];
      a.selectAll(".seat-active").fields({
        rect: !0,
        dataset: !0,
        size: !0
      }), a.selectAll(".seats-wrap").fields({
        scrollOffset: !0
      }), a.exec((function(t) {
        if (t.length && t[0].length) {
          var a = t[0];
          t[1], 2 === (i = a.map((function(t, e) {
            var a = 2 * t.right - t.width - 64;
            return 80 >= a || a >= 600 ? 0 : a
          }))).length && e.setData({
            activePosition: i
          })
        }
      }))
    },
    showDuomaiDetail: function(t) {
      if (this.data.book15NewStyle) {
        this.triggerEvent("showDetail", {
          type: "duomai"
        });
        var e = t.currentTarget.dataset.info;
        e && this.newUITrack("hx-b15-zxxz-buymoreGuide-click", e)
      }
    },
    showSameTrainDetail: function(t) {
      if (this.triggerEvent("showDetail", {
          type: "sameTrain"
        }), this.data.book15NewStyle) {
        var e = t.currentTarget.dataset.info;
        e && this.newUITrack("hx-b15-zxxz-sametrainGuide-click", e)
      }
    },
    closeSeatsMore: function(t) {
      var e = t.currentTarget.dataset,
        a = e.seat,
        i = e.index;
      a.isSpSeat = !1, this.setData(function(t, e, a) {
        return e in t ? Object.defineProperty(t, e, {
          value: a,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = a, t
      }({}, 0 === i ? "firstSeat" : "secondSeat", a))
    },
    emitSeat: function(t) {
      var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        a = this.data,
        i = a.firstSeat,
        n = void 0 === i ? {} : i,
        o = a.secondSeat,
        s = void 0 === o ? {} : o,
        f = a.thirdSeat,
        c = void 0 === f ? {} : f,
        m = a.isTTAndAllSameTrain,
        l = n && n.seatKey && s && s.seatKey || n && n.seatKey && s && s.seatKey && c && c.seatKey;
      if (l) {
        var d = r({
          seats: {
            firstSeat: n,
            secondSeat: s
          }
        }, e, {
          isInit: t,
          isTTAndAllSameTrain: m
        });
        c && c.seatKey && (d.seats = {
          firstSeat: n,
          secondSeat: s,
          thirdSeat: c
        }), this.triggerEvent("syncTTSeatNew", d, {
          bubbles: !0,
          composed: !0
        })
      }
    },
    computeIsTTAndAllSameTrain: function() {
      var t = this.data.transferType,
        e = this.data.firstSeat || {},
        a = this.data.secondSeat || {},
        i = 4 === e.flag && 4 === a.flag,
        r = "TT" === t && i;
      this.setData({
        isTTAndAllSameTrain: r
      })
    },
    changeNearLine: function(t) {
      if (t && t.currentTarget && t.currentTarget.dataset && t.currentTarget.dataset.item) {
        var e = this.data.trafficInfos || [];
        if (e.length) {
          var a = this.data.firstSeat || {},
            i = this.data.secondSeat || {},
            s = t.currentTarget.dataset.item,
            f = t.currentTarget.dataset.routeindex || 0;
          if (s) {
            var c = 0 === f && 6 === a.flag,
              m = c ? s : e[0],
              l = c ? e[1] : s,
              d = getCurrentPages(),
              u = d[d.length - 1].options;
            if (u) {
              var h = {
                Price: s.seatList[0].price,
                fromTime: s.fromDateTime,
                toTime: s.toDateTime
              };
              o.pushEvent("hx-B15Approaching-click", {
                seat: s.seatName,
                seatindex: c ? 1 : 2,
                Originalinfo: {
                  Price: 0 === f ? a.price : i.price,
                  fromTime: e[f].fromDateTime,
                  toTime: e[f].toDateTime
                },
                Approchinfo: h,
                directTrain: this.data.directTrain ? 1 : 0,
                directTrainNum: this.data.directTrain
              });
              var T = Math.ceil((0, n.timeDiff)(s.fromDate + " 00:00:00", s.toDate + " 00:00:00") / 60 / 24) || "",
                S = ["", ""];
              try {
                var g = JSON.parse(u.addDays);
                S[0] = c ? T + "" : g[0], S[1] = c ? g[1] : T + ""
              } catch (t) {}
              var p = JSON.stringify(S),
                v = m.fromDateTime,
                y = l.toDateTime,
                b = wx.tcDate(y).diff(v) / 1e3 / 60 + "",
                x = m.toDateTime,
                D = l.fromDateTime,
                I = wx.tcDate(D).diff(x) / 1e3 / 60 + "",
                N = (new Date).getTime() + "",
                w = JSON.stringify([m.fromCity, m.toCity, l.toCity]),
                C = JSON.stringify([m.fromCityId || "", l.toCityId || "", m.toCityId || "", m.fromStationCode || "", m.toStationCode || "", l.fromStationCode || "", l.toStationCode || ""]),
                P = JSON.stringify([m.fromStation, m.toStation, l.fromStation, l.toStation]),
                k = m.fromStation,
                O = l.toStation,
                A = wx.tcDate(m.toDateTime).diff(m.fromDateTime) / 1e3 / 60 + "",
                Y = wx.tcDate(l.toDateTime).diff(l.fromDateTime) / 1e3 / 60 + "",
                z = JSON.stringify([A, Y]),
                _ = JSON.stringify([m.fromTime, m.toTime, l.fromTime, l.toTime]),
                L = r({}, u, {
                  addDays: p,
                  at: b,
                  tt: I,
                  cdatetime: N,
                  cities: w,
                  cityCode: C,
                  pl: P,
                  planCode: "060001",
                  queryFromStation: k,
                  queryToStation: O,
                  runTimeSpans: z,
                  ti: _,
                  fromNearLine: "1"
                }),
                E = [s.fromStation, s.toStation, s.fromDate.replace(/\-/g, ""), s.trainNo, "", s.fromTime, s.rcmdSeat.seatName];
              c && (L.ts1 = JSON.stringify(E), L.ts1FromStationCode = m.fromStationCode, L.ts1ToStationCode = m.toStationCode, L.ts2 = JSON.stringify([l.fromStation, l.toStation, o.formatDate(l.fromDateTime, "YYYYMMdd"), l.trafficNo, "", i.fromTime, i.seatName])), c || (L.ts2 = JSON.stringify(E), L.ts2FromStationCode = l.fromStationCode, L.ts2ToStationCode = l.toStationCode, L.ts1 = JSON.stringify([m.fromStation, m.toStation, o.formatDate(m.fromDateTime, "YYYYMMdd"), m.trafficNo, "", a.fromTime, a.seatName]));
              var q = Object.keys(L).map((function(t) {
                return t + "=" + L[t]
              })).join("&");
              wx.navigateTo({
                url: "/page/mergeTrain/wisdomtravel/book1_5/book1_5?" + q
              })
            }
          }
        }
      }
    }
  },
  attached: function() {}
});