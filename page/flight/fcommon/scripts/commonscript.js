function e(e, t) {
  var n, a = (t || wx.tcDate()).format("YYYY-MM-DD"),
    o = wx.tcDate(a).add(1, "year").format("YYYY-MM-DD"),
    r = wx.tcDate(e).diff(a, "day"),
    i = wx.tcDate(o).diff(e, "day");
  return {
    startDate: n = 7 > r ? a : 7 > i ? wx.tcDate(e).add(i - 14, "day").format("YYYY-MM-DD") : wx.tcDate(e).add(-7, "day").format("YYYY-MM-DD"),
    endDate: wx.tcDate(n).add(14, "day").format("YYYY-MM-DD")
  }
}
var t = require("./api"),
  n = require("./service.js"),
  a = {
    0: "今天",
    1: "明天",
    2: "后天"
  },
  o = function(e, t, n) {
    var o = wx.tcDate(e).diff(t, "day"),
      r = wx.tcDate(e).format("ddd");
    return n && a[o] || r
  },
  r = function(e) {
    return e.indexOf("ut_user_new") > -1 || e.indexOf("ut_usernew_lj") > -1 || e.indexOf("ut_usernew_zl") > -1
  },
  i = function() {
    wx.reLaunch({
      url: "/page/home/subPackages/care/home/index?tab=1"
    })
  };
module.exports = {
  getSceneCode: function() {
    return wx.getLaunchOptionsSync ? wx.getLaunchOptionsSync().scene : -1
  },
  toHome: function(e) {
    (e || {}).isFromEC ? i() : wx.switchTab({
      url: "/page/home/index/index"
    })
  },
  checkNearFlightHandler: function(e, a) {
    (0, n.getApiHandler)(t.book1UrlApi.searchNearFlyConfig, {
      FlyOffTime: e
    }).then((function(e) {
      var t = e && e.Body && JSON.parse(e.Body);
      t && t.header && "1" == t.header.code && t.body && t.body.isNeedRemind ? a && a({
        isNeedRemind: !0
      }) : a && a({
        isNeedRemind: !1
      })
    })).catch((function() {
      a && a({
        isNeedRemind: !1
      })
    }))
  },
  calendarListHandler: function(t, n, a) {
    void 0 === a && (a = !0);
    for (var r = [], i = (n || wx.tcDate()).format("YYYY-MM-DD"), c = e(t, n).startDate, d = 0; 15 > d; d++) {
      var u = wx.tcDate(c).add(d, "day");
      r.push({
        date: u.format("YYYY-MM-DD"),
        sDate: u.format("MM-DD"),
        day: u.get("date") < 10 ? "0" + u.get("date") : u.get("date"),
        week: o(u.format("YYYY-MM-DD"), i, a),
        price: 0
      })
    }
    return r
  },
  downloadFileAction: function(e, t) {
    wx.showLoading({
      title: "加载中",
      mask: !0
    }), wx.downloadFile({
      url: e,
      success: function(e) {
        var n = e.tempFilePath;
        wx.openDocument({
          filePath: n,
          success: function() {
            t && t(n)
          }
        })
      },
      complete: function() {
        wx.hideLoading()
      }
    })
  },
  getNewUserData: function(e) {
    if (e && e.userTags && e.userTags.length) {
      var t = e.userTags,
        n = void 0 === t ? [] : t,
        a = e.activities,
        o = void 0 === a ? [] : a,
        i = e.marketAB,
        c = void 0 === i ? "" : i,
        d = r(n),
        u = [],
        s = [];
      return o && o.length && (u = o.filter((function(e) {
        return "ZL" == e.componentCode
      })), s = o.filter((function(e) {
        return "LQ" == e.componentCode
      }))), {
        newUser: d,
        ZLList: u,
        LQList: s,
        marketAB: c
      }
    }
    return {}
  },
  getMarketData: function(e, t, n) {
    if (e && e[0] && e[0].properties && e[0].properties.activities && e[0].properties.activities.length) {
      var a, o = e[0].properties,
        i = o.activities,
        c = void 0 === i ? [] : i,
        d = o.no_common_voucher,
        u = void 0 === d ? "" : d,
        s = o.mode,
        f = o.OUT_AB_SHUNT_VALUE,
        l = e[0].userTags || [],
        m = ["cmp", "vmp"][s],
        D = r(l);
      return (a = "frbook1" == n ? D ? c.filter((function(e) {
        return ["LJ", "ZL", "LC", "BOX", "LQ", "DL", "MZ"].indexOf(e.componentCode) > -1
      })) : c.filter((function(e) {
        return ["LQ", "DL", "MZ"].indexOf(e.componentCode) > -1
      })) : c.filter((function(e) {
        return "RV" != e.componentCode
      }))).length > 0 ? {
        activities: a,
        userTags: l,
        noCommonVoucher: !(!u || "true" != u),
        voucherPrice: m && parseInt(wx.tcUtil.get(t, m), 10) || 0,
        voucherMode: s,
        marketAB: f || "",
        newUser: D
      } : null
    }
    return null
  },
  getShowTitle: function(e) {
    var t = "更多说明";
    switch (e) {
      case "blackWhale":
        t = "黑鲸会员用户协议";
        break;
      case "airCouponPop":
        t = "券升级确认";
        break;
      case "airCoupon":
        t = "活动规则";
        break;
      case "mz":
        t = "活动说明"
    }
    return t
  },
  toCareHome: i,
  handleScreenTrackData: function(e) {
    var t = wx.tcUtil.get(wx.tcfw.getStorageSync("commonLocationCache"), "data.TcLocation", {}).name,
      n = void 0 === t ? "" : t,
      a = wx.tcUtil.get(e, "globalData.locationInfo", {}),
      o = a.latitude,
      r = void 0 === o ? "" : o,
      i = a.longitude,
      c = void 0 === i ? "" : i,
      d = a.locType;
    return {
      name: n,
      latitude: r || "",
      longitude: c || "",
      locType: (void 0 === d ? "" : d) || ""
    }
  },
  skylineEnable: function() {
    return wx.tcUtil.compareVersion(wx.tcUtil.getSystemInfoSync().version, "8.0.50") >= 0
  },
  getStartDate: e
};