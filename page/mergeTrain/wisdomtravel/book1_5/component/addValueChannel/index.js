require("../../../../../../@babel/runtime/helpers/Objectvalues");
var e = require("../../../common/js/shelf"),
  t = (require("../../book1_5Store.js"), require("../../../../../mergeTraincommon/script/tUtil"));
Component({
  properties: {
    channelTT12306ShowShelfList: {
      type: Array,
      value: []
    },
    seating: {
      type: Object,
      value: {}
    },
    trafficInfos: {
      type: Array,
      value: []
    },
    isWorkTime: Boolean,
    addValPopShelf: {
      type: Object,
      value: {},
      observer: function(e) {
        e && e["HX-WECHAT-CX-HX-CCXQ-P15"] ? (this.setData({
          popShelf: e["HX-WECHAT-CX-HX-CCXQ-P15"]
        }), this.showAddValueChangePop(e)) : this.setData({
          popShelf: []
        })
      }
    }
  },
  data: {
    bookTypeEm: {
      "0y12306fkyd": "12306split",
      "5y12306yjyd": "12306youxiang",
      "15dzkpbjsydzxxzy": "fast",
      "10yptydzxxzy": "normal",
      "12306ydyyq": "prebook"
    }
  },
  methods: {
    showInfo: function(t) {
      var o = t.currentTarget.dataset,
        a = o.item,
        n = o.poptype,
        s = a.extendInfo || {},
        i = s.insuranceIntroduce,
        r = s.compensateNotice,
        d = s.compensateNoticeUrl,
        p = void 0 === d ? "" : d,
        u = (a.configTextList || {}).productServiceDes,
        c = (a || {}).shelfCode,
        h = "",
        l = "";
      r ? (l = r, h = p) : i && (h = (0, e.handleInsuranceIntroduce)({
        shelfCode: c,
        insuranceIntroduce: i,
        products: [a]
      })), "pop" === n && this.onPushAddChangeValue("wx-train-HXP15HG-detail-click"), (u || h) && (this.popMask = this.selectComponent("#popMask"), (u || h) && (this.setData({
        productServiceDes: u,
        compensateNoticeText: l,
        insuranceIntroduce: h
      }), this.popMask && this.popMask.setConfig({
        title: "" + a.productName
      }).show()), this.triggerEvent("pushAddValChannelEvent", {
        value: a
      }))
    },
    bookType: function(e) {
      "pop" === (e.currentTarget.dataset || {}).poptype && this.onPushAddChangeValue("wx-train-HXP15HG-book-click"), this.triggerEvent("newbookType", e)
    },
    showAddValueChangePopBefore: function() {
      this.triggerEvent("onClickAddValueChangePop", {}, {
        bubbles: !0,
        composed: !0
      })
    },
    showAddValueChangePop: function(e) {
      var t = this.selectComponent("#addValueTTChange");
      this.onPushAddChangeValue("wx-train-HXP15HG-click"), t && t.setConfig({
        title: "",
        zIndex: 10,
        showTouchBar: !1,
        buttons: []
      }).show()
    },
    onPushAddChangeValue: function(e) {
      var o = this.data.trafficInfos || [],
        a = this.data.seating || {},
        n = [],
        s = "",
        i = "",
        r = o.map((function(e) {
          return function(e) {
            return {
              arrStationCode: e.toStationCode,
              arrStationName: e.toStation,
              arrTime: e.toDateTime,
              trainNo: e.trafficNo,
              depStationCode: e.fromStationCode,
              depStationName: e.fromStation,
              depTime: e.fromDateTime,
              segmentIndex: e.stageNo,
              seatinfo: [a.seatName, a.price, a.seats].join("-")
            }
          }(e)
        })),
        d = "HX-WECHAT-CX-HX-CCXQ-P15";
      a.shelfInfo && a.shelfInfo[d] && Object.values(a.shelfInfo[d]).forEach((function(e, t) {
        s = !s && e.requestId, i = !i && e.traceId, n.push({
          skucode: e.skuCode,
          spucode: e.spuCode,
          categoryType: e.categoryType,
          shelfCode: e.shelfCode,
          position: t + 1,
          skuCode: e.skuCode,
          spuCode: e.spuCode,
          salePrice: e.salePrice
        })
      })), t.pushEvent(e, {
        tripSegments: r,
        requestId: s,
        traceId: i,
        itemList: n
      }, d)
    }
  }
});