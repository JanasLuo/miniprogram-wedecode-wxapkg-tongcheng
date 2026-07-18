Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.HubConnection = void 0;
var e, n = function() {
    function e(e, n) {
      for (var t = 0; t < n.length; t++) {
        var o = n[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, o.key, o)
      }
    }
    return function(n, t, o) {
      return t && e(n.prototype, t), o && e(n, o), n
    }
  }(),
  t = require("./api"),
  o = (e = t) && e.__esModule ? e : {
    default: e
  },
  i = {
    protocol: "json",
    version: 1
  },
  r = 1,
  s = 2,
  a = 3,
  c = 6,
  l = 7;
exports.HubConnection = function() {
  function e() {
    (function(e, n) {
      if (!(e instanceof n)) throw new TypeError("Cannot call a class as a function")
    })(this, e), this.openStatus = !1, this.methods = {}, this.negotiateResponse = {}, this.connection = {}, this.url = "", this.invocationId = 0, this.callbacks = {}
  }
  return n(e, [{
    key: "start",
    value: function(e, n) {
      var t = this,
        i = e + "/negotiate";
      if (n)
        for (var r in n) i += (i.indexOf("?") < 0 ? "?" : "&") + r + "=" + encodeURIComponent(n[r]);
      o.default.request({
        url: i,
        method: "post",
        async: !1,
        success: function(e) {
          t.negotiateResponse = e.data, t.startSocket(i.replace("/negotiate", ""))
        },
        fail: function(n) {
          console.error("requrst " + e + " error : " + n)
        }
      })
    }
  }, {
    key: "startSocket",
    value: function(e) {
      var n = this;
      e = (e += (e.indexOf("?") < 0 ? "?" : "&") + "id=" + this.negotiateResponse.connectionId).replace(/^http/, "ws"), this.url = e, null != this.connection && this.openStatus || (this.connection = wx.connectSocket({
        url: e,
        method: "get"
      }), this.connection.onOpen((function(e) {
        n.sendData(i), n.openStatus = !0, n.onOpen(e)
      })), this.connection.onClose((function(e) {
        n.connection = null, n.openStatus = !1, n.onClose(e)
      })), this.connection.onError((function(e) {
        console.error("websocket error msg: " + e.errMsg), n.close({
          reason: e.errMsg
        }), n.onError(e)
      })), this.connection.onMessage((function(e) {
        return n.receive(e)
      })))
    }
  }, {
    key: "on",
    value: function(e, n) {
      var t = e.toLowerCase();
      this.methods[t] ? this.methods[t].push(n) : this.methods[t] = [n]
    }
  }, {
    key: "onOpen",
    value: function(e) {}
  }, {
    key: "onClose",
    value: function(e) {}
  }, {
    key: "onError",
    value: function(e) {}
  }, {
    key: "close",
    value: function(e) {
      this.connection && this.connection.close && (e ? this.connection.close(e) : this.connection.close(), this.openStatus = !1)
    }
  }, {
    key: "sendData",
    value: function(e, n, t, o) {
      this.connection.send({
        data: JSON.stringify(e) + " ",
        success: n,
        fail: t,
        complete: o
      })
    }
  }, {
    key: "receive",
    value: function(e) {
      e.data.length > 3 && (e.data = e.data.replace("{}", ""));
      var n = e.data.split(" "),
        t = !0,
        o = !1,
        i = void 0;
      try {
        for (var u, h = n[Symbol.iterator](); !(t = (u = h.next()).done); t = !0) {
          var f = u.value;
          if (f) {
            var v = f.replace(new RegExp(" ", "gm"), ""),
              d = JSON.parse(v);
            switch (d.type) {
              case r:
                this.invokeClientMethod(d);
                break;
              case s:
                break;
              case a:
                var p = this.callbacks[d.invocationId];
                null != p && (delete this.callbacks[d.invocationId], p(d));
                break;
              case c:
                break;
              case l:
                this.close({
                  reason: "Server returned an error on close"
                });
                break;
              default:
                console.warn("Invalid message type: " + d.type)
            }
          }
        }
      } catch (e) {
        o = !0, i = e
      } finally {
        try {
          !t && h.return && h.return()
        } finally {
          if (o) throw i
        }
      }
    }
  }, {
    key: "send",
    value: function(e) {
      for (var n = [], t = 1; t < arguments.length; t++) n[t - 1] = arguments[t];
      this.sendData({
        target: e,
        arguments: n,
        type: r,
        invocationId: this.invocationId.toString()
      }), this.invocationId++
    }
  }, {
    key: "invoke",
    value: function(e) {
      for (var n = [], t = 1; t < arguments.length; t++) n[t - 1] = arguments[t];
      var o = this,
        i = this.invocationId,
        s = new Promise((function(t, s) {
          o.callbacks[i] = function(e) {
            e.error ? s(new Error(e.error)) : t(e.result)
          }, o.sendData({
            target: e,
            arguments: n,
            type: r,
            invocationId: o.invocationId.toString()
          }, null, (function(e) {
            s(e)
          }))
        }));
      return this.invocationId++, s
    }
  }, {
    key: "invokeClientMethod",
    value: function(e) {
      var n = this,
        t = this.methods[e.target.toLowerCase()];
      if (t) {
        if (t.forEach((function(t) {
            return t.apply(n, e.arguments)
          })), e.invocationId) {
          var o = "Server requested a response, which is not supported in this version of the client.";
          console.error(o), this.close({
            reason: o
          })
        }
      } else console.warn("No client method with the name '" + e.target + "' found.")
    }
  }]), e
}();