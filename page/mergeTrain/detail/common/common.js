require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function n(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, n) {
      return function r(a, i) {
        try {
          var u = e[a](i),
            s = u.value
        } catch (t) {
          return void n(t)
        }
        return u.done ? void t(s) : Promise.resolve(s).then((function(t) {
          r("next", t)
        }), (function(t) {
          r("throw", t)
        }))
      }("next")
    }))
  }
}
var r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r])
    }
    return t
  },
  a = e(require("../../../../util/util")),
  i = e(require("../../../mergeTraincommon/new/script/reqService")),
  u = require("../../../mergeTraincommon/new/script/api"),
  s = (require("../../../../util/regenerator-runtime.js"), require("../../../mergeTraincommon/script/tUtil")),
  o = require("../../../mergeTraincommon/new/script/enum"),
  c = {
    TodaySoldOut: 0,
    TomorrowSoldOut: 1,
    BeforeDepartureSoldOut: 2
  },
  p = {
    GDC: "O",
    NonGDC: "1"
  };
module.exports = {
  getServerTime: function(t) {
    var e = (t = t || {}).srvtime || t._srvtime;
    return e ? a.default.parseDate(Number(e)) : new Date
  },
  getUnionIdAb: function(e) {
    var r = this;
    return n(t().mark((function n() {
      var a;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, r.getUnionIdAbs([e]);
          case 2:
            return a = t.sent, t.abrupt("return", a[e] || !1);
          case 4:
          case "end":
            return t.stop()
        }
      }), n, r)
    })))()
  },
  getUnionIdAbs: function(e) {
    var r = this;
    return n(t().mark((function n() {
      var a;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, i.default.apiGet(u.apiList.getUnionIdAbTest, {
              keyNames: e.join("|")
            });
          case 2:
            return a = t.sent, t.abrupt("return", a || {});
          case 4:
          case "end":
            return t.stop()
        }
      }), n, r)
    })))()
  },
  getConfiguration: function(e) {
    var r = this;
    return n(t().mark((function n() {
      var a;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, i.default.apiPost(u.apiList.getConfiguration, {
              key: e
            });
          case 2:
            return a = t.sent, t.abrupt("return", a);
          case 4:
          case "end":
            return t.stop()
        }
      }), n, r)
    })))()
  },
  getShuntConfigurations: function(e) {
    var r = this;
    return n(t().mark((function n() {
      var a;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, i.default.apiPost(u.apiList.configuration, {
              raw: !0,
              keys: e
            });
          case 2:
            return a = t.sent, t.abrupt("return", a);
          case 4:
          case "end":
            return t.stop()
        }
      }), n, r)
    })))()
  },
  getShelfSearch: function(e) {
    var r = this;
    return n(t().mark((function e() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
          case "end":
            return t.stop()
        }
      }), e, r)
    })))()
  },
  recommendedCWTickets: function(t, e) {
    var n = r({
      pdate: (new Date).getTime(),
      transferPlanId: "",
      unionId: s.getStorage("tongcheng.unionid") || "",
      scenecode: "020001",
      itemId: ""
    }, t);
    s.apiGet((s.isProduct ? "https://wx.17u.cn/frontstageunion" : "https://wx.t.17u.cn/frontstageuniontest") + "/train/recommendedCandidatesWithoutTickets", {
      param: n
    }, (function(t, n) {
      e && e(t, n)
    }), {
      showLoading: !1
    })
  },
  getMarketingDiscountDetails: function(t) {
    try {
      var e = t.discountDetails,
        n = t.ticketPrice,
        r = t.stuFlag,
        a = t.abGroup,
        i = o.DiscountType,
        u = {};
      e.forEach((function(t) {
        var e = u[t.discountType] || {
          discountPrice: 0,
          details: []
        };
        e.discountPrice += t.discountPrice, e.details.push(t), u[t.discountType] = e
      }));
      var s = 0,
        c = [];
      this.getDiscountsAndTags(u).forEach((function(t) {
        t.applied && (s += t.amount), t.amount > 0 && t.tag && c.push(t.tag)
      }));
      var p = [];
      this.getDiscountsAndTagsV2(u).forEach((function(t) {
        t.amount > 0 && t.tag && p.push(t.tag)
      }));
      var d = [i.CashBack],
        l = e.reduce((function(t, e) {
          return t.discountList.push({
            discountPrice: e.discountPrice,
            discountType: e.discountType,
            useType: e.useType
          }), d.includes(e.discountType) || (t.discountPrice += e.discountPrice), t
        }), {
          discountList: [],
          discountPrice: 0
        }),
        g = l.discountList,
        f = l.discountPrice;
      return {
        stuFlag: r,
        ticketPrice: n,
        discountApplied: +s.toFixed(2),
        discountPrice: +f.toFixed(2),
        discountGroups: u,
        discountList: g,
        finalPrice: +Number(n - f).toFixed(2),
        tags: c,
        tagsV2: p,
        abGroup: a,
        hasCoupon: !!u[i.Coupon],
        hasMileage: !!u[i.Mileage],
        hasVipMileage: !!u[i.VipMileage],
        hasShelfSubsidy: !!u[i.ShelfSubsidy]
      }
    } catch (t) {
      return null
    }
  },
  getDiscountsAndTags: function(t) {
    var e = this.getDiscountsPrice,
      n = o.DiscountType,
      r = {
        ancillaryDiscount: e(t, [n.Ancillary, n.ShelfVipMileage, n.ShelfSubsidy]),
        marketingDiscount: e(t, [n.Coupon, n.Mileage, n.VipMileage]),
        cashBackDiscount: e(t, [n.CashBack])
      };
    return r.cashBackDiscount ? [this.getNotAppliedDiscount(r), this.getCashBackDiscount(r)] : r.ancillaryDiscount ? [this.getAppliedDiscount(r), this.getNotAppliedDiscount(r)] : [this.getNotAppliedDiscount(r)]
  },
  getDiscountsAndTagsV2: function(t) {
    var e = this.getDiscountsPrice,
      n = o.DiscountType,
      r = e(t, [n.Ancillary, n.ShelfVipMileage, n.ShelfSubsidy]),
      a = e(t, [n.Coupon, n.Mileage, n.VipMileage]),
      i = e(t, [n.CashBack]),
      u = [];
    return r && u.push({
      tag: "当单减¥" + r,
      amount: r,
      applied: !0
    }), a && u.push({
      tag: "可优惠¥" + a,
      amount: a
    }), i && u.push({
      tag: "返¥" + i,
      amount: i
    }), u
  },
  getDiscountsPrice: function(t, e) {
    return e.reduce((function(e, n) {
      return e + ((t[n] || {}).discountPrice || 0)
    }), 0)
  },
  getAppliedDiscount: function(t) {
    var e = t.ancillaryDiscount;
    return {
      tag: "可立减¥" + e,
      amount: e,
      applied: !0
    }
  },
  getNotAppliedDiscount: function(t) {
    var e = t.marketingDiscount,
      n = t.ancillaryDiscount;
    return n ? {
      tag: "再优惠¥" + e,
      amount: e
    } : {
      tag: "可优惠¥" + (e + n),
      amount: e + n
    }
  },
  getCashBackDiscount: function(t) {
    var e = t.cashBackDiscount;
    return e ? {
      tag: "再返现¥" + e,
      amount: e
    } : {
      tag: null,
      amount: 0
    }
  },
  getSoldoutTips: function(e) {
    var r = this,
      a = e.enabled,
      i = e.tdInfo;
    return n(t().mark((function e() {
      var n, u, s, o, d, l;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (t.prev = 0, a) {
              t.next = 3;
              break
            }
            return t.abrupt("return", null);
          case 3:
            if (n = i.gdc ? p.GDC : p.NonGDC, u = i.trainAvs.find((function(t) {
                return t.seatClassCode === n
              }))) {
              t.next = 7;
              break
            }
            return t.abrupt("return", null);
          case 7:
            if (!(u.num <= 0)) {
              t.next = 9;
              break
            }
            return t.abrupt("return", null);
          case 9:
            if (!(u.num < 21)) {
              t.next = 11;
              break
            }
            return t.abrupt("return", {
              text: "<span>" + u.seatClassName + '<span class="highlight">仅剩' + u.num + "张</span>，建议您尽快下单</span>",
              tightFlag: !0
            });
          case 11:
            return t.next = 13, r.getSoldOutRate({
              tdInfo: i
            });
          case 13:
            if (s = t.sent, !isNaN(s.sceneCode)) {
              t.next = 16;
              break
            }
            return t.abrupt("return", null);
          case 16:
            if (s.sceneCode !== c.TodaySoldOut) {
              t.next = 18;
              break
            }
            return t.abrupt("return", {
              text: '<span>预计车次<span class="highlight">今日售罄</span>，建议尽快下单</span>',
              label: s.sceneReason,
              tightFlag: !1
            });
          case 18:
            if (o = s.lastWeekRates.find((function(t) {
                return t.tags && t.tags.includes(s.sceneCode)
              })), d = o.successRate, !((l = r.getSoldOutRandomVisitors(d)) > 0)) {
              t.next = 22;
              break
            }
            return t.abrupt("return", {
              text: '<span><span class="highlight">' + l + "人</span>正在浏览车次，建议尽快下单</span>",
              label: s.sceneReason,
              tightFlag: !1
            });
          case 22:
            return t.abrupt("return", null);
          case 25:
            return t.prev = 25, t.t0 = t.catch(0), t.abrupt("return", null);
          case 28:
          case "end":
            return t.stop()
        }
      }), e, r, [
        [0, 25]
      ])
    })))()
  },
  getSoldOutRate: function(e) {
    var r = this,
      a = e.tdInfo;
    return n(t().mark((function e() {
      var n;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, i.default.apiPost(u.apiList.soldOutRate, {
              trainCode: a.trainCode,
              depDate: a.depDate,
              depStationCode: a.depStationCode,
              depStationName: a.depStationName,
              arrStationCode: a.arrStationCode,
              arrStationName: a.arrStationName,
              gdc: a.gdc,
              seatList: (a.trainAvs || []).map((function(t) {
                return {
                  seatClassCode: t.seatClassCode,
                  seatClassName: t.seatClassName,
                  num: t.num
                }
              }))
            });
          case 3:
            return n = t.sent, t.abrupt("return", n || {});
          case 7:
            return t.prev = 7, t.t0 = t.catch(0), t.abrupt("return", {});
          case 10:
          case "end":
            return t.stop()
        }
      }), e, r, [
        [0, 7]
      ])
    })))()
  },
  getSoldOutRandomVisitors: function(t) {
    return (t *= 100) > 95 && 100 >= t ? Math.floor(21 * Math.random()) + 80 : t > 90 && 95 >= t ? Math.floor(21 * Math.random()) + 60 : t > 85 && 90 >= t ? Math.floor(21 * Math.random()) + 40 : t >= 80 && 85 >= t ? Math.floor(21 * Math.random()) + 20 : 0
  }
};