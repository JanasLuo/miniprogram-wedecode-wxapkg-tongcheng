var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../util/util.js"),
  a = require("./changgouApi"),
  i = e(require("../../behavior/index.js")),
  c = require("../../util/mineIndentApi.js"),
  o = e(require("../../util/memberInfo.js"));
Component({
  behaviors: [i.default],
  properties: {
    sourceType: Number,
    caller: String
  },
  data: {
    changgouList: []
  },
  methods: {
    detailTap: function(e) {
      this.toDetail(e)
    },
    toBooking: function(e) {
      this.toDetail(e)
    },
    toDetail: function(e) {
      try {
        var t = e.currentTarget.dataset.item;
        if (t && t.detailAction) {
          this.openUrl(t.detailAction);
          var r = "^点击^jiudian^".concat(t.resourceKey, "^");
          (0, n.searchTrack)(r, "changgoulist")
        }
      } catch (e) {}
    },
    initCG: function() {
      var e = this;
      return r(t().mark((function r() {
        var n, i;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, e.syncPrivacySettingSwitch();
            case 2:
              n = !t.sent.diySwitch, i = wx.getStorageSync("home-banner-close"), !0 !== n && !0 !== i ? (0, a.isExpired)() ? e.getChanggouByApi(e.apiDataSet, e) : e.setCgData(e) : e.setData({
                changgouList: []
              });
            case 5:
            case "end":
              return t.stop()
          }
        }), r)
      })))()
    },
    apiDataSet: function(e, t) {
      (0, a.storeChangGou)(e), t.setCgData(t)
    },
    setCgData: function(e) {
      var t = (0, a.getChangGouStore)();
      null != t && (e.setData({
        changgouList: t.Body
      }), e.viewTrack(t.Body))
    },
    getChanggouByApi: function(e, a) {
      return r(t().mark((function r() {
        var i, u, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, i = {
                mid: o.default.getMemberid(),
                ecd: o.default.getElCardNo()
              }, u = c.mineIndentApi.changgou, t.next = 5, (0, n.requireInterface)(u, i, "POST");
            case 5:
              (s = t.sent) && s.data && e(s.data, a), t.next = 11;
              break;
            case 9:
              t.prev = 9, t.t0 = t.catch(0);
            case 11:
            case "end":
              return t.stop()
          }
        }), r, null, [
          [0, 9]
        ])
      })))()
    },
    viewTrack: function(e) {
      for (var t = "^列表曝光^", r = 0; r < e.length; r++) t = "".concat(t).concat(e[r].resourceKey, "-").concat(e[r].resourceKey, "^");
      (0, n.searchTrack)(t, "changgoulist")
    },
    syncPrivacySettingSwitch: function() {
      return new Promise((function(e, t) {
        wx.tcUtil.privacySettingSwitch({
          callback: function(t) {
            e(t)
          }
        })
      }))
    }
  },
  ready: function() {
    this.initCG()
  }
});