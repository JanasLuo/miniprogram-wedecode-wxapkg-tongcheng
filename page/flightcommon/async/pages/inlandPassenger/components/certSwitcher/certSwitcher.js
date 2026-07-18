var e = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var c = arguments[t];
    for (var r in c) Object.prototype.hasOwnProperty.call(c, r) && (e[r] = c[r])
  }
  return e
};
Component({
  properties: {
    wkInfo: {
      type: Object,
      value: {}
    },
    currentCert: {
      type: Object,
      value: {}
    },
    listNos: {
      type: Array,
      value: []
    },
    type: {
      type: String,
      value: "switch"
    },
    show: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && this.handleList()
      }
    }
  },
  data: {
    certCanUse: [{
      certType: 1,
      certName: "身份证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 2,
      certName: "护照",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 7,
      certName: "台胞证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: "（台湾同胞来往内地通行证）"
    }, {
      certType: 5,
      certName: "回乡证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: "（港澳居民来往内地通行证）"
    }, {
      certType: 13,
      certName: "外国人永久居留身份证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 17,
      certName: "港澳居民居住证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 18,
      certName: "台湾居民居住证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 12,
      certName: "户口簿",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 11,
      certName: "出生证明",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: "（限14天-2周岁内的婴儿）"
    }]
  },
  methods: {
    handleList: function() {
      var e = this.data || {},
        t = e.certCanUse,
        c = e.currentCert,
        r = e.listNos;
      t.forEach((function(e) {
        if (c && c.certType == e.certType) e.checked = !0, e.certNo = c.certNo || "", e.certActiveTime = c.certActiveTime || null;
        else {
          if (r && r.length) {
            var t = r.find((function(t) {
              return t.certType == e.certType
            }));
            t ? (e.certNo = t.certNo, e.certActiveTime = t.certActiveTime || null) : (e.certNo = "", e.certActiveTime = null)
          }
          e.checked = !1
        }
      })), this.setData({
        certCanUse: t
      })
    },
    close: function() {
      this.triggerEvent("close")
    },
    checkCert: function(t) {
      var c = t.currentTarget.dataset.cert,
        r = this.data || {},
        i = r.certCanUse,
        a = r.currentCert;
      if (!a || c.certType != a.certType) {
        var n = !0,
          l = !1,
          s = void 0;
        try {
          for (var o, d = i[Symbol.iterator](); !(n = (o = d.next()).done); n = !0) {
            var u = o.value;
            u.checked = u.certType == c.certType
          }
        } catch (e) {
          l = !0, s = e
        } finally {
          try {
            !n && d.return && d.return()
          } finally {
            if (l) throw s
          }
        }
        this.setData({
          certCanUse: i
        }), this.triggerEvent("getCheckedCert", e({}, c)), this.close()
      }
    }
  }
});