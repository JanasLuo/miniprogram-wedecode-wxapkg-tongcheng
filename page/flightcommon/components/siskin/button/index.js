Component({
  properties: {
    extendStyle: {
      type: String,
      value: ""
    },
    type: {
      type: String,
      value: "default"
    },
    plain: {
      type: Boolean,
      value: !1
    },
    disabled: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    type: function(t) {
      var e = "",
        a = "";
      "primary" == t && (e = "background-color: #06C584; color: #fff; font-weight: 600;", a = "border: 1px solid transparent;"), this.setData({
        TS: e,
        BC: a
      })
    },
    plain: function(t) {
      var e = "",
        a = "";
      t && (e = "color: #06C584;", a = "border: 1px solid #06C584;"), this.setData({
        PS: e,
        BC: a
      })
    },
    disabled: function(t) {
      var e = "";
      t && (e = "opacity: 0.5;"), this.setData({
        DS: e
      })
    },
    extendStyle: function(t) {
      this.getBC(t)
    }
  },
  methods: {
    getBC: function(t) {
      var e = t.indexOf("border:");
      if (-1 === e) return this.data.plain && this.setData({
        BC: "border: 1px solid #06C584;"
      }), void("primary" === this.data.type && this.setData({
        BC: "border: 1px solid transparent;"
      }));
      var a = t.slice(e),
        r = a.indexOf(";");
      this.setData({
        BC: a.slice(0, r + 1).replace(/rpx/g, "px") || ""
      })
    }
  }
});