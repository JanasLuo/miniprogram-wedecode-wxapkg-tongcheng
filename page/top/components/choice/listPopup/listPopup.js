var t = Object.assign || function(t) {
  for (var e = 1; e < arguments.length; e++) {
    var i = arguments[e];
    for (var l in i) Object.prototype.hasOwnProperty.call(i, l) && (t[l] = i[l])
  }
  return t
};
(0, require("../../../utils/proxy").$Component)({
  data: {
    visible: !1,
    title: "请选择",
    value: "",
    list: [],
    type: "single",
    isCancel: !1,
    formatter: {
      label: "label",
      value: "value"
    },
    heightFull: !1
  },
  methods: {
    open: function(e) {
      var i = this,
        l = e.visible,
        o = void 0 === l || l,
        n = e.title,
        a = void 0 === n ? this.data.title : n,
        s = void 0 !== e.value;
      if (this.setData(t({}, e, {
          visible: o,
          title: a
        }, s ? {
          value: ""
        } : {}), (function() {
          s && setTimeout((function() {
            i.setData({
              value: e.value
            })
          }))
        })), void 0 !== e.value && !this.openedFlag) {
        this.openedFlag = !0;
        var r = this.data.list.findIndex((function(t) {
          return t[i.data.formatter.value].toString() === e.value.toString()
        }));
        if (-1 === r) return;
        wx.nextTick((function() {
          var t = i.selectComponent("#popup-base"),
            e = i.selectComponent("#choice-list");
          wx.createSelectorQuery().in(t).select("#content").boundingClientRect((function(i) {
            wx.createSelectorQuery().in(e).selectAll(".list-item").boundingClientRect((function(e) {
              var l = e[r];
              if (l) {
                var o = l.top - t.scrollTop,
                  n = l.bottom - t.scrollTop;
                !(o > i.top && n < i.bottom) && t.setScrollTop(l.top - i.top - (i.height / 2 - l.height))
              }
            })).exec()
          })).exec()
        }))
      }
    },
    close: function() {
      this.setData({
        visible: !1
      })
    },
    select: function(t) {
      var e = t.detail;
      this.triggerEvent("select", e), "single" === this.data.type && void 0 !== e.value && this.close()
    }
  }
});