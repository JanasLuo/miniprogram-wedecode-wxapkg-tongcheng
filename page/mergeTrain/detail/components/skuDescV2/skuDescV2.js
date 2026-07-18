var t = require("../../../../mergeTraincommon/new/script/base");
getApp();
Component({
  options: {
    multipleSlots: !0
  },
  properties: {},
  data: {
    visible: !1,
    currentIndex: 0,
    productName: "",
    headSalePoint: "",
    compensateNotice: "",
    compensateNoticeUrl: "",
    equityInfoList: [],
    salePoint: "",
    productPhoto: "",
    productDetail: "",
    isV3: !1,
    proDetailImg: "",
    shelfEnum: t.tEnum.shelfEnum,
    sellGoodNewStyle: !1,
    sellGoodDetailInfo: {}
  },
  methods: {
    init: function(e) {
      var o = this;
      this.explainMask || (this.explainMask = this.selectComponent("#explainMask"));
      var i = e.productName,
        n = e.extendInfo,
        a = e.isV3,
        s = void 0 !== a && a,
        r = e.categoryType,
        l = e.sellGoodNewStyle,
        c = n || {},
        p = c.configTextList,
        d = c.compensateNotice,
        u = c.compensateNoticeUrl,
        h = (c.insuranceIntroduce, p || {}),
        f = h.equityInfoList,
        m = h.headSalePoint,
        g = h.salePoint,
        x = h.productPhoto,
        I = h.productDetail,
        y = h.proDetailImg,
        D = h.tipText,
        P = h.productPicture,
        v = (u || "").replace(/<p>/g, "<p style='color: #666; font-size: 12px;'>");
      this.setData({
        productName: i || "",
        headSalePoint: m || "",
        compensateNotice: d,
        compensateNoticeUrl: v,
        equityInfoList: f || [],
        salePoint: g || "",
        productPhoto: x || "",
        productDetail: I || "",
        isV3: s,
        proDetailImg: y || "",
        categoryType: r || "",
        sellGoodNewStyle: l,
        sellGoodDetailInfo: {
          productImg: P || "",
          productDetail: D || "",
          tipText: I || "",
          hideMore: !0
        }
      });
      var N = {
        showTouchBar: !1,
        scrollToTop: !0,
        boxStyle: "height: 90vh;background: #EFF1F4;",
        altHold: !0,
        safeAreaStyle: l ? "" : "background: #fff;"
      };
      e.closeFn && (N.closeFn = e.closeFn), N.buttons = [], this.data.isV3 || (N.buttons = [{
        bgColor: "#06C584",
        txt: "预订",
        fn: function() {
          o.triggerEvent("popOrderBook")
        }
      }]), r == t.tEnum.shelfEnum.sellGood && (N.buttons = [{
        bgColor: "#06C584",
        txt: l ? "确认选择" : "知道了",
        fn: function() {
          l && o.triggerEvent("sellGoodOrderBook")
        }
      }]), this.explainMask.setConfig(N)
    },
    show: function() {
      var t = this;
      this.setData({
        currentIndex: 0,
        visible: !1
      }), this.explainMask.showPopMasker((function() {
        t.setData({
          visible: !0
        })
      }))
    },
    eventhandle: function(t) {
      var e = (t.detail || {}).current;
      this.setData({
        currentIndex: e
      })
    },
    selectIndex: function(t) {
      var e = (t.currentTarget.dataset || {}).index;
      this.setData({
        currentIndex: e
      })
    },
    closePop: function() {
      this.explainMask.hidePopMasker()
    },
    goSellGoodDetail: function() {
      var t = this.data,
        e = t.equityInfoList[t.currentIndex],
        o = {
          configTextList: {
            productDetail: e.topTipText,
            productPicture: e.productPicture,
            tipText: e.productDetail,
            salePoint: e.headSalePoint
          }
        };
      this.triggerEvent("sellGoodDetailPopShow", {
        productName: e.productName,
        extendInfo: o,
        categoryType: e.equityCode,
        sellGoodNewStyle: !0
      })
    }
  }
});