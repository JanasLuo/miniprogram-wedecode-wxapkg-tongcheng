require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../fw/core/plugins/router/routerManager.js").getRoute,
  r = [],
  t = [],
  n = "hotel_push_message",
  i = function() {
    function e(e) {
      var r = this;
      this._msgType = "", this._msgType = e, setTimeout((function() {
        return r._initData()
      }))
    }
    return e.prototype._initData = function() {
      var e = wx.elong_api.getEStorage(n);
      if (e) {
        var r = Date.now();
        t = e.filter((function(e) {
          return !!(e.expairTime && e.expairTime.length >= 2) && (e[0] < r && r < e[1])
        })), wx.elong_api.setEStorage(n, t)
      }
    }, e.prototype.saveMessage = function(e) {
      e._msgType_ && e.msgId && (r.every((function(r) {
        return r.msgId !== e.msgId
      })) && t.every((function(r) {
        return r.id !== e.msgId
      })) && r.push(e))
    }, e.prototype.getMessage = function() {
      var e = this;
      return r.filter((function(r) {
        return r._msgType_ === e._msgType
      }))
    }, e.prototype.restore = function(e, i) {
      return i ? r : (r = r.filter((function(r) {
        return r.msgId !== e.msgId
      })), void(e.expairTime && e.expairTime.length > 0 && (t.push({
        expairTime: e.expairTime,
        id: e.msgId
      }), wx.elong_api.setEStorage(n, t))))
    }, e.prototype.getHotelPage = function() {
      var e = this.getCurrentPage();
      return e && e.isNewFw ? e : null
    }, e.prototype.getCurrentPage = function() {
      return wx.tn.lastPage
    }, e
  }(),
  u = new(function(r) {
    function t() {
      return null !== r && r.apply(this, arguments) || this
    }
    return function() {
      wx.tn.tsCommon.__extends.apply("", arguments)
    }(t, r), t.prototype.rewriteConfig = function(e) {
      var r = this.getCurrentGuard(e);
      if (r) {
        var t = r.config;
        return e.name && (e.name = t.name), e.url && (e.url = t.path || t.url), t.query && (e.query = t.query), t.changeParams && t.changeParams.forEach((function(r) {
          wx.elong_utils.set(e.query, r.key, r.value)
        })), this.restore(r, !0), t
      }
    }, t.prototype.getCurrentGuard = function(r) {
      void 0 === r && (r = {
        query: {}
      });
      var t = this.getRefPage();
      if (t) {
        var n = r.query,
          i = this.getMessage().find((function(i) {
            var u = i.srcTargetPage,
              a = i.guardParams,
              o = i.refPage,
              s = u.url || u.path,
              g = e({
                route: s
              });
            u.name = g ? g.name : u.name;
            var p = !0;
            return o && o[0] && (p = t && o.some((function(e) {
              return e.includes(t)
            }))), !(!(p = p && (u.name === r.name || s.includes(r.url))) || !a) && Object.keys(a).every((function(e) {
              return n[e] === a[e]
            }))
          })),
          u = Date.now();
        return i && i.expairTime && i.expairTime.length >= 2 && i.expairTime[0] < u && u < i.expairTime[1] ? i : void 0
      }
    }, t.prototype.getRefPage = function() {
      var e = this.getCurrentPage();
      return e ? e.route : void 0
    }, t
  }(i))("dynamicRouter");
module.exports = {
  MsgManagement: i,
  routerGuard: u
};