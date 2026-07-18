var t = require("../../../../../@babel/runtime/helpers/objectWithoutProperties"),
  e = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../utils"),
  i = ["listKey"];
Component({
  properties: {
    couponListRsp: {
      type: Object,
      value: null
    }
  },
  data: {
    cardList: [],
    totalCount: 0,
    claimableCount: 0,
    showExpandBar: !1,
    expanded: !1
  },
  observers: {
    couponListRsp: function() {
      this.updateDisplay()
    }
  },
  lifetimes: {
    attached: function() {
      this.updateDisplay()
    }
  },
  methods: {
    buildCardList: function() {
      var t = this.data.couponListRsp;
      return (t && Array.isArray(t.cardList) ? t.cardList : []).map((function(t, a) {
        return e(e({}, t), {}, {
          listKey: "".concat(t.batchNo || "idx", "_").concat(a)
        })
      }))
    },
    parseListIndex: function(t) {
      var e = Number(t);
      return Number.isNaN(e) || e < 0 ? -1 : e
    },
    getCardByIndex: function(t) {
      var e = this.parseListIndex(t);
      return e < 0 ? null : this.data.cardList[e] || null
    },
    toRawCard: function(e) {
      if (!e) return null;
      e.listKey;
      return t(e, i)
    },
    updateDisplay: function() {
      for (var t = this.buildCardList(), e = 0, a = 0; a < t.length; a++) - 1 == t[a].status && (e += 1);
      var i = t.length,
        n = i > 3,
        r = {
          cardList: t,
          totalCount: i,
          claimableCount: e,
          showExpandBar: n
        };
      (!n && this.data.expanded || n && i != this.data.totalCount && this.data.expanded) && (r.expanded = !1), this.setData(r)
    },
    onCardTap: function(t) {
      var e = (t.currentTarget.dataset || {}).index,
        i = this.getCardByIndex(e);
      if (i)
        if (this.eventTrack(this.toRawCard(i)), -1 == i.status) {
          if (!("special" != i.type || this.data.couponListRsp && this.data.couponListRsp.airCheck)) return void(0, a.showToast)("需易安检预约成功后可领取");
          this.getCouponList([i.batchNo])
        } else(0, a.urlTap)(1, i.xcxUrl || i.h5Url)
    },
    onToggleExpand: function() {
      var t = !this.data.expanded;
      this.setData({
        expanded: t
      }), this.triggerEvent("expandToggle", {
        expanded: t
      })
    },
    getCouponList: function(t) {
      this.triggerEvent("getNewCoupon", {
        batchNoList: t
      })
    },
    eventTrack: function(t) {
      this.triggerEvent("couponItemClick", {
        type: 1,
        couponItem: t
      })
    }
  }
});