var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var s in a) Object.prototype.hasOwnProperty.call(a, s) && (e[s] = a[s])
    }
    return e
  },
  a = require("../../../../util/iComponent"),
  s = (e = a) && e.__esModule ? e : {
    default: e
  },
  o = require("../../../../util/request"),
  i = require("../../../../util/utils"),
  n = getApp();
(0, s.default)({
  properties: {
    show: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && this.toast()
      }
    },
    zIndex: {
      type: String,
      value: "25000"
    },
    processType: {
      type: Number,
      value: 0
    },
    cashBackCode: {
      type: String,
      value: ""
    },
    showType: {
      type: Number,
      value: 2
    }
  },
  data: {
    navTop: n.globalData.hideNavBar ? 0 : n.globalData.totalNavHeightNew,
    explainList: [],
    backSheetDesc: ""
  },
  ready: function() {
    this.getRules()
  },
  methods: {
    closeActionSheet: function() {
      this.triggerEvent("close")
    },
    handleCallback: function() {
      this.triggerEvent("confirm"), this.closeActionSheet()
    },
    toast: function() {
      this.data.explainList.length || (wx.showToast({
        title: "活动太火爆啦，请稍后再次尝试～",
        icon: "none",
        duration: 1500
      }), this.closeActionSheet())
    },
    getRules: function() {
      var e = this,
        a = this.data,
        s = a.cashBackCode,
        n = a.processType,
        r = a.showType;
      (0, o.request)({
        url: "https://wx.17u.cn/flightedward/passengers/cashBack/rules",
        method: "POST",
        data: {
          processType: n,
          channel: 852,
          memberId: wx.tcfw.getStorageSync("tongcheng.memberid1") || 0,
          traceId: (0, i.getTraceId)(),
          rideCashBackCode: s || "",
          showType: r
        },
        success: function(a) {
          var s = a || {},
            o = s.data;
          if (200 === s.statusCode && o) {
            var i = o.success,
              n = o.obj;
            i && n && e.setData({
              backSheetDesc: n.actRule || "",
              explainList: (n.introduction || []).map((function(e) {
                var a = e.subBook || [];
                return a.length > 1 && (a = a.map((function(e) {
                  return t({}, e, {
                    subTitle: e.subTitle ? "·" + e.subTitle : ""
                  })
                }))), t({}, e, {
                  subBook: a
                })
              }))
            })
          }
        }
      })
    }
  }
});