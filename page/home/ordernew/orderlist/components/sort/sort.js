var r = require("../../util/util.js"),
  e = "https://file.40017.cn/touchweixinqq/wxapp/img/order/icon_yd.png",
  t = "https://file.40017.cn/touchweixinqq/wxapp/img/order/icon_default_yd.png",
  o = "https://file.40017.cn/touchweixinqq/wxapp/img/order/icon_cf.png",
  s = "https://file.40017.cn/touchweixinqq/wxapp/img/order/icon_default_cf.png";
Component({
  properties: {
    viewInVoice: {
      type: Boolean,
      observer: function(r, e) {
        !0 === r ? this.setData({
          containerClass: "sort-box-invoice"
        }) : this.setData({
          containerClass: "sort-box"
        })
      }
    },
    invoiceUrl: {
      type: String,
      observer: function(r, e) {}
    },
    initSortType: Number
  },
  data: {
    sortType: "order",
    orderTxtClass: "sort-choose",
    orderIconUrl: e,
    travelTxtClass: "sort-nochoose",
    travelIconUrl: s,
    containerClass: "sort-box"
  },
  methods: {
    sortOrderTimeTap: function() {
      "order" != this.data.sortType && (this.setData({
        sortType: "order",
        orderIconUrl: e,
        orderTxtClass: "sort-choose",
        travelIconUrl: s,
        travelTxtClass: "sort-nochoose"
      }), this.triggerEvent("sortOrderTime"))
    },
    sortTravelTimeTap: function() {
      "travel" != this.data.sortType && (this.setData({
        sortType: "travel",
        orderIconUrl: t,
        orderTxtClass: "sort-nochoose",
        travelIconUrl: o,
        travelTxtClass: "sort-choose"
      }), this.triggerEvent("sortTravelTime"))
    },
    filterIndent: function() {
      wx.navigateTo({
        url: "/page/home/ordernew/indents/filtrate/filtrate"
      }), (0, r.appendTrack)("^分类订单^")
    },
    gotoInvoice: function() {
      wx.navigateTo({
        url: "/page/home/ordernew/airlines/invoice/invoice?invoiceUrl=" + this.properties.invoiceUrl
      }), (0, r.appendTrack)("^开发票^")
    }
  },
  ready: function() {
    0 == this.properties.initSortType ? this.setData({
      sortType: "order",
      orderIconUrl: e,
      orderTxtClass: "sort-choose",
      travelIconUrl: s,
      travelTxtClass: "sort-nochoose"
    }) : this.setData({
      sortType: "travel",
      orderIconUrl: t,
      orderTxtClass: "sort-nochoose",
      travelIconUrl: o,
      travelTxtClass: "sort-choose"
    })
  }
});