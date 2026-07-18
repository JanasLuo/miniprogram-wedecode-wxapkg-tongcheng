function t(t, e, a) {
  return e in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t
}
var e = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var a = [],
        o = !0,
        i = !1,
        n = void 0;
      try {
        for (var r, s = t[Symbol.iterator](); !(o = (r = s.next()).done) && (a.push(r.value), !e || a.length !== e); o = !0);
      } catch (t) {
        i = !0, n = t
      } finally {
        try {
          !o && s.return && s.return()
        } finally {
          if (i) throw n
        }
      }
      return a
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  a = require("../../../../fcommon/scripts/commonscript"),
  o = require("../../../../fcommon/scripts/api"),
  i = require("../../../../fcommon/scripts/dataservice");
module.exports = {
  switchTraffic: function(t) {
    if (!this.data.actionSheet.tData.loading) {
      var e = t.currentTarget.dataset.index;
      this.$setData({
        "actionSheet.tData.checkIndex": e
      });
      var a = this.data.actionSheet.tData,
        o = a.trainList,
        i = void 0 === o ? [] : o,
        n = a.busList,
        r = void 0 === n ? [] : n;
      this.b1TrackEntry("7", {
        type: e,
        rls: 0 == e ? i.length > 0 : r.length > 0,
        mid: 0 == e ? 30 : 31
      })
    }
  },
  getMarketActivity: function(a) {
    var n = this,
      r = a.currentTarget.dataset.item,
      s = r || {},
      c = s.code,
      d = void 0 === c ? "" : c,
      h = s.promotionsign,
      u = void 0 === h ? "" : h,
      l = s.type,
      f = void 0 === l ? 0 : l,
      m = s.ext,
      p = s.passengerName,
      g = void 0 === p ? "" : p;
    if (m && m.passengerUse && !g) this.$setData({
      actionSheet2: {
        show: !0,
        closeDrag: 1,
        name: "乘机人姓名填写",
        footer: "slot",
        tName: "VOUCHER_PASS_LIMIT",
        tData: {
          item: r
        }
      }
    });
    else {
      var v = wx.tcUtil.getUser() || {},
        w = {
          source: 1,
          pageId: "BOOK_1",
          traceId: this.data.pageData.traceId,
          unionId: v.unionId || "",
          channel: 852,
          promotions: [{
            code: d,
            promotionSign: u
          }]
        };
      m && m.passengerUse && r.passengerName && (w.passengers = [{
        name: r.passengerName
      }]), wx.showLoading(), i.requestPromise(o.flightCommonApi.participate, w).then((function(a) {
        wx.hideLoading();
        var o = e(a, 2),
          i = (o[0], o[1]),
          r = wx.tcUtil.get(i.data, "participateResults[0].goods[0].status"),
          s = n.data.actionSheet.tData.lists,
          c = void 0 === s ? [] : s,
          h = c.findIndex((function(t) {
            return t.type == (1 == f ? "HJ" : "TIMEHB")
          }));
        if (h > -1) {
          var u = c[h].data || [];
          2 == r ? (u.forEach((function(t) {
            t.code == d && (t.geted = !0)
          })), n.$setData(t({}, "actionSheet.tData.lists[" + h + "].data", u))) : wx.showToast({
            title: "发放失败",
            icon: "none"
          }), n.htTrackB1(48, {
            cls: u.map((function(t) {
              return {
                name: t.name,
                geted: t.geted
              }
            })),
            ac: 4
          })
        }
      })).catch((function(t) {
        wx.showToast({
          title: "发放失败",
          icon: "none"
        })
      }))
    }
  },
  getMoreAndBlackWhaleDetail: function(t) {
    var e = t.currentTarget.dataset,
      a = e.detail,
      o = e.type,
      i = e.name;
    this.openActionSheet2(o, "marketPopDetail", a), this.htTrackB1(54, {
      name: i,
      ac: 10
    }), this.htTrackB1(47, {
      ac: 3
    })
  },
  openActionSheet2: function(t, e, o) {
    this.$setData({
      actionSheet2: {
        show: !0,
        name: a.getShowTitle(t),
        tName: e,
        tData: {
          type: t,
          moreAndBlackWhaleAgreement: o
        }
      }
    })
  },
  acUpdatePop: function(t) {
    var e = t.currentTarget.dataset,
      a = e.type,
      o = e.detail;
    this.openActionSheet2(a, "marketPopDetail", o), this.htTrackB1(50);
    var i = o.goodsInfo;
    i && this.htTrackB1(52, {
      ac: 8,
      d: {
        u: i.unit,
        p: i.price,
        tn: i.typeName,
        pm: o.priceMax,
        pn: o.promotionName
      }
    })
  },
  acUpdateUse: function() {
    this.closeActionSheet(), this.htTrackB1(51)
  },
  acUpdateHandle: function(a) {
    var n = this,
      r = a.currentTarget.dataset.codes;
    wx.showLoading();
    var s = wx.tcUtil.getUser() || {},
      c = {
        unionId: s.unionId || "",
        traceId: this.data.pageData.traceId,
        channel: 0,
        resource: "book1",
        strMemberId: s.memberId || "",
        activityCode: r
      };
    i.requestPromise(o.flightCommonApi.updateTicket, c).then((function(a) {
      wx.hideLoading();
      var o = e(a, 2),
        i = (o[0], o[1]);
      if (wx.tcUtil.get(i, "data.success", !1)) {
        if (!wx.tcUtil.get(i, "data.upgradeResult", !1)) return void(i.data && "LY0520004014" == i.data.code ? n.showToastH() : n.showToastH("发放失败，请联系客服进行补发"));
        var s = i.data ? i.data.remainTimes : null;
        if (null == s) return void n.showToastH();
        if (parseInt(s) >= 0) {
          var c = n.data.actionSheet.tData.lists,
            d = void 0 === c ? [] : c,
            h = d.findIndex((function(t) {
              return "QUP" == t.type
            }));
          if (h > -1) {
            var u = d[h].data || [];
            u.forEach((function(t) {
              t.code == r && (t.$geted = !0)
            })), n.$setData(t({}, "actionSheet.tData.lists[" + h + "].data", u), (function() {
              n.closeActionSheetSecond()
            })), n.showToastH("券升级成功，请下单使用")
          } else n.showToastH()
        } else n.showToastH()
      } else n.showToastH()
    })).catch((function(t) {
      n.showToastH()
    })), this.htTrackB1(53)
  },
  showToastH: function(t) {
    wx.showToast({
      title: t || "失败啦，请重试",
      icon: "none"
    })
  },
  goStudentAuth: function(t) {
    this.closeActionSheet();
    var e = t.currentTarget.dataset.data;
    this.jumpStudentAuth(e)
  },
  goBoxMore: function(t) {
    this.closeActionSheet(), this.jumpBoxMore(t)
  },
  buyFlight: function(t) {
    this.closePriceTend();
    var e = t.detail.info,
      a = e.flight,
      o = e.fIndex,
      i = e.cIndex;
    this.goBook15({
      currentTarget: {
        dataset: {
          item: a,
          findex: o,
          cindex: i
        }
      }
    });
    var n = a.td,
      r = a.atp,
      s = a.fn,
      c = a.dt,
      d = a.at,
      h = this.data.searchParams;
    h.dcn, h.acn, h.fromcitycode, h.tocitycode, h.fromCode, h.toCode;
    wx.tcDate(c).format("YYYY/MM/DD"), wx.tcDate(d).format("YYYY/MM/DD"), this.htTrackB1wb(57, {
      ac: 3,
      td: n,
      atp: r,
      fn: s,
      dt: c,
      at: d
    })
  }
};