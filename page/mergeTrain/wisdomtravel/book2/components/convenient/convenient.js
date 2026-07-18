var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
require("../../../common/js/trackEvent"), require("../../../../../mergeTraincommon/script/user.js"), require("../../../../../traincommon/script/sign.js"), require("../../../../../../util/regenerator-runtime.js");
Component({
  properties: {
    visible: {
      type: Boolean,
      observer: function(t) {
        t ? this.showConvenient() : this.data.isShow && this.hideConvenient()
      }
    },
    isNightOrder: Boolean,
    loginShelf: Object
  },
  data: {
    isShow: !1
  },
  methods: {
    showConvenient: function() {
      var t = this,
        e = this.selectComponent("#convenientpop");
      this.setData({
        isShow: !0
      }), e && e.setConfig({
        zIndex: 100,
        exeCloseFn: !0,
        closeFn: function() {
          var e = (t.data || {}).loginShelf;
          return t.triggerEvent("track", {
            shelf: e || {},
            action: "cancel"
          }), t.setData({
            visible: !1
          }), !0
        }
      }).show();
      var n = (this.data || {}).loginShelf,
        i = n && n.products && n.products.length > 0;
      this.triggerEvent("pushCommonEvent", {
        action: "hxwx-new-txy-submit-tdxz-tk-show",
        value: i ? n.products[0] : ""
      }), i && this.triggerEvent("track", {
        shelf: n,
        action: "show"
      })
    },
    hideConvenient: function() {
      var t = this;
      this.setData({
        isShow: !1
      });
      var e = this.selectComponent("#convenientpop");
      e && e.hide((function() {
        t.setData({
          visible: !1
        })
      }))
    },
    handleToLogin: function() {
      var e = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, n) {
            return function i(o, r) {
              try {
                var s = e[o](r),
                  a = s.value
              } catch (t) {
                return void n(t)
              }
              return s.done ? void t(a) : Promise.resolve(a).then((function(t) {
                i("next", t)
              }), (function(t) {
                i("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function n() {
        var i, o, r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              i = e.data || {}, o = i.loginShelf, r = o && o.products && o.products.length > 0, e.triggerEvent("pushCommonEvent", {
                action: "hxwx-new-txy-submit-tdxz-tk-12306dl-click",
                value: r ? o.products[0] : ""
              }), r && e.triggerEvent("track", {
                shelf: o,
                action: "cancel"
              }), e.triggerEvent("toLogin");
            case 5:
            case "end":
              return t.stop()
          }
        }), n, e)
      })))()
    },
    handleToBook: function() {
      var t = this.data.loginShelf,
        e = t && t.products && t.products.length > 0;
      this.triggerEvent("pushCommonEvent", {
        action: "hxwx-new-txy-submit-tdxz-tk-bjgp-click",
        value: e ? t.products[0] : ""
      }), e && this.triggerEvent("track", {
        shelf: t,
        action: "click"
      }), this.triggerEvent("toBook", t)
    }
  }
});