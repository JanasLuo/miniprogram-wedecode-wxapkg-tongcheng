require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function i(n, o) {
        try {
          var s = t[n](o),
            r = s.value
        } catch (e) {
          return void a(e)
        }
        return s.done ? void e(r) : Promise.resolve(r).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}
var a, i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  n = require("../../../../../utils/config"),
  o = require("../../../../../utils/util"),
  s = (a = o) && a.__esModule ? a : {
    default: a
  },
  r = require("../../../../../track/eventTrack"),
  l = require("../../../../../../../util/config");
wx.tn.regeneratorRuntime;
module.exports = {
  attachInputTrack: function(e) {
    var t = e.currentTarget.dataset.item.key,
      a = void 0 === t ? "" : t;
    if (a) switch (a) {
      case "linkerName":
        r.EventTrack.track(100464);
        break;
      case "email":
        r.EventTrack.track(100462);
        break;
      case "mobile":
        r.EventTrack.track(100460, ["手机号填写"])
    }
  },
  onInputChange: function(e) {
    this.closeDownPromotions();
    var t = e.currentTarget.dataset.item.key,
      a = this.data.showMesTip,
      i = e.detail.value.replace(/\s+/g, "");
    a && this.closeMesTip(), this.setData(function(e, t, a) {
      return t in e ? Object.defineProperty(e, t, {
        value: a,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : e[t] = a, e
    }({}, "additionalInforData." + t + ".val", i)), "order_attached" == this.data.scrollId && this.setData({
      scrollId: ""
    })
  },
  attachBlur: function(e) {
    this.closeDownPromotions();
    var t = e.currentTarget.dataset.item,
      a = this.data.additionalInforData;
    a && t && (this.checkData(t.inputType, a[t.key].val, t.key, t.infoType), (2 == t.infoType || 3 == t.infoType) && (this.setData({
      showInsteadTip: !1,
      insteadStr: "",
      showMesTip: !1
    }), this.hasInputlinkerMobile = !0))
  },
  handleLinkerName: function(e, t, a, i) {
    e.includes(4) ? (r.EventTrack.track(100463), t.push({
      type: "text",
      title: "姓名",
      placeholder: "请提供联系人姓名",
      key: "linkerName",
      inputType: "text"
    }), a.linkerName = {
      val: i.linkerName ? i.linkerName.val : ""
    }) : e.includes(4) || (this.setData({
      "attachMsgSubmitData.bookMan": ""
    }), a.linkerName && delete a.linkerName)
  },
  handleEmail: function(e, t, a, i) {
    e.includes(1) ? (r.EventTrack.track(100461), t.push({
      type: "email",
      title: "邮箱地址",
      placeholder: "请提供联系人电子邮箱",
      key: "email",
      inputType: "email"
    }), a.email = {
      val: i.email ? i.email.val : wx.getStorageSync("emailName") || ""
    }) : e.includes(1) || (this.setData({
      "attachMsgSubmitData.linkEmail": ""
    }), a.email && delete a.email)
  },
  attachMsgNoTravelMobileTip: function() {
    var e = this.data,
      t = e.basicInfo,
      a = e.additionalInforData,
      i = e.touristsList,
      n = a && a.mobile && a.mobile.val || "",
      o = a && a.code && a.code.val || "",
      s = t.buyUserInfoList && t.buyUserInfoList.includes(3);
    t.mobile && (n && n !== t.mobile || "86" != o || !n) ? (this.setData({
      showInsteadTip: !0,
      insteadStr: "使用登录手机号 " + (s ? "+86" : "") + " " + t.mobile,
      showMesTip: "",
      firstTravelMobile: t.mobile,
      firstTravelCode: "86"
    }), r.EventTrack.track(100540, {
      touristsList: i,
      type: "登录手机号"
    })) : this.clearMobileTip()
  },
  attachMsgHasTravelMobileTip: function() {
    var e = this.data,
      t = e.policyTouristsList,
      a = e.touristsData,
      i = e.additionalInforData,
      n = e.basicInfo,
      o = e.touristsList,
      s = t.flatMap((function(e) {
        return e.customersList.flatMap((function(e) {
          return e.peopleList
        }))
      })) || [],
      l = i && i.mobile && i.mobile.val || "",
      c = i && i.code && i.code.val || "",
      d = n.buyUserInfoList || [],
      u = d.includes(3);
    if (1 == a.needPeopleCount && 1 == s.length) {
      var h = s[0].showPhoneNumber || s[0].mobile || "",
        m = s[0].showAreaCode || s[0].areaCode || "86";
      ("86" == m && d.includes(2) || "86" != m && d.includes(3)) && h && l && (h != l || h == l && c != m) ? (this.setData({
        showInsteadTip: !0,
        insteadStr: "替换成：" + (u ? "+" + m : "") + " " + h + " " + s[0].showName,
        showMesTip: "",
        firstTravelMobile: h,
        firstTravelCode: m
      }), r.EventTrack.track(100540, {
        touristsList: o,
        type: "常旅手机号"
      })) : this.clearMobileTip()
    } else if (a.needPeopleCount > 1) {
      var b = s.find((function(e) {
        var t = e.showPhoneNumber || e.mobile || "",
          a = e.showAreaCode || e.areaCode || "86";
        return t && t === l && a && a === c
      }));
      l && s.length == a.needPeopleCount && !b ? (this.setData({
        showInsteadTip: !1,
        insteadStr: "",
        showMesTip: !0
      }), r.EventTrack.track(100540, {
        touristsList: o,
        type: "文案提示"
      })) : this.clearMobileTip()
    } else this.clearMobileTip()
  },
  clearMobileTip: function() {
    this.setData({
      showInsteadTip: !1,
      insteadStr: "",
      showMesTip: "",
      firstTravelMobile: "",
      firstTravelCode: "86"
    })
  },
  attachMsgNoNeedTravelMobileTip: function() {
    var e = this.data.additionalInforData;
    e && e.mobile && e.mobile.val || "" ? (this.setData({
      showInsteadTip: !1,
      insteadStr: "",
      showMesTip: !0
    }), r.EventTrack.track(100540, {
      touristsList: this.data.touristsList,
      type: "文案提示"
    })) : this.clearMobileTip()
  },
  attachMsgMobileTip: function() {
    var e = this.data,
      t = e.touristsData,
      a = e.touristsList,
      i = e.additionalInforData,
      n = e.basicInfo;
    a.length && i && i.mobile && "" == i.mobile.val && n.mobile && this.setData({
      "additionalInforData.mobile.val": n.mobile
    }), this.hasInputlinkerMobile || (0 == t.needPeopleCount ? this.attachMsgNoNeedTravelMobileTip() : a.length ? this.attachMsgHasTravelMobileTip() : this.attachMsgNoTravelMobileTip())
  },
  handleMobile: function(a, i, n, o) {
    var s = this;
    return t(e().mark((function t() {
      var l, c, d, u, h, m, b, f, v, p;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (l = s.data, c = l.basicInfo, d = l.touristsList, u = l.touristsData, h = o.mobile && o.mobile.val || "", m = o.code && o.code.val || "", !a.includes(2) && !a.includes(3)) {
              e.next = 22;
              break
            }
            if (r.EventTrack.track(100459), b = m || "86", a.includes(2) && !a.includes(3) ? "86" !== b && (b = "86", h = "") : a.includes(3) && !a.includes(2) && "86" === b && s.data.countryList && (b = s.data.countryList.length > 0 ? s.data.countryList[1].countryCode : "86", h = ""), f = s.data.countryList && s.data.countryList.find((function(e) {
                return e.countryCode === b
              })), s.setData({
                singleChoiceSelected: f || null
              }), v = s.data.countryList ? s.data.countryList.findIndex((function(e) {
                return e.countryCode === b
              })) : -1, n.code = {
                val: -1 !== v && s.data.countryList && s.data.countryList[v].countryCode || "86"
              }, i.push({
                type: "phone",
                title: "联系手机",
                placeholder: "用于订单确认",
                key: "mobile",
                inputType: "number",
                infoType: a.includes(3) ? 3 : 2
              }), "", p = d.length || 0 == u.needPeopleCount ? h || c.mobile : h, n.mobile = {
                val: p
              }, s.checkData("mobile", p, "mobile", a.includes(3) ? 3 : 2, !1) && s.setData({
                "attachMsgSubmitData.linkMobile": p,
                "attachMsgSubmitData.bookMobile": p
              }), !p) {
              e.next = 20;
              break
            }
            return e.next = 20, s.checkAllBookLimit();
          case 20:
            e.next = 23;
            break;
          case 22:
            a.includes(2) || a.includes(3) || (s.setData({
              "attachMsgSubmitData.linkMobile": "",
              "attachMsgSubmitData.bookMobile": ""
            }), n.mobile && delete n.mobile);
          case 23:
          case "end":
            return e.stop()
        }
      }), t, s)
    })))()
  },
  handleRemindText: function(e, t, a) {
    this.data.remindTypeLabel && this.data.remindTypeName && this.data.remindTypePlaceholder ? (e.push({
      type: "remindText",
      title: "" + this.data.basicInfo.remindTypeLabel,
      placeholder: "请填写" + this.data.basicInfo.remindTypeLabel,
      key: "remindText",
      inputType: "remindText",
      noShow: !1
    }), t.remindText = {
      val: a.remindText ? a.remindText.val : ""
    }) : t.remindText && delete t.remindText
  },
  initializeBuyUserInfoList: function() {
    var a = this;
    return t(e().mark((function t() {
      var n, o, s, r, l;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (n = a.data, n.selectDate, o = n.additionalInforData, s = i({}, a.data.additionalInforData), r = [], a.setData({
                singleChoiceSelected: null
              }), !(a.data.basicInfo.buyUserInfoList && a.data.basicInfo.buyUserInfoList.length > 0)) {
              e.next = 10;
              break
            }
            return l = a.data.basicInfo.buyUserInfoList, a.handleLinkerName(l, r, o, s), a.handleEmail(l, r, o, s), e.next = 10, a.handleMobile(l, r, o, s);
          case 10:
            a.handleRemindText(r, o, s), a.setData({
              initUserInfoList: r,
              additionalInforData: o
            }), a.attachMsgMobileTip();
          case 13:
          case "end":
            return e.stop()
        }
      }), t, a)
    })))()
  },
  normalizeValue: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    return null != e && "" !== e ? e : t
  },
  validateField: function(e, t, a) {
    var i = 2 === a ? "mobile" : 3 === a ? "abroadMobile" : e,
      n = {
        text: {
          regex: /^[A-Za-z\u4E00-\u9FA5·•●]{2,}$/,
          errorMsg: "请输入有效的联系人姓名"
        },
        email: {
          regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          errorMsg: "请输入有效的邮箱地址"
        },
        mobile: {
          regex: /^(\+86|0086)?\s*1[3-9]\d{9}$/,
          errorMsg: "请输入有效的手机号"
        },
        abroadMobile: {
          regex: /^\d{8,15}$/,
          errorMsg: "请输入有效的手机号"
        },
        remindText: {
          regex: /\S/,
          errorMsg: "请填写备注"
        }
      } [i];
    if (!n) return {
      isRuled: !1,
      text: "未知的校验类型"
    };
    if (("mobile" === i || "abroadMobile" === i) && this.data.singleChoiceSelected && this.data.singleChoiceSelected.regex) try {
      return new RegExp(this.data.singleChoiceSelected.regex).test(t) ? {
        isRuled: !0,
        text: ""
      } : {
        isRuled: !1,
        text: "请输入有效的手机号"
      }
    } catch (e) {
      return {
        isRuled: !1,
        text: "校验错误"
      }
    }
    return n.regex.test(t) ? {
      isRuled: !0,
      text: ""
    } : {
      isRuled: !1,
      text: n.errorMsg
    }
  },
  checkData: function(a, i, n, o) {
    var s = this,
      r = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
    return t(e().mark((function t() {
      var l, c, d, u, h, m;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if ("" !== i || r) {
              e.next = 2;
              break
            }
            return e.abrupt("return");
          case 2:
            if (l = s.data.additionalInforData, c = s.data.attachMsgSubmitData || {}, d = "number" === a ? l && "86" === l.code.val ? 2 : 3 : o, "text", u = "number" === a ? 2 === o ? "mobile" : "abroadMobile" : a, !(h = s.validateField(u, i, d)).isRuled) {
              e.next = 29;
              break
            }
            if ("text" !== a) {
              e.next = 13;
              break
            }
            c.bookMan = i, e.next = 28;
            break;
          case 13:
            if ("email" !== a) {
              e.next = 18;
              break
            }
            c.linkEmail = i, wx.setStorageSync("emailName", i), e.next = 28;
            break;
          case 18:
            if ("number" !== a) {
              e.next = 27;
              break
            }
            return c.linkMobile = i, c.bookMobile = i, e.next = 23, s.checkAllBookLimit();
          case 23:
            m = e.sent, s.setData({
              bookLimit: m
            }), e.next = 28;
            break;
          case 27:
            "remindText" === a && (c.bookRemark = JSON.stringify({
              label: s.data && s.data.basicInfo && s.data.basicInfo.remindTypeLabel,
              value: i
            }));
          case 28:
            s.setData({
              attachMsgSubmitData: c
            });
          case 29:
            return l[n] = Object.assign({}, l[n], {
              val: i,
              checkRes: h,
              infoType: o
            }), s.setData({
              additionalInforData: l,
              attachMsgSubmitData: c
            }), e.abrupt("return", h.isRuled);
          case 32:
          case "end":
            return e.stop()
        }
      }), t, s)
    })))()
  },
  validateAttachedMsg: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
      t = /^[A-Za-z\u4E00-\u9FA5·•●]{2,}$/,
      a = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      i = /^(\+86|0086)?\s*1[3-9]\d{9}$/,
      n = /^\d{8,15}$/,
      o = this.data,
      s = o.additionalInforData,
      r = o.attachMsgSubmitData,
      l = o.singleChoiceSelected,
      c = o.basicInfo;
    for (var d in this.closeMesTip(), s) {
      var u = s[d];
      if ((!0 !== e || "" !== u.val) && Object.prototype.hasOwnProperty.call(s, d)) {
        var h = {
          isRuled: !1,
          text: ""
        };
        if ("linkerName" === d) u.val && t.test(u.val) ? (h.isRuled = !0, h.text = "", r.bookMan = u.val) : (h.isRuled = !1, h.text = "请输入有效的联系人姓名");
        else if ("email" === d) u.val && a.test(u.val) ? (h.isRuled = !0, h.text = "", r.linkEmail = u.val) : (h.isRuled = !1, h.text = "请输入邮箱地址");
        else if ("mobile" === d) {
          var m = s && s.code && "86" === s.code.val,
            b = m ? i : n;
          if (l && l.regex) try {
            var f = new RegExp(l.regex),
              v = f.test(u.val);
            u.val && v ? (h.isRuled = !0, h.text = "", r.linkMobile = u.val, r.bookMobile = u.val) : (h.isRuled = !1, h.text = "请输入有效的手机号")
          } catch (e) {
            h.isRuled = !1, h.text = "校验错误"
          } else u.val && b.test(u.val) ? (h.isRuled = !0, h.text = "", r.linkMobile = u.val, r.bookMobile = u.val) : (h.isRuled = !1, h.text = "请输入有效的手机号")
        } else if ("remindText" === d) !u.val || n.test(u.val) ? (h.isRuled = !1, h.text = "请填写" + (c && c.remindTypeLabel)) : (h.isRuled = !0, h.text = "", r.bookRemark = JSON.stringify({
          label: c && c.remindTypeLabel,
          value: u.val
        }));
        else if ("code" === d) {
          u.val && (r.linkMobileCode = u.val);
          continue
        }
        if (s[d].checkRes = h, !h.isRuled) return this.setData({
          additionalInforData: s,
          attachMsgSubmitData: r
        }), h.text
      }
    }
    return this.setData({
      attachMsgSubmitData: r
    }), ""
  },
  onAttachCode: function(e) {
    this.closeDownPromotions();
    var t = this.data.additionalInforData,
      a = e.detail.item,
      i = "86" === a.countryCode ? 2 : 3;
    t.mobile && null != t.mobile.val && (this.setData({
      singleChoiceSelected: a,
      "additionalInforData.code.val": a.countryCode,
      "attachMsgSubmitData.linkMobileCode": a.countryCode
    }), this.checkData("number", t.mobile.val || "", "mobile", i))
  },
  openAttachCode: function() {
    this.closeDownPromotions(), r.EventTrack.track(100460, ["选择区号"]);
    var e = this.data.additionalInforData,
      t = this.data.showMesTip,
      a = this.selectComponent("#attach-area-code"),
      i = e.code && e.code.val ? e.code.val : "";
    t && this.closeMesTip(), a.open({
      value: i
    })
  },
  chooseContact: function() {
    var e = this;
    this.closeDownPromotions(), r.EventTrack.track(100460, ["通讯录"]), wx.chooseContact({
      success: function(t) {
        var a = e.data.additionalInforData,
          i = "86" === a.code.val ? 2 : 3;
        e.setData({
          "additionalInforData.mobile.val": s.default.keepNum(t.phoneNumber)
        }), e.checkData("number", a.mobile.val, "mobile", i), e.hasInputlinkerMobile = !0, e.clearMobileTip()
      },
      fail: function(e) {}
    })
  },
  transToAttach: function() {
    var e = this.data,
      t = e && e.policyTouristsList,
      a = e && e.orderList || [],
      i = e && e.attachMsgSubmitData,
      n = t ? t.map((function(t) {
        var n = t.customersList,
          o = void 0 === n ? [] : n,
          s = t.policyId,
          r = void 0 === s ? "" : s,
          l = t.productName,
          c = void 0 === l ? "" : l,
          d = t.needEnglishName,
          u = void 0 === d || d,
          h = a.findIndex((function(e) {
            return e.policyId === r
          })),
          m = [],
          b = [];
        h > -1 && (m = a && a[h] && a[h].contactExtends || [], b = a && a[h] && a[h].supplementaryList || []);
        var f = o.flatMap((function(e) {
            return e.peopleList || []
          })),
          v = (e.noTouristsInfo || {}).formVal || {},
          p = v.chineseName,
          T = v.phoneNumber,
          k = v.phoneAreaNo,
          M = v.surname,
          y = v.givenName;
        return {
          policyId: r,
          policyName: c.replace(/&/g, ""),
          contactExtends: (f.length ? f : [{
            id: "",
            englishName: [M, y].filter(Boolean).join("/"),
            linkerName: p || "",
            mobile: String(T) || "",
            areaCode: k && k.countryCode || ""
          }]).map((function(e) {
            return {
              linkId: e.id,
              linkName: (u ? e.englishName : e.linkerName) || "",
              mobile: e.showPhoneNumber ? e.showPhoneNumber : i && i.bookMobile || "",
              mobileCode: e.showPhoneNumber ? e.areaCode || "" : i && i.linkMobileCode || "",
              contentList: m && m.find((function(t) {
                return t.linkId === e.id
              })) && m.find((function(t) {
                return t.linkId === e.id
              })).contentList || []
            }
          })),
          supplementaryList: b
        }
      })) : [];
    this.setData({
      orderList: n
    })
  },
  navToMsgFill: function() {
    this.closeDownPromotions(), r.EventTrack.track(100466), this.transToAttach();
    var e = this.data,
      t = e.orderList,
      a = void 0 === t ? [] : t,
      i = e.msgFillIsEmpty,
      o = JSON.stringify(a),
      s = encodeURIComponent(o),
      c = n.mobile + "ticketfun/order/msgFill?resourceId=" + this.sceneryId + "&e=" + (i ? "0" : "1") + "&orderList=" + s + "&wxVersion=" + l.appVersion + "&unionId=" + this.unionId;
    wx.navigateTo({
      url: "/page/top/pages/webview/webview?id=" + encodeURIComponent(c)
    })
  },
  getAttachMsgH5: function() {
    var e = wx.getStorageSync("additionalInfo"),
      t = [],
      a = !0;
    try {
      e && (t = JSON.parse(e), a = !1), "order_attached" == this.data.scrollId && this.setData({
        scrollId: ""
      })
    } catch (e) {}
    this.setData({
      msgFillIsEmpty: a,
      orderList: t
    })
  },
  closeMesTip: function(e) {
    this.closeDownPromotions(), this.setData({
      showMesTip: !1
    }), e && r.EventTrack.track(100541, {
      clickType: "取消",
      type: "文案提示"
    })
  },
  closeInsteadTip: function(e) {
    this.closeDownPromotions(), this.setData({
      showInsteadTip: !1
    }), e && r.EventTrack.track(100541, {
      clickType: "取消",
      type: "常旅手机号"
    })
  },
  clickInstead: function() {
    var e = this.data,
      t = e.additionalInforData,
      a = e.firstTravelMobile,
      i = e.firstTravelCode;
    if (t.mobile) {
      t.mobile.val = a, t.code.val = i;
      var n = this.data.countryList && this.data.countryList.find((function(e) {
        return e.countryCode === i
      }));
      this.setData({
        singleChoiceSelected: n || null
      });
      var o = "86" === t.code.val ? 2 : 3;
      this.checkData("number", t.mobile.val || "", "mobile", o), this.hasInputlinkerMobile = !0, r.EventTrack.track(100541, {
        clickType: "使用",
        type: "常旅手机号"
      })
    }
    this.setData({
      additionalInforData: t
    }), this.closeInsteadTip()
  },
  cleanAttach: function() {
    this.setData({
      msgFillIsEmpty: !0,
      orderList: []
    }), wx.removeStorageSync("additionalInfo")
  },
  startTimer: function() {
    var e = this,
      t = this.data.showMesTimer;
    (void 0 === t ? null : t) || this.data.showMesTipTime <= 0 || (this.data.showMesTimer = setInterval((function() {
      var t = e.data.showMesTipTime - 1;
      e.setData({
        showMesTipTime: t
      }), 0 >= t && (clearInterval(e.data.showMesTimer), e.setData({
        showMesTimer: null,
        showMesTip: !1
      }))
    }), 1e3))
  },
  updateLinkMobile: function(e) {
    var t = e.detail || {},
      a = t.phoneNumber,
      i = t.countryCode,
      n = this.data,
      o = n.additionalInforData,
      s = n.basicInfo.buyUserInfoList || [],
      r = "86" == i && s.includes(2) || "86" != i && s.includes(3);
    if (!this.hasInputlinkerMobile && r && o && o.mobile) {
      o.mobile.val = a, o.code.val = i;
      var l = this.data.countryList && this.data.countryList.find((function(e) {
        return e.countryCode === i
      }));
      this.setData({
        singleChoiceSelected: l || null
      });
      var c = "86" === o.code.val ? 2 : 3;
      this.checkData("number", o.mobile.val || "", "mobile", c), this.setData({
        additionalInforData: o
      }), this.attachMsgNoTravelMobileTip()
    }
  }
};