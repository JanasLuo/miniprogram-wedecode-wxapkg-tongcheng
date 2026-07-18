var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, i = require("../../../../utils/api"),
  n = (t = i) && t.__esModule ? t : {
    default: t
  },
  r = (wx.tn.regeneratorRuntime, require("../../../../utils/config")),
  a = r.ticketTensionTipStorage,
  s = r.ticketTensionTipSelectNoRemind,
  o = (require("../../../../../../util/common"), require("../../../../utils/page")),
  c = require("../../../../utils/navigation.js").default;
module.exports = {
  getRouteBackConfig: function() {
    var t = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, i) {
          return function n(r, a) {
            try {
              var s = t[r](a),
                o = s.value
            } catch (e) {
              return void i(e)
            }
            return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function i() {
      var r, s, o, c, u, d, p, g, T, f, h, v;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = wx.getStorageSync(a), e.next = 3, n.default.getBaseConfig({
              resource: "routeBackConfig"
            });
          case 3:
            (s = e.sent) && s.Body && (o = s.Body, c = o.ids, u = o.txt, d = o.img_pxrh, p = o.id, g = o.isOpen, t.setData({
              ticketTensionTipIsOpen: g
            }), g && (T = !1, f = !1, r ? (h = JSON.parse(r)).id == p ? (T = !1, f = !(h.ids && h.ids.length > 1) && !(h.ids.indexOf(t.data.sceneryId) > -1)) : (T = !0, f = !0) : (T = !0, f = !0), T && (v = {
              id: p,
              ids: []
            }, wx.setStorageSync(a, JSON.stringify(v))), f && c.indexOf(t.data.sceneryId) > -1 && t.setData({
              ticketTensionTipImg: d,
              ticketTensionTipTxt: u,
              ticketTensionTipBack: !0
            })));
          case 5:
          case "end":
            return e.stop()
        }
      }), i, t)
    })))()
  },
  selectNoTipMe: function() {
    var e = this;
    this.setData({
      ticketTensionTipSelect: !this.data.ticketTensionTipSelect
    }, (function() {
      wx.setStorageSync(s, e.data.ticketTensionTipSelect)
    }));
    var t = this.data,
      i = t.sceneryId,
      n = void 0 === i ? "" : i,
      r = t.sceneryInfo,
      a = void 0 === r ? {} : r;
    this.trackData(o.getCurrentPageUrlWithArgs(), 2003, "余票提醒弹窗点击", "^按钮名称:余票提醒^下次不再提醒我^景点id:" + n + "^景点名称:" + a.SceneryName + "^", "", "景点详情页")
  },
  continueBack: function() {
    var e = this;
    this.setData({
      showticketTensionTipPop: !1
    }, (function() {
      e.setTicketTensionTipStorage(), c.back({
        delta: 1
      })
    }));
    var t = this.data,
      i = t.sceneryId,
      n = void 0 === i ? "" : i,
      r = t.sceneryInfo,
      a = void 0 === r ? {} : r;
    this.trackData(o.getCurrentPageUrlWithArgs(), 2003, "余票提醒弹窗点击", "^按钮名称:余票提醒^继续返回^景点id:" + n + "^景点名称:" + a.SceneryName + "^", "", "景点详情页")
  },
  stayFn: function() {
    var e = this;
    this.setData({
      showticketTensionTipPop: !1,
      ticketTensionTipBack: !1,
      stopPupop: !0
    }, (function() {
      e.setTicketTensionTipStorage()
    }));
    var t = this.data,
      i = t.sceneryId,
      n = void 0 === i ? "" : i,
      r = t.sceneryInfo,
      a = void 0 === r ? {} : r;
    this.trackData(o.getCurrentPageUrlWithArgs(), 2003, "余票提醒弹窗点击", "^按钮名称:余票提醒^留下抢票^景点id:" + n + "^景点名称:" + a.SceneryName + "^", "", "景点详情页")
  },
  setTicketTensionTipStorage: function() {
    var e = wx.getStorageSync(a);
    if (e) {
      for (var t = JSON.parse(e), i = 0; 1 > i; i++) t.ids.push(this.data.sceneryId);
      wx.setStorageSync(a, JSON.stringify(t))
    }
  }
};