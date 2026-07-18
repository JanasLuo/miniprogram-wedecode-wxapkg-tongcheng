var e = require("../../../../mergeTraincommon/new/script/api"),
  r = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    preOrder: {
      type: Object,
      value: null,
      observer: function() {
        this.initObserver(), this.resetTimer()
      }
    },
    listUIAB: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    timeData: {
      differTime: 0,
      isLess10Minute: !0,
      day: "00",
      hour: "00",
      minute: "00",
      second: "00"
    },
    sub: ""
  },
  ready: function() {
    var e = this.data.preOrder ? "prefilledOrderEntrance-show" : "prefilledEntrance-show";
    r.pushEvent(e)
  },
  detached: function() {
    this.clearTimer(), this.observer && this.observer.disconnect()
  },
  methods: {
    showPreBookTip: function() {
      this.triggerEvent("showPreBookTip")
    },
    goPreBookList: function() {
      this.triggerEvent("goPreBookList")
    },
    initObserver: function() {
      var e = this;
      return this.data.preOrder ? void this.triggerEvent("getPageObserver", {
        fn: function(r) {
          e.observer = r, r.relativeTo("#scroll-view", {
            top: 0
          }).observe("#prefillOrder >>> .pre-book", (function(r) {
            ((r || {}).intersectionRatio || 0) > 0 ? e.resetTimer() : e.clearTimer()
          }))
        }
      }) : void(this.observer && this.observer.disconnect())
    },
    resetTimer: function() {
      this.clearTimer();
      var e = this.data.preOrder;
      if (e) {
        var t = r.getServerDate(),
          i = r.getDateTime(e.saleTime) - t;
        this.setData({
          sub: r.formatDate(e.departDate, "M月d日") + " " + e.departTime + e.departStation + "-" + e.arriveTime + e.arriveStation,
          timeData: this.formatLeftTime(i)
        }), i > 0 && this.countDown(i)
      }
    },
    countDown: function(e) {
      var r = this;
      this.timer = setTimeout((function() {
        0 >= (e -= 1e3) ? (e = 0, r.setData({
          timeData: r.formatLeftTime(e)
        })) : (r.setData({
          timeData: r.formatLeftTime(e)
        }), r.countDown(e))
      }), 1e3)
    },
    clearTimer: function() {
      this.timer && clearTimeout(this.timer)
    },
    formatLeftTime: function(e) {
      var r = Math.floor(e / 1e3 / 60 / 60 / 24),
        t = Math.floor(e / 1e3 / 60 / 60 % 24),
        i = Math.floor(e / 1e3 / 60 % 60),
        o = Math.floor(e / 1e3 % 60);
      return {
        differTime: e,
        isLess10Minute: 6e5 >= e,
        day: r = 10 > r ? "0" + r : r,
        hour: t = 10 > t ? "0" + t : t,
        minute: i = 10 > i ? "0" + i : i,
        second: o = 10 > o ? "0" + o : o
      }
    },
    goOrderDetail: function() {
      var t = (this.data.preOrder || {}).orderSerialNo;
      if (t) {
        r.pushEvent("prefilledOrderEntrance-click");
        var i = encodeURIComponent(e.webList.h5Prefix + "orderDetail?orderNo=" + t);
        wx.navigateTo({
          url: '/page/home/webview/webview?needwrap=1&isSocket=TravelTrainH5&navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}&src=' + i
        })
      }
    }
  }
});