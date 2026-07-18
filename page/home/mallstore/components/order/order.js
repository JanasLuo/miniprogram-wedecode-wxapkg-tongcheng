var e = require("../../util/util.js");
Component({
  properties: {
    count: {
      type: Number,
      value: 1
    },
    addressCode: {
      type: String,
      value: ""
    },
    zoneId: {
      type: String,
      value: ""
    },
    skuId: {
      type: Number,
      value: ""
    },
    storeCode: {
      type: String,
      value: ""
    },
    denomination: {
      type: Number,
      value: ""
    },
    channelCode: {
      type: String,
      value: ""
    },
    virtualRechargeInterfaceId: {
      type: Number,
      value: ""
    }
  },
  data: {
    count: 1,
    conformData: {},
    productCount: 1,
    productCalculate: {},
    upSku: {},
    channelCode: "",
    denomination: ""
  },
  lifetimes: {
    attached: function() {
      this.getOrderInfo(), e.pageMallOrder(), e.evMallOrder("^虚拟下单组件^", "".concat(this.properties.skuId, "^").concat(this.properties.channelCode), "访问")
    }
  },
  methods: {
    onLoad: function(e) {
      this.properties = Object.assign(e, this.properties)
    },
    minCount: function() {
      var t = this;
      if (wx.showLoading({
          title: "加载中"
        }), t.data.productCount <= 1) return wx.hideLoading(), void e.showToast("至少购买一件哦~");
      t.setData({
        productCount: t.data.productCount - 1
      }), t.calculateInfo(t.data.upSku, t.data.productCount), e.evMallOrder("^虚拟下单组件^数量减少^", t.data.productCount, "点击")
    },
    bindKeyInput: function(t) {
      var a = this,
        o = t.currentTarget.dataset.item,
        r = t.detail.value;
      0 != o ? (0 == r && a.setData({
        productCount: 1
      }), r > o ? (e.showToast("超过最大购买限制!"), a.setData({
        productCount: o
      })) : a.setData({
        productCount: r
      }), e.evMallOrder("^虚拟下单组件^数量输入^", r, "点击")) : a.setData({
        productCount: 1
      })
    },
    blurInput: function(e) {
      var t = this,
        a = e.currentTarget.dataset.item,
        o = e.detail.value;
      0 == o ? t.setData({
        productCount: 1
      }) : o >= a ? t.setData({
        productCount: a
      }) : t.setData({
        productCount: o
      }), wx.showLoading({
        title: "加载中"
      }), t.calculateInfo(t.data.upSku, t.data.productCount)
    },
    addCount: function(t) {
      var a = this,
        o = t.currentTarget.dataset.item;
      wx.showLoading({
        title: "加载中"
      }), o && (a.data.productCount < o && a.setData({
        productCount: Number(a.data.productCount) + 1
      }), a.data.productCount == o && (wx.hideLoading(), e.showToast("超过最大购买限制！")), a.calculateInfo(a.data.upSku, a.data.productCount), e.evMallOrder("^虚拟下单组件^数量增加^", a.data.productCount, "点击"))
    },
    getOrderInfo: function() {
      var t = this;
      e.intPostUnifi({
        servicename: "spuApi/spus/fillOrderDetail",
        param: {
          addressCode: this.properties.addressCode || this.addressCode,
          denomination: this.properties.denomination || this.denomination,
          refid: this.properties.refid || this.refid,
          skuId: this.properties.skuId || this.skuId,
          storeCode: this.properties.storeCode || this.storeCode,
          virtualRechargeInterfaceId: this.properties.virtualRechargeInterfaceId || this.virtualRechargeInterfaceId,
          zoneId: this.properties.zoneId || this.zoneId
        },
        success: function(e) {
          200 == e.code && e.data && (t.setData({
            conformData: e.data
          }), t.calculateInfo(e.data.skus[0], 1))
        }
      })
    },
    calculateInfo: function(t, a) {
      var o, r = this;
      t && (o = Object.assign(t, {
        number: a,
        skuId: t.id,
        denomination: 0
      })), e.intPostUnifi({
        servicename: "spuApi/spus/discountsCalculate",
        param: {
          addressCode: this.properties.addressCode,
          selectedCouponCodes: [],
          selectedDeductCoin: 0,
          skus: [o],
          suggestCoupon: 0,
          suggestCoin: 0,
          suggestGiftCard: 0
        },
        success: function(e) {
          200 == e.code && e.data && (wx.hideLoading(), r.setData({
            productCalculate: e.data,
            upSku: o
          }))
        }
      })
    },
    subOrder: function(t) {
      var a = this,
        o = t.currentTarget.dataset.item;
      e.evMallOrder("^虚拟下单组件^立即下单^", "^".concat(a.properties.skuId, "^").concat(a.properties.refid), "点击"), o ? e.showToast(o) : e.intPostUnifi({
        servicename: "orderApi/orders/submitOrder",
        param: {
          addressCode: "",
          denomination: a.properties.denomination || a.data.denomination || 0,
          chooseCoins: a.data.productCalculate.coinInfo.selectedCoin,
          chooseCouponCodes: [],
          isShoppingCart: 0,
          nickName: "",
          payAmount: "0.00",
          phoneNumber: "",
          bookMan: "",
          bookManIdNo: "",
          skuList: [a.data.upSku],
          suggestCoupon: 0,
          validateCode: "",
          zoneId: a.properties.zoneId || a.data.zoneId || 0,
          suggestGiftCard: 0,
          channelCode: a.properties.channelCode || a.data.channelCode || "skyline-0"
        },
        success: function(t) {
          if (200 == t.code && t.data) {
            var a = t.data;
            if (a.result) {
              var o = a.orderPaySuccessUrl;
              if (0 == o.indexOf("/page/")) wx.redirectTo({
                url: o
              });
              else {
                var r = "/page/home/webview/webview?hideShare=1&isRdUserId=1&src=".concat(encodeURIComponent(o));
                wx.redirectTo({
                  url: r
                })
              }
            } else {
              if (a.failInfo.length > 0) return void e.showToast(a.message || "下单失败！");
              e.showToast(a.message || "下单失败！")
            }
          } else e.showToast(t.message || "程程开小差了~")
        }
      })
    },
    closed: function() {
      wx.navigateBack({
        delta: 1
      }), e.evMallOrder("^虚拟下单组件^", "".concat(this.properties.skuId, "^").concat(this.properties.channelCode), "关闭")
    }
  }
});