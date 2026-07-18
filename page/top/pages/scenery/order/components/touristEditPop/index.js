var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function n(o, a) {
        try {
          var i = e[o](a),
            s = i.value
        } catch (t) {
          return void r(t)
        }
        return i.done ? void t(s) : Promise.resolve(s).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}
var r, n = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n])
    }
    return t
  },
  o = require("../../../../../utils/proxy"),
  a = require("../../common/touristForm"),
  i = require("../../common/tourist"),
  s = require("../../../../../track/eventTrack"),
  u = require("../../../../../utils/api"),
  c = (r = u) && r.__esModule ? r : {
    default: r
  },
  p = require("../../../../../utils/util");
wx.tn.regeneratorRuntime;
(0, o.$Component)({
  properties: {
    unionId: {
      type: String,
      value: ""
    },
    openId: {
      type: String,
      value: ""
    },
    basicInfo: {
      type: Object,
      value: {}
    },
    selectDate: {
      type: String,
      value: ""
    },
    type: {
      type: String,
      value: "add"
    },
    touristInfo: {
      type: Object,
      value: {}
    },
    policyInfo: {
      type: Object,
      value: {}
    },
    fromBtn: {
      type: String,
      value: ""
    },
    touristsList: {
      type: Array,
      value: []
    },
    isTermTicket: {
      type: Boolean,
      value: !1
    },
    gwcIndex: {
      type: Number,
      value: -1
    }
  },
  data: {
    formConfig: [],
    formVal: {},
    tipsPop: {
      show: !1,
      title: {
        text: "",
        color: ""
      },
      content: [{
        text: "",
        color: ""
      }],
      confirmButtom: "",
      cancelButtom: "",
      submitFn: function() {},
      cancelFn: function() {}
    },
    isOperated: !1,
    supportMulti: !1,
    cert: "",
    fromAgent: !1
  },
  observers: {
    formVal: function(t) {
      var e = this.data,
        r = e.formConfig,
        n = e.formVal;
      if (t !== n) {
        var o = "";
        if (r && r.length) r.find((function(t) {
          return 5 === t.type
        })) && (o = i.CertificateTypeId[n.certType] && i.CertificateTypeId[n.certType].name || "");
        this.setData({
          isOperated: !0,
          cert: o
        })
      }
    }
  },
  lifetimes: {
    attached: function() {
      var r = this;
      return e(t().mark((function e() {
        var n, o, i, s, u, c, f, l, d, m;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = r.data, o = n.policyInfo, i = n.touristInfo, s = n.type, u = (0, a.useTouristForm)({
                policyInfo: o,
                touristInfo: i,
                type: s
              }), c = u.formConfig, f = u.formVal, l = u.init, r._popupStartTime = Date.now(), t.next = 5, l();
            case 5:
              r.expourseTrackFn(c), d = !1, c && c.length && ((m = c.find((function(t) {
                return 5 === t.type
              }))) && m.options && m.options.length > 1 && (d = !0)), r.setData({
                formConfig: c,
                formVal: f,
                supportMulti: d,
                fromAgent: (0, p.isAgent)()
              });
            case 9:
            case "end":
              return t.stop()
          }
        }), e, r)
      })))()
    },
    detached: function() {
      var t = this.data.type,
        e = this.calculatePopupDuration();
      s.EventTrack.track(100450, {
        type: "add" === t ? "新增" : "编辑",
        time: e
      })
    }
  },
  methods: {
    updateFormVal: function(t) {
      var e = t.detail;
      this.setData({
        formVal: e
      })
    },
    expourseTrackFn: function(t) {
      var e = this.data.type,
        r = "";
      if (t && t.length) {
        var n = [];
        t.forEach((function(t) {
          t && void 0 !== t.type && (a.touristFormType[t.type] && n.push(a.touristFormType[t.type]), 2 === t.type && s.EventTrack.track(100525), 5 === t.type && s.EventTrack.track(100529), 7 === t.type && s.EventTrack.track(100527))
        })), r = n.join("&")
      }
      var o = "add" === e ? "新增" : "编辑";
      if (s.EventTrack.track(100448, {
          type: o,
          editNum: t ? t.length : 0,
          value: r
        }), "add" === e && t && t.length) {
        var i = !1,
          u = !1;
        t.forEach((function(t) {
          t && 1 === t.type && (i = !0), t && 2 === t.type && (u = !0)
        })), i && u && s.EventTrack.track(100452)
      }
    },
    calculatePopupDuration: function() {
      return this._popupStartTime ? Date.now() - this._popupStartTime : 0
    },
    submit: function() {
      var r = this;
      return e(t().mark((function o() {
        var s, u, f, l, d, m, v, h, y, T, k, g, b, I, x, w, E, C, F, V, D;
        return t().wrap((function(o) {
          for (;;) switch (o.prev = o.next) {
            case 0:
              if (s = r.data, u = s.formConfig, f = s.formVal, l = s.basicInfo, d = s.policyInfo, m = s.unionId, v = s.openId, h = s.selectDate, y = s.type, T = s.fromBtn, k = s.touristInfo, g = s.isTermTicket, !(b = (0, a.baseValidateForm)(u, f))) {
                o.next = 5;
                break
              }
              return r.showToast(b), o.abrupt("return");
            case 5:
              return o.next = 7, (0, a.validateTouristForm)({
                formVal: f,
                basicInfo: l,
                policyInfo: d,
                selectDate: h,
                unionId: m,
                openId: v,
                isTermTicket: g
              });
            case 7:
              if (I = o.sent, x = I.hasError, w = I.touristItem, E = I.formVal, x && r.updateFormVal({
                  detail: E
                }), !w.formValLoss) {
                o.next = 15;
                break
              }
              return r.showToast("请完善游客信息"), o.abrupt("return");
            case 15:
              if ("add" !== y) {
                o.next = 20;
                break
              }
              if (!(C = r.checkCertNoRepeat(w))) {
                o.next = 20;
                break
              }
              return r.showToast(C), o.abrupt("return");
            case 20:
              if (F = function(t, e) {
                  r.showToast(t instanceof Error ? t.message : "未知错误")
                }, V = function() {
                  var n = e(t().mark((function e(n, o, a) {
                    var s;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          if (!d) {
                            t.next = 7;
                            break
                          }
                          return s = {
                            certTypeId: f.certType || 0,
                            certNo: (0, p.trimAll)(f.certNumber[f.certType || 1]) || ""
                          }, t.next = 4, (0, i.touristItemVerify)({
                            policyInfo: d,
                            basicInfo: l,
                            touristItem: o,
                            selectDate: h,
                            isCollectAllErrors: !1,
                            certObj: s,
                            unionId: m,
                            openId: v,
                            isTermTicket: g
                          });
                        case 4:
                          o = t.sent, r.triggerEvent("cb", {
                            touristItem: o,
                            popType: n,
                            from: a ? "touristsList" : "bk4"
                          }), r.closeEditPop();
                        case 7:
                        case "end":
                          return t.stop()
                      }
                    }), e, r)
                  })));
                  return function(t, e, r) {
                    return n.apply(this, arguments)
                  }
                }(), D = function() {
                  var o = e(t().mark((function e(o, i) {
                    var s, u, p;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          return t.prev = 0, s = o ? c.default.addTouristPost : c.default.updateTouristPost, u = (0, a.convertFormToTouristInfo)(o ? 0 : 1, f, o ? void 0 : k), t.next = 5, s({
                            params: n({}, u, {
                              unionId: m,
                              openId: v
                            })
                          });
                        case 5:
                          if (!(p = t.sent) || 200 !== p.StateCode || !p.Body) {
                            t.next = 12;
                            break
                          }
                          return r.showToast("保存成功"), t.next = 10, V(o ? "add" : "edit", p.Body, i);
                        case 10:
                          t.next = 13;
                          break;
                        case 12:
                          r.showToast(p && p.ResultMsg || "操作失败");
                        case 13:
                          t.next = 18;
                          break;
                        case 15:
                          t.prev = 15, t.t0 = t.catch(0), F(t.t0);
                        case 18:
                        case "end":
                          return t.stop()
                      }
                    }), e, r, [
                      [0, 15]
                    ])
                  })));
                  return function(t, e) {
                    return o.apply(this, arguments)
                  }
                }(), !x || "学信未认证" === x) {
                o.next = 27;
                break
              }
              r.setData({
                tipsPop: {
                  show: !0,
                  title: {
                    text: w.limitSubContent || "温馨提示",
                    color: "#333"
                  },
                  content: [{
                    text: w.tips || w.limitContent || x,
                    color: "#333"
                  }],
                  confirmButtom: "我知道了",
                  cancelButtom: "修改游客信息",
                  submitFn: function() {
                    return D("add" === y, T)
                  },
                  cancelFn: function() {}
                }
              }), o.next = 29;
              break;
            case 27:
              return o.next = 29, D("add" === y, T);
            case 29:
            case "end":
              return o.stop()
          }
        }), o, r)
      })))()
    },
    closeTipsPop: function() {
      this.setData({
        tipsPop: {
          show: !1
        }
      })
    },
    closeEditPop: function(t) {
      var e = (t && t.currentTarget.dataset || {}).clicktype,
        r = this.data,
        n = r.type,
        o = r.isOperated,
        a = r.formConfig,
        i = r.supportMulti,
        u = r.cert;
      s.EventTrack.track(100451, {
        type: "add" === n ? "新增" : "编辑",
        closeType: e ? "取消" : "保存",
        isOperated: o ? "是" : "否",
        num: a && a.length || 0,
        supportMulti: i ? "是" : "否",
        cert: u
      }), this.triggerEvent("close", {
        type: "edit"
      })
    },
    openBookingInfo: function() {
      var t = this.data.gwcIndex,
        e = (void 0 === t ? -1 : t) - 1,
        r = !(e >= 0);
      this.triggerEvent("bookinfo", {
        isMain: r,
        index: e,
        id: "crowdLimitId"
      })
    },
    checkCertNoRepeat: function(t) {
      var e = this.data.touristsList,
        r = t.listNos;
      if (!e.length || !r.length) return "";
      var n = "";
      return e.forEach((function(t) {
        t.listNos && t.listNos.length && t.listNos.some((function(t) {
          return r.some((function(e) {
            return t.certType === e.certType && t.certNo === e.certNo
          }))
        })) && (n = "证件号与" + t.linkerName + "的证件号重复")
      })), n
    },
    showToast: function(t) {
      var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
      this.showCustomToast({
        title: t,
        duration: e
      })
    }
  }
});