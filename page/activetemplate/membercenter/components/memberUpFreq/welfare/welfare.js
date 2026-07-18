var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  l = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  r = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = e(require("./apiCache.js")),
  a = require("../../../util/index"),
  i = a.ajax,
  u = a.go,
  o = a.vmV3;
Component({
  properties: {
    type: {
      type: Number,
      value: 0
    }
  },
  data: {
    _isFirst: !0,
    _showType: null,
    multipleInfo: null,
    _multipleAllJumpUrl: null,
    welfareList_m: null,
    welfareList: null,
    _welfareAllJumpUrl: null,
    welfareCount: -1
  },
  lifetimes: {
    attached: function() {
      this.getPortalWelfareInfo()
    },
    detached: function() {}
  },
  methods: {
    onPageShow: function() {
      console.log("memberUpFreq-onPageShow-welfare"), this.data._isFirst || this.getPortalWelfareInfo(!0)
    },
    getPortalWelfareInfo: function(e) {
      var a = this;
      return r(l().mark((function r() {
        var u, f, s, p, c, m, d, h, w, v, I, g;
        return l().wrap((function(l) {
          for (;;) switch (l.prev = l.next) {
            case 0:
              return u = null, l.prev = 1, l.next = 4, n.default.getApiData("getPortalWelfareInfo", (function() {
                return new Promise((function(e, l) {
                  i({
                    url: "welfare/getPortalWelfareInfo",
                    method: "get",
                    data: {}
                  }).then((function(l) {
                    e(l.data || {})
                  })).catch((function(e) {
                    l(!1)
                  }))
                }))
              }), e);
            case 4:
              u = l.sent, l.next = 10;
              break;
            case 7:
              l.prev = 7, l.t0 = l.catch(1), console.error("API request failed:", l.t0);
            case 10:
              if (l.prev = 10, u) {
                l.next = 13;
                break
              }
              return l.abrupt("return");
            case 13:
              return 200 == u.code && u.data && (m = u.data, d = m.showType, h = m.goldUpgradeWelfareModuleInfo, w = m.platinumProtectionWelfareModuleInfo, v = m.platinumUpgradeWelfareModuleInfo, I = {}, 0 == (g = a.data.type) ? (I.multipleInfo = null != v && v.multipleActivityInfo ? v.multipleActivityInfo : null, I.welfareList_m = null != v && null !== (f = v.multipleActivityInfo) && void 0 !== f && null !== (s = f.multipleWelfareInfoList) && void 0 !== s && s.length ? v.multipleActivityInfo.multipleWelfareInfoList.slice(0, 4) : null, I._multipleAllJumpUrl = (null == v ? void 0 : v.jumpUrl) || "", I.multipleInfo && o.evFreq("权益模块^多选1权益^特殊", "曝光^按钮文案：" + (I.multipleInfo.pendingCount > 0 ? "立即领取_" + I.multipleInfo.pendingCount + "次" : "立即查看"), "曝光")) : 1 == g && (2 == d ? (I.welfareCount = (null == h ? void 0 : h.welfareCount) || 0, I.welfareList = null != h && null !== (p = h.welfareInfos) && void 0 !== p && p.length ? h.welfareInfos : null, I._welfareAllJumpUrl = (null == h ? void 0 : h.jumpUrl) || "", I.welfareList && o.evFreq("权益模块^升级后权益", "曝光", "曝光")) : 4 == d && (I.welfareCount = -1, I.welfareList = null != w && null !== (c = w.welfareInfos) && void 0 !== c && c.length ? w.welfareInfos : null, I._welfareAllJumpUrl = (null == w ? void 0 : w.jumpUrl) || "", I.welfareList && o.evFreq("权益模块^多选1权益^一般", "曝光", "曝光"))), a.setData(t(t({}, I), {}, {
                _isFirst: !1,
                _showType: d
              }))), l.finish(10);
            case 15:
            case "end":
              return l.stop()
          }
        }), r, null, [
          [1, 7, 10, 15]
        ])
      })))()
    },
    clickMultiple: function() {
      var e = this.data.multipleInfo;
      o.evFreq("权益模块^多选1权益^特殊", "点击^按钮文案：" + (e.pendingCount > 0 ? "立即领取_" + e.pendingCount + "次" : "立即查看"), "点击"), u(this.data._multipleAllJumpUrl)
    },
    clickWelfare: function(e) {
      var l = e.currentTarget.dataset.item,
        t = "",
        r = "";
      2 == this.data._showType ? (t = "权益模块^升级后权益", r = l.detailUrl) : (t = "权益模块^多选1权益^一般", r = this.data._welfareAllJumpUrl), o.evFreq("".concat(t), "点击：权益_".concat(l.mainTitle), "点击"), u(r)
    },
    clickWelfareAll: function() {
      var e;
      e = 2 == this.data._showType ? "权益模块^升级后权益" : "权益模块^多选1权益^一般", o.evFreq("".concat(e), "点击：全部", "点击"), u(this.data._welfareAllJumpUrl)
    }
  }
});