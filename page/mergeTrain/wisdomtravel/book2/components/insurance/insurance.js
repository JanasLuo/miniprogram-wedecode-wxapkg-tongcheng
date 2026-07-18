require("../../../common/js/trackEvent");
var e = require("../../../../../mergeTraincommon/new/store/store"),
  t = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    insuranceShelfData: {
      type: Array,
      value: [],
      observer: function(e) {
        this.setData({
          showList: e.map((function(e) {
            return e.currentSaleInfo = e.saleInfo[0], e.selectedInsTypeId = 0, e
          })),
          showMoreTag: !0
        })
      }
    },
    passengers: {
      type: Array,
      value: [],
      observer: function(e) {
        this.setData({
          passengersLength: e.length
        })
      }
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
    showList: [],
    showMoreTag: !0,
    choosedNum: 0,
    configTextList: {},
    passengersLength: 0,
    isNewInsStyle: !1
  },
  attached: function() {
    var r = this,
      s = this.data.insuranceShelfData;
    if (this.setData({
        showList: s,
        showMoreTag: !0,
        passengersLength: this.data.passengers.length,
        isNewInsStyle: "FF" == this.data.transferType
      }), s && s.length) {
      s.forEach((function(e, s) {
        var a = {
          skuCode: e.skuCode,
          spuCode: e.spuCode,
          categoryType: e.categoryType,
          shelfcode: e.shelfCode,
          salePrice: e.salePrice,
          totalPrice: r.data.totalPrice,
          rank: s,
          provisionalorder: r.data.tempSerialId
        };
        t.pushEvent("newhxkk-book2insurance-show", a)
      }));
      var a = s.map((function(e) {
          return e.shelfCode
        })).filter(Boolean).join(","),
        n = s.map((function(e) {
          return {
            sku: e.skuCode || "",
            price: e.salePrice || ""
          }
        }));
      t.pushEvent("book2_空空B2填写页", {
        traceid: e.trainStore.getStore("tTraceId"),
        trumber: this.data.tempSerialId,
        shelves: Array.from(new Set(a.split(","))).join(","),
        tracklist: n
      }, "保险货架有效曝光", "xcx_1")
    }
  },
  methods: {
    selectInsurance: function(r) {
      var s = this.data.showList[r.currentTarget.id];
      this.triggerEvent("choose", s), t.pushEvent("book2_空空B2填写页", {
        price: s.salePrice || "",
        name: s.productName || "",
        traceid: e.trainStore.getStore("tTraceId"),
        trumber: this.data.tempSerialId,
        shelves: s.shelfCode || "",
        type: !s.checked,
        sku: s.skuCode || ""
      }, "勾选保险", "xcx_1")
    },
    handleChoosedInsurance: function(e) {
      var t = this.data.showList;
      t.some((function(t) {
        return t.shelfCode === e.shelfCode && t.skuCode === e.skuCode ? (t.show = t.checked = e.checked, !0) : void 0
      }));
      var r = t.filter((function(e) {
        return e.checked
      }));
      this.setData({
        showList: t,
        choosedItem: r,
        choosedNum: r && r.length || 0
      })
    },
    showMore: function() {
      var e = this.data.insuranceShelfData;
      this.setData({
        showList: e,
        showMoreTag: !1
      })
    },
    checkInsDesc: function(r) {
      var s = r.currentTarget.dataset.item;
      t.pushEvent("book2_空空B2填写页", {
        price: s.salePrice || "",
        name: s.productName || "",
        traceid: e.trainStore.getStore("tTraceId"),
        trumber: this.data.tempSerialId
      }, "查看保险产品说明", "xcx_1"), this.triggerEvent("checkDesc", s)
    },
    selectInsType: function(e) {
      if (e.currentTarget.id != this.data.selectedInsTypeId) {
        var t = this.data.showList;
        this.data.choosedItem.map((function(r) {
          if (e.currentTarget.dataset.index == r.spuCode) {
            r.saleInfo.map((function(e) {
              e.checked = !1
            })), r.saleInfo[e.currentTarget.id].checked = !0;
            var s = t.findIndex((function(t) {
              return t.spuCode == e.currentTarget.dataset.index
            }));
            t[s].selectedInsTypeId = e.currentTarget.id, r.currentSaleInfo = r.saleInfo.find((function(e) {
              return e.checked
            }))
          }
        }));
        var r = this.data.choosedItem.find((function(t) {
          return t.spuCode === e.currentTarget.dataset.index
        }));
        this.setData({
          showList: t
        }), this.triggerEvent("change", r)
      }
    },
    setFFPoint: function(e, r) {
      var s = r.products,
        a = void 0 === s ? [] : s,
        n = a.length ? a[0].skuCode : r.skuCode || "",
        o = {
          shelfCode: r.shelfCode,
          shelfInfo: r.productName + "-" + n + "-" + r.salePrice
        };
      t.pushEvent(e, o)
    }
  }
});