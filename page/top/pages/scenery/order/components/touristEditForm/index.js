var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(o, a) {
        try {
          var i = t[o](a),
            s = i.value
        } catch (e) {
          return void r(e)
        }
        return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}

function n(e, t, r) {
  return t in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e
}
var o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  a = require("../../../../../utils/proxy"),
  i = require("../../common/touristForm"),
  s = require("../../common/tourist"),
  u = require("../../../../../track/eventTrack"),
  c = t(require("../../../../../utils/api")),
  p = require("../../../../../utils/util"),
  l = t(p),
  f = t(require("../../../../../utils/eventBus"));
wx.tn.regeneratorRuntime;
(0, a.$Component)({
  properties: {
    formConfig: {
      type: Array,
      value: []
    },
    formVal: {
      type: Object,
      value: {}
    },
    showBookInfoArrow: {
      type: Boolean,
      value: !1
    },
    isBook4: {
      type: Boolean,
      value: !1
    },
    formType: {
      type: String,
      value: "add"
    },
    noTourists: {
      type: Boolean,
      value: !1
    },
    basicInfo: {
      type: Object,
      value: {}
    },
    selectDate: {
      type: String,
      value: ""
    },
    unionId: {
      type: String,
      value: ""
    },
    openId: {
      type: String,
      value: ""
    },
    isTermTicket: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    "formVal.certType": function(e) {
      var t = this.data.formConfig.find((function(e) {
        return 5 === e.type
      }));
      if (t && t.options && Array.isArray(t.options)) {
        var r = t.options.find((function(t) {
          return t.id === e
        }));
        this.setData({
          selectedCertText: r && r.name || ""
        })
      }
    },
    formConfig: function(e) {
      if (Array.isArray(e) && e.length > 0) {
        var t = e.some((function(e) {
            return e && 2 === e.type
          })),
          r = e.some((function(e) {
            return e && 3 === e.type
          }));
        this.setData({
          showTransformPinyin: t && r
        })
      }
    }
  },
  data: {
    selectedCertText: "",
    showTransformPinyin: !1,
    fromAgent: !1
  },
  lifetimes: {
    attached: function() {
      var e = this,
        t = this.data,
        r = t.isBook4,
        n = t.formConfig;
      this.setData({
        fromAgent: (0, p.isAgent)()
      }), r && this.noTouristExpourseFn(n), this.updateCertValHandler = function() {
        e.handleNumChange()
      }, f.default.on("updateCertVal", this.updateCertValHandler)
    },
    detached: function() {
      f.default.off("updateCertVal", this.updateCertValHandler)
    }
  },
  methods: {
    handleInput: function(e) {
      this.triggerEvent("closeDownPromotions");
      var t = e.currentTarget.dataset.key,
        r = e.detail.value;
      this.triggerEvent("updateFormVal", o({}, this.data.formVal, n({}, t, r))), this.data.isBook4 && this.triggerEvent("clearPageAnchor")
    },
    handleCertNumberInput: function(e) {
      this.triggerEvent("closeDownPromotions");
      var t = e.detail.value,
        r = this.data.formVal.certType;
      this.triggerEvent("updateFormVal", o({}, this.data.formVal, {
        certNumber: o({}, this.data.formVal.certNumber, n({}, r, t))
      })), this.data.isBook4 && this.triggerEvent("clearPageAnchor")
    },
    verifyFormItem: function(t) {
      var a = this;
      return r(e().mark((function r() {
        var u, c, p, l, f, d, m, h, v, g, y, T, k, E, b, C, I, V, w, N, A, P;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a.triggerEvent("closeDownPromotions"), u = t.currentTarget.dataset, c = u.type, p = u.value, l = a.data, f = l.formConfig, d = l.formVal, m = l.formType, h = l.isBook4, v = l.noTourists, g = l.basicInfo, y = l.unionId, T = l.openId, k = l.selectDate, E = l.isTermTicket, 1 === c && Array.isArray(f) && f.length > 0 && (b = f.some((function(e) {
                  return e && 2 === e.type
                })), C = f.some((function(e) {
                  return e && 3 === e.type
                })), b && C && a.changePinYin()), a.formClickFn(c, m, h), I = 6 === c ? d.certNumber[d.certType] || "" : String(p || "").trim(), V = {
                  type: c,
                  value: I,
                  certType: d.certType,
                  phoneAreaCode: 7 === c ? d.phoneAreaNo && d.phoneAreaNo.countryCode : void 0
                }, w = 7 !== c || "86" === V.phoneAreaCode, N = 7 === c && "86" !== V.phoneAreaCode ? V.value ? "" : "请输入正确的手机号" : w ? (0, i.validateField)(V.type, V.value, V.certType) : "", !v || N || 6 !== c) {
                e.next = 15;
                break
              }
              return A = {
                certTypeId: d.certType,
                certNo: d.certNumber[d.certType] || ""
              }, e.next = 13, (0, s.touristItemVerify)({
                policyInfo: g,
                basicInfo: g,
                selectDate: k,
                touristItem: {},
                certObj: A,
                unionId: y,
                openId: T,
                isTermTicket: E,
                isFormItem: !0
              });
            case 13:
              P = e.sent, N = P.tips || "";
            case 15:
              v && !N && 7 === c && a.triggerEvent("updateLinkMobile", {
                phoneNumber: d.phoneNumber,
                countryCode: d.phoneAreaNo && d.phoneAreaNo.countryCode || "86"
              }), a.triggerEvent("updateFormVal", o({}, d, {
                errorTips: o({}, d.errorTips, n({}, c, N))
              }));
            case 17:
            case "end":
              return e.stop()
          }
        }), r, a)
      })))()
    },
    handleNumChange: function() {
      var t = this;
      return r(e().mark((function r() {
        var n, a, i, u, c, p, l, f, d, m, h;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = t.data, a = n.formVal, i = n.formConfig, u = n.noTourists, c = n.basicInfo, p = n.selectDate, l = n.unionId, f = n.openId, d = n.isTermTicket, !u || !i.find((function(e) {
                  return 6 === e.type
                }))) {
                e.next = 7;
                break
              }
              return m = {
                certTypeId: a.certType,
                certNo: a.certNumber[a.certType] || ""
              }, e.next = 5, (0, s.touristItemVerify)({
                policyInfo: c,
                basicInfo: c,
                selectDate: p,
                touristItem: {},
                certObj: m,
                unionId: l,
                openId: f,
                isTermTicket: d,
                isFormItem: !0
              });
            case 5:
              h = e.sent, t.triggerEvent("updateFormVal", o({}, a, {
                errorTips: o({}, a.errorTips, {
                  6: h.tips || ""
                })
              }));
            case 7:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    openPopup: function(e) {
      var t = this;
      this.triggerEvent("closeDownPromotions");
      var r = e.currentTarget.dataset.item,
        n = this.data;
      (function(e, r, n, o) {
        var a = [{
          condition: e && 4 === e.type,
          handler: function() {
            t.selectComponent("#regions").open({
              value: "CN"
            })
          }
        }, {
          condition: e && 5 === e.type,
          handler: function() {
            !e.options || e.options && e.options.length <= 1 || (o && u.EventTrack.track(100524), "add" === n && u.EventTrack.track(100530), t.selectComponent("#list-popup").open({
              list: e.options,
              value: r.certType,
              formatter: {
                label: "name",
                value: "id"
              },
              heightFull: !0
            }))
          }
        }, {
          condition: e && 7 === e.type,
          handler: function() {
            t.selectComponent("#area-code").open({
              value: r.phoneAreaNo && r.phoneAreaNo.countryCode || "86",
              ignore: 3 === r.phoneType ? ["86"] : []
            })
          }
        }].find((function(e) {
          return e.condition
        }));
        a && a.handler()
      })(r, n.formVal, n.formType, n.isBook4)
    },
    select: function(e) {
      var t = e.detail;
      this.triggerEvent("closeDownPromotions"), this.triggerEvent("updateFormVal", o({}, this.data.formVal, {
        certType: t.value
      }))
    },
    areaCodeSelect: function(e) {
      var t = e.detail;
      this.triggerEvent("closeDownPromotions"), this.triggerEvent("updateFormVal", o({}, this.data.formVal, {
        phoneAreaNo: t.item
      }))
    },
    regionsSelect: function(e) {
      var t = e.detail;
      this.triggerEvent("closeDownPromotions"), this.triggerEvent("updateFormVal", o({}, this.data.formVal, {
        nationalityInfo: t.item
      }))
    },
    changePinYin: function() {
      var t = this;
      return r(e().mark((function r() {
        var n, a, i, s, p, l;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t.triggerEvent("closeDownPromotions"), "add" === t.data.formType && u.EventTrack.track(100453), n = t.data.formVal.chineseName.trim()) {
                e.next = 7;
                break
              }
              return t.showCustomToast({
                title: "请输入中文姓名",
                duration: 1e3
              }), e.abrupt("return");
            case 7:
              return a = {
                nameStr: n
              }, e.next = 10, c.default.getNamePinyinInfo({
                params: a
              });
            case 10:
              (i = e.sent) && i.Body && 200 === i.StateCode && (s = i.Body, p = s.surname, l = s.name, t.triggerEvent("updateFormVal", o({}, t.data.formVal, {
                surname: p,
                givenName: l
              })));
            case 12:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    openContact: function() {
      var e = this;
      this.triggerEvent("closeDownPromotions"), wx.chooseContact({
        success: function(t) {
          e.triggerEvent("updateFormVal", o({}, e.data.formVal, {
            phoneNumber: l.default.keepNum(t.phoneNumber)
          }))
        },
        fail: function(e) {}
      })
    },
    openBookInfoPop: function() {
      this.data.showBookInfoArrow && this.triggerEvent("openBookInfo")
    },
    noTouristExpourseFn: function(e) {
      var t = "";
      if (e && e.length) {
        var r = [];
        e.forEach((function(e) {
          e && void 0 !== e.type && (i.touristFormType[e.type] && r.push(i.touristFormType[e.type]), 2 === e.type && u.EventTrack.track(100519), 5 === e.type && u.EventTrack.track(100523), 7 === e.type && u.EventTrack.track(100521))
        })), t = r.join("&")
      }
      u.EventTrack.track(100436, t)
    },
    formClickFn: function(e, t, r) {
      switch (e) {
        case 2:
          r && u.EventTrack.track(100520), "add" === t && u.EventTrack.track(100526);
          break;
        case 7:
          r && u.EventTrack.track(100522), "add" === t && u.EventTrack.track(100528)
      }
    }
  }
});