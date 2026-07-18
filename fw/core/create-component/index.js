Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createComponent = function(s) {
  var l = "page" === s.type,
    c = {},
    u = (0, n.getAllKeys)(s, r.RESERVED_ALL_PROPS),
    p = [];
  u.forEach((function(e) {
    "function" == typeof s[e] ? c[e] = s[e] : p.push(e)
  }));
  var h = [].concat(s.$behaviors || [], s.behaviors || []),
    f = Object.assign({}, s.$data || {}, s.data || {}),
    d = Object.assign({}, s.$properties || {}, s.properties || {}),
    b = l ? i(s, r.RESERVED_PAGE_LIFETIMES) : {},
    v = i(s, r.RESERVED_LIFETIMES);
  l && function(e, t) {
    var o = (0, n.getPrototypeOf)(e);
    ["onResize", "onRouteDone", "onTabItemTap", "onPageScroll", "onReachBottom", "onSaveExitState", "onShareTimeline", "onAddToFavorites", "onPullDownRefresh", "onShareAppMessage"].forEach((function(r) {
      (0, n.hasOwn)(o, r) || (0, n.hasOwn)(e, r) || delete t[r]
    }))
  }(s, b);
  var E = Behavior({
      lifetimes: {
        created: function() {
          var e = this;
          p.forEach((function(t) {
            var r = s[t];
            r && "object" == o(r) && (0, n.needCopy)(t, r) && (r = (0, a.deepCopy)(r)), e[t] = r
          }));
          var t = (0, n.getPrototypeOf)(s) || Object.create(null);
          this.__class__ = t.constructor, this.__pageId__ = (0, n.getPageId)(this), (0, n.fixWxExparserNodeId)(this), (0, n.bindAllCtx)(this)
        }
      }
    }),
    m = s.observers,
    y = s.relations,
    g = s.externalClasses,
    _ = s.options,
    S = s.pageLifetimes,
    P = (0, n.getValuesByProtoKey)(s, "worklet") || {},
    R = t(t(t({}, c), b), P);
  Component({
    data: f,
    options: _,
    methods: R,
    behaviors: [E].concat(e(h)),
    lifetimes: v,
    observers: m,
    relations: y,
    properties: d,
    pageLifetimes: S,
    externalClasses: g
  })
}, require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/toConsumableArray"),
  t = require("../../../@babel/runtime/helpers/objectSpread2"),
  o = require("../../../@babel/runtime/helpers/typeof"),
  r = require("../constant"),
  n = require("./utils"),
  a = require("../create-tools/utils/deepCopy");

function i(e, t) {
  var o = {},
    r = ["detached", "onHide", "onUnload"];
  return t.forEach((function(t) {
    if ("function" == typeof e[t]) {
      var a = function() {
        return (0, n.callMethodAlongPrototypeChain)(this, e, t, arguments)
      };
      r.includes(t) ? o[t] = function() {
        var e = this;
        setTimeout((function() {
          return a.call(e)
        }))
      } : o[t] = a
    }
  })), o
}