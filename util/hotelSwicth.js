Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.HotelSwicth = void 0;
var t, e = function() {
    function t(t, e) {
      for (var n = 0; n < e.length; n++) {
        var o = e[n];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(t, o.key, o)
      }
    }
    return function(e, n, o) {
      return n && t(e.prototype, n), o && t(e, o), e
    }
  }(),
  n = require("./regenerator-runtime"),
  o = (t = n) && t.__esModule ? t : {
    default: t
  },
  a = !1,
  i = null,
  r = void 0,
  c = function() {
    return r = r || require("../page/home/index/store/index").commonVm
  };
exports.HotelSwicth = function() {
  function t() {
    ! function(t, e) {
      if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
    }(this, t)
  }
  return e(t, [{
    key: "init",
    value: function() {
      var t = this;
      return i = i || new Promise((function(e, n) {
        setTimeout((function() {
          c().getUnionid((function() {
            t.getData(e)
          }))
        }), 0)
      }))
    }
  }, {
    key: "getData",
    value: function(t) {
      var e = this,
        n = wx.tcUtil.getSystemInfoSync();
      c().ajax4({
        alone: !0,
        apis: [{
          method: "hotel_h5switch"
        }, {
          method: "hotel_isdowngrade",
          data: {
            sdkVersion: n.SDKVersion || "",
            system: n.system || "",
            mobileModel: n.model || "",
            systemPlatform: n.platform || ""
          }
        }, {
          method: "ioswalletswitch"
        }, {
          method: "comconfig"
        }, {
          method: "messagetaskrecharge"
        }],
        timeout: 3e3,
        success: function(n) {
          var o = n.data,
            i = wx.tcUtil.get(o, "Data.hotel_isdowngrade", !1),
            r = wx.tcUtil.get(o, "Data.ioswalletswitch", !1);
          getApp().globalData.hotel_isdowngrade = i, getApp().globalData.ioswalletswitch = r, a = wx.tcUtil.get(o, "Data.hotel_h5switch", !1), e.getTejiaCitys(o), t(a)
        },
        fail: function(e) {
          i = null, console.log(e), t()
        }
      })
    }
  }, {
    key: "getTejiaCitys",
    value: function(t) {
      getApp().globalData.HomeGuideIntoPage = wx.tcUtil.get(t, "Data.comconfig.HomeGuideIntoPage") || {}, getApp().globalData.mddTabIsClosed = wx.tcUtil.get(t, "Data.comconfig.mddTabIsClosed", !1), getApp().globalData.comConfigData = c().comConfigData = wx.tcUtil.get(t, "Data.comconfig", {});
      var e = JSON.parse(JSON.stringify(t || {}));
      try {
        wx.tcUtil.set(e, "Data.comconfig.bigEvent", !1), wx.tcUtil.set(e, "Data.comconfig.bigEventContent", !1)
      } catch (t) {}
      getApp().commonEvent.trigger(e)
    }
  }, {
    key: "getHotelSwicthResult",
    value: function() {
      return a
    }
  }, {
    key: "getIfSwicthToH5",
    value: (n = function(t) {
      return function() {
        var e = t.apply(this, arguments);
        return new Promise((function(t, n) {
          return function o(a, i) {
            try {
              var r = e[a](i),
                c = r.value
            } catch (t) {
              return void n(t)
            }
            return r.done ? void t(c) : Promise.resolve(c).then((function(t) {
              o("next", t)
            }), (function(t) {
              o("throw", t)
            }))
          }("next")
        }))
      }
    }(o.default.mark((function t() {
      return o.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, this.init();
          case 2:
            return t.abrupt("return", a);
          case 3:
          case "end":
            return t.stop()
        }
      }), t, this)
    }))), function() {
      return n.apply(this, arguments)
    })
  }]), t;
  var n
}();