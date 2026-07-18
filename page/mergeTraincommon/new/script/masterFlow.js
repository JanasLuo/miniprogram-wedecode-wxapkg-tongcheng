function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, i) {
        try {
          var o = t[a](i),
            s = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var r = e(require("./reqService")),
  n = require("./api"),
  a = require("../store/store"),
  i = e(require("../../../../util/regenerator-runtime"));
module.exports = {
  getSeatPasswayShelfProducts: function(e, t, r, n) {
    var i = "detailShelfs_" + e;
    return (a.trainStore.getStore(i) || {})[t + "_" + r + "_" + n]
  },
  setSeatPasswayShelfProduct: function(e, t, r, n) {
    var i = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      o = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      s = "detailShelfs_" + e,
      d = a.trainStore.getStore(s) || {},
      u = t + "_" + r + "_" + n.skuCode,
      l = d[u] || [];
    if (i) l = n instanceof Array ? n : [n];
    else {
      if (o && l.length) return;
      l.push(n)
    }
    d[u] = l, a.trainStore.setStore(s, d)
  },
  replaceSeatPasswayShelfProduct: function(e, t, r, n) {
    this.setSeatPasswayShelfProduct(e, t, r, n, !0)
  },
  clearSeatPasswayShelfProducts: function(e) {
    var t = "detailShelfs_" + e;
    a.trainStore.clearStore(t)
  },
  getTrainDetailFromStore: function(e) {
    return a.trainStore.getStore(e + "_trainDetail")
  },
  getTrainDetail: function(e) {
    var o = this,
      s = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return t(i.default.mark((function t() {
      var d, u, l, c;
      return i.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return d = {
              emergencyFlag: 0,
              abTestV2: "A",
              abTest: "A",
              tmpVersion: 2,
              buyMoreFlag: (e = e || {
                tIndex: -1,
                trainId: "",
                depDate: "",
                depStation: "",
                arrStation: "",
                trainCode: "",
                trainNo: ""
              }).buyMoreFlag || !1,
              xcxCodeVersion: 1,
              onlyTrain: e.onlyTrain || !1
            }, e.trainId ? d.trainId = e.trainId : Object.assign(d, e), e.showLoading && wx.showLoading({
              title: "加载中...",
              mask: !0
            }), t.next = 6, r.default.apiPost(n.apiList.trainDetail, d);
          case 6:
            return u = t.sent, e.showLoading && wx.hideLoading(), ((l = (u || {}).data) || {}).id && (s && (a.trainStore.setStore(l.id + "_grabTextConfig", l.grabTextConfig), c = {}, u.sameTrain && (c.sameTrain = u.sameTrain), c.recommendIdx = u.recommendIdx, c.hxDataExpAb = u.hxDataExpAb || "", u.combinationPlanData && (c.combinationPlanData = u.combinationPlanData), a.trainStore.setStore(l.id + "_increment", c), a.trainStore.setStore(l.id + "_incrementV2", {
              wisdomPlan: u.wisdomPlanResult
            })), delete l.grabTextConfig, delete u.sameTrain, delete u.wisdomPlanResult, delete u.combinationPlanData, l._srvtime = u.srvtime, e.tIndex > -1 && (l._tIndex = e.tIndex), s && a.trainStore.setStore(l.id + "_trainDetail", l)), t.abrupt("return", l);
          case 11:
          case "end":
            return t.stop()
        }
      }), t, o)
    })))()
  }
};