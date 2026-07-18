function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, n) {
      return function r(i, o) {
        try {
          var a = e[i](o),
            u = a.value
        } catch (t) {
          return void n(t)
        }
        return a.done ? void t(u) : Promise.resolve(u).then((function(t) {
          r("next", t)
        }), (function(t) {
          r("throw", t)
        }))
      }("next")
    }))
  }
}
var n = t(require("../../../../../util/regenerator-runtime.js")),
  r = require("../../../fcommon/scripts/commonscript"),
  i = require("../../../sky/common/utils/jump");
(0, t(require("../../../../flightcommon/util/iComponent")).default)({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    zIndex: {
      type: Number,
      value: 20500
    },
    name: {
      type: String,
      value: ""
    },
    dragClose: {
      type: Boolean,
      value: !0
    },
    intoViewId: {
      type: String,
      value: ""
    },
    titleList: {
      type: Array,
      value: []
    },
    confirmButtonText: String
  },
  data: {
    tabList: []
  },
  attached: function() {
    var t = this,
      e = this.data.titleList;
    this.setData({
      tabList: e
    }, (function() {
      wx.nextTick((function() {
        t.getNoticeHideProperty(e)
      }))
    }))
  },
  methods: {
    getNoticeHideProperty: function(t) {
      var r = this;
      return e(n.default.mark((function e() {
        var i, o, a, u, c;
        return n.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              for (i = 0; i < t.length; i++)
                if ("ns_question" != (o = t[i]).id)
                  for (a = o.nts || [], u = 0; u < a.length; u++)(c = a[u]).pickUpState = c.c && c.c.length >= 152 ? "1" : "";
              r.setData({
                tabList: t
              });
            case 2:
            case "end":
              return e.stop()
          }
        }), e, r)
      })))()
    },
    calcHeight: function(t) {
      var r = this;
      return e(n.default.mark((function e() {
        return n.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.abrupt("return", new Promise((function(e) {
                var n = wx.createSelectorQuery().in(r);
                n.select(t).boundingClientRect(), n.exec((function(t) {
                  e(t[0] ? t[0].height : 0)
                }))
              })));
            case 1:
            case "end":
              return e.stop()
          }
        }), e, r)
      })))()
    },
    closeQuoteCeil: function() {
      this.triggerEvent("close-ceil", {
        type: "groupNotice"
      })
    },
    layerTabChange: function() {
      this.triggerEvent("tab-change")
    },
    showCommomQuestion: function() {
      this.triggerEvent("show-commom-question")
    },
    showTelList: function(t) {
      this.triggerEvent("show-tel-list", {
        cs: t.currentTarget.dataset.cs
      })
    },
    showMoreNotice: function(t) {
      var e = t.currentTarget.dataset,
        n = e.index1,
        r = e.index2,
        i = this.data.tabList[n].nts[r].pickUpState;
      this.setData(function(t, e, n) {
        return e in t ? Object.defineProperty(t, e, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = n, t
      }({}, "tabList[" + n + "].nts[" + r + "].pickUpState", "1" == i ? "0" : "1"))
    },
    jumpPdfAction: function(t) {
      var e = t.currentTarget.dataset.url || "";
      e && (0, r.downloadFileAction)(e)
    },
    jumpLinkAction: function(t) {
      var e = t.currentTarget.dataset.url || "";
      e && (0, i.jumpH5Page)({
        url: e
      })
    }
  }
});