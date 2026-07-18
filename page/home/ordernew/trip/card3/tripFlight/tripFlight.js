var t = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  e = require("../../bury/index.js"),
  n = require("../../behavior/depBehavior");
Component({
  behaviors: [n],
  properties: {},
  data: {
    reminderInfo: {},
    slaveList: [],
    isMultiFlt: !1,
    multiFltLs: []
  },
  methods: {
    updateHook: function() {
      var t = this,
        n = this.data.order.extendData,
        i = n.slaveCardData,
        a = void 0 === i ? [] : i,
        r = n.multipleFlightList,
        o = void 0 === r ? [] : r,
        s = !!(o && o.length > 1),
        c = "";
      a.map((function(e) {
        if (e && "checkInCounter" == e.type) {
          if (c += "值机/", e.content) {
            var n = Object.prototype.toString.call(e.content);
            e.content = "[object String]" === n ? e.content.split(",") : "[object Array]" === n ? e.content : []
          } else e.content = [];
          e.content2 = e.content.join(",") || "", e.popShow = e.content2.length > 9
        }
        e && "passengerSeat" == e.type && ("guojijipiao" !== t.data.order.projectTag && e.content && e.content.length && e.content.forEach((function(t) {
          t.seatNo = "--" === t.seatNo ? "" : t.seatNo
        })), e.title = "乘机人", c += "乘客座位/"), e && "boardingGate" == e.type && (c += "登机口/"), e && "luggageCarousel" == e.type && (c += "行李转盘/"), e && "reachExit" == e.type && (c += "到达口/"), e && "meals" == e.type && (c += "餐食/"), s && e && "passengerSeat" !== e.type && ("checkInCounter" == e.type ? (e.content2 = "以机场为准", e.popShow = !1) : e.content = "以机场为准")
      })), this.setData({
        reminderInfo: {},
        slaveList: a,
        isMultiFlt: s,
        multiFltLs: o
      }), this.checkTipsWithUpdate(), (0, e.evtTrack)("副卡曝光", "^项目名称:".concat(wx.tcUtil.get(this, "data.order.actureProjectTag", ""), "^").concat(c, "^"))
    },
    checkTipsWithUpdate: function() {
      this.ensureTopTips(this.data.order.reminderInfo)
    },
    ensureTopTips: function(n) {
      if (n) {
        this.setData({
          reminderInfo: t({}, n)
        });
        var i = this.data.order.extendData.flightStatus;
        (this.data.reminderInfo.intelligentReminder || i) && (n.type = i), this.data.order.reminderInfo = t(t({}, this.data.reminderInfo), n), this.data.order.reminderInfo.intelligentReminder && (0, e.noticeShow)(this.data.order);
        var a = this.data.reminderInfo;
        a && 1 == a.isFlyChange && (0, e.evtTrack)("机票航变", "^标签^".concat(a.title || "", "^文案^").concat(a.intelligentReminder || "", "^"))
      }
    }
  }
});