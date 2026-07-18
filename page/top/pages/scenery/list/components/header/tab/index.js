var t = require("../../../../../../utils/proxy"),
  e = require("../../../../../../utils/scroll"),
  i = require("../../../../../../stores/index");
(0, t.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    tabInfoList: {
      type: Array,
      value: []
    },
    isSticky: {
      type: Boolean,
      value: !1
    },
    activeTab: {
      type: Number,
      value: 0,
      observer: function(t) {
        this.setPointerPosition(t)
      }
    }
  },
  data: {
    enableTransition: !1,
    tabItemWidth: "",
    tabItemTransform: "",
    _tabPosition: [],
    _left: 0
  },
  lifetimes: {
    ready: function() {
      this.initIndicator()
    }
  },
  methods: {
    initIndicator: function() {
      var t = this,
        i = this.data,
        a = i.activeTab,
        n = i.tabInfoList;
      n && n.forEach((function(i, n) {
        (0, e.getNodeRect)(t, ".tab-item-" + i.tabId).then((function(e) {
          var r = e || {
              width: 0,
              left: 0
            },
            o = r.width,
            s = r.left;
          t.setData(function(t, e, i) {
            return e in t ? Object.defineProperty(t, e, {
              value: i,
              enumerable: !0,
              configurable: !0,
              writable: !0
            }) : t[e] = i, t
          }({}, "_tabPosition[" + n + "]", {
            width: o,
            left: s
          })), i.tabId === a && t.setData({
            tabItemWidth: o + "px",
            tabItemTransform: "translateX(" + s + "px)",
            _left: s
          })
        }))
      }))
    },
    handleChangeTab: function(t) {
      var e = t.currentTarget.dataset.tabId;
      e !== this.data.activeTab && (0, i.getListStore)().searchCompleted && (this.triggerEvent("setActiveTab", {
        index: e
      }), this.setPointerPosition(e))
    },
    setPointerPosition: function(t) {
      var e = this.data,
        i = e._tabPosition,
        a = e._left,
        n = e.tabInfoList;
      if (n && n.length) {
        var r = (i[n.findIndex((function(e) {
          return e.tabId === t
        }))] || {
          width: 0,
          left: 0
        }).left;
        r !== a && this.setData({
          enableTransition: !0,
          tabItemTransform: "translateX(" + r + "px)",
          _left: r
        })
      }
    }
  }
});