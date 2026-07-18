var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (e[i] = o[i])
    }
    return e
  },
  t = require("../../../../mergeTraincommon/new/script/base");
getApp();
Component({
  options: {
    multipleSlots: !0
  },
  properties: {
    ccxqiNew: {
      type: String,
      value: ""
    }
  },
  data: {
    showToggle: !1,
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
    init: function(o) {
      var i = this;
      this.explainMask || (this.explainMask = this.selectComponent("#explainMask"));
      var n = this.data.ccxqiNew,
        a = o.productName,
        s = o.extendInfo,
        r = o.isV3,
        l = void 0 !== r && r,
        c = o.categoryType,
        u = o.sellGoodNewStyle,
        p = s || {},
        d = p.configTextList,
        h = p.compensateNotice,
        g = p.compensateNoticeUrl,
        f = (p.insuranceIntroduce, d || {}),
        x = f.equityInfoList,
        m = f.headSalePoint,
        v = f.headSalePoint1,
        T = f.headSalePoint2,
        y = f.salePoint,
        w = f.productPhoto,
        D = f.productDetail,
        P = f.proDetailImg,
        k = f.tipText,
        b = f.productPicture,
        I = (g || "").replace(/<p>/g, "<p style='color: #666; font-size: 12px;'>");
      this.setData({
        productName: a || "",
        headSalePoint: ("A" == n ? v : T) || m,
        compensateNotice: h,
        compensateNoticeUrl: I,
        equityInfoList: (x || []).map((function(t) {
          return e({}, t, {
            open: !1
          })
        })),
        salePoint: y || "",
        productPhoto: w || "",
        productDetail: D || "",
        isV3: l,
        proDetailImg: P || "",
        categoryType: c || "",
        sellGoodNewStyle: u,
        sellGoodDetailInfo: {
          productImg: b || "",
          productDetail: k || "",
          tipText: D || "",
          hideMore: !0
        }
      }, (function() {
        var e = {
          showCloseBtn: !1,
          showTouchBar: !1,
          scrollToTop: !0,
          boxStyle: "A" == n ? "height: 718px;background: url(https://file.40017.cn/trainwechat/product/img/pop-bg.png) top / cover no-repeat;background-position: 0 19px;" : "background: #EFF1F4;",
          altHold: "A" == n,
          safeAreaStyle: u ? "" : "background: #fff;"
        };
        o.closeFn && (e.closeFn = function() {
          i.eventhandle({
            detail: {
              current: 0
            }
          }), o.closeFn(), i.setData({
            visible: !1
          })
        }, i.closeFn = e.closeFn), e.buttons = [], i.data.isV3 || (e.buttons = [{
          style: "background: linear-gradient(90deg, #9F5831 -17%, #4E2917 113%); color: #FFEADA;",
          txt: "A" == n ? "立即预订" : "预订",
          fn: function() {
            i.triggerEvent("popOrderBook")
          }
        }]), c == t.tEnum.shelfEnum.sellGood && (e.buttons = [{
          bgColor: "#06C584",
          txt: u ? "确认选择" : "知道了",
          fn: function() {
            u && i.triggerEvent("sellGoodOrderBook")
          }
        }]), i.explainMask.setConfig(e)
      }))
    },
    closeSkuDescFn: function() {
      this.closeFn && this.closeFn(), this.closePop()
    },
    show: function() {
      var e = this;
      this.explainMask.showPopMasker((function() {
        e.setData({
          visible: !0
        }), e.checkTextOverflow()
      }))
    },
    checkTextOverflow: function() {
      var e = this;
      this.data.showToggle || setTimeout((function() {
        var t = e.createSelectorQuery(),
          o = !1;
        t.select("#rich-text").boundingClientRect(), t.exec((function(t) {
          if (t && t[0]) {
            var i = t[0].height;
            o = i > 126
          }
          e.setData({
            showToggle: o
          })
        }))
      }), 50)
    },
    handleToggle: function() {
      var e = this.data.showToggle;
      this.setData({
        showToggle: !e
      })
    },
    eventhandle: function(e) {
      var t = this,
        o = (e.detail || {}).current;
      this.setData({
        showToggle: !1,
        currentIndex: o
      }, (function() {
        t.checkTextOverflow()
      }))
    },
    selectIndex: function(e) {
      var t = (e.currentTarget.dataset || {}).index,
        o = this.data.equityInfoList;
      o[t].open = !o[t].open, this.setData({
        equityInfoList: o
      })
    },
    closePop: function() {
      this.explainMask.hidePopMasker()
    },
    goSellGoodDetail: function(e) {
      var t = (e.currentTarget.dataset || {}).index,
        o = this.data.equityInfoList[t],
        i = {
          configTextList: {
            productDetail: o.topTipText,
            productPicture: o.productPicture,
            tipText: o.productDetail,
            salePoint: o.headSalePoint
          }
        };
      this.triggerEvent("sellGoodDetailPopShow", {
        productName: o.productName,
        extendInfo: i,
        categoryType: o.equityCode,
        sellGoodNewStyle: !0
      })
    }
  }
});