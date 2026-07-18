var e = require("../../../../../../@babel/runtime/helpers/toConsumableArray"),
  t = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  i = require("../../bury/index.js"),
  a = require("../../behavior/depBehavior");
Component({
  behaviors: [a],
  properties: {},
  data: {
    isPsgExpand1: !1,
    isPsgExpand2: !1
  },
  methods: {
    updateHook: function() {
      var e = this.data.order,
        i = e.firstOrder,
        a = e.secondOrder;
      "null" !== i && "undefined" !== i || (i = null), "null" !== a && "undefined" !== a || (a = null);
      var n = !!i && !!a,
        o = [];
      i && (i.isGzhb = this.isJihuaJipiao(i), i.isGzhbJS = this.isJihuaJiesong(i), i.vcDta = this.getVcData(i), i.panel = this.getJtData(i, this.data.order), o.push(t({}, i))), a && (a.isGzhb = this.isJihuaJipiao(a), a.isGzhbJS = this.isJihuaJiesong(a), a.vcDta = this.getVcData(a), a.panel = this.getJtData(a, this.data.order), o.push(t({}, a))), this.setData({
        firstOrder: o[0] || {},
        isJoint: n,
        jointTrips: o,
        isPsgExpand1: !1,
        isPsgExpand2: !1
      })
    },
    isJihuaJipiao: function(e) {
      return "jihuajipiao_guonei" == e.projectTag || "jihuajipiao_guoji" == e.projectTag
    },
    isJihuaJiesong: function(e) {
      return this.isJihuaJipiao(e) && ("接机" == e.journeyDesc || "送机" == e.journeyDesc)
    },
    getVcData: function(t) {
      if ("guoneijipiao" == t.projectTag || "jiaotongguoneijipiao" == t.projectTag || "jiaotongguojijipiao" == t.projectTag || "jihuajipiao_guonei" == t.projectTag || "jihuajipiao_guoji" == t.projectTag) {
        var a = t.vehicle.passengerList,
          n = new Set,
          o = new Set,
          s = [],
          r = [];
        a.forEach((function(e) {
          n.add(e.entrance), o.add(e.facilities), e.passengerName && r.push({
            name: e.passengerName + (e.passengerTypeDisplay ? "(" + e.passengerTypeDisplay + ")" : ""),
            seatNo: "--" === e.seatNo ? "" : e.seatNo
          })
        }));
        var p = {
          type: "checkInCounter",
          title: "值机柜台",
          content: e(n).join(","),
          ticketExemption: "动态数据变更频繁，请以机场实际情况为准"
        };
        return p.content ? p.content = p.content.split(/,|、/) : p.content = [], p.content2 = p.content.join(","), p.content2 = p.content2 && "--" !== p.content2 ? p.content2 : "以机场为准", p.popShow = p.content2.length > 6, s.push(p), s.push({
          type: "boardGate",
          title: "登机口",
          content: e(o).join(",")
        }), s.push({
          type: "psgSeat",
          title: "乘机人",
          content: r
        }), s
      }
      if ("huoche" == t.projectTag || "jiaotonghuoche" == t.projectTag) {
        var c = t.vehicle.passengerList,
          u = new Set,
          h = [];
        c.forEach((function(e) {
          u.add(e.entrance), h.push({
            name: e.passengerName + (e.passengerTypeDisplay ? "(" + e.passengerTypeDisplay + ")" : ""),
            seatNo: "--" === e.seatNo ? "" : e.seatNo,
            seatType: e.seatClassName,
            qrcodeUrl: e.qrcodeUrl
          })
        }));
        try {
          h.forEach((function(e) {
            e && e.qrcodeUrl && (0, i.evtTrack)("副卡曝光", "^项目名称:huixing^乘车码^")
          }))
        } catch (t) {}
        var g = e(u).join(",");
        return {
          ticket: g && "--" !== g && "检票口" !== g ? g : "以车站为准",
          psgList: h
        }
      }
    },
    getJtData: function(e, t) {
      return "jiaotongguojijipiao" == e.projectTag && t && t.panel ? t.panel : "huoche" != e.projectTag && "jiaotonghuoche" != e.projectTag || !e.vehicle.trainStopoverUrl ? null : {
        text: "经停信息",
        url: e.vehicle.trainStopoverUrl,
        info: e.vehicle.durationDesc,
        action: "URL"
      }
    },
    expandHxHcPsg: function(e) {
      var t = (e || {}).currentTarget,
        i = (void 0 === t ? {} : t).dataset,
        a = (void 0 === i ? {} : i).idx;
      0 == a && this.setData({
        isPsgExpand1: !this.data.isPsgExpand1
      }), 1 == a && this.setData({
        isPsgExpand2: !this.data.isPsgExpand2
      })
    }
  }
});