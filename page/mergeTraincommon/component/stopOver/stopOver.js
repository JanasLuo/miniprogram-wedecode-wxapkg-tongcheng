var t = require("../../new/script/base"),
  e = require("../../script/tUtil.js"),
  o = new t.BaseTpl;
Component({
  properties: {},
  data: {
    stopOverData: []
  },
  created: function() {
    this.stopOverPop = this.selectComponent("#stopOverPop"), this.stopOverPop.setConfig({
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
      e && this.stopOverPop.setConfig(e), this.getStopOver(t)
    },
    getStopOver: function(t) {
      var e = this;
      wx.showLoading({
        mask: !0
      });
      var i = {
        depStation: t.fromCityCode || t.fromCity,
        arrStation: t.toCityCode || t.toCity,
        TrainNo: t.trainNo,
        trainNo: t.trainNo,
        trainCode: t.trainCode,
        StartDateTime: t.fromDate
      };
      o.apiPost(o.tApi.queryTrainInfo, i).then((function(t) {
        wx.hideLoading(), t && t.items && t.items.length ? e.parseStopOver(t, i) : e.responseErr()
      })).catch((function() {
        wx.hideLoading(), e.responseErr()
      }))
    },
    parseStopOver: function(t, e) {
      for (var o = t.items, i = "", r = "", n = -1, a = -1, s = 0; s < o.length && !(n > -1 && a > -1); s++) {
        var p = o[s];
        p.stationCode == e.depStation && (i = p.place, n = s), o[s].stationCode == e.arrStation && (r = p.place, a = s)
      }
      i || (i = t.beginPlace), r || (r = t.endPlace), o.forEach((function(t, e) {
        0 == e && (t.fromTime = "----", t.waitTime = "始发"), e == o.length - 1 && (t.toTime = "----", t.waitTime = "终点");
        var s = e >= n && a >= e,
          p = t.place == i,
          c = t.place == r;
        p && e, t.curClass = function(t, e, o) {
          return e ? "cur start" : o ? "cur end" : t ? "" : "cur disable"
        }(s, p, c), t.tid = p ? "start" : ""
      })), this.setData({
        stopOverData: o
      }), this.stopOverPop.show()
    },
    responseErr: function() {
      wx.showModal({
        title: "",
        content: "非常抱歉，暂未查到该车次的经停信息，请您稍后再试",
        showCancel: !1,
        confirmText: e.miniAppTipsData.btn.iKnowBtnText,
        success: function(t) {
          t.confirm || t.cancel
        }
      })
    }
  }
});