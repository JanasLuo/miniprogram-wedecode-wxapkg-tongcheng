var e = require("../../../@babel/runtime/helpers/get"),
  t = require("../../../@babel/runtime/helpers/getPrototypeOf"),
  n = require("../../../@babel/runtime/helpers/inherits"),
  s = require("../../../@babel/runtime/helpers/createSuper"),
  o = require("../../../@babel/runtime/helpers/classCallCheck"),
  i = require("../../../@babel/runtime/helpers/createClass"),
  r = function() {
    function e(t) {
      o(this, e), this.timeout = t.heartTime, this.HEART_TIMEOUT = null, this.SERVER_HEART_TIMEOUT = null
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
  u = function(u) {
    n(c, r);
    var l = s(c);

    function c(e) {
      var t;
      return o(this, c), (t = l.call(this, e)).ws = null, t.RECONNEC_TTIMER = null, t.RECONNECT_COUNT = 10, t.newInfoArr = [], t.OPTIONS = {
        url: null,
        identification: "",
        heartTime: 2e4,
        heartMsg: "1",
        isRestory: !1,
        reconnectTime: 1e3,
        reconnectCount: 5,
        openCb: null,
        closeCb: null,
        messageCb: null,
        errorCb: null
      }, Object.assign(t.OPTIONS, e), t.create(), t
    }
    return i(c, [{
      key: "create",
      value: function() {
        this.ws || (this.ws = wx.connectSocket({
          url: this.OPTIONS.url,
          header: this.OPTIONS.header
        }), this.OPTIONS.isRestory = !1, this.onOpen(), this.onClose(), this.onError(), this.onMessage())
      }
    }, {
      key: "onOpen",
      value: function(e) {
        var t = this;
        this.ws.onOpen((function(n) {
          clearTimeout(t.RECONNEC_TTIMER), t.OPTIONS.reconnectTime = 200, "function" == typeof e ? e(n) : "function" == typeof t.OPTIONS.openCb && t.OPTIONS.openCb(n)
        }))
      }
    }, {
      key: "onClose",
      value: function(n) {
        var s = this;
        this.ws.onClose((function(o) {
          e(t(c.prototype), "reset", s).call(s), s.ws = null, "function" == typeof n ? n(o) : "function" == typeof s.OPTIONS.closeCb && s.OPTIONS.closeCb(o)
        }))
      }
    }, {
      key: "onError",
      value: function(e) {
        var t = this;
        this.ws.onError((function(n) {
          "function" == typeof e ? e(n) : "function" == typeof t.OPTIONS.errorCb && t.OPTIONS.errorCb(n)
        }))
      }
    }, {
      key: "onMessage",
      value: function(e) {
        var t = this;
        this.ws.onMessage((function(n) {
          "function" == typeof e ? e(n.data) : "function" == typeof t.OPTIONS.messageCb && t.OPTIONS.messageCb(n.data)
        }))
      }
    }, {
      key: "send",
      value: function(e) {
        return this.ws ? this.ws.readyState !== this.ws.OPEN ? (console.log("[send] [ws未连接] >>> ", e), void this.newInfoArr.push(e)) : (console.log("[send] [发送消息] >>> ", e), void this.ws.send({
          data: e
        })) : (console.log("[send] [ws不存在] >>> ", e), void this.newInfoArr.push(e))
      }
    }, {
      key: "onReconnect",
      value: function() {
        this.ws = null, this.create()
      }
    }, {
      key: "destroy",
      value: function() {
        var n;
        e(t(c.prototype), "reset", this).call(this), clearTimeout(this.RECONNEC_TTIMER), this.OPTIONS.isRestory = !0, console.log("[destroy] [销毁socket] >>> this.OPTIONS.isRestory", this.OPTIONS.isRestory), null === (n = this.ws) || void 0 === n || n.close()
      }
    }]), c
  }();
module.exports = u;