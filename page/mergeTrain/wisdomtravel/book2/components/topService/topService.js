var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  r = require("../../../common/js/api/common"),
  n = require("../../../common/js/date"),
  a = (require("../../../common/js/trackEvent"), require("../../../../../mergeTraincommon/new/store/store")),
  s = require("../../../common/js/util"),
  o = s.uuid,
  i = s.checkIsSuccess,
  c = require("../../../../../mergeTraincommon/script/tUtil");
require("../../../../../../util/regenerator-runtime.js");
Component({
  properties: {
    increaseProducts: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = e.map((function(e) {
          var t = e && e.products && e.products[0],
            r = t.productName,
            n = t.segmentKeys,
            a = t.unit,
            s = (n && n[0] || "0").segmentIndex,
            o = e.products.some((function(e) {
              return e.segmentKeys && e.segmentKeys.some((function(e) {
                return 1 == e.segmentIndex
              }))
            })),
            i = e.products.some((function(e) {
              return e.segmentKeys && e.segmentKeys.some((function(e) {
                return 2 == e.segmentIndex
              }))
            })),
            c = o && i ? "共两程" : s ? "第" + s + "程" : "",
            u = 0,
            g = e.products[0].extendInfo.configTextList,
            d = e.products[0].imageText || {},
            p = (e.products[0].shopInfoList || []).length ? e.products[0].shopInfoList[0] : {};
          return e.products.map((function(e) {
            u += e.salePrice, e.checked = 0
          })), "9007" == e.categoryType && (u = e.products.reduce((function(e, t, r, n) {
            return e.salePrice < t.salePrice ? e : t
          })).salePrice), {
            shelfCode: e.shelfCode,
            categoryType: e.categoryType,
            categoryName: e.categoryName,
            productName: r,
            unit: a,
            subPTitle: c,
            salePrice: u,
            products: e.products,
            configTextList: e.products[0].extendInfo.configTextList,
            imageText: d,
            shopInfo: p,
            newUnit: d.unit || "份",
            salePointSummaryIsList: Array.isArray(g.salePointSummary),
            newSalePointSummaryIsList: Array.isArray(d.salePointSummary)
          }
        }));
        this.setData({
          showIncreaseData: t
        })
      }
    },
    passengers: {
      type: Array,
      value: [],
      observer: function(e, t) {
        this.setData({
          passengersLength: e.length
        }), e && e.length && this.changeBaggage(e, t)
      }
    },
    routes: {
      type: Array,
      value: []
    },
    transferType: {
      type: String,
      value: ""
    },
    totalPrice: {
      type: Number,
      value: 0
    },
    tempSerialId: {
      type: String,
      value: ""
    }
  },
  data: {
    list: [{
      title: "贵宾厅(第一程)",
      price: 20,
      checked: 0
    }],
    isSelected: !1,
    showIncreaseData: [],
    selectedServiceItem: {},
    passengersLength: 0,
    baggageInfo: {},
    totalBaggegePrice: 0,
    totalBaggegeWeight: 0
  },
  methods: {
    selectService: function(e) {
      var t = e.currentTarget.dataset,
        r = t.catetype,
        n = void 0 === r ? "" : r,
        s = (t.item, this.data.showIncreaseData),
        o = s[e.currentTarget.id];
      o.checked = !o.checked;
      var i = 0;
      o.products.map((function(e) {
        i += e.salePrice, e.checked = 0
      })), o.salePrice = i;
      var u = o.products.some((function(e) {
          return e.segmentKeys && e.segmentKeys.some((function(e) {
            return 1 == e.segmentIndex
          }))
        })),
        g = o.products.some((function(e) {
          return e.segmentKeys && e.segmentKeys.some((function(e) {
            return 2 == e.segmentIndex
          }))
        })),
        d = (o && o.products && o.products[0]).segmentKeys,
        p = (d && d[0] || "0").segmentIndex;
      o.checked ? o.products.map((function(e) {
        e.checked = 1
      })) : (s[e.currentTarget.id].subPTitle = u && g ? "共两程" : p ? "第" + p + "程" : "", o.products.map((function(e) {
        e.checked = 0
      }))), this.setData({
        showIncreaseData: s
      });
      var h = this.onGetProductList(s);
      this.setFFPoint_book2({
        action: o.checked ? "hxzhifupage-yuekapop-sure" : "hxzhifupage-yuekapop-cancel",
        value: {
          scene: 0
        },
        productCategories: o
      });
      var f = o.products && o.products[0] || {};
      c.pushEvent("book2_空空B2填写页", {
        price: o.salePrice || "",
        traceid: a.trainStore.getStore("tTraceId"),
        name: o.categoryName || "",
        trumber: this.data.tempSerialId,
        shelves: o.shelfCode || "",
        type: !!o.checked,
        sku: f.skuCode || ""
      }, "勾选辅营产品", "xcx_1"), this.triggerEvent("change", {
        productList: h,
        catetype: n,
        showIncreaseData: s
      })
    },
    onGetProductList: function(e) {
      var r = e.map((function(e) {
        var r = e || {},
          n = r.categoryName,
          a = r.shelfCode;
        return r.products.map((function(e) {
          var r = ((e || {}).extendInfo || {}).configTextList;
          return t({}, e, {
            configTextList: r,
            shelfCode: a,
            categoryName: n,
            checked: 1 == e.checked
          })
        }))
      }));
      return r.flat()
    },
    additionalServices: function(t) {
      var s = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function n(a, s) {
              try {
                var o = t[a](s),
                  i = o.value
              } catch (e) {
                return void r(e)
              }
              return o.done ? void e(i) : Promise.resolve(i).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function u() {
        var g, d, p, h, f, m, l, y, v, I, x, k, P, T;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (g = s.selectComponent("#additionalServices"), (d = s.data.showIncreaseData && s.data.showIncreaseData.filter((function(e) {
                  return e.categoryType == t.currentTarget.id
                }))[0]) && d.productName && d.productName.length >= 18 && (p = d.productName, d.productName = p.substring(0, 16) + "..."), s.setData({
                  selectedServiceItem: d
                }), h = d.shelfCode, f = d.categoryType, m = s.data, l = m.passengersLength, y = m.transferType, "HX-WECHAT-CX-HX-DDTX-P15" != h || "9024" != f || "FT" != y && "TF" != y) {
                e.next = 9;
                break
              }
              return g.additionalServices({
                selectedServiceItem: d,
                productDetailList: [d],
                passengersLength: l
              }), e.abrupt("return");
            case 9:
              return v = d.products.map((function(e) {
                return e.data
              })), I = {
                header: {
                  serviceMethod: "BindingDetailSearch",
                  traceId: o(),
                  requestTime: (0, n.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss")
                },
                body: {
                  datas: v
                }
              }, e.next = 13, (0, r.getShelfDetailInfo)(I);
            case 13:
              x = e.sent, i(x) && ((k = x.data.body.productList) && k.length && (P = k.map((function(e) {
                return JSON.parse(e.productDetail)
              })), g.additionalServices({
                selectedServiceItem: d,
                productDetailList: P,
                passengersLength: s.data.passengersLength
              }), T = c.shortObj(d, "products.0", {}), c.pushEvent("book2_空空B2填写页", {
                price: T.salePrice || "",
                traceid: a.trainStore.getStore("tTraceId"),
                name: T.productName || "",
                trumber: s.data.tempSerialId
              }, "点击查看辅营产品说明", "xcx_1")));
            case 15:
            case "end":
              return e.stop()
          }
        }), u, s)
      })))()
    },
    selectAdditional: function(e) {
      var r = this,
        n = e.detail || {},
        a = n.choosedP,
        s = n.catetype,
        o = this.data.showIncreaseData || [],
        i = a.filter((function(e) {
          return "1" == e.checked
        }));
      o.map((function(e) {
        if (e.categoryType == s) {
          var n = 0,
            o = i.length > 0 ? i : a;
          o.map((function(e) {
            n += e.salePrice
          })), e.salePrice = n, e.products = a, e.checked = i.length > 0 ? 1 : 0;
          var c = o.some((function(e) {
              return e.segmentKeys && e.segmentKeys.some((function(e) {
                return 1 == e.segmentIndex
              }))
            })),
            u = o.some((function(e) {
              return e.segmentKeys && e.segmentKeys.some((function(e) {
                return 2 == e.segmentIndex
              }))
            })),
            g = (o && o[0]).segmentKeys,
            d = (g && g[0] || "0").segmentIndex;
          e.subPTitle = c && u ? "共两程" : d ? "第" + d + "程" : "";
          var p = t({}, e),
            h = {
              action: "hxzhifupage-yuekapop-sure",
              value: {
                scene: 1
              },
              productCategories: p
            };
          if (p.checked)
            if (c && u) r.setFFPoint_book2(h);
            else {
              var f = function(e) {
                [t({}, h, {
                  action: e ? "hxzhifupage-yuekapop-sure" : "hxzhifupage-yuekapop-cancel",
                  productCategories: t({}, h.productCategories, {
                    products: [p.products[0]]
                  })
                }), t({}, h, {
                  action: e ? "hxzhifupage-yuekapop-cancel" : "hxzhifupage-yuekapop-sure",
                  productCategories: t({}, h.productCategories, {
                    products: [p.products[1]]
                  })
                })].forEach((function(e) {
                  m.setFFPoint_book2(e)
                }))
              };
              delete p.salePrice;
              var m = r;
              c ? f(!0) : f()
            }
          else h.action = "hxzhifupage-yuekapop-cancel", r.setFFPoint_book2(h)
        }
      })), this.setData({
        showIncreaseData: o
      });
      var c = this.onGetProductList(o);
      this.triggerEvent("change", {
        productList: c,
        catetype: s,
        type: "pop"
      })
    },
    openBaggageByi: function(e) {
      var t = this.data.showIncreaseData && this.data.showIncreaseData.filter((function(t) {
        return t.categoryType == e.currentTarget.id
      }))[0];
      this.openBaggageInfo("openBaggageByi", t)
    },
    getBaggagePData: function(e) {
      var t = e.filter((function(e) {
          return e.segmentKeys && e.segmentKeys.some((function(e) {
            return 1 == e.segmentIndex
          }))
        })),
        r = e.filter((function(e) {
          return e.segmentKeys && e.segmentKeys.some((function(e) {
            return 2 == e.segmentIndex
          }))
        })),
        n = t.length > 0,
        a = r.length > 0,
        s = t.length > 0 && r.length > 0;
      n && (t.reduce((function(e, t, r, n) {
        return e.priority > t.priority ? e : t
      }))._max = !0);
      a && (r.reduce((function(e, t, r, n) {
        return e.priority > t.priority ? e : t
      }))._max = !0);
      var o = {
        firstTrip: t,
        secondTrip: r,
        hasFirst: n,
        hasSecond: a,
        hasTwoTrip: s,
        products: e
      };
      return this.setData({
        baggageInfo: o
      }), o
    },
    openBaggageInfo: function(e, t) {
      var r, n = this.data.showIncreaseData;
      r = "openBaggageByi" == e ? t : n[e.currentTarget.id];
      var a = this.getBaggagePData(r.products),
        s = this.selectComponent("#baggageInfo"),
        o = this.selectComponent("#baggageInfo1");
      o && o.init(!0, a), s && s.setConfig({
        title: "行李托运",
        zIndex: 110
      }).show()
    },
    changeBaggage: function(e, t) {
      var r = this.data.showIncreaseData.find((function(e) {
        return "9007" == e.categoryType
      }));
      if (r) {
        var n = r.products,
          a = void 0 === n ? [] : n;
        if (t.length > e.length) {
          for (var s = -1, o = function(r) {
              return -1 == e.findIndex((function(e) {
                return e.certNo == t[r].certNo && e.id == t[r].id
              })) ? (s = r, "break") : void 0
            }, i = 0; i < t.length; i++) {
            if ("break" === o(i)) break
          }
          for (i = 0; i < a.length; i++)
            if (a[i].checked) {
              for (var c = a[i].passengerQuantities || [], u = [], g = !1, d = 0; d < c.length; d++) {
                var p = c[d];
                p.passengerIndex == s ? g = !0 : g ? u.push({
                  passengerIndex: p.passengerIndex - 1,
                  quantity: 1
                }) : u.push(p)
              }
              a[i].passengerQuantities = u
            }
        }
        var h = this.getBaggagePData(a),
          f = this.selectComponent("#baggageInfo1");
        f && f.updateOrderInfo(h, e)
      }
    },
    setPassengerQuantities: function(e, t, r, n) {
      for (var a = e.products, s = a.filter((function(e) {
          return e.segmentKeys && e.segmentKeys.some((function(e) {
            return 1 == e.segmentIndex
          }))
        })), o = a.filter((function(e) {
          return e.segmentKeys && e.segmentKeys.some((function(e) {
            return 2 == e.segmentIndex
          }))
        })), i = 0; i < a.length; i++) a[i].checked = 0, a[i].passengerQuantities = [], a[i].totalBaggegePrice = 0;
      for (var c in t) {
        var u = t[c];
        u > -1 && (s[u].checked = 1, s[u].passengerQuantities.push({
          passengerIndex: Number(c),
          quantity: 1
        }), s[u].totalBaggegePrice = n)
      }
      for (var g in r) {
        var d = r[g];
        d > -1 && (o[d].checked = 1, o[d].passengerQuantities.push({
          passengerIndex: Number(g),
          quantity: 1
        }), o[d].totalBaggegePrice = n)
      }
    },
    confirmBaggage: function(e) {
      var t = e.detail,
        r = this.data.showIncreaseData,
        n = r.find((function(e) {
          return "9007" == e.categoryType
        })),
        a = t || {},
        s = a.firstHasBaggege,
        o = a.secondHasBaggege,
        i = (a.selectedBaggeages, a.totalBaggegePrice),
        c = a.totalBaggegeWeight;
      s = s || {}, o = o || {};
      var u = !1,
        g = !1;
      for (var d in s)
        if (u = s[d] > -1) break;
      for (var p in o)
        if (g = o[p] > -1) break;
      if (u || g) n.checked = !0, n.subPTitle = u && g ? "共两程" : u ? "第1程" : "第2程";
      else {
        n.checked = !1;
        var h = (n && n.products && n.products[0]).segmentKeys,
          f = (h && h[0] || "0").segmentIndex,
          m = n.products.some((function(e) {
            return e.segmentKeys && e.segmentKeys.some((function(e) {
              return 1 == e.segmentIndex
            }))
          })),
          l = n.products.some((function(e) {
            return e.segmentKeys && e.segmentKeys.some((function(e) {
              return 2 == e.segmentIndex
            }))
          })),
          y = m && l ? "共两程" : f ? "第" + f + "程" : "";
        n.subPTitle = y
      }
      var v = this.selectComponent("#baggageInfo");
      v && v.hide(), this.setPassengerQuantities(n, s, o, i), this.setData({
        showIncreaseData: r,
        totalBaggegePrice: i,
        totalBaggegeWeight: c,
        firstHasBaggege: s,
        secondHasBaggege: o
      });
      var I = this.onGetProductList(r);
      this.triggerEvent("change", {
        productList: I
      })
    },
    onClearShowIncreaseData: function() {
      var e = this.data.showIncreaseData;
      e.forEach((function(e) {
        e.checked = !1, e.products.forEach((function(e) {
          e.checked = 0
        }))
      })), this.setData({
        showIncreaseData: e
      })
    },
    setFFPoint: function(e, t) {
      var r = t.products,
        n = void 0 === r ? [] : r,
        a = n.length ? n[0].skuCode : t.skuCode || "",
        s = {
          shelfCode: t.shelfCode,
          shelfInfo: t.productName + "-" + a + "-" + t.salePrice
        };
      c.pushEvent(e, s)
    },
    setFFPoint_book2: function(e) {
      var r = getCurrentPages();
      r && r.length > 0 && r[r.length - 1].pushFFFlightEvent(t({}, e))
    }
  }
});