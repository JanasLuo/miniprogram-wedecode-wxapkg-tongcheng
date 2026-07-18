var e = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    sameVanShelf: {
      type: Array,
      observer: function(e, t) {
        e && e.length && (this.setData({
          productInfo: e
        }), this.pushEvent("tonglinchexiang-show", e))
      }
    },
    bookType: String,
    disabled: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    productInfo: [],
    productServiceDes: "",
    BOOKTYPEEUM: {
      "12306split": 0,
      "12306splitToCombine": 1,
      "12306youxiang": 1,
      normal: 2,
      fast: 3
    }
  },
  methods: {
    choose: function() {
      this.triggerEvent("change"), this.pushEvent("tonglinchexiang-click", this.data.productInfo)
    },
    showSameVanPopMask: function(t) {
      var o = (t.currentTarget.dataset || {}).item,
        s = e.shortObj(o, "configTextList.productServiceDes", "");
      this.setData({
        productServiceDes: s
      });
      var n = this.selectComponent("#sameVanPopMask");
      n && n.setConfig({
        title: o.productName + "详情",
        zIndex: 110,
        buttons: []
      }).show(), this.triggerEvent("showInfo")
    },
    pushEvent: function(t, o) {
      var s = this.data,
        n = s.bookType,
        i = s.BOOKTYPEEUM,
        a = o.map((function(e) {
          var t = e || {},
            o = t.categoryType,
            s = t.shelfCode,
            a = t.skuCode,
            r = t.spuCode;
          return {
            source: i[n] || "",
            categoryType: o,
            shelfCode: s,
            skuCode: a,
            spuCode: r
          }
        }));
      e.pushEvent(t, a)
    },
    showTip: function() {
      e.showToast("当前服务不可选")
    }
  }
});