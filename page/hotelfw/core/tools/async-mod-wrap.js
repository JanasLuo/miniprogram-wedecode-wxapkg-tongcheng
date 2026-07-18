function t() {
  for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
  console.log.apply(console, ["[AsyncModWrap]"].concat(t))
}

function e() {
  return require.async && wx.elong_utils.isSdkPass("2.17.3")
}
exports.__esModule = !0;
var o = wx.tcValidate,
  s = o.isArray,
  i = o.isNumber,
  n = o.isFunction,
  r = function() {
    function o() {
      this.moduleMap = {}, this.modules = [], this.moduleTasks = {}, this.asyncQueue = [], this.ready = 0
    }
    return o.prototype.addModules = function(t) {
      var e = this;
      if (s(t)) {
        var o = this.moduleMap;
        t.forEach((function(t) {
          t = function(t) {
            return t && (".js" !== (t = t.replace(u, "/")).slice(-3) && (t += ".js"), "/" !== t[0] && (t = "/" + t)), t
          }(t), o[t] || (o[t] = 1, e.modules.push(t))
        })), this._started && this.startLoad()
      }
    }, o.prototype.registerTask = function(t) {
      t && Object.assign(this.moduleTasks, t)
    }, o.prototype.hasMethod = function(t) {
      return n(this.moduleTasks[t])
    }, o.prototype.invokeMethod = function(t) {
      for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
      return n(this.moduleTasks[t]) ? this.moduleTasks[t].apply(null, e) : void 0
    }, o.prototype.invokeMethodAsync = function(t) {
      for (var e = this, o = [], s = 1; s < arguments.length; s++) o[s - 1] = arguments[s];
      if (t && this.hasMethod(t)) return this.invokeMethod.apply(this, [t].concat(o));
      t && this.asyncQueue.push({
        method: t,
        args: o
      });
      var i = function() {
        for (; e.asyncQueue.length;) {
          var t = e.asyncQueue.shift(),
            o = t.method,
            s = t.args;
          e.invokeMethod.apply(e, [o].concat(s))
        }
      };
      this.ready && i(), clearTimeout(this.__timer), this.__timer = setTimeout(i, 1e4)
    }, o.prototype.getModuleExports = function(t) {
      return wx.tcfw.getModExports(t)
    }, o.prototype.loadModule = function(o, s) {
      var i = this;
      return e() ? Promise.resolve(this.getModuleExports(o) || wx.tcfw.requireAsync({
        path: o
      })).catch((function(e) {
        return +s ? (t("加载模块失败，重试", s), i.loadModule(o, +s - 1)) : Promise.reject(e)
      })) : Promise.reject(new Error("not support async require"))
    }, o.prototype.startLoad = function(o) {
      var s = this;
      if (!this._loading && this.modules.length) {
        if (!e()) return void t("不支持异步加载模块");
        this._started = 1, this._delay = 0, i(o) && (this._delay = Math.max(+o || 0, 0)), this.loadCount = 0, clearTimeout(this._timer), this.modules.length && (this._loading = 1, this.ready = 0, t("模块开始加载，总数量", this.modules.length), setTimeout((function() {
          return s.__loadAllModule()
        })))
      }
    }, o.prototype.__loadAllModule = function() {
      var o = this;
      if (this.loadCount >= 3) return this._loading = 0, this.ready = 1, t("模块加载失败", this.modules.length, "个未加载"), void this.invokeMethodAsync();
      var s = this.modules;
      (function(t, o, s, i) {
        if (e()) {
          var n = 0,
            r = [];
          t = t.slice(0);
          var u = function() {
              if (n >= t.length) i && i(r);
              else {
                for (var e = [], s = function(o) {
                    var s = t[n++];
                    if (s) {
                      var i = wx.tcfw.requireAsync({
                        path: s
                      }).then((function() {
                        r.push(s)
                      })).catch((function(t) {
                        console.error("[AsyncModWrap] 加载模块失败，请检查路径", t)
                      }));
                      e.push(i)
                    }
                  }, u = 0; o > u; u++) s();
                e.length ? Promise.all(e).then(a).catch(a) : a()
              }
            },
            a = function() {
              s ? setTimeout(u, s) : u()
            };
          u()
        }
      })(s, 5, this._delay, (function(e) {
        e.forEach((function(t) {
          s.splice(s.indexOf(t), 1)
        })), t("模块开始加载完成数量", e.length, "剩余数量", s.length), s.length ? o._timer = setTimeout((function() {
          t("重试"), o.__loadAllModule()
        }), 500) : (t("模块加载完成"), o.ready = 1, o._loading = 0, o.invokeMethodAsync())
      })), this.loadCount += 1
    }, o
  }();
exports.AsyncModWrap = r;
var u = /\/+/g;