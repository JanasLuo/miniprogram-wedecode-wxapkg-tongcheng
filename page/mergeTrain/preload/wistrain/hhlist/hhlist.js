var e = require("../../../../../@babel/runtime/helpers/typeof");
var t = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, n, r) {
      return n && e(t.prototype, n), r && e(t, r), t
    }
  }(),
  n = require("../../../../mergeTraincommon/new/script/base"),
  r = require("../../../../mergeTraincommon/new/script/tPage.js"),
  o = function(r) {
    function o(t) {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, o);
      var n = function(t, n) {
        if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !n || "object" != e(n) && "function" != typeof n ? t : n
      }(this, (o.__proto__ || Object.getPrototypeOf(o)).call(this, t));
      return n.data = {
        urlOptions: {}
      }, n
    }
    return function(t, n) {
      if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function, not " + e(n));
      t.prototype = Object.create(n && n.prototype, {
        constructor: {
          value: t,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(t, n) : t.__proto__ = n)
    }(o, n.BasePage), t(o, [{
      key: "onLoad",
      value: function(e) {
        this.setData({
          urlOptions: e
        })
      }
    }, {
      key: "onPageScroll",
      value: function(e) {
        var t = this.selectComponent("#hhList");
        t && t.onPageScroll(e)
      }
    }]), o
  }();
(0, r.tPage)(new o);