require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t];
    for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a])
  }
  return e
};
(0, require("../../../utils/proxy").$Component)({
  properties: {
    type: {
      type: String,
      value: "single"
    },
    list: {
      type: Array,
      value: [],
      observer: function(e) {
        this.setData({
          innerList: e,
          innerValue: this.data.innerValue
        })
      }
    },
    value: {
      type: [Number, String, Array],
      value: "",
      observer: function(e) {
        this.setData({
          innerValue: Array.isArray(e) ? e : [e]
        })
      }
    },
    isCancel: {
      type: Boolean,
      value: !1
    },
    formatter: {
      type: Object,
      value: {
        label: "label",
        value: "value"
      }
    }
  },
  data: {
    innerList: [],
    innerValue: []
  },
  observers: {
    innerValue: function(t) {
      var r = this,
        a = this.data.innerList.map((function(a) {
          return e({}, a, {
            checked: t.includes(r.getItemValue(a))
          })
        }));
      this.setData({
        innerList: a
      })
    }
  },
  methods: {
    formatItem: function(e) {
      var t = this.properties.formatter,
        r = t.label,
        a = t.value;
      return {
        label: e[r],
        value: e[a]
      }
    },
    getItemLabel: function(e) {
      return this.formatItem(e).label
    },
    getItemValue: function(e) {
      return this.formatItem(e).value
    },
    select: function(e) {
      var t = e.currentTarget.dataset.item;
      this.selectHandler(t)
    },
    selectHandler: function(e) {
      var t = this;
      if (delete e.checked, "single" === this.properties.type) {
        var r = void 0;
        if (this.getItemValue(e) === this.data.innerValue[0]) {
          if (!this.data.isCancel) return;
          r = []
        } else r = [this.getItemValue(e)];
        this.setData({
          innerValue: r
        }), this.triggerEvent("select", {
          value: r[0],
          item: e
        })
      } else if ("multiple" === this.properties.type) {
        var a = this.data.innerValue,
          i = a.includes(this.getItemValue(e)) ? a.filter((function(r) {
            return r !== t.getItemValue(e)
          })) : a.concat([this.getItemValue(e)]);
        this.setData({
          innerValue: i
        }), this.triggerEvent("select", {
          value: i,
          item: e
        })
      }
    }
  }
});