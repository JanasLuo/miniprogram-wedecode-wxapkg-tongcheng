var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = require("../../../../config"),
  n = require("../../../../util/tool"),
  i = require("../../../../util/wrapConfig"),
  a = require("../util");
Component((0, i.wrapComponentConfig)({
  properties: {
    operationData: {
      type: Object,
      value: {}
    },
    isScrolling: {
      type: Boolean,
      value: !1
    },
    page: {
      type: String,
      value: ""
    }
  },
  data: {
    isShow: !0,
    config: {},
    aniClass: "scroll-init"
  },
  observers: {
    operationData: function(t) {
      t && t.icon && this.setData({
        config: t
      })
    },
    isScrolling: function(t) {
      if (t) this.setData({
        aniClass: "scroll-small"
      });
      else {
        if ("scroll-init" == this.data.aniClass) return;
        this.setData({
          aniClass: "scroll-big"
        })
      }
    },
    config: function(t) {
      t.icon && (0, a.track)({
        action: "view",
        label: "底部运营位",
        value: {
          iconname: t.activityName || ""
        }
      })
    }
  },
  lifetimes: {
    attached: function() {
      this.init()
    }
  },
  methods: {
    init: function() {
      var i = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, n) {
            return function i(a, r) {
              try {
                var o = e[a](r),
                  s = o.value
              } catch (t) {
                return void n(t)
              }
              return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
                i("next", t)
              }), (function(t) {
                i("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function a() {
        var r, o, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!i.properties.operationData.icon) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              return t.next = 5, (0, n.djRequest)({
                method: "POST",
                url: e.baseURL + "/vacation/webapp/opconfig",
                data: {
                  keys: ["tabBarOperation"]
                }
              });
            case 5:
              r = t.sent, o = (r || {}).tabBarOperation, s = void 0 === o ? [] : o, i.setData({
                config: s[0] || {}
              });
            case 8:
            case "end":
              return t.stop()
          }
        }), a, i)
      })))()
    },
    close: function() {
      this.setData({
        isShow: !1
      })
    },
    onClick: function(t) {
      var e = this.data.config;
      e.jumpUrl && ((0, a.track)({
        label: "底部运营位",
        value: {
          iconname: e.activityName || ""
        }
      }), (0, n.openUrl)(e.jumpUrl))
    }
  }
}));