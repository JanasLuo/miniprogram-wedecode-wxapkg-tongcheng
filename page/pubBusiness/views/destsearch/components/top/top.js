require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = require("../../../../config"),
  r = require("../../../../util/storage"),
  i = require("../../../../util/tool"),
  s = require("../../../../util/wrapConfig"),
  n = require("../util.js");
Component((0, s.wrapComponentConfig)({
  properties: {
    pageOptions: {
      type: Object,
      value: {}
    },
    showAllResult: {
      type: Boolean,
      value: !1
    },
    showEntrance: {
      type: Boolean,
      value: !0
    },
    privateStrategy: {
      type: Object,
      value: null
    }
  },
  data: {
    showTip: !1,
    history: [],
    avatarPic: "https://pic5.40017.cn/i/ori/1DVILUJFdHq.jpg",
    isAbCompleted: !1,
    isTailor: !1
  },
  pageLifetimes: {},
  lifetimes: {
    attached: function() {
      var t = this.data.pageOptions,
        e = t.refer;
      t.pure, this.setData({
        showTip: ["tailorTab", "charterTab"].includes(e)
      }), this.getHistory(), this.getAB()
    }
  },
  methods: {
    getAB: function() {
      var r = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, r) {
            return function i(s, n) {
              try {
                var a = e[s](n),
                  o = a.value
              } catch (t) {
                return void r(t)
              }
              return a.done ? void t(o) : Promise.resolve(o).then((function(t) {
                i("next", t)
              }), (function(t) {
                i("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function s() {
        var n, a, o;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, i.djRequest)({
                method: "POST",
                url: e.baseURL + "/vacation/webapp/global"
              });
            case 2:
              n = t.sent, a = (n || {}).abVersion, o = void 0 === a ? {} : a, r.setData({
                isAbCompleted: !0,
                isTailor: "Z" == o.destShunt
              });
            case 5:
            case "end":
              return t.stop()
          }
        }), s, r)
      })))()
    },
    goTailor: function() {
      (0, i.openUrl)("/tourism/tailor?refid=2000453619&qdid=qyBjkevZ9")
    },
    getHistory: function() {
      var t = this.data,
        e = t.showAllResult,
        i = t.pageOptions,
        s = t.history,
        n = (0, r.getStorageSync)("destsearchlistHis") || [];
      "string" == typeof n && (n = JSON.parse(n)), e || (n = n.filter((function(t) {
        return t.cityId
      }))), ["tailorTab", "charterTab"].includes(i.refer) || (n = n.filter((function(t) {
        return !t.isScenery
      }))), this.setData({
        history: n
      }), !s.length && n.length && this.triggerEvent("setHeight")
    },
    clickHistory: function(t) {
      var e = t.currentTarget.dataset.item;
      return (0, n.track)({
        label: "搜索历史",
        value: {
          content: e.keyword
        }
      }), this.data.showAllResult ? void this.triggerEvent("updateKeyword", e.keyword) : void this.triggerEvent("dispatch", e)
    },
    clearHistory: function() {
      (0, r.removeStorageSync)("destsearchlistHis"), this.setData({
        history: []
      }), this.triggerEvent("setHeight")
    },
    updateHistory: function(t) {
      if (t && t.keyword) {
        var e = (0, r.getStorageSync)("destsearchlistHis") || [];
        "string" == typeof e && (e = JSON.parse(e));
        var i = e.findIndex((function(e) {
          return e.keyword == t.keyword
        }));
        i > -1 && e.splice(i, 1), e.unshift(t), e = e.slice(0, 8), (0, r.setStorageSync)("destsearchlistHis", e, 2592e6), this.getHistory()
      }
    },
    closeTip: function() {
      this.setData({
        showTip: !1
      }), this.triggerEvent("setHeight")
    },
    getInfo: function(t) {
      var e = t.detail;
      this.setData(e), this.triggerEvent("setHeight")
    }
  }
}));