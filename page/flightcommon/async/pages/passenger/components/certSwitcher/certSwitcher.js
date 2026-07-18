var e = Object.assign || function(e) {
  for (var c = 1; c < arguments.length; c++) {
    var t = arguments[c];
    for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
  }
  return e
};
Component({
  properties: {
    wkInfo: {
      type: Object,
      value: {}
    },
    currentListNos: {
      type: Array,
      value: []
    },
    before: {
      type: Object,
      value: {}
    },
    type: {
      type: String,
      value: "switch"
    },
    source: {
      type: Object,
      value: {}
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
      certType: 2,
      certName: "护照",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 6,
      certName: "港澳通行证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 9,
      certName: "台湾通行证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }, {
      certType: 5,
      certName: "回乡证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: "（港澳居民来往内地通行证）"
    }, {
      certType: 7,
      certName: "台胞证",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: "（台湾同胞来往内地通行证）"
    }, {
      certType: 8,
      certName: "其他",
      certNo: "",
      certActiveTime: null,
      checked: !1,
      disable: !1,
      describe: ""
    }]
  },
  methods: {
    handleList: function() {
      var e = this.data || {},
        c = e.certCanUse,
        t = e.currentListNos,
        r = e.before,
        i = e.source;
      i && ["MULTI", "OJMULTI", "ISUNION"].indexOf(i.travelType) > -1 && (c = [{
        certType: 2,
        certName: "护照",
        certNo: "",
        certActiveTime: null,
        checked: !1,
        disable: !1,
        describe: ""
      }, {
        certType: 1,
        certName: "身份证",
        certNo: "",
        certActiveTime: null,
        checked: !1,
        disable: !1,
        describe: ""
      }, {
        certType: 6,
        certName: "港澳通行证",
        certNo: "",
        certActiveTime: null,
        checked: !1,
        disable: !1,
        describe: ""
      }, {
        certType: 9,
        certName: "台湾通行证",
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
        certType: 5,
        certName: "回乡证",
        certNo: "",
        certActiveTime: null,
        checked: !1,
        disable: !1,
        describe: "（港澳居民来往内地通行证）"
      }, {
        certType: 7,
        certName: "台胞证",
        certNo: "",
        certActiveTime: null,
        checked: !1,
        disable: !1,
        describe: "（台湾同胞来往内地通行证）"
      }, {
        certType: 11,
        certName: "出生证明",
        certNo: "",
        certActiveTime: null,
        checked: !1,
        disable: !1,
        describe: "（限14天-2周岁内的婴儿）"
      }, {
        certType: 8,
        certName: "其他",
        certNo: "",
        certActiveTime: null,
        checked: !1,
        disable: !1,
        describe: "（如印尼身份证等证件）"
      }].concat()), t && t.length && (c.forEach((function(e) {
        var c = t.find((function(c) {
          return c.certType == e.certType
        }));
        e.checked = !(!r || r.certType != e.certType), e.disable = !!c, e.certNo = c && c.certNo || "", e.certActiveTime = c && c.certActiveTime || null
      })), this.setData({
        certCanUse: c
      }))
    },
    close: function() {
      this.triggerEvent("close")
    },
    checkCert: function(c) {
      var t = c.currentTarget.dataset.cert,
        r = (this.data || {}).certCanUse;
      if (t.checked) this.close();
      else if (!t.disable) {
        var i = !0,
          a = !1,
          l = void 0;
        try {
          for (var s, d = r[Symbol.iterator](); !(i = (s = d.next()).done); i = !0) {
            var n = s.value;
            if (n.certType == t.certType && n.checked) return !0;
            n.checked = n.certType == t.certType
          }
        } catch (e) {
          a = !0, l = e
        } finally {
          try {
            !i && d.return && d.return()
          } finally {
            if (a) throw l
          }
        }
        this.setData({
          certCanUse: r
        }), this.triggerEvent("getCheckedCert", e({}, t)), this.close()
      }
    }
  }
});