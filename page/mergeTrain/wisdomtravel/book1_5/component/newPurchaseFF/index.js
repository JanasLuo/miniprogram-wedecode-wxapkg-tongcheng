function e(e, t) {
  if (!e) return "";
  if (!t) return e;
  var a = e.indexOf(t);
  return 0 > a ? e : e.slice(0, a) + '<span style="color:#00B7E9">' + t + "</span>" + e.slice(a + t.length)
}
var t = require("../../../../../mergeTraincommon/script/tUtil.js"),
  a = require("../../../../../mergeTraincommon/new/store/store").trainStore;
Component({
  properties: {
    seatInfo: {
      type: Object,
      value: {}
    },
    packageList: {
      type: Array,
      value: [],
      observer: function(e) {
        this.rebuildList(e)
      }
    }
  },
  data: {
    list: [],
    activeIndex: 0,
    activeProd: null,
    headerText: "",
    headerPrefix: "安心飞",
    product: null,
    cardHeight: 0
  },
  attached: function() {
    this.rebuildList(this.data.packageList)
  },
  methods: {
    rebuildList: function(t) {
      var a = function(e) {
        var t = (Array.isArray(e) ? e : []).find((function(e) {
          return !(!e || "normal" === e.type) && !(!e.configTextList && !e.configText)
        }));
        if (!t) return {
          hasData: !1
        };
        var a = t.configTextList || t.configText || {},
          r = (Array.isArray(a.serviceComparisonDescription) ? a.serviceComparisonDescription : []).map((function(e) {
            return {
              text: e && e.text || "",
              highLight: e && e.highLight || "",
              comparisonText: e && e.comparisonText || ""
            }
          })),
          i = t.extendInfo || {},
          o = Array.isArray(t.copyList) ? t.copyList : Array.isArray(i.copyList) ? i.copyList : Array.isArray(a.copyList) ? a.copyList : [];
        return {
          hasData: !0,
          shelfCode: t.shelfCode || "",
          skuCode: t.skuCode || "",
          spuCode: t.spuCode || "",
          categoryType: t.categoryType || "",
          salePrice: t.salePrice || 0,
          productName: t.productName || "",
          selectedSellingPoint: a.selectedSellingPoint || "",
          unselectedPrompt: a.unselectedPrompt || "",
          servicePoints: r,
          photo: a.photo || "",
          name: a.name || a.productName || t.productName || "",
          packSaleDetails: a.packSaleDetails || "",
          copyList: o,
          compensateNotice: i.compensateNotice || "",
          insuranceIntroduce: i.insuranceIntroduce || "",
          raw: t
        }
      }(t);
      if (a.hasData) {
        var r = a.servicePoints.map((function(t) {
          return {
            t: e(t.text, t.highLight)
          }
        }));
        r.push({
          t: "+¥" + a.salePrice + "安全保障"
        });
        var i = a.servicePoints.map((function(e) {
          return {
            t: e.comparisonText
          }
        }));
        i.push({
          t: "+¥0无安全保障"
        });
        var o = [{
            packageType: 1,
            productName: a.productName,
            salePrice: a.salePrice,
            skuCode: a.skuCode,
            shelfCode: a.shelfCode,
            points: r
          }, {
            packageType: -1,
            productName: "单机票",
            salePrice: 0,
            points: i
          }],
          c = o[0],
          s = Math.max.apply(Math, function(e) {
            if (Array.isArray(e)) {
              for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
              return a
            }
            return Array.from(e)
          }(o.map((function(e) {
            return e.points && e.points.length || 0
          }))).concat([1])),
          n = 24 * s + 14 * (s - 1) + 54;
        this.setData({
          product: a,
          list: o,
          activeIndex: 0,
          activeProd: c,
          cardHeight: n,
          headerPrefix: -1 === c.packageType ? "您已放弃保障" : "安心飞",
          headerText: -1 === c.packageType ? a.unselectedPrompt : a.selectedSellingPoint
        })
      } else this.setData({
        list: [],
        activeProd: null,
        activeIndex: 0,
        product: null,
        headerText: "",
        headerPrefix: "安心飞"
      })
    },
    onSwiperChange: function(e) {
      var r = this.data,
        i = r.list,
        o = r.product,
        c = r.activeProd,
        s = e && e.detail && e.detail.current || 0,
        n = i[s] || null;
      if (c && n && c.packageType !== n.packageType) {
        var p = -1 !== n.packageType;
        t.pushEvent("book1.5_空空页面", {
          type: p,
          traceid: a.getStore("tTraceId")
        }, "选购服务切换", "xcx_1")
      }
      this.setData({
        activeIndex: s,
        activeProd: n,
        headerPrefix: n && -1 === n.packageType ? "您已放弃保障" : "安心飞",
        headerText: n && -1 === n.packageType ? o && o.unselectedPrompt || "" : o && o.selectedSellingPoint || ""
      })
    },
    onBookTap: function(e) {
      var r = e.currentTarget.dataset.item,
        i = this.data.product,
        o = Object.assign({}, this.data.seatInfo);
      o.channelShelf = [];
      var c = r && -1 !== r.packageType;
      c && i && i.raw && (o.channelShelf = [i.raw]), t.pushEvent("book1.5_空空页面", {
        type: c,
        traceid: a.getStore("tTraceId"),
        shelves: i && i.shelfCode || "",
        sku: c && i && i.skuCode || "",
        price: c && i && i.salePrice || "",
        productType: o.productType || ""
      }, "选购服务点击订", "xcx_1"), this.triggerEvent("bookFF", o, {
        bubbles: !0,
        composed: !0
      })
    },
    onCheckDetail: function(r) {
      var i = r.currentTarget.dataset.item;
      if (i && -1 !== i.packageType) {
        var o = this.data.product;
        if (o && o.hasData) {
          var c = (o.servicePoints || []).map((function(t) {
              return {
                t: e(t.text, t.highLight)
              }
            })),
            s = {
              categoryType: o.categoryType,
              configTextList: {
                photo: o.photo,
                name: o.name,
                salePoints: c,
                packSaleDetails: o.packSaleDetails || ""
              },
              copyList: o.copyList || []
            },
            n = {
              packageSalePrice: o.salePrice || 0,
              productName: o.productName || "",
              headSalePoint: "",
              compensateNotice: o.compensateNotice || "",
              compensateNoticeUrl: "",
              insuranceIntroduce: o.insuranceIntroduce || "",
              subSkuInfos: [{
                productDetail: s
              }],
              channelShelf: [o.raw]
            };
          t.pushEvent("book1.5_空空页面", {
            shelves: o.shelfCode || "",
            traceid: a.getStore("tTraceId"),
            sku: o.skuCode || "",
            price: o.salePrice || "",
            productType: this.data.seatInfo && this.data.seatInfo.productType || ""
          }, "选购商品说明弹窗曝光", "xcx_1"), this.triggerEvent("showFFPackageDetail", {
            info: n,
            seat: this.data.seatInfo,
            layout: "horizontal"
          }, {
            bubbles: !0,
            composed: !0
          })
        }
      }
    }
  }
});