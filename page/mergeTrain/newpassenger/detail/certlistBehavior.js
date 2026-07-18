function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t, e, r) {
  return e in t ? Object.defineProperty(t, e, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = r, t
}
var r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i])
    }
    return t
  },
  i = require("../../../mergeTraincommon/new/model/passenger/index"),
  a = (t(require("../pUtil")), t(require("../common/np"))),
  n = require("../../../traincommon/script/validator.js"),
  o = require("../../../traincommon/script/common.js"),
  d = require("../../../../util/util.js"),
  s = require("../../../traincommon/script/tCom"),
  l = (require("../../../mergeTraincommon/script/tUtil"), a.default.AsSelfCertTypes),
  c = getApp();
module.exports = Behavior({
  properties: {
    realSelfMap: {
      type: Array,
      value: [],
      observer: function(t, e) {
        t && 0 == t.length && e && 0 == e.length || this.initAddedCertList()
      }
    },
    canEditCertActiveTime: {
      type: Boolean,
      value: !1
    },
    lockEdit: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        this.addLockByCode(0)
      }
    },
    lockTcEdit: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        this.addTcLockByCode()
      }
    },
    isLogin: {
      type: Boolean,
      value: !1
    },
    operat: {
      type: String,
      value: ""
    },
    letIdCardGo: {
      type: Boolean,
      value: !1
    },
    isPerfect: {
      type: Boolean,
      value: !1
    },
    isAssignee: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    certList: [{
      id: "7",
      certNo: "",
      shortname: "idcard1th",
      hiddenClear: !0,
      cliTitle: {
        text: "一代身份证",
        explain: {
          show: !1
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            maxlength: 15,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }]
    }, {
      id: "5",
      certNo: "",
      shortname: "fjlz",
      explainHook: "fjlzExplan",
      vpdate: "",
      hiddenClear: !0,
      cliTitle: {
        text: "外国人永久居留身份证",
        explain: {
          show: !0,
          event: ""
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }, {
        lebel: "有效期至",
        content: {
          input: {
            show: !1
          },
          picker: {
            show: !0,
            holder: "请选择有效期截止日期",
            sdate: "",
            edate: "",
            events: {}
          },
          showArrow: !0
        }
      }]
    }, {
      id: "6",
      certNo: "",
      shortname: "gatjzz",
      explainHook: "gatjzzExplan",
      hiddenClear: !0,
      cliTitle: {
        text: "港澳台居民居住证",
        explain: {
          show: !0,
          event: ""
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }]
    }, {
      id: "4",
      certNo: "",
      shortname: "twtxz",
      explainHook: "twtxzExplan",
      vpdate: "",
      hiddenClear: !0,
      cliTitle: {
        text: "台湾居民往来大陆通行证",
        explain: {
          show: !0,
          event: ""
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }, {
        lebel: "有效期至",
        content: {
          input: {
            show: !1
          },
          picker: {
            show: !0,
            holder: "请选择有效期截止日期",
            sdate: "",
            edate: "",
            events: {}
          },
          showArrow: !0
        }
      }]
    }, {
      id: "3",
      certNo: "",
      shortname: "gatxz",
      explainHook: "gatxzExplan",
      vpdate: "",
      hiddenClear: !0,
      cliTitle: {
        text: "港澳居民来往内地通行证",
        explain: {
          show: !0,
          event: ""
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }, {
        lebel: "有效期至",
        content: {
          input: {
            show: !1
          },
          picker: {
            show: !0,
            holder: "请选择有效期截止日期",
            sdate: "",
            edate: "",
            events: {}
          },
          showArrow: !0
        }
      }]
    }, {
      id: "2",
      certNo: "",
      shortname: "passport",
      vpdate: "",
      hiddenClear: !0,
      cliTitle: {
        text: "护照",
        explain: {
          show: !1
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }, {
        lebel: "有效期至",
        content: {
          input: {
            show: !1
          },
          picker: {
            show: !0,
            holder: "请选择有效期截止日期",
            sdate: "",
            edate: "",
            events: {}
          },
          showArrow: !0
        }
      }]
    }, {
      id: "1",
      certNo: "",
      shortname: "idcard",
      hiddenClear: !0,
      cliTitle: {
        text: "身份证",
        explain: {
          show: !1
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            maxlength: 18,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }]
    }, {
      id: l.foreignPassport,
      certNo: "",
      shortname: "passport",
      vpdate: "",
      hiddenClear: !0,
      cliTitle: {
        text: l[l.foreignPassport],
        explain: {
          show: !1
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }, {
        lebel: "有效期至",
        content: {
          input: {
            show: !1
          },
          picker: {
            show: !0,
            holder: "请选择有效期截止日期",
            sdate: "",
            edate: "",
            events: {}
          },
          showArrow: !0
        }
      }]
    }, {
      id: l.gangAoLiveCert,
      certNo: "",
      shortname: "gatjzz",
      explainHook: "gatjzzExplan",
      hiddenClear: !0,
      cliTitle: {
        text: l[l.gangAoLiveCert],
        explain: {
          show: !0,
          event: ""
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }]
    }, {
      id: l.taiwanLiveCert,
      certNo: "",
      shortname: "gatjzz",
      explainHook: "gatjzzExplan",
      hiddenClear: !0,
      cliTitle: {
        text: l[l.taiwanLiveCert],
        explain: {
          show: !0,
          event: ""
        }
      },
      cliIpt: [{
        lebel: "证件号码",
        content: {
          input: {
            show: !0,
            events: {}
          },
          picker: {
            show: !1
          },
          showArrow: !1
        }
      }]
    }],
    addedCertList: [],
    refreshVisible: !0,
    tips: "",
    startDate: d.format(new Date((new Date).getTime() + 864e5), "yyyy-MM-dd"),
    endDate: "2119-12-31",
    backEditAni: null
  },
  pageLifetimes: {
    show: function() {
      this.formatCertNoFn(), this.handleNationSelect()
    }
  },
  methods: {
    handleNationSelect: function() {
      var t = this.data.addedCertList;
      if (t.length) {
        var e = t.find((function(t) {
          return t.realId == i.CertTypes.gangAoPass
        }));
        e && this.triggerEvent("handleNationSelect", {
          certNo: e.certNo || ""
        })
      }
    },
    formatCertNoFn: function() {
      var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
        e = this.data.addedCertList;
      if (e.length) {
        var r = {};
        e.forEach((function(e, a) {
          if (e.id == i.CertTypes.idCard) {
            var n = e.newCerNo || e.certNo || "";
            r["addedCertList[" + a + "].formatCertNo"] = t ? o.formatIdCard(n) : n
          }
        })), Object.keys(r).length > 0 && this.setData(r)
      }
    },
    initAddedCertList: function() {
      this.updateAddedCertList((function(t, e) {
        return t.realId = e.real, t
      }))
    },
    addLockByCode: function() {
      var t = this,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      0 === e && this.updateAddedCertList((function(e, r) {
        return e.disabled = !0, e.newCerNo = t.setDesensitization(e.certNo, 4, -3), e
      }))
    },
    updateAddedCertList: function(t) {
      var e = this,
        r = this.data.realSelfMap,
        a = [],
        n = !0,
        o = !1,
        d = void 0;
      try {
        for (var l, c = function() {
            var r = l.value,
              i = e.data.certList.find((function(e) {
                return e.id == r.self && (e.certNoFocus && (e.certNoFocus = !1), e = t && t(e, r), !0)
              }));
            i && a.push(i)
          }, h = r[Symbol.iterator](); !(n = (l = h.next()).done); n = !0) c()
      } catch (t) {
        o = !0, d = t
      } finally {
        try {
          !n && h.return && h.return()
        } finally {
          if (o) throw d
        }
      }
      this.setData({
        addedCertList: a,
        showDelIcon: a.length > 1
      }), this.handleWithIdcard(a), s.triggerCurrPageEvent("hideSubmitEvent", !1);
      var u = a[0] || {};
      u.realId == i.CertTypes.gangAoPass && this.triggerEvent("handleNationSelect", {
        certNo: u.certNo
      })
    },
    vpateChange: function(t) {
      var r, i = t.detail.value,
        n = t.detail.realId,
        o = this.data.addedCertList.findIndex((function(t) {
          return t.realId === n
        })),
        d = (c.globalData.train || {}).ConcatOptimize;
      this.setData((e(r = {}, "addedCertList[" + o + "].vpdate", i), e(r, "addedCertList[" + o + "].isExpiredDate", d && a.default.isBeforeNow(i)), r))
    },
    certNoFocus: function(t) {
      var r, i = t.currentTarget.dataset.id,
        a = this.data.addedCertList.findIndex((function(t) {
          return t.id == i
        })),
        n = this.data.addedCertList[a],
        o = n.newCerNo ? n.newCerNo : n.certNo;
      o.indexOf("*") > -1 && (o = "", this.setData((e(r = {}, "addedCertList[" + a + "].certNo", ""), e(r, "addedCertList[" + a + "].newCerNo", ""), r)));
      o && o.length > 0 && this.setData(e({}, "addedCertList[" + a + "].hiddenClear", !1)), this.formatCertNoFn(!1)
    },
    certNoBlur: function(t) {
      var r = t.currentTarget.dataset.id,
        i = this.data.addedCertList.findIndex((function(t) {
          return t.id == r
        }));
      this.data.isLogin || i > -1 && this.data.addedCertList[i].certNoFocus && (this.setData(e({}, "addedCertList[" + i + "].certNoFocus", !1)), s.triggerCurrPageEvent("hideSubmitEvent", !1)), i > -1 && !this.data.addedCertList[i].hiddenClear && this.setData(e({}, "addedCertList[" + i + "].hiddenClear", !0)), this.formatCertNoFn()
    },
    certNoChange: function(t) {
      var r, a = t.detail.value && t.detail.value.replace(/\s/g, ""),
        n = t.currentTarget.dataset,
        o = n.id,
        d = n.realid;
      (i.CertTypes.isPassport(d) || d == i.CertTypes.gangAoPass) && a && (a = a.toUpperCase());
      var s = this.data.addedCertList.findIndex((function(t) {
        return t.realId === d
      }));
      this.isTowCard(o) && this.notifyIdCardCertNoToParent(a);
      var l = !(a && a.length > 0);
      this.setData((e(r = {}, "addedCertList[" + s + "].certNo", a), e(r, "addedCertList[" + s + "].hiddenClear", l), r));
      var c = this.data.addedCertList[s];
      c && c.newCerNo && this.setData(e({}, "addedCertList[" + s + "].newCerNo", a)), this.handleNationSelect(), this.triggerEvent("certNoChange", {
        certNo: a
      })
    },
    notifyIdCardCertNoToParent: function(t) {
      n.isIdCard(t) ? this.triggerEvent("idCardNoCorrect", {
        certNo: t
      }) : this.triggerEvent("idCardNoError")
    },
    getCertListData: function() {
      return JSON.parse(JSON.stringify(this.data.addedCertList))
    },
    setFocus: function(t) {
      if (!this.data.isLogin) {
        var r = this.data.addedCertList.findIndex((function(e) {
          return e.id == t.id
        }));
        r > -1 && (this.setData(e({}, "addedCertList[" + r + "]." + t.prop, !0)), s.triggerCurrPageEvent("hideSubmitEvent", !0))
      }
    },
    fillCertInfo: function() {
      var t, r = this,
        i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        s = (e(t = {}, l.passport, (function(t) {
          return n.isChainPassport(t)
        })), e(t, l.foreignPassport, (function(t) {
          return n.isPassport(t)
        })), e(t, l.gangAoPass, (function(t) {
          return n.isHVPS(t)
        })), e(t, l.taiwanPass, (function(t) {
          return n.isMTP(t)
        })), e(t, l.foreignerReside, (function(t) {
          return n.isFJLZ(t)
        })), e(t, l.gangAoTaiReside, (function(t) {
          return n.GATJZZ(t)
        })), e(t, l.gangAoLiveCert, (function(t) {
          return n.GAJZZ(t)
        })), e(t, l.taiwanLiveCert, (function(t) {
          return n.TWJZZ(t)
        })), t),
        h = this.data.addedCertList,
        u = (c.globalData.train || {}).ConcatOptimize;
      h.forEach((function(t) {
        var e = i.find((function(e) {
          return t.realId == e.real
        }));
        e && (t.certNo = e.certNo, t.vpdate = e.vpdate ? d.format(e.vpdate, "yyyy-MM-dd") : "", t.isDefault = e.isDefault, t.vpdate.indexOf("1900") > -1 && (t.vpdate = ""), e.isFormatIdCertNo && (t.formatCertNo = o.formatIdCard(t.certNo)), t.isExpiredDate = u && a.default.isBeforeNow(t.vpdate), !r.data.isLogin && s[t.id] && e.certNo && !s[t.id](e.certNo) && (t.certNo = ""))
      })), this.setData({
        addedCertList: h
      });
      var p = h.find((function(t) {
        return r.isTowCard(t.id)
      }));
      p && this.notifyIdCardCertNoToParent(p.certNo)
    },
    resetCertInfoForDel: function(t) {
      if (t) {
        var i = this.data.certList.findIndex((function(e) {
          return e.id === t
        }));
        if (i > -1) {
          var a, n = {};
          1 == t && (n["certList[" + i + "].formatCertNo"] = ""), this.setData(r({}, n, (e(a = {}, "certList[" + i + "].realId", ""), e(a, "certList[" + i + "].certNo", ""), e(a, "certList[" + i + "].vpdate", ""), a)))
        }
      }
    },
    handleWithIdcard: function(t) {
      var e = this,
        r = t.find((function(t) {
          return e.isTowCard(t.id)
        })),
        i = r ? r.certNo : "";
      this.notifyIdCardCertNoToParent(i)
    },
    opTcPickerVpDate: function(t) {
      var e = t.currentTarget.dataset;
      if (!e.disabled) {
        var r = e.tcpid,
          a = e.realid;
        this[r] = this.selectComponent("#" + r), this[r].setConfig({
          title: "选择证件有效期"
        }), this[r].setUserData({
          realId: a
        });
        var n = (getApp().globalData.train || {}).HKAndMacaoCertificateNoTips;
        e.realid == i.CertTypes.gangAoPass && n && this.setData({
          tips: n
        }), this[r].open()
      }
    },
    isTowCard: function(t) {
      return l.idCard == t || l.isGangAoTaiLiveCert(t)
    },
    clearCertNo: function(t) {
      var i = this,
        a = t.currentTarget.dataset.realid,
        n = this.data.addedCertList.findIndex((function(t) {
          return t.realId === a
        }));
      this.notifyIdCardCertNoToParent(""), setTimeout((function() {
        var t, o = {};
        1 == a && n > -1 && (o["addedCertList[" + n + "].formatCertNo"] = ""), i.setData(r({}, o, (e(t = {}, "addedCertList[" + n + "].newCerNo", ""), e(t, "addedCertList[" + n + "].certNo", ""), e(t, "addedCertList[" + n + "].hiddenClear", !0), t))), i.formatCertNoFn(), i.handleNationSelect()
      }), 100)
    },
    setBackEditAni: function(t) {
      var e = this;
      this.setData({
        backEditAni: t
      }), setTimeout((function() {
        e.setData({
          backEditAni: ""
        })
      }), 1200)
    },
    setDesensitization: function(t, e, r) {
      var i = t.length,
        a = t.substr(0, e),
        n = t.substr(r);
      return a + t.substring(e, i - Math.abs(r)).replace(/[\s\S]/gi, "*") + n
    },
    addTcLockByCode: function() {
      var t = this;
      this.updateAddedCertList((function(e, r) {
        return e.disabled = !1, e.newCerNo = t.setDesensitization(e.certNo, 4, -3), e
      }))
    }
  }
});