require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../utils/index"),
  t = require("../../utils/enums"),
  s = require("../../../../mergeTraincommon/new/model/passenger/index"),
  n = require("../../../../mergeTraincommon/new/model/passenger/enums.js"),
  r = require("../../../../mergeTraincommon/new/store/store"),
  i = require("../../../../mergeTraincommon/script/tUtil.js"),
  a = require("../../../../traincommon/script/common"),
  o = getApp();
(0, e.createComponent)({
  data: {
    passengers: [],
    phone: "",
    phoneFocus: !1,
    phoneHighlight: !1
  },
  methods: {
    init: function(t) {
      var r = t.trainInfo,
        o = t.stuType,
        h = t.h,
        u = t.depDate,
        p = t.seatInfo,
        d = t.account,
        c = t.isHkStation,
        l = t.isHKb,
        g = t.isKp;
      this._trainInfo = r, this._seatInfo = p, this._stuType = o, this._h = h, this._depDate = u, this._account = d, this._isHkStation = c, this._isHKb = l, this._isKp = g, s.passStore.getCheckedAssigneesHandler(d).remove();
      var f = s.passStore.getCheckedHandler(d);
      f.removeItems((function(e) {
        return e.pType != n.PassTypes.adult || e.checkStatus <= 0 || e.IsEncrypted
      }));
      var m = f.get().filter((function(e) {
          return e.isChecked
        })),
        T = i.getStorage("train_tcPhone") || (0, e.getVal)(m, "0.contactPhone", "");
      T.includes("*") && (T = ""), this._updatePassengers({
        phone: a.formatMobile(T),
        passengers: this._formatPassenger(m)
      })
    },
    refreshPassengers: function() {
      var e = s.passStore.getCheckedHandler(this._account).get(),
        t = this._formatPassenger(e.filter((function(e) {
          return e.isChecked
        })));
      JSON.stringify(this.data.passengers) !== JSON.stringify(t) && this._updatePassengers({
        passengers: t
      })
    },
    _updatePassengers: function(e) {
      var s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.DATACHANGE_TYPE.PASSENGERS;
      this.setData(e), this.triggerEvent("datachange", {
        type: s,
        passengers: this.data.passengers,
        phone: this.data.phone
      })
    },
    onPhoneInput: function(s) {
      var n = this.data.phone,
        r = s.detail.cursor,
        i = "number" == typeof r,
        h = function(e) {
          return (e = e || "").replace(/-/g, "")
        }(s.detail.value),
        u = a.formatMobile(h),
        p = /\s/g,
        d = h.length < n.length;
      if (d || 11 !== n.replace(p, "").length) {
        var c = h.replace(p, "");
        return c.length - 11 > 0 && (h = c.substring(0, 11)), u = (0, e.getVal)(o, "globalData.isIPhone") ? a.formatMobile(h) : h, this._updatePassengers({
          phone: d ? h : u
        }, t.DATACHANGE_TYPE.PHONE), !d && i ? u.replace(p, "").length < 11 && p.test(u[r - 1]) ? {
          value: u,
          cursor: r + 1
        } : {
          value: u,
          cursor: r
        } : void 0
      }
      this._updatePassengers({
        phone: n
      }, t.DATACHANGE_TYPE.PHONE)
    },
    onPhoneFocus: function() {
      i.pushEvent("B15ydtk-shoujihaoshuru-click")
    },
    validatePhone: function() {
      var e = (this.data.phone || "").replace(/\s/g, "");
      return e ? /^1[3456789]\d{9}$/i.test(e) && "13000000016" !== e ? e : (i.showToast("请填写正确手机号"), this.focusPhone(), null) : (i.showToast("请输入手机号"), this.focusPhone(), null)
    },
    focusPhone: function() {
      var e = this;
      this.setData({
        phoneFocus: !0,
        phoneHighlight: !0
      }), setTimeout((function() {
        e.setData({
          phoneHighlight: !1
        })
      }), 1200)
    },
    _isChild: function(e) {
      return e.birthday ? 14 > i.getAgeNumber(e.birthday, this._depDate) : (e.buyType || e.pType) == n.PassTypes.children
    },
    _isAdult: function(e) {
      return e.birthday ? i.getAgeNumber(e.birthday, this._depDate) >= 18 : (e.buyType || e.pType) == n.PassTypes.adult
    },
    validate: function(e) {
      var t = this,
        s = e.isKp,
        n = this.data.passengers;
      if (!n.length) return i.showToast("请添加乘客", (function() {
        t.onEditPassenger()
      })), !1;
      var a = r.trainStore.getStore("kpMoreConfig") || {},
        o = a.open,
        h = a.maxNum,
        u = void 0 === h ? 5 : h,
        p = a.num,
        d = void 0 === p ? 5 : p;
      if (o && s) {
        if (n.length > u) return i.showToast("最多只能添加" + u + "名乘客"), !1
      } else if (n.length > d) return i.showToast("最多只能添加" + d + "名乘客"), !1;
      var c = n.some((function(e) {
          return t._isChild(e)
        })),
        l = n.some((function(e) {
          return t._isAdult(e)
        }));
      return !(c && !l) || (i.showToast("儿童不能单独乘车，请您至少添加一名成人乘车人"), !1)
    },
    onDeletePassenger: function(e) {
      var t = this,
        s = e.currentTarget.dataset.index,
        n = this.data.passengers,
        r = this._account,
        i = n[s];
      if (i) {
        var a = this._isAdult(i),
          o = n.some((function(e) {
            return t._isChild(e)
          })),
          h = n.filter((function(e) {
            return t._isAdult(e)
          })).length;
        return a && o && 1 === h ? void wx.showModal({
          title: "温馨提示",
          content: "未满14周岁的儿童，应当随同18周岁以上成年人旅客出行，删除该乘客，会同时删除相应的儿童，是否仍要删除？",
          confirmText: "不删除",
          cancelText: "删除",
          cancelColor: "#666666",
          confirmColor: "#06C584",
          success: function(e) {
            e.confirm || t._removeAdultAndChildren(n, s, r)
          }
        }) : void this._doRemovePassenger(n, s, r)
      }
    },
    _removeAdultAndChildren: function(e, t, n) {
      var r = this,
        i = e[t];
      s.passStore.getCheckedHandler(n).removeItems((function(e) {
        return s.paerUtil.findIdx([i], e, {
          allowTcLid: !0
        }) > -1 || r._isChild(e)
      }));
      var a = e.filter((function(e, s) {
        return s !== t && !r._isChild(e)
      }));
      this._updatePassengers({
        passengers: a
      })
    },
    _doRemovePassenger: function(e, t, n) {
      var r = e[t];
      s.passStore.getCheckedHandler(n).removeSingleItem((function(e) {
        return s.paerUtil.findIdx(e, r, {
          allowTcLid: !0
        })
      }));
      var i = e.filter((function(e, s) {
        return s !== t
      }));
      this._updatePassengers({
        passengers: i
      })
    },
    onEditPassenger: function() {
      i.pushEvent("B15ydtk-tianjiachengke-click");
      var e = this._trainInfo || {},
        t = {
          id: e.id,
          depStationCode: e.depStationCode,
          arrStationCode: e.arrStationCode,
          depDate: e.depDate,
          depTime: e.depTime,
          arrDate: e.arrDate,
          arrTime: e.arrTime,
          fromDate: e.depDate,
          runTimeMin: e.runTimeMin,
          trainCode: e.trainCode,
          trainNo: e.trainCode,
          type: e.type,
          trainAvs: e.trainAvs,
          fromCity: e.fromCity,
          toCity: e.toCity,
          price: this._seatInfo.price,
          seatName: this._seatInfo.seatClassName
        },
        s = r.trainStore.getStore("kpMoreConfig") || {},
        n = i.jsonToQueryString({
          isNormal: !0,
          businessType: "1",
          isCanDelOrEdit12306: !0,
          stuType: this._stuType,
          h: this._h,
          seatClassName: this._seatInfo.seatClassName,
          depDate: this._depDate,
          isOrderPop: 1,
          isOrderPopKp: this._isKp ? 1 : 0,
          isFromNoVerifyTD: this._isKp ? 1 : 0,
          trainInfo: JSON.stringify(t),
          isFitKp: s && s.open,
          isHKTrainFlag: this._isHkStation ? "1" : "0",
          isHK: this._isHKb ? "1" : "0"
        });
      wx.navigateTo({
        url: "/page/mergeTrain/webapp/newpassenger/list/list" + n
      })
    },
    onPreventTouch: function() {
      return !1
    },
    _formatPassenger: function(e) {
      var t = this;
      return e.forEach((function(e) {
        var s = n.CertTypes[e.cardType] || "";
        s.length > 4 && (s = s.substring(0, 4) + "..."), e.cardTypeCn = s, e.showName = e.name && e.name.length > 4 ? e.name.substring(0, 4) + "..." : e.name, e.showCardNo = t._getShowCardNo(e.cardNo), e.pTypeCn = n.PassTypes[e.buyType || e.pType]
      })), e
    },
    _getShowCardNo: function(e) {
      var t = "" + (e || "");
      if (t.length < 5) return t;
      var s = t.length - 4,
        n = "*".repeat(s);
      return t.replace(/^(.{2}).*(.{2})$/, "$1" + n + "$2")
    }
  }
});