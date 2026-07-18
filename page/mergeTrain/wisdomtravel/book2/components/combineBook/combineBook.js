var t = require("../../../common/js/trackEvent"),
  e = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    splitShelf: {
      type: Array,
      value: [],
      observer: function(t) {
        var e = this;
        this.setData({
          splitShelf: t
        }, (function() {
          e.getSplitShelf()
        }))
      }
    },
    isTongche: {
      type: Boolean
    },
    trafficInfos: {
      type: Array,
      value: [],
      observer: function(t) {
        this.pushShowEvent()
      }
    },
    planInfo: {
      type: Object,
      value: {}
    },
    urlOptions: {
      type: Object,
      value: {},
      observer: function(t) {
        if (t) {
          var e = t.planCode,
            i = void 0 === e ? "" : e,
            a = this.data.planInfo,
            s = void 0 === a ? {} : a;
          this.setData({
            isShowNewCmp: "050002" == i && "TTT" !== s.transferType
          })
        }
      }
    }
  },
  data: {
    isDefault: !1,
    isShowNewCmp: !1,
    eventType: ""
  },
  methods: {
    getSplitShelf: function() {
      var t = (this.data.splitShelf && this.data.splitShelf[0] || {}).products,
        e = t && t[0] || {},
        i = e.productName,
        a = e.salePrice,
        s = e.unit,
        n = e.data,
        o = e.skuCode,
        r = e.spuCode,
        p = (e.extendInfo || {}).configTextList;
      this.setData({
        productName: i,
        salePrice: a,
        unit: s,
        data: n,
        skuCode: o,
        spuCode: r,
        configTextList: p
      })
    },
    switchChange: function(i) {
      var a = !this.data.isDefault;
      this.setData({
        isDefault: a
      });
      var s = this.data || {},
        n = s.productName,
        o = s.salePrice,
        r = s.unit,
        p = s.data,
        h = s.skuCode,
        u = s.spuCode,
        c = s.splitShelf,
        l = s.eventType,
        d = Object.assign({}, e.shortObj(c, "0.products.0", {}));
      (0, t.setTrackPoint)("wx-zuoxitianxienew-12306hebing-click", "填写页12306一键预订点击", d, {
        eventType: l
      });
      var f = {
        isChecked: a,
        productName: n,
        salePrice: o,
        unit: r,
        data: p,
        skuCode: h,
        spuCode: u
      };
      this.triggerEvent("change", {
        splitToCombine: f
      })
    },
    pushShowEvent: function() {
      var e = (this.data.splitShelf && this.data.splitShelf[0] || {}).products,
        i = "TT";
      this.data.isTongche && (i = 0 == (this.data.trafficInfos || []).findIndex((function(t) {
        return 4 === (t.seating || {}).flag
      })) ? "TT_T" : "T_TT");
      var a = Object.assign({}, e && e[0] || {});
      this.setData({
        eventType: i
      }), (0, t.setTrackPoint)("wx-zuoxitianxienew-12306hebing-show", "填写页12306一键预订曝光", a, {
        eventType: i
      })
    }
  }
});