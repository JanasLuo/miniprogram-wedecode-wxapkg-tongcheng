var e = require("./store/index.js"),
  t = (getApp(), "../../../"),
  a = require(t + "util/common.js"),
  r = require(t + "util/util.js"),
  i = require(t + "util/userInfo.js");
require(t + "util/api.js");
module.exports = {
  data: {
    car_couponremind: {},
    car_servicepromise: null
  },
  onLoad: function(t) {
    e.usecarVm.tabAjaxOk = !1
  },
  setUsecarActive: function(t) {
    var a = t.detail._usecarActive,
      r = this.data,
      i = r._usecarActive,
      c = r.active;
    if (i != a) {
      this.setState({
        _usecarActive: a
      }), this.setServicePromisePic(), e.usecarVm.tabAjaxOk && this.getOpeicon({
        active: c,
        _usecarActive: a
      });
      var s = {
        2: "打车",
        3: "顺风车",
        0: "接送机",
        1: "接送火车",
        4: "租车"
      };
      t && this.getEventTracker()("tab切换", s[a] + "^切换前:".concat(s[i])), t && this.setMarkStorage(t), 4 != a && e.usecarVm.tabAjaxOk && this.getUsecarService({
        upCoupon: !0
      });
      var o = {
        active: c,
        _usecarActive: a
      };
      !t || 4 != a && 4 != i || (this.getTopadvert(o), this.getNotice(o))
    }
  },
  usecarTabEvent: function() {
    var e = this,
      t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      a = t.upOrderOnly;
    i.getUnionid((function(t) {
      wx.tcCommon.getPrivacyAuthorization().then((function(t) {
        var r = t && t.agree;
        e.getUsecarService({
          upOrderOnly: a,
          agree: r
        })
      }))
    }), (function() {}), !1, !0)
  },
  getUsecarService: function() {
    var t = this,
      i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      c = i.upOrderOnly,
      s = i.upCoupon,
      o = (i.agree, c ? "car_defaulttab" : s ? "car_couponremind" : "car_couponremind-car_servicepromise-car_defaulttab");
    e.commonVm.ajax4({
      data: {
        method: o
      },
      success: function(e) {
        var i = r.getJSON(e.data, "Data.car_couponremind"),
          s = r.getJSON(e.data, "Data.car_servicepromise"),
          o = r.getJSON(e.data, "Data.car_defaulttab.defaultTab"),
          n = r.getJSON(e.data, "Data.car_defaulttab.list") || [];
        c ? t.setState({
          usecarOrder: n || []
        }) : ("AirTicket" == o ? t.setState({
          usecarOrder: n,
          usecarActive: 0
        }) : "TrainTicket" == o ? t.setState({
          usecarOrder: n,
          usecarActive: 1
        }) : "CarTicket" == o ? t.setState({
          usecarOrder: n,
          usecarActive: 2
        }) : "SfcTicket" == o && t.setState({
          usecarOrder: n,
          usecarActive: 3
        }), i && i.title ? (i.title = "<div class='flex'>".concat(i.title, "</div>"), t.setState({
          car_couponremind: i
        }), setTimeout((function() {
          var e = wx.getStorageSync("__pickup__tabs__"),
            t = "机场接送";
          e && (t = (e.find((function(e, t) {
            return e.active
          })) || {}).name || t), a.ev("page/home/index/index", "2000", "优惠券入口", "^二级tab:".concat(t, "^显示^"), "微信同程入口-首页-小程序", "用车")
        }), 1e3)) : t.setState({
          car_couponremind: {}
        }), s && (t.setState({
          car_servicepromise: s
        }), t.setServicePromisePic()))
      },
      complete: function() {
        e.usecarVm.tabAjaxOk = !0, t.getOpeicon({
          active: 33,
          _usecarActive: t.data.usecarActive
        })
      }
    })
  },
  setServicePromisePic: function() {
    var e = this.data,
      t = e._usecarActive,
      a = e.car_servicepromise;
    if (a) {
      var r = {
        0: wx.tcUtil.get(a, "ServicePromiseTab1", ""),
        1: wx.tcUtil.get(a, "ServicePromiseTab2", ""),
        2: wx.tcUtil.get(a, "ServicePromiseTab3", ""),
        3: wx.tcUtil.get(a, "ServicePromiseTab4", ""),
        4: wx.tcUtil.get(a, "ServicePromiseTab5", "")
      } [t] || "";
      a.ServicePromisePicV2 = r, this.setState({
        car_servicepromise: a
      })
    }
  },
  onCarOprtTap: function(e) {
    if (this.data.car_servicepromise && this.data.car_servicepromise.RedirectUrl) {
      var t = this.data.car_servicepromise.RedirectUrl;
      1 == this.data.car_servicepromise.JumpType && (t = "/page/home/webview/webview?src=" + encodeURIComponent(t)), wx.navigateTo({
        url: t
      }), a.ev("page/home/index/index", "2000", "增信模块", "^点击^二级tab:".concat(this.getProjectName()), "微信同程入口-首页-小程序", "用车")
    }
  }
};