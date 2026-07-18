var t = require("../../utils");
Component({
  properties: {
    couponListRsp: {
      type: Object,
      value: null
    }
  },
  data: {
    coupons: [],
    displayMode: "single",
    showAllReceiveBtn: !1
  },
  lifetimes: {
    attached: function() {
      this.updateDisplayMode()
    }
  },
  observers: {
    couponListRsp: function(t) {
      this.updateDisplayMode()
    }
  },
  methods: {
    updateDisplayMode: function() {
      var t = this.data.couponListRsp && this.data.couponListRsp.cardList || [],
        o = !1,
        s = t.length;
      if (s > 1)
        for (var e = 0; e < s; e++)
          if (-1 === t[e].status) {
            o = !0;
            break
          } var i = "single";
      2 === s ? i = "double" : s > 2 && (i = "multiple"), this.setData({
        displayMode: i,
        coupons: t,
        showAllReceiveBtn: o
      })
    },
    notAirCheckBtnClick: function() {
      (0, t.showToast)("需易安检预约成功后可领取")
    },
    allReceiveBtnClick: function() {
      this.eventTrack(0, null);
      for (var t = [], o = 0; o < this.data.coupons.length; o++) - 1 == this.data.coupons[o].status && t.push(this.data.coupons[o].batchNo);
      this.getCouponList(t)
    },
    onCouponClick: function(o) {
      var s = o.currentTarget.dataset.index,
        e = this.data.coupons[s];
      this.eventTrack(1, e), !this.data.couponListRsp || this.data.couponListRsp.airCheck ? -1 == e.status ? this.getCouponList([e.batchNo]) : (0, t.urlTap)(1, e.xcxUrl || e.h5Url) : (0, t.showToast)("需易安检预约成功后可领取")
    },
    getCouponList: function(t) {
      console.log("batchNoList", t), this.triggerEvent("getNewCoupon", {
        batchNoList: t
      })
    },
    eventTrack: function(t, o) {
      console.log("eventTrack", t, o), this.triggerEvent("couponItemClick", {
        type: t,
        couponItem: o
      })
    }
  }
});