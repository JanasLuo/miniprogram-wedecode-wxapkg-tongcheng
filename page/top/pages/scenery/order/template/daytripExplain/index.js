Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e, a = Object.assign || function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i])
    }
    return e
  },
  t = require("../../../../../track/eventTrack"),
  i = require("../../../../../utils/daytripService"),
  n = (e = i) && e.__esModule ? e : {
    default: e
  };
wx.tn.regeneratorRuntime;
exports.default = {
  getDaytripExplainRequest: function() {
    this.data.basicInfo && this.getDaytripExplainInfo()
  },
  getDaytripRedPackageFn: function(e) {
    var a = this,
      t = {
        unionId: this.unionId,
        batchNos: e
      };
    n.default.getDaytripRedPackage({
      params: t
    }, (function(e) {
      a.refreshExplainAfterCoupon()
    }))
  },
  getDaytripExplainInfo: function() {
    var e = this;
    this.daytripExplainEnd = !1;
    var a = this.data,
      i = a.basicInfo,
      l = a.explainSelectProductCode,
      c = a.explainSelectPackageCode,
      p = a.explainSelectProductIndex,
      r = a.daytripExplainList,
      o = a.explainSelectPackageIndex,
      d = a.isHasCart,
      s = a.isAddCart,
      u = this.daytripExplainParam();
    return u ? void n.default.getDaytripExplainRequest({
      params: u
    }, (function(a) {
      if (e.daytripExplainEnd = !0, a && 200 === a.stateCode) {
        var n = a.data,
          u = -1,
          x = -1;
        if (n && n.length && (u = n.findIndex((function(e) {
            return e.productCode === l
          }))), -1 !== u && (x = n[u].packageList.findIndex((function(e) {
            return e.packageCode === c
          }))), null !== p && -1 !== p) {
          var f = !1;
          if (-1 !== u && -1 !== x || (f = !0), !e.hasSceneModal && f) {
            if (e.showToast("出游信息变动请重新选择一起订的产品"), r && r.length && r[p]) {
              var g = r[p];
              if (g && g.packageList && g.packageList.length && g.packageList[o]) {
                var h = g.packageList[o];
                t.EventTrack.track(100660, {
                  sceneryName: i.resourceName,
                  isHasCart: d,
                  isAddCart: s,
                  type: g.packageIconType,
                  id: g.productCode,
                  price: h.packageTotalPrice
                })
              }
            }
          }
        }
        if (-1 !== u && -1 !== x) {
          var y = n[u],
            I = y.packageList[x].packageTotalPrice;
          e.setData({
            daytripExplainList: n,
            explainSelectProductIndex: u,
            explainSelectPackageIndex: x,
            cacheExplainSelectPackageIndex: x,
            selectDaytripExplainPrice: Number(I),
            isFirstLoadDaytripExplain: !1,
            selectDaytripExplainTitle: i.resourceName + ("10" == y.packageIconType ? "人工" : "电子") + "讲解"
          }, (function() {
            e.handleExplainListItemScroll(u)
          }))
        } else e.setData({
          daytripExplainList: n || [],
          explainSelectProductIndex: -1,
          explainSelectPackageIndex: 0,
          cacheExplainSelectPackageIndex: 0,
          explainSelectProductCode: null,
          explainSelectPackageCode: null,
          selectDaytripExplainPrice: 0,
          selectDaytripExplainTitle: "",
          hasDaytripExplain: !!n,
          isFirstLoadDaytripExplain: !1
        }, (function() {
          n && n.length && (e.handleExplainListItemScroll(0), e.getAllExplainSaleInfo())
        }));
        e.calTotalPrice()
      } else e.clearDaytripExplainData()
    })) : (this.daytripExplainEnd = !0, void(r && r.length && this.clearDaytripExplainData()))
  },
  clearDaytripExplainData: function() {
    this.setData({
      daytripExplainList: [],
      explainSelectProductIndex: -1,
      explainSelectPackageIndex: 0,
      cacheExplainSelectPackageIndex: 0,
      explainSelectProductCode: null,
      explainSelectPackageCode: null,
      selectDaytripExplainPrice: 0,
      selectDaytripExplainTitle: "",
      explainSaleInfo: {},
      hasDaytripExplain: !1,
      isFirstLoadDaytripExplain: !1
    }, (function() {})), this.calTotalPrice()
  },
  daytripExplainParam: function() {
    var e = this,
      t = this.data,
      i = t.basicInfo,
      n = void 0 === i ? {} : i,
      l = t.packageInfos,
      c = void 0 === l ? [] : l,
      p = t.selectDate,
      r = n || {},
      o = r.inputNum,
      d = r.supportDayTravelExplain,
      s = r.cityId,
      u = r.isRealName,
      x = !1,
      f = {
        unionId: this.unionId,
        cityId: s,
        poiId: this.sceneryId,
        clientType: 1,
        playDate: p || this.defaultDate
      },
      g = [];
    if (d && o > 0) {
      x = !0;
      var h = this.getDaytripSkuList(n, o);
      h = h.map((function(e) {
        return a({}, e, {
          isRealName: u
        })
      })), g = g.concat(h)
    }
    return c.length && c.map((function(t) {
      var i = t && t.frontDeskPolicyInfo || {};
      if (i.supportDayTravelExplain && t.inputNum > 0) {
        x = !0;
        var n = e.getDaytripSkuList(i, t.inputNum);
        n = n.map((function(e) {
          return a({}, e, {
            isRealName: i.isRealName
          })
        })), g = g.concat(n)
      }
    })), g && g.length ? (g = g.map((function(t) {
      var i = [{
        code: "ChinaName",
        name: "中文姓名"
      }, {
        code: "TelPhone",
        name: "手机号"
      }];
      t.certificateType && 0 !== t.certificateType.length && t.certificateType.map((function(a) {
        i.push(e.sceneryToDaytripCertificateId(a))
      }));
      return a({}, t, {
        passengerQuestion: {
          isRealName: t.isRealName,
          itemList: i
        }
      })
    })), f.skuInfoList = g, x ? (this.setData({
      hasDaytripExplain: !0
    }), f) : null) : null
  },
  sceneryToDaytripCertificateId: function(e) {
    return {
      6050201: {
        code: "IdCard",
        name: "身份证"
      },
      6050202: {
        code: "Passport",
        name: "护照"
      },
      6050203: {
        code: "TWIdCard",
        name: "台胞证"
      },
      6050204: {
        code: "HMPass",
        name: "港澳通行证"
      },
      6050209: {
        code: "BackHomeCard",
        name: "回乡证"
      },
      6050210: {
        code: "ForeigenersCard",
        name: "外国人永久居住证"
      }
    } [e]
  },
  getDaytripSkuList: function(e, a) {
    var t = this,
      i = [];
    if (e.allCrowdConfigList && e.allCrowdConfigList.length)
      if (e.allCrowdConfigList[0] && 1 === e.allCrowdConfigList[0].includeCrowdType) {
        var n = this.daytripSkuInfo(e.allCrowdConfigList[0], e, a);
        i.push(n)
      } else e.allCrowdConfigList.map((function(n) {
        var l = t.daytripSkuInfo(n, e, a);
        i.push(l)
      }));
    return i
  },
  daytripSkuInfo: function(e, a, t) {
    return {
      bookCount: t * e.num,
      crowdCode: e.crowdType,
      limitRangeType: 100,
      maxValue: 0,
      minValue: 0,
      policyId: a.policyId,
      certificateType: a.certificateType
    }
  },
  handleCheckClick: function(e) {
    var a = this,
      t = e.currentTarget.dataset.index,
      i = this.data,
      n = i.daytripExplainList,
      l = i.explainSelectProductIndex,
      c = i.basicInfo;
    if (!i.selectDate) return this.showToast("请选择使用日期"), !1;
    if (l === t) this.setData({
      explainSelectProductIndex: -1,
      explainSelectPackageIndex: 0,
      cacheExplainSelectPackageIndex: 0,
      explainSelectProductCode: null,
      explainSelectPackageCode: null,
      selectDaytripExplainPrice: 0,
      selectDaytripExplainTitle: ""
    }, (function() {
      a.calTotalPrice()
    }));
    else {
      var p = n[t],
        r = p.packageList[0],
        o = r.packageTotalPrice;
      this.setData({
        explainSelectProductIndex: t,
        explainSelectPackageIndex: 0,
        cacheExplainSelectPackageIndex: 0,
        explainSelectProductCode: p.productCode,
        explainSelectPackageCode: r.packageCode,
        selectDaytripExplainPrice: Number(o),
        selectDaytripExplainTitle: c.resourceName + ("10" == p.packageIconType ? "人工" : "电子") + "讲解"
      }, (function() {
        a.getExplainPopInfo(), a.handleExplainListItemScroll(t)
      })), n[t].unRechargeCouponBatchNos && n[t].unRechargeCouponBatchNos.length ? this.getDaytripRedPackageFn(n[t].unRechargeCouponBatchNos) : this.calTotalPrice()
    }
  },
  openInfoPop: function(e) {
    var a = e.currentTarget.dataset.index;
    this.setData({
      daytripExplainPopVisible: !0,
      showExplainBookNotesIndex: a
    }), this.getExplainPopInfo()
  },
  refreshExplainAfterCoupon: function() {
    var e = this,
      t = this.data,
      i = t.explainSelectProductIndex,
      l = t.explainSelectPackageIndex,
      c = t.basicInfo,
      p = {
        unionId: this.unionId,
        productCode: this.data.explainSelectProductCode,
        packageList: this.data.daytripExplainList[this.data.explainSelectProductIndex].packageList.map((function(e) {
          return a({}, e, {
            coupon: void 0
          })
        }))
      };
    n.default.refreshDaytripExplainByProduct({
      params: p
    }, (function(a) {
      if (a && 200 === a.stateCode && a.data) {
        var t = JSON.parse(JSON.stringify(e.data.daytripExplainList));
        t[e.data.explainSelectProductIndex].packageList = a.data.packageList, t[e.data.explainSelectProductIndex].unRechargeCouponBatchNos = null;
        var n = t[i],
          p = t[i].packageList[l].packageTotalPrice;
        e.setData({
          daytripExplainList: t,
          selectDaytripExplainPrice: Number(p),
          selectDaytripExplainTitle: c.resourceName + ("10" == n.packageIconType ? "人工" : "电子") + "讲解"
        }, (function() {
          e.calTotalPrice()
        }))
      }
    }))
  },
  getDaytripExplainDetail: function() {
    var e = this,
      a = this.data,
      t = a.showExplainBookNotesIndex,
      i = a.explainSelectPackageIndex,
      l = a.daytripExplainList[t] || {},
      c = l.packageList && l.packageList[i] && l.packageList[i].packageCode || "",
      p = {
        unionId: this.unionId,
        productCode: l.productCode || "",
        packageCode: c
      };
    n.default.getExplainDetail({
      params: p
    }, (function(a) {
      if (a && 200 === a.stateCode && a.data) {
        var t = a.data;
        t && t.details && t.details.length && t.details.map((function(e) {
          e.contentList && e.contentList[0] && 1 == e.contentList[0].type && e.contentList.length > 5 && (e.detailsInfoListMoreBtn = !0, e.detailsInfoListOpen = !1)
        })), e.setData({
          explainDetail: t
        })
      }
    }))
  },
  getDaytripExplainRefundDetail: function() {
    var e = this,
      a = this.data,
      t = a.showExplainBookNotesIndex,
      i = a.daytripExplainList,
      l = a.explainSelectPackageIndex,
      c = i[t] || {},
      p = c.packageList && c.packageList[l] && c.packageList[l].packageCode || "",
      r = {
        unionId: this.unionId,
        productCode: c.productCode || "",
        packageCode: p
      };
    n.default.getExplainRefundDetail({
      params: r
    }, (function(a) {
      a && 200 === a.stateCode && a.data && e.setData({
        explainRefundDetail: a.data
      })
    }))
  },
  getExplainPopInfo: function() {
    this.getDaytripExplainDetail(), this.getDaytripExplainRefundDetail()
  },
  getAllExplainSaleInfo: function() {
    var e = this,
      a = {
        unionId: this.unionId,
        productCodes: this.data.daytripExplainList.map((function(e) {
          return e.productCode
        }))
      };
    n.default.getExplainSaleInfo({
      params: a
    }, (function(a) {
      a && 200 === a.stateCode && a.data && e.setData({
        explainSaleInfo: a.data
      })
    }))
  },
  handleExplainListItemScroll: function(e) {
    var a = this;
    wx.createSelectorQuery().selectAll("#daytripExplainItem").boundingClientRect((function(t) {
      if (t && t.length && t[0].left) {
        var i = t[e].left - t[0].left - 1;
        a.setData({
          daytripExplainListSrollLeft: i
        })
      }
    })).exec()
  }
};