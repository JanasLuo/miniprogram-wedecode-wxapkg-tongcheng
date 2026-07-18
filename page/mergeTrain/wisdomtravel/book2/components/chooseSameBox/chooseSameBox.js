require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    shelfETicketSeat: {
      type: Object,
      value: {},
      observer: function(e, t) {
        this.syncSameBox()
      }
    },
    passengers: {
      type: Array,
      value: []
    },
    isSelectAllSameBox: Boolean,
    routeIndex: Number,
    bothAcceptOtherSeat: Boolean,
    cacheAcceptOtherSeat: {
      type: Object,
      value: {
        1: !1,
        2: !1
      },
      observer: function(e, t) {
        e[this.data.shelfETicketSeat.routeIndex] ? this.setData({
          acceptOtherSeat: !0
        }) : e[1] || e[2] || !t[1] && !t[2] || this.setData({
          acceptOtherSeat: !1
        })
      }
    },
    choosedSeatShelf: {
      type: Array,
      value: []
    },
    id: {
      type: Number,
      value: 0
    },
    showMZ: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    recommendPoint: "",
    checked: !1,
    tipMask: {
      visible: !1,
      type: "default",
      title: "",
      content: "",
      currentData: {
        showBtn: !1,
        cancelBtnText: "",
        sureBtnText: "",
        checked: "0",
        spuCode: ""
      }
    },
    mzTipsArr: [],
    sameBox: {},
    acceptOtherSeat: !0,
    isBanSelect: !1
  },
  attached: function() {
    this.syncSameBox(!0)
  },
  methods: {
    syncSameBox: function(t) {
      var a = (this.data.shelfETicketSeat || {}).shelfInfo || [],
        s = a.filter((function(e) {
          return "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfCode
        })),
        c = [0, 0, 0],
        n = (this.data.passengers || []).length;
      a.filter((function(e) {
        return ["HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"].includes(e.shelfCode)
      })).forEach((function(e, t) {
        e.num && (c[t] = e.num)
      }));
      var i = c.some((function(e) {
        return e > 2
      }));
      if (n >= 3 && i && !this.data.checked) return this.setData({
        isBanSelect: !0
      }), !1;
      if (s.length > 0) {
        var o = s[0],
          r = e.shortObj(o, "configTextList.recommendTag", ""),
          h = e.shortObj(o, "num", 0),
          l = [],
          f = "";
        this.data.checked && (f = e.shortObj(o, "configTextList.proUseDse", "")), f && "" != f && (l = (l = f.split("<br/>") || []).filter((function(e) {
          return "" != e
        }))), this.setData({
          recommendPoint: r || "",
          mzTipsArr: l,
          checked: h > 0,
          sameBox: o,
          isBanSelect: !1
        }), t && this.trackByShow()
      } else this.setData({
        sameBox: {},
        checked: !1
      })
    },
    onItemChecked: function(e) {
      var t = !this.data.checked;
      t && this.trackByClick(), this.setData({
        checked: t
      });
      var a = this.data.shelfETicketSeat,
        s = (a.shelfInfo || []).findIndex((function(e) {
          return "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfCode
        }));
      a.shelfInfo[s] && (a.shelfInfo[s].num = t ? "0" === a.shelfInfo[s].orderForm ? 1 : this.data.passengers.length : 0, a.shelfInfo[s]._type = "chooseSameBox", this.setAcceptOtherSeat(a, this.data.acceptOtherSeat || this.data.bothAcceptOtherSeat), this.triggerEvent("change", {
        checked: t,
        data: a
      }), this.triggerEvent("pushShelfEvent", {
        shelfInfo: [a.shelfInfo[s]],
        type: t ? "click" : "cancel"
      }))
    },
    trackByShow: function() {
      var t = this.data.sameBox || {},
        a = {
          skuCode: t.skuCode,
          spuCode: t.spuCode,
          salePrice: t.salePrice,
          categoryType: t.categoryType,
          shelfCode: t.shelfCode
        };
      e.pushEvent("hxtianxiepage-tongbaoxiang-show", a)
    },
    trackByClick: function() {
      var t = this.data.sameBox || {},
        a = {
          skuCode: t.skuCode,
          spuCode: t.spuCode,
          salePrice: t.salePrice,
          categoryType: t.categoryType,
          shelfCode: t.shelfCode
        };
      e.pushEvent("hxtianxiepage-tongbaoxiang-click", a)
    },
    onTipShow: function() {
      var e = this.data.shelfETicketSeat.shelfInfo || [],
        t = e.findIndex((function(e) {
          return "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfCode
        }));
      if (e[t]) {
        var a = this.data.tipMask;
        a.visible = !0, a.title = e[t].productName, a.content = e[t].configTextList.productServiceDes ? e[t].configTextList.productServiceDes.replace(/&nbsp;/g, "") : "", a.type = "default", a.currentData = {
          cancelBtnText: "",
          sureBtnText: "",
          showBtn: !1,
          spuCode: "",
          checked: this.data.checked
        }, this.triggerEvent("pushShelfEvent", {
          shelfInfo: [e[t]],
          type: "detail-click"
        }), this.setData({
          tipMask: a
        })
      }
    },
    setAcceptOtherSeat: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments[1],
        a = (e.shelfInfo || []).filter((function(e) {
          return "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfCode
        }));
      a.map((function(e) {
        return e.num > 0 ? e.acceptOtherSeat = t : e.acceptOtherSeat = !1, e.defaultAcceptOtherSeat = !0, e
      }))
    }
  }
});