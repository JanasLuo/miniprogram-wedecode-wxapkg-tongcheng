var t = function() {
    function t(t, e) {
      for (var n = 0; n < e.length; n++) {
        var o = e[n];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(t, o.key, o)
      }
    }
    return function(e, n, o) {
      return n && t(e.prototype, n), o && t(e, o), e
    }
  }(),
  e = require("./util.js"),
  n = require("userInfo.js"),
  o = null,
  a = function() {
    function a() {
      return function(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
      }(this, a), o || (this.defineProperties(), this.sys = wx.tcUtil.getSystemInfoSync(), o = this), o
    }
    return t(a, [{
      key: "defineProperties",
      value: function() {
        this.sys = null, this.abCache = {}, this.reoprtCache = {}, this.tcUnionid = null, this.hasRestoreABStorage = !1, this.shunt_allRepeatCount = 0, this.shunt_toReport = [], this.shunt_toReportTimer = null, this.allTest = !1, this.Event = new wx.tcUtil.Event
      }
    }]), t(a, [{
      key: "nextDo",
      value: function(t) {
        "function" == typeof t && setTimeout((function() {
          t()
        }), 0)
      }
    }, {
      key: "ensureUnionId",
      value: function() {
        var t = this;
        return new Promise((function(e, o) {
          try {
            t.tcUnionid = t.tcUnionid || wx.tcUtil.getUser().unionId || ""
          } catch (t) {}
          t.tcUnionid ? e() : n.getUnionid((function(n) {
            t.tcUnionid = n, e()
          }), (function() {
            t.tcUnionid = null, o()
          }), !1)
        }))
      }
    }, {
      key: "restoreABStorage",
      value: function() {
        if (this.hasRestoreABStorage);
        else {
          try {
            this.abCache = {}, this.reoprtCache = {}
          } catch (t) {
            this.abCache = this.abCache || {}
          }
          this.hasRestoreABStorage = !0
        }
      }
    }, {
      key: "clearABCache",
      value: function() {
        this.abCache = {}, this.reoprtCache = {}, this.hasRestoreABStorage = !1
      }
    }, {
      key: "persistABStorage",
      value: function() {}
    }, {
      key: "checkAndConvertKeys",
      value: function(t) {
        var e = t instanceof Array ? t : [t];
        return e.forEach((function(t) {
          if ("string" != typeof t) throw "参数错误，参数需是实验号数组(Array<string>)，或单个实验号(string)"
        })), e
      }
    }, {
      key: "getUerLocationCache",
      value: function() {
        var t = "";
        try {
          var e = wx.tcUtil.getLocInfo(),
            n = wx.tcUtil.get(e, "locationInfo.detail.address_component", {});
          t = (n.nation || "") + "|" + (n.province || "") + "|" + (n.city || "")
        } catch (e) {
          t = ""
        }
        return t && (t = "&area=" + t), t
      }
    }, {
      key: "shunt_all",
      value: function(t, n) {
        var o = this;
        this.restoreABStorage(), this.ensureUnionId().then((function() {
          var a = {
            priority: 1,
            url: "https://wx.17u.cn/abtesting/wxsvc/shunt/all?unionId=" + o.tcUnionid + "&platform=" + (/iOS/gi.test(o.sys.system) ? "IOS" : "Android") + o.getUerLocationCache(),
            timeout: t || 4e3,
            canDomainDemotion: !0,
            success: function(t) {
              t && t.data && ("string" == typeof t.data ? t.data = {} : o.abAllSucc = !0, o.abCache = t.data || {}, o.shunt_allRepeatCount = 0)
            },
            fail: function(t) {
              console.log("超时", t);
              var e = (t || {}).errMsg || "";
              if ((e.indexOf("request:fail abort") > -1 || e.indexOf("request:fail timeout") > -1 || e.indexOf("request:fail fail:time out") > -1) && o.shunt_allRepeatCount < 5) {
                var n = !1;
                try {
                  n = getApp().globalData.isWeakNetwork && !getApp().globalData.canUseCellularNet
                } catch (t) {}
                if (n) {
                  var a = o;
                  getApp().appGlobalEvent.once("exitWeakNetwork", (function() {
                    a.shunt_allRepeatCount++, a.shunt_all(6e3)
                  }))
                } else o.shunt_allRepeatCount++, o.shunt_all(6e3, !1)
              }
            },
            complete: function() {
              o.allTest = !0, o.Event.trigger()
            }
          };
          n && (a.disableGateway = !1), e.requestData(a)
        })).catch((function(t) {
          console.log("未获取到unionid"), o.Event.trigger()
        }))
      }
    }, {
      key: "shunt_exp",
      value: function(t) {
        var n = this;
        this.restoreABStorage();
        var o = this.checkAndConvertKeys(t),
          a = this;
        return new Promise((function(t) {
          n.allTest && n.Event.trigger(), n.Event.listen((function() {
            a.ensureUnionId().then((function() {
              var i = {},
                r = [],
                s = !0,
                u = !1,
                c = void 0;
              try {
                for (var l, h = o[Symbol.iterator](); !(s = (l = h.next()).done); s = !0) {
                  var f = l.value;
                  i[f] = a.abCache[f] || "Z", a.abCache[f] || a.abAllSucc || r.push(f)
                }
              } catch (t) {
                u = !0, c = t
              } finally {
                try {
                  !s && h.return && h.return()
                } finally {
                  if (u) throw c
                }
              }
              if (r.length) {
                var p = "https://wx.17u.cn/abtesting/wxsvc/shunt/exp?unionId=" + a.tcUnionid + "&expNos=" + encodeURIComponent(r.join(",")) + "&wxVersion=" + a.sys.version + "&platform=" + (/iOS/gi.test(a.sys.system) ? "IOS" : "Android") + a.getUerLocationCache();
                e.requestData({
                  priority: 1,
                  url: p,
                  timeout: 3e3,
                  enableQuicTest: !0,
                  canDomainDemotion: !0,
                  success: function(e) {
                    (e = e || {}).data = e.data || {}, "string" == typeof e.data && (e.data = {});
                    var n = !0,
                      o = !1,
                      s = void 0;
                    try {
                      for (var u, c = r[Symbol.iterator](); !(n = (u = c.next()).done); n = !0) {
                        var l = u.value;
                        a.abCache[l] = e.data[l] || "Z", i[l] = a.abCache[l]
                      }
                    } catch (t) {
                      o = !0, s = t
                    } finally {
                      try {
                        !n && c.return && c.return()
                      } finally {
                        if (o) throw s
                      }
                    }
                    a.shunt_report(i), a.persistABStorage(), t(i)
                  },
                  fail: function(e) {
                    t(i)
                  }
                })
              } else a.shunt_report(i), n.nextDo((function() {
                t(i)
              }))
            })).catch((function() {
              var e = {},
                a = !0,
                i = !1,
                r = void 0;
              try {
                for (var s, u = o[Symbol.iterator](); !(a = (s = u.next()).done); a = !0) {
                  var c = s.value;
                  e[c] = n.abCache[c] || "Z"
                }
              } catch (t) {
                i = !0, r = t
              } finally {
                try {
                  !a && u.return && u.return()
                } finally {
                  if (i) throw r
                }
              }
              t(e)
            }))
          }))
        }))
      }
    }, {
      key: "shunt_exp_fromCache",
      value: function(t, e) {
        var n = this.shunt_exp_fromCacheSync(t);
        this.nextDo((function() {
          "function" == typeof e && e(n)
        }))
      }
    }, {
      key: "shunt_exp_fromNet",
      value: function(t, n) {
        var o = this,
          a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        !0 === a && (a = 1), a = a || 0, a--;
        var i = "https://wx.17u.cn/abtesting/wxsvc/shunt/exp?unionId=" + this.tcUnionid + "&expNos=" + encodeURIComponent(t.join(",")) + "&wxVersion=" + this.sys.version + "&platform=" + (/iOS/gi.test(this.sys.system) ? "IOS" : "Android") + this.getUerLocationCache();
        e.requestData({
          priority: 1,
          url: i,
          timeout: 3e3,
          enableQuicTest: !0,
          canDomainDemotion: !0,
          success: function(e) {
            e.data = (e || {}).data || {}, "string" == typeof e.data && (e.data = {});
            var a = !0,
              i = !1,
              r = void 0;
            try {
              for (var s, u = t[Symbol.iterator](); !(a = (s = u.next()).done); a = !0) {
                var c = s.value;
                e.data[c] = e.data[c] || "Z", o.abCache[c] = e.data[c]
              }
            } catch (t) {
              i = !0, r = t
            } finally {
              try {
                !a && u.return && u.return()
              } finally {
                if (i) throw r
              }
            }
            o.persistABStorage(), o.shunt_report(e.data), n(e.data)
          },
          fail: function(e) {
            if (console.log(a), a >= 0) o.shunt_exp_fromNet(t, n, a);
            else {
              var i = {},
                r = !0,
                s = !1,
                u = void 0;
              try {
                for (var c, l = t[Symbol.iterator](); !(r = (c = l.next()).done); r = !0) {
                  i[c.value] = "Z"
                }
              } catch (t) {
                s = !0, u = t
              } finally {
                try {
                  !r && l.return && l.return()
                } finally {
                  if (s) throw u
                }
              }
              o.shunt_report(i), n(i)
            }
          }
        })
      }
    }, {
      key: "shunt_exp_fromCacheSync",
      value: function(t) {
        var e = this;
        this.restoreABStorage();
        var n = this.checkAndConvertKeys(t),
          o = {},
          a = !0,
          i = !1,
          r = void 0;
        try {
          for (var s, u = n[Symbol.iterator](); !(a = (s = u.next()).done); a = !0) {
            var c = s.value;
            this.abCache[c] && "HIT", o[c] = this.abCache[c] || "Z"
          }
        } catch (t) {
          i = !0, r = t
        } finally {
          try {
            !a && u.return && u.return()
          } finally {
            if (i) throw r
          }
        }
        return this.nextDo((function() {
          e.shunt_report(o)
        })), o
      }
    }, {
      key: "shunt_report",
      value: function(t) {
        var n = this;
        for (var o in t) this.reoprtCache[o] || this.shunt_toReport.push({
          unionId: this.tcUnionid,
          expNo: o,
          version: t[o]
        });
        clearTimeout(this.shunt_toReportTimer), this.shunt_toReportTimer = setTimeout((function() {
          if (n.shunt_toReport.length) {
            var t = n.shunt_toReport.splice(0, n.shunt_toReport.length);
            e.requestData({
              priority: 3,
              url: "https://wx.17u.cn/abtesting/wxsvc/shunt/results",
              data: t,
              enableQuicTest: !0,
              canDomainDemotion: !0,
              timeout: 6e3,
              header: {
                "Content-Type": "application/json"
              },
              method: "POST",
              success: function() {
                t.forEach((function(t) {
                  n.reoprtCache[t.expNo] = !0
                })), console.info("%cab分流成功：" + JSON.stringify(t), "color:#10C06B")
              },
              fail: function() {
                e.requestData({
                  priority: 3,
                  url: "https://wx.17u.cn/abtesting/wxsvc/shunt/results",
                  data: t,
                  timeout: 6e3,
                  enableQuicTest: !0,
                  canDomainDemotion: !0,
                  header: {
                    "Content-Type": "application/json"
                  },
                  method: "POST",
                  success: function() {
                    t.forEach((function(t) {
                      n.reoprtCache[t.expNo] = !0
                    }))
                  },
                  fail: function(t) {}
                })
              }
            })
          }
        }), 1e3)
      }
    }]), a
  }();
module.exports.abtesting = o, module.exports.AB = a;