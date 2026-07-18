var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function n(o, c) {
        try {
          var s = t[o](c),
            a = s.value
        } catch (e) {
          return void i(e)
        }
        return s.done ? void e(a) : Promise.resolve(a).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (e[n] = i[n])
    }
    return e
  },
  o = require("../../../../utils/proxy.js"),
  c = t(require("../../../../utils/api.js")),
  s = t(require("../../../../utils/util")),
  a = t(require("../../../../utils/navigation")),
  r = require("../../../../utils/calculator.js"),
  l = require("../../../../utils/config"),
  u = require("../../../../track/eventTrack");
(0, o.$Component)({
  properties: {
    unionScenePopVisible: {
      type: Boolean,
      value: !1
    },
    unionSceneTicketsData: {
      type: Object,
      value: {}
    }
  },
  data: {
    rpx2px: .5,
    scrollHeight: 0,
    allSelected: !1,
    popTips: "",
    showSkeleton: !0,
    ticketList: [],
    dateList: [],
    holidaySettings: {},
    dateTitle: "",
    isDifferentType: !1,
    initSceneList: [],
    hasScene: !1,
    initSceneName: "",
    sceneName: "",
    sceneList: [],
    selectDate: "",
    selectSceneList: [],
    selectSceneNameList: [],
    selectPolicyIdList: [],
    showCollapseList: [],
    collapseList: [],
    allSkuList: [],
    showSkuList: [],
    selectSkuNumList: [],
    priceAll: 0,
    salePriceAll: 0,
    focusAmount: "--",
    discountInfo: {},
    bookNoticeInfos: {},
    dateSceneLocation: ""
  },
  packagePolicyId: "",
  resourceId: "",
  productId: "",
  otherPolicyList: [],
  scrollHeightInterval: null,
  enterTime: 0,
  urlLimitLength: 0,
  bookInfoLoading: !1,
  lifetimes: {
    attached: function() {
      this.initSceneInfoUnion(), this.initScreenData()
    },
    ready: function() {
      var e = this;
      setTimeout((function() {
        var t = e.createSelectorQuery(),
          i = [".all-content", ".content-top", ".content-bottom"];
        i.forEach((function(e) {
          t.select(e).boundingClientRect()
        })), e.scrollHeightInterval && (clearInterval(e.scrollHeightInterval), e.scrollHeightInterval = null), e.scrollHeightInterval = setInterval((function() {
          t.exec((function(t) {
            if (t && t.length === i.length) {
              var n = t.filter((function(e) {
                return !(!e || !e.height)
              }));
              if (n && n.length === i.length) {
                clearInterval(e.scrollHeightInterval), e.scrollHeightInterval = null;
                var o = t[0].height - t[1].height - t[2].height;
                e.setData({
                  scrollHeight: parseFloat(o.toFixed(1))
                })
              }
            }
          }))
        }), 500), setTimeout((function() {
          e.scrollHeightInterval && (clearInterval(e.scrollHeightInterval), e.scrollHeightInterval = null)
        }), 5e3)
      }), 1e3)
    }
  },
  methods: {
    initScreenData: function() {
      var e = wx.getSystemInfoSync();
      this.setData({
        rpx2px: e.windowWidth / 750
      })
    },
    initSceneInfoUnion: function() {
      var e = this,
        t = this.data.unionSceneTicketsData,
        i = t.resourceId,
        n = t.navigationBarId,
        o = t.productId,
        a = t.showTicketId,
        r = t.selectDate,
        l = {
          resourceId: i,
          navBarId: n,
          productId: o,
          packagePolicyId: a
        };
      c.default.getCityPassPriceList({
        params: l
      }, (function(t) {
        if (t && 200 === t.StateCode && t.Body) {
          var i = t.Body,
            n = i.saleDays,
            o = i.policyList,
            c = i.holidayDesSetting,
            a = i.otherCombinationPolicy,
            l = i.policyShortId,
            d = i.resourceId,
            f = i.productId,
            h = i.citypassUrlLength;
          e.packagePolicyId = l || "", e.resourceId = d || "", e.productId = f || "", e.otherPolicyList = a || [], e.urlLimitLength = h ? parseInt(h) : 0;
          var p = o.map((function(e) {
              return e.resourceName
            })).join("+"),
            m = o.some((function(e) {
              return 2 === e.priceType
            })) && o.some((function(e) {
              return 1 === e.priceType
            }));
          m && (p = o.find((function(e) {
            return 1 === e.priceType
          })).resourceName);
          var I = n.length ? [n[0].afterCombinationPolicyInfo].concat(e.otherPolicyList) : e.otherPolicyList,
            k = o.find((function(e) {
              return e.allSceneInfos && e.allSceneInfos.showList && e.allSceneInfos.showList.length
            }));
          if (e.setData({
              showSkeleton: !1,
              allSkuList: I,
              showSkuList: JSON.parse(JSON.stringify(I)),
              selectSkuNumList: I.map((function(e, t) {
                return 0 === t && e.minTicket || 0
              })),
              ticketList: o,
              dateList: n.map((function(e) {
                return s.default.formatUnionCalendarDate(e)
              })),
              holidaySettings: c || {},
              isDifferentType: m,
              dateTitle: p,
              initSceneList: o.map((function(e) {
                return e.allSceneInfos && e.allSceneInfos.showList && e.allSceneInfos.showList.length ? e.allSceneInfos : null
              })),
              hasScene: o.some((function(e) {
                return e.allSceneInfos && e.allSceneInfos.showList && e.allSceneInfos.showList.length
              })),
              initSceneName: k ? k.allSceneInfos.typeName : ""
            }, (function() {
              e.enterTime = Date.now(), wx.nextTick((function() {
                var t = e.createSelectorQuery();
                t.selectAll(".term-desc-box").boundingClientRect(), t.selectAll(".term-desc").boundingClientRect(), t.exec((function(t) {
                  if (t && t.length > 1) {
                    var i = [];
                    t[0].forEach((function(e, n) {
                      e.height < t[1][n].height ? i.push(!0) : i.push(!1)
                    })), e.setData({
                      showCollapseList: i,
                      collapseList: i.map((function(e) {
                        return !1
                      }))
                    })
                  }
                }))
              }))
            })), e.data.hasScene && u.EventTrack.track(100992, {
              sceneName: e.data.initSceneName
            }), r) e.data.dateList.find((function(e) {
            return e.buildDate === r
          })) && e.selectDateFn({
            detail: r
          });
          else 1 === e.data.dateList.length && e.selectDateFn({
            detail: e.data.dateList[0].buildDate
          });
          e.updateHintText()
        }
      }))
    },
    selectDateFn: function(e) {
      var t = e && e.detail ? e.detail : e,
        i = this.data,
        o = i.dateList,
        c = i.selectDate,
        s = i.ticketList,
        a = i.selectSceneList,
        r = i.selectSceneNameList,
        l = i.selectPolicyIdList,
        u = i.focusAmount,
        d = i.priceAll,
        f = i.salePriceAll,
        h = i.selectSkuNumList,
        p = i.discountInfo,
        m = i.showSkuList;
      if (t !== c) {
        var I = [];
        s.forEach((function(e) {
          var i = null,
            n = e.dayList.find((function(e) {
              return e.day === t
            }));
          n && n.details && n.details.length && (i = n.details[0].sceneDetailVoList && n.details[0].sceneDetailVoList.length ? n.details[0].sceneDetailVoList[0] : null), I.push(i)
        }));
        var k = a.slice(),
          S = r.slice();
        a.find((function(e) {
          return !!e
        })) ? a.forEach((function(e, t) {
          e && I[t] && I[t].sceneInfos && I[t].sceneInfos.find((function(t) {
            return t.showId === e
          })) ? (k[t] = e, S[t] = I[t].sceneInfos.find((function(t) {
            return t.showId === e
          })).content || null) : (k[t] = null, S[t] = null)
        })) : I.forEach((function(e, t) {
          k[t] = null, S[t] = null
        })), I.forEach((function(e, t) {
          !k[t] && e && e.sceneInfos && 1 === e.sceneInfos.length && (k[t] = e.sceneInfos[0].showId, S[t] = e.sceneInfos[0].content || null)
        }));
        var y = o.find((function(e) {
            return e.buildDate === t
          })),
          L = y ? y.afterCombinationPolicyInfo : null,
          g = I.filter((function(e) {
            return !!e
          })).length,
          w = k.filter((function(e) {
            return !!e
          })).length,
          v = l.slice();
        g === w && (v = [], s.forEach((function(e) {
          var i = null,
            n = e.dayList.find((function(e) {
              return e.day === t
            }));
          n && n.details && n.details.length && (i = n.details[0].policyId || null), v.push(i)
        })));
        var P = L ? JSON.parse(JSON.stringify(m)).map((function(e, t) {
            return 0 === t ? n({}, L, {
              showSkuPrice: e.salePrice
            }) : e
          })) : JSON.parse(JSON.stringify(m)).slice(0, -1),
          N = I.find((function(e) {
            return !!e
          }));
        this.setData({
          selectDate: t,
          allSelected: g === w,
          focusAmount: g !== w ? "--" : u,
          priceAll: g !== w ? "0" : d,
          salePriceAll: g !== w ? "0" : f,
          discountInfo: g !== w ? {} : p,
          sceneList: I,
          hasScene: !!I.find((function(e) {
            return e && e.sceneInfos && e.sceneInfos.length
          })),
          sceneName: N ? N.contentTypeName : "",
          selectSceneList: k,
          selectSceneNameList: S,
          allSkuList: P,
          selectSkuNumList: g !== w ? P.map((function(e, t) {
            return 0 === t && e.minTicket || 0
          })) : h,
          showSkuList: JSON.parse(JSON.stringify(P)),
          selectPolicyIdList: v
        }), this.updateHintText(), g === w && this.updateSkuList(), this.updateScrollLocation()
      }
    },
    selectSceneFn: function(e) {
      var t = e.currentTarget.dataset,
        i = t.index,
        n = t.item,
        o = this.data,
        c = o.ticketList,
        s = o.sceneList,
        a = o.selectDate,
        r = o.selectSceneList,
        l = o.selectSceneNameList,
        u = o.selectPolicyIdList,
        d = o.allSkuList,
        f = o.showSkuList,
        h = o.focusAmount,
        p = o.priceAll,
        m = o.salePriceAll,
        I = o.selectSkuNumList,
        k = o.discountInfo;
      r[i] === n.showId ? (r[i] = null, l[i] = null) : (r[i] = n.showId, l[i] = n.content || null);
      var S = s.filter((function(e) {
          return !!e
        })).length,
        y = r.filter((function(e) {
          return !!e
        })).length,
        L = u.slice();
      S === y && (L = [], c.forEach((function(e) {
        var t = null,
          i = e.dayList.find((function(e) {
            return e.day === a
          }));
        i && i.details && i.details.length && (t = i.details[0].policyId || null), L.push(t)
      }))), this.setData({
        selectSceneList: r,
        selectSceneNameList: l,
        allSelected: S === y,
        focusAmount: S !== y ? "--" : h,
        priceAll: S !== y ? "0" : p,
        salePriceAll: S !== y ? "0" : m,
        discountInfo: S !== y ? {} : k,
        selectSkuNumList: S !== y ? d.map((function(e, t) {
          return 0 === t && e.minTicket || 0
        })) : I,
        showSkuList: S !== y ? JSON.parse(JSON.stringify(d)) : f,
        selectPolicyIdList: L
      }), this.updateHintText(), S === y && this.updateSkuList(), this.updateScrollLocation()
    },
    updateSkuList: function() {
      var e = this,
        t = this.data,
        i = t.ticketList,
        o = t.selectDate,
        s = t.selectSceneList,
        a = t.selectSceneNameList,
        r = t.selectPolicyIdList,
        l = t.unionSceneTicketsData,
        u = t.allSkuList,
        d = t.showSkuList,
        f = t.selectSkuNumList,
        h = {
          resourceId: l.resourceId,
          barId: l.navigationBarId,
          productId: l.productId,
          travelDate: o,
          usedPolicyList: i.map((function(t, i) {
            return {
              packagePolicyId: e.packagePolicyId,
              packageResourceId: e.resourceId,
              resourceId: t.resourceId,
              policyId: r[i] ? r[i] : void 0,
              sessionId: s[i] ? s[i] : void 0,
              sessionName: a[i] ? a[i] : void 0
            }
          }))
        };
      c.default.getCityPassRecommend({
        params: h
      }, (function(t) {
        if (t && 200 === t.StateCode && t.Body) {
          var i = t.Body.cityPassPriceInfos || [],
            o = d.slice(),
            c = f.slice();
          o.forEach((function(e, t) {
            var s = 0 === t ? e : i.find((function(t) {
              return t.consumerShowName === e.consumerShowName
            }));
            s ? (o[t] = n({}, s, {
              showSkuPrice: o[t].salePrice
            }), c[t] && (e.minTicket && c[t] < e.minTicket && (c[t] = e.minTicket), e.maxTicket && c[t] > e.maxTicket && (c[t] = e.maxTicket), e.minTicket || e.maxTicket || (c[t] = 0))) : (o[t].disabled = !0, o[t].showSkuPrice = void 0, c[t] = 0)
          }));
          var s = e.calcPrice(o, c),
            a = s.price,
            r = s.salePrice;
          e.setData({
            showSkuList: o,
            selectSkuNumList: c,
            priceAll: a,
            salePriceAll: r
          })
        } else {
          var l = JSON.parse(JSON.stringify(u)),
            h = u.map((function(e, t) {
              return 0 === t && e.minTicket || 0
            })),
            p = e.calcPrice(u, h),
            m = p.price,
            I = p.salePrice;
          e.setData({
            showSkuList: l.map((function(e, t) {
              return 0 === t ? e : n({}, e, {
                disabled: !0,
                showSkuPrice: void 0
              })
            })),
            selectSkuNumList: h,
            priceAll: m,
            salePriceAll: I
          })
        }
        e.updateDiscount(), e.updateBookInfo()
      }))
    },
    updateDiscount: function() {
      var e = this,
        t = this.data,
        i = t.ticketList,
        o = t.selectDate,
        s = t.selectPolicyIdList,
        a = t.unionSceneTicketsData,
        l = t.showSkuList,
        u = t.selectSkuNumList,
        d = (t.focusAmount, t.priceAll),
        f = t.salePriceAll,
        h = a.resourceId,
        p = a.unionId,
        m = [];
      l.filter((function(e, t) {
        return (0 === t || !e.disabled) && u[t]
      })).forEach((function(t, n) {
        m = 0 === n ? m.concat(i.map((function(i, c) {
          return {
            packagePolicyId: e.packagePolicyId,
            mainPolicy: 1,
            beginDate: o,
            endDate: o,
            copies: u.filter((function(e) {
              return !!e
            }))[n],
            resourceId: i.resourceId,
            policyId: s[c] ? s[c] : void 0,
            policyShowName: "" + i.resourceName + t.consumerShowName
          }
        }))) : m.concat(t.packagePolicyList.map((function(e, c) {
          return {
            packagePolicyId: e.packagePolicyId,
            mainPolicy: 0,
            beginDate: o,
            endDate: o,
            copies: u.filter((function(e) {
              return !!e
            }))[n],
            resourceId: e.resourceId,
            policyId: e.policyId,
            policyShowName: "" + i[c].resourceName + t.consumerShowName
          }
        })))
      }));
      var I = {
        unionId: p,
        resourceId: h,
        sourceFrom: 1,
        saleChannel: 220303,
        resourceInfos: m
      };
      c.default.frontPromotionDiscountInfos({
        params: I
      }, (function(t) {
        if (t && 200 === t.StateCode && t.Body && t.Body.promotionShowInfo && t.Body.promotionShowInfo.useReduceAmount) {
          var i = !1,
            o = JSON.parse(JSON.stringify(l));
          t.Body.promotionShowInfo && t.Body.promotionShowInfo.saleInfo && t.Body.promotionShowInfo.saleInfo.length && (i = !0, o.forEach((function(i, n) {
            var o = t.Body.promotionShowInfo.saleInfo.filter((function(t) {
              return t.packagePolicyId === (0 === n ? e.packagePolicyId : i.policyShortId)
            }));
            i.showSkuPrice = 2 === o.length ? (0, r.add)(o[0].singleSalePrice, o[1].singleSalePrice) : i.salePrice
          }))), e.setData({
            showSkuList: i ? o : l,
            discountInfo: t.Body,
            focusAmount: t.Body.promotionShowInfo && t.Body.promotionShowInfo.useReduceAmount ? (0, r.sub)(d, t.Body.promotionShowInfo.useReduceAmount) : f
          })
        } else {
          var c = l.map((function(e) {
              return n({}, e, {
                showSkuPrice: e.salePrice
              })
            })),
            s = e.calcPrice(c, u),
            a = s.price,
            h = s.salePrice;
          e.setData({
            showSkuList: c,
            discountInfo: {},
            priceAll: a,
            salePriceAll: h,
            focusAmount: h
          })
        }
      }))
    },
    updateBookInfo: function() {
      var e = this,
        t = this.data,
        i = t.unionSceneTicketsData,
        n = t.selectDate,
        o = t.selectPolicyIdList,
        s = t.showSkuList,
        a = t.selectSkuNumList,
        r = t.ticketList,
        l = i.resourceId,
        u = i.navigationBarId,
        d = i.productId,
        f = i.unionId;
      this.bookInfoLoading = !0;
      var h = [];
      s.filter((function(e, t) {
        return (0 === t || !e.disabled) && a[t]
      })).forEach((function(t, i) {
        0 === i ? h.push({
          resourceId: e.resourceId,
          policyId: e.packagePolicyId,
          ticketList: r.map((function(e, t) {
            return {
              resourceId: e.resourceId,
              policyId: o[t] ? o[t] : void 0,
              selectTravelDate: n
            }
          }))
        }) : h.push({
          resourceId: t.resourceId,
          policyId: t.policyShortId,
          ticketList: t.packagePolicyList.map((function(e, t) {
            return {
              resourceId: e.resourceId,
              policyId: e.policyId,
              selectTravelDate: n
            }
          }))
        })
      }));
      var p = {
        navBarId: u,
        shelfProductId: d,
        resourceId: l,
        memberId: f,
        packageList: h,
        ifNewOrderLimitModel: 1
      };
      c.default.getBookingNotesLpNew({
        params: p
      }, (function(t) {
        t && 200 === t.StateCode && t.Body ? e.setData({
          bookNoticeInfos: t.Body
        }) : e.setData({
          bookNoticeInfos: {}
        }), e.bookInfoLoading = !1
      }))
    },
    calcPrice: function(e, t) {
      var i = 0,
        n = 0;
      return t.forEach((function(t, o) {
        t && (i = (0, r.add)(i, (0, r.mul)(t, e[o].showPrice)), n = (0, r.add)(n, (0, r.mul)(t, e[o].showSkuPrice || 0 === e[o].showSkuPrice ? e[o].showSkuPrice : e[o].salePrice)))
      })), {
        price: i,
        salePrice: n
      }
    },
    changeTicketNumFn: wx.tcUtil.debounce((function(e) {
      var t = e.currentTarget.dataset,
        i = t.type,
        n = t.index;
      if (this.selectTipFn({
          currentTarget: {
            dataset: {
              type: "all"
            }
          }
        })) {
        var o = this.data,
          c = o.selectSkuNumList,
          s = o.showSkuList,
          a = c.slice(),
          r = s[n];
        if (r.minTicket || r.maxTicket) {
          "minus" === i ? a[n] > (0 === n ? r.minTicket : 0) ? a[n] = a[n] <= r.minTicket ? 0 : a[n] - 1 : 0 === n && wx.showToast({
            title: "最少需订" + r.minTicket + "份",
            icon: "none"
          }) : "plus" === i && (a[n] < r.maxTicket ? a[n] = a[n] < r.minTicket ? r.minTicket : a[n] + 1 : wx.showToast({
            title: "最多可订" + r.maxTicket + "份",
            icon: "none"
          }));
          var l = this.calcPrice(this.data.showSkuList, a),
            u = l.price,
            d = l.salePrice;
          this.setData({
            selectSkuNumList: a,
            priceAll: u,
            salePriceAll: d
          }), JSON.stringify(a) !== JSON.stringify(c) && this.updateDiscount(), a.filter((function(e) {
            return !!e
          })).length !== c.filter((function(e) {
            return !!e
          })).length && this.updateBookInfo()
        }
      }
    }), 200),
    numBlurFn: function(e) {
      var t = e.currentTarget.dataset.index,
        i = parseInt(e.detail.value || "0"),
        n = this.data,
        o = n.selectSkuNumList,
        c = n.showSkuList[t],
        s = o.slice();
      if (c.minTicket || c.maxTicket) {
        i < (0 === t ? c.minTicket : 0) ? (0 === t && wx.showToast({
          title: "最少需订" + c.minTicket + "份",
          icon: "none"
        }), s[t] = 0 === t ? c.minTicket : 0) : i > c.maxTicket ? (wx.showToast({
          title: "最多可订" + c.maxTicket + "份",
          icon: "none"
        }), s[t] = c.maxTicket) : s[t] = i, i > 0 && i < c.minTicket && (wx.showToast({
          title: "最少需订" + c.minTicket + "份",
          icon: "none"
        }), s[t] = c.minTicket);
        var a = this.calcPrice(this.data.showSkuList, s),
          r = a.price,
          l = a.salePrice;
        this.setData({
          selectSkuNumList: s,
          priceAll: r,
          salePriceAll: l
        }), JSON.stringify(s) !== JSON.stringify(o) && this.updateDiscount(), s.filter((function(e) {
          return !!e
        })).length !== o.filter((function(e) {
          return !!e
        })).length && this.updateBookInfo()
      }
    },
    selectTipFn: function(e) {
      var t = this,
        i = e.currentTarget.dataset.type,
        n = this.data,
        o = n.selectDate,
        c = n.sceneList,
        s = n.selectSceneList,
        a = n.sceneName;
      return "date" !== i && "all" !== i || o ? c.filter((function(e) {
        return !!e
      })).length === s.filter((function(e) {
        return !!e
      })).length || (this.setData({
        tipsAnimation: "scene",
        dateSceneLocation: "scene-location"
      }), wx.showToast({
        title: "请选择" + a,
        icon: "none",
        duration: 2e3
      }), setTimeout((function() {
        t.setData({
          tipsAnimation: ""
        })
      }), 2e3), !1) : (this.setData({
        tipsAnimation: "date",
        dateSceneLocation: "date-location"
      }), wx.showToast({
        title: "请选择使用日期",
        icon: "none",
        duration: 2e3
      }), setTimeout((function() {
        t.setData({
          tipsAnimation: ""
        })
      }), 2e3), !1)
    },
    updateHintText: function() {
      var e = this.data,
        t = e.selectDate,
        i = e.initSceneList,
        n = e.sceneList,
        o = e.selectSceneList,
        c = e.sceneName,
        s = [];
      if (t || s.push("使用日期"), t) {
        n.filter((function(e) {
          return !!e
        })).length !== o.filter((function(e) {
          return !!e
        })).length && s.push(c)
      } else {
        var a = i.find((function(e) {
          return !!e
        }));
        a && a.typeName && s.push(a.typeName)
      }
      s.length && this.setData({
        popTips: this.setChooseHintText(s)
      })
    },
    setChooseHintText: function(e) {
      var t = this.data.unionSceneTicketsData,
        i = "请选择",
        n = "",
        o = "";
      return t && "bookNotice" === t.fromType && (i = "请先选择", n = "后查看须知"), e.forEach((function(t, i) {
        0 === i ? o += t : o = i === e.length - 1 ? o + "和" + t : o + "、" + t
      })), i + o + n
    },
    clickClose: function() {
      this.triggerEvent("closeScenePopUnion"), u.EventTrack.track(100995, {
        hasSelected: !!this.data.selectDate,
        passTime: Date.now() - this.enterTime
      })
    },
    afterLeave: function() {
      "function" == typeof this.runGoPage && (this.runGoPage(), this.runGoPage = null), this.triggerEvent("afterLeave")
    },
    goPage: function() {
      var t = this;
      return i(e().mark((function n() {
        var o, r, d, f, h, p, m, I, k, S, y, L, g, w, v, P, N, T, D, b, x, A, C, B;
        return e().wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              if (!t.selectTipFn({
                  currentTarget: {
                    dataset: {
                      type: "all"
                    }
                  }
                })) {
                n.next = 31;
                break
              }
              return o = t.data, r = o.ticketList, d = o.selectDate, f = o.selectPolicyIdList, h = o.unionSceneTicketsData, p = o.showSkuList, m = o.selectSkuNumList, I = o.selectSceneList, k = o.selectSceneNameList, S = o.discountInfo, y = h.resourceId, L = h.unionId, g = h.navigationBarId, w = h.refId, v = h.titleName, P = h.sceneryName, N = [], T = [], p.filter((function(e, t) {
                return (0 === t || !e.disabled) && m[t]
              })).forEach((function(e, t) {
                0 === t ? (N = N.concat(r.map((function(i, n) {
                  return {
                    resourceId: i.resourceId,
                    policyId: f[n] ? f[n] : void 0,
                    qty: m.filter((function(e) {
                      return !!e
                    }))[t],
                    policyName: e.consumerShowName,
                    bookType: 1,
                    contactList: [],
                    travelDate: d
                  }
                }))), r.forEach((function(i, n) {
                  var o = i.dayList.find((function(e) {
                    return e.day === d
                  }));
                  o && o.priceList && o.priceList.length && o.priceList[0].needCheckRealTimeStock && T.push({
                    resourceId: i.resourceId,
                    policyId: f[n] ? f[n] : void 0,
                    shelfId: e.productId,
                    ifMainPolicy: 1,
                    productName: e.productName,
                    sessionId: I[n],
                    travelDate: d,
                    attributeName: "",
                    tickets: m.filter((function(e) {
                      return !!e
                    }))[t]
                  })
                }))) : (N = N.concat(e.packagePolicyList.map((function(i, n) {
                  return {
                    resourceId: i.resourceId,
                    policyId: i.policyId,
                    qty: m.filter((function(e) {
                      return !!e
                    }))[t],
                    policyName: e.consumerShowName,
                    bookType: 1,
                    contactList: [],
                    travelDate: d
                  }
                }))), e.packagePolicyList.forEach((function(i, n) {
                  i.needCheckRealTimeStock && T.push({
                    resourceId: i.resourceId,
                    policyId: i.policyId,
                    shelfId: e.productId,
                    ifMainPolicy: 0,
                    productName: e.productName,
                    sessionId: i.sessionId,
                    travelDate: d,
                    attributeName: "",
                    tickets: m.filter((function(e) {
                      return !!e
                    }))[t]
                  })
                })))
              })), u.EventTrack.track(100987, {
                unionProps: h,
                passTime: Date.now() - t.enterTime,
                hasDiscount: !(!S.promotionShowInfo || !S.promotionShowInfo.useReduceAmount),
                ticketInfos: p.filter((function(e, t) {
                  return (0 === t || !e.disabled) && m[t]
                })).map((function(e, t) {
                  return "" + e.consumerShowName + m.filter((function(e) {
                    return !!e
                  }))[t]
                })).join("&")
              }), D = {
                bookMoblie: "",
                travelDate: "",
                unionId: L,
                resourceList: N
              }, b = !1, n.next = 12, c.default.bookLimitCheck({
                params: D
              }, (function(e) {
                if (e && 200 === e.StateCode && e.Body && e.Body.length) {
                  var t = e.Body.find((function(e) {
                    return e.checkFailType && "" !== e.checkFailMsg
                  }));
                  t && (wx.showToast({
                    title: t.checkFailMsg,
                    icon: "none",
                    duration: 1500,
                    mask: !1
                  }), b = !0)
                }
              }));
            case 12:
              if (!b) {
                n.next = 14;
                break
              }
              return n.abrupt("return");
            case 14:
              if (!T.length) {
                n.next = 25;
                break
              }
              return x = {
                isLp: !0,
                policyList: T
              }, wx.showLoading(), n.next = 19, c.default.policyStockCheck({
                params: x
              });
            case 19:
              if (A = n.sent, wx.hideLoading(), !A || 200 !== A.StateCode || !A.Body) {
                n.next = 25;
                break
              }
              if (A.Body.stockCheckSuccess) {
                n.next = 25;
                break
              }
              return wx.showToast({
                title: "当前选择已售罄，请重新选择",
                icon: "none"
              }), n.abrupt("return");
            case 25:
              C = [], B = [], p.forEach((function(e, t) {
                0 !== t && e.disabled || B.push(m[t])
              })), p.filter((function(e, t) {
                return 0 === t || !e.disabled
              })).forEach((function(e, i) {
                0 === i ? C.push({
                  resourceId: t.resourceId,
                  policyId: t.packagePolicyId,
                  shelfId: t.productId,
                  hasMainPackagePolicy: 1,
                  inputNum: B[i],
                  crowdName: e.consumerShowName,
                  selectList: r.map((function(e, t) {
                    return {
                      resourceId: e.resourceId,
                      policyId: f[t] ? f[t] : void 0,
                      title: e.resourceName,
                      type: 2 === e.priceType ? 3 : 1,
                      date: d,
                      showId: I[t],
                      showName: k[t]
                    }
                  }))
                }) : C.push({
                  resourceId: e.resourceId,
                  policyId: e.policyShortId,
                  shelfId: e.productId,
                  hasMainPackagePolicy: 0,
                  inputNum: B[i],
                  crowdName: e.consumerShowName,
                  selectList: e.packagePolicyList.map((function(e, t) {
                    return {
                      resourceId: e.resourceId,
                      policyId: e.policyId,
                      title: r[t].resourceName,
                      type: 1 === r[t].priceType ? 2 : 1,
                      date: d,
                      showId: e.sessionId,
                      showName: e.sessionName
                    }
                  }))
                })
              })), t.runGoPage = i(e().mark((function i() {
                var n, o, r, u;
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      if (n = {
                          sid: t.resourceId,
                          wxxcxUnionId: L,
                          saleResourceId: y,
                          policyId: t.packagePolicyId,
                          shelfId: t.productId,
                          navigationBarId: g,
                          cityPassType: 1,
                          citypassList: JSON.stringify(C),
                          cityPassSelectedInfo: JSON.stringify({
                            selectedDate: d,
                            selectedScene: I,
                            selectedNumList: p.filter((function(e, t) {
                              return (0 === t || !e.disabled) && m[t]
                            })).map((function(e, i) {
                              return {
                                policyShortId: 0 === i ? t.packagePolicyId : e.policyShortId,
                                num: m.filter((function(e) {
                                  return !!e
                                }))[i]
                              }
                            }))
                          }),
                          refId: w || "",
                          ch: a.default.getNewCh(),
                          titleName: v,
                          sceneryName: P || ""
                        }, o = l.mobile + "ticketfun/order?", Object.keys(n).forEach((function(e) {
                          o += e + "=" + encodeURIComponent(n[e]) + "&"
                        })), o = o.slice(0, -1), o = s.default.renderGZHLink(o), o = "" + encodeURIComponent(o), !(t.urlLimitLength && o.length > t.urlLimitLength)) {
                        e.next = 11;
                        break
                      }
                      return e.next = 9, c.default.cacheCityPassData({
                        params: n
                      });
                    case 9:
                      (r = e.sent) && 200 === r.StateCode && (n.citypassList = [], n.cityPassSelectedInfo = null, o = l.mobile + "ticketfun/order?", Object.keys(n).forEach((function(e) {
                        o += e + "=" + encodeURIComponent(n[e]) + "&"
                      })), o = o.slice(0, -1), o = s.default.renderGZHLink(o), o = "" + encodeURIComponent(o));
                    case 11:
                      u = "/page/home/webview/webview?src=" + o + "&needSectoken=1&hideShare=1&isRdUserld=1", a.default.go({
                        url: u
                      });
                    case 14:
                    case "end":
                      return e.stop()
                  }
                }), i, t)
              }))), t.clickClose();
            case 31:
            case "end":
              return n.stop()
          }
        }), n, t)
      })))()
    },
    clickCollapse: function(e) {
      var t = e.currentTarget.dataset.index,
        i = this.data.collapseList;
      this.setData({
        collapseList: i.map((function(e, i) {
          return i === t ? !e : e
        }))
      })
    },
    openPeoplePop: function() {
      var e = this.data,
        t = e.showSkuList,
        i = e.ticketList,
        n = [],
        o = [];
      t.forEach((function(e) {
        e.limitCondition && e.limitCondition.length && e.limitCondition[0].limitConditions[0].shortDes && (n.push({
          title: "",
          des: e.limitCondition[0].limitConditions[0].des
        }), o.push(e.consumerShowName))
      })), u.EventTrack.track(100993, {
        consumers: o.join("&")
      }), this.triggerEvent("showPeopleIntroPop", {
        data: n,
        title: i.map((function(e) {
          return e.resourceName
        })).join("+"),
        trackConsumers: o.join("&")
      })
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
    },
    handleBookNotice: function() {
      if (!this.bookInfoLoading) {
        var e = this.data.bookNoticeInfos;
        Object.keys(e).length && this.triggerEvent("openBookinfo", n({}, e, {
          islp: !0,
          isCityPass: !0
        }))
      }
    },
    showBenefitsFn: function() {
      var e = this.data,
        t = e.unionSceneTicketsData,
        i = e.priceAll,
        n = e.ticketList,
        o = e.showSkuList,
        c = e.selectSkuNumList,
        s = e.selectPolicyIdList,
        a = e.discountInfo,
        r = e.focusAmount,
        l = t.titleName,
        u = [];
      c.forEach((function(e, t) {
        e && n.forEach((function(i, n) {
          var c;
          c = 0 === t ? s[n] : o[t].packagePolicyList && o[t].packagePolicyList[n].policyId || "";
          var r = a.promotionShowInfo && a.promotionShowInfo.saleInfo ? a.promotionShowInfo.saleInfo.find((function(e) {
            return e.policyId === c
          })) : {};
          u.push({
            left: "" + i.resourceName + o[t].consumerShowName,
            priceType: r && r.hasProfit ? "门市价" : "",
            isFree: !1,
            amount: r ? r.showPrice : 0,
            count: e
          })
        }))
      }));
      var d = {
        categorylist: [{
          title: l,
          total: "¥" + i,
          subtotal: u
        }],
        discountList: a.promotionUseDescList ? a.promotionUseDescList.map((function(e) {
          return {
            left: e.promotionName,
            right: "-¥" + (0 === e.reduceAmount ? "?" : e.reduceAmount),
            tagContent: e.extendContent,
            subDiscount: e.subDescList.map((function(e) {
              return {
                left: e.ticketName,
                right: "-¥" + (0 === e.reducePrice ? "?" : e.reducePrice)
              }
            }))
          }
        })) : [],
        totalDiscount: a.promotionShowInfo ? a.promotionShowInfo.useReduceAmount : "",
        focusAmount: r
      };
      this.triggerEvent("showPriceExplain", d)
    },
    updateScrollLocation: function() {
      var e = this.data,
        t = e.selectDate,
        i = e.sceneList,
        n = e.selectSceneList,
        o = e.allSelected;
      if (t) {
        for (var c = 0; c < i.length; c++)
          if (i[c] && i[c].sceneInfos && i[c].sceneInfos.length && !n[c]) return void this.setData({
            dateSceneLocation: "scene-location-" + c
          });
        o && this.setData({
          dateSceneLocation: "sku-location"
        })
      } else this.setData({
        dateSceneLocation: "date-location"
      })
    }
  }
});