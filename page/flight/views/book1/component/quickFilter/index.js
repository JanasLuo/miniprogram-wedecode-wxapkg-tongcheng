function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = e(require("../../../../fcommon/scripts/utils.js")),
  i = e(require("../../../../fcommon/behaviors/careMode"));
(0, e(require("../../../../../flightcommon/util/iComponent")).default)({
  behaviors: [i.default],
  properties: {
    list: {
      type: Array,
      value: []
    },
    airLoadEnd: {
      type: Boolean,
      value: !1
    }
  },
  methods: {
    clickTab: function(e) {
      var i = e.currentTarget.dataset,
        r = i.item,
        a = i.index,
        o = r.disabled,
        d = void 0 !== o && o,
        s = r.checked,
        c = void 0 !== s && s;
      if (!d) {
        var l = t.default.clone(this.data.list);
        l[a].checked = !c, this.triggerEvent("change", {
          list: l,
          item: l[a]
        })
      }
    }
  }
});