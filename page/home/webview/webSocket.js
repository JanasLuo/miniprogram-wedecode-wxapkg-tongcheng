var e = require("../../../@babel/runtime/helpers/get"),
  t = require("../../../@babel/runtime/helpers/getPrototypeOf"),
  n = require("../../../@babel/runtime/helpers/inherits"),
  o = require("../../../@babel/runtime/helpers/createSuper"),
  r = require("../../../@babel/runtime/helpers/classCallCheck"),
  i = require("../../../@babel/runtime/helpers/createClass"),
  s = require("../../../util/common.js"),
  c = function() {
    function e(t) {
      r(this, e), this.timeout = t.heartTime, this.HEART_TIMEOUT = null, this.SERVER_HEART_TIMEOUT = null
    }
    return i(e, [{
      key: "reset",
      value: function() {
        return clearTimeout(this.HEART_TIMEOUT), clearTimeout(this.SERVER_HEART_TIMEOUT), this
      }
    }, {
      key: "start",
      value: function(e, t) {
        var n = this;
        this.HEART_TIMEOUT = setTimeout((function() {
          e(), n.SERVER_HEART_TIMEOUT = setTimeout((function() {
            t()
          }), 1e3)
        }), this.timeout)
      }
    }]), e
  }(),
  a = function(a) {
    n(O, c);
    var u = o(O);

    function O(e) {
      var t;
      return r(this, O), (t = u.call(this, e)).ws = null, t.RECONNEC_TTIMER = null, t.RECONNECT_COUNT = 10, t.newInfoArr = [], t.OPTIONS = {
        url: null,
        identification: "",
        heartTime: 2e4,
        heartMsg: "1",
        isRestory: !1,
        reconnectTime: 1e3,
        reconnectCount: -1,
        openCb: null,
        closeCb: null,
        messageCb: null,
        errorCb: null
      }, Object.assign(t.OPTIONS, e), t.create(), t
    }
    return i(O, [{
      key: "create",
      value: function() {
        this.ws || (this.ws = wx.connectSocket({
          url: this.OPTIONS.url,
          header: {
            sectoken: this.OPTIONS.sectoken || ""
          }
        }), this.OPTIONS.isRestory = !1, this.onOpen(), this.onClose(), this.onError(), this.onMessage())
      }
    }, {
      key: "onOpen",
      value: function(n) {
        var o = this;
        this.ws.onOpen((function(r) {
          clearTimeout(o.RECONNEC_TTIMER), o.OPTIONS.reconnectTime = 200, o.eachSend(), e(t(O.prototype), "reset", o).call(o).start((function() {
            var e = [{
              toUserId: "".concat(o.OPTIONS.identification, "_miniprogram"),
              contentText: o.OPTIONS.heartMsg
            }];
            o.OPTIONS.newWay && (e = {
              route: "new",
              message: [{
                toUserId: "".concat(o.OPTIONS.identification, "_xcx"),
                contentText: o.OPTIONS.heartMsg
              }]
            }), o.send(JSON.stringify(e))
          }), (function() {
            o.ws.close()
          })), "function" == typeof n ? n(r) : "function" == typeof o.OPTIONS.openCb && o.OPTIONS.openCb(r);
          try {
            s.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "Socket功能监听", "Socket打开成功", "小程序webview监控上报", "Socket功能监听")
          } catch (e) {}
        }))
      }
    }, {
      key: "onClose",
      value: function(n) {
        var o = this;
        this.ws.onClose((function(r) {
          e(t(O.prototype), "reset", o).call(o), o.ws = null, !o.OPTIONS.isRestory && o.onReconnect(), "function" == typeof n ? n(r) : "function" == typeof o.OPTIONS.closeCb && o.OPTIONS.closeCb(r);
          try {
            s.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "Socket功能监听", "Socket关闭成功", "小程序webview监控上报", "Socket功能监听")
          } catch (e) {}
        }))
      }
    }, {
      key: "onError",
      value: function(e) {
        var t = this;
        this.ws.onError((function(n) {
          "function" == typeof e ? e(n) : "function" == typeof t.OPTIONS.errorCb && t.OPTIONS.errorCb(n);
          try {
            s.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "Socket功能监听", "error^".concat(JSON.stringify(n)), "小程序webview监控上报", "Socket功能监听")
          } catch (e) {}
        }))
      }
    }, {
      key: "onMessage",
      value: function(n) {
        var o = this;
        this.ws.onMessage((function(r) {
          e(t(O.prototype), "reset", o).call(o).start((function() {
            var e = [{
              toUserId: "".concat(o.OPTIONS.identification, "_miniprogram"),
              contentText: o.OPTIONS.heartMsg
            }];
            o.OPTIONS.newWay && (e = {
              route: "new",
              message: [{
                toUserId: "".concat(o.OPTIONS.identification, "_xcx"),
                contentText: o.OPTIONS.heartMsg
              }]
            }), o.send(JSON.stringify(e))
          }), (function() {
            o.ws.close()
          })), "function" == typeof n ? n(r.data) : "function" == typeof o.OPTIONS.messageCb && o.OPTIONS.messageCb(r.data)
        }))
      }
    }, {
      key: "send",
      value: function(e) {
        if (this.ws)
          if (this.ws.readyState === this.ws.OPEN) {
            this.ws && this.ws.send({
              data: e
            });
            try {
              "1" != (JSON.parse(e) || [])[0].contentText && s.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview发送信息", "socket^发送成功^".concat(e), "小程序webview监控上报", "微信前端webview")
            } catch (e) {}
          } else {
            this.newInfoArr.push(e);
            try {
              "1" != (JSON.parse(e) || {})[0].contentText && s.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview发送信息", "socket^通信异常2^".concat(e), "小程序webview监控上报", "微信前端webview")
            } catch (e) {}
          }
        else {
          this.newInfoArr.push(e);
          try {
            "1" != (JSON.parse(e) || {})[0].contentText && s.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview发送信息", "socket^通信异常1^".concat(e), "小程序webview监控上报", "微信前端webview")
          } catch (e) {}
        }
      }
    }, {
      key: "eachSend",
      value: function(e) {
        if (e) {
          this.ws && this.ws.send({
            data: e
          });
          try {
            "1" != (JSON.parse(e) || [])[0].contentText && s.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview发送信息", "socket^再次发送成功^".concat(e), "小程序webview监控上报", "微信前端webview")
          } catch (e) {}
        }
        var t = this.newInfoArr.shift();
        t && t.length && this.eachSend(t)
      }
    }, {
      key: "onReconnect",
      value: function() {
        var e = this;
        this.OPTIONS.reconnectCount > 0 || -1 === this.OPTIONS.reconnectCount ? this.RECONNEC_TTIMER = setTimeout((function() {
          e.create(), e.OPTIONS.reconnectTime = 1e3, -1 !== e.OPTIONS.reconnectCount && e.OPTIONS.reconnectCount--
        }), this.OPTIONS.reconnectTime) : (clearTimeout(this.RECONNEC_TTIMER), this.OPTIONS.reconnectCount = this.RECONNECT_COUNT)
      }
    }, {
      key: "destroy",
      value: function() {
        if (e(t(O.prototype), "reset", this).call(this), clearTimeout(this.RECONNEC_TTIMER), this.OPTIONS.isRestory = !0, this.ws) {
          this.ws.close();
          try {
            s.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "Socket功能监听", "Socket触发销毁", "小程序webview监控上报", "Socket功能监听")
          } catch (e) {}
        }
      }
    }]), O
  }();
module.exports = a;