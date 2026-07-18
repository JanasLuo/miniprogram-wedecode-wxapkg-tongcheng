function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}
var a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (e[r] = a[r])
    }
    return e
  },
  r = e(require("../../../../../flightcommon/util/iComponent")),
  i = e(require("../../../../fcommon/scripts/utils"));
(0, r.default)({
  data: {
    showAllNearList: !1,
    recData: {},
    anchoringId: ""
  },
  properties: {
    recModel: {
      type: Object,
      value: {}
    },
    searchParams: {
      type: Object,
      value: {}
    },
    logoV: {
      type: String,
      value: ""
    },
    listModel: {
      type: Object,
      value: {}
    },
    fromWebviewBook1: {
      type: Boolean,
      value: !1
    }
  },
  options: {
    virtualHost: !0
  },
  attached: function() {
    this.setData({
      recData: i.default.clone(this.properties.recModel)
    })
  },
  methods: {
    jumpRecentDir: function(e) {
      this.triggerEvent("jumpRecentDir", e)
    },
    goBook15: function(e) {
      this.triggerEvent("goBook15", e)
    },
    jumpNearLine: function(e) {
      this.triggerEvent("jumpNearLine", e)
    },
    tabItemClick: function(e) {
      var r, i = this,
        n = e.currentTarget.dataset,
        o = n.type,
        c = n.index,
        s = o + "Tabs";
      [s, o].forEach((function(e) {
        i.data.recData[e].forEach((function(e, t) {
          t === c && e.selected || (e.selected = t === c)
        }))
      })), this.setData((t(r = {}, "recData." + o, this.data.recData[o]), t(r, "recData." + s, this.data.recData[s]), t(r, "anchoringId", "FILTER_" + o + "_" + c), r));
      var u = this.data.recData[o][this.data.recData[s].some((function(e) {
        return e.selected
      })).idx || 0];
      this.triggerEvent("recommendTabClick", a({}, e.currentTarget.dataset, {
        item: u
      }))
    }
  }
});