var e = require("../../../../mergeTraincommon/new/model/passenger/index"),
  t = require("../../../../traincommon/script/common"),
  o = require("../../../../../util/util.js");
require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    loveCare: Boolean,
    invitaionConfig: {
      type: Object,
      value: {}
    },
    sceneValue: {
      type: Object,
      value: {}
    },
    loginCarUI: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  methods: {
    goInvitation: function() {
      var n = getApp().globalData.inVitationFriendOrder,
        i = n.tdInfo,
        r = n.trainData,
        a = n.seat,
        m = {
          runtime: i.usedtimeps || i.runTimeMin,
          fromCity: decodeURIComponent(i.depStationName),
          toCity: decodeURIComponent(i.arrStationName),
          fromDateTime: decodeURIComponent(r.fromDateCn),
          fromDate: decodeURIComponent(r.fromDateCn).split(" ")[0],
          fromTime: decodeURIComponent(r.fromDateCn).split(" ")[1],
          fromMonthDay: o.format(decodeURIComponent(r.fromDateCn), "MM月dd日"),
          fromWeekDay: o.format(decodeURIComponent(r.fromDateCn), "MM-dd ww").split(" ")[1],
          seatName: decodeURIComponent(a.cn),
          toTime: decodeURIComponent(i.totime || i.arrTime),
          price: decodeURIComponent(a.price),
          trainType: decodeURIComponent(i.type),
          ticketsNum: decodeURIComponent(a.num),
          toDateTime: decodeURIComponent(r.toDateCn),
          crossDay: decodeURIComponent(i.CrossDay || i.arrivalDays),
          trainAvs: i.trainAvs,
          depStationCode: i.depStationCode,
          arrStationCode: i.arrStationCode,
          id: i.id,
          depDate: i.depDate,
          depTime: i.depTime,
          arrDate: i.arrDate,
          arrTime: i.arrTime,
          trainCode: i.trainCode
        };
      e.passStore.getCheckedHandler(e.PassConsts.tCKey).removeItems((function(t) {
        return t.cardType != e.CertTypes.idCard
      }));
      var d = "/page/mergeTrain/webapp/newpassenger/list/list";
      d += t.jsonToQueryString({
        from: "invitation",
        trainInfo: JSON.stringify(m),
        isGrab: !1,
        isNormal: !0,
        isShowYiQiConfig: !1,
        isNewUser: this.data.invitaionConfig.isNewUser || "0",
        commuteUser: this.data.invitaionConfig.commuteUser || "0"
      }), this.triggerEvent("invitationTrack"), wx.navigateTo({
        url: d
      })
    }
  }
});