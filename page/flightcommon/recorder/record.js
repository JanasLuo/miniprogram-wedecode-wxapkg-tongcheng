Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  r = function() {
    function e(e, t) {
      for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
      }
    }
    return function(t, r, n) {
      return r && e(t.prototype, r), n && e(t, n), t
    }
  }(),
  n = require("../util/utils"),
  i = require("../util/git"),
  a = require("./common"),
  s = require("../../../util/util").requestData,
  o = require("./sign").CreateLuhnSign,
  c = wx.tcUtil,
  u = c.guid,
  d = c.get,
  h = c.getSystemInfoSync,
  l = getApp(),
  _ = d(__wxConfig || {}, "envVersion") || "develop",
  f = {
    develop: "test",
    trial: "stage",
    release: "product"
  },
  m = function() {
    function c(e) {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, c);
      try {
        var t = e.maxDataSize,
          r = e.maxDelay,
          a = e.resendTime,
          s = (h() || {}).SDKVersion;
        this._cache = [], this._resend_times = a || 3, this._cache_queue = [], this._user_info = {
          env: f[_] || "",
          wxRecordVer: "1.0.0",
          wxLibVer: s,
          wxDevToolVer: "1.06.2308310",
          recordType: "wechat",
          gitTag: i.commitId,
          sysId: (0, n.getSessionId)(),
          channel: 852
        }, this._current_size = 0, this._current_delay = 0, this._timer = null, this._meta_config = {
          maxDataSize: t || 10485760,
          delay: r || 30,
          baseUrl: "https://wx.17u.cn/recorder/wechat",
          basePath: "/collect",
          resendTime: a || 3
        }, this.worker = null, this.workerStack = [], this.isSending = !1
      } catch (e) {}
    }
    return r(c, [{
      key: "init",
      value: function(e) {
        if (e.force || !this._user_info.recordId) {
          this.clear();
          try {
            var r = wx.tcUtil.getUser(),
              n = r.openId,
              i = r.unionId,
              s = r.memberId;
            return this._user_info = t({}, this._user_info, {
              recordId: u(),
              startTs: Date.now(),
              openId: n,
              unionId: i,
              memberId: s
            }, e || {}), "iflight" === this._user_info.productType ? this._meta_config.basePath = "/col/iflight" : "train" === this._user_info.productType ? this._meta_config.basePath = "/col/train" : this._meta_config.basePath = "/collect", this.isSending = !0, this.send({
              url: this._meta_config.baseUrl + this._meta_config.basePath + "/start/" + encodeURIComponent(this._user_info.openId) + "?recordId=" + this._user_info.recordId,
              data: this._user_info
            }), this._user_info.recordId
          } catch (e) {
            (0, a.eventTrack)({
              actionCode: "cshlpsb",
              actionName: "初始化录屏"
            })
          }
        }
      }
    }, {
      key: "initTimer",
      value: function() {
        var e = this;
        this._timer = setInterval((function() {
          e._current_delay += 1, e._current_delay === e._meta_config.delay && ((e._cache || []).length && (e.sendPageActionDataHandler(), e._cache.splice(0, e._cache.length)), e._current_size = 0, e._current_delay = 0)
        }), 1e3)
      }
    }, {
      key: "sendPageActionData",
      value: function(e, t) {
        var r = this;
        try {
          if (!e.recordId) throw new Error("recordId is undefined");
          var n = this._meta_config,
            i = n.basePath,
            a = n.baseUrl,
            s = n.resendTime,
            o = function() {
              r._resend_times = s, r._cache_queue.length && r._cache_queue.shift()
            },
            c = function() {
              r._cache_queue.length && (r.sendPageActionData(r._cache_queue[0], 10 * r._resend_times * 1e3), r._resend_times -= 1)
            },
            u = function() {
              !r._cache_queue.some((function(t) {
                return t.id === e.id
              })) && r._cache_queue.push(e), !r._resend_times && o()
            };
          this.send({
            url: a + i + "/action",
            data: e.data,
            timeout: t || null,
            header: {
              "x-transfer-encoding": "lz-string",
              "Content-Type": "text/plain"
            },
            recordId: e.recordId,
            fail: function() {
              u(), c()
            },
            success: function(e) {
              /^5\d*$/g.test("" + e.statusCode) ? u() : o(), c()
            }
          })
        } catch (e) {
          console.log("Record Send Page Action Data Error:", e)
        }
      }
    }, {
      key: "sendPageActionDataHandler",
      value: function() {
        var e = this;
        try {
          var t = (new Date).getTime();
          this.compress(encodeURIComponent(this.formatData(t)), (function(r) {
            r.success && e.sendPageActionData({
              data: r.data,
              id: t,
              recordId: e._user_info.recordId
            })
          }))
        } catch (e) {}
      }
    }, {
      key: "record",
      value: function(e) {
        try {
          var t = this._user_info,
            r = t.recordId,
            i = t.startTs;
          if (!r || !i) return;
          var a = (0, n.jsonStringify)(e) || "",
            s = this._current_size + a.length;
          this._current_size = s, !this._timer && this.initTimer(), s > this._meta_config.maxDataSize ? (this._cache.push(e), this.sendPageActionDataHandler(), this.clear()) : this._cache.push(e)
        } catch (e) {}
      }
    }, {
      key: "formatData",
      value: function(e) {
        try {
          return "U+0030%" + e + "%" + function(e) {
            return e.map((function(e) {
              return (0, n.jsonStringify)(e)
            }))
          }(this._cache || []).join("U+0030") + "U+0030"
        } catch (e) {
          (0, a.eventTrack)({
            actionCode: "gshsb",
            actionName: "格式化失败"
          })
        }
      }
    }, {
      key: "clear",
      value: function() {
        this._current_size = 0, this._current_delay = 0, clearInterval(this._timer), this._timer = null, (this._cache || []).splice(0, this._cache.length)
      }
    }, {
      key: "stop",
      value: function(r) {
        try {
          var n = wx.tcUtil.getUser(),
            i = n.openId,
            s = n.unionId,
            o = n.memberId;
          this._user_info = t({}, this._user_info, r, {
            endTs: Date.now(),
            openId: i,
            unionId: s,
            memberId: o
          });
          var c = this._user_info,
            u = c.recordId,
            d = c.startTs;
          if (!u || !d) return;
          this._cache.length && this.sendPageActionDataHandler(), this.send({
            url: this._meta_config.baseUrl + this._meta_config.basePath + "/end",
            data: t({}, this._user_info)
          }), this.clear()
        } catch (t) {
          console.log("Record Stop Error:", e), (0, a.eventTrack)({
            actionCode: "jssb",
            actionName: "结束失败"
          })
        }
      }
    }, {
      key: "send",
      value: function(e) {
        var r = this;
        return new Promise((function(i, a) {
          var c = Date.now();
          s({
            url: e.url,
            header: t({
              "Content-Type": "application/json",
              "x-recorder-id": e.recordId || r._user_info.recordId,
              "x-recorder-sign": o(c, ("[object Object]" == Object.prototype.toString.call(e.data) ? (0, n.jsonStringify)(e.data) : e.data).length),
              "x-recorder-clientts": c,
              "x-system-stable-id": r._user_info.sysId
            }, e.header || {}),
            method: "POST",
            timeout: 2e4,
            success: function(t) {
              r.isSending = !1, e.success && e.success(t), i(t)
            },
            fail: function(t) {
              r.isSending = !1, e.fail && e.fail(t), a(t)
            },
            data: e.data || {}
          })
        })).catch((function(r) {
          console.error(t({}, r || {}, e || {})), (0, a.eventTrack)({
            actionCode: "fssb",
            actionName: "发送失败",
            extra: "" + (0, n.jsonStringify)(r)
          })
        }))
      }
    }, {
      key: "reset",
      value: function() {
        this.isSending || (this._user_info.recordId = void 0, this.clear())
      }
    }, {
      key: "createWorker",
      value: function() {
        var e = d(l, "wlGlobalData.worker");
        e && e.terminate;
        var t = wx.tn.hotelWorker;
        if (t && t.terminate, !this.worker) try {
          l.flightGlobalData.recordWorker = this.worker = wx.tcWorker
        } catch (e) {}
      }
    }, {
      key: "compress",
      value: function(e, t) {
        var r = this;
        return e && wx.canIUse("createWorker") ? (this.createWorker(), this.worker ? (wx.tcWorker.onMessage("fr", (function(e) {
          var t = r.workerStack.shift();
          t ? t({
            data: e.data,
            success: !0
          }) : (r.worker.terminate(), r.worker = null, l.flightGlobalData.recordWorker = null), (0, a.eventTrack)({
            actionCode: "yscg",
            actionName: "压缩成功",
            extra: "压缩:" + e.stat.dataLen + "," + e.stat.compressedDataLen + "," + e.stat.compressRatio.toFixed(2) + "," + e.stat.time + "ms"
          })
        })), wx.tcWorker.postMessage({
          key: "fr",
          api: "LZString",
          data: e
        }), void this.workerStack.push(t)) : ((0, a.eventTrack)({
          actionCode: "yssb",
          actionName: "压缩失败"
        }), t({
          data: null,
          success: !1
        }))) : ((0, a.eventTrack)({
          actionCode: "yssb",
          actionName: "压缩失败"
        }), t({
          data: null,
          success: !1
        }))
      }
    }]), c
  }();
exports.default = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  return new m(e || {})
};