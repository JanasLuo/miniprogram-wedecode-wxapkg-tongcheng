var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  a = require("../../../../config"),
  i = require("../../../../util/storage"),
  n = require("../../../../util/tool"),
  r = require("../../../../util/wrapConfig"),
  o = require("../util");
Component((0, r.wrapComponentConfig)({
  properties: {
    locationCity: {
      type: Object,
      value: {}
    },
    locationType: {
      type: Number,
      value: 1
    },
    destCity: {
      type: Object,
      value: {
        cityName: "",
        cityId: "",
        idpath: "",
        belong: 0
      }
    },
    privateStrategy: {
      type: Object,
      value: {}
    },
    tabList: {
      type: Array,
      value: []
    },
    isAgent: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    activeTab: 0,
    activeItem: {},
    hasInit: !1,
    questionRows: []
  },
  observers: {
    activeTab: function(t) {
      (0, i.setStorageSync)("book_card_active_tab", t, 6048e5);
      var e = this.data,
        a = e.locationCity,
        n = e.destCity,
        r = (e.tabList[t] || {}).tabType;
      "dp" === r ? (0, o.track)({
        action: "view",
        label: "机酒一起订组件"
      }) : "tailor" === r ? (0, o.track)({
        action: "view",
        label: "瓷片区定制模块",
        value: {
          locationcity: a.cname,
          destinationcity: n.cityName
        }
      }) : "ai" === r && (0, o.track)({
        action: "view",
        label: "对话模式tab"
      })
    },
    "tabList,activeTab": function(t, e) {
      this.setData({
        activeItem: t[e] || {}
      })
    }
  },
  lifetimes: {
    attached: function() {
      var t = this;
      this.init();
      var a = this.data.tabList.map((function(a, i) {
        return e({}, a, {
          tabTip: t.getTipInfo(i)
        })
      }));
      this.setData({
        tabList: a
      })
    }
  },
  pageLifetimes: {
    show: function() {
      this.init()
    }
  },
  methods: {
    init: function() {
      var t = this.data,
        e = t.tabList,
        a = void 0 === e ? [] : e,
        n = t.hasInit,
        r = a.findIndex((function(t) {
          return 1 == t.switch
        })),
        o = !n && r > -1 ? r : (0, i.getStorageSync)("book_card_active_tab") || 0;
      this.setData({
        activeTab: o,
        hasInit: !0,
        isMultiTab: a.length > 2
      }), this.getAgentConfig()
    },
    getAgentConfig: function() {
      var e = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function i(n, r) {
              try {
                var o = e[n](r),
                  s = o.value
              } catch (t) {
                return void a(t)
              }
              return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
                i("next", t)
              }), (function(t) {
                i("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function i() {
        var r, o, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, n.djRequest)({
                method: "POST",
                url: a.baseURL + "/vacation/webapp/config",
                data: {
                  key: "travel_agent_suggestions"
                }
              });
            case 2:
              r = t.sent, 2, o = Math.ceil(r.length / 2), s = Array.from({
                length: 2
              }, (function(t, e) {
                return r.slice(e * o, (e + 1) * o)
              })), e.setData({
                questionRows: s
              });
            case 7:
            case "end":
              return t.stop()
          }
        }), i, e)
      })))()
    },
    getTipInfo: function(t) {
      var e = this.data.tabList,
        a = (void 0 === e ? [] : e)[t] || {};
      return {
        isShow: a.tag && !(0, i.getStorageSync)(a.tabType + "_btn_tip"),
        tipText: a.tag,
        tabType: a.tabType
      }
    },
    onTabChange: function(t) {
      var e = this.data.activeTab,
        a = t.currentTarget.dataset,
        i = a.item,
        n = a.index;
      n !== e && (this.setData({
        activeTab: n
      }), "dp" === i.tabType && (0, o.track)({
        label: "机酒一起订组件tab"
      }))
    },
    onOpenDestPop: function() {
      this.triggerEvent("openDestPop")
    },
    onSubmit: function(t) {
      var e = t.detail.tabType;
      (0, i.setStorageSync)(e + "_btn_tip", 1, (0, n.timeOfDayEnd)());
      var a = this.data.tabList,
        r = a.findIndex((function(t) {
          return t.tabType === e
        }));
      a[r].tabTip = this.getTipInfo(r), this.setData({
        tabList: a
      })
    }
  }
}));