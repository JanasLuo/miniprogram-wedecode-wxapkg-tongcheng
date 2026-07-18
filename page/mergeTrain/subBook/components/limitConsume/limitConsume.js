var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, n = require("../../../../mergeTraincommon/new/script/api.js"),
  r = require("../../../../mergeTraincommon/new/script/reqService.js"),
  s = (t = r) && t.__esModule ? t : {
    default: t
  },
  i = require("../../../../mergeTraincommon/new/model/passenger/enums.js"),
  a = require("../../utils/enums.js"),
  o = (require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil.js"));
Component({
  data: {
    dishonestNames: ""
  },
  methods: {
    check: function(t) {
      var r = this,
        i = t.trainInfo,
        u = t.seatInfo,
        p = t.passengers,
        c = t.account;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, n) {
            return function r(s, i) {
              try {
                var a = t[s](i),
                  o = a.value
              } catch (e) {
                return void n(e)
              }
              return a.done ? void e(o) : Promise.resolve(o).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function t() {
        var m, d, f, h, g;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (p && p.length) {
                e.next = 2;
                break
              }
              return e.abrupt("return", !0);
            case 2:
              return m = {
                passengers: p.map((function(e) {
                  return {
                    creditType: e.cardType,
                    creditNo: e.cardNo,
                    passengerType: r._resolvePassengerType(e),
                    passengerName: e.name
                  }
                })),
                train: {
                  depStationCode: i.depStationCode || "",
                  arrStationCode: i.arrStationCode || "",
                  gmtDep: i.depDate + " " + i.depTime + ":00",
                  gmtArr: i.arrDate + " " + i.arrTime + ":00",
                  seatClass: u.seatClassCode || "",
                  trainType: i.type || ""
                },
                accountName: c || ""
              }, o.showLoading(), e.next = 6, s.default.apiPost(n.apiList.bookingPassengerLimit, m);
            case 6:
              if (d = e.sent, o.hideLoading(), d) {
                e.next = 10;
                break
              }
              return e.abrupt("return", !0);
            case 10:
              if ((f = (d.consumptionLimitPassengers || []).filter((function(e) {
                  return e.limitType == a.PassengerLimitType.DISHONEST
                })).map((function(e) {
                  return Object.assign({}, e, {
                    dishonest: !0,
                    name: e.passengerName
                  })
                }))).length) {
                e.next = 13;
                break
              }
              return e.abrupt("return", !0);
            case 13:
              return h = !!(i.type && i.type.indexOf(a.TRAIN_TYPE_GD_PREFIX) > -1), g = o.isLimitSeat(u.seatClassName), r.show({
                dishonestPassenger: f,
                isGD: h,
                isLimitSeat: g
              }), e.abrupt("return", !1);
            case 17:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    show: function(e) {
      var t = e.dishonestPassenger,
        n = e.isGD,
        r = e.isLimitSeat;
      if (this._mask || (this._mask = this.selectComponent("#mask")), this._mask) {
        var s = t.map((function(e) {
          return e.name
        })).join("、");
        this.setData({
          dishonestNames: s
        }), this._mask.setConfig({
          showTouchBar: !1,
          title: "有乘客被限制高消费",
          buttons: this._buildButtons(n, r)
        }).show(), o.pushEvent("B15ydtk-submit-xiangaoxiaofei-show")
      }
    },
    _buildButtons: function(e, t) {
      var n = this,
        r = {
          txt: "更换车次",
          fn: function() {
            wx.navigateBack()
          }
        };
      return e ? [r] : t ? [r, {
        txt: "更换座席",
        fn: function() {
          n.triggerEvent("changeSeat")
        }
      }] : []
    },
    _resolvePassengerType: function(e) {
      return [i.PassTypes.student, i.PassTypes.cj].indexOf(e.pType) > -1 && e.buyType != e.pType ? i.PassTypes.adult : e.pType
    }
  }
});