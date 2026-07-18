var _typeof2 = require("../../@babel/runtime/helpers/typeof");
(function() {
  var t = {
      294: function _() {},
      435: function _(t, e, i) {


        Object.defineProperty(e, "__esModule", {
          value: !0
        }), e.BaseBehaviorBuilder = void 0;
        var n = i(156),
          r = i(780),
          o = i(377),
          s = i(604),
          a = function a(t) {
            var e = t;
            return e[s.METHOD_TAG] = !0, e;
          },
          p = function() {
            function t(t) {
              this.initDone = !1, this.traitGroup = new o.TraitGroup();
              var e = function e(t) {
                for (var e = {}, i = Object.keys(t), n = 0; n < i.length; n += 1) {
                  var r = i[n];
                  e[r] = t[r].clone();
                }
                return e;
              };
              this.lifetimes = e(t.lifetimes), this.pageLifetimes = e(t.pageLifetimes), this.observers = e(t.observers);
            }
            return t.prototype.setInitDone = function() {
              this.initDone = !0;
            }, t.prototype.generateBuilderContext = function(t) {
              var e = this;
              return {
                self: t,
                data: t.data,
                setData: function setData(i, n) {
                  if (!e.initDone) throw new Error("Cannot set-data before initialization done");
                  t.setData(i, n);
                },
                implement: function implement(t, i) {
                  if (e.initDone) throw new Error("Cannot execute init-time functions after initialization");
                  e.traitGroup.implement(t, i);
                },
                observer: function observer(t, i) {
                  if (e.initDone) throw new Error("Cannot execute init-time functions after initialization");
                  var n = "string" == typeof t ? t : t.join(", "),
                    r = e.observers[n];
                  if (!r) throw new Error("The `observer` call should has a corresponding `.observer` call in chaining");
                  r.add(i);
                },
                lifetime: function lifetime(t, i) {
                  if (e.initDone) throw new Error("Cannot execute init-time functions after initialization");
                  e.lifetimes[t] || (e.lifetimes[t] = new r.FuncArr()), e.lifetimes[t].add(i);
                },
                pageLifetime: function pageLifetime(t, i) {
                  if (e.initDone) throw new Error("Cannot execute init-time functions after initialization");
                  e.pageLifetimes[t] || (e.pageLifetimes[t] = new r.FuncArr()), e.pageLifetimes[t].add(i);
                },
                method: a,
                listener: a
              };
            }, t.prototype.handleBuilderContextExport = function(t, e) {
              if ("object" == _typeof2(e) && null !== e)
                for (var i = Object.keys(e), n = 0; n < i.length; n += 1) {
                  var r = i[n],
                    o = e[r];
                  "function" == typeof(a = o) && a[s.METHOD_TAG] && (t[r] = o);
                }
              var a;
            }, t.prototype.callLifetime = function(t, e) {
              for (var i = [], n = 2; n < arguments.length; n++) i[n - 2] = arguments[n];
              var r = this.lifetimes[e];
              r && r.call(t, i);
            }, t.prototype.callPageLifetime = function(t, e) {
              for (var i = [], n = 2; n < arguments.length; n++) i[n - 2] = arguments[n];
              var r = this.pageLifetimes[e];
              r && r.call(t, i);
            }, t;
          }(),
          l = function() {
            function t() {
              this._$instanceMap = new WeakMap(), this._$initData = {
                lifetimes: {},
                pageLifetimes: {},
                observers: {},
                initFuncs: new r.FuncArr()
              }, this._$definition = {
                data: {},
                properties: {},
                methods: {},
                behaviors: [],
                lifetimes: {},
                pageLifetimes: {},
                observers: [],
                relations: {},
                externalClasses: [],
                export: void 0,
                options: void 0
              };
              var t = this.getChainingPolyfillMetadata.bind(this),
                e = this.generateChainingPolyfillBehavior();
              this._$definition.behaviors.push(e), this._$definition.lifetimes = {
                created: function created() {
                  t(this).callLifetime(this, "created");
                },
                attached: function attached() {
                  t(this).callLifetime(this, "attached");
                },
                moved: function moved() {
                  t(this).callLifetime(this, "moved");
                },
                detached: function detached() {
                  t(this).callLifetime(this, "detached");
                },
                ready: function ready() {
                  t(this).callLifetime(this, "ready");
                }
              }, this._$definition.pageLifetimes = {
                show: function show() {
                  t(this).callPageLifetime(this, "show");
                },
                hide: function hide() {
                  t(this).callPageLifetime(this, "hide");
                },
                resize: function resize(e) {
                  t(this).callPageLifetime(this, "resize", e);
                }
              }, this.observer("**", function() {});
            }
            return t.prototype.getChainingPolyfillMetadata = function(t) {
              return this._$instanceMap.get(t);
            }, t.prototype.generateChainingPolyfillBehavior = function() {
              var t = this._$instanceMap,
                e = this._$initData,
                i = this.getChainingPolyfillMetadata.bind(this);
              return Behavior({
                lifetimes: {
                  created: function created() {
                    var i = new p(e);
                    t.set(this, i);
                    var n = i.generateBuilderContext(this);
                    e.initFuncs.call(this, [n, i]), i.setInitDone();
                  }
                },
                methods: {
                  traitBehavior: function traitBehavior(t) {
                    return i(this).traitGroup.get(t);
                  }
                }
              });
            }, t.prototype.externalClasses = function(t) {
              var e = this._$definition;
              return e.externalClasses ? e.externalClasses = e.externalClasses.concat(t) : e.externalClasses = t, this;
            }, t.prototype.export = function(t) {
              return !this._$definition.export && (0, n.isMiniProgramEnvironment)() && this._$definition.behaviors.unshift("wx://component-export"), this._$definition.export = t, this;
            }, t.prototype.staticData = function(t) {
              return Object.assign(this._$definition.data, t), this;
            }, t.prototype.property = function(t, e) {
              return this._$definition.properties[t] = e, this;
            }, t.prototype.methods = function(t) {
              return Object.assign(this._$definition.methods, t), this;
            }, t.prototype.observer = function(t, e) {
              var i = this.getChainingPolyfillMetadata.bind(this),
                n = "string" == typeof t ? t : t.join(", "),
                o = this._$initData.observers;
              return o[n] || (o[n] = new r.FuncArr(), this._$definition.observers.push({
                fields: n,
                observer: function observer() {
                  for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
                  i(this).observers[n].call(this, t);
                }
              })), o[n].add(e), this;
            }, t.prototype.lifetime = function(t, e) {
              var i = this._$initData.lifetimes;
              return i[t] || (i[t] = new r.FuncArr()), i[t].add(e), this;
            }, t.prototype.pageLifetime = function(t, e) {
              var i = this._$initData.pageLifetimes;
              return i[t] || (i[t] = new r.FuncArr()), i[t].add(e), this;
            }, t.prototype.relation = function(t, e) {
              return this._$definition.relations[t] = e, this;
            }, t.prototype.init = function(t) {
              return this._$initData.initFuncs.add(function(e, i) {
                var n = e.self,
                  r = t.call(n, e);
                i.handleBuilderContextExport(n, r);
              }), this;
            }, t.prototype.definition = function(t) {
              var e,
                i,
                n = t.behaviors,
                r = t.properties,
                o = t.data,
                s = t.observers,
                a = t.methods,
                p = t.created,
                l = t.attached,
                u = t.ready,
                f = t.moved,
                h = t.detached,
                c = t.lifetimes,
                d = t.pageLifetimes,
                v = t.relations,
                y = t.externalClasses,
                m = t.export;
              if (n && (e = this._$definition.behaviors).push.apply(e, n), r && Object.assign(this._$definition.properties, r), Object.assign(this._$definition.data, o), void 0 !== s)
                if (Array.isArray(s))(i = this._$definition.observers).push.apply(i, s);
                else
                  for (var _ = Object.keys(s), g = 0; g < _.length; g += 1) {
                    var b = _[g],
                      $ = s[b];
                    this._$definition.observers.push({
                      fields: b,
                      observer: $
                    });
                  }
              if (a && this.methods(a), p && void 0 === (null == c ? void 0 : c.created) && this.lifetime("created", p), l && void 0 === (null == c ? void 0 : c.attached) && this.lifetime("attached", l), u && void 0 === (null == c ? void 0 : c.ready) && this.lifetime("ready", u), f && void 0 === (null == c ? void 0 : c.moved) && this.lifetime("moved", f), h && void 0 === (null == c ? void 0 : c.detached) && this.lifetime("detached", h), c)
                for (_ = Object.keys(c), g = 0; g < _.length; g += 1) {
                  var x = _[g],
                    w = c[x];
                  this.lifetime(x, w);
                }
              if (d)
                for (_ = Object.keys(d), g = 0; g < _.length; g += 1) {
                  var B = _[g];
                  w = d[B], this.pageLifetime(B, w);
                }
              return v && Object.assign(this._$definition.relations, v), y && this.externalClasses(y), m && this.export(m), this;
            }, t;
          }();
        e.BaseBehaviorBuilder = l;
      },
      216: function _(t, e, i) {


        var _n,
          r = this && this.__extends || (_n = function n(t, e) {
            return _n = Object.setPrototypeOf || {
              __proto__: []
            }
            instanceof Array && function(t, e) {
              t.__proto__ = e;
            } || function(t, e) {
              for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
            }, _n(t, e);
          }, function(t, e) {
            if ("function" != typeof e && null !== e) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");

            function i() {
              this.constructor = t;
            }
            _n(t, e), t.prototype = null === e ? Object.create(e) : (i.prototype = e.prototype, new i());
          });
        Object.defineProperty(e, "__esModule", {
          value: !0
        }), e.BehaviorBuilder = e.BehaviorWithPolyfill = void 0;
        var o = i(377),
          s = i(435);
        e.BehaviorWithPolyfill = function(t) {
          return void 0 === t ? new a() : Behavior(t);
        }, e.BehaviorWithPolyfill.trait = function(t) {
          return new o.TraitBehavior(t);
        };
        var a = function(t) {
          function e() {
            return null !== t && t.apply(this, arguments) || this;
          }
          return r(e, t), e.prototype.behavior = function(t) {
            return this._$definition.behaviors.push(t), this;
          }, e.prototype.export = function(e) {
            return t.prototype.export.call(this, e);
          }, e.prototype.staticData = function(e) {
            return t.prototype.staticData.call(this, e);
          }, e.prototype.property = function(e, i) {
            return t.prototype.property.call(this, e, i);
          }, e.prototype.methods = function(e) {
            return t.prototype.methods.call(this, e);
          }, e.prototype.init = function(e) {
            return t.prototype.init.call(this, e);
          }, e.prototype.definition = function(e) {
            return t.prototype.definition.call(this, e), this;
          }, e.prototype.register = function() {
            return Behavior(this._$definition);
          }, e.prototype.extraThisFieldsType = function() {
            return this;
          }, e;
        }(s.BaseBehaviorBuilder);
        e.BehaviorBuilder = a;
      },
      91: function _(t, e, i) {


        var _n2,
          r = this && this.__extends || (_n2 = function n(t, e) {
            return _n2 = Object.setPrototypeOf || {
              __proto__: []
            }
            instanceof Array && function(t, e) {
              t.__proto__ = e;
            } || function(t, e) {
              for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
            }, _n2(t, e);
          }, function(t, e) {
            if ("function" != typeof e && null !== e) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");

            function i() {
              this.constructor = t;
            }
            _n2(t, e), t.prototype = null === e ? Object.create(e) : (i.prototype = e.prototype, new i());
          });
        Object.defineProperty(e, "__esModule", {
          value: !0
        }), e.ComponentBuilder = e.ComponentWithPolyfill = void 0;
        var o = i(435);
        e.ComponentWithPolyfill = function(t) {
          return void 0 === t ? new s() : Component(t);
        };
        var s = function(t) {
          function e() {
            return null !== t && t.apply(this, arguments) || this;
          }
          return r(e, t), e.prototype.options = function(t) {
            return this._$definition.options = t, this;
          }, e.prototype.behavior = function(t) {
            return this._$definition.behaviors.push(t), this;
          }, e.prototype.export = function(e) {
            return t.prototype.export.call(this, e);
          }, e.prototype.staticData = function(e) {
            return t.prototype.staticData.call(this, e);
          }, e.prototype.property = function(e, i) {
            return t.prototype.property.call(this, e, i);
          }, e.prototype.methods = function(e) {
            return t.prototype.methods.call(this, e);
          }, e.prototype.init = function(e) {
            return t.prototype.init.call(this, e);
          }, e.prototype.definition = function(e) {
            return t.prototype.definition.call(this, e), e.options && this.options(e.options), this;
          }, e.prototype.register = function() {
            return Component(this._$definition);
          }, e.prototype.extraThisFieldsType = function() {
            return this;
          }, e;
        }(o.BaseBehaviorBuilder);
        e.ComponentBuilder = s;
      },
      780: function _(t, e) {


        Object.defineProperty(e, "__esModule", {
          value: !0
        }), e.FuncArr = void 0, e.safeCallback = n;
        var i = function() {
          function t() {
            this.empty = !0, this._$arr = null;
          }
          return t.prototype.add = function(t) {
            this._$arr ? this._$arr = this._$arr.concat(t) : this._$arr = [t], this.empty = !1;
          }, t.prototype.clone = function() {
            var e = new t();
            return e.empty = this.empty, e._$arr = this._$arr, e;
          }, t.prototype.call = function(t, e) {
            var i = this._$arr,
              r = !0;
            if (i)
              for (var o = 0; o < i.length; o += 1) !1 === n(i[o], t, e) && (r = !1);
            return r;
          }, t;
        }();

        function n(t, e, i) {
          try {
            return t.apply(e, i);
          } catch (t) {
            return void console.error(t);
          }
        }
        e.FuncArr = i;
      },
      156: function _(t, e, i) {


        Object.defineProperty(e, "__esModule", {
          value: !0
        }), e.isMiniProgramEnvironment = e.Behavior = e.Component = void 0, i(294);
        var n = i(91);
        Object.defineProperty(e, "Component", {
          enumerable: !0,
          get: function get() {
            return n.ComponentWithPolyfill;
          }
        });
        var r = i(216);
        Object.defineProperty(e, "Behavior", {
          enumerable: !0,
          get: function get() {
            return r.BehaviorWithPolyfill;
          }
        }), e.isMiniProgramEnvironment = function() {
          return "undefined" != typeof wx && void 0 !== wx.getSystemSetting;
        };
      },
      377: function _(t, e) {


        Object.defineProperty(e, "__esModule", {
          value: !0
        }), e.TraitGroup = e.TraitBehavior = void 0;
        var i = function() {
          function t(t) {
            this._$trans = t;
          }
          return t.prototype._$implement = function(t) {
            var e;
            return (null === (e = this._$trans) || void 0 === e ? void 0 : e.call(this, t)) || t;
          }, t;
        }();
        e.TraitBehavior = i;
        var n = function() {
          function t() {
            this._$traits = new WeakMap();
          }
          return t.prototype.implement = function(t, e) {
            var i = t._$implement(e);
            this._$traits.set(t, i);
          }, t.prototype.get = function(t) {
            return this._$traits.get(t);
          }, t;
        }();
        e.TraitGroup = n;
      },
      604: function _(t, e) {


        Object.defineProperty(e, "__esModule", {
          value: !0
        }), e.METHOD_TAG = void 0, e.METHOD_TAG = Symbol("method");
      }
    },
    e = {},
    i = function i(n) {
      var r = e[n];
      if (void 0 !== r) return r.exports;
      var o = e[n] = {
        exports: {}
      };
      return t[n].call(o.exports, o, o.exports, i), o.exports;
    }(156);
  module.exports = i;
})();
//# sourceMappingURL=index.js.map