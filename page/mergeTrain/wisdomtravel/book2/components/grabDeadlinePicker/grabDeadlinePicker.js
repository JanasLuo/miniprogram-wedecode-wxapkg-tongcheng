var e = require("../../../../../../@babel/runtime/helpers/typeof"),
  t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (e[n] = i[n])
    }
    return e
  },
  i = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  };
Component({
  properties: {
    value: {
      type: Number,
      value: 0,
      observer: function(e, t) {
        e !== t && this.syncSelectedValue(e)
      }
    },
    options: {
      type: Array,
      value: [],
      observer: function() {
        this.updateVisibleOptions(), this.syncSelectedValue(this.properties.value)
      }
    },
    content: {
      type: String,
      value: ""
    },
    confirmText: {
      type: String,
      value: "确定"
    }
  },
  data: {
    selectedValue: 60,
    visibleOptions: [],
    defaultOptions: [{
      label: "发车前10分钟",
      value: 10
    }, {
      label: "发车前20分钟",
      value: 20
    }, {
      label: "发车前1小时",
      value: 60
    }, {
      label: "发车前2小时",
      value: 120
    }]
  },
  lifetimes: {
    attached: function() {
      this.updateVisibleOptions(), this.syncSelectedValue(this.properties.value)
    }
  },
  methods: {
    normalizeValue: function(e, t) {
      var i = Number(e);
      return Number.isFinite(i) ? i : t
    },
    getOptions: function() {
      var e = this.properties.options;
      return Array.isArray(e) && e.length ? e : this.data.defaultOptions
    },
    updateVisibleOptions: function() {
      var e = this.getOptions();
      return this.setData({
        visibleOptions: e
      }), e
    },
    getValidSelectedValue: function(e, t) {
      var i = this.normalizeValue(t, 0);
      if (e.find((function(e) {
          return Number(e.value) === i
        }))) return i;
      var n = e.find((function(e) {
        return 20 === Number(e.value)
      })) || e[0] || {};
      return this.normalizeValue(n.value, 0)
    },
    syncSelectedValue: function(e) {
      var t = this.data.visibleOptions.length ? this.data.visibleOptions : this.updateVisibleOptions(),
        i = this.getValidSelectedValue(t, e);
      this.setData({
        selectedValue: i
      })
    },
    getSelectedOption: function() {
      var e = this.data.selectedValue,
        n = this.data.visibleOptions.length ? this.data.visibleOptions : this.updateVisibleOptions(),
        a = n.find((function(t) {
          return Number(t.value) === e
        })) || n[0] || {};
      return a && "object" === (void 0 === a ? "undefined" : i(a)) ? t({}, a, {
        value: this.normalizeValue(a.value, e)
      }) : {}
    },
    show: function() {
      this.updateVisibleOptions(), this.syncSelectedValue(this.properties.value);
      var e = this.selectComponent("#grabDeadlinePicker");
      e && e.setConfig({
        zIndex: 120,
        showTouchBar: !1,
        buttons: [],
        exeCloseFn: !0
      }).show()
    },
    handleSelect: function(e) {
      var t = (e.currentTarget.dataset || {}).value;
      null != t && "" !== t && this.setData({
        selectedValue: this.normalizeValue(t, this.data.selectedValue)
      })
    },
    handleConfirm: function() {
      var e = this.selectComponent("#grabDeadlinePicker");
      e && e.hide();
      var t = this.getSelectedOption();
      this.triggerEvent("confirm", t)
    }
  }
});