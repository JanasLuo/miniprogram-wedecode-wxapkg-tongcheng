var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../../@babel/runtime/helpers/typeof");

function n(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function i(s, a) {
        try {
          var o = t[s](a),
            c = o.value
        } catch (e) {
          return void n(e)
        }
        return o.done ? void e(c) : Promise.resolve(c).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}

function s(e) {
  if (Array.isArray(e)) {
    for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
    return n
  }
  return Array.from(e)
}
var a = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i])
    }
    return e
  },
  c = (n(require("../../../../utils/track")), n(require("../../../../utils/api.js"))),
  r = n(require("../../../../utils/navigation")),
  l = require("../../../../utils/calculator.js"),
  u = require("../../../../utils/proxy.js"),
  d = require("../../../../track/eventTrack"),
  f = (n(require("../../../../track/pages/detail")), require("../../../../utils/config").mobile),
  h = require("../../../../utils/util");
wx.tn.regeneratorRuntime;
(0, u.$Component)({
  properties: {
    unionTicketData: {
      type: Object,
      value: {}
    },
    refId: {
      type: String,
      value: ""
    },
    isMountList: {
      type: Boolean,
      value: null
    },
    unionId: {
      type: String,
      value: null
    },
    unionTicketPopVisible: {
      type: Boolean,
      value: !1
    },
    countryId: {
      type: Number,
      value: 1
    }
  },
  data: {
    showPop: !0,
    overlay: !0,
    minScrollHeight: 500,
    maxScrollHeight: 1e3,
    pixelRatio: 1,
    unionTicketList: [],
    unionDateList: [],
    unionTicketSceneList: [],
    dateTicketStateList: [],
    unionNoticeCache: null,
    includeTicketList: [],
    computedDateIndexList: [],
    dateLocation: [],
    lpList: [],
    ticketTitleList: [],
    selectedPolicyList: [],
    selectedDateList: [],
    selectedSceneList: [],
    sceneList: [],
    sumPrice: 0,
    showMoreStateList: [],
    showMoreBtnList: [],
    ticketLocation: "",
    noticeText: "",
    showDateList: [],
    buttonShowType: null,
    noticeTips: "",
    firstNullIndexes: {
      firstNullInDateList: 0,
      firstNullInPolicyList: 0,
      firstNullInSceneList: [],
      firstNullInConsumerList: 0
    },
    allSet: !1,
    policyCompareList: [],
    isShaking: !1,
    countNotNull: 0,
    goPageState: !1,
    headerTip: "",
    holidayDesc: {},
    consumerDescList: [],
    textTicketList: []
  },
  ready: function() {
    setTimeout((function() {}), 300)
  },
  lifetimes: {
    attached: function() {
      this.initData()
    }
  },
  observers: {
    "selectedDateList, selectedPolicyList, selectedSceneList, selectConsumerList": function(e, t, n, i) {
      for (var a = e.findIndex((function(e) {
          return null === e
        })), o = t.findIndex((function(e) {
          return null === e
        })), c = Array.from({
          length: n.length
        }, (function() {
          return []
        })), r = 0; r < n.length; r++) {
        var l = this.data.unionTicketSceneList,
          u = n[r];
        if ((Array.isArray(u) || l[r]) && "noCheck" !== u && u)
          if (!Array.isArray(u) && l[r].length || !0 === u) c[r].push(0);
          else
            for (var d = 0; d < u.length; d++) null === u[d] && c[r].push(d)
      }
      var f = i.findIndex((function(e) {
          return null === e
        })),
        h = 0 === i.length,
        p = -1 !== f || h,
        y = -1 !== a,
        L = -1 !== o,
        I = c.some((function(e) {
          return 0 !== e.length
        })),
        g = !1;
      L || y || I || p || (g = !0), this.setData({
        allSet: g
      }), this.setData({
        firstNullIndexes: {
          firstNullInDateList: -1 === a ? 999 : a,
          firstNullInPolicyList: -1 === o ? 999 : o,
          firstNullInSceneList: I ? c : null,
          firstNullInConsumerList: p ? f : 999
        }
      });
      var k = this.data,
        m = k.ticketTitleList,
        v = k.firstNullIndexes,
        D = k.unionTicketList,
        T = [];
      999 !== v.firstNullInDateList && (T.push("使用日期"), D[v.firstNullInDateList].allSceneInfos.typeName && T.push(D[v.firstNullInDateList].allSceneInfos.typeName)), v.firstNullInSceneList && v.firstNullInSceneList.forEach((function(e, t) {
        e.forEach((function(e) {
          var n = m[t][e];
          T.push(n || D.allSceneInfos.typeName)
        }))
      })), 999 !== v.firstNullInConsumerList && (T.push("人群"), D[v.firstNullInConsumerList].allSceneInfos.typeName && T.push(D[v.firstNullInConsumerList].allSceneInfos.typeName)), T = [].concat(s(new Set(T))), this.setData({
        unselectedAttrList: T
      });
      var S = "";
      T.length > 0 && (S = 1 === T.length ? "请选择" + T[0] : "请选择" + T.slice(0, -1).join("、") + "和" + T.slice(-1)), this.setData({
        headerTip: S
      })
    },
    allSet: function(e) {
      d.EventTrack.track(100173, {
        sceneProps: this.data.unionTicketData,
        sceneInfo: this.data.unionTicketRes
      }), e && this.computedSumPrice()
    },
    "selectedPolicyList, unionTicketList": function(e, t) {
      e.filter((function(e) {
        return null !== e
      })).length === t.length && this.getUnionNotice()
    }
  },
  methods: {
    initData: function() {
      var t = this;
      return i(e().mark((function n() {
        var i, s, a, r, l, u, d, f, p;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              i = t.data, s = i.unionTicketData, a = i.unionId, i.openId, r = s.sceneryId, s.sceneryName, l = s.navigationBarId, u = s.productId, d = s.showTicketId, f = s.selectDate, s.titleName, p = {
                resourceId: r,
                navBarId: l,
                productId: u,
                policyId: d,
                saleChannel: 220303,
                unionId: a
              }, c.default.getPackagingProductInfos({
                params: p
              }, (function(e) {
                if (e && e.Body && 200 == e.StateCode) {
                  t.setData({
                    unionTicketRes: e.Body
                  });
                  var n = t.data.unionTicketRes,
                    i = n.list,
                    s = n.holidayDesSetting,
                    a = [],
                    c = [],
                    r = [],
                    l = [],
                    u = [],
                    d = [],
                    p = [],
                    y = [],
                    L = [],
                    I = [],
                    g = [],
                    k = [];
                  i.forEach((function(e, t) {
                    1 == e.priceType ? (a.push(null), c.push(null), l.push(null), d.push(null), p.push(null), y.push(null), L.push(null), 2 == e.packagePolicySettingVos[0].priceStyleType ? g.push("") : g.push(!1), e.allSceneInfos.list.length ? (r.push(!0), I.push("场次票"), k.push(e.allSceneInfos.typeName)) : (r.push("noCheck"), I.push("日历票"), k.push(""))) : 2 == e.priceType && (a.push("noCheck"), c.push("noCheck"), e.dayList && e.dayList.length > 0 && e.dayList[0].details && e.dayList[0].details.length > 0 ? l.push(e.dayList[0].details[0].policyId || "") : l.push(""), p.push(!0), y.push(!1), I.push("期票"), L.push("noCheck"), g.push(!1)), e.allConsumers.length > 1 ? u.push(null) : 1 == e.allConsumers.length ? u.push(e.allConsumers[0].consumerId) : u.push("noCheck")
                  })), a.every((function(e) {
                    return "noCheck" === e
                  })) && t.computedSumPrice();
                  var m = i.map((function(e) {
                      return (e.dayList || []).map((function(e) {
                        return h.formatCalendarDate(e)
                      }))
                    })),
                    v = m.map((function(e, t) {
                      return e.map((function(e) {
                        return o({}, e, {
                          index: t
                        })
                      }))
                    })),
                    D = k.reduce((function(e, t) {
                      return null !== t ? e + 1 : e
                    }), 0);
                  if (t.setData({
                      unionTicketList: t.data.unionTicketRes.list,
                      unionDateList: m,
                      unionTicketSceneList: L,
                      showDateList: v,
                      selectedDateList: a,
                      computedDateIndexList: c,
                      selectedSceneList: r,
                      selectedPolicyList: l,
                      dateLocation: d,
                      showMoreStateList: p,
                      includeTicketList: I,
                      showMoreBtnList: y,
                      countNotNull: D,
                      ticketTitleList: k,
                      holidayDesc: s,
                      selectConsumerList: u,
                      textTicketList: g
                    }), f) {
                    if (!m[0].find((function(e) {
                        return e.day === f
                      }))) return;
                    d[0] = "date-0-" + f, t.selectDateFn({
                      date: f,
                      ticketIndex: 0,
                      dateLocation: d
                    })
                  }
                  t.computedTextHeight()
                }
              }));
            case 4:
            case "end":
              return e.stop()
          }
        }), n, t)
      })))()
    },
    clickClose: function(e) {
      var t = this.data,
        n = t.selectedDateList,
        i = t.selectedSceneList;
      t.unionTicketList, t.includeTicketList, n.some((function(e) {
        return null !== e && "noCheck" !== e
      })), i.some((function(e) {
        return null !== e && "noCheck" !== e
      })), d.EventTrack.track(100176, {
        sceneProps: this.data.unionTicketData,
        sceneInfo: this.data.unionTicketRes
      }), this.triggerEvent("closeUnionSceneInofPop")
    },
    scrollToNotChoose: function(e, t, n, i) {
      var s = this.data,
        a = s.ticketLocation,
        o = (s.unionTicketList, s.selectedSceneList),
        c = s.selectedDateList,
        r = s.unionTicketSceneList;
      if (!n) {
        for (var l = 0; t > l; l++) {
          if (null == c[l]) return;
          if (null == o[l]) return
        }
        "date" === e ? a = r[t] ? "scene-" + t + "-0" : "date-" + (t + 1) : "scene" === e ? a = "scene-" + t + "-" + (i + 1) : "consumer" === e && (a = "date-" + t), this.setData({
          ticketLocation: a
        })
      }
    },
    fakeSceneTap: function() {
      wx.showToast({
        title: "请先选择日期",
        icon: "none",
        duration: 1500,
        mask: !1
      })
    },
    resetCalendar: function(e, t) {
      var n = this.data,
        i = n.selectedDateList,
        s = n.dateLocation,
        a = n.showDateList,
        o = n.unionDateList;
      if (!a[t].find((function(t) {
          return t.day == e.date
        }))) {
        var c = o[t].findIndex((function(t) {
            return t.day == e.date
          })),
          r = Math.max(0, c - 15),
          l = Math.min(o[t].length - 1, c + 14),
          u = o[t].slice(r, l + 1);
        a[t] = u, this.setData({
          showDateList: a
        })
      }
      i[t] = e.date, this.setData({
        selectedDateList: i
      }), s[t] = "date-" + t + "-" + e.date, this.selectDateFn({
        date: e.date,
        ticketIndex: t,
        dateLocation: s
      })
    },
    selectMoreDate: function(e) {
      e.detail, this.data.unionTicketList
    },
    getUnionNotice: function() {
      var e = this,
        t = this.data,
        n = t.unionId,
        i = t.unionTicketData,
        s = t.unionTicketList,
        a = t.includeTicketList,
        r = t.selectedPolicyList,
        l = t.selectedDateList,
        u = i.sceneryId,
        d = i.navigationBarId,
        f = {
          unionId: n,
          resourceId: u || "",
          shelfProductId: i.showProductId,
          navBarId: d || "",
          packageList: [{
            resourceId: u || "",
            policyId: i.showTicketId || "",
            ticketList: s.map((function(e, t) {
              return {
                resourceId: e.resourceId,
                policyId: r[t] || "",
                selectTravelDate: l[t] && "noCheck" !== l[t] ? l[t] : void 0
              }
            }))
          }],
          apiVersion: "1.0.1",
          ifNewOrderLimitModel: 1
        };
      c.default.getBookingNotesLpNew({
        params: f
      }, (function(t) {
        t && "200" == t.StateCode && t.Body && e.setData({
          unionNoticeCache: o({
            includeTicketList: a,
            ticketLength: s.length,
            islp: !0
          }, t.Body)
        })
      }))
    },
    openUnionNotice: function() {
      this.data.unionNoticeCache && (d.EventTrack.track(100174, {
        sceneProps: this.data.unionTicketData,
        sceneInfo: this.data.unionTicketRes
      }), this.triggerEvent("openBookinfo", this.data.unionNoticeCache))
    },
    showMore: function(e) {
      var t = e.currentTarget.dataset.ticketIndex,
        n = this.data.showMoreStateList;
      n[t] = !n[t], this.setData({
        showMoreStateList: n
      })
    },
    computedSumPrice: function() {
      for (var e = this.data, t = e.selectedDateList, n = e.selectedPolicyList, i = e.showDateList, s = e.unionTicketList, a = 0, o = 0; o < s.length; o++) {
        var c = s[o],
          r = 0;
        if (2 === c.priceType) {
          var u = c.packagePolicySettingVos && c.packagePolicySettingVos[0] || {},
            d = i[o] && i[o][0],
            f = d && d.priceList && d.priceList[0],
            h = f && f.focusAmount || 0;
          r = (u.copies || 1) * (h - (u.reducePrice || 0))
        } else {
          for (var p = n[o], y = t[o], L = c.packagePolicySettingVos || [], I = {}, g = 0; g < L.length; g++)
            if (L[g].policyId === p) {
              I = L[g];
              break
            } for (var k = i[o] || [], m = null, v = 0; v < k.length; v++)
            if (k[v].day === y) {
              m = k[v];
              break
            } var D = 0;
          if (m && m.priceList)
            for (var T = 0; T < m.priceList.length; T++)
              if (m.priceList[T].policyId === p) {
                D = m.priceList[T].focusAmount || 0;
                break
              } r = (I.copies || 1) * (D - (I.reducePrice || 0))
        }
        a = (0, l.add)(a, r)
      }
      this.setData({
        sumPrice: 0 > a ? 0 : a
      })
    },
    computedTextHeight: function() {
      var e = this,
        t = this.data,
        n = t.showMoreStateList,
        i = t.showMoreBtnList,
        s = (wx.getSystemInfoSync().pixelRatio, this.createSelectorQuery());
      s.select("#one-line").boundingClientRect((function(t) {
        if (t) {
          var s = t.height,
            a = e.createSelectorQuery();
          a.selectAll("#scrollContainer .hidden-text").boundingClientRect((function(t) {
            for (var a = 0; a < t.length; a++) t.length && t[a].height && t[a].height > 3 * s ? (i[a] = !0, n[a] = !1) : i[a] = !1;
            e.setData({
              showMoreBtnList: i,
              showMoreStateList: n
            })
          })), a.exec()
        }
      })), s.exec()
    },
    getSceneDetailVoList: function(e, t) {
      var n = this.data,
        i = n.showDateList,
        s = n.unionTicketList,
        a = n.selectConsumerList,
        o = n.ticketTitleList,
        c = i && i[e] && i[e][t];
      if (!c) return null;
      var r = c.details || [],
        l = null;
      if (s && s[e] && s[e].allConsumers && s[e].allConsumers.length > 1) {
        var u = r.findIndex((function(t) {
          return t && t.consumerId == a[e]
        }));
        u > -1 && (l = r[u] && r[u].sceneDetailVoList || null)
      } else l = r[0] && r[0].sceneDetailVoList || null;
      return l && Array.isArray(l) && l.length && (o[e] = l.map((function() {
        return []
      })), l.forEach((function(t, n) {
        o[e][n] = t.contentTypeName
      })), this.setData({
        ticketTitleList: o
      })), l
    },
    selectDateFn: function(e) {
      var t = this,
        n = "",
        i = 0;
      e && e.detail ? (n = e.detail.date, i = e.detail.ticketIndex) : (n = e.date, i = e.ticketIndex);
      var s = this.data,
        o = s.selectedDateList,
        c = s.unionTicketList,
        r = s.computedDateIndexList,
        l = s.unionTicketRes,
        u = s.selectedSceneList,
        d = s.unionDateList,
        f = s.dateLocation,
        p = s.selectConsumerList,
        y = s.showDateList,
        L = s.textTicketList,
        I = s.unionTicketSceneList,
        g = "",
        k = this.data.selectedPolicyList;
      if (0 === i || 0 !== o.length) {
        var m = null !== o[i];
        if (o.every((function(e) {
            return null === e
          })) && 0 !== i ? g = "请选择主票日期" : c[i].allConsumers.length > 1 && !p[i] && (g = "请选择人群"), g) return void wx.showToast({
          title: g,
          icon: "none",
          duration: 1500,
          mask: !1
        });
        if (0 == i) {
          if (0 == l.priceType)
            for (var v = function(e) {
                y[e] = d[e].filter((function(e) {
                  return e.day === n
                })), p[e] && c[e].allConsumers.length > 1 && (y[e] = y[e].filter((function(t) {
                  return t.details.some((function(t) {
                    return t.consumerId === p[e]
                  }))
                }))), y[e].length || (p[e] = null, L[e] = "", t.setData({
                  selectConsumerList: p,
                  textTicketList: L
                }))
              }, D = 1; D < c.length; D++) v(D);
          else if (1 == l.priceType && l.affectedDays >= 0) {
            var T = function(e) {
              if (y[e] = d[e].filter((function(e) {
                  var t = h.diffDays(e.day, n);
                  return t >= 0 && t < (l.affectedDays || 1)
                })), !y[e].length) return o[i] = null, t.setData({
                selectedDateList: o
              }), wx.showToast({
                title: "无可用联票日期，请切换其他日期使用",
                icon: "none",
                duration: 1500,
                mask: !1
              }), {
                v: void 0
              };
              if (p[e] && c[e].allConsumers.length > 1) {
                var s = y[e].filter((function(t) {
                  return t.details.some((function(t) {
                    return t.consumerId === p[e]
                  }))
                }));
                s.length ? y[e] = s : (p[e] = null, t.setData({
                  selectConsumerList: p
                }))
              }
            };
            for (D = 1; D < c.length; D++) {
              var S = T(D);
              if ("object" === (void 0 === S ? "undefined" : a(S))) return S.v
            }
          }
          var x = function(e) {
            var i = y[e].findIndex((function(e) {
              return e.day == n
            }));
            1 === y[e].length && 2 !== c[e].priceType ? (o[e] = y[e][0].day, c[e].selectIndex = 0, t.updateConsumerIndex(e), r[e] = i, i > -1 && (I[e] = t.getSceneDetailVoList(e, i))) : y[e].find((function(t) {
              return t.day === o[e]
            })) || "noCheck" === o[e] || (o[e] = null, Array.isArray(u[e]) && u[e].forEach((function(t, n) {
              u[e][n] = null
            })));
            if (Array.isArray(I[e]) && I[e].length && I[e].forEach((function(n, i) {
                u[e][i] === n.sceneInfos[0].showId && null !== u[e][i] && !0 !== u[e][i] || !n.sceneInfos.length || 1 != n.sceneInfos.length || (t.selectSceneFn({
                  selectShowId: n.sceneInfos[0].showId,
                  ticketIndex: e,
                  scIndex: i,
                  disable: !1,
                  consumerIndex: 0
                }), k = t.data.selectedPolicyList)
              })), "noCheck" == u[e] && 1 == c[e].allConsumers.length) {
              var s = y[e].find((function(e) {
                return e.day === n
              }));
              k[e] = s.details[0].policyId || null
            }
          };
          for (D = 1; D < y.length; D++) x(D)
        }
        if (!y[i].length) return void wx.showToast({
          title: "该日期暂无所选人群可订票型，请选择其他日期",
          icon: "none",
          duration: 1500,
          mask: !1
        });
        var C = y[i].findIndex((function(e) {
          return e.day == n
        }));
        if (C > -1 && (I[i] = this.getSceneDetailVoList(i, C)), this.updateConsumerIndex(i), r[i] = C, o[i] = n, c[i].selectIndex = C, y[i][C].details[0].sceneDetailVoList && 0 == y[i][C].details[0].sceneDetailVoList.length && p[i]) {
          var w = y[i][C].details,
            P = c[i].allConsumers.length > 1 ? w.find((function(e) {
              return e.consumerId == p[i]
            })) : w[0];
          if (!P) return void wx.showToast({
            title: "该日期暂无所选人群可订票型，请选择其他日期",
            icon: "none",
            duration: 1500,
            mask: !1
          });
          k[i] = P.policyId
        }
        this.onDateTextComputed(i, k), this.setData({
          showDateList: y,
          unionTicketList: c,
          computedDateIndexList: r,
          selectedDateList: o,
          selectedPolicyList: k,
          selectedSceneList: u,
          dateLocation: f,
          unionTicketSceneList: I
        }), I[i].length && I[i].forEach((function(e, n) {
          1 != e.sceneInfos.length || u[i][n] === e.sceneInfos[0].showId && null !== u[i] && !0 !== u[i] || t.selectSceneFn({
            selectShowId: e.sceneInfos[0].showId,
            ticketIndex: i,
            scIndex: n,
            disable: !1,
            consumerIndex: 0
          })
        })), this.scrollToNotChoose("date", i, m)
      }
    },
    updateConsumerIndex: function(e) {
      var t = this.data,
        n = t.unionTicketList,
        i = t.selectConsumerList,
        s = this.data.selectConsumerList[e],
        a = this.data.unionTicketList[e].allConsumers.findIndex((function(e) {
          return e.consumerId === s
        }));
      i.length < 2 ? n[e].consumerIndex = 0 : n[e].consumerIndex = a, this.setData({
        unionTicketList: n
      })
    },
    selectSceneFn: function(e) {
      var t = {};
      e && e.currentTarget && e.currentTarget.dataset ? t = e.currentTarget.dataset : "object" === (void 0 === e ? "undefined" : a(e)) && (t = e);
      var n = t,
        i = n.selectShowId,
        o = n.ticketIndex,
        c = n.scIndex,
        r = n.disable,
        l = (n.consumerIndex, this.data),
        u = (l.computedDateIndexList, l.showDateList),
        d = l.selectedPolicyList,
        f = l.unionTicketSceneList,
        p = this.data.policyCompareList,
        y = this.data.selectedSceneList;
      if (!Array.isArray(y[o]) || "noCheck" == y[o]) {
        var L = f[o],
          I = Array.isArray(L) ? L.length : 0;
        y[o] = Array.from({
          length: I
        }, (function() {
          return null
        }))
      }
      if (!r) {
        var g = y[o][c] !== i,
          k = f[o],
          m = (y[o][c] || null) === i;
        y[o][c] = m ? null : i, k.forEach((function(e) {
          e.sceneInfos.forEach((function(e) {
            e.isDisable = !1
          }))
        }));
        var v = [];
        k.forEach((function(e, t) {
          if (y[o][t]) {
            var n = e.sceneInfos.find((function(e) {
              return e.showId === y[o][t]
            }));
            v.push(n ? n.policyIds : null)
          } else v.push(null)
        })), v.forEach((function(e, t) {
          e && k.forEach((function(n, i) {
            i !== t && n.sceneInfos.forEach((function(t) {
              h.isSame(t.policyIds, e) || (t.isDisable = !0)
            }))
          }))
        }));
        var D = y[o].every((function(e) {
          return null !== e
        }));
        if (p = (p || []).map((function(e) {
            return e || []
          })), D) {
          var T = this.getFinalPolicyIdsFromData(o, !1);
          p[o] = T
        } else p[o] = [];
        var S = [].concat(s(this.data.minSelectedIndexList || [])),
          x = y[o].map((function(e, t) {
            return e ? t : null
          })).filter((function(e) {
            return null !== e
          }));
        S[o] = x.length ? Math.min.apply(Math, s(x)) : null;
        var C = [].concat(s(d || []));
        D && p[o] ? C[o] = String(p[o]) : C[o] = [], this.setData({
          showDateList: u,
          selectedSceneList: y,
          policyCompareList: p,
          minSelectedIndexList: S,
          selectedPolicyList: C
        }), this.scrollToNotChoose("scene", o, !g, c)
      }
    },
    selectConsumerFn: function(e) {
      var t = this,
        n = e.currentTarget.dataset,
        i = n.consumerId,
        s = n.ticketIndex,
        a = this.data,
        o = a.selectConsumerList,
        c = a.showDateList,
        r = a.unionDateList,
        l = a.unionTicketList,
        u = a.consumerDescList,
        d = a.selectedDateList,
        f = a.computedDateIndexList,
        p = a.unionTicketSceneList,
        y = a.selectedPolicyList,
        L = a.selectedSceneList,
        I = a.policyCompareList,
        g = a.unionTicketRes;
      o[s] = i;
      var k = l[s].limitCondition.find((function(e) {
        return e.crowdCategory === i
      }));
      u[s] = k;
      var m, v = o[s] !== i;
      if (!(m = 0 == s ? r[s].filter((function(e) {
          return e.details.some((function(e) {
            return e.consumerId === i
          }))
        })) : r[s].filter((function(e) {
          if (!e.details.some((function(e) {
              return e.consumerId === i
            }))) return !1;
          if (0 === g.priceType) return e.day === (d[s] && "noCheck" !== d[s] ? d[s] : d[0]);
          if (1 === g.priceType && g.affectedDays >= 0) {
            var t = h.diffDays(e.day, "noCheck" === d[0] ? d[s] : d[0]);
            return t >= 0 && t < (g.affectedDays || 1)
          }
          return !0
        }))).length) return wx.showToast({
        title: "该人群下没有可选择的日期,请选择其他人群",
        icon: "none"
      }), o[s] = null, void this.setData({
        selectConsumerList: o
      });
      1 == m.length && (d[s] = m[0].day), c[s] = m;
      var D = d[s];
      if (D) {
        var T = c[s].findIndex((function(e) {
          return e.day === D
        }));
        if (T > -1 && (p[s] = this.getSceneDetailVoList(s, T)), !l[s].allSceneInfos.typeName && !l[s].allSceneInfos.list.length && d[s]) {
          var S = c[s].find((function(e) {
            return e.day === d[s]
          }));
          if (S) {
            var x = S.details;
            y[s] = x.find((function(e) {
              return e.consumerId === o[s]
            })).policyId
          } else y[s] = null, d[s] = null
        }
      }
      if ((this.setData({
          selectConsumerList: o,
          showDateList: c,
          consumerDescList: u,
          unionTicketSceneList: p,
          selectedPolicyList: y,
          policyCompareList: I,
          selectedDateList: d
        }), this.updateConsumerIndex(s, i), l[s].allSceneInfos.list.length && D && (void 0 !== f[s] ? f[s] : c[s].findIndex((function(e) {
          return e.day === D
        }))), d[s] && "noCheck" !== o[s] && p[s].forEach((function(e, n) {
          1 != e.sceneInfos.length || L[s][n] === e.sceneInfos[0].showId && null !== L[s] && !0 !== L[s] || t.selectSceneFn({
            selectShowId: e.sceneInfos[0].showId,
            ticketIndex: s,
            scIndex: n,
            disable: !1,
            consumerIndex: 0
          })
        })), L[s] && L[s].length && Array.isArray(L[s])) && (L[s].every((function(e) {
          return null !== e
        })) || !y[s])) {
        var C = this.getFinalPolicyIdsFromData(s, !1);
        I[s] = C, y[s] = String(I[s])
      }
      this.onDateTextComputed(s, y), this.scrollToNotChoose("consumer", s, !v)
    },
    beforeGoPage: function() {
      var t = this;
      return i(e().mark((function n() {
        var s, a, o, r, l, u, f, h, p, y, L, I, g, k, m, v, D, T, S, x, C, w, P, b, N, V, A, E, U;
        return e().wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              if (s = t.data, a = s.selectedPolicyList, o = s.selectedDateList, r = s.selectedSceneList, l = s.unionTicketList, u = s.unionTicketRes, f = s.firstNullIndexes, h = s.unionDateList, p = s.allSet, y = s.unionTicketData, L = s.unionId, I = s.isShaking, g = s.unionTicketSceneList, k = s.selectConsumerList, m = s.ticketTitleList, v = t.data.goPageState, D = !1, T = y.sceneryId, d.EventTrack.track(100164, {
                  sceneProps: y,
                  sceneInfo: t.data.unionTicketRes
                }), p) {
                n.next = 36;
                break
              }
              S = "", x = "", C = 0;
            case 9:
              if (!(C < l.length)) {
                n.next = 31;
                break
              }
              if (null !== k[C]) {
                n.next = 16;
                break
              }
              return S = "请选择人群", x = "consumer-" + C, n.abrupt("break", 31);
            case 16:
              if (null !== o[C]) {
                n.next = 22;
                break
              }
              return S = "请选择日期", x = "date-" + C, n.abrupt("break", 31);
            case 22:
              if (!(Array.isArray(r[C]) && -1 !== r[C].indexOf(null) || g[C] && !r[C] || !0 === r[C])) {
                n.next = 28;
                break
              }
              return w = m[C][f.firstNullInSceneList[C][0]], P = t.getFirstUnselectedSceneName(C).firstUnselectedIndex, S = w ? "请选择" + w : "请选择场次", x = "scene-" + C + "-" + P, n.abrupt("break", 31);
            case 28:
              C++, n.next = 9;
              break;
            case 31:
              if (!S) {
                n.next = 36;
                break
              }
              return I ? (t.setData({
                isShaking: !1
              }), setTimeout((function() {
                t.setShake()
              }), 50)) : t.setShake(), wx.showToast({
                title: S,
                icon: "none",
                duration: 1500,
                mask: !1
              }), t.setData({
                noticeText: S,
                ticketLocation: x
              }), n.abrupt("return");
            case 36:
              return b = l.map((function(e, t) {
                var n = (e.copies || 1) > 1 ? (e.productName || "") + "x" + e.copies : e.productName || "",
                  i = "";
                if (2 === e.priceType && 1 !== e.priceStyleType)
                  if (2 === u.priceType) i = e.beginDate || "";
                  else if (1 == u.priceType) {
                  var s = u.affectedDays,
                    c = h[t].findIndex((function(e) {
                      return e.day === o[0]
                    }));
                  if (o[0] && e.packagePolicyPriceVos) {
                    var d = []; - 1 !== c && (d = 0 == s ? e.packagePolicyPriceVos[c] : e.packagePolicyPriceVos.slice(c, c + s)), i = d.length ? d[0].day || "" : e.beginDate || ""
                  }
                } else i = o[0] || e.beginDate || "";
                else i = o[t] && "noCheck" !== o[t] ? o[t] : "";
                var f, p = "",
                  y = [];
                if (2 === e.priceType) {
                  var L = e && e.packagePolicySettingVos && e.packagePolicySettingVos[0],
                    I = L && L.beginDate || "",
                    m = L && L.endDate || "",
                    v = L && L.policyUseDescVo && L.policyUseDescVo.ifTimeCanUse;
                  p = I + "至" + m + "有效" + (v ? "(除不可用日期)" : "")
                } else {
                  var D = h[t].find((function(e) {
                      return e.day === i
                    })),
                    T = D.details.findIndex((function(e) {
                      return e.consumerId === k[t]
                    }));
                  D && D.details[T] && D.details[T].sceneDetailVoList && Array.isArray(D.details[T].sceneDetailVoList) && D.details[T].sceneDetailVoList.length && D.details[T].sceneDetailVoList.forEach((function(e, n) {
                    var i = e.sceneInfos.find((function(e) {
                      return e.showId === r[t][n]
                    }));
                    i && (p += (0 !== n ? " | " : "") + i.content, y.push(i))
                  }))
                }
                var S = y.find((function(e) {
                  return 1 === e.needOutShowInfo
                }));
                f = S ? S.showId : Array.isArray(r[t]) && r[t][0] || "";
                var x = 0;
                if (2 === e.priceType) x = 3;
                else {
                  var C = l[t].packagePolicySettingVos.find((function(e) {
                    return e.policyId === a[t]
                  }));
                  x = !l[t].allSceneInfos.list.length && a[t] && C && 2 == C.priceStyleType ? 3 : e.allConsumers.length < 2 && (!Array.isArray(g[t]) || 0 === g[t].length) ? 1 : 2
                }
                return {
                  title: n,
                  policyId: a[t] || "",
                  resourceId: e.resourceId || "",
                  date: i,
                  showId: f,
                  showName: p,
                  type: x
                }
              })), N = [], V = [], a.forEach((function(e, t) {
                var n = l[t],
                  i = "",
                  s = "";
                if (2 === n.priceType && 1 !== n.priceStyleType)
                  if (s = n.packagePolicySettingVos[0].beginDate + "至" + n.packagePolicySettingVos[0].endDate + "有效" + (n.packagePolicySettingVos[0].policyUseDescVo.ifTimeCanUse ? "(除不可用日期)" : ""), 2 === u.priceType) i = n.packagePolicyPriceVos[0].day || n.beginDate || "";
                  else if (1 === u.priceType)
                  if (o[0]) {
                    var a = n.packagePolicyPriceVos.findIndex((function(e) {
                      return e.day === o[0]
                    }));
                    if (-1 !== a) {
                      var c = u.affectedDays || 1,
                        d = n.packagePolicyPriceVos.slice(a, a + c);
                      d.length && (i = d[0].day || "")
                    }
                  } else i = n.packagePolicyPriceVos[0].day || n.beginDate || "";
                else i = o[0] || n.packagePolicyPriceVos[0].day || n.beginDate || "";
                else i = o[t] && "noCheck" !== o[t] ? o[t] : "";
                if (N.push({
                    resourceId: T || "",
                    policyId: e || "",
                    qty: "1",
                    policyName: u.productName || "",
                    bookType: 1,
                    contactList: [],
                    travelDate: i || "",
                    sceneName: s || ""
                  }), i && h[t] && h[t].length > 0) {
                  var f = h[t].find((function(e) {
                    return e.day === o[t]
                  }));
                  f && f.selectPriceInfo && f.selectPriceInfo.needCheckStock && V.push({
                    resourceId: l[t].resourceId || "",
                    policyId: e || "",
                    shelfId: l[t].productId || "",
                    ifMainPolicy: 1,
                    productName: l[t].productName || "",
                    sessionId: r[t] || "",
                    travelDate: o[t] || "",
                    attributeName: "",
                    tickets: 1
                  })
                }
              })), A = !1, E = {
                bookMoblie: "",
                travelDate: "",
                unionId: L,
                resourceList: N
              }, n.next = 44, c.default.bookLimitCheck({
                params: E
              }, (function(e) {
                if (e && 200 === e.StateCode && e.Body && e.Body.length) {
                  var t = e.Body.find((function(e) {
                    return e.checkFailType && "" !== e.checkFailMsg
                  }));
                  if (t) return wx.showToast({
                    title: t.checkFailMsg,
                    icon: "none",
                    duration: 1500,
                    mask: !1
                  }), A = !0, void(v = !1)
                }
              }));
            case 44:
              if (!A) {
                n.next = 46;
                break
              }
              return n.abrupt("return");
            case 46:
              if (U = {
                  isLp: !0,
                  policyList: V
                }, wx.showLoading(), !V.length) {
                n.next = 53;
                break
              }
              return n.next = 51, c.default.policyStockCheck({
                params: U
              }, function() {
                var n = i(e().mark((function n(i) {
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        if (!i || 200 !== i.StateCode || !i.Body) {
                          e.next = 4;
                          break
                        }
                        i.Body.stockCheckSuccess ? (v = !0, D = !1) : (v = !1, wx.showToast({
                          title: "当前场次已售罄，请重新选择",
                          icon: "none"
                        })), e.next = 7;
                        break;
                      case 4:
                        return D = !1, v = !0, e.abrupt("return");
                      case 7:
                        wx.hideLoading();
                      case 8:
                      case "end":
                        return e.stop()
                    }
                  }), n, t)
                })));
                return function(e) {
                  return n.apply(this, arguments)
                }
              }());
            case 51:
              n.next = 54;
              break;
            case 53:
              v = !0;
            case 54:
              if (!D) {
                n.next = 56;
                break
              }
              return n.abrupt("return");
            case 56:
              wx.hideLoading(), t.setData({
                lpList: b
              }), t.data.allSet && (t.setData({
                selectedDateList: o,
                selectedSceneList: r
              }), v ? t.setData({
                goPageState: v
              }, (function() {
                t.triggerEvent("closeUnionSceneInofPop")
              })) : (t.initData(), wx.hideLoading()));
            case 59:
            case "end":
              return n.stop()
          }
        }), n, t)
      })))()
    },
    setShake: function() {
      var e = this;
      this.setData({
        isShaking: !0
      }), setTimeout((function() {
        e.setData({
          isShaking: !1
        })
      }), 2e3)
    },
    goPage: function() {
      var e = this.data,
        t = e.unionTicketData,
        n = (e.unionTicketRes, e.unionTicketList, e.lpList),
        i = e.unionId,
        s = e.refId,
        a = e.selectConsumerList,
        o = this.data,
        c = o.selectedDateList,
        l = o.selectedSceneList,
        u = t.sceneryId,
        d = t.showTicketId,
        p = t.productId,
        y = t.sceneryName,
        L = t.navigationBarId,
        I = t.titleName;
      l = l.map((function(e) {
        return "noCheck" === e ? null : e
      }));
      var g = {
          sid: u,
          wxxcxUnionId: i,
          saleResourceId: u || "",
          policyId: d || "",
          shelfId: p,
          navigationBarId: L,
          lpList: JSON.stringify(n),
          selectedInfo: JSON.stringify({
            selectedDate: c,
            selectedScene: l,
            selectedConsumer: a
          }),
          refId: s || "",
          ch: r.default.getNewCh(),
          titleName: I || "",
          sceneryName: y || ""
        },
        k = f + "ticketfun/order?";
      Object.keys(g).forEach((function(e) {
        k += e + "=" + encodeURIComponent(g[e]) + "&"
      })), k = k.slice(0, -1), k = h.renderGZHLink(k);
      var m = "/page/home/webview/webview?src=" + (k = "" + encodeURIComponent(k)) + "&needSectoken=1&hideShare=1&isRdUserld=1";
      r.default.go({
        url: m
      })
    },
    afterleave: function() {
      this.data.goPageState && this.goPage(), this.triggerEvent("afterleave")
    },
    openPeoplePop: function(e) {
      var t = e.currentTarget.dataset.item;
      this.triggerEvent("showPeopleIntroPop", {
        data: [t]
      })
    },
    getFirstUnselectedSceneName: function(e) {
      var t = this.data,
        n = t.selectedSceneList,
        i = t.unionTicketSceneList;
      if (!Array.isArray(n[e])) return "";
      var s = n[e].indexOf(null);
      return -1 !== s && (!(!i[e] || !i[e][s]) && {
        name: i[e][s].contentTypeName || "",
        firstUnselectedIndex: s
      })
    },
    getFinalPolicyIdsFromData: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = this.data,
        i = n.unionTicketSceneList,
        s = n.selectedSceneList,
        a = i[e] || [],
        o = [];
      if (a.forEach((function(t, n) {
          var i = null;
          if (s[e] && s[e][n] && (i = s[e][n]), i) {
            var a = t.sceneInfos.find((function(e) {
              return e.showId === i
            }));
            a && o.push(a.policyIds)
          }
        })), o.length !== a.length) return t ? [] : null;
      var c = h.getIntersectionList.apply(h, o);
      return c && 0 !== c.length ? c[0] : t ? [] : null
    },
    onDateTextComputed: function(e, t) {
      var n = this.data,
        i = n.unionTicketList,
        s = n.textTicketList,
        a = n.selectedDateList,
        o = n.selectConsumerList;
      a[e] && "noCheck" != o[e] && a[e] && "noCheck" != a[e] && (i.forEach((function(n, a) {
        if ("" === s[e] || s[e]) {
          var o = i[e].packagePolicySettingVos.find((function(n) {
            return n.policyId === t[e]
          }));
          o && 2 == o.priceStyleType ? s[e] = " 使用有效期:" + o.policyUseDescVo.termOfValidity + (o.policyUseDescVo.timeDesc ? ", " + o.policyUseDescVo.timeDesc : "") + (o.policyUseDescVo.closedTimeDesc ? ", " + o.policyUseDescVo.closedTimeDesc : "") : s[e] = ""
        }
      })), this.setData({
        textTicketList: s
      }))
    },
    handlePreview: function(e) {
      var t = e.currentTarget.dataset.item.showUrl;
      wx.previewImage({
        current: t,
        urls: [t],
        indicator: "default",
        loop: !1,
        success: function() {},
        fail: function() {},
        complete: function() {}
      })
    }
  }
});