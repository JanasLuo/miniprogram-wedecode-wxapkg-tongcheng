var e, t = require("../../../../util/iComponent"),
  c = (e = t) && e.__esModule ? e : {
    default: e
  },
  r = {
    certType: 2,
    name: "护照",
    certName: "护照",
    certNo: "",
    checked: !1
  },
  n = {
    certType: 5,
    name: "回乡证",
    certName: "回乡证",
    certNo: "",
    checked: !1
  },
  a = {
    certType: 8,
    name: "其他",
    certName: "其他",
    certNo: "",
    checked: !1
  },
  o = {
    certType: 7,
    name: "台胞证",
    certName: "台胞证",
    certNo: "",
    checked: !1
  };
(0, c.default)({
  properties: {
    title: {
      type: String,
      value: "证件类型"
    },
    source: {
      type: Object,
      value: null
    },
    show: {
      type: Boolean,
      value: !1,
      observer: function(e, t) {
        e && this.init()
      }
    },
    currentCertType: {
      type: Object,
      value: null
    },
    checkedCertTypeArr: {
      type: Array,
      value: []
    },
    certTypeBook2: {
      type: Array,
      value: null
    },
    listCertArr: {
      type: Array,
      value: []
    },
    zIndex: {
      type: Number,
      value: 25e3
    }
  },
  data: {
    customHeight: getApp().globalData.totalNavHeightNew,
    _certType: [
      [r, o, n, a, {
        certType: 1,
        name: "身份证",
        certName: "身份证",
        certNo: "",
        checked: !1
      }, {
        certType: 13,
        name: "外国人永久居留身份证",
        certName: "外国人永久居留身份证",
        certNo: "",
        checked: !1
      }, {
        certType: 17,
        name: "港澳居民居住证",
        certName: "港澳居民居住证",
        certNo: "",
        checked: !1
      }, {
        certType: 18,
        name: "台湾居民居住证",
        certName: "台湾居民居住证",
        certNo: "",
        checked: !1
      }, {
        certType: 12,
        name: "户口簿",
        certName: "户口簿",
        certNo: "",
        checked: !1
      }, {
        certType: 11,
        name: "出生证明",
        certName: "出生证明",
        certNo: "",
        checked: !1
      }],
      [r, n, a, o, {
        certType: 6,
        name: "港澳通行证",
        certName: "港澳通行证",
        certNo: "",
        checked: !1
      }, {
        certType: 9,
        name: "台湾通行证",
        certName: "台湾通行证",
        certNo: "",
        checked: !1
      }]
    ],
    certList: null,
    needVerifyRepeat: !0,
    scope: 0
  },
  methods: {
    init: function() {
      var e = this.data,
        t = e.source,
        c = e._certType,
        n = e.currentCertType,
        a = e.checkedCertTypeArr,
        o = e.certTypeBook2,
        i = e.listCertArr,
        p = t.scope,
        y = t.travelType,
        m = [],
        h = !0;
      if (o && o.length ? (m = o, h = !1) : (0 != p && 1 != p && 2 != p && (p = 0), "OJMULTI" == y && 0 != p ? m = r : (2 == p && (p = 1), m = c[p])), i && i.length ? (h = !1, (m = i).map((function(e) {
          e.name || (e.name = e.certName)
        }))) : a && a.length && m.map((function(e) {
          var t = a.find((function(t) {
            return t.certType == e.certType
          }));
          t && (e.certNo = t.certNo)
        })), !h || a && a.length ? m.map((function(e) {
          e.checked = !1
        })) : m.map((function(e) {
          e.checked = !1, e.certNo = ""
        })), n) {
        var u = m.find((function(e) {
          return e.certType == n.certType
        }));
        u && (u.checked = !0)
      }
      this.setData({
        certList: m,
        needVerifyRepeat: h
      })
    },
    toggleSheet: function() {
      this.triggerEvent("close", {
        show: !1
      })
    },
    checkedCertType: function(e) {
      var t = e.currentTarget.dataset,
        c = t.type,
        r = t.name,
        n = t.certNo,
        a = t.recommend,
        o = t.index,
        i = t.certActiveTime,
        p = this.data,
        y = p.checkedCertTypeArr,
        m = p.currentCertType,
        h = p.needVerifyRepeat,
        u = p.certList;
      if (u && u.length && u[o]) {
        if (!u[o].checked) {
          if (h && y && y.length && (m && (n = m.certNo), !m || m.certType != c))
            if (y.some((function(e) {
                return e.certType == c
              }))) return void wx.showToast({
              title: "该证件已存在",
              icon: "none",
              mask: !0
            });
          this.triggerEvent("checkedCertType", {
            cert: {
              certType: c,
              name: r,
              certNo: n,
              recommend: a,
              certName: r,
              certActiveTime: i
            }
          })
        }
        this.toggleSheet()
      }
    }
  }
});