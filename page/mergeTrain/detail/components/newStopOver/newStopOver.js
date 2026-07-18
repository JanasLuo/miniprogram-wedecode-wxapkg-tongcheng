var t = require("../../../../mergeTraincommon/new/script/base"),
  e = require("../../../../mergeTraincommon/script/tUtil.js"),
  o = new t.BaseTpl;
Component({
  properties: {
    buyMoreArr: {
      type: Array,
      value: []
    }
  },
  data: {
    stopOverData: []
  },
  created: function() {
    this.newStopOverPop = this.selectComponent("#newStopOverPop"), this.newStopOverPop.setConfig({
      title: "经停站",
      scrollToView: {
        component: this,
        referToNode: ".line-list",
        targetNode: "#start"
      }
    })
  },
  methods: {
    open: function(t, e) {
      e && this.newStopOverPop.setConfig(e), this.getStopOver(t)
    },
    getStopOver: function(t) {
      var e = this;
      wx.showLoading({
        mask: !0
      });
      var n = {
        trainCode: t.trainCode,
        stationCode: t.startStationCode,
        date: t.fromDate.replace(/-/g, ""),
        queryType: "D"
      };
      o.apiPost(o.tApi.trainRealInfo, n).then((function(o) {
        wx.hideLoading(), o && o.stationList && o.stationList.length ? e.parseStopOver(o, t) : e.responseErr()
      })).catch((function() {
        wx.hideLoading(), e.responseErr()
      }))
    },
    parseStopOver: function(t, e) {
      for (var o = this, n = t.stationList, i = "", r = "", a = -1, s = -1, p = 0; p < n.length && !(a > -1 && s > -1); p++) {
        var c = n[p];
        c.station == e.fromCity && (i = c.station, a = p), c.station == e.toCity && (r = c.station, s = p)
      }
      n.forEach((function(t, e) {
        o.data.buyMoreArr.forEach((function(e) {
          e.tickets.recommendedSeat.maxToStation === t.station && (e.dmRefid = "1770660657", e.combinationType = "goTrainBuyTicket", e.open = !0, t.buyMore = e)
        })), 0 == e && (t.arriveTime = "----", t.stopTime = "始发"), e == n.length - 1 && (t.startTime = "----", t.stopTime = "终点"), t.info.indexOf("晚点") > -1 && (t.info = '<i style="color: #FF7446; font-style: normal;">' + t.info + "</i>"), t.info.indexOf("早") > -1 && (t.info = '<i style="color: #06C584; font-style: normal;">' + t.info + "</i>");
        var p = e >= a && s >= e,
          c = t.station == i,
          u = t.station == r;
        c && e, t.curClass = function(t, e, o) {
          return e ? "cur start" : o ? "cur end" : t ? "" : "cur disable"
        }(p, c, u), t.tid = c ? "start" : ""
      })), this.setData({
        stopOverData: n
      }), this.newStopOverPop.show()
    },
    responseErr: function() {
      wx.showModal({
        title: "",
        content: "非常抱歉，暂未查到该车次的经停信息，请您稍后再试",
        showCancel: !1,
        confirmText: e.miniAppTipsData.btn.iKnowBtnText
      })
    },
    openBuyMore: function(t) {
      var e = t.currentTarget.dataset.type;
      e && this.data.buyMoreArr.length > 1 && (this.data.stopOverData.forEach((function(t) {
        t.buyMore && e.tickets.recommendedSeat.maxToStation === t.place && (t.buyMore.open = !t.buyMore.open)
      })), this.setData({
        stopOverData: this.data.stopOverData
      }))
    },
    goBuyMore: function(t) {
      e.pushEvent("stopStation-youpiaofangan-click", {
        type: "duomai"
      }), this.triggerEvent("duomaiSearch", t.currentTarget.dataset.type), this.newStopOverPop.hide()
    }
  }
});