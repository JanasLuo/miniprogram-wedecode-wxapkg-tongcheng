var t = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    products: {
      type: Array,
      value: [],
      observer: function(e) {
        if (e && e.length) {
          var r = ((e[0] || {}).products || [])[0],
            c = t.shortObj(r, "extendInfo.configTextList.productServiceDesTags", "").replace(/\@(.*?)\@/g, (function(t, e) {
              return 3 * e
            }));
          this.setData({
            showProduct: r,
            productDesTag: c,
            checked: !1
          }), r && (this.triggerEvent("select", {
            item: r,
            curChecked: !1,
            isInit: !0
          }), this.triggerEvent("show", {
            showProduct: r
          }))
        }
      }
    },
    isDoubleBtn: {
      type: Boolean,
      value: !1
    },
    curChannelShelf: {
      type: Object,
      value: null
    }
  },
  data: {
    showShelf: {},
    checked: !1
  },
  methods: {
    showProductDesc: function() {
      var t = this.data.showProduct;
      this.triggerEvent("showProductDesc", t)
    },
    select: function() {
      var t = !this.data.checked,
        e = this.data.showProduct;
      this.setData({
        checked: t
      }), this.triggerEvent("select", {
        item: e,
        curChecked: t
      }), this.triggerEvent("track", {
        item: e,
        checked: t
      })
    }
  },
  lifetimes: {
    attached: function() {
      this.triggerEvent("init")
    }
  }
});