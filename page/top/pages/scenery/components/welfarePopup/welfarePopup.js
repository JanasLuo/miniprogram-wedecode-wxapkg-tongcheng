require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, u) {
        try {
          var s = t[a](u),
            i = s.value
        } catch (e) {
          return void r(e)
        }
        return s.done ? void e(i) : Promise.resolve(i).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = require("../../../../utils/util"),
  a = t(require("../../../../utils/api")),
  u = t(require("../../../../utils/navigation")),
  s = t(require("../../../../utils/track")),
  i = require("../../../../utils/proxy"),
  o = (wx.tn.regeneratorRuntime, {
    "page/top/pages/scenery/list/list": "景点列表页",
    "page/top/pages/scenery/detail/detail": "景点详情页"
  });
(0, i.$Component)({
  properties: {
    sceneryInfo: {
      type: Object,
      value: {}
    },
    isEarlyBook: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    sendTypeId: ""
  },
  pageLifetimes: {
    show: function() {
      var t = this;
      return r(e().mark((function r() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, t.hasParentPage();
            case 2:
              if (e.t0 = !e.sent, !e.t0) {
                e.next = 5;
                break
              }
              e.t0 = !t.isInited;
            case 5:
              if (!e.t0) {
                e.next = 9;
                break
              }
              t.resourceId = u.default.getOptions().sid || "", t.getWelfare(), t.isInited = !0;
            case 9:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    }
  },
  methods: {
    getWelfare: function() {
      var t = this;
      return r(e().mark((function r() {
        var i, d, c, l;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, n.getUnionid)();
            case 2:
              return i = e.sent, d = i.unionId, e.next = 6, a.default.getWelfare({
                params: {
                  unionId: d,
                  resourceId: t.resourceId
                }
              });
            case 6:
              c = e.sent, l = c.Body || c.errorBody, 200 == c.StateCode && l && l.amount > 0 && 200 == l.sendCode ? (setTimeout((function() {
                t.setData({
                  sendTypeId: l.sendTypeId
                })
              }), t.data.isEarlyBook ? 5e3 : 0), t.trackData("" + o[u.default.getCurrentRoutePath()], "b_2001", "进入页面充值" + (2 == t.data.sendTypeId ? "红包" : "里程") + "弹窗曝光", "^进入页面充值" + (2 == t.data.sendTypeId ? "红包" : "里程") + "弹窗^" + (t.resourceId ? "景点id:" + t.resourceId + "^" : "") + "^景点名称:" + t.data.sceneryInfo.sceneryName + "^", "", "景点详情页")) : l && 1e3 == l.sendCode && (setTimeout((function() {
                t.setData({
                  sendTypeId: l.sendTypeId
                })
              }), t.data.isEarlyBook ? 5e3 : 0), s.default.ev({
                category: "",
                action: "" + o[u.default.getCurrentRoutePath()],
                label: "进入页面提示" + (2 == t.data.sendTypeId ? "红包" : "里程") + "弹窗",
                value: "^进入页面提示" + (2 == t.data.sendTypeId ? "红包" : "里程") + "弹窗^操作:曝光^" + (t.resourceId ? "景点id:" + t.resourceId + "^" : "")
              }));
            case 9:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    hasParentPage: function() {
      var t = this;
      return r(e().mark((function r() {
        var n, s, i, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, a.default.getBaseConfig({
                resource: "shieldDialogRefid"
              });
            case 2:
              return n = e.sent, s = (n || {}).Body || {}, i = s.xcx || [], o = u.default.getRefid(), e.abrupt("return", i.includes(o));
            case 7:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    trackData: function(e, t, r, n) {
      var a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        u = arguments[5],
        i = [u, r];
      r = i[0], u = i[1], s.default.ev({
        pagename: e,
        productCode: t,
        label: r,
        value: n,
        category: a,
        action: u
      })
    }
  }
});