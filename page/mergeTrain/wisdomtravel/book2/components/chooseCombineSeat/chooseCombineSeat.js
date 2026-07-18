var e = require("../../../common/js/trackEvent");
require("../../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    shelfETicketSeat: {
      type: Object,
      value: {}
    },
    showMZ: {
      type: Boolean,
      value: !1
    },
    passengers: Array,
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
    hideRoute: {
      type: Boolean,
      value: !1
    },
    choosedSeatShelf: {
      type: Array,
      value: []
    },
    id: {
      type: Number,
      value: 0
    }
  },
  data: {
    showMZTips: !1,
    mzTipsArr: ["无指定座位将转购其他座席(退选座费),退改手续费需自行承担"],
    productServiceDesArr: [],
    chooseNum: 0,
    acceptOtherSeat: !0
  },
  attached: function() {
    var t = this.data.shelfETicketSeat.shelfInfo,
      a = t && t[0] && t[0].configTextList || {} || {},
      r = a.productServiceDes,
      s = (a.subTitle, r && r.split("<br/>") || []);
    this.setData({
      productServiceDesArr: s,
      showMZTips: t.filter((function(e) {
        return e.num > 0
      })).length > 0
    }), (0, e.setTrackPoint)("hxtianxiepage-lianzuofuwu-show", "连坐服务曝光", t[0])
  },
  methods: {
    select: function(t) {
      var a = this.data || {},
        r = a.shelfETicketSeat,
        s = a.passengers,
        c = a.chooseNum,
        n = a.acceptOtherSeat,
        h = a.bothAcceptOtherSeat;
      0 == (r && r.shelfInfo && r.shelfInfo[t.currentTarget.id] && r.shelfInfo[t.currentTarget.id].num || 0) ? (r.shelfInfo[t.currentTarget.id].num = "0" === r.shelfInfo[t.currentTarget.id].orderForm ? 1 : s.length, c = 1, (0, e.setTrackPoint)("hxtianxiepage-lianzuofuwu-click", "连坐服务选择", r.shelfInfo[t.currentTarget.id])) : (r.shelfInfo[t.currentTarget.id].num = 0, c = 0), this.setAcceptOtherSeat(r, n || h), this.setData({
        shelfETicketSeat: r,
        showMZTips: !0,
        chooseNum: c
      }), r.shelfInfo[t.currentTarget.id]._type = "chooseCombineSeat", this.triggerEvent("change", {
        shelfETicketSeat: r
      }), this.triggerEvent("pushShelfEvent", {
        shelfInfo: [r.shelfInfo[t.currentTarget.id]],
        type: c > 0 ? "click" : "cancel"
      })
    },
    showProductInfo: function() {
      var e = (this.data || {}).shelfETicketSeat,
        t = this.selectComponent("#combineInfo");
      this.triggerEvent("pushShelfEvent", {
        shelfInfo: e.shelfInfo,
        type: "detail-click"
      }), t && t.setConfig({
        title: this.data.shelfETicketSeat.shelfInfo[0].productName,
        zIndex: 110
      }).show()
    },
    setAcceptOtherSeat: function(e, t) {
      e.shelfInfo.map((function(e) {
        return e.num > 0 ? e.acceptOtherSeat = t : e.acceptOtherSeat = !1, e.defaultAcceptOtherSeat = !0, e
      }))
    }
  }
});