var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e, a = require("../../../../mergeTraincommon/new/script/reqService"),
  n = (e = a) && e.__esModule ? e : {
    default: e
  },
  i = require("../../../../mergeTraincommon/script/tUtil"),
  r = require("../../wistrain/common/common.js");
getApp();
Component({
  properties: {
    pos: {
      type: String,
      value: ""
    },
    items: {
      type: Array,
      value: [],
      observer: function(t) {
        var e = this;
        if (t && t.length) {
          var a = t.find((function(t) {
            return (t.isBd && t.defaultSeat || {}).seatClassCode == e.data.seat.code
          })) || null;
          if (this.setData({
              item: a
            }), a) {
            this.setSubTitle();
            var n = getCurrentPages(),
              r = n[n.length - 1].selectComponent("#travelRecommendNew");
            r && ("train" == a._type ? i.pushEvent("styleThreeRevealGrap_show", r.getBdEventData(a, "1769438910")) : i.pushEvent("Traindetail-popbaodi-show", r.getBdEventData1(!1, a)))
          }
        }
      }
    },
    seat: {
      type: Object,
      value: {},
      observer: function(t) {
        var e = this.data.items;
        if (e && e.length) {
          var a = e.find((function(e) {
            return (e.isBd && e.defaultSeat || {}).seatClassCode == t.code
          })) || null;
          this.setData({
            item: a
          }), a && this.setSubTitle()
        }
      }
    },
    trainInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    subTitle1: "保障有票出行，同时抢心仪车票",
    subTitle: "保障有票出行，同时抢心仪车票",
    item: null,
    baodipiaoInfoSwitch: !1
  },
  ready: function() {
    this.getBDTipsAb()
  },
  methods: {
    getBDTipsAb: function() {
      var e = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function n(i, r) {
              try {
                var o = e[i](r),
                  s = o.value
              } catch (t) {
                return void a(t)
              }
              return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
                n("next", t)
              }), (function(t) {
                n("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function a() {
        var o, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, n.default.apiPost(r.apiUrl.configuration, {
                keys: ["baodipiaoInfoSwitch"],
                raw: !0
              });
            case 2:
              if (t.t0 = t.sent, t.t0) {
                t.next = 5;
                break
              }
              t.t0 = {};
            case 5:
              o = t.t0, s = i.shortObj(o, "iTrainSwitch.baodipiaoInfoSwitch", !1), e.setData({
                baodipiaoInfoSwitch: s
              });
            case 8:
            case "end":
              return t.stop()
          }
        }), a, e)
      })))()
    },
    setSubTitle: function() {
      var t, e = this.data.item || {},
        a = e.curPlan || {},
        n = this.data.trainInfo || {};
      t = "train" == e._type ? 2 == a.type ? "先买<span style='color:#333333;'>临近车次" + e.bdTrainInfo.trainCode + "，持续抢" + a.grabTrainNo + "</span>，若抢票成功，保底票自动改签" : 6 == a.type ? "先买<span style='color:#333333;'>多买" + a.diffNum + "站保底，持续抢当前选择站点</span>，若抢票成功，保底票自动改签" : "先买<span style='color:#333333;'>" + a.seatName + "保底，持续抢" + a.grabSeatName + "</span>，若抢票成功，保底票自动改签" : "bus" == e._type ? "先买<span style='color:#333333;'>汽车票保底，持续抢" + n.trainCode + "</span>，若抢票成功，保底票自动退票" : "sfc" == e._type ? "先<span style='color:#333333;'>下单顺风车保底，持续抢" + n.trainCode + "</span>，若抢票成功，保底票自动退票" : "先买<span style='color:#333333;'>中转车票保底，持续抢" + n.trainCode + "</span>，若抢票成功，保底票自动改签", this.setData({
        subTitle: t
      })
    },
    optBtnTap: function() {
      var t = getCurrentPages(),
        e = t[t.length - 1],
        a = this.data.item,
        n = e.selectComponent("#travelRecommendNew");
      n && (n.handleBdJump(a, 0, this.data.baodipiaoInfoSwitch, 1), n.handleAllDataEvent(0, [a]))
    }
  }
});