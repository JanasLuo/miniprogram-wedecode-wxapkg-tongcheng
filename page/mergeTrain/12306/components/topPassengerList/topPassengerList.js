var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(i, s) {
        try {
          var a = t[i](s),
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
}
var n, r = require("../../../../mergeTraincommon/new/script/reqService"),
  i = (n = r) && n.__esModule ? n : {
    default: n
  },
  s = require("../../../../mergeTraincommon/new/script/api"),
  a = require("../../../../mergeTraincommon/new/script/base"),
  o = require("../../../../mergeTraincommon/script/tUtil.js"),
  c = getApp();
Component({
  properties: {
    page: {
      type: String,
      value: ""
    },
    forgetPswdAbFn: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    isOpened: !1,
    animationData: {},
    selectedIndex: -1,
    list: null,
    isIpx: wx.tcValidate.isIPhoneX(),
    isIOS: c.globalData.isIPhone
  },
  methods: {
    selected: function(e) {
      var t = e.currentTarget.dataset.item;
      this.setData({
        selectedIndex: e.currentTarget.dataset.index
      }), this.triggerEvent("selected", {
        passenger: t
      })
    },
    selectedPassenger: function(e) {
      this.setData({
        selectedIndex: e.detail.selectedIndex
      }), this.triggerEvent("selected", {
        passenger: e.detail.passenger
      })
    },
    setAnimation: function(e, t) {
      var n = wx.createAnimation({
        duration: t || 300,
        timingFunction: "ease",
        delay: 0
      });
      n.translateY(e).step(), this.setData({
        animationData: n.export()
      })
    },
    open: function() {
      var n = this;
      return t(e().mark((function t() {
        var r, c, l, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n.isShow = !0, n.timer = setTimeout((function() {
                n.isShow = !1
              }), 2e3), e.next = 4, n.defaultFillPassengerAbFn();
            case 4:
              r = e.sent, l = (c = r || {}).defaultFillPassengerArray, u = c.defaultFillPassengerStyleOneArray, i.default.tRequest({
                url: s.apiList.tcPassengerList,
                params: {}
              }).then((function(e) {
                if (n.isShow) {
                  if (clearTimeout(n.timer), e.success && e.passengerList && e.passengerList.length) {
                    var t = [];
                    e.passengerList.forEach((function(e) {
                      var r;
                      if ((r = "register" == n.data.page ? (e.certList || []).find((function(e) {
                          return 1 == e.certType
                        })) : (e.certList || []).find((function(e) {
                          var t = e.certType;
                          return [1, 3, 4, 5].indexOf(t) > -1
                        }))) && r.certNo) {
                        var i = {
                          isOwner: e.isOwner,
                          LinkerName: e.passengerName,
                          CertNo: r.certNo,
                          CertType: r.certType,
                          Mobile: e.mobile || "",
                          MobileHidden: n.mobileHandle(e.mobile),
                          certNoHidden: n.cardHandle(r.certNo),
                          CertName: a.tEnum.tcCertTypes[r.certType]
                        };
                        e.isOwner ? t.unshift(i) : t.push(i)
                      }
                    })), n.setData({
                      list: t
                    }), l && n.data.forgetPswdAbFn && (u && t[0].isOwner || !u) && (n.setData({
                      selectedIndex: 0
                    }), n.triggerEvent("selected", {
                      passenger: t[0]
                    }))
                  }(null == n.data.list || 0 == n.data.list.length) && o.pushEvent("12306mima_wuchanglv_show")
                }
              }));
            case 7:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    cardHandle: function(e) {
      if (e) {
        for (var t = e.slice(0, 2), n = e.slice(2, -2), r = "", i = 0; i < n.length; i++) r += "*";
        return t + r + e.slice(-2)
      }
    },
    mobileHandle: function(e) {
      if (e) {
        for (var t = e.slice(0, 3), n = e.slice(3, -4), r = "", i = 0; i < n.length; i++) r += "*";
        return t + r + e.slice(-4)
      }
    },
    close: function() {
      this.setAnimation("100%"), this.setData({
        isOpened: !1
      })
    },
    popShow: function() {
      this.popPassengerList.open()
    },
    defaultFillPassengerAbFn: function() {
      var n = this;
      return t(e().mark((function t() {
        var r, a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return r = {
                keyNames: "defaultFillPassengerArray|defaultFillPassengerStyleOneArray"
              }, e.next = 3, i.default.apiGet(s.apiList.getUnionIdAbTest, r);
            case 3:
              return a = e.sent, e.abrupt("return", a);
            case 5:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    }
  },
  ready: function() {
    this.popPassengerList = this.selectComponent("#popPassengerList"), this.open()
  }
});