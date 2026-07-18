var e = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    loveCare: Boolean,
    btnTxt: String,
    zrqpScene: Number,
    sku: {
      type: Object,
      value: null,
      observer: function(e) {
        e && this.init(e)
      }
    },
    kpBg: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    kp: null
  },
  methods: {
    filterZrqpSku: function(t) {
      return t.map((function(t) {
        var r = [],
          o = (t || {}).productCategories || [],
          i = !0,
          n = !1,
          s = void 0;
        try {
          for (var a, u = o[Symbol.iterator](); !(i = (a = u.next()).done); i = !0) {
            var c = a.value,
              p = c.products || [];
            if (p.length && -1 != ["9513", "9049"].indexOf(c.categoryType))
              if ("9513" == c.categoryType) r.push(c);
              else if ("9049" == c.categoryType) {
              p.find((function(t) {
                return e.shortObj(t, "extendInfo.subSkuInfos", []).find((function(e) {
                  return e && "9513" == e.cateCode
                }))
              })) && r.push(c)
            }
          }
        } catch (e) {
          n = !0, s = e
        } finally {
          try {
            !i && u.return && u.return()
          } finally {
            if (n) throw s
          }
        }
        t && (t.productCategories = r)
      })), t
    },
    init: function(t) {
      var r = this.filterZrqpSku(t.shelfDetails || []),
        o = e.shortObj(r, "0.productCategories.0.products.0", null);
      if (o) {
        o.SalePrice = o.salePrice, o._uuid = t.uuid, o.shelfCode = e.shortObj(r, "0.shelfCode", ""), this._sku = o;
        var i = {};
        i.SalePrice = o.salePrice, i.TagText = o.productName, i.ExplainOne = o.extendInfo.configTextList.selectPointSummary, i.showTag = o.extendInfo.productServiceTags, i.productServiceDes = o.extendInfo.configTextList.productServiceDes, i.BtnText = "抢票", i._DownBtn = "+" + o.salePrice + "/张", i.shelfCode = o.shelfCode, i.skuCode = o.skuCode, i.spuCode = o.spuCode, i.categoryType = o.categoryType, this.setData({
          kp: i
        }), this.triggerEvent("setZrqp", 1), this.pVal = {
          scene: this.data.zrqpScene,
          skucode: o.skuCode,
          spucode: o.spuCode,
          categoryType: o.categoryType,
          shelfcode: e.shortObj(r, "0.shelfCode", "")
        }, e.pushEvent("zg-yindaozhuanrenqiang-show", this.pVal)
      }
    },
    buy: function() {
      this.triggerEvent("buyZrqp", this._sku), e.pushEvent("zg-yindaozhuanrenqiang-click", this.pVal)
    },
    showExplain: function() {
      var e = this.selectComponent("#explainMask");
      e && e.setConfig({
        title: this.data.kp.TagText
      }).show(), this.triggerEvent("zrqpExplain", this._sku)
    }
  }
});