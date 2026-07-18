require("../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.input = Behavior({
  properties: {
    value: {
      type: String,
      value: ""
    },
    type: {
      type: String,
      value: "text"
    },
    password: {
      type: Boolean,
      value: !1
    },
    placeholder: {
      type: String,
      value: ""
    },
    placeholderStyle: {
      type: String,
      value: ""
    },
    disabled: {
      type: Boolean,
      value: !1
    },
    maxlength: {
      type: Number,
      value: -1
    },
    confirmType: {
      type: String,
      value: "done"
    },
    mask: {
      type: String,
      value: "",
      observer: function(t) {
        t && t.length > 0 && this.setData({
          maxlength: this.data.password ? this.maskedText(t, !1).trim().length : t.length
        })
      }
    },
    clear: {
      type: Boolean,
      value: !0
    },
    rules: {
      type: Array,
      value: function() {
        return []
      }
    },
    inputStyle: {
      type: String,
      value: ""
    },
    label: {
      type: String,
      value: ""
    },
    autoHeight: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    unBlur: !1,
    focus: !1,
    display: ""
  },
  observers: {
    display: function(t) {
      this.setData({
        value: this.maskedText(t, !1).trim()
      })
    }
  },
  attached: function() {
    this.setDisplay(this.data.value)
  },
  methods: {
    setDisplay: function(t) {
      var e = this,
        a = this.maskedText(t, !0).trim(),
        i = this.maskedText(t, !1).trim(),
        r = this.maskedText(this.data.mask, !1).trim();
      this.data.mask.length > 0 && i.length > r.length ? this.setData({
        display: i
      }) : a !== this.data.display && setTimeout((function() {
        e.setData({
          display: a
        })
      }), 0)
    },
    onFocus: function() {
      this.setData({
        focus: !0
      }), this.triggerEvent("focus", this.data.value)
    },
    onInput: function(t) {
      this.setError(""), this.setDisplay(t.detail.value), this.validate("input"), this.triggerEvent("input", this.data.value)
    },
    onBlur: function() {
      var t = this;
      setTimeout((function() {
        t.data.unBlur ? t.setData({
          unBlur: !1
        }) : (t.setData({
          focus: !1
        }), t.validate("blur"), t.triggerEvent("blur", t.data.value))
      }), 10)
    },
    onChange: function() {
      this.validate("change"), this.triggerEvent("change", this.data.value)
    },
    onClear: function() {
      this.setDisplay(""), this.setData({
        focus: !0,
        unBlur: !0
      }), this.setError("")
    },
    setError: function(t) {
      this.triggerEvent("error", t)
    },
    maskedText: function(t, e) {
      var a = this.data.mask;
      if (!a) return t;
      for (var i = "", r = 0, s = 0; r < a.length && s < t.length; r++) {
        var n = "#" === a[r] || a[r] === t[s];
        i += e ? n ? t[s++] : a[r] : ("#" === a[r] || a[r] !== t[r]) && t[r] || ""
      }
      return i
    },
    validate: function(t) {
      var e = this,
        a = this.data,
        i = a.value,
        r = a.rules,
        s = !0,
        n = !1,
        l = void 0;
      try {
        for (var u, o = r[Symbol.iterator](); !(s = (u = o.next()).done); s = !0) {
          var h = u.value,
            v = h.required,
            d = h.message,
            p = h.pattern,
            g = h.fix,
            c = h.fixPattern,
            f = h.fixMessage,
            y = h.validator,
            m = h.trigger;
          if (m === t || m.includes(t)) {
            if (v && !i) return void this.setError(d);
            if (g && c) {
              var x = i.replace(new RegExp(c), "");
              x !== i && (this.setDisplay(x), wx.showToast({
                title: f,
                icon: "none",
                duration: 3e3
              }))
            }
            if (p && !new RegExp(p).test(i)) return void this.setError(d);
            y && y(h, i, (function(t) {
              t && e.setError(t.message)
            }))
          }
        }
      } catch (t) {
        n = !0, l = t
      } finally {
        try {
          !s && o.return && o.return()
        } finally {
          if (n) throw l
        }
      }
    }
  }
});