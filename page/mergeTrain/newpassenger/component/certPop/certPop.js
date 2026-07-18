var t = require("../../common/np");
Component({
  data: {
    certTypes: [],
    selectedIndex: -1,
    tips: ""
  },
  ready: function() {
    this.pop = this.selectComponent("#pop"), this.pop.setConfig({
      showCloseBtn: !1
    })
  },
  methods: {
    allTypes: [],
    init: function(e) {
      var s = e ? t.kyCertTypes : t.tcCertTypes;
      this.allTypes = s.toArray(), this.setData({
        certTypes: this.allTypes,
        selectedIndex: -1
      })
    },
    selected: function(t) {
      var e = t.currentTarget.dataset.index,
        s = this.data.certTypes[e];
      if (!s.disabled) {
        this.pop.hidePopMasker(), this.setData({
          selectedIndex: e
        });
        var i = {
          certId: s.id,
          certText: s.text
        };
        this.triggerEvent("change", i), this.showCallback && (this.showCallback(i), this.showCallback = null)
      }
    },
    revise: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = {};
      if (t.tips && (e.tips = t.tips), t.disabledIds) {
        var s = this.data.certTypes,
          i = !0,
          n = !1,
          a = void 0;
        try {
          for (var r, l = function() {
              var e = r.value;
              t.disabledIds.find((function(t) {
                return t == e.id
              })) ? e.disabled = !0 : e.disabled = !1
            }, d = s[Symbol.iterator](); !(i = (r = d.next()).done); i = !0) l()
        } catch (t) {
          n = !0, a = t
        } finally {
          try {
            !i && d.return && d.return()
          } finally {
            if (n) throw a
          }
        }
        e.certTypes = s
      }
      this.setData(e)
    },
    showCallback: null,
    show: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
        e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      this.showCallback = e;
      var i = this.allTypes;
      s && s.findIndex && (i = i.filter((function(t) {
        return s.findIndex((function(e) {
          return e == t.id
        })) > -1
      })));
      var n = {
        certTypes: i
      };
      if (null != t) {
        var a = i.findIndex((function(e) {
          return e.id == t
        }));
        n.selectedIndex = a
      }
      this.setData(n), this.pop.showPopMasker()
    }
  }
});